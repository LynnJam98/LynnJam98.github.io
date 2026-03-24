/* ========================================
   神祕運勢占卜 — 主程式
   ======================================== */

// ===========================================
// ★ 占卜結果資料（集中管理，方便修改）
// ===========================================
const FORTUNE_DATA = [
  {
    type: "🌟 大吉",
    icon: "🌟",
    stars: 5,
    work: "職場上將迎來重大突破，把握表現機會，升遷加薪就在眼前！",
    study: "學習效率超高，靈感不斷，考試勢如破竹！",
    love: "桃花朵朵開，單身者有機會遇到命中注定的那個人！",
    money: "財運亨通，投資理財皆順利，可能有意外收入！",
    quote: "「你就是那個天選之人！今天做什麼都會順利✨」"
  },
  {
    type: "🎉 上吉",
    icon: "🎉",
    stars: 5,
    work: "工作上得到貴人相助，困難迎刃而解，表現亮眼！",
    study: "學業進展神速，複雜概念一點就通，要持續保持！",
    love: "感情升溫，和另一半的關係更加甜蜜，單身者勇敢告白吧！",
    money: "正財運極佳，努力工作將獲得相應回報！",
    quote: "「宇宙都在幫你，放手去做吧！🚀」"
  },
  {
    type: "😊 中吉",
    icon: "😊",
    stars: 4,
    work: "工作穩定向好，雖無大驚喜但穩步前進，耐心等待時機。",
    study: "學習狀態不錯，適合複習舊知識並嘗試新領域。",
    love: "感情平穩發展，適合與伴侶規劃未來，或靜待緣分到來。",
    money: "財運平穩，適合儲蓄，不宜衝動消費。",
    quote: "「穩穩的幸福最珍貴，繼續加油 💪」"
  },
  {
    type: "🍀 小吉",
    icon: "🍀",
    stars: 4,
    work: "工作上有小驚喜，同事關係和諧，團隊合作順暢。",
    study: "學業上會有小進步，保持好奇心就能發現新的突破口。",
    love: "可能有令人心動的小互動，保持微笑和開放的心態！",
    money: "會有小額意外收入，省下的零錢記得存起來！",
    quote: "「小確幸正在向你招手，記得接住它 🍀」"
  },
  {
    type: "⭐ 吉",
    icon: "⭐",
    stars: 3,
    work: "工作運不錯，但要注意細節，避免因粗心犯錯。",
    study: "適合靜下心來好好讀書，效果會比預期的更好！",
    love: "感情方面順其自然就好，不必刻意追求，緣分自會到來。",
    money: "財運尚可，量入為出，做好預算規劃。",
    quote: "「平凡的日子裡藏著不平凡的驚喜 ⭐」"
  },
  {
    type: "🌤️ 半吉",
    icon: "🌤️",
    stars: 3,
    work: "工作有好有壞，遇到挑戰別氣餒，轉角就會看見曙光。",
    study: "學習時可能遇到瓶頸，換個方法試試，柳暗花明又一村！",
    love: "感情波動起伏，溝通是化解誤會的最佳良藥。",
    money: "財運起伏不定，適合觀望，暫緩大筆支出。",
    quote: "「雨後總會天晴，相信自己的力量 🌈」"
  },
  {
    type: "🌙 末吉",
    icon: "🌙",
    stars: 2,
    work: "工作壓力稍大，記得適度休息，不要過度逼迫自己。",
    study: "學習效率偏低，建議分段學習，搭配適度放鬆。",
    love: "感情需要多一點耐心和傾聽，別因小事而爭執。",
    money: "財運偏弱，減少不必要的開支，量力而為。",
    quote: "「暫時的低潮只是為了迎接更精彩的明天 🌙」"
  },
  {
    type: "🔮 末小吉",
    icon: "🔮",
    stars: 2,
    work: "工作中可能碰到小障礙，保持冷靜就能順利化解。",
    study: "讀書容易分心，試試番茄鐘工作法，專注力會提升！",
    love: "暗戀的心情讓人焦躁，但時機未到，默默守護也是一種浪漫。",
    money: "小心衝動購物！買東西前先想三秒鐘。",
    quote: "「耐心是通往成功的捷徑，別急 🔮」"
  },
  {
    type: "🌊 小凶",
    icon: "🌊",
    stars: 1,
    work: "工作上可能與人產生摩擦，深呼吸，退一步海闊天空。",
    study: "考試運稍弱，但臨時抱佛腳不如平時積累，努力不會白費。",
    love: "感情上容易有誤解，記得坦誠相對，真誠是最好的武器。",
    money: "注意「守財」，今天不太適合大額消費或借貸。",
    quote: "「每一次跌倒都是為了更帥的站起來 💫」"
  },
  {
    type: "🐢 凶",
    icon: "🐢",
    stars: 1,
    work: "工作壓力爆表？沒關係，今天就當作練功日，所有經驗都有價值。",
    study: "書念不進去別焦慮，放下書本走一走，靈感往往在放鬆時到來。",
    love: "感情事別太鑽牛角尖，有時候放手也是一種溫柔。",
    money: "荷包可能會有點緊，但這正是學習理財的好機會！",
    quote: "「低谷期是人生存檔點，下一關一定更精彩！🎮」"
  },
  {
    type: "🌈 變吉",
    icon: "🌈",
    stars: 3,
    work: "工作上事情一開始不順，但會突然迎來轉機，柳暗花明！",
    study: "學業上的瓶頸將在某個瞬間突破，繼續堅持！",
    love: "感情中可能有一場美麗的誤會，最終會發現對方的真心。",
    money: "看似破財，其實是花在值得的地方，長遠來看是賺到的！",
    quote: "「人生的劇情反轉才是最好看的！🌈」"
  },
  {
    type: "🦄 奇運",
    icon: "🦄",
    stars: 4,
    work: "你可能會收到一個出乎意料的邀約或機會，勇敢接受！",
    study: "冷門知識突然派上用場，那些奇怪的興趣終於被認可了！",
    love: "會在意想不到的場合遇到有趣的人，保持開放的心！",
    money: "可能撿到折扣優惠或朋友請客，小運氣不斷！",
    quote: "「今天的你是被獨角獸選中的幸運兒！🦄」"
  }
];

