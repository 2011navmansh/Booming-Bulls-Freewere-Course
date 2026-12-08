import argparse
import os
import random
import re
import shutil
import subprocess
import tempfile
from pathlib import Path
from urllib.parse import quote

import requests

DEFAULT_TOKEN = "ms-1ef3bbb4-9566-4f28-8193-4d97852de7ab"
ENDPOINT = "https://www.modelscope.ai"

WORDS1 = ["pixel", "vector", "tensor", "atlas", "quartz", "signal", "lumen", "echo",
          "hyper", "nova", "flux", "orbit", "prism", "cobalt", "amber", "onyx",
          "vertex", "neon", "matrix", "zenith", "apex", "radon", "lunar", "ivory"]
WORDS2 = ["forge", "hub", "bay", "cache", "grid", "lake", "archive", "field",
          "data", "stream", "vault", "edge", "core", "lab", "peak", "drift",
          "frame", "pulse", "craft", "harbor", "relay", "foundry"]
WORDS3 = ["core", "lab", "one", "prime", "x92", "192", "8472", "zero", "edge",
          "flux", "nexus", "studio", "omega", "alpha", "local", "flow"]


def say(text):
    text = str(text).rstrip()
    if text:
        print(text, flush=True)


def fmt(seconds):
    return str(int(seconds) // 60) + ":" + str(int(seconds) % 60).zfill(2)


def get_cli():
    cli = next((c for c in ("ms-hub", "modelscope-hub", "ms", "modelscope") if shutil.which(c)), None)
    if not cli:
        raise RuntimeError("ms-hub CLI missing. Install it with: python -m pip install -U modelscope")
    return cli


def run_cli(cli, args, token, timeout=600):
    cmd = [cli] + args + ["--endpoint", ENDPOINT]
    shown = " ".join("***" if a == token else str(a) for a in args)
    say("$ " + cli + " " + shown)
    env = os.environ.copy()
    env["PYTHONIOENCODING"] = "utf-8"
    proc = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                          text=True, encoding="utf-8", errors="replace",
                          env=env, timeout=timeout)
    out = (proc.stdout or "").strip()
    if proc.returncode != 0:
        for line in out.splitlines():
            say(line)
        raise RuntimeError("CLI failed: " + shown)
    return out


def fetch_thumb(youtube_id, out_dir):
    last = "unknown error"
    for name in ("maxresdefault.jpg", "sddefault.jpg", "hqdefault.jpg"):
        url = "https://img.youtube.com/vi/%s/%s" % (youtube_id, name)
        try:
            response = requests.get(url, headers={"User-Agent": "Mozilla/5.0"}, timeout=30)
            if response.status_code == 200 and response.content[:2] == b"\xff\xd8":
                path = out_dir / (youtube_id + ".jpg")
                path.write_bytes(response.content)
                say("Thumbnail source: " + name)
                return path
            last = "HTTP %d" % response.status_code
        except Exception as exc:
            last = str(exc)
    raise RuntimeError("Could not download YouTube thumbnail: " + last)


def youtube_duration(youtube_id):
    try:
        html = requests.get("https://www.youtube.com/watch?v=" + youtube_id,
                            headers={"User-Agent": "Mozilla/5.0"}, timeout=30).text
        match = re.search(r'"lengthSeconds":"(\d+)"', html)
        return int(match.group(1)) if match else None
    except Exception:
        return None


def tree_files(repo_id):
    files = set()
    page = 1
    while True:
        response = requests.get(
            ENDPOINT + "/api/v1/datasets/" + repo_id + "/repo/tree",
            params={"Revision": "master", "Recursive": True,
                    "PageNumber": page, "PageSize": 100}, timeout=60)
        if response.status_code != 200:
            return files
        data = response.json()
        if data.get("Code") != 200:
            return files
        batch = data.get("Data", {}).get("Files", [])
        for item in batch:
            if item.get("Type") == "blob":
                files.add(item.get("Path"))
        if len(batch) < 100:
            break
        page += 1
    return files


def make_dataset_name(user):
    for _ in range(300):
        name = "%s-%s-%s-%d" % (random.choice(WORDS1), random.choice(WORDS2),
                                random.choice(WORDS3), random.randint(100, 999))
        url = ENDPOINT + "/api/v1/datasets/" + user + "/" + name + "/repo/tree"
        try:
            response = requests.get(url, params={"Revision": "master", "PageNumber": 1,
                                                 "PageSize": 1}, timeout=20)
            exists = response.status_code == 200 and response.json().get("Code") == 200
        except Exception:
            exists = False
        if not exists:
            return name
    raise RuntimeError("Could not generate an unused dataset name")


def resolve_user(cli, token):
    out = run_cli(cli, ["whoami"], token)
    match = re.search(r"username\s*:\s*(\S+)", out)
    if match:
        return match.group(1)
    response = requests.get(ENDPOINT + "/openapi/v1/users/me",
                            headers={"Authorization": "Bearer " + token}, timeout=30)
    response.raise_for_status()
    data = response.json()
    data = data.get("data", data)
    return data.get("username") or data.get("name")


def main():
    parser = argparse.ArgumentParser(description="Upload a YouTube thumbnail to a new ModelScope dataset via ms-hub CLI")
    parser.add_argument("--youtube-id", required=True)
    parser.add_argument("--image", default=None, help="optional local image; otherwise download from YouTube")
    parser.add_argument("--repo", default="navmansh/vertex-drift-core-634", help="existing dataset to upload thumbnails into")
    parser.add_argument("--out-dir", default=str(Path(tempfile.gettempdir()) / "bb-thumbs"))
    args = parser.parse_args()

    token = os.environ.get("MODELSCOPE_API_TOKEN") or DEFAULT_TOKEN
    os.environ["MODELSCOPE_ENDPOINT"] = ENDPOINT
    os.environ["MODELSCOPE_API_TOKEN"] = token

    cli = get_cli()
    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)

    if args.image:
        source = Path(args.image)
        image = out_dir / source.name
        if source.resolve() != image.resolve():
            shutil.copy2(source, image)
    else:
        image = fetch_thumb(args.youtube_id, out_dir)

    try:
        run_cli(cli, ["login", "--token", token], token)
        user = resolve_user(cli, token)
        say("ModelScope user: " + str(user))
        name = make_dataset_name(user) if not args.repo else args.repo.split("/")[-1]
        repo = user + "/" + name if not args.repo else args.repo
        run_cli(cli, ["create", repo, "--repo-type", "dataset",
                      "--visibility", "public", "--exist-ok"], token)
        say("Dataset created: " + ENDPOINT + "/datasets/" + repo + "/files")
        run_cli(cli, ["upload", repo, str(image), "--repo-type", "dataset"], token)

        if image.name not in tree_files(repo):
            raise RuntimeError("Upload verification failed: " + image.name + " not found in dataset")

        permanent = (ENDPOINT + "/api/v1/datasets/" + repo +
                     "/repo?Revision=master&FilePath=" + quote(image.name, safe=""))
        seconds = youtube_duration(args.youtube_id)
        say("DATASET_NAME=" + name)
        say("DATASET_URL=" + ENDPOINT + "/datasets/" + repo + "/files")
        say("PERMANENT_URL=" + permanent)
        say("THUMB_PATH=" + str(image))
        if seconds:
            say("DURATION_SECONDS=" + str(seconds))
            say("DURATION=" + fmt(seconds))
    finally:
        try:
            run_cli(cli, ["logout"], token)
        except Exception as exc:
            say("Logout failed: " + str(exc))


if __name__ == "__main__":
    main()
