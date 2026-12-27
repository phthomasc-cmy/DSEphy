// --- START OF FILE ch7_analysis_part1.js ---

window.CHAPTER_ANALYSIS = window.CHAPTER_ANALYSIS || {};

window.CHAPTER_ANALYSIS["7"] = {
  "schemaVersion": "1.0",
  "chapter": "7",
  "chapterTitle": "Chapter 7 Force and Motion",
  "overview": "這份練習（共 112 題，已對齊 dbAnswers：ch7_q01–ch7_q99 及 ch7_q100–ch7_q112，拆分為 4 個檔案，此為 Part 1：ch7_q01–ch7_q28）涵蓋牛頓運動三定律、慣性、淨力與系統受力、摩擦力與斜面問題、升降機視重、力的分解與平衡，以及相關運動圖像（s–t、v–t、a–t、F–t、a–F）。",
  "defaultTargetTimeSec": 55,
  "masteryThresholds": {
    "strong": 80,
    "mid": 50
  },
  "summaryPoints": [
    {
      "label": "牛頓第一定律與慣性",
      "text": "物體不受不平衡力（合力＝0）時加速度必為 0：靜止保持靜止，運動維持勻速度。慣性只取決於質量，不需要淨力來維持勻速運動。",
      "relatedQs": ["ch7_q12", "ch7_q13", "ch7_q15", "ch7_q28", "ch7_q42", "ch7_q49", "ch7_q60", "ch7_q66", "ch7_q67", "ch7_q88"]
    },
    {
      "label": "整體法＋隔離法解系統受力",
      "text": "遇多物體連接（繩子或接觸面推力），先以整體求共同加速度 a = F_net / m_total，再隔離單一物體求繩張力 T 或接觸力 R。",
      "relatedQs": ["ch7_q02", "ch7_q04", "ch7_q07", "ch7_q09", "ch7_q16", "ch7_q22", "ch7_q26", "ch7_q29", "ch7_q36", "ch7_q74", "ch7_q89", "ch7_q96"]
    },
    {
      "label": "牛頓第三定律（作用力與反作用力）防呆",
      "text": "作用力與反作用力必大小相等、方向相反、同性質且作用在「兩個不同物體」上。同物體的重力與支持力屬平衡力，非作用與反作用力。",
      "relatedQs": ["ch7_q25", "ch7_q30", "ch7_q37", "ch7_q41", "ch7_q44", "ch7_q61", "ch7_q72", "ch7_q83", "ch7_q91", "ch7_q94", "ch7_q111"]
    },
    {
      "label": "升降機視重與自由落體",
      "text": "磅秤讀數＝法向反作用力 R。R > mg 加速度向上（上加速／下減速）；R < mg 加速度向下（下加速／上減速）；勻速 R = mg；自由落體 R = 0 但重力 mg 不變。",
      "relatedQs": ["ch7_q01", "ch7_q20", "ch7_q25", "ch7_q31", "ch7_q47", "ch7_q63", "ch7_q70", "ch7_q81", "ch7_q106", "ch7_q107", "ch7_q108"]
    },
    {
      "label": "斜面分力與靜／動摩擦",
      "text": "重量沿斜面分力＝mg sin θ，垂直分力＝mg cos θ。靜止時靜摩擦力 f 會調節至抵消外力傾向（f ≤ f_max），不可直接套用 f = f_max。",
      "relatedQs": ["ch7_q03", "ch7_q05", "ch7_q08", "ch7_q17", "ch7_q19", "ch7_q24", "ch7_q39", "ch7_q51", "ch7_q59", "ch7_q64", "ch7_q95", "ch7_q97", "ch7_q103", "ch7_q110"]
    },
    {
      "label": "力的正交分解與平衡條件",
      "text": "平衡時 ΣF_x = 0、ΣF_y = 0，亦可用封閉矢量三角形判斷三力平衡。注意角度對水平還是垂直，決定 sin 或 cos。",
      "relatedQs": ["ch7_q11", "ch7_q18", "ch7_q35", "ch7_q48", "ch7_q50", "ch7_q56", "ch7_q69", "ch7_q77", "ch7_q79", "ch7_q84", "ch7_q86", "ch7_q92", "ch7_q98", "ch7_q104", "ch7_q109", "ch7_q112"]
    },
    {
      "label": "力與運動圖像轉換關鍵",
      "text": "F–t 圖與 a–t 圖形狀成正比（F = ma），反映 v–t 圖斜率變化。光滑斜面全程 a = −g sin θ；粗糙面 a–F 圖斜率＝1/m，橫軸截距＝f。",
      "relatedQs": ["ch7_q06", "ch7_q10", "ch7_q14", "ch7_q17", "ch7_q21", "ch7_q23", "ch7_q27", "ch7_q55", "ch7_q57", "ch7_q62", "ch7_q75", "ch7_q101"]
    }
  ],
  "questions": {
    "ch7_q01": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1980 Paper II - 10",
      "title": "升降機彈簧秤讀數小於體重判斷運動狀態",
      "topic": "Apparent Weight & Lifts (視重與升降機)",
      "subtopic": "升降機視重與加速度方向",
      "type": "概念",
      "skills": ["概念辨析", "公式計算"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "真實重量 mg = 20 × 9.81 = 196 N；視重 R = 150 N < 196 N，淨力與加速度向下，故可能向下勻加速（或向上減速）。",
      "trap": "讀數變小代表「加速度向下」，不等於向下勻速（勻速時讀數等於 196 N）。",
      "distractors": {
        "A": { "reason": "向上勻速加速度為 0，讀數應等於 196 N。", "misconceptionTag": "混淆速度方向與加速度方向" },
        "B": { "reason": "向上加速淨力向上，讀數應大於 196 N。", "misconceptionTag": "升降機視重與加速度方向混淆" },
        "C": { "reason": "向下勻速加速度為 0，讀數同樣應為 196 N。", "misconceptionTag": "混淆速度方向與加速度方向" }
      },
      "relatedQs": ["ch7_q20", "ch7_q47", "ch7_q63", "ch7_q81"]
    },
    "ch7_q02": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1980 Paper II - 7",
      "title": "粗糙平面拉力加倍後的加速度比較",
      "topic": "Newton's Second Law & Systems (牛頓第二定律與系統受力)",
      "subtopic": "淨力 F = ma 與摩擦力",
      "type": "計算",
      "skills": ["比例與比較", "公式計算"],
      "difficulty": "中",
      "estTimeSec": 45,
      "focus": "原情況 F − f = Ma → 2F − 2f = 2Ma；改為 2F 且 f 不變時：2F − f = Ma' = 2Ma + f → a' = 2a + f/M > 2a。",
      "trap": "外力加倍時摩擦力 f 沒有加倍，所以加速度會大於 2a！",
      "distractors": {
        "B": { "reason": "誤以為加速度與外力 F 成正比（忽略摩擦力 f 不變）。", "misconceptionTag": "誤把外力直接當成淨力" },
        "C": { "reason": "錯以為摩擦力會使新加速度小於 2a。", "misconceptionTag": "牛頓第二定律淨力列式錯誤" },
        "D": { "reason": "方向顛倒，拉力加倍且 f 不變時加速度必大增。", "misconceptionTag": "牛頓第二定律淨力列式錯誤" }
      },
      "relatedQs": ["ch7_q80", "ch7_q97", "ch7_q101"]
    },
    "ch7_q03": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1980 Paper II - 8",
      "title": "雙斜面固定滑輪系統中彈簧秤讀數",
      "topic": "Friction & Inclined Planes (摩擦力與斜面問題)",
      "subtopic": "斜面分力與靜平衡",
      "type": "計算",
      "skills": ["公式計算", "受力圖分析"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "X 被未知外力按住，改分析靜止的 Y：T = m_Y g sin 30° = 2 × 9.81 × 0.5 = 9.81 ≈ 9.8 N。",
      "trap": "彈簧秤讀數等於繩張力 T（非左右分力相加），且不可分析受力未知的 X。",
      "distractors": {
        "A": { "reason": "誤用 X 的質量 1 kg（1 × 9.81 × sin 30° = 4.9 N）。", "misconceptionTag": "隔離物件選擇錯誤" },
        "C": { "reason": "誤將 X 與 Y 的斜面分力相加（4.9 + 9.8 = 14.7 N）。", "misconceptionTag": "彈簧秤讀數誤作兩側拉力相加" },
        "D": { "reason": "忘記乘 sin 30°，直接取 Y 的總重量 19.6 N。", "misconceptionTag": "斜面分力漏乘 sin θ" }
      },
      "relatedQs": ["ch7_q08", "ch7_q18", "ch7_q102"]
    },
    "ch7_q04": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1980 Paper II - 3",
      "title": "伸長彈簧釋放瞬間兩物塊加速度比",
      "topic": "Newton's Second Law & Systems (牛頓第二定律與系統受力)",
      "subtopic": "作用力與反作用力結合 F = ma",
      "type": "計算",
      "skills": ["比例與比較", "公式計算"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "輕彈簧對 A 與 B 施等大彈力 F（作用與反作用），由 F = m₁a_A = m₂a_B 得 a_A : a_B = m₂ : m₁。",
      "trap": "質量越大加速度越小（反比），勿寫成 m₁ : m₂。",
      "distractors": {
        "A": { "reason": "把反比誤寫成正比（m₁ : m₂）。", "misconceptionTag": "F = ma 質量與加速度正反比混淆" },
        "C": { "reason": "誤以為與質量平方成正比。", "misconceptionTag": "F = ma 質量與加速度正反比混淆" },
        "D": { "reason": "誤以為與質量平方成反比。", "misconceptionTag": "F = ma 質量與加速度正反比混淆" }
      },
      "relatedQs": ["ch7_q74", "ch7_q82"]
    },
    "ch7_q05": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1980 Paper II - 4",
      "title": "斜面傾角漸增時靜摩擦力變化比例",
      "topic": "Friction & Inclined Planes (摩擦力與斜面問題)",
      "subtopic": "斜面分力與靜平衡",
      "type": "概念",
      "skills": ["比例與比較", "受力圖分析"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "滑動前靜止平衡，f = mg sin θ → f ∝ sin θ。",
      "trap": "問的是滑動前實際靜摩擦力 f（∝ sin θ），不是法向反作用力（∝ cos θ）。",
      "distractors": {
        "A": { "reason": "靜摩擦力會隨傾角增加，並非恆定。", "misconceptionTag": "靜摩擦力誤作恆定不變" },
        "B": { "reason": "重力沿斜面分量含 sin θ，非與 θ 線性正比。", "misconceptionTag": "斜面分力三角函數錯誤" },
        "D": { "reason": "mg cos θ 是垂直斜面的分力，非摩擦力。", "misconceptionTag": "混淆斜面 sin θ 與 cos θ 分力" }
      },
      "relatedQs": ["ch7_q08", "ch7_q24", "ch7_q110"]
    },
    "ch7_q06": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1981 Paper II - 9",
      "title": "光滑斜面上拋物體的位移–時間圖",
      "topic": "Force & Motion Graphs (力與運動圖像分析)",
      "subtopic": "s–t 圖斜率與勻加速運動",
      "type": "圖像",
      "skills": ["圖像面積與斜率判讀", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "加速度恆向下（−g sin θ）：上行斜率減至 0，隨後倒滑斜率變負且漸陡，回到 s = 0，為向下開口拋物線 (B)。",
      "trap": "s 為位移（向量），過最高點後會沿斜面滑回 s = 0。",
      "distractors": {
        "A": { "reason": "斜率持續增加代表正向加速，與上拋減速不符。", "misconceptionTag": "s–t 圖與 v–t 圖斜率意義混淆" },
        "C": { "reason": "代表等速折返，未反映減速再加速過程。", "misconceptionTag": "圖像面積或斜率判讀錯誤" },
        "D": { "reason": "忽略最高點後會沿斜面滑回原點。", "misconceptionTag": "誤以為上拋最高點後靜止停留" }
      },
      "relatedQs": ["ch7_q17", "ch7_q55"]
    },
    "ch7_q07": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1981 Paper II - 6",
      "title": "五個等質量物塊串聯拉動時最先斷的繩",
      "topic": "Newton's Second Law & Systems (牛頓第二定律與系統受力)",
      "subtopic": "連接體張力比較",
      "type": "概念",
      "skills": ["受力圖分析", "比例與比較"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "各物塊加速度相同：T₁ = 4ma、T₂ = 3ma、T₃ = 2ma、T₄ = ma，S₁ 張力最大最先斷。",
      "trap": "越靠近施力端 F 的繩要帶動越多質量，張力越大。",
      "distractors": {
        "B": { "reason": "S₂ 只拉動 C、D、E（3m），張力 3ma 小於 S₁。", "misconceptionTag": "連接體各段張力誤作相等" },
        "C": { "reason": "S₃ 只拉動 D、E（2m），張力 2ma 小於 S₁。", "misconceptionTag": "連接體各段張力誤作相等" },
        "D": { "reason": "S₄ 只拉動最末端的 E（1m），張力最小。", "misconceptionTag": "連接體各段張力分布判斷顛倒" }
      },
      "relatedQs": ["ch7_q16", "ch7_q22", "ch7_q29"]
    },
    "ch7_q08": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1981 Paper II - 3",
      "title": "靜止在斜面上的物體所受摩擦力",
      "topic": "Friction & Inclined Planes (摩擦力與斜面問題)",
      "subtopic": "斜面分力與靜平衡",
      "type": "計算",
      "skills": ["受力圖分析"],
      "difficulty": "易",
      "estTimeSec": 20,
      "focus": "沿斜面靜平衡，靜摩擦力抵消重量沿斜面分量：f = Mg sin θ。",
      "trap": "平行斜面分力是 Mg sin θ，垂直分力才是 Mg cos θ。",
      "distractors": {
        "A": { "reason": "無摩擦力物體將下滑，無法靜止。", "misconceptionTag": "靜平衡誤以為無摩擦力" },
        "B": { "reason": "Mg 是鉛直總重力，非沿斜面分量。", "misconceptionTag": "忽略重力需沿斜面分解" },
        "D": { "reason": "Mg cos θ 是垂直斜面的分力，非摩擦力。", "misconceptionTag": "混淆斜面 sin θ 與 cos θ 分力" }
      },
      "relatedQs": ["ch7_q03", "ch7_q05", "ch7_q39", "ch7_q78"]
    },
    "ch7_q09": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1981 Paper II - 4",
      "title": "桌面小車兩側掛重物的系統加速度",
      "topic": "Newton's Second Law & Systems (牛頓第二定律與系統受力)",
      "subtopic": "滑輪連接體整體法",
      "type": "計算",
      "skills": ["公式計算", "受力圖分析"],
      "difficulty": "易",
      "estTimeSec": 40,
      "focus": "整體法：淨力 = (0.75 − 0.25) × 9.81 = 4.905 N；總質量 = 0.75 + 1 + 0.25 = 2 kg；a = 4.905 / 2 ≈ 2.5 m s⁻²。",
      "trap": "總質量必須包含桌面上的 1 kg 小車（共 2 kg）！",
      "distractors": {
        "A": { "reason": "兩側懸掛質量不同，系統存在淨外力。", "misconceptionTag": "牛頓第二定律淨力列式錯誤" },
        "B": { "reason": "質量或淨力數值代入出錯。", "misconceptionTag": "系統總質量漏算或算錯" },
        "D": { "reason": "分母漏算 1 kg 小車（誤用 4.905 / 1 ≈ 5.0 m s⁻²）。", "misconceptionTag": "系統總質量漏算或算錯" }
      },
      "relatedQs": ["ch7_q16", "ch7_q28", "ch7_q82"]
    },
    "ch7_q10": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1982 Paper II - 5",
      "title": "受恆定向左力作用的向右運動物體 v–t 圖",
      "topic": "Force & Motion Graphs (力與運動圖像分析)",
      "subtopic": "v–t 圖斜率與正負方向",
      "type": "圖像",
      "skills": ["圖像面積與斜率判讀", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "設向右為正：初速 v > 0，恆定向左的力產生恆定負斜率，減速過 0 後轉為負值向左加速 (A)。",
      "trap": "v–t 圖必須穿過 t 軸進入負半軸，不可像速率圖反彈回正值 (C)。",
      "distractors": {
        "B": { "reason": "速度不能瞬間垂直跳變為負值。", "misconceptionTag": "圖像面積或斜率判讀錯誤" },
        "C": { "reason": "C 是速率–時間圖（恆為非負），非速度–時間圖。", "misconceptionTag": "混淆速率–時間圖與速度–時間圖" },
        "D": { "reason": "物體初速不為 0 且受力恆定，斜率不應突變。", "misconceptionTag": "圖像面積或斜率判讀錯誤" }
      },
      "relatedQs": ["ch7_q17", "ch7_q21", "ch7_q27"]
    },
    "ch7_q11": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1982 Paper II - 7",
      "title": "水平與斜向二力作用於小車求加速度",
      "topic": "Force Resolution & Equilibrium (力的分解與平衡)",
      "subtopic": "力的正交分解與合力",
      "type": "計算",
      "skills": ["公式計算", "受力圖分析"],
      "difficulty": "易",
      "estTimeSec": 40,
      "focus": "P 水平分量 = 2 cos 30° = 1.732 N；合力 = 1.732 − 1 = 0.732 N 向右；a = 0.732 / 1 ≈ 0.73 m s⁻² 向右。",
      "trap": "夾角 30° 對水平方向，水平分量用 cos 30°。",
      "distractors": {
        "A": { "reason": "三角函數誤用 tan 30° 且方向判斷相反。", "misconceptionTag": "力的分解 sin／cos 函數誤用" },
        "B": { "reason": "誤把非垂直兩力作 √(2² + 1²) = 2.24 N 合成。", "misconceptionTag": "非垂直兩力誤用畢氏定理合成" },
        "D": { "reason": "誤用 tan 30°（2 tan 30° − 1 ≈ 0.15）。", "misconceptionTag": "力的分解 sin／cos 函數誤用" }
      },
      "relatedQs": ["ch7_q35", "ch7_q84", "ch7_q98"]
    },
    "ch7_q12": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1983 Paper II - 8",
      "title": "淨力為零時的可能運動狀態",
      "topic": "Newton's First Law & Inertia (牛頓第一定律與慣性)",
      "subtopic": "平衡狀態與牛頓第一定律",
      "type": "概念",
      "skills": ["概念辨析"],
      "difficulty": "易",
      "estTimeSec": 20,
      "focus": "淨力為 0 → a = 0，粒子可能靜止或保持「勻速度」直線運動 (D)。",
      "trap": "等速率圓周運動 (C) 方向不斷變，必有向心淨力。",
      "distractors": {
        "A": { "reason": "來回擺動時速度不斷變，必有淨力。", "misconceptionTag": "混淆等速與變速運動條件" },
        "B": { "reason": "減速必有與速度相反的淨力。", "misconceptionTag": "誤以為減速不需淨力" },
        "C": { "reason": "等速率圓周運動方向改變，仍受向心淨力。", "misconceptionTag": "混淆等速率與勻速度" }
      },
      "relatedQs": ["ch7_q15", "ch7_q42", "ch7_q66", "ch7_q67"]
    },
    "ch7_q13": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1983 Paper II - 1",
      "title": "上升升降機中釋放小球的初速度",
      "topic": "Newton's First Law & Inertia (牛頓第一定律與慣性)",
      "subtopic": "慣性與相對參考系",
      "type": "概念",
      "skills": ["概念辨析"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "因慣性，釋放瞬間小球保留升降機速度：10 m s⁻¹ 向上。",
      "trap": "相對地面觀察時，小球先向上運動，不會在釋放瞬間立即向下。",
      "distractors": {
        "B": { "reason": "把重力加速度向下誤作初速度向下。", "misconceptionTag": "忽略釋放瞬間的慣性初速度" },
        "C": { "reason": "速度不會無故加倍至 20 m s⁻¹。", "misconceptionTag": "慣性概念混淆" },
        "D": { "reason": "方向判斷相反且數值誤加倍。", "misconceptionTag": "忽略釋放瞬間的慣性初速度" }
      },
      "relatedQs": ["ch7_q28", "ch7_q49", "ch7_q60"]
    },
    "ch7_q14": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1983 Paper II - 9",
      "title": "金屬球在油中下落的 v–t 圖陳述判斷",
      "topic": "Force & Motion Graphs (力與運動圖像分析)",
      "subtopic": "終端速度與阻力運動",
      "type": "圖像",
      "skills": ["多項陳述判斷", "圖像面積與斜率判讀"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "v 由 0 增至 10 m s⁻¹（(1) 錯）；斜率（加速度）遞減至 0（(2) 對）；4 s 後維持 10 m s⁻¹ 等速下落（(3) 錯）。",
      "trap": "曲線變平代表 a = 0（終端速度 10 m s⁻¹），不是停止下落！",
      "distractors": {
        "A": { "reason": "速度一直在增加至 10 m s⁻¹，並非減少。", "misconceptionTag": "把加速度遞減誤讀為速度遞減" },
        "C": { "reason": "既誤把斜率遞減當減速，又誤把水平線當靜止。", "misconceptionTag": "誤以為 a=0 即速度為零" },
        "D": { "reason": "4 s 後維持 10 m s⁻¹ 勻速下落，未停止。", "misconceptionTag": "誤以為達到終端速度即停止下落" }
      },
      "relatedQs": ["ch7_q21", "ch7_q105"]
    },
    "ch7_q15": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1984 Paper II - 1",
      "title": "太空中火箭關閉引擎後的運動",
      "topic": "Newton's First Law & Inertia (牛頓第一定律與慣性)",
      "subtopic": "慣性與牛頓第一定律",
      "type": "概念",
      "skills": ["概念辨析"],
      "difficulty": "易",
      "estTimeSec": 20,
      "focus": "太空無阻力，關閉引擎後淨力為 0，依牛頓第一定律維持勻速度。",
      "trap": "勿以日常生活經驗誤以為沒有推力就會減速停下。",
      "distractors": {
        "A": { "reason": "無阻力下火箭不會立即停下。", "misconceptionTag": "亞里士多德迷思（誤以為運動需力維持）" },
        "C": { "reason": "無反向阻力，不會減速。", "misconceptionTag": "亞里士多德迷思（誤以為運動需力維持）" },
        "D": { "reason": "淨力為 0 就無加速度。", "misconceptionTag": "誤以為勻速運動仍需推動力" }
      },
      "relatedQs": ["ch7_q12", "ch7_q42", "ch7_q66"]
    },
    "ch7_q16": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1985 Paper II - 7",
      "title": "光滑桌面兩物塊串聯拉動求 T₁ 與 T₂",
      "topic": "Newton's Second Law & Systems (牛頓第二定律與系統受力)",
      "subtopic": "連接體整體法與隔離法",
      "type": "計算",
      "skills": ["公式計算", "受力圖分析"],
      "difficulty": "易",
      "estTimeSec": 40,
      "focus": "T₁ = 10 N；整體 10 = (1 + 1.5)a → a = 4 m s⁻²；隔離 B：T₂ = 1.5 × 4 = 6 N。",
      "trap": "T₂ 是拉動 1.5 kg 的 B 的力（6 N），非 A 的淨力（4 N）。",
      "distractors": {
        "A": { "reason": "忽略加速中的 A 需要淨力，誤作 T₁ = T₂。", "misconceptionTag": "連接體各段張力誤作相等" },
        "C": { "reason": "算成 A 的淨力 1 × 4 = 4 N 而非 T₂。", "misconceptionTag": "隔離物件選擇錯誤" },
        "D": { "reason": "誤將兩物塊淨力 4 N、6 N 當作 T₁、T₂ 且順序顛倒。", "misconceptionTag": "張力與物塊淨力概念混淆" }
      },
      "relatedQs": ["ch7_q07", "ch7_q29", "ch7_q96"]
    },
    "ch7_q17": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1985 Paper II - 10",
      "title": "光滑斜面上滑及下滑的加速度–時間圖",
      "topic": "Force & Motion Graphs (力與運動圖像分析)",
      "subtopic": "a–t 圖與斜面受力",
      "type": "圖像",
      "skills": ["圖像面積與斜率判讀", "受力圖分析"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "光滑斜面淨力恆沿斜面向下（mg sin θ），故 a = −g sin θ 為負值水平直線 (D)。",
      "trap": "上行、最高點及下滑期間加速度始終向下（負值），不會變號。",
      "distractors": {
        "A": { "reason": "淨力恆定，加速度不會隨時間衰減。", "misconceptionTag": "加速度與速度概念混淆" },
        "B": { "reason": "題目規定向上為正，向下加速度應為負值。", "misconceptionTag": "忽略正負方向約定" },
        "C": { "reason": "C 是 v–t 圖形狀，非 a–t 圖。", "misconceptionTag": "混淆 v–t 圖與 a–t 圖" }
      },
      "relatedQs": ["ch7_q06", "ch7_q55"]
    },
    "ch7_q18": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1986 Paper II - 5",
      "title": "含動滑輪靜止系統中繩 S 的張力",
      "topic": "Force Resolution & Equilibrium (力的分解與平衡)",
      "subtopic": "滑輪系統靜平衡",
      "type": "計算",
      "skills": ["受力圖分析", "公式計算"],
      "difficulty": "中",
      "estTimeSec": 45,
      "focus": "動滑輪兩段向上繩支撐 6 kg：2T = 6 × 9.81 → T = 29.4 N；2 kg 物塊靜止，故 S 張力 = T = 29.4 N。",
      "trap": "繩張力是 6 kg 重量的一半，與桌面 2 kg 重量無關！",
      "distractors": {
        "A": { "reason": "誤判繩段數或錯取 2 kg 重量的一半。", "misconceptionTag": "動滑輪受力的繩段數判斷錯誤" },
        "B": { "reason": "19.6 N 是 2 kg 的重量，水平平衡不取決於其重量。", "misconceptionTag": "混淆垂直重力與水平張力" },
        "D": { "reason": "誤用兩質量差 (6 − 2) × 9.81 = 39.2 N。", "misconceptionTag": "動滑輪受力的繩段數判斷錯誤" }
      },
      "relatedQs": ["ch7_q03", "ch7_q50", "ch7_q69"]
    },
    "ch7_q19": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1986 Paper II - 3",
      "title": "比較不同斜面傾角與加速度所需拉力",
      "topic": "Friction & Inclined Planes (摩擦力與斜面問題)",
      "subtopic": "斜面牛頓第二定律",
      "type": "計算",
      "skills": ["比例與比較", "受力圖分析"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "P = mg sin θ + ma，θ 越大且 a 越大則 P 越大，故選 D（60°、a = 1 m s⁻²）。",
      "trap": "sin θ 在 0°–90° 間遞增，60° 分力大於 30°。",
      "distractors": {
        "A": { "reason": "傾角最小且無加速度，所需拉力最小。", "misconceptionTag": "斜面分力大小比較錯誤" },
        "B": { "reason": "30° 的 sin θ 小於 D 的 60°。", "misconceptionTag": "斜面分力大小比較錯誤" },
        "C": { "reason": "少了向上加速所需的 ma 項。", "misconceptionTag": "忽略加速所需的額外淨力 ma" }
      },
      "relatedQs": ["ch7_q08", "ch7_q24", "ch7_q95"]
    },
    "ch7_q20": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1987 Paper II - 3",
      "title": "升降機中乘客感到較重的運動條件",
      "topic": "Apparent Weight & Lifts (視重與升降機)",
      "subtopic": "升降機視重與加速度方向",
      "type": "概念",
      "skills": ["多項陳述判斷", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "感到較重 → R > mg → 加速度向上。(1) 向上加速與 (3) 向下減速皆符合。",
      "trap": "「向下減速」的加速度方向其實是「向上」！",
      "distractors": {
        "A": { "reason": "漏選 (3)：向下減速加速度同樣向上。", "misconceptionTag": "混淆速度方向與加速度方向" },
        "B": { "reason": "向上減速加速度向下，會感到較輕。", "misconceptionTag": "升降機視重與加速度方向混淆" },
        "C": { "reason": "誤把向上減速當作加速度向上。", "misconceptionTag": "混淆速度方向與加速度方向" }
      },
      "relatedQs": ["ch7_q01", "ch7_q47", "ch7_q81", "ch7_q106"]
    },
    "ch7_q21": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1987 Paper II - 8",
      "title": "由淨力–時間圖轉換成速率–時間圖",
      "topic": "Force & Motion Graphs (力與運動圖像分析)",
      "subtopic": "F–t 圖與 v–t 圖轉換",
      "type": "圖像",
      "skills": ["圖像面積與斜率判讀"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "F ∝ a = v–t 圖斜率：0–T 恆定正斜率加速；T 後 F = 0 → 水平線等速前進 (B)。",
      "trap": "外力變 0 是停止加速（維持等速），不是速度瞬間掉 0 (C) 或減速 (D)。",
      "distractors": {
        "A": { "reason": "0–T 斜率改變且 T 後未維持水平等速。", "misconceptionTag": "圖像面積或斜率判讀錯誤" },
        "C": { "reason": "速度不會在淨力消失瞬間掉回 0。", "misconceptionTag": "誤以為 F=0 即速度為零" },
        "D": { "reason": "T 後無反向阻力，不會減速至 0。", "misconceptionTag": "亞里士多德迷思（誤以為運動需力維持）" }
      },
      "relatedQs": ["ch7_q10", "ch7_q27", "ch7_q101"]
    },
    "ch7_q22": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1989 Paper II - 1",
      "title": "三個等質量物塊並排推動時 B 所受淨力",
      "topic": "Newton's Second Law & Systems (牛頓第二定律與系統受力)",
      "subtopic": "接觸體淨力與接觸力區辨",
      "type": "計算",
      "skills": ["比例與比較", "受力圖分析"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "等質量且同加速度，三物塊所受淨力均相等：F_net,B = F/3。",
      "trap": "問的是 B 的「淨力（F/3）」，不是 A 推 B 的接觸力（2F/3）！",
      "distractors": {
        "A": { "reason": "B 正在向右加速，淨力不為 0。", "misconceptionTag": "混淆加速狀態與平衡狀態" },
        "C": { "reason": "共 3 個等質量物塊，分母應為 3。", "misconceptionTag": "連接體總質量漏算或算錯" },
        "D": { "reason": "2F/3 是 A 推 B 的接觸力，未減去 C 反推 B 的 F/3。", "misconceptionTag": "混淆物塊淨力與接觸力" }
      },
      "relatedQs": ["ch7_q07", "ch7_q26", "ch7_q89"]
    },
    "ch7_q23": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1990 Paper II - 4",
      "title": "判斷過原點正比例線性圖可代表的物理量",
      "topic": "Force & Motion Graphs (力與運動圖像分析)",
      "subtopic": "物理量線性比例判讀",
      "type": "圖像",
      "skills": ["多項陳述判斷", "圖像面積與斜率判讀"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "(1) 恆力下由靜止出發 v = at（過原點直線）；(2) 等速 s = vt（過原點直線）；(3) 自由落體 a = g 恆定（水平線）。",
      "trap": "自由落體線性增加的是「速度」，「加速度」為水平常數線。",
      "distractors": {
        "A": { "reason": "漏選 (2)：等速時 s = vt 亦為過原點直線。", "misconceptionTag": "圖像面積或斜率判讀錯誤" },
        "B": { "reason": "誤把自由落體加速度 g 當作遞增。", "misconceptionTag": "加速度與速度概念混淆" },
        "D": { "reason": "誤選 (3) 且漏選 (1)。", "misconceptionTag": "加速度與速度概念混淆" }
      },
      "relatedQs": ["ch7_q17", "ch7_q75"]
    },
    "ch7_q24": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1991 Paper II - 9",
      "title": "撤去斜面向上拉力後物塊的運動判斷",
      "topic": "Friction & Inclined Planes (摩擦力與斜面問題)",
      "subtopic": "最大靜摩擦力與臨界判斷",
      "type": "計算",
      "skills": ["受力圖分析", "公式計算"],
      "difficulty": "難",
      "estTimeSec": 60,
      "focus": "向上最大拉力 11 N：11 = f_max + 1(10)sin 30° → f_max = 6 N。撤去 F 後，下滑分力 5 N < f_max (6 N)，物塊保持靜止 (A)。",
      "trap": "先求 f_max = 6 N，與下滑分力 5 N 比較；5 N 拉不動，故靜摩擦力轉向上並等於 5 N。",
      "distractors": {
        "B": { "reason": "下滑分力 5 N 小於最大靜摩擦力 6 N，不會滑動。", "misconceptionTag": "最大靜摩擦力與實際靜摩擦力混淆" },
        "C": { "reason": "誤用 6 − 5 = 1 N 當作淨力（靜摩擦力不能主動加速）。", "misconceptionTag": "靜摩擦力方向及大小判斷錯誤" },
        "D": { "reason": "忽略摩擦力，誤套光滑斜面 a = g sin 30° = 5 m s⁻²。", "misconceptionTag": "忽略粗糙面摩擦力" }
      },
      "relatedQs": ["ch7_q05", "ch7_q59", "ch7_q97", "ch7_q103", "ch7_q110"]
    },
    "ch7_q25": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1991 Paper II - 10",
      "title": "勻速上升升降機內支持力 R 與重力 W 的辨析",
      "topic": "Newton's Third Law (牛頓第三定律)",
      "subtopic": "平衡力 vs 作用力與反作用力",
      "type": "概念",
      "skills": ["多項陳述判斷", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "勻速 → a = 0 → R = W（(1) 錯）；R 向上、W 向下方向相反（(2) 對）；兩力皆作用於同一個人，非作用與反作用力（(3) 錯）。",
      "trap": "作用力與反作用力必作用在「兩個不同物體」且同性質。",
      "distractors": {
        "A": { "reason": "勻速合力為 0，故 R = W 而非 R > W。", "misconceptionTag": "混淆速度方向與加速度方向" },
        "C": { "reason": "誤以為勻速向上 R > W，且混淆平衡力與作用反作用力。", "misconceptionTag": "混淆平衡力與作用／反作用力" },
        "D": { "reason": "R 與 W 皆作用在同一個人身上，非作用與反作用力。", "misconceptionTag": "混淆平衡力與作用／反作用力" }
      },
      "relatedQs": ["ch7_q30", "ch7_q37", "ch7_q44", "ch7_q72"]
    },
    "ch7_q26": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1991 Paper II - 2",
      "title": "推兩並排等質量物塊時 B 對 A 的作用力",
      "topic": "Newton's Third Law (牛頓第三定律)",
      "subtopic": "接觸力與作用／反作用力方向",
      "type": "計算",
      "skills": ["受力圖分析", "公式計算"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "整體 12 = 2Ma → a = 6/M。隔離 B：A 推 B = Ma = 6 N 向右。依牛頓第三定律，B 作用於 A 為 6 N 向左 (A)。",
      "trap": "看清「acting ON A BY B」是 B 反推 A，方向必定向左！",
      "distractors": {
        "B": { "reason": "6 N 向右是 A 推 B 的力，方向相反。", "misconceptionTag": "作用力與反作用力方向判斷錯誤" },
        "C": { "reason": "誤以為 12 N 全部傳遞給 B。", "misconceptionTag": "連接體接觸力誤作等於外力" },
        "D": { "reason": "12 N 向右是外力推 A，非 B 對 A 的力。", "misconceptionTag": "受力對象與施力對象混淆" }
      },
      "relatedQs": ["ch7_q22", "ch7_q89"]
    },
    "ch7_q27": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1991 Paper II - 7",
      "title": "延遲施力的 F–t 圖轉換成 v–t 圖",
      "topic": "Force & Motion Graphs (力與運動圖像分析)",
      "subtopic": "F–t 圖與 v–t 圖轉換",
      "type": "圖像",
      "skills": ["圖像面積與斜率判讀"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "0–t₁ 淨力 0（保持靜止 v = 0）；t₁ 後正恆力 → 正恆斜率直線加速 (B)。",
      "trap": "恆力產生恆定加速度（直線），非斜率遞增曲線 (D)。",
      "distractors": {
        "A": { "reason": "速度不能瞬間躍升，恆力應為斜直線。", "misconceptionTag": "誤以為恆力對應恆速" },
        "C": { "reason": "0–t₁ 淨力為 0 且初速為 0，應維持 v = 0。", "misconceptionTag": "圖像面積或斜率判讀錯誤" },
        "D": { "reason": "恆力斜率應恆定，非彎曲遞增。", "misconceptionTag": "把恆力誤讀為遞增加速度" }
      },
      "relatedQs": ["ch7_q10", "ch7_q21", "ch7_q101"]
    },
    "ch7_q28": {
      "part": "HKCE 歷屆試題",
      "source": "HKCE 1992 Paper II - 8",
      "title": "光滑桌面滑輪系統斷繩瞬間 X 與 Y 的運動",
      "topic": "Newton's First Law & Inertia (牛頓第一定律與慣性)",
      "subtopic": "斷繩後的瞬時運動狀態",
      "type": "概念",
      "skills": ["概念辨析", "受力圖分析"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "斷繩後張力消失：光滑桌面的 X 淨力為 0，維持「勻速度」；懸吊的 Y 自由落體，a = 10 m s⁻²。",
      "trap": "X 已在運動不會停下；Y 失去拉力後是 10 m s⁻² 而非斷繩前的 5 m s⁻²！",
      "distractors": {
        "A": { "reason": "誤以為 X 會停且 Y 維持 5 m s⁻²。", "misconceptionTag": "亞里士多德迷思（誤以為運動需力維持）" },
        "B": { "reason": "5 m s⁻² 是斷繩前加速度，斷繩後 Y 自由落體應為 10 m s⁻²。", "misconceptionTag": "斷繩後未重新分析物體受力" },
        "D": { "reason": "桌面光滑無摩擦，X 不會減速。", "misconceptionTag": "忽略光滑無摩擦條件" }
      },
      "relatedQs": ["ch7_q09", "ch7_q15", "ch7_q36", "ch7_q82"]
    }
  }
};