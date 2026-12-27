// --- START OF FILE ch7_analysis_part3.js ---

window.CHAPTER_ANALYSIS = window.CHAPTER_ANALYSIS || {};
window.CHAPTER_ANALYSIS["7"] = window.CHAPTER_ANALYSIS["7"] || { "chapter": "7", "questions": {} };
window.CHAPTER_ANALYSIS["7"].questions = window.CHAPTER_ANALYSIS["7"].questions || {};

Object.assign(window.CHAPTER_ANALYSIS["7"].questions, {
  "ch7_q57": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2000 Paper II - 9",
    "title": "粗糙水平面上物塊的 a–F 關係圖",
    "topic": "Force & Motion Graphs (力與運動圖像分析)",
    "subtopic": "粗糙面 a–F 圖斜率與截距",
    "type": "圖像",
    "skills": ["圖像面積與斜率判讀", "受力圖分析"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "F > f 後開始滑動，由 F − f = ma 得 a = (1/m)F − f/m，故為斜率 1/m 且具正橫軸截距（F = f）的直線 (B)。",
    "trap": "摩擦力存在時，拉力需先超過 f 才會出現加速度，不可過原點 (C)。",
    "distractors": {
      "A": { "reason": "a 與 F 在滑動後為線性關係，並非過原點的曲線。", "misconceptionTag": "圖像面積或斜率判讀錯誤" },
      "C": { "reason": "過原點代表「光滑無摩擦」（f = 0），與題目 rough 不符。", "misconceptionTag": "忽略粗糙面摩擦力" },
      "D": { "reason": "正縱軸截距代表 F = 0 仍有正加速度，不符合水平面受力。", "misconceptionTag": "a–F 圖橫縱截距混淆" }
    },
    "relatedQs": ["ch7_q62", "ch7_q02", "ch7_q80"]
  },
  "ch7_q58": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2000 Paper II - 5",
    "title": "月球重力加速度為地球 1/6 的相關推論",
    "topic": "Apparent Weight & Lifts (視重與升降機)",
    "subtopic": "不同重力加速度下的運動比較",
    "type": "概念",
    "skills": ["多項陳述判斷", "公式計算"],
    "difficulty": "中",
    "estTimeSec": 40,
    "focus": "月球 g 為地球 1/6：(1) 由 s = u²/(2g)，g 變小 → 上拋高度更大（對）；(2) 由 s = ½gt²，g 變小 → 下落時間更長（錯）；(3) 最大肌力不變，能舉起的「最大重量」相同（但質量較大，錯）。",
    "trap": "宇航員在月球能舉起更大「質量」，但能舉起的「最大重量（力）」與地球相同！",
    "distractors": {
      "B": { "reason": "混淆「最大重量（N）」與「最大質量（kg）」，且漏選 (1)。", "misconceptionTag": "混淆質量與重量的比較" },
      "C": { "reason": "g 變小下落加速度較慢，落地時間會更長而非更短。", "misconceptionTag": "自由落體時間與 g 關係判斷錯誤" },
      "D": { "reason": "(2) 與 (3) 皆錯誤，且漏選 (1)。", "misconceptionTag": "混淆質量與重量的比較" }
    },
    "relatedQs": ["ch7_q43", "ch7_q73", "ch7_q100"]
  },
  "ch7_q59": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2001 Paper II - 5",
    "title": "撤去較大外力後粗糙桌面物塊的淨力",
    "topic": "Friction & Inclined Planes (摩擦力與斜面問題)",
    "subtopic": "靜摩擦力自動調節與換向",
    "type": "計算",
    "skills": ["受力圖分析", "概念辨析"],
    "difficulty": "中",
    "estTimeSec": 40,
    "focus": "原本 10 N 向右、2 N 向左仍靜止 → 靜摩擦力向左且 f = 8 N，故 f_max ≥ 8 N。撤去 10 N 後只剩 2 N 向左，靜摩擦力立刻轉向右並減至 2 N 阻止滑動，故淨力為 0 (A)。",
    "trap": "靜摩擦力會隨外力變化而「改變大小甚至反向」，不會死板保持 8 N！",
    "distractors": {
      "B": { "reason": "忽略靜摩擦力能反向抵消 2 N 的拉力，誤以為淨力就是 2 N。", "misconceptionTag": "撤力後忽略靜摩擦力自動調節" },
      "C": { "reason": "誤將 8 N 與 2 N 相減得出 6 N（最大靜摩擦力不會主動推動靜止物塊）。", "misconceptionTag": "靜摩擦力方向及大小判斷錯誤" },
      "D": { "reason": "誤以為撤去 10 N 後靜摩擦力仍維持原本的 8 N。", "misconceptionTag": "撤力後忽略靜摩擦力自動調節" }
    },
    "relatedQs": ["ch7_q24", "ch7_q97", "ch7_q103", "ch7_q110"]
  },
  "ch7_q60": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2001 Paper II - 4",
    "title": "彈走紙卡硬幣落入杯中的實驗原理",
    "topic": "Newton's First Law & Inertia (牛頓第一定律與慣性)",
    "subtopic": "慣性現象辨析",
    "type": "概念",
    "skills": ["概念辨析"],
    "difficulty": "易",
    "estTimeSec": 20,
    "focus": "快速彈走紙卡時，硬幣由於「慣性」有保持原本靜止狀態的傾向 (D)，失去支撐後便鉛直掉入杯中。",
    "trap": "這個經典實驗示範的是牛頓第一定律（慣性），而非重力加速或第二、第三定律。",
    "distractors": {
      "A": { "reason": "實驗重點不在測量重力加速度是否恆定。", "misconceptionTag": "混淆牛頓定律實驗目的" },
      "B": { "reason": "此為牛頓第二定律，並非硬幣留在原位掉入杯中的原因。", "misconceptionTag": "混淆牛頓第一與第二定律應用" },
      "C": { "reason": "此為牛頓第三定律，與慣性示範無關。", "misconceptionTag": "混淆牛頓定律實驗目的" }
    },
    "relatedQs": ["ch7_q13", "ch7_q49", "ch7_q88"]
  },
  "ch7_q61": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2001 Paper II - 9",
    "title": "拉行李箱情境中的作用力與反作用力對",
    "topic": "Newton's Third Law (牛頓第三定律)",
    "subtopic": "平衡力 vs 作用力與反作用力",
    "type": "概念",
    "skills": ["多項陳述判斷", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "(1) 地球吸人與人吸地球為萬有引力作用反作用力對；(2) 與 (3) 的兩力皆同時作用在「行李箱」同一物體上，不是作用反作用力。",
    "trap": "只要兩力的受力者相同（例如都是 the suitcase），就直接排除！",
    "distractors": {
      "B": { "reason": "行李箱的重力與地面支持力皆作用於行李箱，屬平衡力。", "misconceptionTag": "混淆平衡力與作用／反作用力" },
      "C": { "reason": "人拉行李箱與地面摩擦皆作用於行李箱，非作用反作用力。", "misconceptionTag": "混淆平衡力與作用／反作用力" },
      "D": { "reason": "(2) 與 (3) 兩對力皆作用於同一物體（行李箱），均錯誤。", "misconceptionTag": "混淆平衡力與作用／反作用力" }
    },
    "relatedQs": ["ch7_q30", "ch7_q37", "ch7_q44", "ch7_q72"]
  },
  "ch7_q62": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2001 Paper II - 7",
    "title": "增加斜面傾角後 a–F 實驗圖的變化",
    "topic": "Force & Motion Graphs (力與運動圖像分析)",
    "subtopic": "摩擦補償斜面與 a–F 圖平移",
    "type": "圖像",
    "skills": ["圖像面積與斜率判讀", "實驗與圖像判讀"],
    "difficulty": "中",
    "estTimeSec": 40,
    "focus": "斜率＝1/m（小車質量未變 → 斜率不變，兩線平行）。傾角加大後 mg sin θ > f，即使 F = 0 仍有向下加速度，故新線具有「正縱軸截距」(C)。",
    "trap": "傾角加大令下滑分力大於摩擦力，是往「上」平移（正 a 截距），不是往右平移 (B)！",
    "distractors": {
      "A": { "reason": "質量不變，a–F 圖斜率 1/m 必維持不變（不會變陡）。", "misconceptionTag": "a–F 圖斜率物理意義混淆" },
      "B": { "reason": "往右平移（正橫截距）代表摩擦力大於下滑分力（傾角變小），與題意相反。", "misconceptionTag": "a–F 圖橫縱截距混淆" },
      "D": { "reason": "斜率變平代表質量變大，且仍過原點忽略未補償的淨下滑力。", "misconceptionTag": "a–F 圖斜率物理意義混淆" }
    },
    "relatedQs": ["ch7_q32", "ch7_q51", "ch7_q57"]
  },
  "ch7_q63": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2002 Paper II - 7",
    "title": "升降機中 80 kg 的人磅秤讀數 600 N 分析",
    "topic": "Apparent Weight & Lifts (視重與升降機)",
    "subtopic": "升降機視重與加速度計算",
    "type": "計算",
    "skills": ["多項陳述判斷", "公式計算"],
    "difficulty": "易",
    "estTimeSec": 35,
    "focus": "真實重力 mg = 80 × 10 = 800 N（(1) 錯）；磅秤讀數＝支持力 R = 600 N（(2) 錯）；向下加速：800 − 600 = 80a → a = 2.5 m s⁻² 向下（(3) 對）。",
    "trap": "200 N 是「淨力」（mg − R），不是磅秤對人的支持力 R（600 N）。",
    "distractors": {
      "A": { "reason": "200 N 是人所受的淨力，磅秤對人的力等於讀數 600 N。", "misconceptionTag": "混淆淨力與視重（支持力）" },
      "C": { "reason": "真實重力為 800 N，而支持力為 600 N，(1)(2) 皆錯。", "misconceptionTag": "混淆真實重量與視重" },
      "D": { "reason": "600 N 是視重而非地球對人的真實重力 800 N。", "misconceptionTag": "混淆真實重量與視重" }
    },
    "relatedQs": ["ch7_q01", "ch7_q20", "ch7_q47", "ch7_q107", "ch7_q108"]
  },
  "ch7_q64": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2002 Paper II - 6",
    "title": "物塊沿粗糙斜面加速下滑求摩擦力",
    "topic": "Friction & Inclined Planes (摩擦力與斜面問題)",
    "subtopic": "斜面牛頓第二定律",
    "type": "計算",
    "skills": ["公式計算", "受力圖分析"],
    "difficulty": "易",
    "estTimeSec": 35,
    "focus": "沿斜面列式：mg sin 30° − f = ma → 0.5(9.81)(0.5) − f = 0.5(3) → 2.45 − f = 1.5 → f = 0.95 N。",
    "trap": "滑動摩擦力指向斜面上方（與 mg sin θ 相反），需用相減而非相加。",
    "distractors": {
      "B": { "reason": "數值接近淨力 ma = 1.5 N，忘記從 mg sin 30° 中扣除。", "misconceptionTag": "混淆淨力與摩擦力" },
      "C": { "reason": "斜面分力或加速度代入計算錯誤。", "misconceptionTag": "牛頓第二定律淨力列式錯誤" },
      "D": { "reason": "誤把 mg sin 30° 與 ma 相加（2.45 + 1.5 ≈ 3.95 N），摩擦力方向寫反。", "misconceptionTag": "粗糙面滑動摩擦力方向判斷錯誤" }
    },
    "relatedQs": ["ch7_q19", "ch7_q80", "ch7_q95"]
  },
  "ch7_q65": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2002 Paper II - 9",
    "title": "桌面重物受垂直上拉力與水平力求淨力",
    "topic": "Force Resolution & Equilibrium (力的分解與平衡)",
    "subtopic": "法向反作用力自動平衡",
    "type": "計算",
    "skills": ["受力圖分析", "概念辨析"],
    "difficulty": "中",
    "estTimeSec": 35,
    "focus": "上拉力 60 N < 重量 100 N，物塊仍壓在桌面上，桌面提供支持力 R = 100 − 60 = 40 N 向上，鉛直淨力為 0！故總淨力只剩水平力 30 N (A)。",
    "trap": "千萬別忘了桌面會自動提供 40 N 法向反作用力抵消剩餘重量，切勿算出 √(30²+40²) = 50 N！",
    "distractors": {
      "B": { "reason": "40 N 是 100 − 60，會被桌面支持力 R 平衡掉，不是淨力。", "misconceptionTag": "遺漏桌面法向反作用力" },
      "C": { "reason": "遺漏法向反作用力 40 N，誤作 √(30² + 40²) = 50 N。", "misconceptionTag": "遺漏桌面法向反作用力" },
      "D": { "reason": "忽略重力與支持力，誤將 60 N 與 30 N 直接合成 √(30² + 60²) ≈ 67 N。", "misconceptionTag": "受力分析遺漏重力與支持力" }
    },
    "relatedQs": ["ch7_q54", "ch7_q71", "ch7_q85"]
  },
  "ch7_q66": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2002 Paper II - 4",
    "title": "判斷關於牛頓第一定律的三句學生陳述",
    "topic": "Newton's First Law & Inertia (牛頓第一定律與慣性)",
    "subtopic": "牛頓第一定律陳述辨析",
    "type": "概念",
    "skills": ["多項陳述判斷", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "無不平衡力時，靜止保持靜止（(1) 對）、勻速運動保持勻速（(2) 對）；維持勻速度不需要不平衡力（(3) 錯）。",
    "trap": "牛頓第一定律同時涵蓋「靜止」與「勻速直線運動」兩種平衡狀態。",
    "distractors": {
      "A": { "reason": "漏選 (1)：靜止物體亦遵守慣性保持靜止。", "misconceptionTag": "牛頓第一定律定義記憶不全" },
      "B": { "reason": "維持勻速度不需不平衡力，(3) 明顯錯誤。", "misconceptionTag": "亞里士多德迷思（誤以為運動需力維持）" },
      "D": { "reason": "誤選 (3) 並漏選 (2)。", "misconceptionTag": "亞里士多德迷思（誤以為運動需力維持）" }
    },
    "relatedQs": ["ch7_q12", "ch7_q15", "ch7_q42"]
  },
  "ch7_q67": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2002 Paper II - 5",
    "title": "判斷三個瞬間受不平衡力作用的物體",
    "topic": "Newton's First Law & Inertia (牛頓第一定律與慣性)",
    "subtopic": "加速運動與平衡判斷",
    "type": "概念",
    "skills": ["多項陳述判斷", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "(1) 正在被踢的足球正在加速（受不平衡力）；(2) 勻速下降跳傘者 a = 0（淨力為 0）；(3) 擺動中的單擺速度方向與大小不斷變（受不平衡力）。",
    "trap": "單擺擺動是曲線運動，即使在某瞬間速率變化不大，方向仍持續改變，故必有不平衡力！",
    "distractors": {
      "A": { "reason": "勻速下降的跳傘者受力平衡（淨力為 0），且漏選 (3)。", "misconceptionTag": "誤以為運動中物體必受不平衡力" },
      "C": { "reason": "誤選勻速的跳傘者，漏選正在加速的足球。", "misconceptionTag": "誤以為運動中物體必受不平衡力" },
      "D": { "reason": "跳傘者已明言「uniform velocity（勻速度）」，淨力必為 0。", "misconceptionTag": "混淆勻速運動與加速運動" }
    },
    "relatedQs": ["ch7_q12", "ch7_q46", "ch7_q68"]
  },
  "ch7_q68": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2003 Paper II - 5",
    "title": "物塊沿斜面勻速下滑的淨力",
    "topic": "Friction & Inclined Planes (摩擦力與斜面問題)",
    "subtopic": "勻速運動平衡條件",
    "type": "概念",
    "skills": ["概念辨析"],
    "difficulty": "易",
    "estTimeSec": 15,
    "focus": "關鍵字「uniform velocity（勻速度）」→ a = 0 → 淨力必為 zero (D)。",
    "trap": "問的是「net force（淨力）」，不要習慣性地選 mg sin θ（那是下滑分力，已被摩擦力抵消）。",
    "distractors": {
      "A": { "reason": "mg 是重力，不是勻速下滑時的淨力。", "misconceptionTag": "混淆重力與淨力" },
      "B": { "reason": "mg sin θ 已被摩擦力抵消，故淨力為 0。", "misconceptionTag": "混淆斜面分力與淨力" },
      "C": { "reason": "mg cos θ 已被法向反作用力抵消，淨力為 0。", "misconceptionTag": "混淆斜面分力與淨力" }
    },
    "relatedQs": ["ch7_q46", "ch7_q51", "ch7_q67"]
  },
  "ch7_q69": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2003 Paper II - 7",
    "title": "四條等傾角纜索對稱懸吊 600 N 正方體",
    "topic": "Force Resolution & Equilibrium (力的分解與平衡)",
    "subtopic": "空間對稱平衡與三角函數",
    "type": "計算",
    "skills": ["公式計算", "受力圖分析"],
    "difficulty": "易",
    "estTimeSec": 35,
    "focus": "四條纜索與鉛直方向皆夾 20°，鉛直平衡：4T cos 20° = 600 → T = 150 / cos 20° ≈ 159.6 ≈ 160 N。",
    "trap": "注意共有 4 條纜索（係數 4），且 20° 是與「鉛直方向」夾角（用 cos 20°）。",
    "distractors": {
      "A": { "reason": "直接計算 600 / 4 = 150 N，忽略纜索傾斜角度 cos 20°。", "misconceptionTag": "忽略繩子張力需作鉛直分解" },
      "C": { "reason": "三角函數或係數代入出錯。", "misconceptionTag": "力的分解 sin／cos 函數誤用" },
      "D": { "reason": "誤用 sin 20° 代替 cos 20°（150 / sin 20° ≈ 439 N）。", "misconceptionTag": "力的分解 sin／cos 函數誤用" }
    },
    "relatedQs": ["ch7_q50", "ch7_q79", "ch7_q86"]
  },
  "ch7_q70": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2003 Paper II - 6",
    "title": "自由落體跳樓機乘客重力的 W–t 圖",
    "topic": "Force & Motion Graphs (力與運動圖像分析)",
    "subtopic": "真實重力 vs 視重區辨",
    "type": "圖像",
    "skills": ["概念辨析", "圖像面積與斜率判讀"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "題目問的是「gravitational force acting on the passenger（真實重力 W）」，地球引力恆為常數 mg，故為水平直線 (A)。",
    "trap": "看清問的是「gravitational force W」，不要誤當成座位對人的支持力 R（視重）而選 B！",
    "distractors": {
      "B": { "reason": "B 是自由落體時的「視重（支持力 R）」變化，而非恆定的真實重力 W。", "misconceptionTag": "混淆真實重量與視重" },
      "C": { "reason": "重力由地球質量與距離決定，不會在自由落體時歸零再回升。", "misconceptionTag": "誤以為自由落體時重力消失" },
      "D": { "reason": "真實重力不隨時間線性增加。", "misconceptionTag": "誤以為重力隨速度增加" }
    },
    "relatedQs": ["ch7_q31", "ch7_q43", "ch7_q106"]
  },
  "ch7_q71": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2003 Paper II - 8",
    "title": "加速汽車內安全座椅對小孩的合作用力",
    "topic": "Force Resolution & Equilibrium (力的分解與平衡)",
    "subtopic": "垂直與水平反作用力合成",
    "type": "計算",
    "skills": ["受力圖分析", "公式計算"],
    "difficulty": "中",
    "estTimeSec": 45,
    "focus": "座椅同時提供水平推力 R₁ = ma = 10 × 3 = 30 N（產生加速）與鉛直支持力 R₂ = mg = 10 × 10 = 100 N（平衡重力）。合作用力 = √(30² + 100²) = √10900 ≈ 104 N。",
    "trap": "座椅對小孩的總作用力包含「水平＋鉛直」兩分量，須用畢氏定理合成！",
    "distractors": {
      "A": { "reason": "只算了水平加速力 30 N，漏掉平衡重力的 100 N 鉛直支持力。", "misconceptionTag": "遺漏垂直支持力分量" },
      "B": { "reason": "只算了鉛直支持力 100 N，漏掉提供加速度的 30 N 水平推力。", "misconceptionTag": "遺漏水平推進力分量" },
      "D": { "reason": "誤將相互垂直的 30 N 與 100 N 直接代數相加得 130 N。", "misconceptionTag": "垂直向量誤作直接相加" }
    },
    "relatedQs": ["ch7_q65", "ch7_q104"]
  },
  "ch7_q72": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2003 Paper II - 12",
    "title": "小孩坐在椅子上的作用力與反作用力對",
    "topic": "Newton's Third Law (牛頓第三定律)",
    "subtopic": "平衡力 vs 作用力與反作用力",
    "type": "概念",
    "skills": ["多項陳述判斷", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "(1) 兩力皆作用在小孩身上（平衡力）；(2) 小孩壓椅子與椅子撐小孩為標準作用反作用力對；(3) 兩力方向皆向下，不可能互為反作用力。",
    "trap": "作用力與反作用力方向必相反，像 (3) 兩力都向下可以直接秒殺排除。",
    "distractors": {
      "A": { "reason": "重力與支持力同作用於小孩，非作用反作用力。", "misconceptionTag": "混淆平衡力與作用／反作用力" },
      "C": { "reason": "(1) 同物體，(3) 同方向，兩者皆錯。", "misconceptionTag": "作用力與反作用力方向判斷錯誤" },
      "D": { "reason": "(3) 的兩力方向皆向下，不可能互為反作用力。", "misconceptionTag": "作用力與反作用力方向判斷錯誤" }
    },
    "relatedQs": ["ch7_q30", "ch7_q44", "ch7_q61", "ch7_q91"]
  },
  "ch7_q73": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2004 Paper II - 2",
    "title": "物體在地球重 60 N、月球重 10 N 的判斷",
    "topic": "Apparent Weight & Lifts (視重與升降機)",
    "subtopic": "質量與重力加速度比較",
    "type": "概念",
    "skills": ["多項陳述判斷", "公式計算"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "地球質量 m = 60 / 10 = 6 kg（(1) 對）；質量不隨地點改變，在月球仍為 6 kg（(2) 錯）；g_月 / g_地 = 10 / 60 = 1/6（(3) 對）。",
    "trap": "物體搬到月球後，變小的是「重量」與「g」，「質量」永遠不變！",
    "distractors": {
      "A": { "reason": "誤以為質量也會隨月球引力縮小至 1 kg。", "misconceptionTag": "誤以為質量會隨地點或重力改變" },
      "C": { "reason": "漏選 (1) 且誤以為月球質量變成 1 kg。", "misconceptionTag": "誤以為質量會隨地點或重力改變" },
      "D": { "reason": "質量是固有量，在月球仍應為 6 kg 而非 1 kg。", "misconceptionTag": "誤以為質量會隨地點或重力改變" }
    },
    "relatedQs": ["ch7_q43", "ch7_q58", "ch7_q100"]
  },
  "ch7_q74": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2004 Paper II - 5",
    "title": "光滑面雙物塊互換施力端比較 T₁ 與 T₂",
    "topic": "Newton's Second Law & Systems (牛頓第二定律與系統受力)",
    "subtopic": "連接體張力比例關係",
    "type": "計算",
    "skills": ["多項陳述判斷", "比例與比較"],
    "difficulty": "中",
    "estTimeSec": 45,
    "focus": "兩圖總質量與外力 F 相同，故共同加速度 a = F/(m₁ + m₂) 相等。T₁ = m₁a、T₂ = m₂a：因 m₁ > m₂ → T₁ > T₂（(1) 對）；T₁/m₁ = T₂/m₂ = a（(2) 對）；T₁ + T₂ = (m₁ + m₂)a = F（(3) 對）。",
    "trap": "記住結論：誰在後方被繩拖著，繩張力就與誰的質量成正比（T_後 / m_後 = a）。",
    "distractors": {
      "A": { "reason": "漏選 (3)：兩張力分別等於 m₁a 與 m₂a，相加剛好等於 (m₁+m₂)a = F。", "misconceptionTag": "代數化簡或等式推導不熟" },
      "B": { "reason": "漏選 (2)：兩圖加速度相同，故 T₁/m₁ = T₂/m₂ = a。", "misconceptionTag": "連接體張力比例理解不足" },
      "C": { "reason": "漏選 (1)：題目已給定 m₁ > m₂，故 T₁ > T₂。", "misconceptionTag": "連接體張力比例理解不足" }
    },
    "relatedQs": ["ch7_q04", "ch7_q29", "ch7_q96"]
  },
  "ch7_q75": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2004 Paper II - 7",
    "title": "恆力拉動靜止物塊時不可能的過原點直線圖",
    "topic": "Force & Motion Graphs (力與運動圖像分析)",
    "subtopic": "勻加速物理量正比關係",
    "type": "圖像",
    "skills": ["圖像面積與斜率判讀", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "恆力產生恆定加速度 a，故 a–t 圖應為「水平直線」而非過原點斜直線 (D)。其餘 s = ½at²、v = at、v² = 2as 皆為過原點直線。",
    "trap": "審題看清問的是「impossible（不可能）」的組合！",
    "distractors": {
      "A": { "reason": "由 s = ½at²，s–t² 圖為過原點斜直線（可能）。", "misconceptionTag": "審題漏看 impossible" },
      "B": { "reason": "由 v = at，v–t 圖為過原點斜直線（可能）。", "misconceptionTag": "審題漏看 impossible" },
      "C": { "reason": "由 v² = 2as，v²–s 圖為過原點斜直線（可能）。", "misconceptionTag": "審題漏看 impossible" }
    },
    "relatedQs": ["ch7_q23", "ch7_q34"]
  },
  "ch7_q76": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2004 Paper II - 8",
    "title": "鉛直牆面吸盤掛鉤平衡重力的力",
    "topic": "Friction & Inclined Planes (摩擦力與斜面問題)",
    "subtopic": "靜平衡與摩擦力方向",
    "type": "概念",
    "skills": ["受力圖分析"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "吸盤重力鉛直向下，沿鉛直牆面能提供向上平衡力的只有吸盤與牆面之間的「摩擦力」(A)。",
    "trap": "空氣壓力與牆面法向反作用力皆是「水平方向」，無法平衡鉛直向下的重力。",
    "distractors": {
      "B": { "reason": "大氣壓力主要是水平壓向牆面，使摩擦力得以產生，並非直接平衡重力。", "misconceptionTag": "混淆壓緊牆面的水平力與平衡重力的鉛直力" },
      "C": { "reason": "鉛直牆面的法向反作用力方向水平向右／左，無法抵消鉛直重力。", "misconceptionTag": "法向反作用力方向判斷錯誤" },
      "D": { "reason": "該力作用於地球（非吸盤），屬重力的反作用力而非平衡力。", "misconceptionTag": "混淆平衡力與作用／反作用力" }
    },
    "relatedQs": ["ch7_q08", "ch7_q39"]
  },
  "ch7_q77": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2004 Paper II - 4",
    "title": "判斷可使物體保持靜止的三力大小組合",
    "topic": "Force Resolution & Equilibrium (力的分解與平衡)",
    "subtopic": "三力平衡與三角不等式",
    "type": "計算",
    "skills": ["多項陳述判斷", "比例與比較"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "三力能平衡的充要條件：「較小兩力之和 ≥ 最大力」。(1) 3 + 4 = 7 ≥ 5（可）；(2) 3 + 4 = 7 ≥ 7（共線反向，可）；(3) 3 + 5 = 8 < 9（不可）。",
    "trap": "注意包含「等號」（3、4、7 共線反向也能平衡）！",
    "distractors": {
      "A": { "reason": "漏選 (1)：3、4、5 可組成直角閉合三角形。", "misconceptionTag": "三力平衡三角不等式判斷錯誤" },
      "B": { "reason": "3 + 5 = 8 < 9，兩力同向仍不足以抵消 9 N。", "misconceptionTag": "三力平衡三角不等式判斷錯誤" },
      "D": { "reason": "誤選不可能平衡的 (3)，並漏選共線可平衡的 (2)。", "misconceptionTag": "忽略共線平衡（等號成立）情況" }
    },
    "relatedQs": ["ch7_q48", "ch7_q99", "ch7_q112"]
  },
  "ch7_q78": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2005 Paper II - 3",
    "title": "粗糙斜面上靜止物塊的完整受力圖",
    "topic": "Friction & Inclined Planes (摩擦力與斜面問題)",
    "subtopic": "自由體受力圖（FBD）",
    "type": "圖像",
    "skills": ["受力圖分析"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "粗糙斜面上靜止物塊必受三力：重力 W（鉛直向下）、法向反作用力 R（垂直斜面向上）與阻止下滑的靜摩擦力 F（沿斜面向上），選 C。",
    "trap": "物塊有向下滑動的趨勢，故摩擦力必指向斜面「上方」。",
    "distractors": {
      "A": { "reason": "漏畫了斜面提供的法向反作用力 R。", "misconceptionTag": "自由體圖遺漏法向反作用力" },
      "B": { "reason": "粗糙斜面上物塊靜止必有摩擦力 F 阻止下滑。", "misconceptionTag": "靜平衡誤以為無摩擦力" },
      "D": { "reason": "摩擦力方向畫反（沿斜面向下只會加速下滑，無法靜止）。", "misconceptionTag": "靜摩擦力方向及大小判斷錯誤" }
    },
    "relatedQs": ["ch7_q08", "ch7_q45", "ch7_q54"]
  },
  "ch7_q79": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2005 Paper II - 32",
    "title": "對稱懸掛魚鉤的總重量計算",
    "topic": "Force Resolution & Equilibrium (力的分解與平衡)",
    "subtopic": "三力平衡與角度分解",
    "type": "計算",
    "skills": ["公式計算", "受力圖分析"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "兩側細繩與「鉛直支架」夾角均為 70°，故每側鉛直向上分力為 T cos 70°。平衡得總重量 W = 2T cos 70° = 20 cos 70° N。",
    "trap": "先看圖中 70° 夾在「鉛直方向」，再決定用 cos 70° 且記得乘以兩側繩的係數 2。",
    "distractors": {
      "A": { "reason": "漏乘係數 2 且誤用 sin 70°（那是單側水平分力）。", "misconceptionTag": "力的分解 sin／cos 函數誤用" },
      "B": { "reason": "漏乘係數 2（只計算了單側繩的鉛直分力）。", "misconceptionTag": "漏算對稱雙繩係數 2" },
      "C": { "reason": "角度夾在鉛直方向，鉛直分量應用 cos 70° 而非 sin 70°。", "misconceptionTag": "力的分解 sin／cos 函數誤用" }
    },
    "relatedQs": ["ch7_q50", "ch7_q69", "ch7_q84", "ch7_q86"]
  },
  "ch7_q80": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2005 Paper II - 4",
    "title": "由水平拉力與加速度求摩擦力",
    "topic": "Newton's Second Law & Systems (牛頓第二定律與系統受力)",
    "subtopic": "淨力 F = ma 與摩擦力",
    "type": "計算",
    "skills": ["公式計算"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "由 F − f = ma：5 − f = 1 × 2 → f = 3 N。",
    "trap": "ma = 2 N 是「淨力」，必須用外力 5 N 減去淨力 2 N 才得到摩擦力 f = 3 N。",
    "distractors": {
      "A": { "reason": "題目註明粗糙平面且 a < F/m，摩擦力必不為 0。", "misconceptionTag": "忽略粗糙面摩擦力" },
      "B": { "reason": "2 N 是物塊所受淨力 ma，並非摩擦力。", "misconceptionTag": "混淆淨力與摩擦力" },
      "D": { "reason": "誤把拉力 5 N 與淨力 2 N 相加（5 + 2 = 7 N）。", "misconceptionTag": "粗糙面滑動摩擦力方向判斷錯誤" }
    },
    "relatedQs": ["ch7_q02", "ch7_q64", "ch7_q97"]
  },
  "ch7_q81": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2005 Paper II - 30",
    "title": "比較升降機三種運動狀態下的磅秤讀數",
    "topic": "Apparent Weight & Lifts (視重與升降機)",
    "subtopic": "升降機視重比較",
    "type": "概念",
    "skills": ["比例與比較", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "向上勻速與向下勻速加速度皆為 0 → R₁ = R₂ = mg；向上加速時淨力向上 → R₃ > mg。故 R₃ > R₁ = R₂。",
    "trap": "無論向上或向下，只要是「勻速」，視重都嚴格等於真實重力 mg！",
    "distractors": {
      "A": { "reason": "向上加速時視重 R₃ 大於 mg，並非小於。", "misconceptionTag": "升降機視重與加速度方向混淆" },
      "C": { "reason": "誤以為向上勻速 R₁ > 向下勻速 R₂，且誤判 R₃ 最小。", "misconceptionTag": "混淆速度方向與加速度方向" },
      "D": { "reason": "誤以為向上勻速的讀數大於向下勻速（兩者皆為 a = 0）。", "misconceptionTag": "混淆速度方向與加速度方向" }
    },
    "relatedQs": ["ch7_q01", "ch7_q20", "ch7_q47", "ch7_q107"]
  },
  "ch7_q82": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2005 Paper II - 28",
    "title": "滑輪系統兩不等質量物塊不相等的物理量",
    "topic": "Newton's Second Law & Systems (牛頓第二定律與系統受力)",
    "subtopic": "滑輪連接體運動與受力比較",
    "type": "概念",
    "skills": ["概念辨析", "比例與比較"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "同一條輕繩連著，兩物塊速率、加速度大小與繩張力大小皆相等；因 m_X > m_Y 且 F_net = ma，故兩者「淨力大小」不相等 (C)。",
    "trap": "審題看清問的是「**not** equal（不相等）」。",
    "distractors": {
      "A": { "reason": "由不可伸長輕繩連接，兩物塊速率必處處相等。", "misconceptionTag": "審題漏看 not equal" },
      "B": { "reason": "同繩連接，兩物塊加速度大小必相等。", "misconceptionTag": "審題漏看 not equal" },
      "D": { "reason": "輕繩經光滑滑輪，各處張力大小相等。", "misconceptionTag": "誤以為連接體兩端張力不同" }
    },
    "relatedQs": ["ch7_q04", "ch7_q09", "ch7_q28", "ch7_q83"]
  },
  "ch7_q83": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2005 Paper II - 29",
    "title": "滑輪系統中作用力與反作用力對的辨認",
    "topic": "Newton's Third Law (牛頓第三定律)",
    "subtopic": "作用力與反作用力判別",
    "type": "概念",
    "skills": ["概念辨析"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "套用「A 對 B」與「B 對 A」標準格式：「繩作用於 Y 的力」與「Y 作用於繩的力」(B) 為同一接觸力對。",
    "trap": "A 選項「繩對 X」水平而「繩對 Y」鉛直，方向不相反且中間經過滑輪，非作用反作用力對！",
    "distractors": {
      "A": { "reason": "兩力方向互相垂直（水平與鉛直），且均是繩施出的力。", "misconceptionTag": "誤以為同繩張力即為作用反作用力對" },
      "C": { "reason": "一為萬有引力、一為接觸力，性質不同。", "misconceptionTag": "混淆平衡力與作用／反作用力" },
      "D": { "reason": "兩力皆作用於 Y 身上（且因 Y 加速兩力大小亦不相等）。", "misconceptionTag": "混淆平衡力與作用／反作用力" }
    },
    "relatedQs": ["ch7_q30", "ch7_q41", "ch7_q44", "ch7_q82"]
  },
  "ch7_q84": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2006 Paper II - 30",
    "title": "弓弦張力對箭的淨水平推力計算",
    "topic": "Force Resolution & Equilibrium (力的分解與平衡)",
    "subtopic": "對稱二力合成",
    "type": "計算",
    "skills": ["公式計算", "受力圖分析"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "上下兩段弓弦各與箭的水平方向夾 40°，兩者鉛直分力抵消，水平淨推力 = 2 × 50 cos 40° = 76.6 N。",
    "trap": "不要漏掉「上下兩段弓弦」的係數 2，也不要誤把水平分力算成 sin 40°。",
    "distractors": {
      "A": { "reason": "誤算單段弦的鉛直分力 50 sin 40° = 32.1 N。", "misconceptionTag": "力的分解 sin／cos 函數誤用" },
      "B": { "reason": "漏乘係數 2，只算了單段弓弦的水平分力 50 cos 40° = 38.3 N。", "misconceptionTag": "漏算對稱雙繩係數 2" },
      "C": { "reason": "三角函數誤用 sin 40°（2 × 50 sin 40° = 64.3 N）。", "misconceptionTag": "力的分解 sin／cos 函數誤用" }
    },
    "relatedQs": ["ch7_q11", "ch7_q50", "ch7_q79"]
  }
});