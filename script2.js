


// 活動家データ
let activists = [
  // --- 1. 民主化・反独裁運動 ---
  { id: 1, name: "ナルゲス・モハマディ", country: "iran", field: "女性の権利・死刑廃止", lat: 35.6892, lng: 51.3890, description: "女性の権利と死刑廃止を訴え、獄中から2023年にノーベル平和賞を受賞。現在もイラン政府に抵抗し続けています。", sns: "https://www.instagram.com/narges_mohamadi_51/" },
  { id: 2, name: "マリア・コリナ・マチャド", country: "venezuela", field: "民主化・反独裁", lat: 10.4806, lng: -66.9036, description: "マドゥロ政権に対する野党勢力の中心人物。大統領選を巡る混乱の中でも不屈の闘志で民主化を呼びかけています。", sns: "https://x.com/MariaCorinaYA" },
  { id: 3, name: "ユリア・ナワルナヤ", country: "russia", field: "民主化・反政権", lat: 55.7558, lng: 37.6173, description: "獄死した反政権指導者アレクセイ・ナワリヌイの遺志を継ぎ、プーチン政権打倒を国外から訴えるロシア民主化運動の象徴。", sns: "https://x.com/yulia_navalnaya" },
  { id: 4, name: "スヴィトラーナ・ツィハノウスカヤ", country: "belarus", field: "民主化", lat: 53.9006, lng: 27.5590, description: "2020年の大統領選でルカシェンコ大統領に勝利したと見なされている野党指導者。亡命先からベラルーシの民主化を主導。", sns: "https://x.com/Tsihanouskaya" },
  { id: 5, name: "ボビ・ワイン", country: "uganda", field: "民主化・若者の権利", lat: 0.3476, lng: 32.5825, description: "ミュージシャンから政治家へ転身。ムセベニ長期独裁政権に真っ向から挑戦し、若者たちの支持を集める「ゲットーの王」。", sns: "https://x.com/HEBobiwine" },
  { id: 6, name: "ネイサン・ロー (羅冠聡)", country: "hongkong", field: "民主化", lat: 22.3193, lng: 114.1694, description: "香港の民主化運動「雨傘運動」の元学生リーダー。現在は英国に亡命し、中国・香港政府の弾圧を告発しています。", sns: "https://x.com/nathanlawkc" },
  { id: 7, name: "ジョシュア・ウォン (黄之鋒)", country: "hongkong", field: "民主化", lat: 22.2800, lng: 114.1588, description: "香港民主化運動の顔。現在服役中ですが、依然としてその象徴的影響力は絶大です。", sns: "https://x.com/joshuawongcf" },

  // --- 2. 人権・社会正義・ジェンダー ---
  { id: 8, name: "マズィ・アリネジャド", country: "iran", field: "女性の権利", lat: 32.4279, lng: 53.6880, description: "ヒジャブ強制に反対するキャンペーンを展開。亡命先の米国でも暗殺未遂を受けながら活動を継続。", sns: "https://x.com/AlinejadMasih" },
  { id: 9, name: "マララ・ユスフザイ", country: "pakistan", field: "女子教育・平和", lat: 33.6844, lng: 73.0479, description: "女子教育の権利を訴え、タリバンの襲撃を生き抜いた活動家。世界中の少女たちの権利向上を支援。", sns: "https://x.com/Malala" },
  { id: 10, name: "ナディア・ムラド", country: "iraq", field: "ジェノサイド・人身売買撲滅", lat: 33.3152, lng: 44.3661, description: "ISによる性暴力サバイバー。ヤズィディ教徒の虐殺を世界に伝え、人身売買撲滅を訴えています。", sns: "https://x.com/NadiaMuradBasee" },
  { id: 11, name: "ルジャイン・ハズルール", country: "saudi_arabia", field: "女性の権利", lat: 24.7136, lng: 46.6753, description: "女性の運転解禁や男性後見人制度撤廃を求めて活動。釈放後も出国禁止措置など厳しい監視下にあります。", sns: "https://x.com/LoujainHathloul" },
  { id: 12, name: "ザリファ・ガファリ", country: "afghanistan", field: "女性の権利・政治参加", lat: 34.5553, lng: 69.2075, description: "アフガン史上最年少の女性市長。タリバン復権後も命の危険にさらされながらアフガン女性の権利向上を訴え続けています。", sns: "https://x.com/Zarifa_Ghafari" },
  { id: 13, name: "ブライアン・スティーブンソン", country: "usa", field: "司法制度改革・人種平等", lat: 32.3668, lng: -86.2999, description: "不当な判決を受けた貧困層や少数派を救う弁護士。「司法制度における人種差別」を是正するために活動。", sns: "https://x.com/eji_org" },

  // --- 3. 気候正義・先住民の権利 ---
  { id: 14, name: "グレタ・トゥンベリ", country: "sweden", field: "気候正義", lat: 59.3293, lng: 18.0686, description: "「未来のための金曜日」を立ち上げた気候活動家。各国の政府や国際機関の不作為を痛烈に批判。", sns: "https://x.com/GretaThunberg" },
  { id: 15, name: "ヴァネッサ・ナカテ", country: "uganda", field: "気候正義", lat: 0.3136, lng: 32.5811, description: "アフリカの気候危機の現実を世界に発信するリーダー。気候変動がもたらす不平等を訴えています。", sns: "https://x.com/vanessa_vash" },
  { id: 16, name: "チャイ・スルイ", country: "brazil", field: "先住民の権利・環境保護", lat: -10.8753, lng: -63.1497, description: "アマゾンの森林破壊に抗う先住民活動家。ブラジル政府の環境政策を国際会議の場で厳しく批判。", sns: "https://x.com/txaisurui" },

  // --- 4. 労働・メディア・デジタル権利 ---
  { id: 17, name: "クリス・スモールズ", country: "usa", field: "労働者の権利", lat: 40.5795, lng: -74.1502, description: "アマゾン労働組合（ALU）の創設者。巨大企業に挑み、ギグワーカーやブルーカラーの権利を勝ち取ろうとしています。", sns: "https://x.com/Shut_downAmazon" },
  { id: 18, name: "マリア・レッサ", country: "philippines", field: "報道の自由", lat: 14.5995, lng: 120.9842, description: "ドゥテルテ前政権による強権政治やフェイクニュースを暴いたジャーナリスト。報道の自由を守るために闘い続けています。", sns: "https://x.com/mariaressa" },
  { id: 19, name: "チェルシー・マニング", country: "usa", field: "デジタル・トランスジェンダー権利", lat: 38.9072, lng: -77.0369, description: "米軍の機密文書を漏洩した内部告発者。現在はデジタルプライバシーやトランスジェンダーの権利向上に注力。", sns: "https://x.com/xychelsea" },
  { id: 20, name: "ヒレル・ノイヤー", country: "international", field: "人権監視", lat: 46.2044, lng: 6.1432, description: "国連監視団体（UN Watch）代表。国連内の独裁国家の不条理な振る舞いを舌鋒鋭く告発。", sns: "https://x.com/HillelNeuer" }
];

