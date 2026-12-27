// --- START OF FILE ch7_analysis_part4.js ---

window.CHAPTER_ANALYSIS = window.CHAPTER_ANALYSIS || {};
window.CHAPTER_ANALYSIS["7"] = window.CHAPTER_ANALYSIS["7"] || { "chapter": "7", "questions": {} };
window.CHAPTER_ANALYSIS["7"].questions = window.CHAPTER_ANALYSIS["7"].questions || {};

Object.assign(window.CHAPTER_ANALYSIS["7"].questions, {
  "ch7_q85": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2006 Paper II - 8",
    "title": "站在磅秤上向下壓桌面時的磅秤新讀數",
    "topic": "Force Resolution & Equilibrium (力的分解與平衡)",
    "subtopic": "牛頓第三定律與鉛直平衡",
    "type": "概念",
    "skills": ["受力圖分析", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "人向下壓桌面施力 F，依牛頓第三定律桌面向上推人施力 F。分析人的鉛直平衡：R + F = W → R = W − F (C)。",
    "trap": "受力分析必須隔離「人」本身：桌面給人的反作用力是「向上」分擔重量，因此讀數會變小！",
    "distractors": {
      "A": { "reason": "忽略桌面反作用力對人的向上支撐，誤以為讀數不變。", "misconceptionTag": "遺漏牛頓第三定律反作用力" },
      "B": { "reason": "把人壓桌子的力（向下）誤當成作用在「人」身上，得出 W + F。", "misconceptionTag": "作用力與反作用力受力對象混淆" },
      "D": { "reason": "讀數等於磅秤支持力 R，而非手施的力 F。", "misconceptionTag": "受力分析遺漏重力與支持力" }
    },
    "relatedQs": ["ch7_q65", "ch7_q91", "ch7_q106"]
  },
  "ch7_q86": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2006 Paper II - 29",
    "title": "鋼索角度 θ < 60° 時張力 T 與體重 W 比較",
    "topic": "Force Resolution & Equilibrium (力的分解與平衡)",
    "subtopic": "三力平衡與三角函數不等式",
    "type": "計算",
    "skills": ["公式計算", "比例與比較"],
    "difficulty": "難",
    "estTimeSec": 55,
    "focus": "鉛直平衡：W = 2T cos θ → cos θ = W/(2T)。因 0° < θ < 60°，故 0.5 < cos θ < 1 → 0.5 < W/(2T) < 1 → W/2 < T < W (B)。",
    "trap": "關鍵分界點是 θ = 60°（此時 cos 60° = 0.5，剛好 T = W）；角度小於 60° 代表繩較陡，故 T < W。",
    "distractors": {
      "A": { "reason": "只有在 θ > 60°（鋼索較平緩）時才會出現 T > W。", "misconceptionTag": "餘弦函數遞減性判斷錯誤" },
      "C": { "reason": "只有在 θ = 0°（完全鉛直懸掛）時才會 T = W/2。", "misconceptionTag": "忽略繩子張力需作鉛直分解" },
      "D": { "reason": "因 cos θ ≤ 1，兩繩共同承重時 T 絕不可能小於 W/2。", "misconceptionTag": "三角函數值域判斷錯誤" }
    },
    "relatedQs": ["ch7_q50", "ch7_q69", "ch7_q79"]
  },
  "ch7_q87": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2006 Paper II - 31",
    "title": "控制變因法探究加速度與淨力關係的實驗組",
    "topic": "Newton's Second Law & Systems (牛頓第二定律與系統受力)",
    "subtopic": "實驗變因控制（F = ma）",
    "type": "概念",
    "skills": ["實驗與圖像判讀"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "探究加速度 a 與淨力 F 的關係，必須保持「小車總質量 m 不變」。表中 (i)、(iv)、(vi) 質量皆為 2 kg，故選 B。",
    "trap": "看清題目要固定的是「mass（質量）」，不要選成固定力 (i)(ii)(iii)（那是測 a 與 m 的關係）！",
    "distractors": {
      "A": { "reason": "(i)(ii)(iii) 固定淨力 2 N 而改變質量，是用來測 a 與 m 的反比關係。", "misconceptionTag": "控制變因法選錯控制量" },
      "C": { "reason": "三組質量分別為 1、2、4 kg，未控制質量不變。", "misconceptionTag": "控制變因法選錯控制量" },
      "D": { "reason": "三組質量分別為 0.5、4、2 kg，未控制質量不變。", "misconceptionTag": "控制變因法選錯控制量" }
    },
    "relatedQs": ["ch7_q04", "ch7_q62"]
  },
  "ch7_q88": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2006 Paper II - 2",
    "title": "判斷可減低慣性引致交通意外的法規",
    "topic": "Newton's First Law & Inertia (牛頓第一定律與慣性)",
    "subtopic": "慣性與道路安全應用",
    "type": "概念",
    "skills": ["多項陳述判斷", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "(1) 安全帶防止急停時乘客因慣性前衝；(2) 避免超載因質量大慣性大難以煞停；(3) 限速因高速時難以在安全距離內煞停。三項皆對 (D)。",
    "trap": "「超載」增加總質量 m，即增加慣性與煞車距離，常被誤以為與慣性無關而漏選。",
    "distractors": {
      "A": { "reason": "漏選 (3)：超速時更難在安全距離內減速煞停。", "misconceptionTag": "慣性應用情境理解不全" },
      "B": { "reason": "漏選 (2)：質量越大慣性越大，超載會增加煞車距離。", "misconceptionTag": "忽略質量是慣性大小的量度" },
      "C": { "reason": "漏選 (1)：安全帶是最直接防止乘客因慣性前拋的裝置。", "misconceptionTag": "慣性應用情境理解不全" }
    },
    "relatedQs": ["ch7_q49", "ch7_q60"]
  },
  "ch7_q89": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2007 Paper II - 3",
    "title": "推動 1 kg 與 3 kg 並排物塊的接觸力大小",
    "topic": "Newton's Second Law & Systems (牛頓第二定律與系統受力)",
    "subtopic": "接觸體整體法與隔離法",
    "type": "計算",
    "skills": ["公式計算", "受力圖分析"],
    "difficulty": "易",
    "estTimeSec": 35,
    "focus": "整體法：12 = (1 + 3)a → a = 3 m s⁻²。隔離後方物塊 B（3 kg）：接觸力 R = m_B a = 3 × 3 = 9 N。",
    "trap": "接觸力要推動的是「後方」的 3 kg 物塊 B（9 N），不要算成 A 的淨力（1 × 3 = 3 N）！",
    "distractors": {
      "A": { "reason": "3 N 是前塊 A 的淨力（1 × 3 = 3 N）或加速度數值，非接觸力。", "misconceptionTag": "隔離物件選擇錯誤" },
      "B": { "reason": "誤將外力 12 N 除以 3 kg 得 4 N。", "misconceptionTag": "連接體總質量漏算或算錯" },
      "C": { "reason": "比例計算錯誤（誤取 12 N 的 2/3）。", "misconceptionTag": "隔離物件選擇錯誤" }
    },
    "relatedQs": ["ch7_q22", "ch7_q26", "ch7_q29"]
  },
  "ch7_q90": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2007 Paper II - 5",
    "title": "馬拉木塊勻速前進時地面摩擦力的方向",
    "topic": "Friction & Inclined Planes (摩擦力與斜面問題)",
    "subtopic": "動力摩擦與阻力摩擦方向",
    "type": "概念",
    "skills": ["受力圖分析", "概念辨析"],
    "difficulty": "中",
    "estTimeSec": 35,
    "focus": "木塊被拉向前，故地面對木塊的摩擦力「向後」阻礙滑動；馬蹄向後蹬地，同時須平衡木塊向後的拉力，故地面對馬的摩擦力「向前」推動馬前進 (D)。",
    "trap": "摩擦力並非總是與運動方向相反：驅動前進的腳（或驅動輪）所受的靜摩擦力是「向前」的！",
    "distractors": {
      "A": { "reason": "馬與木塊的地面摩擦力方向正好完全寫反。", "misconceptionTag": "誤以為摩擦力必與物體運動方向相反" },
      "B": { "reason": "馬勻速前進仍受木塊向後拉，必有地面向前的摩擦力平衡。", "misconceptionTag": "誤以為摩擦力必與物體運動方向相反" },
      "C": { "reason": "木塊被拉向前滑動，地面摩擦力必向後阻礙滑動。", "misconceptionTag": "粗糙面滑動摩擦力方向判斷錯誤" }
    },
    "relatedQs": ["ch7_q44", "ch7_q76"]
  },
  "ch7_q91": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2007 Paper II - 6",
    "title": "小孩站在磅秤上的作用力與反作用力對",
    "topic": "Newton's Third Law (牛頓第三定律)",
    "subtopic": "平衡力 vs 作用力與反作用力",
    "type": "概念",
    "skills": ["多項陳述判斷", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "(1) 小孩壓磅秤與磅秤撐小孩為接觸力作用反作用力對；(2) 兩力皆作用在小孩上；(3) 兩力皆為地球施出的向下引力（方向相同）。",
    "trap": "檢查「A 對 B」與「B 對 A」即可迅速選出 (1) 並排除 (2)、(3)。",
    "distractors": {
      "B": { "reason": "地球對小孩的引力與磅秤對小孩的支持力皆作用於小孩上，非作用反作用力。", "misconceptionTag": "混淆平衡力與作用／反作用力" },
      "C": { "reason": "(3) 兩力皆由地球發出且方向同向下，非作用反作用力。", "misconceptionTag": "作用力與反作用力方向判斷錯誤" },
      "D": { "reason": "(2) 同物體，(3) 同方向且皆由地球施力。", "misconceptionTag": "混淆平衡力與作用／反作用力" }
    },
    "relatedQs": ["ch7_q30", "ch7_q44", "ch7_q72", "ch7_q85"]
  },
  "ch7_q92": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2007 Paper II - 30",
    "title": "水平拉力拉偏懸球估算繩角 θ 與張力 T",
    "topic": "Force Resolution & Equilibrium (力的分解與平衡)",
    "subtopic": "三力平衡與範圍估算",
    "type": "計算",
    "skills": ["公式計算", "受力圖分析"],
    "difficulty": "易",
    "estTimeSec": 40,
    "focus": "水平平衡 T sin θ = 3、鉛直平衡 T cos θ = 10 → tan θ = 0.3 → θ = 16.7° < 30°；T = √(3² + 10²) = √109 ≈ 10.4 N，故 13 N > T > 10 N (A)。",
    "trap": "直角合成的斜邊必大於較長股 (10 N) 且小於兩股之和 (10 + 3 = 13 N)。",
    "distractors": {
      "B": { "reason": "由三角形兩邊之和大於第三邊，T 必小於 10 + 3 = 13 N。", "misconceptionTag": "垂直向量誤作直接相加" },
      "C": { "reason": "tan θ = 0.3 < tan 30° (0.577)，故 θ < 30° 而非大於 30°。", "misconceptionTag": "三角函數角度判斷錯誤" },
      "D": { "reason": "角度判斷與張力範圍皆錯誤。", "misconceptionTag": "三角函數角度判斷錯誤" }
    },
    "relatedQs": ["ch7_q56", "ch7_q104", "ch7_q109"]
  },
  "ch7_q93": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2008 Paper II - 30",
    "title": "火車內懸球向東傾斜判斷火車運動",
    "topic": "Newton's Second Law & Systems (牛頓第二定律與系統受力)",
    "subtopic": "加速參考系與淨力方向",
    "type": "概念",
    "skills": ["多項陳述判斷", "受力圖分析"],
    "difficulty": "中",
    "estTimeSec": 35,
    "focus": "球向東偏斜時，繩張力 T 的水平分量指向「西方」，故球（與火車）的淨力與加速度皆指向「西方」。(1) 向東減速（a 向西）與 (2) 向西加速（a 向西）皆符合 (C)。",
    "trap": "先畫「張力水平分量方向＝加速度方向」，不要只憑慣性感覺亂猜。",
    "distractors": {
      "A": { "reason": "漏選 (2)：向西加速時加速度同樣指向西方。", "misconceptionTag": "混淆速度方向與加速度方向" },
      "B": { "reason": "由靜止向東啟動代表加速度向東，球應向西傾斜而非向東。", "misconceptionTag": "加速度與擺錘偏斜方向混淆" },
      "D": { "reason": "誤選 (3) 並漏選向東減速的 (1)。", "misconceptionTag": "加速度與擺錘偏斜方向混淆" }
    },
    "relatedQs": ["ch7_q20", "ch7_q104"]
  },
  "ch7_q94": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2008 Paper II - 7",
    "title": "桌上靜止物塊的 F₁、F₂、F₃ 性質辨析",
    "topic": "Newton's Third Law (牛頓第三定律)",
    "subtopic": "平衡力 vs 作用力與反作用力",
    "type": "概念",
    "skills": ["多項陳述判斷", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "F₁（重力）作用在物塊，F₂（壓力）作用在桌子，性質與受力者皆不同（(1) 錯）；F₁ 與 F₃ 皆作用在物塊且平衡（(2) 對）；F₂ 與 F₃ 為物塊與桌子間的作用反作用力（(3) 對）。",
    "trap": "即使 F₁ 與 F₂ 大小相等、方向相同，但它們一個是萬有引力、一個是接觸彈力，絕非「同一種力」！",
    "distractors": {
      "A": { "reason": "F₁ 是物塊重力、F₂ 是物塊壓桌子的接觸力，不是同一種力。", "misconceptionTag": "混淆重力與接觸壓力" },
      "B": { "reason": "誤選 (1) 並漏選 (2)。", "misconceptionTag": "混淆重力與接觸壓力" },
      "D": { "reason": "誤以為大小相等的 F₁ 與 F₂ 代表同一個力。", "misconceptionTag": "混淆重力與接觸壓力" }
    },
    "relatedQs": ["ch7_q30", "ch7_q37", "ch7_q72"]
  },
  "ch7_q95": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2008 Paper II - 33",
    "title": "物塊沿粗糙斜面以加速度 a 下滑求摩擦力與支持力",
    "topic": "Friction & Inclined Planes (摩擦力與斜面問題)",
    "subtopic": "斜面牛頓第二定律",
    "type": "計算",
    "skills": ["受力圖分析", "公式計算"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "沿斜面方向：mg sin θ − f = ma → f = mg sin θ − ma；垂直斜面方向：R = mg cos θ，選 B。",
    "trap": "物塊向下加速代表沿斜面向下的分力大於摩擦力，故 f 必小於 mg sin θ（用減號）。",
    "distractors": {
      "A": { "reason": "摩擦力應為 mg sin θ − ma，且法向反作用力誤用 sin θ。", "misconceptionTag": "混淆斜面 sin θ 與 cos θ 分力" },
      "C": { "reason": "斜面兩分力的 sin θ 與 cos θ 整個互換且正負號錯誤。", "misconceptionTag": "混淆斜面 sin θ 與 cos θ 分力" },
      "D": { "reason": "摩擦力列式誤用了垂直分量 mg cos θ 而非沿斜面的 mg sin θ。", "misconceptionTag": "混淆斜面 sin θ 與 cos θ 分力" }
    },
    "relatedQs": ["ch7_q19", "ch7_q64"]
  },
  "ch7_q96": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2008 Paper II - 5",
    "title": "兩等質量物塊受反向外力 10 N 與 4 N 求繩張力",
    "topic": "Newton's Second Law & Systems (牛頓第二定律與系統受力)",
    "subtopic": "連接體雙向外力張力",
    "type": "計算",
    "skills": ["公式計算", "受力圖分析"],
    "difficulty": "中",
    "estTimeSec": 40,
    "focus": "系統向左加速。隔離 A：10 − T = ma；隔離 B：T − 4 = ma。兩式相減／聯立：10 − T = T − 4 → 2T = 14 → T = 7 N。",
    "trap": "兩端反向等加速拉動等質量物塊時，中間繩張力剛好是兩端拉力的「平均值」（(10 + 4)/2 = 7 N），不是差值 (6 N) 也不是總和 (14 N)！",
    "distractors": {
      "A": { "reason": "3 N 是單一物塊所受的淨力（(10 − 4)/2 = 3 N），而非繩張力。", "misconceptionTag": "混淆淨力與張力" },
      "B": { "reason": "6 N 是整體淨外力（10 − 4 = 6 N），並非繩張力。", "misconceptionTag": "連接體張力誤作等於淨外力" },
      "D": { "reason": "聯立 2T = 14 後忘記除以 2。", "misconceptionTag": "代數化簡漏除係數 2" }
    },
    "relatedQs": ["ch7_q16", "ch7_q29", "ch7_q74"]
  },
  "ch7_q97": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2009 Paper II - 4",
    "title": "由拉動加速度反推摩擦後再求小拉力下的淨力",
    "topic": "Friction & Inclined Planes (摩擦力與斜面問題)",
    "subtopic": "最大靜摩擦力與臨界判斷",
    "type": "計算",
    "skills": ["受力圖分析", "公式計算"],
    "difficulty": "中",
    "estTimeSec": 40,
    "focus": "拉力 5 N 時：5 − f = 1(2) → f = 3 N（故 f_max ≥ 3 N）。現靜止並施力 2 N < 3 N，靜摩擦力調節至 2 N 抵消拉力，故淨力為 zero (A)。",
    "trap": "切勿拿 3 N 減 2 N 算成 1 N；外力拉不動時物塊靜止，淨力必為 0！",
    "distractors": {
      "B": { "reason": "誤將摩擦力 3 N 減去外力 2 N 當成淨力 1 N。", "misconceptionTag": "靜摩擦力方向及大小判斷錯誤" },
      "C": { "reason": "忽略靜摩擦力能抵消 2 N 的拉力，誤以為淨力就是 2 N。", "misconceptionTag": "忽略粗糙面摩擦力" },
      "D": { "reason": "3 N 是第一情境求出的摩擦力，不是第二情境的淨力。", "misconceptionTag": "混淆淨力與摩擦力" }
    },
    "relatedQs": ["ch7_q24", "ch7_q59", "ch7_q80", "ch7_q103", "ch7_q110"]
  },
  "ch7_q98": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2009 Paper II - 29",
    "title": "一斜一水平兩繩懸掛 50 N 重物求水平繩張力",
    "topic": "Force Resolution & Equilibrium (力的分解與平衡)",
    "subtopic": "三力平衡正交分解",
    "type": "計算",
    "skills": ["公式計算", "受力圖分析"],
    "difficulty": "易",
    "estTimeSec": 40,
    "focus": "鉛直平衡：T₁ sin 30° = 50 → T₁ = 100 N；水平平衡：T₂ = T₁ cos 30° = 100 cos 30° = 86.6 N。",
    "trap": "30° 是 S₁ 與「水平方向」夾角，鉛直分力用 sin 30°、水平分力用 cos 30°；亦可用 T₂ = 50 / tan 30° 速解。",
    "distractors": {
      "A": { "reason": "誤用 50 tan 30° ≈ 28.9 N（把 sin 30° 與 cos 30° 寫反）。", "misconceptionTag": "力的分解 sin／cos 函數誤用" },
      "B": { "reason": "誤用 50 / cos 30° ≈ 57.7 N（錯把 30° 當作與鉛直方向夾角）。", "misconceptionTag": "力的分解 sin／cos 函數誤用" },
      "D": { "reason": "100 N 是斜繩 S₁ 的張力 T₁，而非水平繩 S₂ 的張力 T₂。", "misconceptionTag": "混淆斜繩張力與水平分力" }
    },
    "relatedQs": ["ch7_q11", "ch7_q56", "ch7_q109"]
  },
  "ch7_q99": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2009 Paper II - 7",
    "title": "方格圖中已知合力 F 與分力 F₁ 求另一分力 F₂",
    "topic": "Force Resolution & Equilibrium (力的分解與平衡)",
    "subtopic": "矢量合成與減法",
    "type": "圖像",
    "skills": ["受力圖分析"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "由方格讀出：F = (+3, 0)，F₁ = (+2, +2)。由 F = F₁ + F₂ 得 F₂ = F − F₁ = (+1, −2)（向右 1 格、向下 2 格），對應 A。",
    "trap": "F 是「合力」而非平衡力，所以要用「F − F₁」（從 F₁ 箭頭連向 F 箭頭），而不是 F₁ − F！",
    "distractors": {
      "B": { "reason": "B 的向量方向為 (−1, +2)，是 F₁ − F（恰好與正確答案相反）。", "misconceptionTag": "向量減法順序寫反" },
      "C": { "reason": "C 是直接把 F₁ 與 F 相加（F₁ + F = (+5, +2)）。", "misconceptionTag": "混淆合力與分力（誤用加法）" },
      "D": { "reason": "D 的垂直分量方向寫反（未將 F₁ 的向上分量抵消）。", "misconceptionTag": "向量分量正負號錯誤" }
    },
    "relatedQs": ["ch7_q48", "ch7_q112"]
  },
  "ch7_q100": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2009 Paper II - 8",
    "title": "地球重 120 N 的物體移至月球後的質量與重量",
    "topic": "Apparent Weight & Lifts (視重與升降機)",
    "subtopic": "質量與重力加速度比較",
    "type": "計算",
    "skills": ["公式計算", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "地球質量 m = W/g = 120 / 10 = 12 kg（移至月球不變）；月球重量 = 120 × (1/6) = 20 N (C)。",
    "trap": "只有「重量」會變成 1/6（20 N），「質量」依然是 12 kg！",
    "distractors": {
      "A": { "reason": "誤把質量也除以 6 變成 2 kg。", "misconceptionTag": "誤以為質量會隨地點或重力改變" },
      "B": { "reason": "質量與重量完全寫錯（質量不變為 12 kg，重量變為 20 N）。", "misconceptionTag": "混淆質量與重量" },
      "D": { "reason": "忘記把重量乘以 1/6（誤以為月球重量仍為 120 N）。", "misconceptionTag": "忽略月球重力加速度較小" }
    },
    "relatedQs": ["ch7_q43", "ch7_q58", "ch7_q73"]
  },
  "ch7_q101": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2010 Paper II - 2",
    "title": "加大推力推動超市手推車後的 v–t 圖變化",
    "topic": "Force & Motion Graphs (力與運動圖像分析)",
    "subtopic": "F = ma 與 v–t 圖斜率比較",
    "type": "圖像",
    "skills": ["圖像面積與斜率判讀", "受力圖分析"],
    "difficulty": "中",
    "estTimeSec": 35,
    "focus": "0 至 t₁ 推力變大 → 加速度變大 → 斜率更陡（達更高速度）；t₁ 鬆手後只剩相同摩擦力 → 減速度不變 → 下降段必須與原實線「平行」（停止時間變長），選 D。",
    "trap": "鬆手後「只有摩擦力」，摩擦力不變就代表下降斜率必定與原本平行！",
    "distractors": {
      "A": { "reason": "A 畫成兩次在相同時刻停下，代表減速度變大（誤以為摩擦力亦增大）。", "misconceptionTag": "忽略鬆手後摩擦力不變（斜率應平行）" },
      "B": { "reason": "推動期斜率或峰值關係與推力增大不符。", "misconceptionTag": "圖像面積或斜率判讀錯誤" },
      "C": { "reason": "C 未同時符合「推動期斜率更陡」且「減速期斜率平行相同」兩條件。", "misconceptionTag": "忽略鬆手後摩擦力不變（斜率應平行）" }
    },
    "relatedQs": ["ch7_q02", "ch7_q21", "ch7_q55"]
  },
  "ch7_q102": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2010 Paper II - 3",
    "title": "繫於牆面的輕彈簧秤讀數為 5 N 求繩張力",
    "topic": "Newton's Third Law (牛頓第三定律)",
    "subtopic": "彈簧秤讀數原理",
    "type": "概念",
    "skills": ["概念辨析"],
    "difficulty": "易",
    "estTimeSec": 20,
    "focus": "輕彈簧秤兩端同時受等大反向拉力 5 N，其讀數直接等於繩內張力 = 5 N (C)。",
    "trap": "兩側各拉 5 N 不會使張力或讀數變成 10 N（也不會平分成 2.5 N）！",
    "distractors": {
      "A": { "reason": "平衡時兩端拉力互相抵消的是「淨力」，而非繩內張力。", "misconceptionTag": "混淆淨力與張力" },
      "B": { "reason": "誤將 5 N 對半平分為 2.5 N。", "misconceptionTag": "彈簧秤讀數原理誤解" },
      "D": { "reason": "誤將彈簧秤兩端的拉力相加（5 + 5 = 10 N）。", "misconceptionTag": "彈簧秤讀數誤作兩側拉力相加" }
    },
    "relatedQs": ["ch7_q03", "ch7_q18"]
  },
  "ch7_q103": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2010 Paper II - 28",
    "title": "左右 100 N 與 30 N 拉住靜止物塊斷左繩後淨力",
    "topic": "Friction & Inclined Planes (摩擦力與斜面問題)",
    "subtopic": "靜摩擦力自動調節與換向",
    "type": "計算",
    "skills": ["受力圖分析", "概念辨析"],
    "difficulty": "中",
    "estTimeSec": 35,
    "focus": "斷繩前靜止平衡：f = 100 − 30 = 70 N 向右，表示 f_max ≥ 70 N。斷 S₁ 後只剩 30 N 向右，靜摩擦力轉向左並減至 30 N 阻止滑動，故淨力為 zero (A)。",
    "trap": "與 ch7_q59 相同核心觀念：靜摩擦力會自動「減小並轉向」來維持靜止！",
    "distractors": {
      "B": { "reason": "忽略靜摩擦力能反向抵消 30 N，誤以為淨力就是 30 N。", "misconceptionTag": "撤力後忽略靜摩擦力自動調節" },
      "C": { "reason": "誤算 4 kg 物塊某種錯誤分量得出 50 N。", "misconceptionTag": "靜摩擦力方向及大小判斷錯誤" },
      "D": { "reason": "70 N 是斷繩前的靜摩擦力大小，斷繩後不會維持 70 N。", "misconceptionTag": "撤力後忽略靜摩擦力自動調節" }
    },
    "relatedQs": ["ch7_q24", "ch7_q59", "ch7_q97", "ch7_q110"]
  },
  "ch7_q104": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2010 Paper II - 31",
    "title": "水平加速汽車內懸球偏角 10° 求車加速度",
    "topic": "Force Resolution & Equilibrium (力的分解與平衡)",
    "subtopic": "加速系統正交分解",
    "type": "計算",
    "skills": ["公式計算", "受力圖分析"],
    "difficulty": "易",
    "estTimeSec": 35,
    "focus": "水平：T sin 10° = ma；鉛直：T cos 10° = mg。兩式相除得 tan 10° = a/g → a = 10 tan 10° ≈ 1.76 m s⁻²。",
    "trap": "用「兩式相除」消去張力 T，正確關係是 a = g tan θ（不是 g sin θ！）。",
    "distractors": {
      "A": { "reason": "誤用 a = g sin 10° = 1.74 m s⁻²，忘了鉛直分力是 T cos 10° = mg。", "misconceptionTag": "力的分解誤用 sin θ 代替 tan θ" },
      "C": { "reason": "將 tan 10° = a/g 寫反成 a = 1/tan 10° ≈ 5.67 m s⁻²。", "misconceptionTag": "力的分解三角函數倒置" },
      "D": { "reason": "誤用 a = g cos 10° ≈ 9.85 m s⁻²。", "misconceptionTag": "力的分解 sin／cos 函數誤用" }
    },
    "relatedQs": ["ch7_q71", "ch7_q92", "ch7_q93"]
  },
  "ch7_q105": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2010 Paper II - 30",
    "title": "含空氣阻力鉛直上拋全程淨力 F 與重量 W 比較",
    "topic": "Newton's Second Law & Systems (牛頓第二定律與系統受力)",
    "subtopic": "空氣阻力與淨力分析",
    "type": "概念",
    "skills": ["多項陳述判斷", "受力圖分析"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "(1) 上升時阻力 R 向下：F = W + R > W（對）；(2) 最高點瞬間 v = 0 → R = 0 → F = W（對）；(3) 下降時阻力 R 向上：F = W − R < W（對）。",
    "trap": "空氣阻力永遠與「速度方向」相反，且在最高點速度為 0 時阻力瞬時為 0！",
    "distractors": {
      "A": { "reason": "漏選 (3)：下降時阻力向上抵消部分重力，故 F < W。", "misconceptionTag": "空氣阻力方向判斷錯誤" },
      "B": { "reason": "漏選 (2)：最高點瞬間速度為 0，空氣阻力消失故 F = W。", "misconceptionTag": "忽略最高點空氣阻力為零" },
      "C": { "reason": "漏選 (1)：上升時阻力向下與重力同向，故 F = W + R > W。", "misconceptionTag": "空氣阻力方向判斷錯誤" }
    },
    "relatedQs": ["ch7_q14", "ch7_q55"]
  },
  "ch7_q106": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2010 Paper II - 4",
    "title": "升降機啟動上升時人感到較重的原因",
    "topic": "Apparent Weight & Lifts (視重與升降機)",
    "subtopic": "真實重力 vs 視重區辨",
    "type": "概念",
    "skills": ["多項陳述判斷", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 20,
    "focus": "升降機向上加速時，人與機廂的「真實重力」皆不變（(1)(2) 錯）；只是地板對人的法向反作用力 R 增大（R = mg + ma > mg），令感覺變重（(3) 對）。",
    "trap": "任何加速運動都不會改變物體的真實重力（mg）。",
    "distractors": {
      "A": { "reason": "人受到的地球引力並不會因升降機啟動而增加。", "misconceptionTag": "混淆真實重量與視重" },
      "C": { "reason": "兩者真實重力皆維持恆定不變。", "misconceptionTag": "混淆真實重量與視重" },
      "D": { "reason": "升降機所受的地球引力亦維持不變。", "misconceptionTag": "混淆真實重量與視重" }
    },
    "relatedQs": ["ch7_q01", "ch7_q20", "ch7_q70", "ch7_q81"]
  },
  "ch7_q107": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2011 Paper II - 3",
    "title": "由升降機 R–t 圖判斷淨力與運動狀態",
    "topic": "Apparent Weight & Lifts (視重與升降機)",
    "subtopic": "升降機視重圖像分析",
    "type": "圖像",
    "skills": ["多項陳述判斷", "圖像面積與斜率判讀"],
    "difficulty": "中",
    "estTimeSec": 40,
    "focus": "重力 W = 50 × 10 = 500 N。0–3 s 讀數 400 N → 淨力 = 500 − 400 = 100 N 向下（(1) 錯）；t = 3 s 時 R 回升至 500 N，淨力歸 0，因原本向下運動故維持「向下勻速度」，並未開始向上（(2) 錯、(3) 對）。",
    "trap": "讀數回到 500 N 只是「停止加速（轉為勻速）」，不會突然掉頭向上移動！",
    "distractors": {
      "A": { "reason": "400 N 是支持力 R，淨力應為 500 − 400 = 100 N。", "misconceptionTag": "混淆淨力與視重（支持力）" },
      "C": { "reason": "淨力算錯，且誤以為 R 回復 500 N 即開始向上移動。", "misconceptionTag": "混淆速度方向與加速度方向" },
      "D": { "reason": "3 s 後 R = W 代表加速度為 0，不會由向下立即轉為向上。", "misconceptionTag": "誤以為 a=0 即反轉或靜止" }
    },
    "relatedQs": ["ch7_q63", "ch7_q81", "ch7_q108"]
  },
  "ch7_q108": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2011 Paper II - 4",
    "title": "由升降機 R–t 圖求 0–3 s 的加速度",
    "topic": "Apparent Weight & Lifts (視重與升降機)",
    "subtopic": "升降機視重與加速度計算",
    "type": "計算",
    "skills": ["公式計算", "圖像面積與斜率判讀"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "0–3 s 時 R = 400 N、mg = 50 × 10 = 500 N。由 mg − R = ma：500 − 400 = 50a → a = 2 m s⁻²。",
    "trap": "不要直接拿讀數 400 N 除以質量 50 kg 得出 8 m s⁻²！",
    "distractors": {
      "B": { "reason": "淨力計算或除法出錯。", "misconceptionTag": "牛頓第二定律淨力列式錯誤" },
      "C": { "reason": "誤將支持力 400 N 當淨力除以 50 kg（400 / 50 = 8 m s⁻²）。", "misconceptionTag": "混淆淨力與視重（支持力）" },
      "D": { "reason": "10 m s⁻² 是自由落體加速度（此時讀數應為 0 N）。", "misconceptionTag": "混淆淨力與視重（支持力）" }
    },
    "relatedQs": ["ch7_q63", "ch7_q107"]
  },
  "ch7_q109": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2011 Paper II - 30",
    "title": "水平拉力拉偏懸塊時重量的三角函數表達",
    "topic": "Force Resolution & Equilibrium (力的分解與平衡)",
    "subtopic": "三力平衡正交分解",
    "type": "計算",
    "skills": ["受力圖分析"],
    "difficulty": "易",
    "estTimeSec": 20,
    "focus": "繩與鉛直方向夾角 θ，故張力 T 的鉛直分量平衡重力：W = T cos θ (D)（水平平衡則為 F = T sin θ）。",
    "trap": "鉛直方向是夾角 θ 的「鄰邊」，應用 cos θ 而非 sin θ。",
    "distractors": {
      "A": { "reason": "F 為水平力，不可能乘以 sin θ 直接得出鉛直重量（正確為 F / tan θ）。", "misconceptionTag": "混淆水平力 F 與張力 T" },
      "B": { "reason": "混淆水平力 F 與繩張力 T，應為 T cos θ。", "misconceptionTag": "混淆水平力 F 與張力 T" },
      "C": { "reason": "T sin θ 是水平分量（等於 F），非鉛直重量。", "misconceptionTag": "力的分解 sin／cos 函數誤用" }
    },
    "relatedQs": ["ch7_q56", "ch7_q92", "ch7_q98"]
  },
  "ch7_q110": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2011 Paper II - 5",
    "title": "水平拉力 25 N 仍靜止時的摩擦力必然結論",
    "topic": "Friction & Inclined Planes (摩擦力與斜面問題)",
    "subtopic": "靜摩擦力範圍與必然性判斷",
    "type": "概念",
    "skills": ["概念辨析"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "F = 25 N 仍靜止僅能推得 f_max ≥ 25 N（未必剛好等於 25 N），故 F > 25 N 未必會動（A 錯）；F = 25 N 時 f = 25 N（B 錯）；F = 20 N 時必仍靜止且 f = 20 N（C 必對）；F = 0 時 f = 0（D 錯）。",
    "trap": "看到「remains at rest」不能假設 25 N 就是「剛好要滑動的臨界力（最大靜摩擦力）」！",
    "distractors": {
      "A": { "reason": "題目沒說 25 N 是臨界力，若 f_max > 25 N，則外力略大於 25 N 時仍可保持靜止。", "misconceptionTag": "把靜止外力誤當成最大靜摩擦力" },
      "B": { "reason": "靜止時淨力為 0，故摩擦力應剛好等於 25 N 而非大於 25 N。", "misconceptionTag": "靜摩擦力方向及大小判斷錯誤" },
      "D": { "reason": "無外力且無滑動趨勢時，靜摩擦力為 0 而非 25 N。", "misconceptionTag": "把靜止外力誤當成最大靜摩擦力" }
    },
    "relatedQs": ["ch7_q24", "ch7_q59", "ch7_q97", "ch7_q103"]
  },
  "ch7_q111": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2011 Paper II - 6",
    "title": "倒掛天花板舉重物的螞蟻受力辨析",
    "topic": "Newton's Third Law (牛頓第三定律)",
    "subtopic": "平衡力 vs 作用力與反作用力",
    "type": "概念",
    "skills": ["多項陳述判斷", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "整體靜止：(1) 天花板拉螞蟻的力必須向上平衡螞蟻與物塊總重量（對）；(2) 螞蟻拉物塊與物塊重量皆作用在「物塊」上，屬平衡力而非作用反作用力（錯）；(3) 螞蟻靜止故淨力為 0（對）。",
    "trap": "同作用在「the block」上的兩力永遠是平衡力，不是作用與反作用力！",
    "distractors": {
      "A": { "reason": "兩力皆作用在物塊上，非作用反作用力，且漏選 (1)(3)。", "misconceptionTag": "混淆平衡力與作用／反作用力" },
      "B": { "reason": "漏選 (1)：天花板必須提供向上的力才能抵消向下的重力。", "misconceptionTag": "受力分析遺漏向上支撐力" },
      "C": { "reason": "誤選 (2) 並漏選 (3)。", "misconceptionTag": "混淆平衡力與作用／反作用力" }
    },
    "relatedQs": ["ch7_q30", "ch7_q44", "ch7_q72", "ch7_q94"]
  },
  "ch7_q112": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2011 Paper II - 29",
    "title": "方格圖判斷哪組三力合力不為零",
    "topic": "Force Resolution & Equilibrium (力的分解與平衡)",
    "subtopic": "三力矢量三角形平衡判別",
    "type": "圖像",
    "skills": ["受力圖分析"],
    "difficulty": "易",
    "estTimeSec": 35,
    "focus": "檢查水平與鉛直分量是否抵消（或能否首尾相連成閉合三角形）。C 圖中 8 N 向左且 10 N 亦指向左下方，兩力水平分量同向左相加（淨力水平向左不為 0），故選 C。",
    "trap": "看清題目問的是合力「**not** zero（不為零）」，並仔細辨認每支箭頭的方向！",
    "distractors": {
      "A": { "reason": "6 N 向上、8 N 向右、10 N 向左下（−8, −6），合力為 0。", "misconceptionTag": "方格圖箭頭方向讀錯" },
      "B": { "reason": "6 N 向下、8 N 向右、10 N 向左上（−8, +6），合力為 0。", "misconceptionTag": "方格圖箭頭方向讀錯" },
      "D": { "reason": "6 N 向上、8 N 向左、10 N 向右下（+8, −6），合力為 0。", "misconceptionTag": "方格圖箭頭方向讀錯" }
    },
    "relatedQs": ["ch7_q48", "ch7_q77", "ch7_q99"]
  }
});