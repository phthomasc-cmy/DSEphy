// --- START OF FILE ch7_analysis_part2.js ---

window.CHAPTER_ANALYSIS = window.CHAPTER_ANALYSIS || {};
window.CHAPTER_ANALYSIS["7"] = window.CHAPTER_ANALYSIS["7"] || { "chapter": "7", "questions": {} };
window.CHAPTER_ANALYSIS["7"].questions = window.CHAPTER_ANALYSIS["7"].questions || {};

Object.assign(window.CHAPTER_ANALYSIS["7"].questions, {
  "ch7_q29": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 1992 Paper II - 9",
    "title": "光滑桌面繩連兩物塊求繩 S 張力",
    "topic": "Newton's Second Law & Systems (牛頓第二定律與系統受力)",
    "subtopic": "連接體整體法與隔離法",
    "type": "計算",
    "skills": ["公式計算", "受力圖分析"],
    "difficulty": "易",
    "estTimeSec": 35,
    "focus": "整體法：2 = (3 + 2)a → a = 0.4 m s⁻²。隔離 B：T = m_B a = 3 × 0.4 = 1.2 N。",
    "trap": "繩 S 拉動的是後方的 B（3 kg），勿錯用 A 的質量（2 kg）計算得出 0.8 N。",
    "distractors": {
      "A": { "reason": "0.4 是系統加速度 a（m s⁻²），並非繩張力。", "misconceptionTag": "混淆加速度與張力數值" },
      "B": { "reason": "誤用前塊 A 的質量計算（2 × 0.4 = 0.8 N，那是 A 的淨力）。", "misconceptionTag": "隔離物件選擇錯誤" },
      "C": { "reason": "誤把外力 2 N 對半平均分配給繩張力。", "misconceptionTag": "連接體張力誤作平均分配" }
    },
    "relatedQs": ["ch7_q07", "ch7_q16", "ch7_q74", "ch7_q96"]
  },
  "ch7_q30": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 1992 Paper II - 10",
    "title": "辨認符合牛頓第三定律的作用力與反作用力",
    "topic": "Newton's Third Law (牛頓第三定律)",
    "subtopic": "平衡力 vs 作用力與反作用力",
    "type": "概念",
    "skills": ["多項陳述判斷", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "(1) 與 (2) 兩力皆作用在同一物體（平衡力）；(3) 兩電力分別作用於正、負電荷上，等大反向且同性質，才是作用力與反作用力。",
    "trap": "檢驗作用力與反作用力的首要條件：必須作用在「兩個不同物體」上。",
    "distractors": {
      "A": { "reason": "球重力與繩張力皆作用在球上，屬平衡力。", "misconceptionTag": "混淆平衡力與作用／反作用力" },
      "C": { "reason": "(1) 與 (2) 皆作用於單一物體，均非作用反作用力。", "misconceptionTag": "混淆平衡力與作用／反作用力" },
      "D": { "reason": "誤將 (1) 的重力與地板支持力當作作用反作用力。", "misconceptionTag": "混淆平衡力與作用／反作用力" }
    },
    "relatedQs": ["ch7_q25", "ch7_q37", "ch7_q44", "ch7_q72"]
  },
  "ch7_q31": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 1994 Paper II - 6",
    "title": "自由落體升降機內人的重量與支持力",
    "topic": "Apparent Weight & Lifts (視重與升降機)",
    "subtopic": "失重狀態與視重",
    "type": "概念",
    "skills": ["多項陳述判斷", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "真實重量 W = 50 × 9.81 = 490.5 N 恆不變（(1) 錯）；自由落體時人與地板間無擠壓，支持力 R = 0，故人壓地板的力亦為 0（(2) 錯、(3) 對）。",
    "trap": "「失重」只是視重（支持力 R）變為 0，地球對人的真實重力依然存在！",
    "distractors": {
      "A": { "reason": "重力由地球引力決定，自由落體時重量仍為 490.5 N。", "misconceptionTag": "誤以為自由落體時重力消失" },
      "C": { "reason": "兩者皆錯：真實重量非 0，而壓向地板的力為 0。", "misconceptionTag": "混淆真實重量與視重" },
      "D": { "reason": "地板對人的力為 0，依牛頓第三定律人對地板的力亦必為 0。", "misconceptionTag": "混淆真實重量與視重" }
    },
    "relatedQs": ["ch7_q01", "ch7_q20", "ch7_q70"]
  },
  "ch7_q32": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 1994 Paper II - 2",
    "title": "摩擦補償斜面上改變打點紙帶點距的方法",
    "topic": "Newton's Second Law & Systems (牛頓第二定律與系統受力)",
    "subtopic": "打點計時器與摩擦補償斜面",
    "type": "圖像",
    "skills": ["多項陳述判斷", "實驗與圖像判讀"],
    "difficulty": "中",
    "estTimeSec": 40,
    "focus": "新紙帶點距「變寬但仍均勻等距」，代表以更高「勻速度」運動。(1) 用力推增加初速可達成；(2) 加大傾角會變成加速（點距遞增）；(3) 提高頻率會令點距變密。",
    "trap": "點距均勻代表維持「勻速度」，故傾角不可改變（否則破壞摩擦補償）。",
    "distractors": {
      "B": { "reason": "頻率越高打點越密，點距會變小而非變大。", "misconceptionTag": "頻率與打點點距關係混淆" },
      "C": { "reason": "增加傾角會令 mg sin θ > f，紙帶會加速而不再等距。", "misconceptionTag": "忽略摩擦補償斜面的等速條件" },
      "D": { "reason": "(2) 會變加速，(3) 會變密，皆不符合。", "misconceptionTag": "忽略摩擦補償斜面的等速條件" }
    },
    "relatedQs": ["ch7_q51", "ch7_q62"]
  },
  "ch7_q33": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 1994 Paper II - 4",
    "title": "鉛直串聯懸掛兩物塊並向下拉求 T₁ 與 T₂",
    "topic": "Force Resolution & Equilibrium (力的分解與平衡)",
    "subtopic": "串聯繩張力平衡",
    "type": "計算",
    "skills": ["受力圖分析", "公式計算"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "由下往上隔離：隔離 X 得 T₁ = 4 + 2 = 6 N；隔離 Y（或整體）得 T₂ = T₁ + 8 = 6 + 8 = 14 N。",
    "trap": "每條繩張力須承受其「下方所有重量與外力」的總和。",
    "distractors": {
      "A": { "reason": "兩段張力皆漏算了 X 本身的重量 2 N。", "misconceptionTag": "遺漏物體自身重量" },
      "B": { "reason": "T₁ 漏算了 X 的重量 2 N（只寫了外力 4 N）。", "misconceptionTag": "遺漏物體自身重量" },
      "C": { "reason": "T₂ 漏算了下方 X 的重量 2 N（只算 4 + 8 = 12 N）。", "misconceptionTag": "遺漏物體自身重量" }
    },
    "relatedQs": ["ch7_q18", "ch7_q50", "ch7_q69"]
  },
  "ch7_q34": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 1995 Paper II - 7",
    "title": "車速加倍時相同煞車力下的煞車距離",
    "topic": "Newton's Second Law & Systems (牛頓第二定律與系統受力)",
    "subtopic": "F = ma 結合運動方程比例",
    "type": "計算",
    "skills": ["比例與比較", "公式計算"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "相同煞車力 → 減速度 a 相同。由 v² = u² + 2as（v = 0）得 s = u²/(2a) ∝ u²：s₂ = 12 × (60/30)² = 48 m。",
    "trap": "煞車距離與車速「平方」成正比，速度變 2 倍距離變 4 倍（48 m）！",
    "distractors": {
      "A": { "reason": "車速增加，煞車距離不可能維持 12 m 不變。", "misconceptionTag": "煞車距離誤作與速度成正比" },
      "B": { "reason": "誤以為 s ∝ u（線性正比：12 × 2 = 24 m），忘記平方。", "misconceptionTag": "煞車距離誤作與速度成正比" },
      "D": { "reason": "比例計算錯誤（誤乘 6 倍而非 4 倍）。", "misconceptionTag": "運動方程代入錯誤" }
    },
    "relatedQs": ["ch7_q02", "ch7_q75"]
  },
  "ch7_q35": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 1995 Paper II - 6",
    "title": "求斜向拉力 F 的水平分力",
    "topic": "Force Resolution & Equilibrium (力的分解與平衡)",
    "subtopic": "力的正交分解",
    "type": "計算",
    "skills": ["公式計算", "受力圖分析"],
    "difficulty": "易",
    "estTimeSec": 15,
    "focus": "夾角 θ 是力 F 與「水平方向」的夾角，故鄰邊水平分力為 F cos θ。",
    "trap": "記住「夾角鄰邊用 cos，對邊用 sin」。",
    "distractors": {
      "A": { "reason": "F cos θ 不可簡化為 F θ。", "misconceptionTag": "力的分解 sin／cos 函數誤用" },
      "B": { "reason": "F sin θ 是垂直分力（對邊），非水平分力。", "misconceptionTag": "力的分解 sin／cos 函數誤用" },
      "D": { "reason": "分解出的分力必小於或等於原力，不可能除以 sin θ。", "misconceptionTag": "力的分解三角函數倒置" }
    },
    "relatedQs": ["ch7_q11", "ch7_q84", "ch7_q98"]
  },
  "ch7_q36": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 1995 Paper II - 2",
    "title": "兩物塊加速中斷繩 S 後各自加速度",
    "topic": "Newton's Second Law & Systems (牛頓第二定律與系統受力)",
    "subtopic": "斷繩後的瞬時加速度",
    "type": "計算",
    "skills": ["公式計算", "受力圖分析"],
    "difficulty": "易",
    "estTimeSec": 40,
    "focus": "斷繩前整體法：F = (4 + 2) × 2 = 12 N。斷繩後：4 kg 物塊無水平淨力 → a = 0；2 kg 物塊獨享 F = 12 N → a = 12 / 2 = 6 m s⁻²。",
    "trap": "斷繩後外力 F 仍為 12 N，4 kg 物塊依慣性等速運動（a = 0），並非立刻停止。",
    "distractors": {
      "B": { "reason": "斷繩後無繩拉動 4 kg，其加速度變為 0 而非維持 2 m s⁻²。", "misconceptionTag": "斷繩後未重新分析物體受力" },
      "C": { "reason": "2 kg 失去 4 kg 的拖曳阻力，加速度必大於原本的 2 m s⁻²。", "misconceptionTag": "斷繩後未重新分析物體受力" },
      "D": { "reason": "誤以為 2 kg 會停止，且把 12 N 誤施加到 4 kg 上。", "misconceptionTag": "斷繩後未重新分析物體受力" }
    },
    "relatedQs": ["ch7_q28", "ch7_q16", "ch7_q29"]
  },
  "ch7_q37": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 1995 Paper II - 11",
    "title": "地面靜止物塊的 R、W、F 作用反作用力辨析",
    "topic": "Newton's Third Law (牛頓第三定律)",
    "subtopic": "平衡力 vs 作用力與反作用力",
    "type": "概念",
    "skills": ["多項陳述判斷", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "W 是「地球吸引物塊」、F 是「物塊吸引地球」，兩者為萬有引力作用與反作用力（(2) 對）；R 與 W 同作用在物塊上（(1) 錯）；F 與 R 方向皆向上（(3) 錯）。",
    "trap": "重量 W 的反作用力一定是「物塊對地球的引力 F」，不是地面支持力 R！",
    "distractors": {
      "A": { "reason": "R 與 W 皆作用在同一個物塊上，屬平衡力。", "misconceptionTag": "混淆平衡力與作用／反作用力" },
      "C": { "reason": "F 與 R 方向同向上且性質不同，非作用反作用力。", "misconceptionTag": "作用力與反作用力方向判斷錯誤" },
      "D": { "reason": "誤將同物體的 R 與 W 當作作用反作用力。", "misconceptionTag": "混淆平衡力與作用／反作用力" }
    },
    "relatedQs": ["ch7_q25", "ch7_q30", "ch7_q44", "ch7_q94"]
  },
  "ch7_q38": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 1995 Paper II - 5",
    "title": "不同質量兩物體同高自由落體的比較",
    "topic": "Apparent Weight & Lifts (視重與升降機)",
    "subtopic": "自由落體與質量無關性",
    "type": "概念",
    "skills": ["多項陳述判斷", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "W = mg，質量大重力大（(1) 對）；忽略阻力時 a = g 與質量無關，故同時落地且落地速度相等（(2)、(3) 皆對）。",
    "trap": "不要把「重力大小不同」與「加速度不同」混淆：a = mg / m = g。",
    "distractors": {
      "A": { "reason": "漏選 (2) 與 (3)：自由落體加速度恆為 g，時間與末速皆相同。", "misconceptionTag": "誤以為重物自由落體加速較快" },
      "B": { "reason": "漏選 (2)：加速度與高度皆相同，落下時間必相等。", "misconceptionTag": "誤以為重物自由落體加速較快" },
      "C": { "reason": "漏選 (1)：質量較大者所受重力 W = mg 較大。", "misconceptionTag": "混淆重力與重力加速度" }
    },
    "relatedQs": ["ch7_q40", "ch7_q52", "ch7_q53"]
  },
  "ch7_q39": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 1996 Paper II - 8",
    "title": "斜面上靜止物塊的受力與合力判斷",
    "topic": "Friction & Inclined Planes (摩擦力與斜面問題)",
    "subtopic": "斜面分力與靜平衡",
    "type": "概念",
    "skills": ["多項陳述判斷", "受力圖分析"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "物塊靜止平衡，合力必為 0（(3) 對）；摩擦力抵消 mg sin θ（(1) 錯）；法向反作用力抵消 mg cos θ（(2) 錯）。",
    "trap": "「合力為 0」是指各力向量抵消，不代表摩擦力與支持力為 0！",
    "distractors": {
      "A": { "reason": "物塊接觸斜面且受重力垂直分量壓迫，法向反作用力必不為 0。", "misconceptionTag": "混淆淨力為零與個別力為零" },
      "C": { "reason": "摩擦力與法向反作用力皆不為 0，且漏選 (3)。", "misconceptionTag": "混淆淨力為零與個別力為零" },
      "D": { "reason": "摩擦力須平衡 mg sin θ，不可能為 0。", "misconceptionTag": "靜平衡誤以為無摩擦力" }
    },
    "relatedQs": ["ch7_q08", "ch7_q54", "ch7_q78"]
  },
  "ch7_q40": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 1996 Paper II - 6",
    "title": "真空管中硬幣與羽毛同落的正確推論",
    "topic": "Apparent Weight & Lifts (視重與升降機)",
    "subtopic": "自由落體與質量無關性",
    "type": "概念",
    "skills": ["多項陳述判斷", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "真空無阻力，兩者加速度同為 g（(2) 對）。硬幣質量大於羽毛（(1) 錯），故兩者重力 W = mg 亦不相同（(3) 錯）。",
    "trap": "真空只消除空氣阻力，並不會改變物體質量或重力！",
    "distractors": {
      "A": { "reason": "質量不因真空而改變，硬幣質量遠大於羽毛。", "misconceptionTag": "混淆重力與重力加速度" },
      "C": { "reason": "真空中兩者質量與重力皆不相等。", "misconceptionTag": "混淆重力與重力加速度" },
      "D": { "reason": "重力 W = mg，因質量不同故所受重力並不相等。", "misconceptionTag": "混淆重力與重力加速度" }
    },
    "relatedQs": ["ch7_q38", "ch7_q52", "ch7_q53"]
  },
  "ch7_q41": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 1996 Paper II - 10",
    "title": "人向上加速舉球時三力 F₁、F₂、F₃ 大小比較",
    "topic": "Newton's Third Law (牛頓第三定律)",
    "subtopic": "加速系統中的作用力與反作用力",
    "type": "概念",
    "skills": ["受力圖分析", "概念辨析"],
    "difficulty": "中",
    "estTimeSec": 35,
    "focus": "F₁（手對球）與 F₂（球對手）為作用與反作用力，任何時候必相等（F₁ = F₂）。球向上加速 → 淨力向上 → F₁ > F₃（球重力）。故 F₁ = F₂ > F₃。",
    "trap": "即使正在「加速」，作用力與反作用力大小依然「嚴格相等」（F₁ = F₂）！",
    "distractors": {
      "B": { "reason": "球向上加速必有 F₁ > F₃，且 F₁ = F₂。", "misconceptionTag": "誤以為加速時作用力大於反作用力" },
      "C": { "reason": "F₁ 與 F₂ 是作用反作用力，必相等而非 F₁ > F₂。", "misconceptionTag": "誤以為加速時作用力大於反作用力" },
      "D": { "reason": "誤以為主動施力 F₁ 必大於反作用力 F₂。", "misconceptionTag": "誤以為加速時作用力大於反作用力" }
    },
    "relatedQs": ["ch7_q26", "ch7_q37", "ch7_q83"]
  },
  "ch7_q42": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 1996 Paper II - 5",
    "title": "判斷力與運動狀態的牛頓定律陳述",
    "topic": "Newton's First Law & Inertia (牛頓第一定律與慣性)",
    "subtopic": "牛頓第一與第二定律概念",
    "type": "概念",
    "skills": ["多項陳述判斷", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "勻速需「零」淨力（(1) 錯）；勻加速需「恆定」淨力（(2) 錯）；無不平衡力可保持靜止（(3) 對）。",
    "trap": "勻加速對應「恆定淨力」，不是「遞增淨力」。",
    "distractors": {
      "A": { "reason": "勻加速只需恆定的不平衡力，不需遞增力。", "misconceptionTag": "把勻加速誤作需遞增淨力" },
      "C": { "reason": "(1) 與 (2) 皆違背牛頓第一、第二定律。", "misconceptionTag": "亞里士多德迷思（誤以為運動需力維持）" },
      "D": { "reason": "勻速運動不需不平衡力維持。", "misconceptionTag": "亞里士多德迷思（誤以為運動需力維持）" }
    },
    "relatedQs": ["ch7_q12", "ch7_q15", "ch7_q66"]
  },
  "ch7_q43": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 1996 Paper II - 3",
    "title": "辨認關於質量與重量的錯誤陳述",
    "topic": "Apparent Weight & Lifts (視重與升降機)",
    "subtopic": "質量與重量的區別",
    "type": "概念",
    "skills": ["概念辨析"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "質量（inertia）是物體固有屬性，在地球任何位置皆恆定不變；只有重量 W = mg 會因各地 g 微小差異而略變。故 D 錯誤。",
    "trap": "看清題目問的是 **incorrect**（錯誤）陳述！",
    "distractors": {
      "A": { "reason": "質量單位 kg、重量單位 N，陳述正確。", "misconceptionTag": "審題漏看 incorrect／not" },
      "B": { "reason": "質量量度慣性、重量量度重力，陳述正確。", "misconceptionTag": "審題漏看 incorrect／not" },
      "C": { "reason": "同一地點 g 為常數故 W ∝ m，陳述正確。", "misconceptionTag": "審題漏看 incorrect／not" }
    },
    "relatedQs": ["ch7_q73", "ch7_q100"]
  },
  "ch7_q44": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 1997 Paper II - 9",
    "title": "辨認三種情境中的作用力與反作用力對",
    "topic": "Newton's Third Law (牛頓第三定律)",
    "subtopic": "平衡力 vs 作用力與反作用力",
    "type": "概念",
    "skills": ["多項陳述判斷", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "(1) 兩力皆作用於「人」身上（平衡力）；(2) 地月相互引力與 (3) 泳手與水的相互推力皆作用於兩不同物體且同性質，為作用反作用力。",
    "trap": "只要套用「A 對 B」與「B 對 A」句型即可快速驗真。",
    "distractors": {
      "A": { "reason": "人的重量與椅子的支持力皆作用在人上，非作用反作用力。", "misconceptionTag": "混淆平衡力與作用／反作用力" },
      "B": { "reason": "漏選 (3)：泳手推水向後與水推泳手向前為標準作用反作用力對。", "misconceptionTag": "作用力與反作用力概念辨析不足" },
      "C": { "reason": "誤選 (1) 並漏選 (2)。", "misconceptionTag": "混淆平衡力與作用／反作用力" }
    },
    "relatedQs": ["ch7_q25", "ch7_q30", "ch7_q61", "ch7_q72"]
  },
  "ch7_q45": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 1997 Paper II - 4",
    "title": "畫出光滑斜面上受推力物塊的受力圖",
    "topic": "Friction & Inclined Planes (摩擦力與斜面問題)",
    "subtopic": "自由體受力圖（FBD）",
    "type": "圖像",
    "skills": ["受力圖分析"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "物塊接觸「光滑」斜面故無摩擦力，受力只有三個：重力（鉛直向下）、法向反作用力（垂直斜面向上）與外力 P（沿斜面向上），選 C。",
    "trap": "看清題目關鍵字「smooth inclined plane」，必無摩擦力。",
    "distractors": {
      "A": { "reason": "漏畫了斜面提供的法向反作用力（Normal reaction）。", "misconceptionTag": "自由體圖遺漏法向反作用力" },
      "B": { "reason": "既多畫了不存在的摩擦力，又漏畫法向反作用力。", "misconceptionTag": "忽略光滑無摩擦條件" },
      "D": { "reason": "斜面已註明 smooth（光滑），不應出現摩擦力。", "misconceptionTag": "忽略光滑無摩擦條件" }
    },
    "relatedQs": ["ch7_q54", "ch7_q78"]
  },
  "ch7_q46": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 1998 Paper II - 6",
    "title": "勻速拖車纜繩的張力計算",
    "topic": "Newton's First Law & Inertia (牛頓第一定律與慣性)",
    "subtopic": "勻速運動平衡條件",
    "type": "計算",
    "skills": ["概念辨析", "公式計算"],
    "difficulty": "易",
    "estTimeSec": 20,
    "focus": "拖車與壞車以「勻速度 8 m s⁻¹」行駛 → a = 0 → 水平力平衡：T = f = 500 N。",
    "trap": "質量 1000 kg 與速率 8 m s⁻¹ 都是干擾條件，切勿相乘得出 8000 N！",
    "distractors": {
      "A": { "reason": "有摩擦力 500 N 阻擋，纜繩必須提供 500 N 才能維持勻速。", "misconceptionTag": "誤以為勻速必無任何力作用" },
      "C": { "reason": "誤將質量乘速度（1000 × 8 = 8000，那是動量數值而非力）。", "misconceptionTag": "混淆動量 mv 與力 ma" },
      "D": { "reason": "誤把 8000 N 動量與摩擦力 500 N 相加。", "misconceptionTag": "混淆動量 mv 與力 ma" }
    },
    "relatedQs": ["ch7_q12", "ch7_q68"]
  },
  "ch7_q47": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 1998 Paper II - 8",
    "title": "升降機內彈簧秤由 10 N 降至 8 N 判斷運動",
    "topic": "Apparent Weight & Lifts (視重與升降機)",
    "subtopic": "升降機視重與加速度方向",
    "type": "概念",
    "skills": ["概念辨析"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "R = 8 N < W = 10 N → 淨力與加速度皆「向下」，故升降機可能向下加速（C）或向上減速。",
    "trap": "加速度向下時，可能是「向下加速」或「向上減速」，而非向下減速 (D)。",
    "distractors": {
      "A": { "reason": "向下勻速加速度為 0，讀數應保持 10 N。", "misconceptionTag": "混淆速度方向與加速度方向" },
      "B": { "reason": "向上加速時 R > W，讀數應大於 10 N。", "misconceptionTag": "升降機視重與加速度方向混淆" },
      "D": { "reason": "向下減速時加速度方向其實向上，讀數應大於 10 N。", "misconceptionTag": "混淆速度方向與加速度方向" }
    },
    "relatedQs": ["ch7_q01", "ch7_q20", "ch7_q81"]
  },
  "ch7_q48": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 1998 Paper II - 7",
    "title": "方格圖求使質點平衡的第三力 F₃ 大小",
    "topic": "Force Resolution & Equilibrium (力的分解與平衡)",
    "subtopic": "矢量合成與平衡力",
    "type": "計算",
    "skills": ["受力圖分析", "公式計算"],
    "difficulty": "中",
    "estTimeSec": 45,
    "focus": "由方格讀出 F₁、F₂ 合成的合力 F 水平分量為 4 N、垂直分量為 2 N。平衡力 F₃ 與 F 等大反向，故 F₃ = √(4² + 2²) = √20 ≈ 4.5 N。",
    "trap": "先數準水平總格數（4 格）與垂直淨格數（2 格），再用畢氏定理。",
    "distractors": {
      "A": { "reason": "方格分量讀取或向量加減方向錯誤。", "misconceptionTag": "向量分量正負號錯誤" },
      "B": { "reason": "只取了水平合力 4 N，忘記垂直分量 2 N。", "misconceptionTag": "遺漏垂直分量合成" },
      "C": { "reason": "分量格數數錯（例如誤用 √(3² + 3²) ≈ 4.2 N）。", "misconceptionTag": "方格圖讀數錯誤" }
    },
    "relatedQs": ["ch7_q99", "ch7_q112"]
  },
  "ch7_q49": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 1998 Paper II - 9",
    "title": "判斷可用牛頓第一定律解釋的現象",
    "topic": "Newton's First Law & Inertia (牛頓第一定律與慣性)",
    "subtopic": "慣性現象辨析",
    "type": "概念",
    "skills": ["多項陳述判斷", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "(1) 煞車時乘客因慣性繼續前傾，屬牛頓第一定律；(2) 真空同落由牛頓第二定律 mg = ma → a = g 解釋；(3) 月球舉重較多是因為月球 g 較小。",
    "trap": "看到「重力加速度 g」相關現象通常涉及引力／第二定律，而非慣性（第一定律）。",
    "distractors": {
      "B": { "reason": "真空同落是牛頓第二定律推論，非第一定律。", "misconceptionTag": "混淆牛頓第一與第二定律應用" },
      "C": { "reason": "月球能舉起更大質量是因月球重力加速度較小，與慣性無關。", "misconceptionTag": "混淆重力與慣性" },
      "D": { "reason": "(2) 與 (3) 皆非牛頓第一定律直接解釋的現象。", "misconceptionTag": "混淆牛頓第一與第二定律應用" }
    },
    "relatedQs": ["ch7_q13", "ch7_q60", "ch7_q88"]
  },
  "ch7_q50": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 1999 Paper II - 5",
    "title": "懸掛 T 恤的對稱繩張力計算",
    "topic": "Force Resolution & Equilibrium (力的分解與平衡)",
    "subtopic": "三力平衡與角度分解",
    "type": "計算",
    "skills": ["受力圖分析", "公式計算"],
    "difficulty": "中",
    "estTimeSec": 45,
    "focus": "兩繩與鉛直方向夾角各為 150°/2 = 75°。鉛直平衡：2T cos 75° = 2 → T = 1 / cos 75° ≈ 3.86 ≈ 3.9 N。",
    "trap": "150° 是兩繩總夾角，分解時要先除 2 得 75°，並寫上「2T」代表左右兩段繩！",
    "distractors": {
      "A": { "reason": "忽略繩子傾斜角度，直接以 2T = 2 得 T = 1.0 N。", "misconceptionTag": "忽略繩子張力需作鉛直分解" },
      "B": { "reason": "誤將夾角當成 60° 或直接等於 T 恤重量 2.0 N。", "misconceptionTag": "力的分解三角函數錯誤" },
      "D": { "reason": "漏掉「兩段繩」的係數 2（誤用 T cos 75° = 2 → T ≈ 7.7 N）。", "misconceptionTag": "漏算對稱雙繩係數 2" }
    },
    "relatedQs": ["ch7_q18", "ch7_q69", "ch7_q79", "ch7_q86"]
  },
  "ch7_q51": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 1999 Paper II - 4",
    "title": "物塊沿摩擦補償斜面滑下的陳述判斷",
    "topic": "Friction & Inclined Planes (摩擦力與斜面問題)",
    "subtopic": "摩擦補償斜面",
    "type": "概念",
    "skills": ["多項陳述判斷", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "摩擦補償斜面中 f = mg sin θ，故淨力為 0（(3) 對）；物塊維持勻速下滑（(1) 錯）；R = mg cos θ 為常數（(2) 錯）。",
    "trap": "「friction-compensated」意思正是摩擦力剛好抵消重力沿斜面分力，使合力為 0！",
    "distractors": {
      "A": { "reason": "淨力為 0，速率保持恆定不會增加。", "misconceptionTag": "忽略摩擦補償斜面的等速條件" },
      "C": { "reason": "速率與法向反作用力 R = mg cos θ 皆保持恆定。", "misconceptionTag": "忽略摩擦補償斜面的等速條件" },
      "D": { "reason": "法向反作用力 R = mg cos θ 不會隨下滑而增加。", "misconceptionTag": "斜面分力概念錯誤" }
    },
    "relatedQs": ["ch7_q32", "ch7_q62", "ch7_q68"]
  },
  "ch7_q52": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 1999 Paper II - 2",
    "title": "忽略阻力時 2 kg 鋼球與 1 kg 木球同落",
    "topic": "Apparent Weight & Lifts (視重與升降機)",
    "subtopic": "自由落體與質量無關性",
    "type": "概念",
    "skills": ["多項陳述判斷", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "兩球加速度均為 g（(2) 對），故任意時刻速度均相等（(1) 對）；但 W = mg，質量不同故所受重力不相等（(3) 錯）。",
    "trap": "加速度相等（a = g）≠ 所受重力相等（W = mg）。",
    "distractors": {
      "A": { "reason": "漏選 (2)：兩球加速度同為 g。", "misconceptionTag": "混淆重力與重力加速度" },
      "B": { "reason": "質量 2 kg 與 1 kg 不同，所受重力並不相等。", "misconceptionTag": "混淆重力與重力加速度" },
      "D": { "reason": "漏選 (1) 且誤以為兩球重力相等。", "misconceptionTag": "混淆重力與重力加速度" }
    },
    "relatedQs": ["ch7_q38", "ch7_q40", "ch7_q53"]
  },
  "ch7_q53": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2000 Paper II - 2",
    "title": "伽利略斜塔落體實驗的正確推論",
    "topic": "Apparent Weight & Lifts (視重與升降機)",
    "subtopic": "自由落體與質量無關性",
    "type": "概念",
    "skills": ["多項陳述判斷", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "大小不同的兩球幾乎同時落地，直接推論兩者以「相同加速度」下落（(1) 對）；(2) 是牛頓第一定律，不能由此實驗推得；(3) 重力不同。",
    "trap": "審題注意「deduction(s) from this experiment（由此實驗可推論出的結論）」。",
    "distractors": {
      "B": { "reason": "兩球質量不同，重力 W = mg 並不相同。", "misconceptionTag": "混淆重力與重力加速度" },
      "C": { "reason": "自由落體受重力作用，不能直接推論無外力時的牛頓第一定律。", "misconceptionTag": "科學推論與定律混淆" },
      "D": { "reason": "(2) 無法由本實驗推得，且 (3) 明顯錯誤。", "misconceptionTag": "科學推論與定律混淆" }
    },
    "relatedQs": ["ch7_q38", "ch7_q40", "ch7_q52"]
  },
  "ch7_q54": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2000 Paper II - 8",
    "title": "地面靜止且輕觸牆壁的鋼球受力圖",
    "topic": "Force Resolution & Equilibrium (力的分解與平衡)",
    "subtopic": "自由體受力圖（FBD）",
    "type": "圖像",
    "skills": ["受力圖分析"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "鋼球僅「just touches（輕觸）」鉛直牆壁而未擠壓牆面，故牆無彈力 N = 0；水平方向無外力亦無滑動傾向，故摩擦力 F = 0。只受重力 W 與地面支持力 R（A）。",
    "trap": "「just touches」是典型關鍵字，代表接觸但無擠壓，法向反作用力 N = 0！",
    "distractors": {
      "B": { "reason": "若牆有水平向左的 N 而無右向力抵消，鋼球會向左加速，無法靜止。", "misconceptionTag": "忽略 just touches 無擠壓條件" },
      "C": { "reason": "未受水平外力，牆壁不會有彈力 N，地面也不會有摩擦力 F。", "misconceptionTag": "自由體圖多畫無依據的力" },
      "D": { "reason": "漏畫了必須用來平衡重力 W 的地面支持力 R。", "misconceptionTag": "自由體圖遺漏法向反作用力" }
    },
    "relatedQs": ["ch7_q39", "ch7_q45", "ch7_q78"]
  },
  "ch7_q55": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2000 Paper II - 7",
    "title": "粗糙斜面上滑及下滑的 v–t 圖比較",
    "topic": "Force & Motion Graphs (力與運動圖像分析)",
    "subtopic": "粗糙斜面加速度比較",
    "type": "圖像",
    "skills": ["圖像面積與斜率判讀", "受力圖分析"],
    "difficulty": "中",
    "estTimeSec": 45,
    "focus": "上滑時摩擦力向下：mg sin θ + f = ma₁；下滑時摩擦力向上：mg sin θ − f = ma₂。因此 a₁ > a₂，即 v–t 圖上滑段（正速度）斜率絕對值必須比下滑段（負速度）更陡 (A)。",
    "trap": "摩擦力永遠阻礙運動，所以上滑減速「更急陡」，下滑加速「較平緩」。",
    "distractors": {
      "B": { "reason": "B 是「速率–時間」圖，折返後速度必須轉負而非反彈為正。", "misconceptionTag": "混淆速率–時間圖與速度–時間圖" },
      "C": { "reason": "初速與斜率正負折返形狀皆與斜面上滑後下滑不符。", "misconceptionTag": "圖像面積或斜率判讀錯誤" },
      "D": { "reason": "畫成上滑較平緩、下滑較陡（a₁ < a₂），把上滑與下滑的摩擦力方向搞反。", "misconceptionTag": "粗糙面滑動摩擦力方向判斷錯誤" }
    },
    "relatedQs": ["ch7_q06", "ch7_q17", "ch7_q101"]
  },
  "ch7_q56": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2000 Paper II - 6",
    "title": "三力平衡中由鉛直分量求斜向力 F₂",
    "topic": "Force Resolution & Equilibrium (力的分解與平衡)",
    "subtopic": "力的正交分解與平衡",
    "type": "計算",
    "skills": ["公式計算", "受力圖分析"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "F₂ 與鉛直方向夾角 30°，鉛直平衡：F₂ cos 30° = 10 → F₂ = 10 / cos 30° ≈ 11.5 N。",
    "trap": "先看清 30° 是夾在「鉛直方向」，且平衡的是斜邊 F₂（必大於分力 10 N）！",
    "distractors": {
      "A": { "reason": "誤用 10 sin 30° = 5.0 N，把 F₂ 當作斜邊的對邊分量。", "misconceptionTag": "力的分解 sin／cos 函數誤用" },
      "B": { "reason": "誤將 10 N 當成斜邊，算出 10 cos 30° = 8.7 N。", "misconceptionTag": "力的分解乘除方向顛倒" },
      "D": { "reason": "三角函數誤用 tan 30°（10 / tan 30° ≈ 17.3 N）。", "misconceptionTag": "力的分解 sin／cos 函數誤用" }
    },
    "relatedQs": ["ch7_q11", "ch7_q50", "ch7_q98", "ch7_q109"]
  }
});