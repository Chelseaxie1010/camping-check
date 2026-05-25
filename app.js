const app = document.querySelector("#app");

const today = new Date();
const cnWeek = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
const fmtDate = (offset) => {
  const date = new Date(today);
  date.setDate(today.getDate() + offset);
  return `${date.getMonth() + 1}/${date.getDate()} ${cnWeek[date.getDay()]}`;
};

const image = (id, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const categories = ["全部", "草坪露营", "湖景露营", "溯溪露营", "有木台露营", "无人管理露营"];

const weatherDays = [
  {
    date: fmtDate(0),
    sky: "晴间多云",
    temp: "23-28℃",
    wind: "东南风 2级",
    humidity: "58%",
    score: 92,
    suited: ["湖景露营", "草坪露营", "有木台露营"],
  },
  {
    date: fmtDate(1),
    sky: "薄云",
    temp: "22-27℃",
    wind: "微风",
    humidity: "62%",
    score: 88,
    suited: ["草坪露营", "有木台露营"],
  },
  {
    date: fmtDate(2),
    sky: "阵雨后放晴",
    temp: "21-25℃",
    wind: "东北风 3级",
    humidity: "76%",
    score: 69,
    suited: ["有木台露营", "湖景露营"],
  },
  {
    date: fmtDate(3),
    sky: "多云",
    temp: "24-30℃",
    wind: "南风 2级",
    humidity: "66%",
    score: 81,
    suited: ["湖景露营", "溯溪露营"],
  },
  {
    date: fmtDate(4),
    sky: "小雨",
    temp: "20-24℃",
    wind: "北风 3级",
    humidity: "83%",
    score: 54,
    suited: ["有木台露营"],
  },
];

const campsites = [
  {
    id: "moon-lake",
    name: "佘山月湖营地",
    category: "湖景露营",
    area: "上海松江",
    managed: "有人管理",
    waterPower: "水电可借",
    fee: "人均 198 起",
    car: "停车后步行 3 分钟",
    view: "湖边日落、草坪、亲子友好",
    heat: "笔记热度 8.8",
    image: image("photo-1500530855697-b586d89ba3ee"),
    suited: ["晴间多云", "薄云", "多云"],
    tags: ["湖景", "洗手间", "可租装备"],
  },
  {
    id: "dianshan",
    name: "淀山湖野餐湾",
    category: "湖景露营",
    area: "上海青浦",
    managed: "半托管",
    waterPower: "公共水源",
    fee: "场地费 80/帐",
    car: "车可到卸货点",
    view: "湖面风、落羽杉、皮划艇",
    heat: "笔记热度 9.1",
    image: image("photo-1487730116645-74489c95b41b"),
    suited: ["晴间多云", "多云"],
    tags: ["湖景", "水上活动", "风大需防风绳"],
  },
  {
    id: "hengsha",
    name: "横沙岛草坪地",
    category: "草坪露营",
    area: "上海崇明",
    managed: "无人管理",
    waterPower: "需自带水电",
    fee: "免费/停车另算",
    car: "车可近营位",
    view: "开阔草地、星空、骑行",
    heat: "笔记热度 8.3",
    image: image("photo-1464822759023-fed622ff2c3b"),
    suited: ["晴间多云", "薄云"],
    tags: ["草坪", "自由度高", "需带走垃圾"],
  },
  {
    id: "mogan-creek",
    name: "莫干山溪谷营地",
    category: "溯溪露营",
    area: "湖州德清",
    managed: "有人管理",
    waterPower: "水电齐全",
    fee: "人均 268 起",
    car: "山路停车后步行 8 分钟",
    view: "溪水、竹林、夏季降温",
    heat: "笔记热度 9.4",
    image: image("photo-1500534623283-312aade485b7"),
    suited: ["多云", "阵雨后放晴"],
    tags: ["溯溪", "木屋卫浴", "儿童慎选"],
  },
  {
    id: "anji-platform",
    name: "安吉云上木台",
    category: "有木台露营",
    area: "浙江安吉",
    managed: "管家制",
    waterPower: "独立水电",
    fee: "套餐 688 起",
    car: "摆渡车到营位",
    view: "山景木台、雨天友好、咖啡吧",
    heat: "笔记热度 9.6",
    image: image("photo-1445307806294-bff7f67ff225"),
    suited: ["小雨", "阵雨后放晴", "薄云"],
    tags: ["木台", "拎包入住", "宠物友好"],
  },
  {
    id: "dongtan",
    name: "崇明东滩风车边",
    category: "无人管理露营",
    area: "上海崇明",
    managed: "无人管理",
    waterPower: "无水电",
    fee: "免费",
    car: "车可到近处",
    view: "风车、芦苇、候鸟湿地边缘",
    heat: "笔记热度 7.9",
    image: image("photo-1472214103451-9374bd1c798e"),
    suited: ["晴间多云", "薄云"],
    tags: ["无人管理", "风景大", "夜间需结伴"],
  },
];

const worldSpots = [
  {
    place: "瑞士 因特拉肯",
    comfort: "17-23℃",
    score: 96,
    reason: "阿尔卑斯湖谷进入夏季前段，白天舒服，夜里清爽。",
    image: image("photo-1531366936337-7c912a4589a7"),
  },
  {
    place: "日本 北海道支笏湖",
    comfort: "12-20℃",
    score: 93,
    reason: "湿度低，湖边开阔，初夏虫量还没到高峰。",
    image: image("photo-1526481280693-3bfa7568e0f3"),
  },
  {
    place: "新西兰 瓦纳卡",
    comfort: "8-16℃",
    score: 88,
    reason: "南半球秋末，湖景清透，适合冷感露营和星空。",
    image: image("photo-1507699622108-4be3abd695ad"),
  },
  {
    place: "加拿大 班夫",
    comfort: "7-18℃",
    score: 86,
    reason: "雪线刚退，湖泊和松林进入舒服窗口，夜间要保暖。",
    image: image("photo-1500534314209-a25ddb2bd429"),
  },
  {
    place: "中国 大理洱海北岸",
    comfort: "16-25℃",
    score: 84,
    reason: "风大但干爽，适合湖畔天幕和咖啡桌。",
    image: image("photo-1506744038136-46273834b3fb"),
  },
  {
    place: "葡萄牙 辛特拉海岸",
    comfort: "15-22℃",
    score: 82,
    reason: "海风稳定，傍晚温柔，适合轻量露营和野餐。",
    image: image("photo-1507525428034-b723cf961d3e"),
  },
];

const systems = [
  {
    id: "sleep",
    title: "睡眠系统",
    subtitle: "帐篷、床垫、睡袋、灯和夜间安全",
    mood: "安稳过夜",
    image: image("photo-1523987355523-c7b5b0dd90a7"),
    items: ["双人帐", "地布", "充气床垫", "三季睡袋", "营地枕", "头灯", "驱蚊灯", "防潮垫"],
    type: "硬装与基础装备",
  },
  {
    id: "dining",
    title: "餐厅系统",
    subtitle: "火、桌面、冷藏、餐具和清洁",
    mood: "上菜顺手",
    image: image("photo-1504674900247-0877df9cc836"),
    items: ["IGT 桌", "卡式炉", "锅具套装", "餐具", "保温箱", "水桶", "垃圾架", "洗洁套装"],
    type: "厨房与服务",
  },
  {
    id: "living",
    title: "客厅系统",
    subtitle: "椅子、灯串、地毯、音乐和拍照区",
    mood: "好看好坐",
    image: image("photo-1510312305653-8ed496efae75"),
    items: ["折叠椅", "蛋卷桌", "氛围灯", "户外地毯", "蓝牙音箱", "小边几", "挂布", "延长线"],
    type: "软装与氛围",
  },
];

const owners = ["我", "小周", "米米", "阿南"];

const meals = [
  { time: "15:00", title: "到营咖啡服务", detail: "手冲、冰美式、气泡水，先把第一张照片拍漂亮。" },
  { time: "18:30", title: "主理人晚餐", detail: "烧烤、热锅、冷盘拼成一张长桌。" },
  { time: "21:00", title: "夜间甜品", detail: "棉花糖、热红酒、小蛋糕，适合篝火边收尾。" },
  { time: "09:30", title: "次日早餐", detail: "可颂、鸡蛋、咖啡和水果，撤营前轻松一点。" },
];

const foodRoles = [
  {
    id: "coffee",
    title: "咖啡主理人",
    dish: "冰萃气泡咖啡吧",
    image: image("photo-1511920170033-f8396924c348"),
  },
  {
    id: "grill",
    title: "烧烤主理人",
    dish: "炭烤牛排与蔬菜串",
    image: image("photo-1529692236671-f1f6cf9683ba"),
  },
  {
    id: "table",
    title: "摆盘主理人",
    dish: "露营冷餐长桌",
    image: image("photo-1543352634-a1c51d9f1fa7"),
  },
  {
    id: "game",
    title: "娱乐主理人",
    dish: "飞盘、桌游、夜间投影",
    image: image("photo-1511632765486-a01980e01a18"),
  },
];

const recipeNotes = [
  {
    id: "toast",
    title: "云朵蛋吐司",
    tag: "早餐整活",
    image: image("photo-1484723091739-30a097e8f929"),
    text: "蛋白打发后烤到轻微焦糖色，摆盘很上镜。",
  },
  {
    id: "lychee",
    title: "溪边冰镇荔枝气泡",
    tag: "溯溪限定",
    image: image("photo-1556679343-c7306c1976bc"),
    text: "荔枝、薄荷、青柠和气泡水，放进溪水里冰镇。",
  },
  {
    id: "hotpot",
    title: "小锅奶茶",
    tag: "夜场热饮",
    image: image("photo-1576092768241-dec231879fc3"),
    text: "茶叶、牛奶、红糖和桂花，拍视频时有蒸汽。",
  },
  {
    id: "brunch",
    title: "可颂火腿板",
    tag: "主理人上菜",
    image: image("photo-1498837167922-ddd27525d352"),
    text: "可颂切半，火腿、芝士、浆果和坚果铺满木板。",
  },
  {
    id: "marshmallow",
    title: "棉花糖布丁杯",
    tag: "篝火甜品",
    image: image("photo-1551024506-0bccd828d307"),
    text: "烤棉花糖盖在布丁杯上，适合卡点结尾。",
  },
  {
    id: "blindbox",
    title: "串签盲盒",
    tag: "朋友局",
    image: image("photo-1555939594-58d7cb561ad1"),
    text: "每个人抽一支签，上面写一种隐藏烤物。",
  },
];

const state = {
  view: "welcome",
  step: 0,
  locationName: "上海 · 近郊",
  locationMeta: "浏览器定位未开启",
  selectedDay: 0,
  selectedCategory: "全部",
  selectedSite: campsites[0],
  activeOwner: "我",
  cart: [],
  cartOpen: false,
  duplicate: "",
  globalOpen: false,
  recipeOpen: false,
  voiceText: "",
  claims: {},
  favorites: [],
  guideReady: false,
  filters: { beauty: true, warm: true, film: false },
  cameraOn: false,
  media: [],
  checkoutDone: false,
  people: [
    { id: crypto.randomUUID(), name: "我家", paid: 368 },
    { id: crypto.randomUUID(), name: "小周家", paid: 520 },
    { id: crypto.randomUUID(), name: "米米家", paid: 260 },
  ],
  stream: null,
};

const stepParam = new URLSearchParams(window.location.search).get("step");
if (stepParam !== null) {
  const initialStep = Number(stepParam);
  if (Number.isInteger(initialStep) && initialStep >= 0 && initialStep <= 4) {
    state.view = "planner";
    state.step = initialStep;
    if (initialStep === 2) state.guideReady = true;
  }
}

const sanitize = (text) =>
  String(text ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

function setView(view, step = state.step) {
  state.view = view;
  state.step = step;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function getFilteredSites() {
  const day = weatherDays[state.selectedDay];
  return campsites
    .filter((site) => state.selectedCategory === "全部" || site.category === state.selectedCategory)
    .map((site) => {
      const weatherMatch = site.suited.includes(day.sky) || day.suited.includes(site.category);
      const categoryBoost = day.suited.includes(site.category) ? 16 : 0;
      const skyBoost = site.suited.includes(day.sky) ? 12 : 0;
      return { ...site, matchScore: Math.min(99, day.score + categoryBoost + skyBoost - 8), weatherMatch };
    })
    .sort((a, b) => b.matchScore - a.matchScore);
}

function render() {
  app.innerHTML = state.view === "welcome" ? renderWelcome() : renderPlanner();
  bindEvents();
  if (state.cameraOn && state.stream) {
    const video = document.querySelector("#cameraVideo");
    if (video) video.srcObject = state.stream;
  }
}

function renderWelcome() {
  return `
    <main class="app welcome">
      <div class="welcome-content">
        <div class="brand-bar">
          <div class="brand-name"><span class="brand-mark">cc</span><span>camping check</span></div>
          <div class="mini-status">
            <span class="pill">weather</span>
            <span class="pill">camp setup</span>
            <span class="pill">food & play</span>
          </div>
        </div>
        <section class="hero-copy">
          <p class="eyebrow">three-step pre-camp ritual</p>
          <h1><span>camping</span><span>check</span></h1>
          <p>从天气和营地，到布置分工、食材娱乐、拍摄剪辑和结账，一次把露营前中后的事理顺。</p>
        </section>
      </div>
      <nav class="step-dock" aria-label="camping check steps">
        ${["确认天气营地", "露营区域布置与装饰", "美食与娱乐"]
          .map(
            (label, index) => `
              <button data-go-step="${index}">
                <span class="step-index">${index + 1}</span>
                <span>${label}</span>
              </button>
            `,
          )
          .join("")}
      </nav>
    </main>
  `;
}

function renderPlanner() {
  const stepNames = ["确认天气营地", "露营区域布置与装饰", "美食与娱乐", "露营中", "结账"];
  const tabNames = stepNames.slice(0, 3);
  return `
    <main class="app planner ${filterClasses()}">
      <header class="topbar">
        <div class="topbar-left">
          <button class="back-button" data-home aria-label="回到欢迎页">←</button>
          <div class="topbar-title">
            <strong>camping check</strong>
            <span>${stepNames[state.step] || "露营中"}</span>
          </div>
        </div>
        <nav class="step-tabs" aria-label="步骤">
          ${tabNames
            .map(
              (name, index) => `
                <button class="tab ${state.step === index ? "active" : ""}" data-go-step="${index}">
                  <span>${index + 1}</span>
                  <span>${name}</span>
                </button>
              `,
            )
            .join("")}
          <button class="tab ${state.step === 3 ? "active" : ""}" data-go-step="3">露营中</button>
          <button class="tab ${state.step === 4 ? "active" : ""}" data-go-step="4">结账</button>
        </nav>
      </header>
      ${renderWeatherScreen()}
      ${renderSetupScreen()}
      ${renderFoodScreen()}
      ${renderCampScreen()}
      ${renderCheckoutScreen()}
      ${renderDrawerBackdrop()}
      ${renderGlobalDrawer()}
      ${renderRecipeDrawer()}
      ${state.step === 1 ? renderCart() : ""}
      ${renderBottomActions()}
    </main>
  `;
}

function renderWeatherScreen() {
  const day = weatherDays[state.selectedDay];
  const sites = getFilteredSites();
  return `
    <section class="screen ${state.step === 0 ? "active" : ""}" id="weather">
      <div class="screen-head">
        <div>
          <h2>先确认天气和营地</h2>
          <p>把最近几天的舒适度、营地类型、管理方式、水电收费和车能不能到营位先放在同一屏。</p>
        </div>
        <button class="primary-button" data-open-global>查看此时此刻全世界适合露营的场所</button>
      </div>
      <div class="grid weather-grid">
        <aside class="panel">
          <div class="location-card">
            <div>
              <div class="location-name">${sanitize(state.locationName)}</div>
              <div class="small-note">${sanitize(state.locationMeta)}</div>
            </div>
            <div class="location-meta">
              <span class="pill">${day.sky}</span>
              <span class="pill">${day.temp}</span>
              <span class="pill">${day.wind}</span>
            </div>
            <button class="secondary-button" data-locate>更新定位</button>
          </div>
          <div class="forecast-row">
            ${weatherDays
              .map(
                (item, index) => `
                  <button class="forecast-card ${state.selectedDay === index ? "active" : ""}" data-day="${index}">
                    <span class="forecast-date">${item.date}</span>
                    <span class="forecast-sky">${item.sky}</span>
                    <span>${item.temp}</span>
                    <span class="score-ring" style="--score:${item.score}"><span>${item.score}</span></span>
                  </button>
                `,
              )
              .join("")}
          </div>
          <div class="voice-box">
            <div class="panel-title">
              <h3>已经选好营地</h3>
              <span class="pill">语音跳过</span>
            </div>
            <textarea id="voiceText" placeholder="例如：我已经选好安吉云上木台，直接进入布置。">${sanitize(state.voiceText)}</textarea>
            <div class="control-row">
              <button class="secondary-button" data-voice>语音输入</button>
              <button class="primary-button" data-skip-setup>进入布置</button>
            </div>
          </div>
        </aside>
        <section class="panel">
          <div class="panel-title">
            <div>
              <h3>本地营地推荐</h3>
              <p class="small-note">小红书灵感分类数据 · 可替换为真实接口</p>
            </div>
            <span class="pill">${sites.length} 个结果</span>
          </div>
          <div class="category-row">
            ${categories
              .map(
                (category) => `
                  <button class="chip ${state.selectedCategory === category ? "active" : ""}" data-category="${category}">
                    ${category}
                  </button>
                `,
              )
              .join("")}
          </div>
          <div class="site-grid" style="margin-top:14px;">
            ${sites.map(renderSiteCard).join("")}
          </div>
        </section>
      </div>
    </section>
  `;
}

function renderSiteCard(site) {
  const selected = state.selectedSite?.id === site.id;
  return `
    <button class="site-card ${selected ? "selected" : ""}" data-select-site="${site.id}">
      <div class="card-image">
        <img src="${site.image}" alt="${site.name}" loading="lazy" />
        <span class="image-badge">${site.category} · 匹配 ${site.matchScore}</span>
      </div>
      <div class="card-body">
        <div>
          <h3>${site.name}</h3>
          <p>${site.area} · ${site.view}</p>
        </div>
        <div class="site-metrics">
          <div class="metric"><small>管理</small><strong>${site.managed}</strong></div>
          <div class="metric"><small>水电</small><strong>${site.waterPower}</strong></div>
          <div class="metric"><small>收费</small><strong>${site.fee}</strong></div>
          <div class="metric"><small>车辆</small><strong>${site.car}</strong></div>
        </div>
        <div class="item-list">
          ${site.tags.map((tag) => `<span class="item-token">${tag}</span>`).join("")}
          <span class="item-token">${site.heat}</span>
        </div>
      </div>
    </button>
  `;
}

function renderSetupScreen() {
  return `
    <section class="screen ${state.step === 1 ? "active" : ""}" id="setup">
      <div class="screen-head">
        <div>
          <h2>露营区域布置与装饰</h2>
          <p>三张区域图分别对应睡眠、餐厅、客厅系统。点中之后会进入右下角收纳车，默认由当前选择的人负责准备。</p>
        </div>
        <button class="secondary-button" data-toggle-cart>打开收纳车</button>
      </div>
      <div class="grid setup-grid">
        <section class="panel">
          <div class="panel-title">
            <div>
              <h3>邀请好友一起搭建</h3>
              <p class="small-note">当前准备人：${state.activeOwner}</p>
            </div>
          </div>
          <div class="owner-strip">
            ${owners
              .map(
                (owner) => `
                  <button class="chip ${state.activeOwner === owner ? "active" : ""}" data-owner="${owner}">${owner}</button>
                `,
              )
              .join("")}
          </div>
          <div class="system-grid">
            ${systems
              .map((system) => {
                const collected = state.cart.some((item) => item.id === system.id);
                return `
                  <button class="system-card ${collected ? "collected" : ""}" data-add-system="${system.id}">
                    <div class="card-image">
                      <img src="${system.image}" alt="${system.title}" loading="lazy" />
                      <span class="image-badge">${system.mood}</span>
                    </div>
                    <div class="card-body">
                      <h3>${system.title}</h3>
                      <p>${system.subtitle}</p>
                      <div class="item-list">
                        ${system.items.slice(0, 5).map((item) => `<span class="item-token">${item}</span>`).join("")}
                      </div>
                    </div>
                  </button>
                `;
              })
              .join("")}
          </div>
        </section>
        <aside class="tool-panel">
          <div class="panel-title">
            <h3>准备物品列表</h3>
            <span class="pill">${state.cart.length}/3</span>
          </div>
          ${state.duplicate ? `<div class="warn">${sanitize(state.duplicate)}</div>` : ""}
          ${renderPrepList()}
        </aside>
      </div>
    </section>
  `;
}

function renderPrepList() {
  if (!state.cart.length) {
    return `<div class="empty">还没有收进准备车</div>`;
  }
  return `
    <div class="prep-list">
      ${state.cart
        .map(
          (entry) => `
            <div class="prep-group">
              <h4>${entry.title} <span class="pill">${entry.owner} 准备</span></h4>
              <p class="small-note">${entry.type}</p>
              <div class="item-list" style="margin-top:8px;">
                ${entry.items.map((item) => `<span class="item-token">${item}</span>`).join("")}
              </div>
            </div>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderFoodScreen() {
  return `
    <section class="screen ${state.step === 2 ? "active" : ""}" id="food">
      <div class="screen-head">
        <div>
          <h2>食材与娱乐</h2>
          <p>用几餐几点、咖啡服务、主理人认领和整活菜谱，把这场露营变成一份可以执行的活动菜单。</p>
        </div>
        <button class="primary-button" data-open-recipes>整活瀑布菜谱</button>
      </div>
      <div class="grid food-grid">
        <aside class="panel">
          <div class="panel-title">
            <h3>活动餐单</h3>
            <span class="pill">4 段</span>
          </div>
          <div class="meal-list">
            ${meals
              .map(
                (meal) => `
                  <div class="meal-row">
                    <div class="meal-time">${meal.time}</div>
                    <div>
                      <strong>${meal.title}</strong>
                      <p class="small-note">${meal.detail}</p>
                    </div>
                  </div>
                `,
              )
              .join("")}
          </div>
          <div class="panel-title" style="margin-top:18px;">
            <h3>收藏整活</h3>
            <span class="pill">${state.favorites.length}</span>
          </div>
          ${
            state.favorites.length
              ? `<div class="item-list">${state.favorites
                  .map((id) => recipeNotes.find((note) => note.id === id))
                  .filter(Boolean)
                  .map((note) => `<span class="item-token">${note.title}</span>`)
                  .join("")}</div>`
              : `<div class="empty">瀑布菜谱里收藏的点子会出现在这里</div>`
          }
        </aside>
        <section class="panel">
          <div class="panel-title">
            <div>
              <h3>主理人认领</h3>
              <p class="small-note">每个人选择自己想成为的主理人角色</p>
            </div>
            <button class="secondary-button" data-guide>生成 Guide Menu</button>
          </div>
          <div class="role-grid">
            ${foodRoles.map(renderFoodRole).join("")}
          </div>
          ${state.guideReady ? renderGuideMenu() : ""}
        </section>
      </div>
    </section>
  `;
}

function renderFoodRole(role) {
  const owner = state.claims[role.id] || "";
  return `
    <article class="food-card">
      <div class="card-image">
        <img src="${role.image}" alt="${role.title}" loading="lazy" />
        <span class="image-badge">${owner ? `${owner} 已认领` : "待认领"}</span>
      </div>
      <div class="card-body">
        <h3>${role.title}</h3>
        <p>${role.dish}</p>
        <div class="claim-row">
          ${owners
            .map(
              (person) => `
                <button class="chip ${owner === person ? "active" : ""}" data-claim="${role.id}" data-person="${person}">
                  ${person}
                </button>
              `,
            )
            .join("")}
        </div>
      </div>
    </article>
  `;
}

function renderGuideMenu() {
  const selectedSite = state.selectedSite || campsites[0];
  const weather = weatherDays[state.selectedDay];
  const cartItems = state.cart.length ? state.cart : systems.map((system) => ({ ...system, owner: "未认领" }));
  const claims = foodRoles.map((role) => `${state.claims[role.id] || "未认领"} · ${role.title}：${role.dish}`);
  return `
    <div class="guide-block wide" style="margin-top:16px;">
      <h3>Camping Activity Guide Menu</h3>
      <p class="small-note">${selectedSite.name} · ${weather.date} · ${weather.sky} · ${weather.temp}</p>
    </div>
    <div class="guide-grid" style="margin-top:14px;">
      <div class="guide-block">
        <h3>营地确认</h3>
        <ul>
          <li>${selectedSite.managed}，${selectedSite.waterPower}</li>
          <li>${selectedSite.fee}，${selectedSite.car}</li>
          <li>${selectedSite.view}</li>
        </ul>
      </div>
      <div class="guide-block">
        <h3>布置分工</h3>
        <ul>${cartItems.map((item) => `<li>${item.owner} · ${item.title}</li>`).join("")}</ul>
      </div>
      <div class="guide-block">
        <h3>食材娱乐</h3>
        <ul>${claims.map((line) => `<li>${line}</li>`).join("")}</ul>
      </div>
      <div class="guide-block">
        <h3>整活收藏</h3>
        <ul>${
          state.favorites.length
            ? state.favorites
                .map((id) => recipeNotes.find((note) => note.id === id))
                .filter(Boolean)
                .map((note) => `<li>${note.title}</li>`)
                .join("")
            : "<li>暂无收藏</li>"
        }</ul>
      </div>
      <div class="guide-block wide">
        <h3>总物品清单</h3>
        <div class="item-list">
          ${cartItems.flatMap((item) => item.items).map((item) => `<span class="item-token">${item}</span>`).join("")}
        </div>
      </div>
    </div>
  `;
}

function renderCampScreen() {
  return `
    <section class="screen ${state.step === 3 ? "active" : ""}" id="camping">
      <div class="screen-head">
        <div>
          <h2>露营中</h2>
          <p>拍照、视频、美颜滤镜和卡点音乐剪辑草稿都在这里。结完账后解锁最终剪辑预览。</p>
        </div>
        <button class="primary-button" data-go-step="4">去结账</button>
      </div>
      <div class="grid camp-grid">
        <section class="panel">
          <div class="panel-title">
            <h3>相机</h3>
            <div class="control-row">
              <button class="secondary-button" data-camera>${state.cameraOn ? "关闭相机" : "开启相机"}</button>
            </div>
          </div>
          <div class="camera-stage">
            <div class="camera-preview">
              ${state.cameraOn ? `<video id="cameraVideo" autoplay playsinline muted></video>` : `<span>camping check camera</span>`}
            </div>
          </div>
          <div class="control-row" style="margin-top:14px;">
            ${[
              ["beauty", "美颜"],
              ["warm", "暖阳"],
              ["film", "胶片"],
            ]
              .map(
                ([key, label]) => `
                  <button class="chip ${state.filters[key] ? "active" : ""}" data-filter="${key}">${label}</button>
                `,
              )
              .join("")}
          </div>
          <div class="voice-box">
            <input id="mediaInput" type="file" accept="image/*,video/*" multiple />
          </div>
        </section>
        <section class="panel">
          <div class="panel-title">
            <h3>卡点素材</h3>
            <span class="pill">${state.media.length} 个素材</span>
          </div>
          ${
            state.media.length
              ? `<div class="media-grid">${state.media.map(renderMediaCard).join("")}</div>`
              : `<div class="empty">照片和视频会进入剪辑时间线</div>`
          }
          ${renderBeatTimeline()}
        </section>
      </div>
    </section>
  `;
}

function renderMediaCard(media, index) {
  return `
    <div class="media-card">
      ${
        media.type.startsWith("video")
          ? `<video src="${media.url}" muted playsinline></video>`
          : `<img src="${media.url}" alt="${sanitize(media.name)}" loading="lazy" />`
      }
      <span>${String(index + 1).padStart(2, "0")}</span>
    </div>
  `;
}

function renderBeatTimeline() {
  const mediaCount = Math.max(state.media.length, 3);
  const beats = ["开场营地", "搭建快切", "主理人上菜", "夜晚灯光", "结尾合照"].slice(0, Math.max(3, Math.min(5, mediaCount + 1)));
  return `
    <div class="beat-timeline">
      ${beats
        .map(
          (beat, index) => `
            <div class="beat-row">
              <strong>${String(index * 3).padStart(2, "0")}s</strong>
              <div>
                <div>${beat}</div>
                <div class="beat-bar" style="width:${72 + index * 5}%"></div>
              </div>
              <span class="pill">${index + 1}</span>
            </div>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderCheckoutScreen() {
  const settlement = calculateSettlement();
  return `
    <section class="screen ${state.step === 4 ? "active" : ""}" id="checkout">
      <div class="screen-head">
        <div>
          <h2>结账</h2>
          <p>每家输入自己已经付的钱，自动算出谁家给谁家多少钱。结完账就可以看卡点音乐剪辑。</p>
        </div>
        <button class="primary-button" data-finish-checkout>确认结账</button>
      </div>
      <div class="grid checkout-grid">
        <section class="panel">
          <div class="panel-title">
            <h3>付款记录</h3>
            <button class="secondary-button" data-add-person>添加一家</button>
          </div>
          <div class="person-list">
            ${state.people
              .map(
                (person) => `
                  <div class="person-row">
                    <input value="${sanitize(person.name)}" data-person-name="${person.id}" aria-label="姓名" />
                    <input type="number" min="0" value="${person.paid}" data-person-paid="${person.id}" aria-label="金额" />
                    <button class="icon-button" data-remove-person="${person.id}" aria-label="删除">×</button>
                  </div>
                `,
              )
              .join("")}
          </div>
        </section>
        <section class="panel">
          <div class="panel-title">
            <div>
              <h3>AA 结算</h3>
              <p class="small-note">总计 ${settlement.total.toFixed(2)}，每家 ${settlement.average.toFixed(2)}</p>
            </div>
          </div>
          <div class="settlement-list">
            ${
              settlement.moves.length
                ? settlement.moves
                    .map(
                      (move) => `
                        <div class="settlement-row">
                          <span>${move.from} 给 ${move.to}</span>
                          <span class="amount">¥${move.amount.toFixed(2)}</span>
                        </div>
                      `,
                    )
                    .join("")
                : `<div class="empty">当前不用转账</div>`
            }
          </div>
          ${
            state.checkoutDone
              ? `
                <div class="guide-block wide" style="margin-top:16px;">
                  <h3>卡点音乐剪辑已解锁</h3>
                  <p class="small-note">节奏：轻快 96 BPM · 素材 ${state.media.length || 3} 段 · 结尾：全员合照 + 账单清零</p>
                  ${renderBeatTimeline()}
                </div>
              `
              : ""
          }
        </section>
      </div>
    </section>
  `;
}

function renderCart() {
  return `
    <button class="cart-button" data-toggle-cart>
      <span>收纳车</span>
      <span class="cart-count">${state.cart.length}</span>
    </button>
    <aside class="cart-drawer ${state.cartOpen ? "open" : ""}">
      <div class="cart-head">
        <strong>我的准备部分</strong>
        <button class="icon-button" data-toggle-cart aria-label="关闭">×</button>
      </div>
      <div class="cart-body">
        ${state.duplicate ? `<div class="warn">${sanitize(state.duplicate)}</div>` : ""}
        ${
          state.cart.length
            ? state.cart
                .map(
                  (entry) => `
                    <div class="cart-line">
                      <strong>${entry.title}</strong>
                      <span class="small-note">${entry.owner} · ${entry.type}</span>
                      <div class="item-list">${entry.items.map((item) => `<span class="item-token">${item}</span>`).join("")}</div>
                      <button class="secondary-button" data-remove-system="${entry.id}">移出</button>
                    </div>
                  `,
                )
                .join("")
            : `<div class="empty">还没有收纳内容</div>`
        }
      </div>
    </aside>
  `;
}

function renderDrawerBackdrop() {
  const open = state.globalOpen || state.recipeOpen;
  return `<div class="drawer-backdrop ${open ? "open" : ""}" data-close-drawers></div>`;
}

function renderGlobalDrawer() {
  return `
    <aside class="side-drawer ${state.globalOpen ? "open" : ""}">
      <div class="drawer-head">
        <div>
          <strong>此时此刻全世界舒服露营地</strong>
          <p class="small-note">按季节窗口、温度、湿度和景观体验排序</p>
        </div>
        <button class="icon-button" data-close-drawers aria-label="关闭">×</button>
      </div>
      <div class="drawer-content">
        <div class="world-grid">
          ${worldSpots
            .map(
              (spot) => `
                <article class="world-card">
                  <div class="card-image">
                    <img src="${spot.image}" alt="${spot.place}" loading="lazy" />
                    <span class="image-badge">舒适 ${spot.score}</span>
                  </div>
                  <div class="card-body">
                    <h3>${spot.place}</h3>
                    <p>${spot.comfort} · ${spot.reason}</p>
                  </div>
                </article>
              `,
            )
            .join("")}
        </div>
      </div>
    </aside>
  `;
}

function renderRecipeDrawer() {
  return `
    <aside class="side-drawer ${state.recipeOpen ? "open" : ""}">
      <div class="drawer-head">
        <div>
          <strong>整活瀑布菜谱</strong>
          <p class="small-note">把想复刻的露营点子加入收藏</p>
        </div>
        <button class="icon-button" data-close-drawers aria-label="关闭">×</button>
      </div>
      <div class="drawer-content">
        <div class="waterfall">
          ${recipeNotes
            .map(
              (note) => `
                <article class="note-card">
                  <div class="card-image">
                    <img src="${note.image}" alt="${note.title}" loading="lazy" />
                    <span class="image-badge">${note.tag}</span>
                  </div>
                  <div class="card-body">
                    <h3>${note.title}</h3>
                    <p>${note.text}</p>
                    <button class="chip ${state.favorites.includes(note.id) ? "active" : ""}" data-favorite="${note.id}">
                      ${state.favorites.includes(note.id) ? "已收藏" : "加入收藏"}
                    </button>
                  </div>
                </article>
              `,
            )
            .join("")}
        </div>
      </div>
    </aside>
  `;
}

function renderBottomActions() {
  if (state.view === "welcome") return "";
  const prev = Math.max(0, state.step - 1);
  const next = Math.min(4, state.step + 1);
  const primary =
    state.step === 2
      ? `<button class="primary-button" data-guide-next>生成 Guide 并进入露营中</button>`
      : state.step === 4
        ? `<button class="primary-button" data-finish-checkout>确认结账</button>`
        : `<button class="primary-button" data-go-step="${next}">下一步</button>`;
  return `
    <div class="bottom-actions">
      <button class="secondary-button" data-go-step="${prev}">上一步</button>
      ${primary}
    </div>
  `;
}

function filterClasses() {
  return [
    state.filters.beauty ? "filter-beauty" : "",
    state.filters.warm ? "filter-warm" : "",
    state.filters.film ? "filter-film" : "",
  ]
    .filter(Boolean)
    .join(" ");
}

function calculateSettlement() {
  const people = state.people.map((person) => ({ ...person, paid: Number(person.paid) || 0 }));
  const total = people.reduce((sum, person) => sum + person.paid, 0);
  const average = people.length ? total / people.length : 0;
  const debtors = people
    .map((person) => ({ name: person.name || "未命名", amount: average - person.paid }))
    .filter((person) => person.amount > 0.01)
    .sort((a, b) => b.amount - a.amount);
  const creditors = people
    .map((person) => ({ name: person.name || "未命名", amount: person.paid - average }))
    .filter((person) => person.amount > 0.01)
    .sort((a, b) => b.amount - a.amount);
  const moves = [];
  let i = 0;
  let j = 0;
  while (i < debtors.length && j < creditors.length) {
    const amount = Math.min(debtors[i].amount, creditors[j].amount);
    moves.push({ from: debtors[i].name, to: creditors[j].name, amount });
    debtors[i].amount -= amount;
    creditors[j].amount -= amount;
    if (debtors[i].amount <= 0.01) i += 1;
    if (creditors[j].amount <= 0.01) j += 1;
  }
  return { total, average, moves };
}

function bindEvents() {
  document.querySelectorAll("[data-go-step]").forEach((button) => {
    button.addEventListener("click", () => setView("planner", Number(button.dataset.goStep)));
  });

  document.querySelector("[data-home]")?.addEventListener("click", () => setView("welcome", 0));

  document.querySelector("[data-open-global]")?.addEventListener("click", () => {
    state.globalOpen = true;
    render();
  });

  document.querySelector("[data-open-recipes]")?.addEventListener("click", () => {
    state.recipeOpen = true;
    render();
  });

  document.querySelectorAll("[data-close-drawers]").forEach((button) => {
    button.addEventListener("click", () => {
      state.globalOpen = false;
      state.recipeOpen = false;
      render();
    });
  });

  document.querySelector("[data-locate]")?.addEventListener("click", locateUser);

  document.querySelectorAll("[data-day]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedDay = Number(button.dataset.day);
      render();
    });
  });

  document.querySelectorAll("[data-category]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedCategory = button.dataset.category;
      render();
    });
  });

  document.querySelectorAll("[data-select-site]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedSite = campsites.find((site) => site.id === button.dataset.selectSite);
      render();
    });
  });

  const voiceText = document.querySelector("#voiceText");
  voiceText?.addEventListener("input", (event) => {
    state.voiceText = event.target.value;
  });

  document.querySelector("[data-voice]")?.addEventListener("click", startVoice);
  document.querySelector("[data-skip-setup]")?.addEventListener("click", () => {
    applyVoiceSite();
    setView("planner", 1);
  });

  document.querySelectorAll("[data-owner]").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeOwner = button.dataset.owner;
      render();
    });
  });

  document.querySelectorAll("[data-add-system]").forEach((button) => {
    button.addEventListener("click", () => addSystem(button.dataset.addSystem));
  });

  document.querySelectorAll("[data-remove-system]").forEach((button) => {
    button.addEventListener("click", () => {
      state.cart = state.cart.filter((entry) => entry.id !== button.dataset.removeSystem);
      state.duplicate = "";
      render();
    });
  });

  document.querySelectorAll("[data-toggle-cart]").forEach((button) => {
    button.addEventListener("click", () => {
      state.cartOpen = !state.cartOpen;
      render();
    });
  });

  document.querySelectorAll("[data-claim]").forEach((button) => {
    button.addEventListener("click", () => {
      state.claims[button.dataset.claim] = button.dataset.person;
      render();
    });
  });

  document.querySelectorAll("[data-favorite]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.favorite;
      state.favorites = state.favorites.includes(id)
        ? state.favorites.filter((favorite) => favorite !== id)
        : [...state.favorites, id];
      render();
    });
  });

  document.querySelector("[data-guide]")?.addEventListener("click", () => {
    state.guideReady = true;
    render();
  });

  document.querySelector("[data-guide-next]")?.addEventListener("click", () => {
    state.guideReady = true;
    setView("planner", 3);
  });

  document.querySelector("[data-camera]")?.addEventListener("click", toggleCamera);

  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.filter;
      state.filters[key] = !state.filters[key];
      render();
    });
  });

  document.querySelector("#mediaInput")?.addEventListener("change", (event) => {
    const files = [...event.target.files];
    state.media = [
      ...state.media,
      ...files.map((file) => ({
        id: crypto.randomUUID(),
        name: file.name,
        type: file.type,
        url: URL.createObjectURL(file),
      })),
    ];
    render();
  });

  document.querySelector("[data-add-person]")?.addEventListener("click", () => {
    state.people.push({ id: crypto.randomUUID(), name: `第 ${state.people.length + 1} 家`, paid: 0 });
    render();
  });

  document.querySelectorAll("[data-remove-person]").forEach((button) => {
    button.addEventListener("click", () => {
      state.people = state.people.filter((person) => person.id !== button.dataset.removePerson);
      render();
    });
  });

  document.querySelectorAll("[data-person-name]").forEach((input) => {
    input.addEventListener("input", (event) => {
      const person = state.people.find((item) => item.id === input.dataset.personName);
      if (person) person.name = event.target.value;
      renderDebounced();
    });
  });

  document.querySelectorAll("[data-person-paid]").forEach((input) => {
    input.addEventListener("input", (event) => {
      const person = state.people.find((item) => item.id === input.dataset.personPaid);
      if (person) person.paid = Number(event.target.value);
      renderDebounced();
    });
  });

  document.querySelectorAll("[data-finish-checkout]").forEach((button) => {
    button.addEventListener("click", () => {
      state.checkoutDone = true;
      state.step = 4;
      render();
    });
  });
}