// 記事データ (初期データとして最新の状況を少しモックで入れます)
let articles = JSON.parse(localStorage.getItem("articles")) || [
  {
    title: "ノーベル平和賞受賞者の即時釈放を求める声",
    activist: "ナルゲス・モハマディ",
    content: "国際人権団体が、獄中にあるナルゲス氏の健康状態の悪化を危惧し、即時釈放を求める共同声明を発表しました。",
    sns: "https://x.com/NargesFoundation"
  }
];

// 国名変換ユーティリティ
function getCountryName(code) {
  const map = { 
    iran: "イラン", venezuela: "ベネズエラ", russia: "ロシア", belarus: "ベラルーシ", 
    uganda: "ウガンダ", hongkong: "香港", pakistan: "パキスタン", iraq: "イラク", 
    saudi_arabia: "サウジアラビア", afghanistan: "アフガニスタン", usa: "アメリカ", 
    sweden: "スウェーデン", brazil: "ブラジル", philippines: "フィリピン", international: "国際（スイス拠点）"
  };
  return map[code] || code;
}

// ==========================================
// 1. マップの初期化 (index.html用)
// ==========================================
function initMap() {
  const mapEl = document.getElementById('map');
  if (!mapEl) return;

  const map = L.map('map', { minZoom: 2, maxZoom: 12 }).setView([20.0, 10.0], 2);
  const bounds = [[-90, -180], [90, 180]];
  map.setMaxBounds(bounds);
  map.on('drag', function() { map.panInsideBounds(bounds, { animate: false }); });

  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OSM contributors &copy; CARTO'
  }).addTo(map);

  activists.forEach(a => {
    const marker = L.marker([a.lat, a.lng]).addTo(map);
    const countryName = getCountryName(a.country);
    
    marker.bindPopup(`
      <div style="text-align:center;">
        <strong style="font-size:1.1rem;">${a.name}</strong><br>
        <span style="color:var(--text-muted); font-size:0.85rem;">📍 ${countryName} | ${a.field}</span><br>
        <a href="profile2.html?id=${a.id}" class="map-popup-link">プロフィールを見る</a>
      </div>
    `);
  });
}

