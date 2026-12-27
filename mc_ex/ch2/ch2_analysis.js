window.CHAPTER_ANALYSIS = window.CHAPTER_ANALYSIS || {};

window.CHAPTER_ANALYSIS["2"] = {
  "schemaVersion": "1.0",
  "chapter": "2",
  "chapterTitle": "Chapter 2 Transfer process",
  "overview": "這份練習（共 35 題）全部圍繞熱傳遞過程（Heat Transfer Processes）：傳導（Conduction）、對流（Convection）及輻射（Radiation）。Part A（第 1–5 題）為 HKCE 歷屆公開試題，強調跨概念綜合判斷及現實情境陷阱；Part B（第 6–35 題）為補充練習，側重基礎定義、物態導熱比較、表面顏色特性及經典實驗。",
  "defaultTargetTimeSec": 45,
  "masteryThresholds": {
    "strong": 80,
    "mid": 50
  },
  "summaryPoints": [
    {
      "label": "「顏色／質感」萬用口訣",
      "text": "暗啞黑色＝強吸收、強發射、弱反射（例：汽車散熱器、太陽能板、黑狗）。光亮銀色／白色＝弱吸收、弱發射、強反射（例：鋁箔包食物、保溫瓶內壁、屋頂白漆）。",
      "relatedQs": ["ch2_q01", "ch2_q11", "ch2_q13", "ch2_q15", "ch2_q17", "ch2_q24", "ch2_q27", "ch2_q31", "ch2_q34", "ch2_q35"]
    },
    {
      "label": "「真空」只隔傳導和對流，不隔輻射",
      "text": "輻射是電磁波，不需介質，可穿透真空。",
      "relatedQs": ["ch2_q02", "ch2_q20", "ch2_q26"]
    },
    {
      "label": "「發熱位置決定對流」",
      "text": "必須「下熱／上冷」才能建立對流。",
      "relatedQs": ["ch2_q23", "ch2_q25", "ch2_q28", "ch2_q29"]
    },
    {
      "label": "「隔熱物料的核心原理」",
      "text": "海綿蛋糕、蛋白霜、毛皮、雙層玻璃、隔熱纖維都是透過「困住靜止空氣」來減少傳導及對流。",
      "relatedQs": ["ch2_q03", "ch2_q14", "ch2_q32"]
    },
    {
      "label": "體感冷熱 ≠ 溫度高低",
      "text": "金屬摸起來冷，是因為它是良導熱體，帶走手部熱量的速率快。",
      "relatedQs": ["ch2_q08", "ch2_q16"]
    }
  ],
  "questions": {
    "ch2_q01": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2005 Paper II - 7",
      "title": "閃亮鋁箔包熱薯仔",
      "topic": "Radiation (輻射)",
      "subtopic": "表面顏色與吸收發射特性",
      "type": "應用",
      "skills": ["多項陳述判斷", "生活應用"],
      "difficulty": "中",
      "estTimeSec": 50,
      "focus": "光亮表面減少輻射（radiation）散熱的特性，以及金屬本質為良導熱體。",
      "trap": "鋁箔是金屬，導熱快，無法減少傳導；題目亦強調 shiny（光亮），在公開試中正確答案只選「減少輻射」((3) only)。",
      "distractors": {
        "A": { "reason": "誤以為光亮鋁箔主要是阻止對流散熱，忽略了輻射特性。", "misconceptionTag": "混淆傳導／對流／輻射機制" },
        "C": { "reason": "誤以為金屬鋁箔可以阻隔傳導與對流。", "misconceptionTag": "混淆良導體與隔熱體" },
        "D": { "reason": "有意識到減少輻射，但忽略鋁箔本質是良導熱體，不能減慢傳導。", "misconceptionTag": "混淆良導體與隔熱體" }
      },
      "relatedQs": ["ch2_q15", "ch2_q27", "ch2_q31"]
    },
    "ch2_q02": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2006 Paper II - 9",
      "title": "真空保溫瓶結構",
      "topic": "Combined Heat Transfer (綜合傳熱)",
      "subtopic": "保溫與加熱器具設計",
      "type": "圖像",
      "skills": ["多項陳述判斷", "結構與功能配對", "實驗與圖像判讀"],
      "difficulty": "中",
      "estTimeSec": 55,
      "focus": "保溫瓶各部件對應阻隔三種熱傳遞（銀色內壁→減輻射；軟木塞→減傳導與對流；真空層→減傳導與對流）。",
      "trap": "陳述 (3) 指「真空層減少輻射」是經典錯誤——輻射不需介質，可穿透真空。",
      "distractors": {
        "B": { "reason": "忽略了軟木塞的隔熱防對流功能，且誤以為真空可減少輻射。", "misconceptionTag": "誤以為真空能阻隔輻射" },
        "C": { "reason": "忽略了銀色表面減輻射的作用，且誤以為真空可減少輻射。", "misconceptionTag": "誤以為真空能阻隔輻射" },
        "D": { "reason": "誤以為真空能阻隔包括輻射在內的所有熱傳遞。", "misconceptionTag": "誤以為真空能阻隔輻射" }
      },
      "relatedQs": ["ch2_q20", "ch2_q26", "ch2_q27"]
    },
    "ch2_q03": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2007 Paper II - 9",
      "title": "焗雪糕蛋糕（Baked Alaska）",
      "topic": "Conduction (傳導)",
      "subtopic": "導體與絕緣體應用",
      "type": "應用",
      "skills": ["多項陳述判斷", "生活應用"],
      "difficulty": "中",
      "estTimeSec": 55,
      "focus": "含大量氣泡的蛋白霜及海綿蛋糕均能困住空氣，屬於不良導熱體（insulators），減慢熱量傳入。",
      "trap": "陳述 (2) 稱「蛋白霜是良好輻射體（good radiator）」，但良好發射體同時是良好吸收體，在焗爐中反而會加速吸熱熔化雪糕。",
      "distractors": {
        "A": { "reason": "誤以為「良好輻射體」有利於防熱，忽略它同時也是良好吸收體，且漏選海綿蛋糕隔熱。", "misconceptionTag": "混淆良好發射體與隔熱體" },
        "C": { "reason": "誤以為蛋白霜靠當「良好輻射體」保冷，而忽略其困住氣泡隔熱的原理。", "misconceptionTag": "混淆良好發射體與隔熱體" },
        "D": { "reason": "雖知道兩者皆為不良導熱體，但誤以為良好發射體在焗爐中也能保護雪糕不熔化。", "misconceptionTag": "混淆良好發射體與隔熱體" }
      },
      "relatedQs": ["ch2_q14", "ch2_q32"]
    },
    "ch2_q04": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2008 Paper II - 9",
      "title": "鋁製散熱片（Heat sink）",
      "topic": "Combined Heat Transfer (綜合傳熱)",
      "subtopic": "保溫與加熱器具設計",
      "type": "應用",
      "skills": ["多項陳述判斷", "結構與功能配對"],
      "difficulty": "難",
      "estTimeSec": 60,
      "focus": "金屬良導熱體（鋁）加快熱傳導；鰭片設計（fin-like）增加表面積，加快熱傳導至空氣。",
      "trap": "陳述 (2) 指「銀色可加快輻射散熱」是錯的——銀色／光亮表面反而是不良發射體（若要加強輻射應塗成暗黑色）。",
      "distractors": {
        "A": { "reason": "誤以為銀色可加快輻射散熱，且忽略了鋁材導熱與鰭片增加表面積的作用。", "misconceptionTag": "混淆表面顏色與輻射能力" },
        "B": { "reason": "漏看了陳述 (1)：鋁是金屬良導熱體，本身就能加快將熱量導離元件。", "misconceptionTag": "結構功能判斷不全" },
        "C": { "reason": "誤以為銀色表面有助加快輻射散熱，且漏選鰭片增加表面積的功能。", "misconceptionTag": "混淆表面顏色與輻射能力" }
      },
      "relatedQs": ["ch2_q13", "ch2_q14", "ch2_q15"]
    },
    "ch2_q05": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2011 Paper II - 12",
      "title": "太陽能煮食爐（選錯誤項）",
      "topic": "Combined Heat Transfer (綜合傳熱)",
      "subtopic": "保溫與加熱器具設計",
      "type": "圖像",
      "skills": ["反向選錯", "結構與功能配對", "實驗與圖像判讀"],
      "difficulty": "中",
      "estTimeSec": 55,
      "focus": "綜合運用反射／吸熱（輻射）、密封（減對流）與保溫（減傳導）。外殼（case R）應為不良導熱體以保溫。",
      "trap": "題目要求選 incorrect（不正確）的陳述，而非正確設計。",
      "distractors": {
        "A": { "reason": "板 P 光亮反射陽光是正確設計；可能漏看了題目問的是 incorrect（錯誤項）。", "misconceptionTag": "審題忽略否定詞" },
        "B": { "reason": "鍋 Q 塗黑增加吸熱是正確設計；可能漏看了題目問的是 incorrect（錯誤項）。", "misconceptionTag": "審題忽略否定詞" },
        "D": { "reason": "玻璃蓋減少對流散熱是正確設計；可能漏看了題目問的是 incorrect（錯誤項）。", "misconceptionTag": "審題忽略否定詞" }
      },
      "relatedQs": ["ch2_q14", "ch2_q21", "ch2_q34"]
    },
    "ch2_q06": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q6",
      "title": "燒杯加熱水示範對流",
      "topic": "Convection (對流)",
      "subtopic": "對流原理與密度變化",
      "type": "圖像",
      "skills": ["概念辨析", "實驗與圖像判讀", "因果解釋"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "對流的成因——液體受熱後膨脹（expands），密度下降（density decreases）而上升。",
      "trap": "受熱時體積膨脹但質量不變，因此密度一定是「下降」而非增加。",
      "distractors": {
        "B": { "reason": "知道水受熱會膨脹，但把「體積變大」與「密度變化」關係搞反了。", "misconceptionTag": "混淆熱膨脹與密度變化" },
        "C": { "reason": "受熱通常令液體膨脹而非收縮。", "misconceptionTag": "混淆熱膨脹與密度變化" },
        "D": { "reason": "把受熱膨脹、密度下降的變化完全記反了。", "misconceptionTag": "混淆熱膨脹與密度變化" }
      },
      "relatedQs": ["ch2_q28", "ch2_q29", "ch2_q33"]
    },
    "ch2_q07": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q7",
      "title": "熱湯中的金屬湯匙冷卻",
      "topic": "Radiation (輻射)",
      "subtopic": "紅外線與真空傳播",
      "type": "概念",
      "skills": ["概念辨析"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "一般溫熱物體（未至發光）主要透過發射紅外線輻射（infra-red radiation）散熱。",
      "trap": "熱湯匙不會發射電子、可見光或紫外線。",
      "distractors": {
        "A": { "reason": "一般物體熱輻射發射的是電磁波，不是電子。", "misconceptionTag": "混淆熱輻射與其他輻射／粒子" },
        "C": { "reason": "只有高溫到發光的物體（如燈絲、火焰）才會發出明顯可見光。", "misconceptionTag": "混淆熱輻射與其他輻射／粒子" },
        "D": { "reason": "溫熱物體發射的主要是紅外線而非紫外線。", "misconceptionTag": "混淆熱輻射與其他輻射／粒子" }
      },
      "relatedQs": ["ch2_q15", "ch2_q17", "ch2_q20"]
    },
    "ch2_q08": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q8",
      "title": "冬天坐金屬椅感到持續冰冷",
      "topic": "Conduction (傳導)",
      "subtopic": "導體與絕緣體應用",
      "type": "應用",
      "skills": ["生活應用", "因果解釋"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "人感覺「冷」取決於熱量流失的速率；金屬是良導熱體，不斷把人體熱量導走。",
      "trap": "不要誤選比熱容或輻射反射，關鍵是金屬導熱快。",
      "distractors": {
        "A": { "reason": "決定接觸瞬間冷熱感的是導熱速率，而不是比熱容大小。", "misconceptionTag": "混淆比熱容與導熱速率" },
        "B": { "reason": "接觸時主要是傳導帶走熱量，而非反射輻射。", "misconceptionTag": "混淆輻射與體感冷熱" },
        "C": { "reason": "接觸皮膚時的冰冷感來自熱傳導而非輻射發射。", "misconceptionTag": "混淆輻射與體感冷熱" }
      },
      "relatedQs": ["ch2_q16"]
    },
    "ch2_q09": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q9",
      "title": "自然界中的對流現象",
      "topic": "Convection (對流)",
      "subtopic": "對流方向與生活實例",
      "type": "應用",
      "skills": ["多項陳述判斷", "生活應用"],
      "difficulty": "中",
      "estTimeSec": 40,
      "focus": "辨認日常／自然界對流例子（雀鳥利用熱氣流滑翔、日間海風吹向陸地、夜間陸風吹向海洋）。",
      "trap": "海風與陸風均由溫差造成空氣密度差異所致，兩者都屬於對流。",
      "distractors": {
        "A": { "reason": "漏選夜間陸風（海陸溫差同樣會形成對流）。", "misconceptionTag": "對流實例或散熱途徑辨認不全" },
        "B": { "reason": "漏選日間海風（同樣是由於空氣受熱差異產生對流）。", "misconceptionTag": "對流實例或散熱途徑辨認不全" },
        "C": { "reason": "漏選熱上升氣流（熱空氣密度低上升正是自然界對流）。", "misconceptionTag": "對流實例或散熱途徑辨認不全" }
      },
      "relatedQs": ["ch2_q06", "ch2_q28", "ch2_q29"]
    },
    "ch2_q10": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q10",
      "title": "不涉及分子移動的過程",
      "topic": "Combined Heat Transfer (綜合傳熱)",
      "subtopic": "多重傳熱過程與真空判斷",
      "type": "概念",
      "skills": ["概念辨析"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "區分輻射（電磁波傳遞，無需粒子）與傳導、對流、擴散（均涉及粒子運動或振動）。",
      "trap": "傳導雖無巨觀流動，仍涉及粒子振動與碰撞。",
      "distractors": {
        "A": { "reason": "傳導依賴粒子的振動與能量傳遞（或自由電子移動）。", "misconceptionTag": "混淆傳導／對流／輻射機制" },
        "B": { "reason": "對流明顯涉及流體分子的整體流動。", "misconceptionTag": "混淆傳導／對流／輻射機制" },
        "D": { "reason": "擴散本身就是分子從高濃度移向低濃度的運動。", "misconceptionTag": "混淆傳導／對流／輻射機制" }
      },
      "relatedQs": ["ch2_q20", "ch2_q26", "ch2_q33"]
    },
    "ch2_q11": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q11",
      "title": "哪種動物最能發射紅外線輻射（黑狗）",
      "topic": "Radiation (輻射)",
      "subtopic": "表面顏色與吸收發射特性",
      "type": "應用",
      "skills": ["比較排序", "生活應用"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "表面顏色對發射能力的影響——黑色表面是最佳紅外線發射體。",
      "trap": "白色反而最弱，深黑色才最強。",
      "distractors": {
        "A": { "reason": "白色表面是不良發射體，發射紅外線能力最弱。", "misconceptionTag": "混淆表面顏色與輻射能力" },
        "C": { "reason": "棕色比白色強，但仍不及黑色表面。", "misconceptionTag": "混淆表面顏色與輻射能力" },
        "D": { "reason": "紅棕色表面發射能力不如黑色表面。", "misconceptionTag": "混淆表面顏色與輻射能力" }
      },
      "relatedQs": ["ch2_q13", "ch2_q17", "ch2_q35"]
    },
    "ch2_q12": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q12",
      "title": "由最差到最佳導熱體排序",
      "topic": "Conduction (傳導)",
      "subtopic": "物態與介質導熱排序",
      "type": "概念",
      "skills": ["比較排序"],
      "difficulty": "中",
      "estTimeSec": 40,
      "focus": "比較不同介質／物態的導熱能力：真空（無介質不能傳導）＜空氣＜水＜銅。",
      "trap": "注意審題順序是由「最差到最佳」，且真空比空氣更差。",
      "distractors": {
        "A": { "reason": "誤把空氣排在真空前，且把銅排在水前面。", "misconceptionTag": "混淆空氣與真空導熱能力" },
        "B": { "reason": "誤以為空氣比真空導熱更差（其實真空沒有粒子完全不能傳導）。", "misconceptionTag": "混淆空氣與真空導熱能力" },
        "C": { "reason": "金屬銅導熱遠勝於水，順序排反了。", "misconceptionTag": "混淆物態導熱能力排序" }
      },
      "relatedQs": ["ch2_q19", "ch2_q22"]
    },
    "ch2_q13": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q13",
      "title": "汽車散熱器（radiator）塗黑的原因",
      "topic": "Radiation (輻射)",
      "subtopic": "表面顏色與吸收發射特性",
      "type": "應用",
      "skills": ["生活應用", "因果解釋"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "生活應用——黑色表面是良好熱發射體，有利輻射散熱。",
      "trap": "塗漆顏色影響的是輻射發射能力，而非導熱能力。",
      "distractors": {
        "A": { "reason": "這並非汽車散熱器塗黑的物理原因。", "misconceptionTag": "誤選非物理原因" },
        "C": { "reason": "黑色表面加強的是「輻射發射」，不是「導熱」。", "misconceptionTag": "混淆傳導／對流／輻射機制" },
        "D": { "reason": "這並非汽車散熱器塗黑的物理原因。", "misconceptionTag": "誤選非物理原因" }
      },
      "relatedQs": ["ch2_q11", "ch2_q17", "ch2_q34"]
    },
    "ch2_q14": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q14",
      "title": "非不良導熱體的應用（引擎散熱片）",
      "topic": "Conduction (傳導)",
      "subtopic": "導體與絕緣體應用",
      "type": "應用",
      "skills": ["反向選錯", "生活應用"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "分辨保溫應用（木柄、動物毛皮、雙層玻璃）與散熱應用（冷卻鰭片需用良導熱體）。",
      "trap": "題目問的是 NOT（並非），容易不小心選成保溫例子。",
      "distractors": {
        "A": { "reason": "木柄正是利用木材是不良導熱體防止燙手；可能漏看了 NOT。", "misconceptionTag": "審題忽略否定詞" },
        "B": { "reason": "動物毛皮困住空氣屬隔熱應用；可能漏看了 NOT。", "misconceptionTag": "審題忽略否定詞" },
        "D": { "reason": "雙層玻璃困住空氣／抽真空屬隔熱應用；可能漏看了 NOT。", "misconceptionTag": "審題忽略否定詞" }
      },
      "relatedQs": ["ch2_q03", "ch2_q04", "ch2_q32"]
    },
    "ch2_q15": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q15",
      "title": "光亮表面的紅外線特性",
      "topic": "Radiation (輻射)",
      "subtopic": "表面顏色與吸收發射特性",
      "type": "概念",
      "skills": ["概念辨析"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "基礎記憶——光亮表面是不良吸收體及不良發射體。",
      "trap": "同一表面的吸收與發射能力一致，不會「好吸不好發」或「好發不好吸」。",
      "distractors": {
        "A": { "reason": "把光亮表面與暗啞表面的特性完全搞反了。", "misconceptionTag": "混淆表面顏色與輻射能力" },
        "B": { "reason": "同一表面的吸收與發射能力是一致的，光亮面兩者皆弱。", "misconceptionTag": "誤以為吸收與發射能力相反" },
        "D": { "reason": "同一表面的吸收與發射能力是一致的，光亮面兩者皆弱。", "misconceptionTag": "誤以為吸收與發射能力相反" }
      },
      "relatedQs": ["ch2_q01", "ch2_q17", "ch2_q35"]
    },
    "ch2_q16": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q16",
      "title": "同溫金屬棒比橡膠棒「更冷」",
      "topic": "Conduction (傳導)",
      "subtopic": "導體與絕緣體應用",
      "type": "應用",
      "skills": ["比較排序", "生活應用", "因果解釋"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "同第 8 題，考核體感冷熱與導熱速率的關係（而非溫度、熔點或比熱容）。",
      "trap": "兩棒溫度相同，感覺更冷是因為金屬更快把手的熱量導走。",
      "distractors": {
        "A": { "reason": "熔點高低與手觸摸時的冷熱感無關。", "misconceptionTag": "誤選無關物理量" },
        "B": { "reason": "接觸瞬間的冷熱感取決於導熱速率，不是比熱容。", "misconceptionTag": "混淆比熱容與導熱速率" },
        "D": { "reason": "手觸摸時的冷熱感主要是熱傳導速率，不是輻射吸收。", "misconceptionTag": "混淆輻射與體感冷熱" }
      },
      "relatedQs": ["ch2_q08"]
    },
    "ch2_q17": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q17",
      "title": "暗啞表面的紅外線特性",
      "topic": "Radiation (輻射)",
      "subtopic": "表面顏色與吸收發射特性",
      "type": "概念",
      "skills": ["概念辨析"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "基礎記憶——暗啞表面是良好吸收體及良好發射體（與第 15 題對照）。",
      "trap": "記住「好吸必好發，弱吸必弱發」。",
      "distractors": {
        "B": { "reason": "同一表面的吸收與發射能力是一致的，暗啞面兩者皆強。", "misconceptionTag": "誤以為吸收與發射能力相反" },
        "C": { "reason": "把暗啞表面與光亮表面的特性搞反了。", "misconceptionTag": "混淆表面顏色與輻射能力" },
        "D": { "reason": "同一表面的吸收與發射能力是一致的，暗啞面兩者皆強。", "misconceptionTag": "誤以為吸收與發射能力相反" }
      },
      "relatedQs": ["ch2_q11", "ch2_q15", "ch2_q35"]
    },
    "ch2_q18": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q18",
      "title": "熱湯在空氣中冷卻涉及的過程",
      "topic": "Combined Heat Transfer (綜合傳熱)",
      "subtopic": "多重傳熱過程與真空判斷",
      "type": "應用",
      "skills": ["多項陳述判斷", "生活應用"],
      "difficulty": "中",
      "estTimeSec": 35,
      "focus": "真實情境中，散熱通常同時包含傳導、對流及輻射三種過程。",
      "trap": "別漏掉任何一種（湯與碗壁／桌面有傳導、周圍空氣有對流、熱湯表面有輻射）。",
      "distractors": {
        "A": { "reason": "忽略了熱湯表面仍會以紅外線輻射散熱。", "misconceptionTag": "對流實例或散熱途徑辨認不全" },
        "B": { "reason": "忽略了熱湯周圍空氣受熱上升所造成的對流。", "misconceptionTag": "對流實例或散熱途徑辨認不全" },
        "C": { "reason": "忽略了熱湯透過碗壁或直接傳給接觸空氣的傳導過程。", "misconceptionTag": "對流實例或散熱途徑辨認不全" }
      },
      "relatedQs": ["ch2_q30"]
    },
    "ch2_q19": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q19",
      "title": "最佳導熱物質（鐵）",
      "topic": "Conduction (傳導)",
      "subtopic": "物態與介質導熱排序",
      "type": "概念",
      "skills": ["比較排序"],
      "difficulty": "易",
      "estTimeSec": 20,
      "focus": "金屬導熱遠優於液體、氣體及真空。",
      "trap": "真空完全不能進行傳導。",
      "distractors": {
        "A": { "reason": "真空沒有粒子，完全不能進行熱傳導。", "misconceptionTag": "混淆物態導熱能力排序" },
        "B": { "reason": "氣體（空氣）是極差導熱體。", "misconceptionTag": "混淆物態導熱能力排序" },
        "C": { "reason": "水是不良導熱體，遠不及金屬鐵。", "misconceptionTag": "混淆物態導熱能力排序" }
      },
      "relatedQs": ["ch2_q12", "ch2_q22"]
    },
    "ch2_q20": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q20",
      "title": "可在真空中進行的熱傳遞（僅輻射）",
      "topic": "Radiation (輻射)",
      "subtopic": "紅外線與真空傳播",
      "type": "概念",
      "skills": ["多項陳述判斷", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "只有輻射不需介質，能在真空中傳播。",
      "trap": "傳導與對流都需要粒子介質。",
      "distractors": {
        "A": { "reason": "傳導需要粒子振動與碰撞，不能在真空進行。", "misconceptionTag": "混淆真空與熱傳遞介質需求" },
        "B": { "reason": "對流需要流體（液體或氣體）流動，不能在真空進行。", "misconceptionTag": "混淆真空與熱傳遞介質需求" },
        "D": { "reason": "對流需要流體介質，不能在真空進行。", "misconceptionTag": "混淆真空與熱傳遞介質需求" }
      },
      "relatedQs": ["ch2_q02", "ch2_q10", "ch2_q26"]
    },
    "ch2_q21": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q21",
      "title": "太陽能熱水器的水管選材（塗黑的銅管）",
      "topic": "Combined Heat Transfer (綜合傳熱)",
      "subtopic": "保溫與加熱器具設計",
      "type": "圖像",
      "skills": ["結構與功能配對", "實驗與圖像判讀"],
      "difficulty": "中",
      "estTimeSec": 35,
      "focus": "綜合選材——銅（良導熱體，利於熱量傳給水）＋黑色（良好輻射吸收體）。",
      "trap": "要同時滿足「吸熱快（黑色）」與「導熱給水快（銅）」。",
      "distractors": {
        "A": { "reason": "塑膠導熱差、白色吸熱弱，兩項選材皆不利於加熱水。", "misconceptionTag": "混淆良導體與隔熱體" },
        "B": { "reason": "知道黑色吸熱快，但塑膠是不良導熱體，不利熱量傳給水管內的水。", "misconceptionTag": "混淆良導體與隔熱體" },
        "C": { "reason": "知道銅導熱快，但白色會反射輻射，吸熱效率遠低於黑色。", "misconceptionTag": "混淆表面顏色與輻射能力" }
      },
      "relatedQs": ["ch2_q05", "ch2_q34"]
    },
    "ch2_q22": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q22",
      "title": "三種物態由最差到最佳導熱體排序",
      "topic": "Conduction (傳導)",
      "subtopic": "物態與介質導熱排序",
      "type": "概念",
      "skills": ["比較排序"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "物質狀態與導熱能力的一般規律：氣體＜液體＜固體（粒子間距越密，傳導效率越高）。",
      "trap": "看清楚由「最差（poorest）」排到「最佳（best）」。",
      "distractors": {
        "B": { "reason": "固體通常是三態中導熱最好的，不應排在最差。", "misconceptionTag": "混淆物態導熱能力排序" },
        "C": { "reason": "固體導熱一般優於液體。", "misconceptionTag": "混淆物態導熱能力排序" },
        "D": { "reason": "液體導熱一般優於氣體。", "misconceptionTag": "混淆物態導熱能力排序" }
      },
      "relatedQs": ["ch2_q12", "ch2_q19"]
    },
    "ch2_q23": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q23",
      "title": "火柴放在本生燈火焰旁未能點燃",
      "topic": "Conduction (傳導)",
      "subtopic": "導體與絕緣體應用",
      "type": "圖像",
      "skills": ["實驗與圖像判讀", "因果解釋"],
      "difficulty": "中",
      "estTimeSec": 35,
      "focus": "熱空氣向上對流而非向旁；側向傳遞主要依賴空氣，但空氣是不良導熱體。",
      "trap": "火焰旁其實也有輻射與熱源，未點燃的主因是空氣導熱差（且熱氣流主要向上）。",
      "distractors": {
        "A": { "reason": "本生燈火焰溫度非常高，足以點燃火柴。", "misconceptionTag": "實驗條件判斷錯誤" },
        "C": { "reason": "火焰附近其實有強烈的上升對流氣流（只是沒有吹向旁邊）。", "misconceptionTag": "對流位置或方向條件錯誤" },
        "D": { "reason": "火焰明顯會發出熱輻射（甚至可見光）。", "misconceptionTag": "混淆傳導／對流／輻射機制" }
      },
      "relatedQs": ["ch2_q25", "ch2_q28"]
    },
    "ch2_q24": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q24",
      "title": "夏日穿白衣黑褲，腳部比背部更熱",
      "topic": "Radiation (輻射)",
      "subtopic": "表面顏色與吸收發射特性",
      "type": "應用",
      "skills": ["比較排序", "生活應用", "因果解釋"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "顏色對吸收太陽／紅外線輻射的影響——白色比黑色吸收較少紅外線輻射（反射較多）。",
      "trap": "在陽光下照射時比較的是「吸收」而非「發射」。",
      "distractors": {
        "A": { "reason": "題目是站在太陽下受熱，主因是白色「吸收」較少，而非「發射」較少。", "misconceptionTag": "混淆吸收與發射的情境差異" },
        "B": { "reason": "白色是較弱的發射體，且在陽光下的主因是「吸收」差異。", "misconceptionTag": "混淆吸收與發射的情境差異" },
        "D": { "reason": "把黑白兩色的吸收能力搞反了（黑色吸收較多）。", "misconceptionTag": "混淆表面顏色與輻射能力" }
      },
      "relatedQs": ["ch2_q31", "ch2_q34"]
    },
    "ch2_q25": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q25",
      "title": "試管上方煮沸水，底部冰塊仍不熔化",
      "topic": "Combined Heat Transfer (綜合傳熱)",
      "subtopic": "多重傳熱過程與真空判斷",
      "type": "圖像",
      "skills": ["多項陳述判斷", "實驗與圖像判讀"],
      "difficulty": "中",
      "estTimeSec": 45,
      "focus": "經典實驗——證實 (1) 水是不良導熱體，及 (2) 上熱下冷難以形成對流。",
      "trap": "陳述 (3) 錯——金屬網（metal gauze）是良導熱體，其作用僅是壓住冰塊防止浮起，不能阻止熱傳導。",
      "distractors": {
        "B": { "reason": "誤以為金屬網能隔熱，且忽略了上熱下冷難以產生對流。", "misconceptionTag": "混淆良導體與隔熱體" },
        "C": { "reason": "誤以為金屬網能阻止熱傳導，且漏選「水是不良導熱體」。", "misconceptionTag": "混淆良導體與隔熱體" },
        "D": { "reason": "忽略了金屬網本身是良導熱體，只用來固定冰塊不浮起。", "misconceptionTag": "混淆良導體與隔熱體" }
      },
      "relatedQs": ["ch2_q23", "ch2_q28"]
    },
    "ch2_q26": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q26",
      "title": "真空可阻止哪種熱傳遞（傳導及對流）",
      "topic": "Combined Heat Transfer (綜合傳熱)",
      "subtopic": "多重傳熱過程與真空判斷",
      "type": "概念",
      "skills": ["多項陳述判斷", "概念辨析"],
      "difficulty": "中",
      "estTimeSec": 30,
      "focus": "與第 20 題互為反面——真空缺乏粒子，阻止傳導和對流，但無法阻止輻射。",
      "trap": "看清楚題目問的是「阻止（prevent）」還是「可進行（transferred）」。",
      "distractors": {
        "A": { "reason": "漏選對流（對流同樣需要流體介質，真空也可阻止）。", "misconceptionTag": "混淆真空與熱傳遞介質需求" },
        "B": { "reason": "漏選傳導（傳導同樣需要粒子介質，真空也可阻止）。", "misconceptionTag": "混淆真空與熱傳遞介質需求" },
        "C": { "reason": "剛好相反！輻射唯一能穿透真空，真空無法阻止輻射。", "misconceptionTag": "誤以為真空能阻隔輻射" }
      },
      "relatedQs": ["ch2_q02", "ch2_q20"]
    },
    "ch2_q27": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q27",
      "title": "保溫瓶銀色內壁的主要用途（僅減低輻射）",
      "topic": "Radiation (輻射)",
      "subtopic": "表面顏色與吸收發射特性",
      "type": "圖像",
      "skills": ["結構與功能配對", "實驗與圖像判讀"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "精準對應保溫瓶各構造的功能（銀色光亮表面針對輻射）。",
      "trap": "防止傳導與對流是靠「真空層」和「軟木塞」，不是銀色塗層。",
      "distractors": {
        "A": { "reason": "銀色內壁針對的是輻射，傳導由真空層／玻璃／軟木塞負責。", "misconceptionTag": "混淆傳導／對流／輻射機制" },
        "C": { "reason": "防止傳導與對流的是真空層和軟木塞，不是銀色表面。", "misconceptionTag": "混淆傳導／對流／輻射機制" },
        "D": { "reason": "銀色表面只針對輻射，不針對對流。", "misconceptionTag": "混淆傳導／對流／輻射機制" }
      },
      "relatedQs": ["ch2_q01", "ch2_q02", "ch2_q15"]
    },
    "ch2_q28": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q28",
      "title": "如何在水箱製造對流（A 在頂，B 在底）",
      "topic": "Convection (對流)",
      "subtopic": "對流方向與生活實例",
      "type": "圖像",
      "skills": ["多項陳述判斷", "實驗與圖像判讀"],
      "difficulty": "中",
      "estTimeSec": 40,
      "focus": "形成對流的條件——必須「底部加熱」或「頂部冷卻」。冷卻頂部 A 會令上方冷水密度增加而下沉，形成循環。",
      "trap": "頂部加熱（A 熱水本來就輕，停在頂部）與底部冷卻（B 冷水本來就重，停在底部）都無法建立對流。",
      "distractors": {
        "A": { "reason": "在頂部 A 加熱只會讓熱水停在上方，難以形成對流。", "misconceptionTag": "對流位置或方向條件錯誤" },
        "C": { "reason": "在底部 B 冷卻只會讓冷水留在底部，難以形成對流。", "misconceptionTag": "對流位置或方向條件錯誤" },
        "D": { "reason": "只有頂部冷卻 A 能形成對流，頂部加熱 A 不行。", "misconceptionTag": "對流位置或方向條件錯誤" }
      },
      "relatedQs": ["ch2_q06", "ch2_q25", "ch2_q29"]
    },
    "ch2_q29": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q29",
      "title": "底部中央加熱燒杯的對流方向圖",
      "topic": "Convection (對流)",
      "subtopic": "對流方向與生活實例",
      "type": "圖像",
      "skills": ["實驗與圖像判讀"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "對流環流圖判讀——中央底部受熱處水流上升，到頂部向兩側擴散，再沿左右兩邊杯壁下沉返回底部，形成左右對稱的雙環。",
      "trap": "C 的方向剛好相反（中央下沉）；A 是偏左加熱的單環。",
      "distractors": {
        "A": { "reason": "火焰在中央底部，應形成左右對稱的雙環，而非單一環流。", "misconceptionTag": "對流位置或方向條件錯誤" },
        "B": { "reason": "箭頭只有向外發散，沒有顯示冷熱循環的閉合環流。", "misconceptionTag": "對流位置或方向條件錯誤" },
        "C": { "reason": "環流方向完全相反——中央底部受熱處應向上升，而非下沉。", "misconceptionTag": "對流位置或方向條件錯誤" }
      },
      "relatedQs": ["ch2_q06", "ch2_q28"]
    },
    "ch2_q30": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q30",
      "title": "熱水流過水管時的熱流失途徑",
      "topic": "Combined Heat Transfer (綜合傳熱)",
      "subtopic": "多重傳熱過程與真空判斷",
      "type": "應用",
      "skills": ["多項陳述判斷", "生活應用"],
      "difficulty": "中",
      "estTimeSec": 35,
      "focus": "與第 18 題類似，分辨實際管道同時透過管壁傳導、周圍空氣對流及表面輻射散失熱量。",
      "trap": "別漏選任何一種熱傳遞方式。",
      "distractors": {
        "A": { "reason": "忽略了熱水管表面向周圍的輻射散熱。", "misconceptionTag": "對流實例或散熱途徑辨認不全" },
        "B": { "reason": "忽略了管外空氣受熱上升所引起的對流。", "misconceptionTag": "對流實例或散熱途徑辨認不全" },
        "C": { "reason": "忽略了熱量經由管壁往外傳導的過程。", "misconceptionTag": "對流實例或散熱途徑辨認不全" }
      },
      "relatedQs": ["ch2_q18"]
    },
    "ch2_q31": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q31",
      "title": "屋頂塗上甚麼物料可於炎夏保持室內涼爽（白漆）",
      "topic": "Radiation (輻射)",
      "subtopic": "表面顏色與吸收發射特性",
      "type": "應用",
      "skills": ["結構與功能配對", "生活應用"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "應用白色表面良好反射／不良吸收陽光輻射的原理以隔熱。",
      "trap": "深色物料吸收陽光輻射更多，會令屋頂更熱。",
      "distractors": {
        "A": { "reason": "紅磚吸收較多陽光輻射，隔熱效果不及白色反射塗層。", "misconceptionTag": "混淆表面顏色與輻射能力" },
        "B": { "reason": "深色泥土吸收輻射強，會令室內更熱。", "misconceptionTag": "混淆表面顏色與輻射能力" },
        "C": { "reason": "黑漆吸收陽光輻射最強，會令室內更熱。", "misconceptionTag": "混淆表面顏色與輻射能力" }
      },
      "relatedQs": ["ch2_q01", "ch2_q24", "ch2_q34"]
    },
    "ch2_q32": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q32",
      "title": "屋頂與天花之間放置纖維的隔熱原理（困住空氣）",
      "topic": "Conduction (傳導)",
      "subtopic": "導體與絕緣體應用",
      "type": "應用",
      "skills": ["結構與功能配對", "生活應用", "因果解釋"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "纖維物料的隔熱核心原理是困住靜止空氣（traps air），利用空氣導熱性極低且無法流動（防對流）來隔熱。",
      "trap": "讓空氣自由流通反而會加劇對流傳熱。",
      "distractors": {
        "A": { "reason": "若空氣易於通過流動，反而會透過對流加快熱傳遞。", "misconceptionTag": "混淆空氣流動與靜止空氣隔熱" },
        "C": { "reason": "纖維本身並不會保持冰冷，關鍵是困住靜止空氣。", "misconceptionTag": "誤選非物理原因" },
        "D": { "reason": "纖維在屋頂內層夾層，不是靠顏色反射陽光隔熱。", "misconceptionTag": "混淆傳導／對流／輻射機制" }
      },
      "relatedQs": ["ch2_q03", "ch2_q14"]
    },
    "ch2_q33": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q33",
      "title": "對流傳熱的主要原因（流體中的密度差異）",
      "topic": "Convection (對流)",
      "subtopic": "對流原理與密度變化",
      "type": "概念",
      "skills": ["概念辨析", "因果解釋"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "直接區分三種熱傳遞的微觀／物理機制（A 是輻射；B、D 是傳導；C 才是對流）。",
      "trap": "看到「分子振動」是傳導，看到「密度差異＋流體」才是對流。",
      "distractors": {
        "A": { "reason": "紅外線傳遞是輻射，不是對流。", "misconceptionTag": "混淆傳導／對流／輻射機制" },
        "B": { "reason": "固體內的溫差傳熱屬於傳導，固體不能產生對流。", "misconceptionTag": "混淆傳導／對流／輻射機制" },
        "D": { "reason": "分子振動傳遞能量是傳導機制，不是對流。", "misconceptionTag": "混淆傳導／對流／輻射機制" }
      },
      "relatedQs": ["ch2_q06", "ch2_q10"]
    },
    "ch2_q34": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q34",
      "title": "太陽能板塗黑的目的（提升紅外線輻射的吸收）",
      "topic": "Radiation (輻射)",
      "subtopic": "表面顏色與吸收發射特性",
      "type": "應用",
      "skills": ["結構與功能配對", "因果解釋"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "雖然黑色也是良好發射體（D），但太陽能加熱器的設計目的是增加吸收能量。",
      "trap": "要看清裝置的實際目的：散熱器涂黑是為了「發射」，太陽能板塗黑是為了「吸收」。",
      "distractors": {
        "A": { "reason": "塗黑不會改變材質成為良導熱體，它改善的是輻射吸收。", "misconceptionTag": "混淆傳導／對流／輻射機制" },
        "B": { "reason": "塗黑表面與對流無直接關係。", "misconceptionTag": "混淆傳導／對流／輻射機制" },
        "D": { "reason": "黑色確實是好發射體，但太陽能加熱器塗黑的「目的」是吸收陽光，而非散熱發射。", "misconceptionTag": "混淆吸收與發射的情境差異" }
      },
      "relatedQs": ["ch2_q13", "ch2_q21", "ch2_q24"]
    },
    "ch2_q35": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q35",
      "title": "白板與黑板等距放在電暖爐旁",
      "topic": "Radiation (輻射)",
      "subtopic": "表面顏色與吸收發射特性",
      "type": "圖像",
      "skills": ["概念辨析", "實驗與圖像判讀"],
      "difficulty": "中",
      "estTimeSec": 35,
      "focus": "核心原則——「良好吸收體同時亦是良好發射體」（同一條件下黑色表面在吸收及發射兩方面均強於白色表面）。",
      "trap": "不能選「吸收多但發射少」或「吸收少但發射多」。",
      "distractors": {
        "A": { "reason": "把白色與黑色的吸收／發射強弱搞反了（黑色兩者皆強）。", "misconceptionTag": "混淆表面顏色與輻射能力" },
        "B": { "reason": "同一表面吸收與發射能力一致，且黑色吸收比白色多。", "misconceptionTag": "誤以為吸收與發射能力相反" },
        "C": { "reason": "同一表面吸收與發射能力一致，良好吸收體同時也是良好發射體。", "misconceptionTag": "誤以為吸收與發射能力相反" }
      },
      "relatedQs": ["ch2_q15", "ch2_q17"]
    }
  }
};