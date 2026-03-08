// localStorageからデータを取得、なければ初期データ（40人分）を使用
let historyData = JSON.parse(localStorage.getItem("historyData")) || [
  { "id": 1, "title": "恐怖政治と美徳の共和国", "name": "マクシミリアン・ロベスピエール", "country": "フランス", "image": "https://images.unsplash.com/photo-1584036533827-45bce166ad94?auto=format&fit=crop&w=600&q=80", "description": "フランス革命の急進派ジャコバン派の指導者。恐怖政治を敷き、急進的な共和制を目指した。" },
  { "id": 2, "title": "ボリシェヴィキと史上初の社会主義国家", "name": "ウラジーミル・レーニン", "country": "ロシア", "image": "https://images.unsplash.com/photo-1541178735493-479c1a27ed24?auto=format&fit=crop&w=600&q=80", "description": "ロシア革命を主導し、ソビエト連邦の初代最高指導者となったマルクス主義思想家。" },
  { "id": 3, "title": "伝説のゲリラ指導者", "name": "チェ・ゲバラ", "country": "キューバ", "image": "Gebara.jpg", "description": "アルゼンチン生まれの医師であり、フィデル・カストロと共にキューバ革命を成功に導いた。" },
  { "id": 4, "title": "農村からの革命", "name": "毛沢東", "country": "中国", "image": "https://images.unsplash.com/photo-1548115184-bc6544d06a58?auto=format&fit=crop&w=600&q=80", "description": "中華人民共和国の建国者。農民を主体とした独自の革命理論（毛沢東思想）を展開した。" },
  { "id": 5, "title": "南米の解放者（リベルタドール）", "name": "シモン・ボリバル", "country": "ベネズエラ", "image": "https://images.unsplash.com/photo-1584984647265-224422e1bdfc?auto=format&fit=crop&w=600&q=80", "description": "スペイン帝国から南米大陸の多くの国々を独立に導いた軍人・政治家。" },
  { "id": 6, "title": "赤軍の創設と永続革命論", "name": "レオン・トロツキー", "country": "ロシア", "image": "https://images.unsplash.com/photo-1541178735493-479c1a27ed24?auto=format&fit=crop&w=600&q=80", "description": "レーニンと共にロシア革命を指導したが、後にスターリンと対立し暗殺された。" },
  { "id": 7, "title": "三民主義と辛亥革命", "name": "孫文", "country": "中国", "image": "https://images.unsplash.com/photo-1548115184-bc6544d06a58?auto=format&fit=crop&w=600&q=80", "description": "清朝を打倒し、アジア初の共和制国家である中華民国を建国した「国父」。" },
  { "id": 8, "title": "モンカダ兵営襲撃と新政権", "name": "フィデル・カストロ", "country": "キューバ", "image": "https://images.unsplash.com/photo-1582234372722-50d7ccc30ebd?auto=format&fit=crop&w=600&q=80", "description": "キューバ革命の最高指導者。半世紀近くにわたり社会主義国家キューバを牽引した。" },
  { "id": 9, "title": "集産主義的アナーキズム", "name": "ミハイル・バクーニン", "country": "ロシア", "image": "https://images.unsplash.com/photo-1541178735493-479c1a27ed24?auto=format&fit=crop&w=600&q=80", "description": "マルクスと対立した無政府主義（アナーキズム）の巨星。国家の即時廃絶を唱えた。" },
  { "id": 10, "title": "赤シャツ隊とイタリア統一", "name": "ジュゼッペ・ガリバルディ", "country": "イタリア", "image": "https://images.unsplash.com/photo-1516483638261-f40af5ff134e?auto=format&fit=crop&w=600&q=80", "description": "イタリア統一運動（リソルジメント）の英雄。義勇軍を率いて南部イタリアを解放した。" },
  { "id": 11, "title": "ベトナム独立の父", "name": "ホー・チ・ミン", "country": "ベトナム", "image": "https://images.unsplash.com/photo-1559592413-7ce4f0a048a7?auto=format&fit=crop&w=600&q=80", "description": "フランスの植民地支配からベトナムの独立を勝ち取り、ベトナム戦争の精神的支柱となった。" },
  { "id": 12, "title": "土地と自由（Tierra y Libertad）", "name": "エミリアーノ・サパタ", "country": "メキシコ", "image": "https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?auto=format&fit=crop&w=600&q=80", "description": "メキシコ革命において農民の土地奪還を目指し、南部で蜂起した農民指導者。" },
  { "id": 13, "title": "北部師団の猛将", "name": "パンチョ・ビリャ", "country": "メキシコ", "image": "https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?auto=format&fit=crop&w=600&q=80", "description": "メキシコ革命において北部で活躍したゲリラ指導者。サパタと共に首都に入城した。" },
  { "id": 14, "title": "スパルタクス団蜂起", "name": "ローザ・ルクセンブルク", "country": "ドイツ", "image": "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80", "description": "ポーランド出身のマルクス主義者。ドイツ革命において大衆の自発的蜂起を重視した。" },
  { "id": 15, "title": "黒いジャコバン", "name": "トゥサン・ルーヴェルチュール", "country": "ハイチ", "image": "https://images.unsplash.com/photo-1584036533827-45bce166ad94?auto=format&fit=crop&w=600&q=80", "description": "世界初の黒人共和国ハイチの独立へと繋がる奴隷反乱を指導した。" },
  { "id": 16, "title": "相互扶助論とアナルコ・サンディカリスム", "name": "ピョートル・クロポトキン", "country": "ロシア", "image": "https://images.unsplash.com/photo-1541178735493-479c1a27ed24?auto=format&fit=crop&w=600&q=80", "description": "進化論に基づく「相互扶助」を提唱し、アナーキズム思想を体系化した地理学者。" },
  { "id": 17, "title": "IRAの諜報戦と独立", "name": "マイケル・コリンズ", "country": "アイルランド", "image": "https://images.unsplash.com/photo-1564959130747-897fb406b9af?auto=format&fit=crop&w=600&q=80", "description": "アイルランド独立戦争においてゲリラ戦と情報戦を指揮した軍事指導者。" },
  { "id": 18, "title": "雄弁なジャコバン党員", "name": "ジョルジュ・ダントン", "country": "フランス", "image": "https://images.unsplash.com/photo-1584036533827-45bce166ad94?auto=format&fit=crop&w=600&q=80", "description": "フランス革命初期の急進派指導者。後にロベスピエールと対立し処刑された。" },
  { "id": 19, "title": "インド独立の殉教者", "name": "バガト・シン", "country": "インド", "image": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=80", "description": "イギリスの植民地支配に対して武力闘争を展開し、若くして処刑された革命家。" },
  { "id": 20, "title": "インド国民軍（INA）の創設", "name": "スバス・チャンドラ・ボース", "country": "インド", "image": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=80", "description": "ガンディーの非暴力主義とは異なり、武力によるインド独立を目指した指導者。" },
  { "id": 21, "title": "テロルと社会革命党", "name": "ボリス・サヴィンコフ", "country": "ロシア", "image": "https://images.unsplash.com/photo-1541178735493-479c1a27ed24?auto=format&fit=crop&w=600&q=80", "description": "帝政ロシア時代に要人暗殺を指揮した社会革命党（エスエル）の闘士・作家。" },
  { "id": 22, "title": "ウクライナの黒軍", "name": "ネストル・マフノ", "country": "ウクライナ", "image": "https://images.unsplash.com/photo-1562624475-96c2c7aeafbf?auto=format&fit=crop&w=600&q=80", "description": "ロシア内戦期にウクライナで無政府主義的な自由地区（マフノフシチナ）を建設した。" },
  { "id": 23, "title": "革命の大天使", "name": "ルイ・アントワーヌ・ド・サン＝ジュスト", "country": "フランス", "image": "https://images.unsplash.com/photo-1584036533827-45bce166ad94?auto=format&fit=crop&w=600&q=80", "description": "ロベスピエールの右腕として恐怖政治を推進した若きジャコバン派指導者。" },
  { "id": 24, "title": "アフリカのチェ・ゲバラ", "name": "トーマス・サンカラ", "country": "ブルキナファソ", "image": "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=600&q=80", "description": "国名を変更し、反帝国主義と自立経済を目指したブルキナファソの若き大統領。" },
  { "id": 25, "title": "青年イタリアと共和制", "name": "ジュゼッペ・マッツィーニ", "country": "イタリア", "image": "https://images.unsplash.com/photo-1516483638261-f40af5ff134e?auto=format&fit=crop&w=600&q=80", "description": "秘密結社「青年イタリア」を創設し、共和制によるイタリア統一運動の思想的指導者となった。" },
  { "id": 26, "title": "人民の友", "name": "ジャン＝ポール・マラー", "country": "フランス", "image": "https://images.unsplash.com/photo-1584036533827-45bce166ad94?auto=format&fit=crop&w=600&q=80", "description": "急進的なジャーナリストとして民衆を煽動したが、暗殺され革命の殉教者となった。" },
  { "id": 27, "title": "反戦とスパルタクス団", "name": "カール・リープクネヒト", "country": "ドイツ", "image": "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80", "description": "第一次世界大戦の戦争公債に反対し、ローザ・ルクセンブルクらとスパルタクス団を結成した。" },
  { "id": 28, "title": "キューバ独立の使徒", "name": "ホセ・マルティ", "country": "キューバ", "image": "https://images.unsplash.com/photo-1582234372722-50d7ccc30ebd?auto=format&fit=crop&w=600&q=80", "description": "スペインからの独立を目指した詩人・ジャーナリストであり、国民的英雄。" },
  { "id": 29, "title": "無政府主義の民兵指導者", "name": "ブエナベントゥラ・ドゥルティ", "country": "スペイン", "image": "https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=600&q=80", "description": "スペイン内戦においてCNT-FAI（全国労働者連合）の民兵部隊を指揮した。" },
  { "id": 30, "title": "都市ゲリラ小教典", "name": "カルロス・マリゲーラ", "country": "ブラジル", "image": "https://images.unsplash.com/photo-1483450388369-9ed95738483c?auto=format&fit=crop&w=600&q=80", "description": "軍事独裁政権に対して武装闘争を行い、世界中の極左組織に影響を与えたマニュアルを執筆。" },
  { "id": 31, "title": "言葉より行動を（サフラジェット）", "name": "エメリン・パンクハースト", "country": "イギリス", "image": "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80", "description": "女性社会政治同盟（WSPU）を創設し、過激な手段も辞さずに女性参政権を要求した。" },
  { "id": 32, "title": "バス・ボイコットと公民権運動", "name": "ローザ・パークス", "country": "アメリカ", "image": "https://images.unsplash.com/photo-1508344928928-7165b67de128?auto=format&fit=crop&w=600&q=80", "description": "バスの座席譲渡を拒否し、アメリカ公民権運動の口火を切った「運動の母」。" },
  { "id": 33, "title": "地下鉄道の車掌", "name": "ハリエット・タブマン", "country": "アメリカ", "image": "https://images.unsplash.com/photo-1508344928928-7165b67de128?auto=format&fit=crop&w=600&q=80", "description": "逃亡奴隷でありながら、秘密結社「地下鉄道」を通じて多くの奴隷を自由州へ導いた。" },
  { "id": 34, "title": "私は女ではないの？", "name": "ソジャーナ・トゥルース", "country": "アメリカ", "image": "https://images.unsplash.com/photo-1508344928928-7165b67de128?auto=format&fit=crop&w=600&q=80", "description": "元奴隷の黒人女性として、奴隷制度廃止と女性の権利向上を訴える巡回演説を行った。" },
  { "id": 35, "title": "参政権獲得への生涯", "name": "スーザン・B・アンソニー", "country": "アメリカ", "image": "https://images.unsplash.com/photo-1508344928928-7165b67de128?auto=format&fit=crop&w=600&q=80", "description": "アメリカにおける女性参政権運動のパイオニアの一人。" },
  { "id": 36, "title": "第二の性", "name": "シモーヌ・ド・ボーヴォワール", "country": "フランス", "image": "https://images.unsplash.com/photo-1584036533827-45bce166ad94?auto=format&fit=crop&w=600&q=80", "description": "「人は女に生まれるのではない、女になるのだ」という言葉で知られるフェミニズムの先駆者。" },
  { "id": 37, "title": "女性および女性市民の権利宣言", "name": "オランプ・ド・グージュ", "country": "フランス", "image": "https://images.unsplash.com/photo-1584036533827-45bce166ad94?auto=format&fit=crop&w=600&q=80", "description": "フランス革命期の人権宣言が男性のみを対象としていると批判し、女性の権利を主張した。" },
  { "id": 38, "title": "反リンチ運動のジャーナリスト", "name": "アイダ・B・ウェルズ", "country": "アメリカ", "image": "https://images.unsplash.com/photo-1508344928928-7165b67de128?auto=format&fit=crop&w=600&q=80", "description": "南部における黒人へのリンチの実態を暴き、生涯をかけて人種差別と戦った。" },
  { "id": 39, "title": "社会主義と女性解放", "name": "アレクサンドラ・コロンタイ", "country": "ロシア", "image": "https://images.unsplash.com/photo-1541178735493-479c1a27ed24?auto=format&fit=crop&w=600&q=80", "description": "ソ連初期の政治家であり、女性の経済的・性的解放（フリーセックス論など）を主張した。" },
  { "id": 40, "title": "元始、女性は太陽であった", "name": "平塚らいてう", "country": "日本", "image": "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80", "description": "雑誌『青鞜』を発刊し、日本の女性解放運動を牽引した思想家・活動家。" }
];

// index.html に一覧を描画する関数
function showHistory() {
  let list = document.getElementById("historyList");
  if (!list) return;
  list.innerHTML = "";

  // データを逆順（新しい投稿が上）にして表示
  [...historyData].reverse().forEach(item => {
    let div = document.createElement("div");
    div.className = "card";
    
    // 画像が指定されていない場合のフォールバック
    let imgUrl = item.image || "https://images.unsplash.com/photo-1582234372722-50d7ccc30ebd?auto=format&fit=crop&w=600&q=80";

    div.innerHTML = `
      <img src="${imgUrl}" alt="${item.name}" class="card-img" onerror="this.src='https://images.unsplash.com/photo-1582234372722-50d7ccc30ebd?auto=format&fit=crop&w=600&q=80'">
      <div style="font-size: 0.85rem; color: var(--accent); margin-bottom: 5px; font-weight: bold;">📍 ${item.country}</div>
      <h2>${item.title}</h2>
      <p style="font-size: 0.9rem; color: var(--text-muted);">中心人物: <strong>${item.name}</strong></p>
      <p>${item.description}</p>
    `;
    list.appendChild(div);
  });
}

// 投稿フォームからのデータを保存する関数
function postHistory() {
  const title = document.getElementById("postTitle").value;
  const name = document.getElementById("postName").value;
  const country = document.getElementById("postCountry").value;
  const image = document.getElementById("postImage").value;
  const description = document.getElementById("postDesc").value;

  if (!title || !name || !description) {
    alert("タイトル、名前、説明文は必須です。");
    return;
  }

  const newEntry = {
    id: Date.now(), // 一意のIDとして現在時刻のスタンプを使用
    title: title,
    name: name,
    country: country || "不明",
    image: image,
    description: description
  };

  historyData.push(newEntry);
  localStorage.setItem("historyData", JSON.stringify(historyData));
  
  alert("新しい歴史の記録を保存しました。");
  window.location.href = "index.html"; // 保存後にトップページへ戻る
}

// ページ読み込み時に実行
document.addEventListener('DOMContentLoaded', () => {
  showHistory();
});

// index.html の革命史リストを表示する関数
function showHistory() {
  let list = document.getElementById("historyList");
  if (!list) return;

  list.innerHTML = "";

  historyData.forEach(item => {
    let div = document.createElement("div");
    div.className = "card";
    
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="card-img">
      <div style="font-size: 0.85rem; color: var(--accent); margin-bottom: 5px; font-weight: bold;">📍 ${item.country}</div>
      <h2>${item.title}</h2>
      <p style="font-size: 0.9rem; color: var(--text-muted);">中心人物: <strong>${item.name}</strong></p>
      <p>${item.description}</p>
      <a href="activists.html" class="btn-primary" style="margin-top: 15px;">詳細な記録を読む</a>
    `;
    list.appendChild(div);
  });
}

// ページ読み込み時の初期化処理
document.addEventListener('DOMContentLoaded', () => {
  showHistory(); // 革命史の描画
  // もし他の関数（showActivists, showProfile等）があればここで呼び出します
});