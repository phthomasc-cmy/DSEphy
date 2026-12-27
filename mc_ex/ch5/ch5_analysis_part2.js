window.CHAPTER_ANALYSIS = window.CHAPTER_ANALYSIS || {};
window.CHAPTER_ANALYSIS["5"] = window.CHAPTER_ANALYSIS["5"] || {
  "schemaVersion": "1.0",
  "chapter": "5",
  "chapterTitle": "Chapter 5 Motion",
  "defaultTargetTimeSec": 55,
  "questions": {}
};

Object.assign(window.CHAPTER_ANALYSIS["5"].questions, {
  "ch5_q31": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 1998 Paper II - 2",
    "title": "勻減速兩段行程求剩餘煞車距離",
    "topic": "Equations of Motion (勻加速運動方程)",
    "subtopic": "u, v, a, s, t 公式計算與比例",
    "type": "計算",
    "skills": ["公式計算", "比例與比較"],
    "difficulty": "中",
    "estTimeSec": 50,
    "focus": "第一段：20² = 30² + 2a(100) → a = −2.5 m s⁻²；第二段：0² = 20² + 2(−2.5)s → s = 80 m。",
    "trap": "問的是「how much further（還會再走多遠）」，即 80 m，不是總煞車距離 180 m。",
    "distractors": {
      "A": { "reason": "比例計算錯誤（減速度固定下 s ∝ Δ(v²)，非 Δv）。", "misconceptionTag": "煞車距離誤作與速度成正比" },
      "C": { "reason": "180 m 是從 30 m s⁻¹ 起算的「總煞車距離」（100 + 80），忘記問的是剩餘距離。", "misconceptionTag": "審題忽略總距離與剩餘距離" },
      "D": { "reason": "誤把速度差比例當作平方反比。", "misconceptionTag": "運動方程代入錯誤" }
    },
    "relatedQs": ["ch5_q06", "ch5_q41"]
  },
  "ch5_q32": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 1998 Paper II - 4",
    "title": "由梯形 v–t 圖轉換成 a–t 圖",
    "topic": "Motion Graphs (運動圖像分析)",
    "subtopic": "a–t、s–t²、v²–s 與圖像轉換",
    "type": "圖像",
    "skills": ["圖像面積與斜率判讀"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "0–10 s 斜率為正（a > 0 水平線）；10–30 s 等速（a = 0）；30–40 s 斜率為負（a < 0 水平線）→ 圖 B。",
    "trap": "直線段的斜率恆定，故 a–t 圖是「水平階梯狀」，不是斜線 (D)。",
    "distractors": {
      "A": { "reason": "30–40 s 減速段的加速度應為負值（畫在橫軸下方）。", "misconceptionTag": "圖像面積或斜率判讀錯誤" },
      "C": { "reason": "斜率改變瞬間會有跳躍，但 30–40 s 的加速度是負值恆定而非正負互換。", "misconceptionTag": "圖像面積或斜率判讀錯誤" },
      "D": { "reason": "勻加速／勻減速的 a–t 圖應為水平線，不是斜直線。", "misconceptionTag": "圖像面積或斜率判讀錯誤" }
    },
    "relatedQs": ["ch5_q23", "ch5_q49"]
  },
  "ch5_q33": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2000 Paper II - 3 (PDF Q36)",
    "title": "賽車 3.2 s 由靜止加速至 100 km h⁻¹",
    "topic": "Equations of Motion (勻加速運動方程)",
    "subtopic": "u, v, a, s, t 公式計算與比例",
    "type": "計算",
    "skills": ["公式計算", "單位與換算"],
    "difficulty": "易",
    "estTimeSec": 35,
    "focus": "v = 100/3.6 = 27.78 m s⁻¹；a = (27.78 − 0) / 3.2 = 8.68 m s⁻²。",
    "trap": "必須先把 100 km h⁻¹ 換算成 m s⁻¹（÷ 3.6）。",
    "distractors": {
      "A": { "reason": "計算數值少了一半（可能多除以 2）。", "misconceptionTag": "運動方程代入錯誤" },
      "C": { "reason": "計算錯誤（可能誤把 100 除以 2×3.2）。", "misconceptionTag": "單位換算錯誤 (km/h ↔ m/s)" },
      "D": { "reason": "忘記把 100 km h⁻¹ 換算成 m s⁻¹（直接算 100 / 3.2 = 31.25）。", "misconceptionTag": "單位換算錯誤 (km/h ↔ m/s)" }
    },
    "relatedQs": ["ch5_q41", "ch5_q55"]
  },
  "ch5_q34": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2001 Paper II - 2 (PDF Q37)",
    "title": "去程 1 m s⁻¹、回程 2 m s⁻¹ 的平均速率",
    "topic": "Displacement, Velocity & Acceleration (位移、速度與加速度概念)",
    "subtopic": "距離／位移與速率／速度",
    "type": "計算",
    "skills": ["公式計算", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 40,
    "focus": "設單程距離 10 m：t₁ = 10 s、t₂ = 5 s；平均速率 = (10+10) / (10+5) = 1.33 m s⁻¹。",
    "trap": "切勿把兩段速率直接相加除 2 得 1.50 m s⁻¹ (D)；亦不可因回到原點就選 0 (A)。",
    "distractors": {
      "A": { "reason": "0 是全程「平均速度」，題目問的是「平均速率（average speed）」。", "misconceptionTag": "混淆標量與向量 (距離/位移、速率/速度)" },
      "B": { "reason": "分子誤用了單程距離 10 m（10/15 = 0.67）。", "misconceptionTag": "混淆標量與向量 (距離/位移、速率/速度)" },
      "D": { "reason": "誤把兩段速率直接算術平均 (1 + 2)/2 = 1.50（因兩段耗時不同，不能直接平均）。", "misconceptionTag": "誤把各段速率直接平均" }
    },
    "relatedQs": ["ch5_q19", "ch5_q40", "ch5_q56"]
  },
  "ch5_q35": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2001 Paper II - 1 (PDF Q38)",
    "title": "距離–時間負斜率直線圖判讀",
    "topic": "Motion Graphs (運動圖像分析)",
    "subtopic": "s–t 位移／距離–時間圖",
    "type": "圖像",
    "skills": ["圖像面積與斜率判讀", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "與定點 P 的距離線性遞減，表示車正「朝 P 點勻速駛近」(B)。",
    "trap": "斜率恆定代表等速率（a = 0，淨力 = 0），並非減速。",
    "distractors": {
      "A": { "reason": "負斜率「直線」代表速率恆定，只是距離 P 點越來越近。", "misconceptionTag": "s–t 圖與 v–t 圖斜率意義混淆" },
      "C": { "reason": "勻速運動沒有加速度，淨力為零。", "misconceptionTag": "加速度與速度概念混淆" },
      "D": { "reason": "距離–時間圖下面的面積沒有物理意義（v–t 圖面積才是位移）。", "misconceptionTag": "s–t 圖與 v–t 圖斜率意義混淆" }
    },
    "relatedQs": ["ch5_q18", "ch5_q36", "ch5_q58"]
  },
  "ch5_q36": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2002 Paper II - 1 (PDF Q39)",
    "title": "兩玩具車 P 與 Q 的 s–t 圖比較",
    "topic": "Motion Graphs (運動圖像分析)",
    "subtopic": "s–t 位移／距離–時間圖",
    "type": "圖像",
    "skills": ["多項陳述判斷", "圖像面積與斜率判讀"],
    "difficulty": "易",
    "estTimeSec": 35,
    "focus": "20 m 處 P 的時間較短 (1)；t = 5 s 前 Q 領先，5 s 時兩線相交代表 P 正在超越 Q (2)。",
    "trap": "前 5 s 兩車走過相同距離（交點），故平均速率相等（(3) 錯）。",
    "distractors": {
      "B": { "reason": "前 5 s 內兩車位移相同，故平均速率「相等」，且漏選 (2)。", "misconceptionTag": "誤把斜率高低與平均速率混淆" },
      "C": { "reason": "漏選 (1) 且誤判 (3) 平均速率較小。", "misconceptionTag": "誤把斜率高低與平均速率混淆" },
      "D": { "reason": "前 5 s 兩車抵達相同位置，平均速率應相等而非 P 較小。", "misconceptionTag": "誤把斜率高低與平均速率混淆" }
    },
    "relatedQs": ["ch5_q35", "ch5_q42", "ch5_q53"]
  },
  "ch5_q37": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2002 Paper II - 3 (PDF Q40)",
    "title": "上升氣球斷線後石塊的 v–t 圖",
    "topic": "Motion Graphs (運動圖像分析)",
    "subtopic": "a–t、s–t²、v²–s 與圖像轉換",
    "type": "圖像",
    "skills": ["圖像面積與斜率判讀", "概念辨析"],
    "difficulty": "中",
    "estTimeSec": 35,
    "focus": "斷線瞬間石塊保有氣球向上的正初速 (v > 0)，之後全程以恆定加速度 −g 變化，故為由正軸開始向下的斜直線 (C)。",
    "trap": "切勿誤選從原點出發 (A) 或先加速上升再下降 (D)。",
    "distractors": {
      "A": { "reason": "忽略了石塊在斷線瞬間仍擁有氣球原本向上的正初速。", "misconceptionTag": "忽略斷線／脫離時的初速度" },
      "B": { "reason": "重力向下，斜率應為負值且速度應持續下降。", "misconceptionTag": "誤以為上拋加速度方向隨運動改變" },
      "D": { "reason": "斷線後不再受氣球拉升，加速度恆為 −g，不會再向上加速。", "misconceptionTag": "誤以為上拋加速度方向隨運動改變" }
    },
    "relatedQs": ["ch5_q13", "ch5_q60"]
  },
  "ch5_q38": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2003 Paper II - 1 (PDF Q41)",
    "title": "v–t 圖陰影面積所代表的物理量",
    "topic": "Motion Graphs (運動圖像分析)",
    "subtopic": "v–t 速度–時間圖與面積／斜率",
    "type": "圖像",
    "skills": ["概念辨析"],
    "difficulty": "易",
    "estTimeSec": 15,
    "focus": "速度–時間（v–t）圖線與時間軸之間的面積代表「位移（displacement）」。",
    "trap": "基礎定義題，勿與斜率（加速度）混淆。",
    "distractors": {
      "A": { "reason": "v–t 圖面積單位為 (m s⁻¹)(s) = m，並非能量。", "misconceptionTag": "圖像面積或斜率判讀錯誤" },
      "B": { "reason": "動量需乘以質量，v–t 圖面積代表位移。", "misconceptionTag": "圖像面積或斜率判讀錯誤" },
      "C": { "reason": "加速度是 v–t 圖的「斜率」，面積才是位移。", "misconceptionTag": "圖像面積或斜率判讀錯誤" }
    },
    "relatedQs": ["ch5_q04", "ch5_q39"]
  },
  "ch5_q39": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2003 Paper II - 2 (PDF Q42)",
    "title": "折返運動 v–t 圖的極遠點與起點判斷",
    "topic": "Motion Graphs (運動圖像分析)",
    "subtopic": "v–t 速度–時間圖與面積／斜率",
    "type": "圖像",
    "skills": ["多項陳述判斷", "圖像面積與斜率判讀"],
    "difficulty": "中",
    "estTimeSec": 40,
    "focus": "t₁ 時 v 由正轉負代表折返 (1)，此時正向累積位移達最大（最遠離起點）(2)。",
    "trap": "t₂ 時負向面積明顯小於正向面積，汽車尚未回到起點（(3) 錯）。",
    "distractors": {
      "B": { "reason": "兩塊面積明顯不相等，t₂ 時並未回到起點；且漏選 (2)。", "misconceptionTag": "v–t 圖總路程與淨位移混淆" },
      "C": { "reason": "t₁ 過後速度轉負代表折返；且 t₂ 時淨位移不為零。", "misconceptionTag": "v–t 圖總路程與淨位移混淆" },
      "D": { "reason": "必須等到正負面積完全相等時，才會返回起點。", "misconceptionTag": "v–t 圖總路程與淨位移混淆" }
    },
    "relatedQs": ["ch5_q17", "ch5_q20", "ch5_q25"]
  },
  "ch5_q40": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2003 Paper II - 3 (PDF Q43)",
    "title": "汽車沿半徑 30 m 圓形軌道跑一圈平均速率",
    "topic": "Displacement, Velocity & Acceleration (位移、速度與加速度概念)",
    "subtopic": "距離／位移與速率／速度",
    "type": "計算",
    "skills": ["公式計算", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "圓周 d = 2π(30) = 188.5 m；平均速率 = 188.5 / 15 ≈ 12.6 m s⁻¹。",
    "trap": "問的是「average speed（平均速率）」，非 0（0 是平均速度）。",
    "distractors": {
      "A": { "reason": "回到起點時「平均速度」才為 0，題目問的是「平均速率」。", "misconceptionTag": "混淆標量與向量 (距離/位移、速率/速度)" },
      "B": { "reason": "誤用半徑 30 m 除以 15 s = 2 m s⁻¹，而非圓周長 2πr。", "misconceptionTag": "半徑與直徑／圓周混淆" },
      "C": { "reason": "少乘了 2（誤用 πr/15 ≈ 6.3 m s⁻¹）。", "misconceptionTag": "半徑與直徑／圓周混淆" }
    },
    "relatedQs": ["ch5_q19", "ch5_q29", "ch5_q34"]
  },
  "ch5_q41": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2003 Paper II - 4 (PDF Q44)",
    "title": "飛機起飛最短跑道距離",
    "topic": "Equations of Motion (勻加速運動方程)",
    "subtopic": "u, v, a, s, t 公式計算與比例",
    "type": "計算",
    "skills": ["公式計算"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "由 v² = u² + 2as：60² = 0 + 2(2)s → s = 3600 / 4 = 900 m。",
    "trap": "記得公式是 2as（不是 4as 或 as）。",
    "distractors": {
      "A": { "reason": "多除以 2（算成 3600 / 8 = 450 m）。", "misconceptionTag": "運動方程代入錯誤" },
      "C": { "reason": "漏乘係數 2（只除以 a = 2 得 1800 m）。", "misconceptionTag": "運動方程代入錯誤" },
      "D": { "reason": "算出 v² = 3600 後忘記除以 2a。", "misconceptionTag": "運動方程代入錯誤" }
    },
    "relatedQs": ["ch5_q06", "ch5_q31", "ch5_q48"]
  },
  "ch5_q42": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2004 Paper II - 3 (PDF Q45)",
    "title": "兩學生 P 與 Q 跑步的 v–t 圖比較",
    "topic": "Motion Graphs (運動圖像分析)",
    "subtopic": "v–t 速度–時間圖與面積／斜率",
    "type": "圖像",
    "skills": ["多項陳述判斷", "圖像面積與斜率判讀"],
    "difficulty": "中",
    "estTimeSec": 45,
    "focus": "t₁ 之前 P 的面積明顯大於 Q，故平均速率較大 (1)。",
    "trap": "v–t 圖交點 t₁ 只代表「瞬時速度相等」，不代表「相遇（位移相同）」((2) 錯)！",
    "distractors": {
      "B": { "reason": "t₂ 時數格子面積仍是 P 大於 Q，故 P 仍領先 Q。", "misconceptionTag": "誤把 v–t 圖交點當成相遇點" },
      "C": { "reason": "v–t 圖交點 t₁ 只代表速度相同，不代表兩人在同一位置。", "misconceptionTag": "誤把 v–t 圖交點當成相遇點" },
      "D": { "reason": "同時誤判了 v–t 圖交點與面積比較的意義。", "misconceptionTag": "誤把 v–t 圖交點當成相遇點" }
    },
    "relatedQs": ["ch5_q36", "ch5_q45", "ch5_q53"]
  },
  "ch5_q43": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2005 Paper II - 1 (PDF Q46)",
    "title": "由煞車 v–t 圖讀出反應時間",
    "topic": "Motion Graphs (運動圖像分析)",
    "subtopic": "v–t 速度–時間圖與面積／斜率",
    "type": "圖像",
    "skills": ["圖像面積與斜率判讀"],
    "difficulty": "易",
    "estTimeSec": 20,
    "focus": "反應時間是司機看見事故至踩下煞車前（維持等速水平線）的時段：0.8 s。",
    "trap": "4.2 s（5.0 − 0.8）是煞車減速時間，5.0 s 是總停車時間。",
    "distractors": {
      "A": { "reason": "水平等速段長 0.8 s，反應時間不是 0。", "misconceptionTag": "反應時間與煞車時間混淆" },
      "C": { "reason": "4.2 s 是踩煞車後的減速時間（5.0 − 0.8）。", "misconceptionTag": "反應時間與煞車時間混淆" },
      "D": { "reason": "5.0 s 是總停車時間（反應時間＋減速時間）。", "misconceptionTag": "反應時間與煞車時間混淆" }
    },
    "relatedQs": ["ch5_q44", "ch5_q54"]
  },
  "ch5_q44": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2005 Paper II - 2 (PDF Q47)",
    "title": "由煞車 v–t 圖求總停車距離",
    "topic": "Motion Graphs (運動圖像分析)",
    "subtopic": "v–t 速度–時間圖與面積／斜率",
    "type": "圖像",
    "skills": ["圖像面積與斜率判讀", "公式計算"],
    "difficulty": "易",
    "estTimeSec": 35,
    "focus": "總距離＝梯形面積 = ½(5.0 + 0.8) × 14 = 40.6 m。",
    "trap": "別忘記加上反應時間 0.8 s 內的矩形距離（11.2 m）。",
    "distractors": {
      "A": { "reason": "29.4 m 只是煞車減速段三角形面積（½×4.2×14），漏加反應距離 11.2 m。", "misconceptionTag": "反應時間與煞車時間混淆" },
      "C": { "reason": "梯形上底數值算錯（可能用 1.6 + 5.0）。", "misconceptionTag": "圖像面積或斜率判讀錯誤" },
      "D": { "reason": "面積公式忘記除以 2。", "misconceptionTag": "圖像面積或斜率判讀錯誤" }
    },
    "relatedQs": ["ch5_q04", "ch5_q43", "ch5_q54"]
  },
  "ch5_q45": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2006 Paper II - 1 (PDF Q48)",
    "title": "兩車同時出發至 T 時的平均加速度比較",
    "topic": "Motion Graphs (運動圖像分析)",
    "subtopic": "v–t 速度–時間圖與面積／斜率",
    "type": "圖像",
    "skills": ["多項陳述判斷", "圖像面積與斜率判讀"],
    "difficulty": "中",
    "estTimeSec": 40,
    "focus": "0 至 T 期間兩車初速同為 0、終速同為 v，故平均加速度 (v−u)/T 必相等 (2)。",
    "trap": "A 下方面積明顯大於 B，故位移 (3) 與平均速度 (1) 均不同。",
    "distractors": {
      "A": { "reason": "A 的面積大於 B，故位移與平均速度皆不相等。", "misconceptionTag": "圖像面積或斜率判讀錯誤" },
      "C": { "reason": "從圖明顯可見兩條曲線下面積不同，位移並不相等。", "misconceptionTag": "圖像面積或斜率判讀錯誤" },
      "D": { "reason": "位移等於面積，A 與 B 面積不同。", "misconceptionTag": "圖像面積或斜率判讀錯誤" }
    },
    "relatedQs": ["ch5_q42", "ch5_q53"]
  },
  "ch5_q46": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2006 Paper II - 28 (PDF Q49)",
    "title": "勻加速運動：時間中點 v₁ vs 位移中點 v₂",
    "topic": "Equations of Motion (勻加速運動方程)",
    "subtopic": "u, v, a, s, t 公式計算與比例",
    "type": "概念",
    "skills": ["圖像面積與斜率判讀", "概念辨析"],
    "difficulty": "難",
    "estTimeSec": 45,
    "focus": "勻加速前半程速度較慢，故走到位移一半所需時間必超過 t/2；因持續加速，v₁ 永遠小於 v₂ (A)。",
    "trap": "也可以代數比較：v₁ = (u+v)/2，v₂ = √[(u²+v²)/2]，必有 v₂ > v₁（與初速無關）。",
    "distractors": {
      "B": { "reason": "勻加速前半段較慢，故到達中點時刻晚於 ½t，v₂ 應大於 v₁。", "misconceptionTag": "混淆時間中點速度與位移中點速度" },
      "C": { "reason": "只有在勻速（a = 0）時兩者才相等；勻加速時 v₂ > v₁。", "misconceptionTag": "混淆時間中點速度與位移中點速度" },
      "D": { "reason": "只要為正勻加速，任何初速下皆恆有 v₁ < v₂。", "misconceptionTag": "混淆時間中點速度與位移中點速度" }
    },
    "relatedQs": ["ch5_q18", "ch5_q28"]
  },
  "ch5_q47": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2006 Paper II - 7 (PDF Q50)",
    "title": "地球與月球自由落體 v–t 圖比較",
    "topic": "Motion Graphs (運動圖像分析)",
    "subtopic": "a–t、s–t²、v²–s 與圖像轉換",
    "type": "圖像",
    "skills": ["圖像面積與斜率判讀"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "月球重力加速度較小，故斜率較平緩，且兩者皆由靜止（原點）開始 → 圖 C。",
    "trap": "由靜止釋放的線條必通過原點 (0, 0)。",
    "distractors": {
      "A": { "reason": "水平直線代表等速（無加速度），與自由落體不符。", "misconceptionTag": "圖像面積或斜率判讀錯誤" },
      "B": { "reason": "既未通過原點，且把月球斜率畫得比地球更陡。", "misconceptionTag": "圖像面積或斜率判讀錯誤" },
      "D": { "reason": "地球重力加速度較大，地球的斜率應比月球陡。", "misconceptionTag": "圖像面積或斜率判讀錯誤" }
    },
    "relatedQs": ["ch5_q05", "ch5_q14", "ch5_q60"]
  },
  "ch5_q48": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2007 Paper II - 1 (PDF Q51)",
    "title": "單車 9.77 s 騎完 100 m 的加速度",
    "topic": "Equations of Motion (勻加速運動方程)",
    "subtopic": "u, v, a, s, t 公式計算與比例",
    "type": "計算",
    "skills": ["公式計算"],
    "difficulty": "易",
    "estTimeSec": 35,
    "focus": "s = ut + ½at² → 100 = 0 + ½a(9.77)² → a ≈ 2.10 m s⁻²。",
    "trap": "記得要乘 2（除 ½）及把時間 9.77 平方。",
    "distractors": {
      "A": { "reason": "忘記係數 ½（直接算 100 / 9.77² = 1.05 m s⁻²）。", "misconceptionTag": "運動方程代入錯誤" },
      "C": { "reason": "忘記把時間 9.77 平方（只算 100 / 9.77 = 10.2 m s⁻¹，那是平均速率）。", "misconceptionTag": "運動方程代入錯誤" },
      "D": { "reason": "既忘記平方時間，又多乘了 2（算出末速 20.5 m s⁻¹）。", "misconceptionTag": "運動方程代入錯誤" }
    },
    "relatedQs": ["ch5_q01", "ch5_q41"]
  },
  "ch5_q49": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2007 (PDF Q52)",
    "title": "分段 s–t 折線圖轉成 v–t 圖",
    "topic": "Motion Graphs (運動圖像分析)",
    "subtopic": "s–t 位移／距離–時間圖",
    "type": "圖像",
    "skills": ["圖像面積與斜率判讀"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "s–t 圖三段斜率分別為「陡正→0→緩正」，對應 v–t 圖為「高正水平線→0→低正水平線」(D)。",
    "trap": "s–t 圖斜直線對應 v–t 圖的「水平線」，不是斜線 (A, B)。",
    "distractors": {
      "A": { "reason": "誤把斜直線的斜率畫成變動速度。", "misconceptionTag": "s–t 圖與 v–t 圖斜率意義混淆" },
      "B": { "reason": "誤把等速直線段畫成加速斜線。", "misconceptionTag": "s–t 圖與 v–t 圖斜率意義混淆" },
      "C": { "reason": "最後一段斜率明顯小於第一段，故速度應較低而非較高。", "misconceptionTag": "圖像面積或斜率判讀錯誤" }
    },
    "relatedQs": ["ch5_q23", "ch5_q32"]
  },
  "ch5_q50": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2007 (PDF Q53)",
    "title": "具截距 v²–s 圖求加速度",
    "topic": "Motion Graphs (運動圖像分析)",
    "subtopic": "a–t、s–t²、v²–s 與圖像轉換",
    "type": "圖像",
    "skills": ["圖像面積與斜率判讀", "公式計算"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "s = 0 時 u² = 1，s = 1 時 v² = 2；2 = 1 + 2a(1) → a = 0.5 m s⁻²。",
    "trap": "圖線不通過原點，計算斜率必須先減去截距 1。",
    "distractors": {
      "B": { "reason": "斜率 = (2−1)/1 = 1 = 2a，忘記除以 2 才得 a。", "misconceptionTag": "s–t²／v²–s 圖斜率係數錯誤" },
      "C": { "reason": "可能忘記減截距或除錯係數。", "misconceptionTag": "s–t²／v²–s 圖斜率係數錯誤" },
      "D": { "reason": "直接讀了縱軸值 2 當作加速度。", "misconceptionTag": "s–t²／v²–s 圖斜率係數錯誤" }
    },
    "relatedQs": ["ch5_q10", "ch5_q15"]
  },
  "ch5_q51": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2008 (PDF Q54)",
    "title": "魚躍出水面 0.5 m 的初速",
    "topic": "Free Fall & Vertical Motion (自由落體與鉛直運動)",
    "subtopic": "自由落體與鉛直上拋計算／概念",
    "type": "計算",
    "skills": ["公式計算"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "0² = u² + 2(−9.81)(0.5) → u = √9.81 ≈ 3.13 m s⁻¹。",
    "trap": "記得最後要開平方根！",
    "distractors": {
      "B": { "reason": "多乘了 2（算出 √(2×9.81) = 4.43 m s⁻¹）。", "misconceptionTag": "運動方程代入錯誤" },
      "C": { "reason": "可能誤代入 s = 2 m。", "misconceptionTag": "運動方程代入錯誤" },
      "D": { "reason": "算出 u² = 9.81 後忘記開平方根。", "misconceptionTag": "運動方程代入錯誤" }
    },
    "relatedQs": ["ch5_q02", "ch5_q41"]
  },
  "ch5_q52": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2008 (PDF Q55)",
    "title": "令自由落體頻閃位置變密的條件",
    "topic": "Free Fall & Vertical Motion (自由落體與鉛直運動)",
    "subtopic": "自由落體與鉛直上拋計算／概念",
    "type": "圖像",
    "skills": ["實驗與圖像判讀", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "圖 (b) 各點間距較小，因 s = ½gt²，表示使用較短的拍攝時間間隔 T (A)。",
    "trap": "忽略空氣阻力時，重力加速度 g 與石塊輕重無關 (C, D 皆無影響)。",
    "distractors": {
      "B": { "reason": "較長的時間間隔會令點與點之間距離「拉大」而非變密。", "misconceptionTag": "頻閃時間間隔或區間差計算錯誤" },
      "C": { "reason": "忽略空氣阻力時，下落加速度 g 與石塊質量無關。", "misconceptionTag": "誤以為重物自由落體加速較快" },
      "D": { "reason": "忽略空氣阻力時，下落加速度 g 與石塊質量無關。", "misconceptionTag": "誤以為重物自由落體加速較快" }
    },
    "relatedQs": ["ch5_q14", "ch5_q59"]
  },
  "ch5_q53": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2008 Paper II - 6 (PDF Q56)",
    "title": "汽車追上貨車的 v–t 圖面積比較",
    "topic": "Motion Graphs (運動圖像分析)",
    "subtopic": "v–t 速度–時間圖與面積／斜率",
    "type": "圖像",
    "skills": ["圖像面積與斜率判讀", "公式計算"],
    "difficulty": "中",
    "estTimeSec": 45,
    "focus": "t = 10 s：車面積 50 m、貨車 100 m（落後 50 m）；t = 20 s：兩車面積皆 200 m，汽車剛好追上 (D)。",
    "trap": "t = 10 s 的交點只是兩車速度相等，汽車這時還落後貨車 50 m！",
    "distractors": {
      "A": { "reason": "t = 10 s 時汽車位移 50 m、貨車 100 m，相差 50 m 而非 100 m。", "misconceptionTag": "圖像面積或斜率判讀錯誤" },
      "B": { "reason": "t = 10 s 的交點只代表兩車「速度相同」，此時汽車落後最多。", "misconceptionTag": "誤把 v–t 圖交點當成相遇點" },
      "C": { "reason": "t = 20 s 時車與貨車面積相等（皆為 200 m），剛好追上而非落後。", "misconceptionTag": "圖像面積或斜率判讀錯誤" }
    },
    "relatedQs": ["ch5_q36", "ch5_q42", "ch5_q45"]
  },
  "ch5_q54": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2009 Paper II - 5 (PDF Q57)",
    "title": "比較兩車 P 與 Q 煞車的 v–t 圖",
    "topic": "Motion Graphs (運動圖像分析)",
    "subtopic": "v–t 速度–時間圖與面積／斜率",
    "type": "圖像",
    "skills": ["多項陳述判斷", "圖像面積與斜率判讀"],
    "difficulty": "易",
    "estTimeSec": 35,
    "focus": "兩車水平等速段長度相同，表示兩人反應時間相同 (2)。",
    "trap": "P 初速較 Q 高 (1 錯)，且 P 面積明顯大於 Q，故總停車距離較長 (3 錯)。",
    "distractors": {
      "B": { "reason": "兩車下方面積明顯不同，故停車距離不相等。", "misconceptionTag": "圖像面積或斜率判讀錯誤" },
      "C": { "reason": "由縱軸可見 P 的初速約為 Q 的 2 倍，並非相等。", "misconceptionTag": "圖像面積或斜率判讀錯誤" },
      "D": { "reason": "P 的初速與總停車距離皆大於 Q。", "misconceptionTag": "圖像面積或斜率判讀錯誤" }
    },
    "relatedQs": ["ch5_q43", "ch5_q44"]
  },
  "ch5_q55": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2009 Paper II - 1 (PDF Q58)",
    "title": "50 km h⁻¹ 等速行駛 500 m 所需時間",
    "topic": "Displacement, Velocity & Acceleration (位移、速度與加速度概念)",
    "subtopic": "距離／位移與速率／速度",
    "type": "計算",
    "skills": ["公式計算", "單位與換算"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "v = 50/3.6 m s⁻¹；t = 500 / (50/3.6) = 36 s。",
    "trap": "切勿忘記把 km h⁻¹ 轉成 m s⁻¹（÷ 3.6）。",
    "distractors": {
      "A": { "reason": "單位換算錯誤（倒置了 50/500）。", "misconceptionTag": "單位換算錯誤 (km/h ↔ m/s)" },
      "B": { "reason": "忘記把 km h⁻¹ 換算成 m s⁻¹（直接用 500 / 50 = 10 s）。", "misconceptionTag": "單位換算錯誤 (km/h ↔ m/s)" },
      "D": { "reason": "小數點位數錯誤（多乘了 10）。", "misconceptionTag": "單位換算錯誤 (km/h ↔ m/s)" }
    },
    "relatedQs": ["ch5_q33"]
  },
  "ch5_q56": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2009 Paper II - 2 (PDF Q59)",
    "title": "三學生沿不同路徑從 X 到 Y（同耗時）",
    "topic": "Displacement, Velocity & Acceleration (位移、速度與加速度概念)",
    "subtopic": "距離／位移與速率／速度",
    "type": "概念",
    "skills": ["多項陳述判斷", "概念辨析"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "起終點相同，故三人「位移」相同 (1)；路徑長度不同，故距離與平均速率皆不同。",
    "trap": "距離取決於路徑長短，不取決於起終點。",
    "distractors": {
      "B": { "reason": "三條路徑彎曲程度不同，距離並不相等。", "misconceptionTag": "混淆標量與向量 (距離/位移、速率/速度)" },
      "C": { "reason": "同時間但距離不同，故平均速率並不相等。", "misconceptionTag": "混淆標量與向量 (距離/位移、速率/速度)" },
      "D": { "reason": "距離與平均速率皆隨路徑長度不同而異。", "misconceptionTag": "混淆標量與向量 (距離/位移、速率/速度)" }
    },
    "relatedQs": ["ch5_q19", "ch5_q24", "ch5_q27"]
  },
  "ch5_q57": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2009 Paper II - 28 (PDF Q60)",
    "title": "跳水者 v–t 圖求總距離與跳台高度",
    "topic": "Motion Graphs (運動圖像分析)",
    "subtopic": "v–t 速度–時間圖與面積／斜率",
    "type": "圖像",
    "skills": ["圖像面積與斜率判讀", "公式計算"],
    "difficulty": "難",
    "estTimeSec": 65,
    "focus": "上正面積 = ½(0.3)(3) = 0.45 m；下負面積 (0.3→1.6 s) = ½(1.3)(13) = 8.45 m；(1.6→2 s) = ½(0.4)(13) = 2.6 m。總距離 = 0.45+8.45+2.6 = 11.5 m；跳台高度 (0→1.6 s 淨位移) = |0.45−8.45| = 8 m。",
    "trap": "「跳台至水面高度」只算到入水點 t = 1.6 s（不可把水中減速段 1.6→2.0 s 算進去）！",
    "distractors": {
      "A": { "reason": "8.9 m 只加到 t = 1.6 s（入水點），漏加了水中減速到 Q 點的 2.6 m。", "misconceptionTag": "審題忽略起訖範圍" },
      "B": { "reason": "10.6 m 是總淨位移（含水中深度 2.6 m），非水面高度 8 m。", "misconceptionTag": "v–t 圖總路程與淨位移混淆" },
      "D": { "reason": "10.6 m 把水下深度 2.6 m 也算進跳台高度了（跳台高度只算至 t = 1.6 s）。", "misconceptionTag": "v–t 圖總路程與淨位移混淆" }
    },
    "relatedQs": ["ch5_q20", "ch5_q25"]
  },
  "ch5_q58": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2010 Paper II - 1 (PDF Q61)",
    "title": "等邊三角形步行距離–時間圖",
    "topic": "Motion Graphs (運動圖像分析)",
    "subtopic": "s–t 位移／距離–時間圖",
    "type": "圖像",
    "skills": ["圖像面積與斜率判讀"],
    "difficulty": "易",
    "estTimeSec": 30,
    "focus": "總距離持續累積遞增；XY (10s) 與 ZX (10s) 速率相同斜率較陡；YZ (20s) 較慢斜率較緩 → 圖 C。",
    "trap": "這是「Distance–time」圖，距離隨時間只會增加不會跳階 (A) 或保持水平 (B)。",
    "distractors": {
      "A": { "reason": "距離不能瞬間跳升又停住不動。", "misconceptionTag": "s–t 圖與 v–t 圖斜率意義混淆" },
      "B": { "reason": "YZ 段仍在行進中，距離應持續增加（斜率較緩），非水平。", "misconceptionTag": "s–t 圖與 v–t 圖斜率意義混淆" },
      "D": { "reason": "三段耗時不同（10 s, 20 s, 10 s），速率不相等，不應為單一直線。", "misconceptionTag": "圖像面積或斜率判讀錯誤" }
    },
    "relatedQs": ["ch5_q35", "ch5_q49"]
  },
  "ch5_q59": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2011 (PDF Q62)",
    "title": "質量加倍自由落體的落地時間",
    "topic": "Free Fall & Vertical Motion (自由落體與鉛直運動)",
    "subtopic": "自由落體與鉛直上拋計算／概念",
    "type": "概念",
    "skills": ["概念辨析", "比例與比較"],
    "difficulty": "易",
    "estTimeSec": 20,
    "focus": "忽略空氣阻力時，g 與質量無關，故從同高度靜止釋放的 2m 物體落地時間依然為 t (C)。",
    "trap": "切勿誤用「重物跌較快」的日常直覺。",
    "distractors": {
      "A": { "reason": "自由落體加速度 g 與質量無關，不會除以 √2。", "misconceptionTag": "誤以為重物自由落體加速較快" },
      "B": { "reason": "質量加倍不會令落地時間減半。", "misconceptionTag": "誤以為重物自由落體加速較快" },
      "D": { "reason": "落地時間與質量無關，不會乘以 √2。", "misconceptionTag": "誤以為重物自由落體加速較快" }
    },
    "relatedQs": ["ch5_q14", "ch5_q52"]
  },
  "ch5_q60": {
    "part": "HKCE 歷屆試題",
    "source": "HKCE 2011 (PDF Q63)",
    "title": "提高上拋初速後的 v–t 圖變化",
    "topic": "Motion Graphs (運動圖像分析)",
    "subtopic": "a–t、s–t²、v²–s 與圖像轉換",
    "type": "圖像",
    "skills": ["圖像面積與斜率判讀"],
    "difficulty": "易",
    "estTimeSec": 25,
    "focus": "斜率代表重力加速度 −g，不受初速影響，故虛線應「縱軸截距較高且與原線平行」(A)。",
    "trap": "上升至最高點時間會變長（橫軸截距右移），但斜率保持不變。",
    "distractors": {
      "B": { "reason": "重力加速度 g 不隨初速改變，兩條線必須平行而非交會。", "misconceptionTag": "誤以為上拋加速度隨初速改變" },
      "C": { "reason": "斜率應維持 −g 不變，不應變緩。", "misconceptionTag": "誤以為上拋加速度隨初速改變" },
      "D": { "reason": "提高初速後到達最高點（v = 0）的時間會變長，不應與原線交於橫軸。", "misconceptionTag": "誤以為上拋加速度隨初速改變" }
    },
    "relatedQs": ["ch5_q21", "ch5_q37", "ch5_q47"]
  }
});