window.CHAPTER_ANALYSIS = window.CHAPTER_ANALYSIS || {};

window.CHAPTER_ANALYSIS["5"] = {
  "schemaVersion": "1.0",
  "chapter": "5",
  "chapterTitle": "Chapter 5 Motion",
  "overview": "這份練習（共 60 題，已對齊 dbAnswers 連續編號；其中 ch5_q33–ch5_q60 對應 PDF Q36–Q63）涵蓋位移／距離與速度／速率區辨、運動圖像（s–t、v–t、a–t、s–t²、v²–s）、勻加速運動方程、自由落體與鉛直運動，以及紙帶與頻閃攝影分析。",
  "defaultTargetTimeSec": 55,
  "masteryThresholds": {
    "strong": 80,
    "mid": 50
  },
  "summaryPoints": [
    {
      "label": "標量 vs 向量必分清",
      "text": "距離／速率為標量（只計路徑總長，v–t 圖取絕對值面積）；位移／速度為向量（起點到終點直線距離，v–t 圖取正負淨面積）。",
      "relatedQs": ["ch5_q19", "ch5_q20", "ch5_q24", "ch5_q25", "ch5_q27", "ch5_q29", "ch5_q40", "ch5_q56"]
    },
    {
      "label": "運動圖像斜率與面積口訣",
      "text": "s–t 圖斜率＝速度；v–t 圖斜率＝加速度、面積＝位移；s–t² 圖斜率＝½a；v²–s 圖斜率＝2a。",
      "relatedQs": ["ch5_q04", "ch5_q07", "ch5_q10", "ch5_q15", "ch5_q18", "ch5_q26", "ch5_q28", "ch5_q32", "ch5_q50"]
    },
    {
      "label": "自由落體與鉛直上拋關鍵",
      "text": "忽略空氣阻力時，加速度恆為向下的 g（與質量及初速無關）；最高點速度為 0，但加速度依然向下等於 g；上升與下降時間對稱相等。",
      "relatedQs": ["ch5_q05", "ch5_q13", "ch5_q14", "ch5_q21", "ch5_q37", "ch5_q47", "ch5_q52", "ch5_q59", "ch5_q60"]
    },
    {
      "label": "第 n 秒內位移 vs 前 n 秒總位移",
      "text": "由靜止自由落體的距離比：前 1s, 2s, 3s 總位移比為 1 : 4 : 9；第 1s, 2s, 3s 內個別位移比為 1 : 3 : 5。",
      "relatedQs": ["ch5_q01", "ch5_q08", "ch5_q30"]
    },
    {
      "label": "紙帶與頻閃相片求加速度",
      "text": "每段平均速度 v̄ 等於該段「時間中點」的瞬時速度，故兩段速度之間的時間差 Δt 必須從中點算到中點。",
      "relatedQs": ["ch5_q09", "ch5_q11", "ch5_q16", "ch5_q22"]
    },
    {
      "label": "單位換算防呆",
      "text": "遇到 km h⁻¹ 必須除以 3.6（× 1000/3600）換成 m s⁻¹；煞車停止距離 s ∝ u²（速度變 1.4 倍，煞車距離變 1.96 倍）。",
      "relatedQs": ["ch5_q06", "ch5_q33", "ch5_q55"]
    }
  ],
  "questions": {
    "ch5_q01": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1980 Paper II - 9",
      "title": "行星 X 自由落體「再過 4 s」的總位移",
      "topic": "Free Fall & Vertical Motion (自由落體與鉛直運動)",
      "subtopic": "自由落體與鉛直上拋計算／概念",
      "type": "計算",
      "skills": ["公式計算", "比例與比較"],
      "difficulty": "易",
      "estTimeSec": 45,
      "focus": "由 4 = ½g(1)² 得 g = 8 m s⁻²；「再過 4 s」總時間 t = 1 + 4 = 5 s，故 s = ½(8)(5²) = 100 m。",
      "trap": "看清「after a further 4 s」，總時間是 5 s 而非 4 s。",
      "distractors": {
        "A": { "reason": "把落體位移誤作與時間成正比或計算錯誤。", "misconceptionTag": "自由落體位移與時間平方比例錯誤" },
        "B": { "reason": "誤用 t = 4 s（½×8×4² = 64 m），忘記加上原本的 1 s。", "misconceptionTag": "審題忽略總時間或時間差" },
        "C": { "reason": "算術或平方比例出錯。", "misconceptionTag": "自由落體位移與時間平方比例錯誤" }
      },
      "relatedQs": ["ch5_q02", "ch5_q08", "ch5_q30"]
    },
    "ch5_q02": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1981 Paper II - 5",
      "title": "自由落體兩段行程求 O 到 A 時間",
      "topic": "Free Fall & Vertical Motion (自由落體與鉛直運動)",
      "subtopic": "自由落體與鉛直上拋計算／概念",
      "type": "計算",
      "skills": ["公式計算"],
      "difficulty": "難",
      "estTimeSec": 65,
      "focus": "AB 段：100 = u(4) + ½(9.81)(4²) → u = 5.38 m s⁻¹；OA 段：5.38 = 0 + 9.81t → t ≈ 0.55 s。",
      "trap": "不可誤將 AB 段平均速度當作 A 點速度（A 點速度 u 是初速）。",
      "distractors": {
        "B": { "reason": "計算誤差（可能把數值多乘了 2 倍）。", "misconceptionTag": "運動方程代入錯誤" },
        "C": { "reason": "誤用了 AB 段的某個錯誤公式得出 2.20 s。", "misconceptionTag": "運動方程代入錯誤" },
        "D": { "reason": "公式比例與代入錯誤。", "misconceptionTag": "運動方程代入錯誤" }
      },
      "relatedQs": ["ch5_q01", "ch5_q08", "ch5_q51"]
    },
    "ch5_q03": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1981 Paper II - 8",
      "title": "速度、速率與加速度的基本概念",
      "topic": "Displacement, Velocity & Acceleration (位移、速度與加速度概念)",
      "subtopic": "加速／減速與等速概念",
      "type": "概念",
      "skills": ["多項陳述判斷", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "(1) 勻速必無加速度；(2) 速度為 0 仍可有加速度（如上拋最高點）；(3) 等速率轉彎時方向變故速度改變。",
      "trap": "不要以為 v = 0 就必有 a = 0，或速率不變速度就必不變。",
      "distractors": {
        "A": { "reason": "漏選 (2) 上拋最高點與 (3) 圓周運動轉彎的例子。", "misconceptionTag": "誤以為速度為零則加速度必為零" },
        "B": { "reason": "漏選 (3)：速度是向量，方向改變即使速率不變亦屬變速。", "misconceptionTag": "混淆標量與向量 (距離/位移、速率/速度)" },
        "C": { "reason": "漏選 (1)：勻速度代表速度大小及方向皆不變，故 a = 0。", "misconceptionTag": "加速度與速度概念混淆" }
      },
      "relatedQs": ["ch5_q12", "ch5_q13", "ch5_q21"]
    },
    "ch5_q04": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1984 Paper II - 2",
      "title": "由梯形 v–t 圖求前 4 s 距離",
      "topic": "Motion Graphs (運動圖像分析)",
      "subtopic": "v–t 速度–時間圖與面積／斜率",
      "type": "圖像",
      "skills": ["圖像面積與斜率判讀", "公式計算"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "面積＝梯形面積 = (2 + 4) × 4 / 2 = 12 m。",
      "trap": "初速是 2 m s⁻¹，圖形是梯形而非三角形。",
      "distractors": {
        "A": { "reason": "只算了上方三角形面積 (4−2)×4/2 = 4 m，漏掉下方矩形面積 8 m。", "misconceptionTag": "圖像面積或斜率判讀錯誤" },
        "B": { "reason": "只算了下方矩形面積 2×4 = 8 m，漏掉上方三角形面積 4 m。", "misconceptionTag": "圖像面積或斜率判讀錯誤" },
        "C": { "reason": "梯形公式計算錯誤。", "misconceptionTag": "圖像面積或斜率判讀錯誤" }
      },
      "relatedQs": ["ch5_q17", "ch5_q25", "ch5_q44"]
    },
    "ch5_q05": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1984 Paper II - 3",
      "title": "乒乓球在真空自由落體的 v–t 圖",
      "topic": "Motion Graphs (運動圖像分析)",
      "subtopic": "a–t、s–t²、v²–s 與圖像轉換",
      "type": "圖像",
      "skills": ["圖像面積與斜率判讀", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "真空無空氣阻力，以恆定 g 勻加速下落：v = gt，故為過原點的斜直線 (B)。",
      "trap": "不要誤選帶空氣阻力的終端速度曲線 (C)。",
      "distractors": {
        "A": { "reason": "A 代表從正初速減速至 0，與由靜止自由落體不符。", "misconceptionTag": "圖像面積或斜率判讀錯誤" },
        "C": { "reason": "C 是有空氣阻力（趨向終端速度）的圖形，題目已註明 in a vacuum。", "misconceptionTag": "自由落體忽略真空／空氣阻力條件" },
        "D": { "reason": "D 為減速斜率遞減圖，與勻加速自由落體不符。", "misconceptionTag": "圖像面積或斜率判讀錯誤" }
      },
      "relatedQs": ["ch5_q14", "ch5_q26", "ch5_q47"]
    },
    "ch5_q06": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1985 Paper II - 2",
      "title": "速度由 50 增至 70 km h⁻¹ 的煞車距離",
      "topic": "Equations of Motion (勻加速運動方程)",
      "subtopic": "u, v, a, s, t 公式計算與比例",
      "type": "計算",
      "skills": ["比例與比較", "公式計算"],
      "difficulty": "易",
      "estTimeSec": 40,
      "focus": "由 v² = u² + 2as（v = 0）得 s ∝ u²：s₂ = 15 × (70/50)² = 29.4 m。",
      "trap": "煞車距離與初速的「平方」成正比，不是線性正比！",
      "distractors": {
        "A": { "reason": "把比例寫反（15 × 50/70 ≈ 10.7）。", "misconceptionTag": "運動方程代入錯誤" },
        "B": { "reason": "未平方或計算錯誤。", "misconceptionTag": "煞車距離誤作與速度成正比" },
        "C": { "reason": "誤以為 s ∝ u（線性正比：15 × 70/50 = 21.0 m），忘記平方。", "misconceptionTag": "煞車距離誤作與速度成正比" }
      },
      "relatedQs": ["ch5_q31", "ch5_q41"]
    },
    "ch5_q07": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1985 Paper II - 1",
      "title": "由 v–t 圖斜率求加速度",
      "topic": "Motion Graphs (運動圖像分析)",
      "subtopic": "v–t 速度–時間圖與面積／斜率",
      "type": "圖像",
      "skills": ["圖像面積與斜率判讀", "公式計算"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "a = v–t 圖斜率 = (6 − 0) / (3 − 0) = 2.0 m s⁻²。",
      "trap": "加速度是「斜率（Δv/Δt）」，不是面積。",
      "distractors": {
        "A": { "reason": "把斜率 Δt/Δv 上下倒置了（3/6 = 0.5）。", "misconceptionTag": "圖像面積或斜率判讀錯誤" },
        "B": { "reason": "斜率數值計算錯誤。", "misconceptionTag": "圖像面積或斜率判讀錯誤" },
        "D": { "reason": "數值誤乘了 2 倍。", "misconceptionTag": "圖像面積或斜率判讀錯誤" }
      },
      "relatedQs": ["ch5_q04", "ch5_q17"]
    },
    "ch5_q08": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1986 Paper II - 2",
      "title": "自由落體「第 1 秒」與「第 3 秒」距離",
      "topic": "Free Fall & Vertical Motion (自由落體與鉛直運動)",
      "subtopic": "自由落體與鉛直上拋計算／概念",
      "type": "計算",
      "skills": ["公式計算", "比例與比較"],
      "difficulty": "中",
      "estTimeSec": 45,
      "focus": "s₁ = 4.9 m，s₂ = 19.6 m，s₃ = 44.1 m；第 3 秒內距離 = s₃ − s₂ = 44.1 − 19.6 = 24.5 m。",
      "trap": "「in the third second（第 3 秒內）」≠「in 3 seconds（前 3 秒總距離）」。",
      "distractors": {
        "A": { "reason": "14.7 m 是「第 2 秒內」的距離（19.6 − 4.9），而非第 3 秒。", "misconceptionTag": "混淆第 n 秒內位移與前 n 秒總位移" },
        "B": { "reason": "19.6 m 是前 2 秒的總位移（4×4.9），而非第 3 秒內。", "misconceptionTag": "混淆第 n 秒內位移與前 n 秒總位移" },
        "D": { "reason": "誤省掉 ½（用了 s = gt² 而非 ½gt²）。", "misconceptionTag": "自由落體位移與時間平方比例錯誤" }
      },
      "relatedQs": ["ch5_q01", "ch5_q30"]
    },
    "ch5_q09": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1986 Paper II - 1",
      "title": "打點計時器紙帶運動判斷",
      "topic": "Ticker-Tape & Strobe Photos (紙帶與頻閃攝影分析)",
      "subtopic": "頻閃相片與打點計時器計算",
      "type": "圖像",
      "skills": ["多項陳述判斷", "實驗與圖像判讀"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "各段紙帶長度為 1, 2, 3, 4, 5, 6 cm（均勻每次 +1 cm），代表速度均勻增加 (2)、加速度恆定。",
      "trap": "相鄰段長差恆定代表「勻加速」，不是位移均勻增加 (1 錯)，也不是加速度遞增 (3 錯)。",
      "distractors": {
        "A": { "reason": "累積位移為 1, 3, 6, 10, 15, 21 cm，並非均勻增加。", "misconceptionTag": "紙帶段長與位移／速度／加速度混淆" },
        "C": { "reason": "誤把速度均勻增加當作位移亦均勻增加。", "misconceptionTag": "紙帶段長與位移／速度／加速度混淆" },
        "D": { "reason": "速度每次增加等量，表示加速度「恆定不變」，而非均勻增加。", "misconceptionTag": "加速度與速度概念混淆" }
      },
      "relatedQs": ["ch5_q11", "ch5_q16", "ch5_q22"]
    },
    "ch5_q10": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1987 Paper II - 6",
      "title": "由 s–t² 圖求加速度",
      "topic": "Motion Graphs (運動圖像分析)",
      "subtopic": "a–t、s–t²、v²–s 與圖像轉換",
      "type": "圖像",
      "skills": ["圖像面積與斜率判讀", "公式計算"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "由 s = ½at²，s–t² 圖斜率 = ½a = 4/4 = 1 → a = 2.0 m s⁻²。",
      "trap": "斜率是「½a」，別忘了乘以 2 才得到 a！",
      "distractors": {
        "A": { "reason": "誤把斜率當成 2a 而除 2（得出 0.5 m s⁻²）。", "misconceptionTag": "s–t²／v²–s 圖斜率係數錯誤" },
        "B": { "reason": "直接把斜率 1 當作加速度 a，忘記 s = ½at² 中的 ½ 係數。", "misconceptionTag": "s–t²／v²–s 圖斜率係數錯誤" },
        "D": { "reason": "係數計算錯誤（多乘了 2）。", "misconceptionTag": "s–t²／v²–s 圖斜率係數錯誤" }
      },
      "relatedQs": ["ch5_q15", "ch5_q26", "ch5_q50"]
    },
    "ch5_q11": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1988 Paper II - 1",
      "title": "頻閃相片求平均速率 40 cm s⁻¹ 的區間",
      "topic": "Ticker-Tape & Strobe Photos (紙帶與頻閃攝影分析)",
      "subtopic": "頻閃相片與打點計時器計算",
      "type": "圖像",
      "skills": ["實驗與圖像判讀", "公式計算"],
      "difficulty": "易",
      "estTimeSec": 40,
      "focus": "每秒 2 閃 → Δt = 0.5 s；v = Δs/0.5 = 40 → Δs = 20 cm。MN = 36 − 16 = 20 cm (B)。",
      "trap": "圖中刻度是「累積位置」（4, 16, 36, 64, 100），要相減才是各區間距離。",
      "distractors": {
        "A": { "reason": "LM = 16 − 4 = 12 cm，平均速率為 24 cm s⁻¹。", "misconceptionTag": "頻閃時間間隔或區間差計算錯誤" },
        "C": { "reason": "NO = 64 − 36 = 28 cm，平均速率為 56 cm s⁻¹。", "misconceptionTag": "頻閃時間間隔或區間差計算錯誤" },
        "D": { "reason": "OP = 100 − 64 = 36 cm，平均速率為 72 cm s⁻¹。", "misconceptionTag": "頻閃時間間隔或區間差計算錯誤" }
      },
      "relatedQs": ["ch5_q09", "ch5_q16", "ch5_q22"]
    },
    "ch5_q12": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1989 Paper II - 2",
      "title": "理解「加速度 9.8 m s⁻²」的意義",
      "topic": "Displacement, Velocity & Acceleration (位移、速度與加速度概念)",
      "subtopic": "加速／減速與等速概念",
      "type": "概念",
      "skills": ["多項陳述判斷", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "加速度 9.8 m s⁻² 代表每秒速度增加 9.8 m s⁻¹，故 2 s 後速率為 19.6 m s⁻¹ (3)。",
      "trap": "不是等速 9.8 m s⁻¹ (1 錯)，也不是每秒固定下落 9.8 m (2 錯，第 1 s 僅落 4.9 m)。",
      "distractors": {
        "A": { "reason": "把加速度誤讀成等速度 9.8 m s⁻¹。", "misconceptionTag": "加速度與速度概念混淆" },
        "C": { "reason": "同時誤讀了速度與每秒下落距離。", "misconceptionTag": "加速度與速度概念混淆" },
        "D": { "reason": "加速下落每秒走的距離會遞增（第 1 s 為 4.9 m 而非 9.8 m）。", "misconceptionTag": "自由落體位移與時間平方比例錯誤" }
      },
      "relatedQs": ["ch5_q03", "ch5_q08", "ch5_q13"]
    },
    "ch5_q13": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1989 Paper II - 3",
      "title": "鉛直上拋最高點的加速度",
      "topic": "Displacement, Velocity & Acceleration (位移、速度與加速度概念)",
      "subtopic": "加速／減速與等速概念",
      "type": "概念",
      "skills": ["概念辨析"],
      "difficulty": "易",
      "estTimeSec": 20,
      "focus": "在最高點瞬時速度為 0，但仍只受向下重力，故加速度恆為「向下（pointing downwards）」的 g。",
      "trap": "最高點速度為 0 並不代表加速度為 0。",
      "distractors": {
        "A": { "reason": "最高點瞬間 v = 0，但加速度依然等於向下的 g（非零）。", "misconceptionTag": "誤以為速度為零則加速度必為零" },
        "B": { "reason": "整個空中運動過程中加速度始終向下，沒有反向。", "misconceptionTag": "誤以為上拋加速度方向隨運動改變" },
        "C": { "reason": "重力恆向下，故加速度始終向下。", "misconceptionTag": "誤以為上拋加速度方向隨運動改變" }
      },
      "relatedQs": ["ch5_q03", "ch5_q21", "ch5_q37"]
    },
    "ch5_q14": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1989 Paper II - 4",
      "title": "真空玻璃管中硬幣與羽毛同落",
      "topic": "Free Fall & Vertical Motion (自由落體與鉛直運動)",
      "subtopic": "自由落體與鉛直上拋計算／概念",
      "type": "概念",
      "skills": ["概念辨析"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "真空無空氣阻力，所有物體（不論輕重）皆以「相同的勻加速度 g」下落 (B)。",
      "trap": "是「相同勻加速度」，不是「相同勻速度」(A 錯)。",
      "distractors": {
        "A": { "reason": "自由落體是「勻加速」，而非「勻速度」。", "misconceptionTag": "加速度與速度概念混淆" },
        "C": { "reason": "真空中無空氣阻力，重力加速度與質量及形狀無關。", "misconceptionTag": "誤以為重物自由落體加速較快" },
        "D": { "reason": "真空中兩者具有完全相同的加速度 g。", "misconceptionTag": "誤以為重物自由落體加速較快" }
      },
      "relatedQs": ["ch5_q05", "ch5_q52", "ch5_q59"]
    },
    "ch5_q15": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1990 Paper II - 1",
      "title": "由 v²–s 圖求加速度",
      "topic": "Motion Graphs (運動圖像分析)",
      "subtopic": "a–t、s–t²、v²–s 與圖像轉換",
      "type": "圖像",
      "skills": ["圖像面積與斜率判讀", "公式計算"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "由 v² = 2as，v²–s 圖斜率 = 2a = 6/3 = 2 → a = 1.0 m s⁻²。",
      "trap": "斜率是「2a」，記得要除以 2 才得到 a！",
      "distractors": {
        "A": { "reason": "計算錯誤（把斜率除以 4）。", "misconceptionTag": "s–t²／v²–s 圖斜率係數錯誤" },
        "C": { "reason": "直接把斜率 2 當成加速度 a，忘記 v² = 2as 中的係數 2。", "misconceptionTag": "s–t²／v²–s 圖斜率係數錯誤" },
        "D": { "reason": "錯把斜率乘以 2 而非除以 2。", "misconceptionTag": "s–t²／v²–s 圖斜率係數錯誤" }
      },
      "relatedQs": ["ch5_q10", "ch5_q26", "ch5_q50"]
    },
    "ch5_q16": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1991 Paper II - 4",
      "title": "頻閃相片求小球沿斜面加速度",
      "topic": "Ticker-Tape & Strobe Photos (紙帶與頻閃攝影分析)",
      "subtopic": "頻閃相片與打點計時器計算",
      "type": "圖像",
      "skills": ["實驗與圖像判讀", "公式計算", "單位與換算"],
      "difficulty": "中",
      "estTimeSec": 55,
      "focus": "T = 1/5 = 0.2 s；u = 0.04/0.2 = 0.2 m s⁻¹，v = 0.12/0.2 = 0.6 m s⁻¹；兩者中點相隔 2 個時間間隔 (0.4 s)，a = (0.6−0.2)/0.4 = 1.0 m s⁻²。",
      "trap": "第一段 (4 cm) 中點至第三段 (12 cm) 中點相差「2T = 0.4 s」，不是 3T 也不是 1T！",
      "distractors": {
        "A": { "reason": "可能誤把時間差算成 2 s 或單位錯誤。", "misconceptionTag": "頻閃時間間隔或區間差計算錯誤" },
        "B": { "reason": "只取相鄰段計算或除錯時間間隔（例如錯用 Δt = 0.8 s）。", "misconceptionTag": "頻閃時間間隔或區間差計算錯誤" },
        "C": { "reason": "誤把時間差算成 3T = 0.6 s（0.4 / 0.6 = 0.67 m s⁻²），未由中點算到中點。", "misconceptionTag": "頻閃時間間隔或區間差計算錯誤" }
      },
      "relatedQs": ["ch5_q09", "ch5_q11", "ch5_q22"]
    },
    "ch5_q17": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1991 Paper II - 5",
      "title": "梯形 v–t 圖綜合陳述判斷",
      "topic": "Motion Graphs (運動圖像分析)",
      "subtopic": "v–t 速度–時間圖與面積／斜率",
      "type": "圖像",
      "skills": ["多項陳述判斷", "圖像面積與斜率判讀"],
      "difficulty": "易",
      "estTimeSec": 40,
      "focus": "前 10 s 加速度 a = 20/10 = 2 m s⁻² (1 正確)；總距離＝梯形面積 = ½(10+25)×20 = 350 m (2 錯)；25 s 後未反向，不可能回到起點 (3 錯)。",
      "trap": "v 始終為正（或 0）表示物體一直同向運動，不會返回起點。",
      "distractors": {
        "B": { "reason": "梯形總面積是 ½(10+25)×20 = 350 m（非 250 m）。", "misconceptionTag": "圖像面積或斜率判讀錯誤" },
        "C": { "reason": "v 未變成負值，代表物體從未折返，不可能回到起點。", "misconceptionTag": "誤以為 v=0 即返回起點" },
        "D": { "reason": "面積計算錯誤且誤以為停止即返回起點。", "misconceptionTag": "誤以為 v=0 即返回起點" }
      },
      "relatedQs": ["ch5_q04", "ch5_q25", "ch5_q39"]
    },
    "ch5_q18": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1992 Paper II - 1",
      "title": "辨認勻減速運動的 s–t 圖",
      "topic": "Motion Graphs (運動圖像分析)",
      "subtopic": "s–t 位移／距離–時間圖",
      "type": "圖像",
      "skills": ["圖像面積與斜率判讀"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "s–t 圖斜率＝速度；減速運動速度漸減，故為斜率遞減（向上凸）的曲線 (C)。",
      "trap": "A 是向反方向勻速；B 是正方向勻速；D 是斜率遞增的勻加速。",
      "distractors": {
        "A": { "reason": "直線代表「勻速度」（向負方向移動），並非減速。", "misconceptionTag": "s–t 圖與 v–t 圖斜率意義混淆" },
        "B": { "reason": "正斜率直線代表「勻速度」，並非加速度運動。", "misconceptionTag": "s–t 圖與 v–t 圖斜率意義混淆" },
        "D": { "reason": "D 的斜率隨時間遞增，代表「加速」而非減速。", "misconceptionTag": "圖像面積或斜率判讀錯誤" }
      },
      "relatedQs": ["ch5_q28", "ch5_q35", "ch5_q49"]
    },
    "ch5_q19": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1992 Paper II - 2",
      "title": "等邊三角形路徑的平均速度大小",
      "topic": "Displacement, Velocity & Acceleration (位移、速度與加速度概念)",
      "subtopic": "距離／位移與速率／速度",
      "type": "計算",
      "skills": ["公式計算", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "平均速度＝總位移／總時間 = 3 / (2 + 3) = 0.60 m s⁻¹。",
      "trap": "問的是 VELOCITY（速度），分子要用 A→C 直線位移 3 m，不是路徑長 6 m！",
      "distractors": {
        "C": { "reason": "誤用總距離 6 m 除以 5 s = 1.20 m s⁻¹（那是平均速率，不是速度）。", "misconceptionTag": "混淆標量與向量 (距離/位移、速率/速度)" },
        "B": { "reason": "算錯總時間或誤取兩段速度平均 (1.5+1)/2。", "misconceptionTag": "誤把各段速率直接平均" },
        "D": { "reason": "誤將兩段速率 (3/2 = 1.5, 3/3 = 1) 取算術平均得 1.25 m s⁻¹。", "misconceptionTag": "誤把各段速率直接平均" }
      },
      "relatedQs": ["ch5_q24", "ch5_q29", "ch5_q34"]
    },
    "ch5_q20": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1992 Paper II - 4",
      "title": "由懸崖上拋石塊 v–t 圖求崖高",
      "topic": "Motion Graphs (運動圖像分析)",
      "subtopic": "v–t 速度–時間圖與面積／斜率",
      "type": "圖像",
      "skills": ["圖像面積與斜率判讀", "公式計算"],
      "difficulty": "中",
      "estTimeSec": 45,
      "focus": "淨位移 s = 上方正面積 − 下方負面積 = ½(6)(60) − ½(18−6)(120) = 180 − 720 = −540 m → 崖高 540 m。",
      "trap": "求「崖高（淨位移）」必須兩塊面積相減，不可相加成總路程 900 m！",
      "distractors": {
        "A": { "reason": "180 m 只是上方三角形（上升高度），忘記扣除下降面積。", "misconceptionTag": "v–t 圖總路程與淨位移混淆" },
        "C": { "reason": "720 m 是由最高點落到海面的總距離，忘記扣去崖頂上拋的高度 180 m。", "misconceptionTag": "v–t 圖總路程與淨位移混淆" },
        "D": { "reason": "把上下兩面積「相加」（180 + 720 = 900 m），算出的是總路程而非崖高。", "misconceptionTag": "v–t 圖總路程與淨位移混淆" }
      },
      "relatedQs": ["ch5_q25", "ch5_q39", "ch5_q57"]
    },
    "ch5_q21": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1993 Paper II - 3",
      "title": "鉛直上拋回落原點的陳述判斷",
      "topic": "Displacement, Velocity & Acceleration (位移、速度與加速度概念)",
      "subtopic": "加速／減速與等速概念",
      "type": "概念",
      "skills": ["多項陳述判斷", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "回到原點總位移為 0 (1)；全程僅受重力故加速度恆定為 g (2)。",
      "trap": "無空氣阻力時，上升時間與下降時間完全相等（(3) 錯）。",
      "distractors": {
        "A": { "reason": "漏選 (2)：整個空中過程加速度恆定向下等於 g。", "misconceptionTag": "誤以為上拋加速度方向隨運動改變" },
        "B": { "reason": "無視空氣阻力時上升與下降對稱，時間相等。", "misconceptionTag": "自由落體對稱性概念錯誤" },
        "D": { "reason": "漏選 (1) 且誤以為上升時間長於下降時間。", "misconceptionTag": "自由落體對稱性概念錯誤" }
      },
      "relatedQs": ["ch5_q03", "ch5_q13", "ch5_q60"]
    },
    "ch5_q22": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1993 Paper II - 2",
      "title": "50 Hz 打點計時器紙帶求加速度",
      "topic": "Ticker-Tape & Strobe Photos (紙帶與頻閃攝影分析)",
      "subtopic": "頻閃相片與打點計時器計算",
      "type": "圖像",
      "skills": ["實驗與圖像判讀", "公式計算", "單位與換算"],
      "difficulty": "難",
      "estTimeSec": 65,
      "focus": "1 tick = 1/50 = 0.02 s；每段 5 ticks (0.1 s)：u = 0.015/0.1 = 0.15 m s⁻¹，v = 0.036/0.1 = 0.36 m s⁻¹；兩中點相隔 10 ticks (0.2 s)，a = (0.36−0.15)/0.2 = 1.05 m s⁻²。",
      "trap": "仔細數點與點之間的間隔（tick 數），並從「左段中點」數到「右段中點」（共 10 ticks）。",
      "distractors": {
        "A": { "reason": "可能將 cm→m 或時間間隔多除了 5 倍。", "misconceptionTag": "頻閃時間間隔或區間差計算錯誤" },
        "B": { "reason": "時間差誤數成 15 ticks = 0.3 s（0.21/0.3 = 0.70）。", "misconceptionTag": "頻閃時間間隔或區間差計算錯誤" },
        "C": { "reason": "時間差數錯 tick 數（誤用約 0.28–0.29 s）。", "misconceptionTag": "頻閃時間間隔或區間差計算錯誤" }
      },
      "relatedQs": ["ch5_q09", "ch5_q11", "ch5_q16"]
    },
    "ch5_q23": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1993 Paper II - 5",
      "title": "由 a–t 圖轉換成 v–t 圖",
      "topic": "Motion Graphs (運動圖像分析)",
      "subtopic": "a–t、s–t²、v²–s 與圖像轉換",
      "type": "圖像",
      "skills": ["圖像面積與斜率判讀"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "0 至 t₀ 有恆定正加速度 → v–t 圖為正斜率直線；t₀ 後 a = 0 → v–t 圖保持水平恆定速度 (B)。",
      "trap": "a 降回 0 是指「停止加速（維持等速）」，不是速度瞬間變回 0 (C) 或減速 (D)！",
      "distractors": {
        "A": { "reason": "0 至 t₀ 是正加速度（斜直線），不應是水平等速或垂直跳升。", "misconceptionTag": "誤以為 a=0 即速度為零" },
        "C": { "reason": "t₀ 後加速度變 0 是「維持最高速度等速前進」，不是速度瞬間歸零。", "misconceptionTag": "誤以為 a=0 即速度為零" },
        "D": { "reason": "t₀ 後 a = 0（無減速），斜線下降代表負加速度。", "misconceptionTag": "誤以為 a=0 即速度為零" }
      },
      "relatedQs": ["ch5_q32", "ch5_q49"]
    },
    "ch5_q24": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1994 Paper II - 5",
      "title": "向東再向南行走的位移、速率與速度",
      "topic": "Displacement, Velocity & Acceleration (位移、速度與加速度概念)",
      "subtopic": "距離／位移與速率／速度",
      "type": "計算",
      "skills": ["多項陳述判斷", "公式計算"],
      "difficulty": "易",
      "estTimeSec": 40,
      "focus": "位移 = √(80²+60²) = 100 m (1 錯)；平均速率 = 140/40 = 3.5 m s⁻¹ (2 錯)；平均速度 = 100/40 = 2.5 m s⁻¹ (3 對)。",
      "trap": "向東再向南成直角，須用畢氏定理求位移（不是 80+60=140 m）。",
      "distractors": {
        "A": { "reason": "140 m 是總距離（標量），合位移應用畢氏定理得 100 m。", "misconceptionTag": "混淆標量與向量 (距離/位移、速率/速度)" },
        "C": { "reason": "誤把總距離當位移，且平均速率 140/40 = 3.5（非 4.3）。", "misconceptionTag": "混淆標量與向量 (距離/位移、速率/速度)" },
        "D": { "reason": "平均速率計算錯誤（140/40 = 3.5 m s⁻¹ 而非 4.3 m s⁻¹）。", "misconceptionTag": "混淆標量與向量 (距離/位移、速率/速度)" }
      },
      "relatedQs": ["ch5_q19", "ch5_q27", "ch5_q56"]
    },
    "ch5_q25": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1995 Paper II - 8",
      "title": "由跨越時間軸的 v–t 圖求總距離",
      "topic": "Motion Graphs (運動圖像分析)",
      "subtopic": "v–t 速度–時間圖與面積／斜率",
      "type": "圖像",
      "skills": ["圖像面積與斜率判讀", "公式計算"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "距離為標量＝兩塊三角形面積之和（取絕對值）：½(2)(20) + ½(1)(10) = 20 + 5 = 25 m。",
      "trap": "題目問「distance（距離）」，兩塊面積必須相加（若問 displacement 才相減得 15 m）。",
      "distractors": {
        "A": { "reason": "只算了負向小三角形面積 5 m。", "misconceptionTag": "v–t 圖總路程與淨位移混淆" },
        "B": { "reason": "誤把兩塊面積相減（20 − 5 = 15 m），算出的是位移而非距離。", "misconceptionTag": "v–t 圖總路程與淨位移混淆" },
        "D": { "reason": "面積公式忘記除以 2 或數值看錯。", "misconceptionTag": "圖像面積或斜率判讀錯誤" }
      },
      "relatedQs": ["ch5_q04", "ch5_q20", "ch5_q57"]
    },
    "ch5_q26": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1995 Paper II - 4",
      "title": "由靜止勻加速的三幅直線關係圖",
      "topic": "Motion Graphs (運動圖像分析)",
      "subtopic": "a–t、s–t²、v²–s 與圖像轉換",
      "type": "圖像",
      "skills": ["多項陳述判斷", "圖像面積與斜率判讀"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "u = 0 勻加速：v = at (v∝t)、s = ½at² (s∝t²)、v² = 2as (v²∝s)，三幅圖皆為過原點直線。",
      "trap": "必須先檢查 u = 0 才會有「過原點」的正比關係，本題符合。",
      "distractors": {
        "A": { "reason": "漏選 (2) s∝t² 與 (3) v²∝s。", "misconceptionTag": "s–t²／v²–s 圖斜率係數錯誤" },
        "B": { "reason": "漏選 (3)：由 v² = 2as 知 v²–s 亦為過原點直線。", "misconceptionTag": "s–t²／v²–s 圖斜率係數錯誤" },
        "C": { "reason": "漏選 (1)：由 v = at 知 v–t 為過原點直線。", "misconceptionTag": "圖像面積或斜率判讀錯誤" }
      },
      "relatedQs": ["ch5_q05", "ch5_q10", "ch5_q15"]
    },
    "ch5_q27": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1996 Paper II - 2",
      "title": "西 40 m→南 40 m→東 70 m 的合位移",
      "topic": "Displacement, Velocity & Acceleration (位移、速度與加速度概念)",
      "subtopic": "距離／位移與速率／速度",
      "type": "計算",
      "skills": ["公式計算"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "水平淨位移 70 − 40 = 30 m（東），垂直 40 m（南），合位移 = √(30² + 40²) = 50 m。",
      "trap": "先合併同軸方向（東 70 − 西 40 = 東 30 m），再用畢氏定理（3-4-5 直角三角形）。",
      "distractors": {
        "A": { "reason": "只算了水平淨位移 30 m，漏掉垂直的 40 m。", "misconceptionTag": "混淆標量與向量 (距離/位移、速率/速度)" },
        "B": { "reason": "只算了垂直位移 40 m，漏掉水平淨位移 30 m。", "misconceptionTag": "混淆標量與向量 (距離/位移、速率/速度)" },
        "D": { "reason": "把水平與垂直分量直接相加（30 + 40 = 70 m）。", "misconceptionTag": "混淆標量與向量 (距離/位移、速率/速度)" }
      },
      "relatedQs": ["ch5_q19", "ch5_q24", "ch5_q56"]
    },
    "ch5_q28": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1996 Paper II - 4",
      "title": "判斷描述勻加速運動的圖像",
      "topic": "Motion Graphs (運動圖像分析)",
      "subtopic": "a–t、s–t²、v²–s 與圖像轉換",
      "type": "圖像",
      "skills": ["多項陳述判斷", "圖像面積與斜率判讀"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "(2) v–t 圖為正斜率直線；(3) a–t 圖為正水平線，皆代表勻加速。",
      "trap": "(1) s–t 圖向上凸（斜率遞減）代表「減速」，不是加速。",
      "distractors": {
        "A": { "reason": "(1) 斜率遞減代表減速，且漏選 (2) 與 (3)。", "misconceptionTag": "s–t 圖與 v–t 圖斜率意義混淆" },
        "B": { "reason": "漏選 (3)：正水平線的 a–t 圖代表恆定正加速度。", "misconceptionTag": "圖像面積或斜率判讀錯誤" },
        "C": { "reason": "誤把減速的 s–t 曲線 (1) 當成加速。", "misconceptionTag": "s–t 圖與 v–t 圖斜率意義混淆" }
      },
      "relatedQs": ["ch5_q18", "ch5_q26", "ch5_q49"]
    },
    "ch5_q29": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1997 Paper II - 2",
      "title": "沿兩半圓弧行走的平均速度大小",
      "topic": "Displacement, Velocity & Acceleration (位移、速度與加速度概念)",
      "subtopic": "距離／位移與速率／速度",
      "type": "計算",
      "skills": ["公式計算", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "合位移 = 直徑總和 = (3×2) + (4×2) = 14 m；總時間 = 2 + 5 = 7 s；平均速度 = 14 / 7 = 2.0 m s⁻¹。",
      "trap": "半圓直徑是 2r（6 m + 8 m = 14 m），不要用半徑相加 (3+4=7 m) 或圓弧長 πr。",
      "distractors": {
        "A": { "reason": "誤用半徑相加（3 + 4 = 7 m）當作直徑位移（7/7 = 1.0 m s⁻¹）。", "misconceptionTag": "半徑與直徑混淆" },
        "C": { "reason": "計算錯誤（可能混用弧長比例）。", "misconceptionTag": "混淆標量與向量 (距離/位移、速率/速度)" },
        "D": { "reason": "誤用兩半圓弧長 (3π+4π)/7 ≈ 3.14 m s⁻¹（那是平均速率，不是速度）。", "misconceptionTag": "混淆標量與向量 (距離/位移、速率/速度)" }
      },
      "relatedQs": ["ch5_q19", "ch5_q24", "ch5_q40"]
    },
    "ch5_q30": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1997 Paper II - 6",
      "title": "自由落體第 1 秒與第 2 秒距離比",
      "topic": "Free Fall & Vertical Motion (自由落體與鉛直運動)",
      "subtopic": "自由落體與鉛直上拋計算／概念",
      "type": "計算",
      "skills": ["比例與比較", "公式計算"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "設 g = 10：s₁ = 5 m、s₂ = 20 m；第 1 秒 x = 5 m，第 2 秒 y = 20 − 5 = 15 m → x : y = 1 : 3。",
      "trap": "問的是第 2 秒內（不是前 2 秒總距離 1:4）。",
      "distractors": {
        "A": { "reason": "等速運動才會是 1 : 1；自由落體每秒距離遞增。", "misconceptionTag": "自由落體位移與時間平方比例錯誤" },
        "B": { "reason": "把距離比誤當作時間比 1 : 2。", "misconceptionTag": "自由落體位移與時間平方比例錯誤" },
        "D": { "reason": "1 : 4 是「第 1 秒」與「前 2 秒總距離」之比，忘記扣去第 1 秒距離。", "misconceptionTag": "混淆第 n 秒內位移與前 n 秒總位移" }
      },
      "relatedQs": ["ch5_q01", "ch5_q08"]
    }
  }
};