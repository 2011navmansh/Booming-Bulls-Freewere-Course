  document.addEventListener('contextmenu', e => e.preventDefault());
  document.addEventListener('dragstart', e => {
    if (e.target.tagName === 'IMG') e.preventDefault();
  });

const FULL = "Learn the fundamentals of technical analysis and stock market trading in this comprehensive masterclass led by Anish Singh Thakur. Designed for aspiring traders, this series breaks down chart patterns, market trends, and actionable trading strategies into easy-to-follow lessons.";
  const SHORT = "Learn the fundamentals of technical analysis and stock market trading in this comprehensive masterclass led by Anish Singh Thakur…";

  function toggleDesc(btn) {
    const d = document.getElementById('desc');
    const more = d.textContent === SHORT;
    d.textContent = more ? FULL : SHORT;
    btn.textContent = more ? 'Read Less' : 'Read More';
  }
  let toastTimer;
  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  const SEASONS = {
    1: [
      ['1','HOW TO START TRADING? || BEGINNERS TRADING COURSE','18:33','Learn the fundamentals of technical analysis and trading in this beginner masterclass.','video-114655.html',''],
      ['2','What is Time Frame in Trading?','15:59','Understand time frames and how to read the market across them.','video-006u24ej.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/signal-lake-8472-487/repo?Revision=master&FilePath=thumbnail-_SHJd7m3KV0-1280x720.jpg'],
      ['3','Candlestick Patterns','23:08','Learn to read candlestick patterns and what the market is saying.','video-dq56as3e.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/pixel-forge-edge-408/repo?Revision=master&FilePath=thumbnail-jAdedNX4pus-1280x720.jpg'],
      ['4','Chart Patterns Trading || Technical Analysis Course','14:09','Learn to identify chart patterns and use them to read the market.','video-7aq8pu.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/tensor-bay-x92-783/repo?Revision=master&FilePath=maxresdefault.jpg'],
      ['5','What is Price Action Trading?','39:11','Learn what price action is and how to read it to make better trading decisions.','video-yk2wmt.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/dataset-stream-lab-880/repo?Revision=master&FilePath=maxresdefault.jpg'],
      ['6','How to draw Trend Lines, Support and Resistance?','16:33','Learn to draw trend lines and spot support and resistance zones on the chart.','video-u6cumel.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/vector-hub-lab-252/repo?Revision=master&FilePath=maxresdefault.jpg'],
      ['7','How to Master Demand & Supply Trading?','19:57','Learn to spot demand and supply zones and trade them with confidence.','video-n3aumd.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/atlas-cache-prime-826/repo?Revision=master&FilePath=maxresdefault.jpg'],
      ['8','How to use RSI Indicator in Trading?','17:27','Learn how the RSI indicator works and how to use it to find trading opportunities.','video-uopjbsl.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/pixel-forge-lab-826/repo?Revision=master&FilePath=maxresdefault.jpg'],
      ['9','What is Fibonacci Retracement? || Trading Strategy','15:22','Learn how Fibonacci retracement levels help you find potential reversal zones.','video-uububd.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/apex-edge-flux-675/repo?Revision=master&FilePath=UUbubd80xco.jpg'],
      ['10','How to Use MT5 Mobile for Forex Trading | Complete MT5 Mobile Tutorial for Beginners 2026','14:39','Learn how to use MT5 mobile for forex trading with this complete MetaTrader 5 mobile tutorial for beginners.','video-ihevatcti3w.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=ihEvaTCti3w.jpg'],
      ['11','How to Use MT5 PC for Forex Trading | Complete MetaTrader 5 PC Tutorial for Beginners Hindi','45:26','Learn how to use the MT5 PC for forex trading with this complete MetaTrader 5 PC tutorial for beginners in Hindi.','video-py_nwxqpaxs.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=pY_NWxQpaxs.jpg'],
      ['12','What is PAPER TRADING? 📝📈','11:00','Learn how paper trading lets you practise strategies with zero risk.','video-8knznl.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/ivory-edge-alpha-536/repo?Revision=master&FilePath=8KNZNl2WIe8.jpg'],
      ['13','How to BACKTEST on Trading View?','19:26','Learn how to backtest your trading strategies on Trading View.','video-z_d7hyo.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/lunar-peak-local-613/repo?Revision=master&FilePath=z_D7hYoGILw.jpg'],
      ['14','How to write TRADING JOURNALS','29:50','Learn how to keep a trading journal to review and improve your trades.','video-au-rjm.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/zenith-drift-zero-175/repo?Revision=master&FilePath=_Au-rJmKgko.jpg'],
      ['15','How to master Trading Psychology in 9 Minutes?','9:28','Learn how to control emotions and build the right mindset for trading.','video-lmxt9t.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/nova-relay-nexus-844/repo?Revision=master&FilePath=lMxt9T3b_a0.jpg'],
      ['16','5 HABITS OF A WINNING TRADER!🤩💰','10:27','Learn the daily habits that help traders stay disciplined and consistent.','video-870tqk.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/pixel-cache-nexus-703/repo?Revision=master&FilePath=870tQKIS_Mk.jpg'],
      ['17','How to Manage Live Trading Positions?','25:52','Learn how to manage open positions and risk while trading live.','video-etesu6i.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/amber-relay-alpha-206/repo?Revision=master&FilePath=ETEsU6iNqYg.jpg'],
      ['18','How to use Price Action in Stock Market?','26:06','Learn how to apply price action concepts in the stock market.','video-verfsao.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/radon-stream-one-291/repo?Revision=master&FilePath=VeRFSaOj6S4.jpg'],
      ['19','What is Liquidity in Trading? || Liquidity Sweep Explained','16:58','Learn what liquidity is and how liquidity sweeps move price.','video-lnvrwq.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/apex-lab-flux-565/repo?Revision=master&FilePath=LnVRWQqfIZs.jpg'],
      ['20','What is FAIR VALUE GAP &amp; Inverse FVG?','26:01','Learn what fair value gaps are and how inverse FVGs help spot trading opportunities.','video-tt5z0o0zzs.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/tensor-drift-edge-587/repo?Revision=master&FilePath=tT5zA0o0Zzs.jpg'],
      ['21','Best Intraday Trading Strategy!🚀 || Sniper Headshot Entry','21:38','Learn a sniper-style intraday entry strategy for precise trade setups.','video-jvzd7uplb5y.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/quartz-forge-192-453/repo?Revision=master&FilePath=jvzd7UPlb5Y.jpg'],
      ['22','5 Steps for Perfect Trading Entry !🎯','13:07','Learn the five steps to plan a precise trading entry.','video-5glwohr6nea.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/pixel-edge-8472-878/repo?Revision=master&FilePath=5glwOHR6nEA.jpg'],
      ['23','How to Control Losses as a Trader || Risk Management','20:21','Learn how to control losses and manage risk to protect your trading capital.','video-z0t-owvrugo.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/lumen-data-8472-545/repo?Revision=master&FilePath=Z0T-OWvruGo.jpg'],
      ['24','How Much LEVERAGE Is Right?','5:03','Learn how much leverage is right for your trading style and risk.','video-e5566kzbpak.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/flux-field-alpha-963/repo?Revision=master&FilePath=E5566kzBPAk.jpg'],
      ['25','Why Most Traders FAIL - Avoid These Mistakes!','6:35','Learn the common trading mistakes that hold most traders back.','video-zenggwgvinq.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/signal-data-flow-385/repo?Revision=master&FilePath=ZenGgWgvINQ.jpg'],
    ],
    2: [
      ['1','How to Start Trading the Right Way in 2026? || Step by Step','28:20','Learn a step-by-step approach to start trading the right way in 2026.','video-9pjqcm-tvrm.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/quartz-frame-192-584/repo?Revision=master&FilePath=9pjqcM-TVrM.jpg'],
      ['2','Forex Trading for Beginners Full Course!','1:00:38','Learn forex trading from scratch with this beginner-friendly full course.','video-runul7efx44.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/nova-drift-edge-154/repo?Revision=master&FilePath=RunUl7eFx44.jpg'],
      ['3','Story of Trader Nicolas Darvas || Trader making $2 Million','24:26','Learn the story of trader Nicolas Darvas and how he made $2 million.','video-sv-afl-fbyc.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/vertex-drift-core-634/repo?Revision=master&FilePath=sv-AfL-fBYc.jpg'],
      ['4','How to do Market Analysis?','20:16','Learn how to read the market and do a proper market analysis.','video-pwqwapbfm.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/tensor-foundry-core-955/repo?Revision=master&FilePath=pwQwWAPBVfM.jpg'],
      ['5','What is a TRADING PLAN?','39:53','Learn how to build a trading plan and trade with a clear roadmap.','video-0pewecxbn2m.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/vector-archive-studio-109/repo?Revision=master&FilePath=0PEWECxBN2M.jpg'],
      ['6','BASIC WORDS IN TRADING!','16:18','Learn the basic trading terms every beginner should know.','video-vuza5r97meq.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/vertex-drift-core-634/repo?Revision=master&FilePath=vuZA5R97mEQ.jpg'],
      ['7','How to Manage time for Trading?','4:09','Learn how to manage your time effectively as a trader.','video-8-bclxjoi04.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/vertex-drift-core-634/repo?Revision=master&FilePath=8-Bclxjoi04.jpg'],
      ['8','7 Advices for New Traders!','12:05','Learn seven practical pieces of advice for new traders.','video-n6ww_v7k47i.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/vertex-drift-core-634/repo?Revision=master&FilePath=N6ww_V7K47I.jpg'],
      ['9','What is INDIA VIX? || India\'s Volatility Index','10:34','Learn what India VIX is and how it measures market volatility.','video-ydizmf33iui.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/vertex-drift-core-634/repo?Revision=master&FilePath=ydIZmf33IuI.jpg'],
      ['10','WHAT IS NIFTY 50?','11:51','Learn what Nifty 50 is and how this index represents the Indian stock market.','video-d6h01vp559i.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/vertex-drift-core-634/repo?Revision=master&FilePath=D6H01vp559I.jpg'],
      ['11','WHAT IS SHORT SELLING?','9:42','Learn what short selling is and how traders profit from falling markets.','video-mrg3p-6ctye.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/vertex-drift-core-634/repo?Revision=master&FilePath=MrG3P-6ctyE.jpg'],
      ['12','How to Grow a Small Account?','3:59','Learn how to grow a small trading account with disciplined risk management.','video-oaadkc2i1we.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/vertex-drift-core-634/repo?Revision=master&FilePath=oaADkC2i1wE.jpg'],
      ['13','How to select Stocks for Trading?','20:38','Learn how to select stocks for trading with a clear process.','video-gm3s0zg1twm.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/vertex-drift-core-634/repo?Revision=master&FilePath=GM3S0Zg1twM.jpg'],
      ['14','How to Start Trading for Students in 2025!','33:31','Learn how students can start trading with the right mindset and plan.','video-hqxoztc2seu.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/vertex-drift-core-634/repo?Revision=master&FilePath=hqXoZtC2sEU.jpg'],
      ['15','Beginner Trading Questions - Answered!','11:07','Get answers to the most common beginner trading questions.','video-seyd92lv2p0.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/vertex-drift-core-634/repo?Revision=master&FilePath=SEYD92Lv2p0.jpg'],
      ['16','Trading for Beginners - Answers to Your Top Questions!','17:03','Get answers to the top questions every beginner trader has.','video--cprtooz6q4.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/vertex-drift-core-634/repo?Revision=master&FilePath=-CprTOoz6Q4.jpg'],
      ['17','Start STOCK MARKET TRADING in 2026! || Stock Market Course','16:55','Learn how to start stock market trading in 2026 with a clear course.','video-jfn15q62jqo.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/vertex-drift-core-634/repo?Revision=master&FilePath=Jfn15q62JQo.jpg'],
      ['18','How to Start Trading in 2026? - In dubbed','30:07','Learn how to start trading in 2026 with dubbed explanations.','video-ty1j-dztm-q.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/vertex-drift-core-634/repo?Revision=master&FilePath=tY1j-dZtm-Q.jpg'],
      ['19','Trading for Beginners 2026 || Complete Step-by-Step Roadmap','23:24','Follow a complete step-by-step roadmap for beginner traders in 2026.','video-ngecbdqxs00.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/vertex-drift-core-634/repo?Revision=master&FilePath=ngEcBdQxs00.jpg'],
      ['20','How to Start Investing in Stocks || Beginner’s Guide','7:00','Learn how to start investing in stocks with this beginner guide.','video-uevdu__mpbq.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/vertex-drift-core-634/repo?Revision=master&FilePath=UEVdu__MpBQ.jpg'],
      ['21','Best Trading Style for Beginners? || Full Guide','15:06','Learn which trading style suits beginners and how to pick one.','video-ufsjq4wq-vg.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/vertex-drift-core-634/repo?Revision=master&FilePath=ufsjQ4wq-Vg.jpg'],
      ['22','Flag And Pole Pattern In Gold?','9:03','Learn how to spot and trade the flag and pole pattern in gold.','video-5xtdto4vpzw.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/vertex-drift-core-634/repo?Revision=master&FilePath=5XTDTo4VPZw.jpg'],
      ['23','Special Candlestick Pattern || Live Trading Example || Anish Singh Thakur','12:06','Learn a special candlestick pattern with a live trading example.','video-vp-3morug0y.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/vertex-drift-core-634/repo?Revision=master&FilePath=vp-3Morug0Y.jpg'],
      ['24','Triangle Breakout Setup || Technical Setup','7:18','Learn how to identify and trade a triangle breakout setup.','video-_krohbfzk3i.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/vertex-drift-core-634/repo?Revision=master&FilePath=_kRoHbfzK3I.jpg'],
      ['25','Fake Retest Breakout || Technical Setup','6:44','Learn how to spot a fake retest breakout and avoid the trap.','video-a2mppv6qk_4.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/vertex-drift-core-634/repo?Revision=master&FilePath=a2mPpV6qK_4.jpg'],
    ],
    3: [
      ['1','Symmetrical Triangle Breakout || Technical Setup','8:55','Learn how to trade a symmetrical triangle breakout setup.','video-ooilogjzudq.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/vertex-drift-core-634/repo?Revision=master&FilePath=OoilOgjzUdQ.jpg'],
      ['2','Nifty Flag & Pole Breakout || Technical Series','7:48','Learn the Nifty flag and pole breakout pattern with live examples.','video-zm9emzopbi0.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/vertex-drift-core-634/repo?Revision=master&FilePath=zm9emzopBi0.jpg'],
      ['3','Best Price Action FOREX Setups','29:02','Learn practical price action setups for FOREX trading.','video-a-vaxig4gzc.html','https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/vertex-drift-core-634/repo?Revision=master&FilePath=a-VAXIg4gZc.jpg'],
      ['4','PRICE ACTION + EMA STRATEGY!','12:42','Learn how to combine price action with the EMA to find high-probability trade setups.','video-vlds7qhIYE8.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=vldS7qhIYE8.jpg'],
      ['5','What is ADX Indicator? || Trading','17:22','Learn what the ADX indicator measures and how to use it to spot strong trends.','video-lxx5pqjr16c.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=lxx5PQJr16c.jpg'],
      ['6','What is VOLUME PROFILE?','6:53','Learn what volume profile is and how to read it to spot high-volume price zones.','video-kkoig1duvei.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=KkoIG1DUVeI.jpg'],
      ['7','Top 5 Technical Mistakes Traders make in Trading!','5:50','Learn the five technical mistakes traders make most often and how to avoid them.','video-7lvh5e6xdie.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=7LVH5e6XDiE.jpg'],
      ['8','Best Indicator for Intraday Trading in Trading View!','10:36','Learn which indicator works best for intraday trading on TradingView and how to use it.','video-v4fyrc5szve.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=V4fYRC5sZYE.jpg'],
      ['9','How to identify Breakouts in Trading? || Types of Breakouts Explained','8:44','Learn how to spot breakouts and understand the different types of breakout setups.','video-r3cbksuitwm.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=r3cbKsUItwM.jpg'],
      ['10','TradingView for Beginners || Complete Step-by-Step Guide (2026)','19:20','Learn how to use TradingView step by step as a beginner, from charts to tools.','video-7kzdk0vz38i.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=7kzdK0vZ38I.jpg'],
      ['11','Candlestick Patterns Explained || Stock Market Trading','16:42','Learn to read candlestick patterns and what they signal on the chart.','video-6sv6edxkkjk.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=6SV6EDXkKJk.jpg'],
      ['12','Master Chart Patterns in Trading | Complete Chart Pattern Guide','16:29','Learn to identify and trade the most common chart patterns.','video-w8xurv63ao.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=W8XueRV63Ao.jpg'],
      ['13','What is VOLUME PROFILE &amp; POC || Full Guide','23:55','Learn how volume profile and POC reveal high-volume price levels.','video-99fq_as8wuo.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=99fQ_As8Wuo.jpg'],
      ['14','How to Use FRVP in Live Trading?','13:36','Learn how to apply FRVP in live trading setups.','video-et4kr2hdxoe.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=eT4kr2HDXoE.jpg'],
      ['15','Basics of Candlesticks for Beginners','19:01','Learn the basics of candlesticks and how to read them on a chart.','video-hwiq-7ug2k4.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=HwIQ-7ug2K4.jpg'],
      ['16','How to get TradingView Premium Features for Free?','8:34','Learn how to access TradingView premium features for free.','video-rfszp7hjdsu.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=RFSZP7HjDSU.jpg'],
      ['17','How to Read Trading Charts? || Market Structure Explained','11:50','Learn how to read market structure with trend, highs and lows.','video-k5tcx5y4yvi.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=k5tcx5y4yVI.jpg'],
      ['18','Fibonacci Trading Strategy 2026 || Masterclass','15:37','Master the Fibonacci trading strategy with complete setups and rules.','video-3gj7mbz0vhs.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=3gj7MbZ0vHs.jpg'],
      ['19','How to Read Charts Like a Professional Trader?','52:11','Learn how to read charts like a professional trader and make better trading decisions.','video-mb0aey9yypg.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=mb0AeY9YyPg.jpg'],
      ['20','How to Use VWAP for Intraday Trading? || Beginner\'s Guide','6:51','Learn how to use VWAP to time intraday trades and read market trends.','video-t04vdiuag4w-s3.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=T04vDiuAG4w.jpg'],
      ['21','New Trader Psychology vs Rich Trader Psychology','11:45','Compare new trader psychology with rich trader psychology and upgrade your mindset.','video-feua_xz8w6c.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=FEUa_Xz8W6c.jpg'],
      ['22','ALERTS TRADING STRATEGY || NIFTY, GOLD &amp; Forex','29:48','Learn an alerts-based trading strategy for Nifty, gold and forex.','video-ezlqgr74dc0.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=Ezlqgr74DC0.jpg'],
      ['23','Forex Trading Strategies || Price Action','26:46','Learn practical price action strategies for forex trading.','video-t3ayxqau_qa.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=T3AyXqau_QA.jpg'],
      ['24','Nifty Live Trading || Price Action','12:01','Watch live Nifty price action trading with real setups.','video-thwdvfbrbrq.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=tHWDvfBrBRQ.jpg'],
      ['25','"OBVIOUSLY" TRADING STRATEGY! || Live Trading 10 Lakh ++ Profit','15:06','See an obvious live trading setup with a big profit example.','video-wriwzdpa-x4.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=WRIWzdPA-x4.jpg'],
    ],
    4: [
      ['1','Forex Trap Trading Strategy || Forex Trading','19:10','Learn the forex trap trading strategy and how to avoid false moves.','video-7llm0hsarpc.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=7LLm0HSarPc.jpg'],
      ['2','What is SMC or SMART MONEY CONCEPT?','26:57','Learn what SMC and smart money concepts are in trading.','video-qvhghbfur8.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=QVHGHFBfur8.jpg'],
      ['3','Options OI is a TRAP!','9:23','Learn why options open interest can trap traders and how to trade smarter.','video-61lsfgorjfk.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=61LsfgoRJFk.jpg'],
      ['4','Secret Trap Trading Strategy REVEALED!','16:35','Learn the secret trap trading strategy revealed with live examples.','video-di3ydbq9b6m.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=DI3ydbq9b6M.jpg'],
      ['5','This Strategy will make you Profitable! 💸','18:30','Learn a practical trading strategy that can help you trade profitably.','video-kakfchv-ylo.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=kakFchv-ylo.jpg'],
      ['6','What is Liquidity in Trading? || Explained in ENGLISH!','14:57','Learn what liquidity is in trading, explained clearly in English.','video-jg_rcghyd1u.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=jG_RCGhYd1U.jpg'],
      ['7','What is FAIR VALUE GAP &amp; Inverse FVG? || Explained in ENGLISH!','23:25','Learn what fair value gaps and inverse FVGs are, explained in English.','video-wlidafawvq.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=wLIdaNFAWVQ.jpg'],
      ['8','Best Intraday Trading Strategy!🚀 || Sniper Headshot Entry in ENGLISH','20:31','Learn a sniper-style intraday entry strategy in clear English.','video-8huu4p25zea.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=8Huu4P25ZEA.jpg'],
      ['9','Best Trading Strategy Anyone Can Learn! (Works in 2025)','10:51','Learn a simple trading strategy anyone can learn and apply.','video-t_vlpxyqj0u.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=T_VlPXyqj0U.jpg'],
      ['10','Nifty Strategy for Intraday Trading || How to Trade Nifty','34:59','Learn an intraday Nifty strategy and how to trade Nifty confidently.','video-gnobyc3zeoo.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=gNoByC3ZEOo.jpg'],
      ['11','Forex Trap Trading Strategy!','19:22','Learn the forex trap trading strategy and spot trap moves early.','video-uua61jn45vm.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=uUa61jN45vM.jpg'],
      ['12','What is Trap Trading? || Reversals Explained','10:11','Learn what trap trading is and how reversals form on the chart.','video-zeqfivsbdg0.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=ZEqfiVSbDG0.jpg'],
      ['13','Simple Entry Strategy for Beginners || Live Trade Example','9:54','Learn a simple entry strategy with a live trade example for beginners.','video-3qxl4h4xb40.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=3QXl4h4Xb40.jpg'],
      ['14','How to use Order Block &amp; FVG ? || Trading Strategy for Gold, Forex &amp; Crypto!','11:35','Learn how to use order blocks and FVG in gold, forex and crypto trading.','video-rtbvzfrirrw.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=RTbVZfriRrw.jpg'],
      ['15','How to Use Pyramiding in Trading? | Multiply Profits Without Extra Risk','11:14','Learn how to use pyramiding to multiply profits on winning trades without taking extra risk.','video-qd6hcjk0y_4.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=qd6hCjK0y_4.jpg'],
      ['16','How to Use Order Flow in Trading? || Masterclass','26:21','Learn how to use order flow in trading and read market buys and sells with confidence.','video-iez--wmesxe.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=ieZ--wMeSxE.jpg'],
      ['17','How to Use Liquidity in Trading? || Masterclass','25:55','Learn how to use liquidity in trading and spot where price is likely to move next.','video-ioboam71mua.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=IOBoaM71MUA.jpg'],
      ['18','Complete ICT Trading Guide for Beginners','54:30','Learn the complete ICT trading guide for beginners, from core concepts to real setups.','video-37upx6li-xe.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=37uPX6Li-xE.jpg'],
      ['19','Learn Trading Nasdaq, Dow Jones &amp; SPY || Live Trade Examples 2023','16:57','Learn how to trade Nasdaq, Dow Jones and SPY with live trade examples from 2023.','video-6klt3qxuqu4.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=6klt3qXuQu4.jpg'],
      ['20','What is OPTION CHAIN? || Option Trading Basics','26:24','Learn what an option chain is and how to read option trading basics on the chart.','video-c3cnq99sl4e.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=C3cNQ99sL4E.jpg'],
      ['21','What is ALGO TRADING?','10:16','Learn what algo trading is and how automated strategies trade the market.','video-w3bgqnsnfdk.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=w3BGQNsNFdk.jpg'],
      ['22','What is Futures Open Interest?','18:31','Learn what futures open interest is and how to use it to read market participation.','video-mumetzp-i14.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=MUmEtZP-i14.jpg'],
      ['23','HOW TO TRADE DOW JONES? || FOREX TRADING','15:54','Learn how to trade Dow Jones in forex trading with practical examples and setups.','video-xk4mrkcrxb8.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=Xk4MrKCrxb8.jpg'],
      ['24','Prop Firm Trading Strategy || Funding Companies Hack','16:15','Learn a prop firm trading strategy to pass funding company challenges and get funded.','video-nwcyonucsc0.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=NwCyONUCsC0.jpg'],
      ['25','The Real Truth About Funded Trading! || Prop Firm Trading','22:45','Learn the real truth about funded trading and how prop firm trading actually works.','video-spjmelwhzk0.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=SpjmELwHzK0.jpg']
    ],
    5: [
      ['1','Best Trading Strategy for Prop Firms with Notes and Examples!','14:02','Learn the best trading strategy for prop firms with notes and examples to clear funding challenges.','video-lb4yel3ncws.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=Lb4yel3nCws.jpg'],
      ['2','Prop Firm Rules Explained || Funded Friday','23:25','Learn the prop firm rules and how funded accounts work in this Funded Friday session.','video-y1tss__5cbo.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=y1TsS__5Cbo.jpg'],
      ['3','How to Start Options Trading in 2026','50:06','Learn how to start options trading in 2026 with a clear beginner-friendly approach.','video-yyo7xsf8ris-s5.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=YYO7xSF8Ris.jpg'],
      ['4','What is Prop Firm? || Beginner’s Guide','13:49','Learn what a prop firm is and how funded trading works with this beginner guide.','video-8bxoua7avxi-s5.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=8bxOuA7AVXI.jpg'],
      ['5','Best Nifty Intraday Trading Strategy || Beginner’s Guide','8:26','Learn a beginner-friendly intraday trading strategy for Nifty.','video-itwmiqyljg-s5.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=iTWMIaqYLJg.jpg'],
      ['6','Forex Analysis || Learn How to do Forex Analysis? || Anish Singh Thakur || Booming Bulls','23:55','Learn how to analyze the forex market and make better trading decisions.','video-qlea6k-ucuq-s5.html','https://i.imageupload.app/30fb361a6ae74e381543.jpeg'],
      ['7','Taxation for Traders || Anish Singh Thakur || Booming Bulls','24:47','Learn how taxation works for traders and how to manage your trading taxes properly.','video-me5vjmyfhac-s5.html','https://i.imageupload.app/7b6299190c5de78e5a6d.jpeg'],
      ['8','How to Recover from Loss? || Risk Management || Anish Singh Thakur || Booming Bulls','20:05','Learn how to recover from trading losses with proper risk management and discipline.','video-psfzwxhu_w-s5.html','https://i.imageupload.app/80cd3e360f60bfb0dec2.jpeg'],
      ['9','Learn Forex Trading || Live Trading || Anish Singh Thakur || Booming Bulls','11:22','Learn forex trading with a live trading session and real market examples.','video-inj5xtlcfda-s5.html','https://i.imageupload.app/e7b31e428683483031c5.jpeg'],
      ['10','BEST FOREX INTRADAY STRATEGY! || Learn Forex Trading || Anish Singh Thakur || Booming Bulls','22:41','Learn the best forex intraday trading strategy with clear entries and rules.','video-hj56fabq2c8-s5.html','https://i.imageupload.app/e1bc70df1cd5bf9d1fdb.jpeg'],
      ['11','BASICS OF FOREX TRADING 2024 || Anish Singh Thakur || Booming Bulls','18:41','Learn the basics of forex trading and how the forex market works from scratch.','video-v-ellqqs0rq-s5.html','https://i.imageupload.app/34aa4c94e5fd51b167e1.jpeg'],
      ['12','The Only Forex Video You Will Ever Need || Anish Singh Thakur || Booming Bulls','1:26:49','The complete forex guide — everything you need to trade forex in one video.','video-e2omijlhcbo-s5.html','https://i.imageupload.app/a1cbbea5d7ff269e5b16.jpeg'],
      ['13','How to start CRYPTO TRADING?','21:26','Learn how to start crypto trading from scratch with a simple beginner guide.','video-bs8lhixjrsg-s5.html','https://i.imageupload.app/e506b0fbff6423eeee8a.jpeg'],
      ['14','Forex Trading in India || Exposed','15:23','Learn the truth about forex trading in India — is it legal, safe and how to trade properly.','video-spp0kh4c-4e-s5.html','https://i.imageupload.app/9fdb7463da6d7773f6fa.jpeg'],
      ['15','How to TRADE GOLD LIKE A PRO?','15:32','Learn how to trade gold like a pro with the right strategy and risk management.','video-hxbwaconvqa-s5.html','https://i.imageupload.app/4d84c5e805127ecad800.jpeg'],
      ['16','How to Shift from Indian Market to Forex Market?','13:04','Learn how to shift from the Indian market to the forex market step by step.','video-kz6pslylrb0-s5.html','https://i.imageupload.app/7e6ed113e959cb56ac80.jpeg'],
      ['17','Best Gold Trading Strategy 2025 | Trade XAUUSD Step by Step','12:07','Learn the best gold trading strategy for 2025 and trade XAUUSD step by step.','video-1hzmosd34vq-s5.html','https://i.imageupload.app/9ebdbeb8d12711eb3d6f.jpeg'],
      ['18','Gold Trading Strategy That Made $14,000!💰','5:14','See the gold trading strategy that made $14,000 with clear live trade breakdowns.','video-chd5rx8sj8i-s5.html','https://i.imageupload.app/7ea40cdb1b00d42859df.jpeg'],
      ['19','The Ultimate Forex Trading Companion App 🚀 || Market Genius','8:03','Discover the ultimate forex trading companion app — Market Genius explained.','video-u-xrwg1veoa-s5.html','https://i.imageupload.app/86f0774e4b89449f2ae2.jpeg'],
      ['20','Forex Trading Strategy for Beginners!','13:50','Learn a simple forex trading strategy designed specially for beginners.','video-tiqetwwc1-8-s5.html','https://i.imageupload.app/52264af9af06ab91277c.jpeg'],
      ['21','Best Gold Trading Strategy Explained || Entries, Exits &amp; Risk Management','15:46','Learn the best gold trading strategy with complete entries, exits and risk management rules.','video-zygul82nss4-s5.html','https://i.imageupload.app/5450f50abeea95b7db18.jpeg'],
      ['22','Crypto Trading Full Course || Trade from India','51:25','A complete crypto trading course for traders from India.','video-qpbdlsiea3s-s5.html','https://i.imageupload.app/097fa2883a0cfcf3a9df.jpeg'],
      ['23','Forex and Gold Advanced Course','45:18','Advanced forex and gold trading concepts after the basics.','video-w_2lwstpvqg-s5.html','https://i.imageupload.app/e1957034601ea84613be.jpeg'],
      ['24','Forex Trading Full Course 2026','46:37','A complete forex trading course covering the full market base.','video-pvobytxaltw-s5.html','https://i.imageupload.app/f20e54369ac7ca58e090.jpeg'],
      ['25','PSYCHOLOGY FOR OPTIONS TRADER','13:43','Learn the psychology needed to trade options with discipline and control your emotions.','video-jxtijntlvww-s5.html','https://i.imageupload.app/bf84533fc302d025ed47.jpeg']
    ],
    6: [
      ['1','PSYCHOLOGY OF FOREX TRADERS','8:54','Learn the psychology of forex traders and how to master your trading mindset.','video-rn3uqm8ql_u.html','https://i.imageupload.app/f5062341cd0f1e9f8875.jpeg'],
      ['2','Advanced Option Trading Psychology 2024','9:15','Learn advanced option trading psychology and how to control your mindset in trades.','video-ymsber0odpa.html','https://i.imageupload.app/c47aa3a72202d54a2faa.jpeg'],
      ['3','How to recover from Losing Streak? || Options Trading','13:27','Learn how to recover from a losing streak in options trading and bounce back stronger.','video-z6lhxwiqfzc.html','https://i.imageupload.app/1f387081ac37ce5434ba.jpeg'],
      ['4','Trading for Beginners 2026 || Complete Step-by-Step Roadmap','23:24','Learn a complete step-by-step roadmap for beginner traders in 2026.','video-ngecbdqxs00-opt.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=ngEcBdQxs00.jpg'],
      ['5','How to Start Options Trading in 2026','50:06','Learn how to start options trading in 2026 with a clear beginner-friendly approach.','video-yyo7xsf8ris.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=YYO7xSF8Ris.jpg'],
      ['6','How to Read Charts Like a Professional Trader','52:11','Learn how to read charts like a professional trader and make better trading decisions.','video-mb0ae9yypg.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=mb0AeY9YyPg.jpg'],
      ['7','How to Control Losses as a Trader | Risk Management','20:21','Learn how to control losses and manage risk to protect your trading capital.','video-z0towvrugo.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=Z0T-OWvruGo.jpg'],
      ['8','3 Trading Psychology Mistakes You Must Correct','24:18','Learn the three trading psychology mistakes you must correct to stay disciplined.','video-lyr7pbtcors.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=lYr7pBtCORs.jpg'],
      ['9','How to Use VWAP for Intraday Trading','6:51','Learn how to use VWAP to time intraday trades and read market trends.','video-t04vdiuag4w.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=T04vDiuAG4w.jpg'],
      ['10','Best Nifty Intraday Trading Strategy','8:26','Learn a beginner-friendly intraday trading strategy for Nifty.','video-itwmiqyljg.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=iTWMIaqYLJg.jpg'],
      ['11','Nifty Options Live Trading Example','15:20','Watch a live Nifty options trading example with real trade setups.','video-eep21kg73ja.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=eep21kG73jA.jpg'],
      ['12','Advanced Forex Trading Psychology 2024','7:23','Learn advanced forex trading psychology and how to control your mindset in the forex market.','video-cbk7mbrdbc4.html','https://i.imageupload.app/b395d27bd09765f05fca.jpeg'],
      ['13','Advanced Gold Trading Psychology 2024','8:51','Learn advanced gold trading psychology and how to control your mindset while trading gold.','video-xy6csgjtiyo.html','https://i.imageupload.app/d8963bc7ba1ca10f7550.jpeg'],
      ['14','5 HABITS OF A LOSING TRADER! 😣📉','9:56','Learn the five habits of a losing trader so you can avoid them and trade smarter.','video-gvxmqj5t8xm.html','https://i.imageupload.app/23ffc7c2869c68d24253.jpeg'],
      ['15','PSYCHOLOGY IS FAKE?🤯','11:15','Is trading psychology really fake? Learn the truth about trader psychology in this video.','video-fsuhtgcapqw.html','https://i.imageupload.app/de07a3703da4531cc627.jpeg'],
      ['16','WHAT IS LUCK?🤔','8:28','What is luck in trading? Learn how luck really works and why skill matters more.','video-qm5dj_eahdc.html','https://i.imageupload.app/2567e3757d9e2d8a0f7f.jpeg'],
      ['17','How to Recover Losses in Trading? 📈','10:56','Learn how to recover losses in trading and come back stronger from drawdowns.','video-nsx2fhn0bew.html','https://i.imageupload.app/3800924993d4ce8bdcb8.jpeg'],
      ['18','BEST TRADING JOURNAL! 📚','19:39','Learn how to keep the best trading journal to track and improve your trades.','video-gooljpat1ew.html','https://i.imageupload.app/735a69dee1fc02be0e4d.jpeg'],
      ['19','Why SCALPING will Destroy your Trading Career!','7:11','Learn why scalping can destroy your trading career and what to do instead.','video-6cdupi_mwiq.html','https://i.imageupload.app/cc4cc38635f1a691003e.jpeg'],
      ['20','Psychological Mistakes in Trading! 😨','8:33','Learn the common psychological mistakes in trading and how to fix them.','video--njr2vqe7wg.html','https://i.imageupload.app/5f3b14dcffce468b16f4.jpeg'],
      ['21','$35,000 Gold Profit Trade Logic Explained! || YT Live - 16th Jan, 2026','7:47','See the complete logic behind a $35,000 gold profit trade explained live.','video-maevcp0swaa.html','https://i.imageupload.app/8aba6a94608c1acf7c03.jpeg'],
      ['22','How I made $1,12,000+ Profits in Gold!💰 || Trade Logic Explained','5:21','See how $1,12,000+ profits were made in gold with the complete trade logic explained.','video-9pt7ttrluqs.html','https://i.imageupload.app/fec324963b8dee6f00e3.jpeg'],
      ['23','99% Traders Ignore These 3 Psychology Points! || Psychology in Trading','6:43','Learn the 3 psychology points 99% traders ignore in trading.','video--x7wwxzs0ze.html','https://i.imageupload.app/372a7369cd4c663f625b.jpeg'],
      ['24','Psychology Behind My $125,000 Gold Trade || Live Trading','12:07','See the psychology behind a $125,000 gold trade in this live trading session.','video-6jid-awvika.html','https://i.imageupload.app/44fa4c47d35eb3ee1df1.jpeg'],
      ['25','Psychology Behind My $64,000 Trade','14:21','See the psychology behind a $64,000 trade explained in detail.','video-urwstef5rjm.html','https://i.imageupload.app/181849e24d98946aa5d2.jpeg'],
      ['26','Trading Psychology of Millionaires','8:31','Learn the trading psychology habits used by millionaire traders.','video-nixqw4gkuou.html','https://i.imageupload.app/ae64d0589cf7d6722128.jpeg'],
      ['27','Psychology Behind My $60,000+ Gold Trade.','21:39','See the psychology behind a $60,000+ gold trade broken down step by step.','video-1uz-_nwjsdy.html','https://i.imageupload.app/665811c8b7eab5ffeb62.jpeg'],
      ['28','Psychology Behind My $1,50,000+ Bitcoin &amp; NASDAQ Trade.','12:43','See the psychology behind a $1,50,000+ Bitcoin and NASDAQ trade.','video-9sfhlfrgnzm.html','https://i.imageupload.app/e919eedbe1b114897985.jpeg'],
      ['29','Psychology Behind My $1,40,000+ Gold &amp; Bitcoin Trade','26:03','See the psychology behind a $1,40,000+ gold and Bitcoin trade explained.','video-9ogcdvp7kai.html','https://i.imageupload.app/0c9efd056107b331800e.jpeg'],
      ['30','Psychology Behind My $1,70,000+ Gold &amp; Bitcoin Trade','22:22','See the psychology behind a $1,70,000+ gold and Bitcoin trade explained.','video-lx7hmlxrrlk.html','https://i.imageupload.app/db277166b010ae5a7fee.jpeg']
    ],
    7: [
      ['1','Trading for Beginners 2026 | Complete Step-by-Step Roadmap','23:24','Start with a complete step-by-step trading roadmap for beginners.','video-ngecbdqxs00-crypto.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=ngEcBdQxs00.jpg'],
      ['2','How to Read Charts Like a Professional Trader','52:11','Build a strong foundation in reading price charts like a professional.','video-mb0aey9yypg-crypto.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=mb0AeY9YyPg.jpg'],
      ['3','How to Control Losses as a Trader | Risk Management','20:21','Learn to control losses and manage risk before applying any strategy.','video-z0t-owvrugo-crypto.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=Z0T-OWvruGo.jpg'],
      ['4','3 Trading Psychology Mistakes You Must Correct','24:18','Spot and fix the common trading psychology mistakes early.','video-lyr7pbtcors-crypto.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=lYr7pBtCORs.jpg'],
      ['5','Complete ICT Trading Guide for Beginners','54:30','Learn the core concepts of ICT trading from scratch.','video-37upx6li-xe-crypto.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=37uPX6Li-xE.jpg'],
      ['6','How to Use Liquidity in Trading | Masterclass','25:55','Understand liquidity concepts after learning the ICT basics.','video-ioboam71mua-crypto.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=IOBoaM71MUA.jpg'],
      ['7','How to Use Order Flow in Trading | Masterclass','26:21','Explore advanced order flow concepts last in the sequence.','video-iez--wmesxe-crypto.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=ieZ--wMeSxE.jpg'],
      ['8','Crypto Trading Full Course | Trade from India','51:25','A complete crypto trading course for traders from India.','video-qpbdlsiea3s-crypto.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=qPBdLsiEa3s.jpg']
    ],
    8: [
      ['1','Trading for Beginners 2026 | Complete Step-by-Step Roadmap','23:24','Start with a complete step-by-step trading roadmap for beginners.','video-ngecbdqxs00-forex.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=ngEcBdQxs00.jpg'],
      ['2','Best Trading Style for Beginners | Full Guide','15:06','Find the trading style that fits you before choosing a strategy.','video-ufsjq4wq-vg-forex.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=ufsjQ4wq-Vg.jpg'],
      ['3','How to Read Charts Like a Professional Trader','52:11','Build a strong foundation in reading price charts like a professional.','video-mb0aey9yypg-forex.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=mb0AeY9YyPg.jpg'],
      ['4','How to Read Trading Charts | Market Structure Explained','11:50','Learn market structure with trend, high and low explained.','video-k5tcx5y4yvi-forex.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=k5tcx5y4yVI.jpg'],
      ['5','How to Control Losses as a Trader | Risk Management','20:21','Learn to control losses and manage risk before applying any strategy.','video-z0t-owvrugo-forex.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=Z0T-OWvruGo.jpg'],
      ['6','3 Trading Psychology Mistakes You Must Correct','24:18','Spot and fix the common trading psychology mistakes early.','video-lyr7pbtcors-forex.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=lYr7pBtCORs.jpg'],
      ['7','Forex Trading Full Course 2026','46:37','A complete forex trading course covering the full market base.','video-pvobytxaltw-forex.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=PvObytxaLTw.jpg'],
      ['8','Complete ICT Trading Guide for Beginners','54:30','Learn the core concepts of ICT trading from scratch.','video-37upx6li-xe-forex.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=37uPX6Li-xE.jpg'],
      ['9','How to Use Liquidity in Trading | Masterclass','25:55','Understand liquidity concepts after learning the ICT basics.','video-ioboam71mua-forex.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=IOBoaM71MUA.jpg'],
      ['10','How to Use Order Flow in Trading | Masterclass','26:21','Explore advanced order flow concepts later in the course.','video-iez--wmesxe-forex.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=ieZ--wMeSxE.jpg'],
      ['11','Forex and Gold Advanced Course','45:18','Advanced forex and gold trading concepts after the basics.','video-w_2lwstpvqg-forex.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=W_2LWsTpVqg.jpg'],
      ['12','What is Prop Firm | Beginner\'s Guide','13:49','Learn what prop firms are before paying for a challenge.','video-8bxoua7avxi-forex.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=8bxOuA7AVXI.jpg']
    ],
    9: [
      ['1','Should You Invest in the Stock Market Right Now?','9:43','A short intro to why the stock market is worth learning.','video-03vmp-ps7ay-stock.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=03vmP-pS7AY.jpg'],
      ['2','How to Start Investing in Stocks | Beginner\'s Guide','7:00','Learn the basics of demat accounts and how to buy stocks.','video-uevdu__mpbq-stock.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=UEVdu__MpBQ.jpg'],
      ['3','Trading for Beginners 2026 | Complete Step-by-Step Roadmap','23:24','A complete step-by-step roadmap for beginner traders.','video-ngecbdqxs00-stock.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=ngEcBdQxs00.jpg'],
      ['4','Best Trading Style for Beginners | Full Guide','15:06','Decide between intraday, swing and long-term trading first.','video-ufsjq4wq-vg-stock.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=ufsjQ4wq-Vg.jpg'],
      ['5','How to Control Losses as a Trader | Risk Management','20:21','Learn loss control before starting the bigger course.','video-z0t-owvrugo-stock.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=Z0T-OWvruGo.jpg'],
      ['6','3 Trading Psychology Mistakes You Must Correct','24:18','Fix common trading psychology mistakes early on.','video-lyr7pbtcors-stock.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=lYr7pBtCORs.jpg'],
      ['7','Basic to Advanced Stock Market Trading Course','59:59','A complete course from basics to advanced stock market trading.','video-iogynoedzdk-stock.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=iogYnOEDzdk.jpg'],
      ['8','The Ultimate Nifty & Stock Trading Strategy!','15:26','Learn the ultimate Nifty and stock trading strategy with clear entries, risk rules and live examples.','video-ykti-vemwc0-stock.html','https://dl.linkhost.dpdns.org/api/v1/datasets/naveensem/lunar-vault-x92-917/repo?Revision=master&FilePath=yKtI-VEMwC0.jpg']
    ]
  };
  const SEASON_NAMES = { 6: 'Season 6', 7: 'Crypto Trading Course By Booming bulls', 8: 'Forex Trading || Booming Bulls', 9: 'Stock Market Trading || booming bulls' };
  const SEASON_POSTERS = {};
  let currentSeason = 1, newest = false;

  function renderMenu() {
    var totalSeasons = document.getElementById('totalSeasons');
    if (totalSeasons) totalSeasons.textContent = Object.keys(SEASONS).length;
    var totalEpisodes = document.getElementById('totalEpisodes');
    if (totalEpisodes) totalEpisodes.textContent = Object.keys(SEASONS).reduce(function (n, k) { return n + SEASONS[k].length; }, 0);
    var runtime = 0;
    Object.keys(SEASONS).forEach(function (k) {
      SEASONS[k].forEach(function (e) {
        var parts = e[2].split(':').map(Number);
        if (parts.length === 2) runtime += parts[0] * 60 + parts[1];
        else if (parts.length === 3) runtime += parts[0] * 3600 + parts[1] * 60 + parts[2];
      });
    });
    var totalRuntime = document.getElementById('totalRuntime');
    if (totalRuntime) totalRuntime.textContent = (Math.round(runtime / 360) / 10) + 'h';
    document.getElementById('seasonMenu').innerHTML = Object.keys(SEASONS).map(n => `
      <button type="button" class="season__item ${n == currentSeason ? 'sel' : ''}" onclick="pickSeason(this,${n})">
        <span class="season__poster sp${n}"><img src="${SEASON_POSTERS[n] || 'https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/dataset-stream-prime-288/repo?Revision=master&FilePath=60e03f7c99ce5d0001108472-198x149-1x.avif'}" alt="" /></span>
        <span class="season__text"><span class="season__name">${SEASON_NAMES[n] || ("Season " + n)}</span><span class="season__count">${SEASONS[n].length ? (SEASONS[n].length + ' ' + (SEASONS[n].length === 1 ? 'episode' : 'episodes')) : 'Coming soon'}</span></span>
        <svg class="season__check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4.5 4.5L19 7"/></svg>
      </button>`).join('') + `
      <button class="season__item season__song" onclick="location.href='booming-bulls-theme-song.html'">
        <span class="season__poster sp6"><img src="https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/dataset-stream-192-752/repo?Revision=master&amp;FilePath=maxresdefault.jpg" alt="" /></span>
        <span class="season__text"><span class="season__name">Booming Bulls Theme Song</span><span class="season__count">Audio • 1:55</span></span>
        <svg class="season__go" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12-7.5z"/></svg>
      </button>
      <button class="season__item season__song" onclick="location.href='booming-bulls-live-stream-intro.html'">
        <span class="season__poster sp6"><img src="https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/vertex-drift-core-634/repo?Revision=master&FilePath=PhjxuwXHNbM.jpg" alt="" /></span>
        <span class="season__text"><span class="season__name">Booming Bulls Live Stream Intro</span><span class="season__count">Video • 1:30</span></span>
        <svg class="season__go" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12-7.5z"/></svg>
      </button>`;
  }
  function renderEpisodes() {
    const all = SEASONS[currentSeason];
    const list = newest ? [...all].reverse() : all;
    document.getElementById('episodes').innerHTML = list.map((e, i) => `
      <a class="ep js-reveal" style="--d:${i * 80}ms" href="${e[4] || 'video-114655.html'}">
        <div class="ep__thumb t${(i % 8) + 1}">
          ${e[5] ? `<img class="ep__img" src="${e[5]}" alt="" />` : (i === 0 ? `<img class="ep__img" src="https://dl.linkhost.dpdns.org/api/v1/datasets/navmansh/quartz-grid-x92-399/repo?Revision=master&FilePath=hqdefault.webp" alt="" />` : '')}
          <span class="ep__badge">E${e[0]}</span>
          <span class="ep__eye"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.6"/></svg></span>
          <span class="ep__time">${e[2]}</span>
        </div>
        <div class="ep__title">${e[1]}</div><div class="ep__desc">${e[3]}</div>
      </a>`).join('');
    if (typeof initReveals === 'function') initReveals();
    updateRail();
  }

  const episodesEl = document.getElementById('episodes');
  const epRail = document.querySelector('.ep-rail');
  const epPrevBtn = document.getElementById('epPrev');
  const epNextBtn = document.getElementById('epNext');
  function updateRail() {
    const max = episodesEl.scrollWidth - episodesEl.clientWidth;
    epPrevBtn.classList.toggle('disabled', episodesEl.scrollLeft <= 2);
    epNextBtn.classList.toggle('disabled', episodesEl.scrollLeft >= max - 2);
  }
  function railStep(dir) {
    const card = episodesEl.querySelector('.ep');
    const gap = parseFloat(getComputedStyle(episodesEl).columnGap) || 0;
    const step = card ? card.getBoundingClientRect().width + gap : episodesEl.clientWidth * .8;
    episodesEl.scrollBy({ left: dir * step * 4, behavior: 'smooth' });
  }
  epPrevBtn.addEventListener('click', () => railStep(-1));
  epNextBtn.addEventListener('click', () => railStep(1));
  episodesEl.addEventListener('scroll', updateRail, { passive: true });
  window.addEventListener('resize', updateRail);
  document.addEventListener('wheel', e => {
    if (!e.shiftKey) return;
    const r = epRail.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
    const delta = e.deltaY || e.deltaX;
    if (!delta) return;
    e.preventDefault();
    e.stopPropagation();
    episodesEl.scrollLeft += delta * 2.5;
    updateRail();
  }, { passive: false, capture: true });

  /* progressive scroll reveals — content only hides once JS confirms it is below the fold */
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); obs.unobserve(entry.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  function initReveals() {
    document.querySelectorAll('.js-reveal:not(.in):not(.scroll-reveal)').forEach(el => {
      if (el.getBoundingClientRect().top > innerHeight - 60) {
        el.classList.add('scroll-reveal');
        revealObserver.observe(el);
      }
    });
  }

  function crossFade(fn) {
    const row = document.getElementById('episodes');
    row.classList.add('switching');
    setTimeout(() => { fn(); row.classList.remove('switching'); }, 200);
  }
  function pickSeason(btn, n) {
    currentSeason = n;
    var seasonName = SEASON_NAMES[n] || ('Season ' + n);
    document.getElementById('seasonLabel').textContent = seasonName;
    document.querySelectorAll('.season__item').forEach(b => b.classList.remove('sel'));
    btn.classList.add('sel');
    document.getElementById('season').classList.remove('open');
    crossFade(renderEpisodes);
    toast('Showing ' + seasonName);
  }
  window.pickSeason = pickSeason;
  document.getElementById('epFilter').addEventListener('input', e => {
    const q = e.target.value.toLowerCase();
    document.querySelectorAll('.ep').forEach(card => {
      card.style.display = card.textContent.toLowerCase().includes(q) ? '' : 'none';
    });
    updateRail();
  });

  renderMenu();
  renderEpisodes();
  initReveals();