// ===========================================
// DOM 元素
// ===========================================
const $orbWrapper = document.getElementById("orb-wrapper");
const $orbCanvas  = document.getElementById("orb-canvas");
const $loadingArea = document.getElementById("loading-area");
const $homeSection = document.getElementById("home-section");
const $resultSection = document.getElementById("result-section");
const $btnRetry   = document.getElementById("btn-retry");

const $resultIcon  = document.getElementById("result-icon");
const $resultType  = document.getElementById("result-type");
const $resultStars = document.getElementById("result-stars");
const $detailWork  = document.getElementById("detail-work");
const $detailStudy = document.getElementById("detail-study");
const $detailLove  = document.getElementById("detail-love");
const $detailMoney = document.getElementById("detail-money");
const $resultQuote = document.getElementById("result-quote");

// ===========================================
// 上次結果索引（避免連續相同結果）
// ===========================================
let lastIndex = -1;

// ===========================================
// 水晶球 Canvas 繪製
// ===========================================
function drawOrb(ctx, w, h, t) {
  ctx.clearRect(0, 0, w, h);
  const cx = w / 2, cy = h / 2, r = 75;

  // 外圈光暈
  const glowGrad = ctx.createRadialGradient(cx, cy, r * 0.5, cx, cy, r * 1.4);
  glowGrad.addColorStop(0, "rgba(167,139,250,0.08)");
  glowGrad.addColorStop(1, "rgba(167,139,250,0)");
  ctx.fillStyle = glowGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.4, 0, Math.PI * 2);
  ctx.fill();

  // 球體漸層
  const ballGrad = ctx.createRadialGradient(cx - 15, cy - 20, 10, cx, cy, r);
  ballGrad.addColorStop(0, "rgba(196,181,253,0.7)");
  ballGrad.addColorStop(0.5, "rgba(124,58,237,0.5)");
  ballGrad.addColorStop(1, "rgba(11,14,26,0.9)");
  ctx.fillStyle = ballGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();

  // 高光
  const hlGrad = ctx.createRadialGradient(cx - 22, cy - 28, 2, cx - 22, cy - 28, 30);
  hlGrad.addColorStop(0, "rgba(255,255,255,0.55)");
  hlGrad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = hlGrad;
  ctx.beginPath();
  ctx.arc(cx - 22, cy - 28, 30, 0, Math.PI * 2);
  ctx.fill();

  // 內部神祕光點
  const sparkCount = 5;
  for (let i = 0; i < sparkCount; i++) {
    const angle = (Math.PI * 2 / sparkCount) * i + t * 0.5;
    const dist = 25 + Math.sin(t * 1.5 + i) * 15;
    const sx = cx + Math.cos(angle) * dist;
    const sy = cy + Math.sin(angle) * dist;
    const sparkR = 2 + Math.sin(t * 2 + i * 2) * 1.5;
    ctx.fillStyle = `rgba(251,191,36,${0.4 + Math.sin(t + i) * 0.3})`;
    ctx.beginPath();
    ctx.arc(sx, sy, sparkR, 0, Math.PI * 2);
    ctx.fill();
  }
}