let renderTimer = null;
function renderDebounced() {
  window.clearTimeout(renderTimer);
  renderTimer = window.setTimeout(render, 260);
}

function locateUser() {
  if (!navigator.geolocation) {
    state.locationMeta = "当前浏览器不支持定位";
    render();
    return;
  }
  state.locationMeta = "正在定位";
  render();
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      state.locationName = "当前位置";
      state.locationMeta = `${latitude.toFixed(4)}, ${longitude.toFixed(4)} · 已匹配近郊营地`;
      render();
    },
    () => {
      state.locationName = "上海 · 近郊";
      state.locationMeta = "定位未授权，使用默认城市";
      render();
    },
    { enableHighAccuracy: true, timeout: 8000 },
  );
}

function startVoice() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    state.voiceText = "当前浏览器不支持语音识别，可以直接输入已选营地。";
    render();
    return;
  }
  const recognition = new SpeechRecognition();
  recognition.lang = "zh-CN";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.onresult = (event) => {
    state.voiceText = event.results[0][0].transcript;
    applyVoiceSite();
    setView("planner", 1);
  };
  recognition.onerror = () => {
    state.voiceText = "语音识别未完成，可以手动输入营地名称。";
    render();
  };
  recognition.start();
}

function applyVoiceSite() {
  const text = state.voiceText || "";
  const matched = campsites.find((site) => text.includes(site.name) || text.includes(site.area) || text.includes(site.category));
  if (matched) state.selectedSite = matched;
}

function addSystem(id) {
  const system = systems.find((item) => item.id === id);
  if (!system) return;
  const exists = state.cart.find((item) => item.id === id);
  if (exists) {
    state.duplicate = `${system.title} 已经由 ${exists.owner} 收进收纳车，重复准备会浪费后备箱空间。`;
    state.cartOpen = true;
    render();
    return;
  }
  state.cart.push({ ...system, owner: state.activeOwner });
  state.duplicate = "";
  state.cartOpen = true;
  render();
}

async function toggleCamera() {
  if (state.cameraOn) {
    stopCamera();
    render();
    return;
  }
  if (!navigator.mediaDevices?.getUserMedia) {
    state.media.push({
      id: crypto.randomUUID(),
      name: "示例合照",
      type: "image/jpeg",
      url: image("photo-1500534314209-a25ddb2bd429"),
    });
    render();
    return;
  }
  try {
    state.stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
    state.cameraOn = true;
  } catch {
    state.cameraOn = false;
  }
  render();
}

function stopCamera() {
  state.stream?.getTracks().forEach((track) => track.stop());
  state.stream = null;
  state.cameraOn = false;
}

window.addEventListener("beforeunload", stopCamera);

render();
