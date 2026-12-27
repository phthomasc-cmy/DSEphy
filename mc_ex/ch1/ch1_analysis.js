window.CHAPTER_ANALYSIS = window.CHAPTER_ANALYSIS || {};

window.CHAPTER_ANALYSIS["1"] = {
  "schemaVersion": "1.0",
  "chapter": "1",
  "chapterTitle": "Chapter 1 Temperature and Heat",
  "overview": "這份練習（Q1–Q41）涵蓋溫度與溫標校正、內能／熱／溫度的核心概念區辨、熱容量（C）與比熱容（c）的公式計算與圖像斜率判讀，以及量熱實驗、熱混合與能量損耗分析。Part A（Q1–Q31）為 HKCE 歷屆公開試題；Part B（Q32–Q41）為補充練習。",
  "defaultTargetTimeSec": 50,
  "masteryThresholds": {
    "strong": 80,
    "mid": 50
  },
  "summaryPoints": [
    {
      "label": "線性溫標萬用公式",
      "text": "θ / 100 = (x − x₀) / (x₁₀₀ − x₀)；若測溫物理量隨溫度下降（如熱敏電阻），分母與分子會同時為負，切勿把 0°C 與 100°C 的讀數位置倒置。",
      "relatedQs": ["ch1_q01", "ch1_q36", "ch1_q37", "ch1_q41"]
    },
    {
      "label": "三者概念切勿混淆：內能 vs 熱 vs 溫度",
      "text": "溫度反映分子平均動能（決定熱流方向與熱平衡）；內能是分子總動能＋總勢能（受質量、溫度、物態影響）；熱是因溫差而「轉移中」的能量，而非儲存於物體內的量。",
      "relatedQs": ["ch1_q11", "ch1_q16", "ch1_q18", "ch1_q23", "ch1_q26", "ch1_q28", "ch1_q29", "ch1_q34"]
    },
    {
      "label": "熱容量 C vs 比熱容 c",
      "text": "C = mc（依賴質量與物料，與形狀／溫度無關）；c 是物料固有特性（與質量、容器、形狀無關，但不同物態的 c 不同）。",
      "relatedQs": ["ch1_q03", "ch1_q04", "ch1_q30", "ch1_q31", "ch1_q33"]
    },
    {
      "label": "E = Pt = mcΔT 計算防呆",
      "text": "溫差 ΔT 的 °C 與 K 數值相同（不可加 273）；時間記得由分鐘換成秒；必須用「終溫 − 初溫」計算 ΔT。",
      "relatedQs": ["ch1_q05", "ch1_q06", "ch1_q08", "ch1_q14", "ch1_q15", "ch1_q24", "ch1_q27"]
    },
    {
      "label": "圖像斜率速判法則",
      "text": "E–T 圖斜率 = mc ∝ c（越陡 c 越大）；定功率 T–t 圖斜率 = P/(mc) = P/C（越陡 C 越小；同質量時 c 越小）。",
      "relatedQs": ["ch1_q17", "ch1_q25", "ch1_q30"]
    },
    {
      "label": "量熱實驗常見誤差",
      "text": "關掉電熱器後因餘熱仍會繼續傳熱，應等溫度升至最高穩定值才讀數；混合法中熱水附著金屬塊會令實驗測得的 c 偏高，而散失至環境或被杯吸收則令結果偏低。",
      "relatedQs": ["ch1_q07", "ch1_q13", "ch1_q21", "ch1_q22"]
    }
  ],
  "questions": {
    "ch1_q01": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1980 Paper II - 15",
      "title": "水銀溫度計線性溫標計算",
      "topic": "Temperature & Thermometers (溫度與溫度計)",
      "subtopic": "線性溫標與校正計算",
      "type": "計算",
      "skills": ["公式計算"],
      "difficulty": "易",
      "estTimeSec": 40,
      "focus": "利用線性比例公式 θ / 100 = (l − l₀) / (l₁₀₀ − l₀)，代入 l₀ = 2 cm、l₁₀₀ = 22 cm、l = 11 cm，得出 θ = 45°C。",
      "trap": "必須先減去 0°C 時的起始長度 2 cm（總間距是 20 cm，而非 22 cm）。",
      "distractors": {
        "A": { "reason": "比例計算或減去基準長度時出現算術誤差。", "misconceptionTag": "溫標比例計算錯誤" },
        "C": { "reason": "直接用 11 / 22 × 100 = 50°C，忘記減去 0°C 時的長度 2 cm。", "misconceptionTag": "溫標比例計算錯誤" },
        "D": { "reason": "分母減對了 20 cm，但分子忘記減去 2 cm（11 / 20 × 100 = 55°C）。", "misconceptionTag": "溫標比例計算錯誤" }
      },
      "relatedQs": ["ch1_q36", "ch1_q37", "ch1_q41"]
    },
    "ch1_q02": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1984 Paper II - 13",
      "title": "等量加熱比較最小比熱容",
      "topic": "Heat Capacity & Specific Heat Capacity (熱容量與比熱容)",
      "subtopic": "E = Pt = mcΔT 計算與比較",
      "type": "計算",
      "skills": ["比例與比較", "公式計算"],
      "difficulty": "易",
      "estTimeSec": 40,
      "focus": "由 c = E / (mΔT) 可知，等量熱能下最小 c 對應最大 m × ΔT 乘積（S：5.0 × 3 = 15 最大）。",
      "trap": "不要只看溫升 ΔT 最大（P）或質量 m 最大（S）就直接猜，一定要算乘積 m × ΔT。",
      "distractors": {
        "A": { "reason": "只看了溫升 ΔT 最大，忽略了 P 的質量較小（mΔT = 12.5 < 15）。", "misconceptionTag": "E = mcΔT 移項或乘除錯誤" },
        "B": { "reason": "Q 的 mΔT = 12 為四者最小，反而是比熱容最大的物質。", "misconceptionTag": "E = mcΔT 移項或乘除錯誤" },
        "C": { "reason": "R 的 mΔT = 13.5 仍小於 S 的 15。", "misconceptionTag": "E = mcΔT 移項或乘除錯誤" }
      },
      "relatedQs": ["ch1_q10", "ch1_q19", "ch1_q31"]
    },
    "ch1_q03": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1986 Paper II - 16",
      "title": "影響物體熱容量的因素",
      "topic": "Heat Capacity & Specific Heat Capacity (熱容量與比熱容)",
      "subtopic": "C 與 c 概念及生活應用",
      "type": "概念",
      "skills": ["多項陳述判斷", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "熱容量 C = mc，取決於物料（決定 c）和質量（m），與物體形狀無關。",
      "trap": "不要把熱容量 C 與需要考慮表面積的散熱速率混淆，形狀不影響 C。",
      "distractors": {
        "A": { "reason": "漏選質量 m（比熱容 c 才與質量無關，熱容量 C 與質量成正比）。", "misconceptionTag": "混淆熱容量 C 與比熱容 c" },
        "B": { "reason": "形狀不影響熱容量，且漏選了物料與質量。", "misconceptionTag": "誤以為比熱容／熱容量隨形狀／容器／溫度改變" },
        "D": { "reason": "漏選物料，且誤以為形狀會改變熱容量。", "misconceptionTag": "誤以為比熱容／熱容量隨形狀／容器／溫度改變" }
      },
      "relatedQs": ["ch1_q04", "ch1_q33"]
    },
    "ch1_q04": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1987 Paper II - 25",
      "title": "比較不同對物體的比熱容",
      "topic": "Heat Capacity & Specific Heat Capacity (熱容量與比熱容)",
      "subtopic": "C 與 c 概念及生活應用",
      "type": "概念",
      "skills": ["概念辨析"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "比熱容 c 只取決於物質種類與物態；同物質不同狀態（液態萘 vs 固態萘）具有不同比熱容。",
      "trap": "質量、容器材質及溫度不同，均不會改變同種液體的比熱容 c。",
      "distractors": {
        "A": { "reason": "質量只改變熱容量 C，不改變比熱容 c。", "misconceptionTag": "混淆熱容量 C 與比熱容 c" },
        "C": { "reason": "比熱容是物質本身性質，與所盛載的容器無關。", "misconceptionTag": "誤以為比熱容／熱容量隨形狀／容器／溫度改變" },
        "D": { "reason": "在一般情況下，同狀態的水在不同溫度可視為具有相同比熱容。", "misconceptionTag": "誤以為比熱容／熱容量隨形狀／容器／溫度改變" }
      },
      "relatedQs": ["ch1_q03", "ch1_q33"]
    },
    "ch1_q05": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1988 Paper II - 12",
      "title": "由溫度–時間圖求液體比熱容",
      "topic": "Heat Capacity & Specific Heat Capacity (熱容量與比熱容)",
      "subtopic": "加熱曲線與圖像斜率判讀",
      "type": "圖像",
      "skills": ["圖像斜率判讀", "公式計算"],
      "difficulty": "易",
      "estTimeSec": 45,
      "focus": "由 Pt = mcΔT，代入 P = 500 W、t = 20 s、m = 1 kg、ΔT = 60 − 20 = 40°C，得 c = 250 J kg⁻¹ °C⁻¹。",
      "trap": "注意縱軸初溫是 20°C（不是 0°C），因此 ΔT = 40°C。",
      "distractors": {
        "A": { "reason": "把公式上下倒置或小數點出錯。", "misconceptionTag": "E = mcΔT 移項或乘除錯誤" },
        "C": { "reason": "可能誤代了水的比熱容數字或讀錯圖上數值。", "misconceptionTag": "E = mcΔT 移項或乘除錯誤" },
        "D": { "reason": "可能把 ΔT 或 t 少算了一位小數／乘錯 10 倍。", "misconceptionTag": "E = mcΔT 移項或乘除錯誤" }
      },
      "relatedQs": ["ch1_q15", "ch1_q25", "ch1_q30"]
    },
    "ch1_q06": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1989 Paper II - 20",
      "title": "計算電熱器輸出功率",
      "topic": "Heat Capacity & Specific Heat Capacity (熱容量與比熱容)",
      "subtopic": "E = Pt = mcΔT 計算與比較",
      "type": "計算",
      "skills": ["公式計算", "單位與換算"],
      "difficulty": "易",
      "estTimeSec": 45,
      "focus": "由 Pt = mcΔT，代入 m = 0.5 kg、c = 4000、ΔT = 70 − 10 = 60°C、t = 100 s，得 P = 1200 W。",
      "trap": "必須先計算溫差 ΔT = 70 − 10 = 60°C，並除以時間 t = 100 s。",
      "distractors": {
        "A": { "reason": "可能忘記乘上溫差 60°C 或多除了 6。", "misconceptionTag": "E = mcΔT 移項或乘除錯誤" },
        "C": { "reason": "直接用了終溫 70°C 當作溫差，忘記減去初溫 10°C（0.5×4000×70/100 = 1400 W）。", "misconceptionTag": "忽略初始溫度／溫差計算錯誤" },
        "D": { "reason": "算出總能量後少除一個 10（小數點位數錯誤）。", "misconceptionTag": "E = mcΔT 移項或乘除錯誤" }
      },
      "relatedQs": ["ch1_q14", "ch1_q24", "ch1_q27"]
    },
    "ch1_q07": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1992 Paper II - 20",
      "title": "電熱器關機後的水溫變化圖",
      "topic": "Experiments, Mixtures & Energy Loss (實驗、混合與能量損耗)",
      "subtopic": "比熱容實驗步驟與誤差分析",
      "type": "圖像",
      "skills": ["圖像斜率判讀", "實驗與誤差分析"],
      "difficulty": "中",
      "estTimeSec": 50,
      "focus": "t = 300 s 關機後，電熱器仍有餘熱會繼續傳熱給水，水溫會再短暫上升；之後逐漸散熱降回室溫（圖 D）。",
      "trap": "不可誤以為關機瞬間溫度立即停止上升或一直維持高溫不降。",
      "distractors": {
        "A": { "reason": "誤以為關機後溫度會一直保持在最高值，忽略向環境散熱冷卻。", "misconceptionTag": "實驗餘熱與熱量散失判斷錯誤" },
        "B": { "reason": "忽略了電熱器關機後餘熱仍會令水溫短暫上升，且冷卻幅度判讀錯誤。", "misconceptionTag": "實驗餘熱與熱量散失判斷錯誤" },
        "C": { "reason": "有考慮餘熱短暫上升，但忽略了最後水溫會降至室溫。", "misconceptionTag": "實驗餘熱與熱量散失判斷錯誤" }
      },
      "relatedQs": ["ch1_q13"]
    },
    "ch1_q08": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1993 Paper II - 18",
      "title": "比熱容的代數表達式（溫差陷阱）",
      "topic": "Heat Capacity & Specific Heat Capacity (熱容量與比熱容)",
      "subtopic": "E = Pt = mcΔT 計算與比較",
      "type": "計算",
      "skills": ["代數表達", "單位與換算"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "c = E / (mΔT) = 16500 / (64 × 0.5) J kg⁻¹ °C⁻¹。",
      "trap": "64°C 已是「溫升（rise in temperature）」，而且溫差 ΔT 的 °C 與 K 數值相等，切勿加 273。",
      "distractors": {
        "A": { "reason": "既把 m = 0.5 放錯分子，又誤把溫差 64°C 加了 273。", "misconceptionTag": "誤把溫差 ΔT 加 273 轉 Kelvin" },
        "B": { "reason": "公式移項錯誤，把溫差 ΔT = 64 誤放進分子。", "misconceptionTag": "E = mcΔT 移項或乘除錯誤" },
        "D": { "reason": "公式結構正確，但誤把溫差 64°C 加了 273 轉成絕對溫度。", "misconceptionTag": "誤把溫差 ΔT 加 273 轉 Kelvin" }
      },
      "relatedQs": ["ch1_q14", "ch1_q20"]
    },
    "ch1_q09": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1993 Paper II - 16",
      "title": "水作為汽車引擎冷卻劑的原因",
      "topic": "Heat Capacity & Specific Heat Capacity (熱容量與比熱容)",
      "subtopic": "C 與 c 概念及生活應用",
      "type": "概念",
      "skills": ["生活應用", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "水具有高比熱容，可以在自身溫度上升不多下吸收大量熱量，適合用作冷卻劑。",
      "trap": "水在汽車冷卻系統中循環降溫並非依靠汽化，所以不是高汽化比潛熱。",
      "distractors": {
        "A": { "reason": "高比熱容（而非低）才能吸收大量熱量而溫升較小。", "misconceptionTag": "E = mcΔT 移項或乘除錯誤" },
        "C": { "reason": "冷卻劑運作主要依賴比熱容，而非潛熱。", "misconceptionTag": "混淆比熱容與潛熱／其他物理量" },
        "D": { "reason": "冷卻劑在閉合管道中流動吸收熱量（不沸騰），關鍵特性是高比熱容。", "misconceptionTag": "混淆比熱容與潛熱／其他物理量" }
      },
      "relatedQs": ["ch1_q12", "ch1_q38"]
    },
    "ch1_q10": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1994 Paper II - 16",
      "title": "等量加熱比較最小溫升",
      "topic": "Heat Capacity & Specific Heat Capacity (熱容量與比熱容)",
      "subtopic": "E = Pt = mcΔT 計算與比較",
      "type": "計算",
      "skills": ["比例與比較", "公式計算"],
      "difficulty": "易",
      "estTimeSec": 40,
      "focus": "ΔT = E / (mc) ∝ 1 / (mc)；最小溫升對應最大熱容量 C = mc（R：3 × 2200 = 6600 最大）。",
      "trap": "不要單看 c 最大（P：4200）或質量 m 最大（S：4 kg），必須比較乘積 m × c。",
      "distractors": {
        "A": { "reason": "只看了比熱容 c 最大，忽略 P 的質量只有 1 kg（mc = 4200 < 6600）。", "misconceptionTag": "混淆熱容量 C 與比熱容 c" },
        "B": { "reason": "Q 的 mc = 4600，仍小於 R 的 6600。", "misconceptionTag": "E = mcΔT 移項或乘除錯誤" },
        "D": { "reason": "只看了質量最大，但 S 的 mc = 3600 反而最小（溫升最大）。", "misconceptionTag": "E = mcΔT 移項或乘除錯誤" }
      },
      "relatedQs": ["ch1_q02", "ch1_q19", "ch1_q31"]
    },
    "ch1_q11": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1995 Paper II - 18",
      "title": "「熱（Heat）」的物理定義",
      "topic": "Internal Energy, Heat & Temperature (內能、熱與溫度)",
      "subtopic": "內能、熱與溫度的定義",
      "type": "概念",
      "skills": ["多項陳述判斷", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "熱（heat）是因溫差而由一物體轉移至另一物體的能量過程；物體內儲存的總能量稱為內能（internal energy）。",
      "trap": "陳述 (1) 把「熱」說成物體內儲存的總能量，混淆了熱與內能的定義。",
      "distractors": {
        "A": { "reason": "物體內儲存的總能量是「內能」，不是「熱」。", "misconceptionTag": "內能／熱／溫度概念混淆" },
        "B": { "reason": "漏選 (3)：加熱物體時有能量轉移進入，內能必然增加。", "misconceptionTag": "內能／熱／溫度概念混淆" },
        "C": { "reason": "誤把「內能」的定義當成「熱」的定義，且漏選 (2)。", "misconceptionTag": "內能／熱／溫度概念混淆" }
      },
      "relatedQs": ["ch1_q16", "ch1_q26", "ch1_q34"]
    },
    "ch1_q12": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1996 Paper II - 18",
      "title": "水高比熱容的應用與自然現象",
      "topic": "Heat Capacity & Specific Heat Capacity (熱容量與比熱容)",
      "subtopic": "C 與 c 概念及生活應用",
      "type": "概念",
      "skills": ["多項陳述判斷", "生活應用"],
      "difficulty": "易",
      "estTimeSec": 40,
      "focus": "汽車冷卻劑、沿海溫差小於內陸、人體體溫變化緩慢，三者皆源於水的高比熱容。",
      "trap": "人體含大量水分，因此體溫隨外界劇變時變化較慢亦屬水高比熱容的效應。",
      "distractors": {
        "A": { "reason": "漏選 (1) 冷卻劑與 (3) 人體體溫穩定，三項皆與水的高比熱容有關。", "misconceptionTag": "生活實例辨認不全" },
        "B": { "reason": "漏選 (3)：人體含水量高，同樣受惠於水的高比熱容。", "misconceptionTag": "生活實例辨認不全" },
        "C": { "reason": "漏選 (2)：海洋比熱容大令沿海地區夏冬溫差較小。", "misconceptionTag": "生活實例辨認不全" }
      },
      "relatedQs": ["ch1_q09", "ch1_q38"]
    },
    "ch1_q13": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1997 Paper II - 19",
      "title": "提高液體比熱容實驗準確度的方法",
      "topic": "Experiments, Mixtures & Energy Loss (實驗、混合與能量損耗)",
      "subtopic": "比熱容實驗步驟與誤差分析",
      "type": "概念",
      "skills": ["多項陳述判斷", "實驗與誤差分析"],
      "difficulty": "中",
      "estTimeSec": 45,
      "focus": "加蓋減少熱量散失 (2) 與全程攪拌確保溫度均勻 (3) 均能提升準確度。",
      "trap": "關掉電源後電熱器仍有餘熱會繼續傳給液體，故不可「立即」讀數，應稍待最高終溫。",
      "distractors": {
        "A": { "reason": "關機後不可立即讀數（餘熱未散），且漏選 (2) 和 (3)。", "misconceptionTag": "實驗餘熱與熱量散失判斷錯誤" },
        "B": { "reason": "誤以為要立即關機讀數，且漏選了全程攪拌 (3)。", "misconceptionTag": "實驗餘熱與熱量散失判斷錯誤" },
        "D": { "reason": "關機後電熱器依然很熱，需稍等液體達最高終溫才讀取，不可立即讀數。", "misconceptionTag": "實驗餘熱與熱量散失判斷錯誤" }
      },
      "relatedQs": ["ch1_q07", "ch1_q20", "ch1_q22"]
    },
    "ch1_q14": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1997 Paper II - 20",
      "title": "加熱後液體終溫的代數表達式",
      "topic": "Heat Capacity & Specific Heat Capacity (熱容量與比熱容)",
      "subtopic": "E = Pt = mcΔT 計算與比較",
      "type": "計算",
      "skills": ["代數表達", "單位與換算"],
      "difficulty": "易",
      "estTimeSec": 45,
      "focus": "由 100 × (2 × 60) = 0.3 × 2000 × (T − 23)，得 T = (100×120)/(0.3×2000) + 23。",
      "trap": "時間 2 分鐘須換成 120 秒，且最後要「加上」初溫 23°C。",
      "distractors": {
        "B": { "reason": "時間未換成秒，且把公式移項與加初溫 23 全部搞錯。", "misconceptionTag": "時間單位未換成秒 (min→s)" },
        "C": { "reason": "質量 m = 0.3 移項錯誤，應放在分母而非分子。", "misconceptionTag": "E = mcΔT 移項或乘除錯誤" },
        "D": { "reason": "把 ΔT = E/(mc) 的分子與分母倒置了。", "misconceptionTag": "E = mcΔT 移項或乘除錯誤" }
      },
      "relatedQs": ["ch1_q06", "ch1_q08", "ch1_q20"]
    },
    "ch1_q15": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1998 Paper II - 21",
      "title": "由 T–t 圖求 2 kg 液體比熱容",
      "topic": "Heat Capacity & Specific Heat Capacity (熱容量與比熱容)",
      "subtopic": "加熱曲線與圖像斜率判讀",
      "type": "圖像",
      "skills": ["圖像斜率判讀", "公式計算", "單位與換算"],
      "difficulty": "易",
      "estTimeSec": 45,
      "focus": "由 (400 × 60) = 2 × c × (25 − 15)，得 c = 1200 J kg⁻¹ °C⁻¹。",
      "trap": "注意初溫是 15°C（溫差 10°C），而且質量是 2 kg。",
      "distractors": {
        "A": { "reason": "計算式列錯或時間／溫差數值代入錯誤。", "misconceptionTag": "E = mcΔT 移項或乘除錯誤" },
        "B": { "reason": "誤把終溫 25°C 當作溫差，忘記減去初溫 15°C（24000 / 50 = 480）。", "misconceptionTag": "忽略初始溫度／溫差計算錯誤" },
        "D": { "reason": "忘記除以質量 m = 2 kg，算出的是熱容量 C 而非比熱容 c。", "misconceptionTag": "混淆熱容量 C 與比熱容 c" }
      },
      "relatedQs": ["ch1_q05", "ch1_q25", "ch1_q30"]
    },
    "ch1_q16": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1998 Paper II - 19",
      "title": "內能、熱與溫度的陳述判斷",
      "topic": "Internal Energy, Heat & Temperature (內能、熱與溫度)",
      "subtopic": "內能、熱與溫度的定義",
      "type": "概念",
      "skills": ["多項陳述判斷", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "(1) 內能＝分子總動能＋總勢能；(3) 熱＝因溫差而轉移的能量。",
      "trap": "同溫的兩物體若質量、物料或物態不同，內能並不相同。",
      "distractors": {
        "A": { "reason": "漏選 (3)：這是「熱」的標準定義。", "misconceptionTag": "內能／熱／溫度概念混淆" },
        "B": { "reason": "誤以為同溫必有相同內能，忽略了質量／物料／物態的差異。", "misconceptionTag": "忽略質量對內能／熱容量的影響" },
        "D": { "reason": "同溫兩物體不一定有相同內能（例如 1 kg 與 2 kg 的同溫水）。", "misconceptionTag": "忽略質量對內能／熱容量的影響" }
      },
      "relatedQs": ["ch1_q11", "ch1_q26", "ch1_q29"]
    },
    "ch1_q17": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1999 Paper II - 16",
      "title": "能量–溫度圖斜率比較比熱容",
      "topic": "Heat Capacity & Specific Heat Capacity (熱容量與比熱容)",
      "subtopic": "加熱曲線與圖像斜率判讀",
      "type": "圖像",
      "skills": ["圖像斜率判讀", "比例與比較"],
      "difficulty": "中",
      "estTimeSec": 45,
      "focus": "E = mcΔT，故 E–T 圖斜率 = E / ΔT = mc ∝ c（同質量）。由圖可見斜率 X > Y = Z，故 c_X > c_Y = c_Z。",
      "trap": "縱軸是 Energy（E）、橫軸是 Temperature（T），與常見的 T–t 圖剛好相反！不要用 T–t 圖的直覺判斷，一定要看斜率表達式。",
      "distractors": {
        "A": { "reason": "未看清斜率關係（Y 與 Z 線條平行，斜率相等）。", "misconceptionTag": "圖像斜率與 C／c 關係搞反" },
        "B": { "reason": "誤把斜率當作與 c 成反比（把 E–T 圖與 T–t 圖規則混淆）。", "misconceptionTag": "圖像斜率與 C／c 關係搞反" },
        "C": { "reason": "把 E–T 圖斜率越大錯誤判斷成 c 越小（與 T–t 圖混淆）。", "misconceptionTag": "圖像斜率與 C／c 關係搞反" }
      },
      "relatedQs": ["ch1_q25", "ch1_q30"]
    },
    "ch1_q18": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2000 Paper II - 22",
      "title": "兩物體接觸時的熱流與物理量比較",
      "topic": "Internal Energy, Heat & Temperature (內能、熱與溫度)",
      "subtopic": "熱平衡與內能影響因素",
      "type": "概念",
      "skills": ["多項陳述判斷", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "熱量必定由高溫物體 P 流向低溫物體 Q（(3) 正確）；溫度高並不代表內能或比熱容必然較高。",
      "trap": "一滴 100°C 熱水的內能遠小於一桶 20°C 冷水——內能還取決於質量！",
      "distractors": {
        "B": { "reason": "內能與質量、物料、物態皆有關，高溫不保證內能大，也不決定比熱容高低。", "misconceptionTag": "忽略質量對內能／熱容量的影響" },
        "C": { "reason": "兩物體的比熱容高低與其當下溫度無關。", "misconceptionTag": "內能／熱／溫度概念混淆" },
        "D": { "reason": "溫度高只決定熱流方向，並不保證內能或比熱容較高。", "misconceptionTag": "忽略質量對內能／熱容量的影響" }
      },
      "relatedQs": ["ch1_q23", "ch1_q28", "ch1_q29"]
    },
    "ch1_q19": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2000 Paper II - 20",
      "title": "比較四種液體哪種最先沸騰",
      "topic": "Heat Capacity & Specific Heat Capacity (熱容量與比熱容)",
      "subtopic": "E = Pt = mcΔT 計算與比較",
      "type": "計算",
      "skills": ["比例與比較", "公式計算"],
      "difficulty": "中",
      "estTimeSec": 50,
      "focus": "等量等功率加熱下 t ∝ c × (沸點 − 20°C)：P = 30000、Q = 21200、R = 51000、S = 47600，故 Q 最先沸騰。",
      "trap": "P 的沸點最低（50°C），但比熱容大；S 的 c 最小，但沸點高達 360°C。必須綜合計算 c × ΔT。",
      "distractors": {
        "A": { "reason": "只看了 P 的沸點最低，忽略其 c 很大（cΔT = 30000 > Q 的 21200）。", "misconceptionTag": "忽略初始溫度／溫差計算錯誤" },
        "C": { "reason": "R 的 cΔT = 51000 反而是四種液體中最慢沸騰的。", "misconceptionTag": "E = mcΔT 移項或乘除錯誤" },
        "D": { "reason": "只看了 S 的 c 最小，忽略其需要升溫高達 340°C（cΔT = 47600）。", "misconceptionTag": "E = mcΔT 移項或乘除錯誤" }
      },
      "relatedQs": ["ch1_q02", "ch1_q10"]
    },
    "ch1_q20": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2001 Paper II - 17",
      "title": "焦耳計量測銅塊比熱容表達式",
      "topic": "Experiments, Mixtures & Energy Loss (實驗、混合與能量損耗)",
      "subtopic": "比熱容實驗步驟與誤差分析",
      "type": "圖像",
      "skills": ["代數表達", "實驗與誤差分析"],
      "difficulty": "易",
      "estTimeSec": 40,
      "focus": "吸收能量 E = R₂ − R₁，溫升 ΔT = 47 − 21 = 26°C，故 c = (R₂ − R₁) / (26m)。",
      "trap": "留意讀數先後（終值 R₂ − 初值 R₁），且質量 m 在分母。",
      "distractors": {
        "A": { "reason": "移項錯誤，把質量 m 放進分子了。", "misconceptionTag": "E = mcΔT 移項或乘除錯誤" },
        "B": { "reason": "能量差應為終讀數減初讀數（R₂ − R₁），寫反成負值了。", "misconceptionTag": "代數正負號／讀數先後錯誤" },
        "D": { "reason": "既把質量放進分子，又把讀數順序寫反了。", "misconceptionTag": "代數正負號／讀數先後錯誤" }
      },
      "relatedQs": ["ch1_q08", "ch1_q13", "ch1_q14"]
    },
    "ch1_q21": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2002 Paper II - 20",
      "title": "混合法計算金屬塊比熱容",
      "topic": "Experiments, Mixtures & Energy Loss (實驗、混合與能量損耗)",
      "subtopic": "熱混合與能量損耗計算",
      "type": "計算",
      "skills": ["公式計算", "實驗與誤差分析"],
      "difficulty": "中",
      "estTimeSec": 65,
      "focus": "金屬放熱＝冷水吸熱：0.8 × c × (100 − 38) = 0.3 × 4200 × (38 − 23)，得 c ≈ 381 J kg⁻¹ °C⁻¹。",
      "trap": "金屬塊是由沸水取出，故初溫為 100°C、終溫為 38°C（溫降 62°C）。",
      "distractors": {
        "A": { "reason": "誤用 100°C 作金屬溫降（忘記減去終溫 38°C：18900 / 80 ≈ 236）。", "misconceptionTag": "忽略初始溫度／溫差計算錯誤" },
        "C": { "reason": "誤用終溫 38°C 當作金屬溫降（18900 / (0.8×38) ≈ 622）。", "misconceptionTag": "忽略初始溫度／溫差計算錯誤" },
        "D": { "reason": "冷水溫升計算錯誤（可能用了終溫 38°C 而非 38 − 23 = 15°C）。", "misconceptionTag": "混合法熱平衡與熱損耗列式錯誤" }
      },
      "relatedQs": ["ch1_q22", "ch1_q40"]
    },
    "ch1_q22": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2002 Paper II - 21",
      "title": "混合法測得比熱容偏高的原因",
      "topic": "Experiments, Mixtures & Energy Loss (實驗、混合與能量損耗)",
      "subtopic": "比熱容實驗步驟與誤差分析",
      "type": "概念",
      "skills": ["實驗與誤差分析", "因果解釋"],
      "difficulty": "難",
      "estTimeSec": 55,
      "focus": "由 c_b = (m_w c_w ΔT_w) / (m_b ΔT_b)：若金屬塊表面附著熱水帶入冷水杯中，ΔT_w 偏大，計算出的 c_b 便高於真實值。",
      "trap": "散熱至環境 (B)、被杯吸收 (C) 或金屬尚未冷卻至 38°C (D) 全都會令冷水溫升 ΔT_w 偏小，使結果「偏低」。",
      "distractors": {
        "B": { "reason": "轉移時熱量散失會令冷水溫升偏小，測得的 c 應偏低而非偏高。", "misconceptionTag": "實驗餘熱與熱量散失判斷錯誤" },
        "C": { "reason": "杯吸收熱量會令冷水溫升偏小，測得的 c 應偏低而非偏高。", "misconceptionTag": "實驗餘熱與熱量散失判斷錯誤" },
        "D": { "reason": "金屬仍高於 38°C 代表傳出的熱較少，冷水溫升偏小，測得的 c 應偏低。", "misconceptionTag": "實驗餘熱與熱量散失判斷錯誤" }
      },
      "relatedQs": ["ch1_q13", "ch1_q21"]
    },
    "ch1_q23": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2003 Paper II - 19",
      "title": "熱平衡的必要條件",
      "topic": "Internal Energy, Heat & Temperature (內能、熱與溫度)",
      "subtopic": "熱平衡與內能影響因素",
      "type": "概念",
      "skills": ["概念辨析"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "當兩物體接觸且沒有淨熱量流動（達熱平衡）時，它們的「溫度」必定相同。",
      "trap": "熱平衡不要求內能、比熱容或比潛熱相同。",
      "distractors": {
        "B": { "reason": "決定熱流方向與熱平衡的是溫度，不是內能總量。", "misconceptionTag": "內能／熱／溫度概念混淆" },
        "C": { "reason": "不同物料即使比熱容不同，仍可在同溫下達致熱平衡。", "misconceptionTag": "內能／熱／溫度概念混淆" },
        "D": { "reason": "比潛熱與無熱流條件無關。", "misconceptionTag": "混淆比熱容與潛熱／其他物理量" }
      },
      "relatedQs": ["ch1_q18", "ch1_q29"]
    },
    "ch1_q24": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2003 Paper II - 22",
      "title": "電熱水壺輸出功率估算",
      "topic": "Heat Capacity & Specific Heat Capacity (熱容量與比熱容)",
      "subtopic": "E = Pt = mcΔT 計算與比較",
      "type": "計算",
      "skills": ["公式計算", "單位與換算"],
      "difficulty": "易",
      "estTimeSec": 45,
      "focus": "E = 0.5 × 4200 × (100 − 20) = 168000 J；P = 168000 / (4 × 60) = 700 W。",
      "trap": "記得把 4 分鐘換成 240 秒，且水從 20°C 升至沸點 100°C 的溫差是 80°C。",
      "distractors": {
        "A": { "reason": "可能誤把初溫 20°C 當成溫差（0.5×4200×20 / 240 = 175 W）。", "misconceptionTag": "忽略初始溫度／溫差計算錯誤" },
        "C": { "reason": "忘記減去初溫 20°C，誤用 ΔT = 100°C（0.5×4200×100 / 240 = 875 W）。", "misconceptionTag": "忽略初始溫度／溫差計算錯誤" },
        "D": { "reason": "忘記乘上質量 0.5 kg，得出 2 倍功率 1400 W。", "misconceptionTag": "E = mcΔT 移項或乘除錯誤" }
      },
      "relatedQs": ["ch1_q06", "ch1_q14", "ch1_q27"]
    },
    "ch1_q25": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2007 Paper II - 10",
      "title": "由 T–t 圖比較最高比熱容",
      "topic": "Heat Capacity & Specific Heat Capacity (熱容量與比熱容)",
      "subtopic": "加熱曲線與圖像斜率判讀",
      "type": "圖像",
      "skills": ["圖像斜率判讀", "比例與比較"],
      "difficulty": "中",
      "estTimeSec": 40,
      "focus": "定功率加熱同質量液體，T–t 圖斜率 = P / (mc) ∝ 1 / c；斜率最小者（R）比熱容最高。",
      "trap": "不要把初溫高低當成斜率！S 起點低但斜率比 R 陡（100°C / 20 min vs R 的 50°C / 20 min）。",
      "distractors": {
        "A": { "reason": "P 的斜率最陡，溫升最快，反而是比熱容最小的。", "misconceptionTag": "圖像斜率與 C／c 關係搞反" },
        "B": { "reason": "Q 的斜率明顯比 R 陡，故比熱容低於 R。", "misconceptionTag": "圖像斜率與 C／c 關係搞反" },
        "D": { "reason": "雖然 S 與 R 同在 20 min 到達 100°C，但 S 由 0°C 起跳（溫升 100°C > R 的 50°C），故 S 斜率較陡、c 較小。", "misconceptionTag": "忽略初始溫度／溫差計算錯誤" }
      },
      "relatedQs": ["ch1_q05", "ch1_q17", "ch1_q30"]
    },
    "ch1_q26": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2008 Paper II - 35",
      "title": "溫度所代表的物理性質",
      "topic": "Internal Energy, Heat & Temperature (內能、熱與溫度)",
      "subtopic": "內能、熱與溫度的定義",
      "type": "概念",
      "skills": ["多項陳述判斷", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "溫度衡量物體的冷熱程度 (1)，以及微觀上分子的「平均動能」 (3)。",
      "trap": "溫度並不能單獨量度物體的總內能 (2)，因內能還受質量、物料及物態影響。",
      "distractors": {
        "A": { "reason": "溫度不能單獨量度總內能 (2)，且漏選了分子平均動能 (3)。", "misconceptionTag": "內能／熱／溫度概念混淆" },
        "C": { "reason": "漏選 (1) 冷熱程度，且誤選了 (2) 總內能。", "misconceptionTag": "內能／熱／溫度概念混淆" },
        "D": { "reason": "內能取決於溫度、質量、物態等多項因素，單靠溫度無法量度總內能。", "misconceptionTag": "內能／熱／溫度概念混淆" }
      },
      "relatedQs": ["ch1_q11", "ch1_q16", "ch1_q34"]
    },
    "ch1_q27": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2008 Paper II - 10",
      "title": "估算加熱過程中的能量損耗",
      "topic": "Experiments, Mixtures & Energy Loss (實驗、混合與能量損耗)",
      "subtopic": "熱混合與能量損耗計算",
      "type": "計算",
      "skills": ["公式計算", "單位與換算", "實驗與誤差分析"],
      "difficulty": "易",
      "estTimeSec": 45,
      "focus": "電熱器輸出能量 E_in = 100 × 180 = 18000 J；水吸熱 E_w = 0.5 × 4200 × 5 = 10500 J；損耗 = 18000 − 10500 = 7500 J。",
      "trap": "看清題目要求的是 energy loss（差值 7500 J），而非水吸熱（10500 J）或總輸入能量（18000 J）。",
      "distractors": {
        "B": { "reason": "10500 J 是水實際吸收的能量，忘記用總輸入能量減去它。", "misconceptionTag": "混合法熱平衡與熱損耗列式錯誤" },
        "C": { "reason": "18000 J 是電熱器輸出的總能量，忘記減去水吸收的能量。", "misconceptionTag": "混合法熱平衡與熱損耗列式錯誤" },
        "D": { "reason": "把兩個能量相加（18000 + 10500）而非相減。", "misconceptionTag": "混合法熱平衡與熱損耗列式錯誤" }
      },
      "relatedQs": ["ch1_q24", "ch1_q40"]
    },
    "ch1_q28": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2009 Paper II - 9",
      "title": "影響內能的因素比較",
      "topic": "Internal Energy, Heat & Temperature (內能、熱與溫度)",
      "subtopic": "熱平衡與內能影響因素",
      "type": "概念",
      "skills": ["多項陳述判斷", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "內能隨溫度升高而增加 (2)；同質量同溫（0°C）下，液態水比固態冰具較多分子勢能，內能較高 (3)。",
      "trap": "同溫下質量不同，內能一定不同（(1) 錯）。",
      "distractors": {
        "A": { "reason": "同溫下質量越大內能越大，(1) 錯誤；且漏選 (3)。", "misconceptionTag": "忽略質量對內能／熱容量的影響" },
        "B": { "reason": "同溫不同質量的水內能不同，(1) 錯誤。", "misconceptionTag": "忽略質量對內能／熱容量的影響" },
        "D": { "reason": "內能是總量，質量較大的同溫水擁有更多分子，內能較高。", "misconceptionTag": "忽略質量對內能／熱容量的影響" }
      },
      "relatedQs": ["ch1_q16", "ch1_q29"]
    },
    "ch1_q29": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2009 Paper II - 33",
      "title": "雪櫃中兩瓶不同質量冷水的比較",
      "topic": "Internal Energy, Heat & Temperature (內能、熱與溫度)",
      "subtopic": "熱平衡與內能影響因素",
      "type": "概念",
      "skills": ["多項陳述判斷", "概念辨析"],
      "difficulty": "中",
      "estTimeSec": 40,
      "focus": "久置後與雪櫃達熱平衡，兩瓶水溫度相等 (1)，分子平均動能也相等 (2)。",
      "trap": "總勢能取決於分子總數（質量），0.75 kg 水瓶的總勢能大於 0.5 kg 水瓶（(3) 錯）。",
      "distractors": {
        "B": { "reason": "總勢能與分子數量成正比，質量不同故總勢能不相等。", "misconceptionTag": "忽略質量對內能／熱容量的影響" },
        "C": { "reason": "漏選 (1) 溫度相等，且誤以為質量不同總勢能仍會相等。", "misconceptionTag": "忽略質量對內能／熱容量的影響" },
        "D": { "reason": "看清題目寫的是「總（total）勢能」，大瓶水分子較多，總勢能較大。", "misconceptionTag": "忽略質量對內能／熱容量的影響" }
      },
      "relatedQs": ["ch1_q16", "ch1_q23", "ch1_q28"]
    },
    "ch1_q30": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2010 Paper II - 33",
      "title": "定功率 T–t 圖推論熱容量與質量",
      "topic": "Heat Capacity & Specific Heat Capacity (熱容量與比熱容)",
      "subtopic": "加熱曲線與圖像斜率判讀",
      "type": "圖像",
      "skills": ["圖像斜率判讀", "多項陳述判斷"],
      "difficulty": "中",
      "estTimeSec": 45,
      "focus": "同功率下斜率 = P / C；X 較陡故熱容量 C 較小 (1)。若為同物料（c 相同），則 X 質量較小 (2)。",
      "trap": "題目沒有說明 X 和 Y 質量相等，故不能直接推出比熱容 c_X < c_Y（(3) 不可推論）。",
      "distractors": {
        "B": { "reason": "未知兩物體質量是否相同，無法比較比熱容 c，且漏選 (2)。", "misconceptionTag": "混淆熱容量 C 與比熱容 c" },
        "C": { "reason": "漏選 (1) 且誤以為能比較未知質量物體的比熱容 c。", "misconceptionTag": "混淆熱容量 C 與比熱容 c" },
        "D": { "reason": "只由斜率能比較的是熱容量 C = mc；不知質量關係時無法判定比熱容 c。", "misconceptionTag": "圖像斜率與 C／c 關係搞反" }
      },
      "relatedQs": ["ch1_q17", "ch1_q25", "ch1_q31"]
    },
    "ch1_q31": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2011 Paper II - 8",
      "title": "由數據表判斷 C、c 與質量加倍影響",
      "topic": "Heat Capacity & Specific Heat Capacity (熱容量與比熱容)",
      "subtopic": "E = Pt = mcΔT 計算與比較",
      "type": "計算",
      "skills": ["多項陳述判斷", "公式計算", "比例與比較"],
      "difficulty": "中",
      "estTimeSec": 60,
      "focus": "C_X = 24000/20 = 1200 > C_Y = 18000/25 = 720 (1)；c_X = 1200/0.3 = 4000 > c_Y = 720/0.2 = 3600 (2)。",
      "trap": "陳述 (3) 指「質量加倍，熱容量 C 不變」是錯的——不變的是比熱容 c，而 C 會加倍。",
      "distractors": {
        "B": { "reason": "漏選 (2)，且誤以為質量加倍後熱容量 C 仍不變（不變的應是比熱容 c）。", "misconceptionTag": "混淆熱容量 C 與比熱容 c" },
        "C": { "reason": "漏選 (1)，且誤以為質量加倍後熱容量 C 仍不變。", "misconceptionTag": "忽略質量對內能／熱容量的影響" },
        "D": { "reason": "熱容量 C = mc 與質量成正比，質量加倍 C 也會加倍。", "misconceptionTag": "混淆熱容量 C 與比熱容 c" }
      },
      "relatedQs": ["ch1_q02", "ch1_q10", "ch1_q30"]
    },
    "ch1_q32": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q32",
      "title": "水銀溫度計的優點",
      "topic": "Temperature & Thermometers (溫度與溫度計)",
      "subtopic": "溫度計原理與測溫性質",
      "type": "概念",
      "skills": ["多項陳述判斷", "生活應用"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "水銀受熱均勻膨脹 (1)，且在常用溫度範圍內保持液態 (2)。",
      "trap": "水銀是不透明的（opaque）銀白色液體，反而是容易讀數；(3) 稱「透明」是錯的。",
      "distractors": {
        "B": { "reason": "水銀不透明（opaque），且漏選了 (2) 適宜的液態範圍。", "misconceptionTag": "溫度計特性或測溫性質錯誤" },
        "C": { "reason": "水銀不透明，且漏選了 (1) 均勻膨脹。", "misconceptionTag": "溫度計特性或測溫性質錯誤" },
        "D": { "reason": "水銀是金屬液體，是不透明的（opaque），並不是透明的。", "misconceptionTag": "溫度計特性或測溫性質錯誤" }
      },
      "relatedQs": ["ch1_q35"]
    },
    "ch1_q33": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q33",
      "title": "如何增加一杯水的熱容量",
      "topic": "Heat Capacity & Specific Heat Capacity (熱容量與比熱容)",
      "subtopic": "C 與 c 概念及生活應用",
      "type": "概念",
      "skills": ["多項陳述判斷", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "C = mc，只有增加水的質量 (1) 才能增加這杯水的熱容量。",
      "trap": "提高溫度或更換容器均不會改變這杯水本身的熱容量。",
      "distractors": {
        "B": { "reason": "水的熱容量只關乎水的質量與比熱容，與容器無關。", "misconceptionTag": "誤以為比熱容／熱容量隨形狀／容器／溫度改變" },
        "C": { "reason": "提高水溫不會增加熱容量 C。", "misconceptionTag": "誤以為比熱容／熱容量隨形狀／容器／溫度改變" },
        "D": { "reason": "溫度與容器均不會改變這杯水的熱容量。", "misconceptionTag": "誤以為比熱容／熱容量隨形狀／容器／溫度改變" }
      },
      "relatedQs": ["ch1_q03", "ch1_q04"]
    },
    "ch1_q34": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q34",
      "title": "加熱室溫水時的微觀變化",
      "topic": "Internal Energy, Heat & Temperature (內能、熱與溫度)",
      "subtopic": "內能、熱與溫度的定義",
      "type": "概念",
      "skills": ["多項陳述判斷", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "加熱會令水溫升高，因此水分子的平均動能增加 (3)。",
      "trap": "加熱不會令分子總數增加，也不會令單一分子本身的體積變大。",
      "distractors": {
        "A": { "reason": "加熱不會憑空增加水分子數量。", "misconceptionTag": "能量與質量微觀概念錯誤" },
        "C": { "reason": "熱膨脹是分子間距變大，分子本身數量與大小不變。", "misconceptionTag": "能量與質量微觀概念錯誤" },
        "D": { "reason": "加熱不會令單一水分子本身變大（變大的是分子間距）。", "misconceptionTag": "能量與質量微觀概念錯誤" }
      },
      "relatedQs": ["ch1_q16", "ch1_q26"]
    },
    "ch1_q35": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q35",
      "title": "不可用於測量溫度的物理性質",
      "topic": "Temperature & Thermometers (溫度與溫度計)",
      "subtopic": "溫度計原理與測溫性質",
      "type": "概念",
      "skills": ["反向選錯", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "質量（mass）不會隨溫度改變，故不能作為測溫物理性質。",
      "trap": "液體體積、金屬電阻與定體積氣體壓強都會隨溫度變化，均可作溫度計原理。",
      "distractors": {
        "A": { "reason": "液體體積隨溫度膨脹是玻璃溫度計的原理；留意題目問「不能」。", "misconceptionTag": "審題忽略否定詞" },
        "B": { "reason": "金屬電阻隨溫度升高是電阻溫度計的原理；留意題目問「不能」。", "misconceptionTag": "審題忽略否定詞" },
        "D": { "reason": "定體積氣體壓強隨溫度變化可用作測溫；留意題目問「不能」。", "misconceptionTag": "審題忽略否定詞" }
      },
      "relatedQs": ["ch1_q32", "ch1_q41"]
    },
    "ch1_q36": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q36",
      "title": "由 100°C 刻度下方距離求溫度",
      "topic": "Temperature & Thermometers (溫度與溫度計)",
      "subtopic": "線性溫標與校正計算",
      "type": "計算",
      "skills": ["公式計算"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "在 100°C 刻度下方 5 cm 即在 0°C 刻度上方 15 cm，故 θ = (15 / 20) × 100 = 75°C。",
      "trap": "看清題目寫的是「below the 100°C mark」，別直接用 5 / 20 算成 25°C。",
      "distractors": {
        "A": { "reason": "誤把距離當作從 0°C 刻度起計（5 / 20 × 100 = 25°C），未留意是在 100°C 刻度「下方」。", "misconceptionTag": "溫標比例計算錯誤" },
        "B": { "reason": "比例計算錯誤（應為 15 / 20 × 100 = 75°C）。", "misconceptionTag": "溫標比例計算錯誤" },
        "C": { "reason": "比例計算錯誤（應為 15 / 20 × 100 = 75°C）。", "misconceptionTag": "溫標比例計算錯誤" }
      },
      "relatedQs": ["ch1_q01", "ch1_q37", "ch1_q41"]
    },
    "ch1_q37": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q37",
      "title": "計算每 1°C 刻度的液柱長度差",
      "topic": "Temperature & Thermometers (溫度與溫度計)",
      "subtopic": "線性溫標與校正計算",
      "type": "計算",
      "skills": ["公式計算"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "0°C 至 100°C 總長度為 24 − 2 = 22 cm，故每 1°C 間隔為 22 / 100 = 0.22 cm。",
      "trap": "必須先減去冰點長度 2 cm，再除以 100。",
      "distractors": {
        "B": { "reason": "忘記減去 0°C 時的起始長度 2 cm（24 / 100 = 0.24 cm）。", "misconceptionTag": "溫標比例計算錯誤" },
        "C": { "reason": "小數點位數錯誤（應除以 100 而非 10）。", "misconceptionTag": "溫標比例計算錯誤" },
        "D": { "reason": "忘記除以 100，得出的是整段 100°C 的總長度。", "misconceptionTag": "溫標比例計算錯誤" }
      },
      "relatedQs": ["ch1_q01", "ch1_q36", "ch1_q41"]
    },
    "ch1_q38": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q38",
      "title": "同熱源下油比水升溫更快的原因",
      "topic": "Heat Capacity & Specific Heat Capacity (熱容量與比熱容)",
      "subtopic": "C 與 c 概念及生活應用",
      "type": "概念",
      "skills": ["生活應用", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "由 E = mcΔT，同量同速率加熱時，油比水升溫較快代表油的比熱容較小。",
      "trap": "升溫快慢由比熱容（或熱容量）決定，與密度、沸點無關。",
      "distractors": {
        "A": { "reason": "密度高低不直接決定等質量加熱時的溫升快慢。", "misconceptionTag": "混淆比熱容與潛熱／其他物理量" },
        "B": { "reason": "沸點高低決定何時沸騰，不決定升溫速率。", "misconceptionTag": "混淆比熱容與潛熱／其他物理量" },
        "D": { "reason": "題目是比較一般加熱的溫升速率，主因是油的比熱容較小。", "misconceptionTag": "混淆比熱容與潛熱／其他物理量" }
      },
      "relatedQs": ["ch1_q09", "ch1_q12"]
    },
    "ch1_q39": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q39",
      "title": "改變質量、溫升與功率後的加熱時間比例",
      "topic": "Heat Capacity & Specific Heat Capacity (熱容量與比熱容)",
      "subtopic": "E = Pt = mcΔT 計算與比較",
      "type": "計算",
      "skills": ["比例與比較", "公式計算", "單位與換算"],
      "difficulty": "中",
      "estTimeSec": 50,
      "focus": "由 t = mcΔT / P ∝ mΔT / P：質量 ×2、溫升 ×0.5、功率 ×2，故時間 t = 8 × 2 × 0.5 ÷ 2 = 4 分鐘。",
      "trap": "因為前後都是求比例，時間單位可以直接保留「分鐘」，但功率 P 放在分母要取倒數比例。",
      "distractors": {
        "A": { "reason": "質量加倍應令時間乘 2，而非再除以 2。", "misconceptionTag": "E = mcΔT 移項或乘除錯誤" },
        "C": { "reason": "忘記功率由 2.5 kW 加倍至 5.0 kW 會令時間減半（只算了 8 × 2 × 0.5 或 8 × 2）。", "misconceptionTag": "E = mcΔT 移項或乘除錯誤" },
        "D": { "reason": "把溫升及功率的比例方向弄反了。", "misconceptionTag": "E = mcΔT 移項或乘除錯誤" }
      },
      "relatedQs": ["ch1_q02", "ch1_q06", "ch1_q10"]
    },
    "ch1_q40": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q40",
      "title": "含能量損耗的冷熱水混合終溫計算",
      "topic": "Experiments, Mixtures & Energy Loss (實驗、混合與能量損耗)",
      "subtopic": "熱混合與能量損耗計算",
      "type": "計算",
      "skills": ["公式計算", "實驗與誤差分析"],
      "difficulty": "中",
      "estTimeSec": 60,
      "focus": "熱水放熱＝冷水吸熱＋散失至環境的能量：0.5×4200×(60−θ) = 0.3×4200×(θ−18) + 200，解得 θ ≈ 44.2°C。",
      "trap": "能量守恆方向不可搞反：散失的 200 J 要放在「等式右邊（去向）」加總，即熱水放出的熱用來加熱冷水並供應散熱。",
      "distractors": {
        "A": { "reason": "列式或移項計算出現較大誤差，可重新核對兩杯水的質量。", "misconceptionTag": "混合法熱平衡與熱損耗列式錯誤" },
        "C": { "reason": "可能是算術錯誤或誤把 200 J 放錯等式左邊加上去。", "misconceptionTag": "混合法熱平衡與熱損耗列式錯誤" },
        "D": { "reason": "計算錯誤，60°C 的 0.5 kg 熱水混 18°C 的 0.3 kg 冷水不應高達 54.2°C。", "misconceptionTag": "混合法熱平衡與熱損耗列式錯誤" }
      },
      "relatedQs": ["ch1_q21", "ch1_q27"]
    },
    "ch1_q41": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q41",
      "title": "負斜率熱敏電阻溫標計算",
      "topic": "Temperature & Thermometers (溫度與溫度計)",
      "subtopic": "線性溫標與校正計算",
      "type": "圖像",
      "skills": ["圖像斜率判讀", "公式計算"],
      "difficulty": "中",
      "estTimeSec": 45,
      "focus": "由圖得 0°C 時 R₀ = 8.4 Ω、100°C 時 R₁₀₀ = 3.6 Ω；代入 θ = (5.8 − 8.4) / (3.6 − 8.4) × 100 = 54.2°C ≈ 54°C。",
      "trap": "電阻隨溫度上升而「下降」，分子與分母皆為負數，切勿把 8.4 與 3.6 的角色對調。",
      "distractors": {
        "A": { "reason": "比例計算錯誤（可能誤把 5.8 直接當成 58°C 再用 100 − 58）。", "misconceptionTag": "溫標比例計算錯誤" },
        "B": { "reason": "把 0°C（8.4 Ω）與 100°C（3.6 Ω）對調，算出 (5.8 − 3.6) / (8.4 − 3.6) × 100 ≈ 46°C。", "misconceptionTag": "代數正負號／讀數先後錯誤" },
        "D": { "reason": "誤讀題目或錯把 5.8 Ω 當作 58°C。", "misconceptionTag": "溫標比例計算錯誤" }
      },
      "relatedQs": ["ch1_q01", "ch1_q36", "ch1_q37"]
    }
  }
};