let orbAnimId = null;
function animateOrb() {
  const ctx = $orbCanvas.getContext("2d");
  const w = $orbCanvas.width, h = $orbCanvas.height;
  let start = null;
  function frame(ts) {
    if (!start) start = ts;
    const t = (ts - start) / 1000;
    drawOrb(ctx, w, h, t);
    orbAnimId = requestAnimationFrame(frame);
  }
  orbAnimId = requestAnimationFrame(frame);
}

// ===========================================
// 星空背景 Canvas
// ===========================================
function initStarfield() {
  const canvas = document.getElementById("starfield");
  const ctx = canvas.getContext("2d");
  let stars = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initStars();
  }

  function initStars() {
    const count = Math.floor((canvas.width * canvas.height) / 4000);
    stars = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.3,
        a: Math.random(),
        speed: Math.random() * 0.008 + 0.002,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function draw(t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      const alpha = 0.3 + 0.7 * ((Math.sin(t * s.speed * 60 + s.phase) + 1) / 2);
      ctx.fillStyle = `rgba(200,190,255,${alpha * 0.8})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  requestAnimationFrame(draw);
}

// ===========================================
// 占卜邏輯
// ===========================================
function getRandomFortune() {
  let index;
  do {
    index = Math.floor(Math.random() * FORTUNE_DATA.length);
  } while (index === lastIndex && FORTUNE_DATA.length > 1);
  lastIndex = index;
  return FORTUNE_DATA[index];
}

function showResult(fortune) {
  $resultIcon.textContent = fortune.icon;
  $resultType.textContent = fortune.type;
  $resultStars.textContent = "⭐".repeat(fortune.stars) + "☆".repeat(5 - fortune.stars);
  $detailWork.textContent = fortune.work;
  $detailStudy.textContent = fortune.study;
  $detailLove.textContent = fortune.love;
  $detailMoney.textContent = fortune.money;
  $resultQuote.textContent = fortune.quote;

  $homeSection.classList.add("hidden");
  $resultSection.classList.remove("hidden");

  // 重新觸發動畫
  $resultSection.style.animation = "none";
  // force reflow
  void $resultSection.offsetHeight;
  $resultSection.style.animation = "";

  // 捲動到結果
  $resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function startDivination() {
  // 隱藏水晶球，顯示載入動畫
  $orbWrapper.classList.add("hidden");
  $loadingArea.classList.remove("hidden");

  // 模擬占卜延遲
  const delay = 1200 + Math.random() * 800;
  setTimeout(() => {
    $loadingArea.classList.add("hidden");
    const fortune = getRandomFortune();
    showResult(fortune);
  }, delay);
}

function resetToHome() {
  $resultSection.classList.add("hidden");
  $homeSection.classList.remove("hidden");
  $orbWrapper.classList.remove("hidden");
  $loadingArea.classList.add("hidden");

  // 捲動回頂部
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ===========================================
// 事件綁定
// ===========================================
$orbWrapper.addEventListener("click", startDivination);
$btnRetry.addEventListener("click", resetToHome);

// ===========================================
// 初始化
// ===========================================
animateOrb();
initStarfield();