// ==========================================
// 2. ニュース一覧の表示 (index.html用)
// ==========================================
function showNews() {
  let container = document.getElementById("newsContainer");
  if (!container) return;

  container.innerHTML = "";
  if (articles.length === 0) {
    container.innerHTML = "<p>ニュースがありません。</p>";
    return;
  }

  // 最新のものが上に来るように反転して表示
  [...articles].reverse().forEach(a => {
    let div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <h3>${a.title}</h3>
      <p style="font-size:0.9rem; color:var(--accent);">関連: ${a.activist}</p>
      <p>${a.content}</p>
      ${a.sns ? `<a href="${a.sns}" target="_blank" class="btn-primary">情報源 / SNS</a>` : ''}
    `;
    container.appendChild(div);
  });
}

// ==========================================
// 3. 活動家一覧の表示 (activists.html用)
// ==========================================
function showActivists(filterCountry = "all") {
  let list = document.getElementById("activistList");
  if (!list) return;

  list.innerHTML = "";
  let filteredActivists = activists.filter(a => filterCountry === "all" || a.country === filterCountry);

  filteredActivists.forEach(a => {
    let div = document.createElement("div");
    div.className = "card";
    let countryName = getCountryName(a.country);

    div.innerHTML = `
      <div style="font-size: 0.9rem; color: var(--accent); margin-bottom: 5px;">📍 ${countryName}</div>
      <h2>${a.name}</h2>
      <p style="font-weight:bold;">専門・分野： ${a.field}</p>
      <p style="font-size:0.9rem;">${a.description.substring(0, 50)}...</p>
      <a href="profile2.html?id=${a.id}" class="btn-primary">詳細を見る</a>
    `;
    list.appendChild(div);
  });
}

// ==========================================
// 4. プロフィールの動的生成 (profile.html用)
// ==========================================
function showProfile() {
  let profileHeader = document.getElementById("profileHeader");
  let profileNews = document.getElementById("profileNews");

  if (!profileHeader || !profileNews) return; 

  let params = new URLSearchParams(window.location.search);
  let id = parseInt(params.get("id"));
  let activist = activists.find(a => a.id === id);

  if (!activist) {
    profileHeader.innerHTML = "<h2>該当する活動家が見つかりません</h2><a href='activists2.html' class='btn-primary' style='background: #444;'>一覧に戻る</a>";
    return;
  }

  let countryName = getCountryName(activist.country);

  profileHeader.innerHTML = `
    <div style="font-size: 1.2rem; color: var(--accent); margin-bottom: 10px;">📍 ${countryName}</div>
    <h2>${activist.name}</h2>
    <p style="font-size: 1.1rem; font-weight: bold; color: var(--text-muted);">専門・分野： ${activist.field}</p>
    <p style="max-width: 600px; margin: 15px auto; line-height: 1.8;">${activist.description}</p>
    <div style="margin-top: 20px;">
      ${activist.sns ? `<a href="${activist.sns}" target="_blank" class="btn-primary" style="margin-right: 10px;">公式SNSを見る</a>` : ''}
      <a href="activists2.html" class="btn-primary" style="background: var(--border-color);">リストに戻る</a>
    </div>
  `;

  let relatedArticles = articles.filter(a => a.activist === activist.name);
  profileNews.innerHTML = "";

  if (relatedArticles.length === 0) {
    profileNews.innerHTML = "<p style='color: var(--text-muted);'>関連する投稿はまだありません。</p>";
    return;
  }

  [...relatedArticles].reverse().forEach(a => {
    let div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <h3>${a.title}</h3>
      <p>${a.content}</p>
      ${a.sns ? `<a href="${a.sns}" target="_blank" class="btn-primary">関連リンク</a>` : ''}
    `;
    profileNews.appendChild(div);
  });
}

// ==========================================
// 5. 記事投稿機能 (post.html用)
// ==========================================
// 投稿フォームのプルダウンを動的に生成する
function initPostForm() {
  const select = document.getElementById("activistSelect");
  if (!select) return;

  activists.forEach(a => {
    let opt = document.createElement("option");
    opt.value = a.name;
    opt.textContent = `${a.name} (${getCountryName(a.country)})`;
    select.appendChild(opt);
  });
}

function postArticle() {
  let title = document.getElementById("title").value;
  let activist = document.getElementById("activistSelect").value; // セレクトボックスから取得
  let content = document.getElementById("content").value;
  let sns = document.getElementById("sns").value;

  if(!title || !activist) {
    alert("タイトルと関連する活動家は必須です。");
    return;
  }

  let article = { title, activist, content, sns };
  articles.push(article);
  localStorage.setItem("articles", JSON.stringify(articles));
  alert("投稿を保存しました！「Map & News」またはプロフィール画面で確認できます。");
  
  // フォームをリセット
  document.getElementById("title").value = "";
  document.getElementById("content").value = "";
  document.getElementById("sns").value = "";
}

// ==========================================
// ページ読み込み時の初期化処理
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initMap();
  showNews();
  showProfile();
  initPostForm(); // 投稿フォームの初期化を追加
  
  let countryFilter = document.getElementById("countryFilter");
  if (document.getElementById("activistList")) {
    showActivists(); 
    if (countryFilter) {
      countryFilter.addEventListener("change", (e) => {
        showActivists(e.target.value);
      });
    }
  }
});