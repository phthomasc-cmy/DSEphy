window.CHAPTER_ANALYSIS = window.CHAPTER_ANALYSIS || {};

window.CHAPTER_ANALYSIS["3"] = {
  "schemaVersion": "1.0",
  "chapter": "3",
  "chapterTitle": "Chapter 3 Change of state",
  "overview": "這份練習（共 75 題）全面涵蓋物態變化：潛熱公式計算與混合法（E = mℓ、Pt = mℓ）、加熱／冷卻曲線判讀與縮放、測量比潛熱的實驗設計與誤差分析、蒸發／沸騰／凝結的區辨與生活應用，以及物態變化中的微觀分子動能與勢能變化。Part A（Q1–Q55）為 HKCE 歷屆試題；Part B（Q56–Q75）為補充練習。",
  "defaultTargetTimeSec": 55,
  "masteryThresholds": {
    "strong": 80,
    "mid": 50
  },
  "summaryPoints": [
    {
      "label": "潛熱核心原則：溫度不變，只改勢能",
      "text": "熔化／沸騰（吸熱）或凝固／凝結（放熱）期間溫度維持不變，分子平均動能不變，改變的是分子勢能。",
      "relatedQs": ["ch3_q07", "ch3_q09", "ch3_q31", "ch3_q69", "ch3_q72", "ch3_q74"]
    },
    {
      "label": "加熱／冷卻曲線速判口訣",
      "text": "水平線高度＝熔點／沸點；水平線長度＝潛熱總量（同質量下越長 ℓ 越大）；斜線斜率 = P/(mc) = P/C（越陡 C 越小）。加熱功率加倍→斜率加倍、時間減半；質量增加→熔沸點不變、斜率變緩、平台拉長。",
      "relatedQs": ["ch3_q01", "ch3_q12", "ch3_q15", "ch3_q21", "ch3_q32", "ch3_q36", "ch3_q40", "ch3_q49"]
    },
    {
      "label": "冰／水／蒸氣混合計算必查兩件事",
      "text": "① 蒸氣比潛熱（2.26×10⁶）遠大於冰（3.34×10⁵），等質量混合通常停在 100°C 蒸氣水混合物；② 若冰完全熔化後升溫至 θ°C，切勿漏寫 m_i c_w (θ − 0)。",
      "relatedQs": ["ch3_q03", "ch3_q06", "ch3_q25", "ch3_q29", "ch3_q38", "ch3_q41", "ch3_q54"]
    },
    {
      "label": "測量比潛熱實驗兩大禁區",
      "text": "① 測 ℓ_v（汽化）切勿加蓋（蒸氣無法逸出），且沸騰水溫均勻毋須攪拌；② 測 ℓ_f（熔解）必須用碎冰（增加接觸面積）及相同質量的控制組（抵消環境吸熱）。",
      "relatedQs": ["ch3_q14", "ch3_q18", "ch3_q23", "ch3_q24", "ch3_q26"]
    },
    {
      "label": "誤差分析統一公式 ℓ = E / m",
      "text": "先判斷誤差會令測得的 E 偏大／小，或 m（逸出／熔化質量）偏大／小：E↑ 或 m↓ → ℓ 偏大（熱量散失、蒸氣冷凝滴回）；E↓ 或 m↑ → ℓ 偏小（環境吸熱、水濺出杯外）。",
      "relatedQs": ["ch3_q13", "ch3_q28", "ch3_q35", "ch3_q47"]
    },
    {
      "label": "蒸發 vs 沸騰",
      "text": "蒸發發生於任何溫度與液體表面（高動能分子逃逸致液體降溫）；沸騰只於沸點發生在液體內部。兩者皆吸收汽化潛熱。",
      "relatedQs": ["ch3_q43", "ch3_q58", "ch3_q59", "ch3_q63", "ch3_q64", "ch3_q68", "ch3_q70", "ch3_q71"]
    }
  ],
  "questions": {
    "ch3_q01": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1980 Paper II - 14",
      "title": "兩液體冷卻曲線比較",
      "topic": "Heating & Cooling Curves (加熱與冷卻曲線)",
      "subtopic": "曲線斜率、平台與熔沸點判讀",
      "type": "圖像",
      "skills": ["圖像斜率判讀", "多項陳述判斷"],
      "difficulty": "中",
      "estTimeSec": 50,
      "focus": "A 水平線較高→凝固點較高 (1)；A 水平線較長→熔解比潛熱較大 (2)；液態段斜率絕對值 A 較小→比熱容較大 (3)。",
      "trap": "斜率 |ΔT/t| = P/(mc) ∝ 1/c，故「較平緩」代表比熱容較大。",
      "distractors": {
        "A": { "reason": "漏選 (1) 凝固點高低與 (2) 平台長度對應潛熱大小。", "misconceptionTag": "曲線斜率／平台／熔沸點判讀錯誤" },
        "B": { "reason": "漏選 (3)：液態段斜率較平緩代表比熱容較大。", "misconceptionTag": "曲線斜率／平台／熔沸點判讀錯誤" },
        "C": { "reason": "漏選 (1)：A 的水平凝固平台溫度明顯高於 B。", "misconceptionTag": "曲線斜率／平台／熔沸點判讀錯誤" }
      },
      "relatedQs": ["ch3_q12", "ch3_q21", "ch3_q36"]
    },
    "ch3_q02": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1981 Paper II - 10",
      "title": "由沸騰速率與功率求汽化比潛熱",
      "topic": "Latent Heat Calculations & Mixtures (潛熱計算與混合)",
      "subtopic": "E = mℓ 與 Pt = mℓ 基礎計算",
      "type": "計算",
      "skills": ["公式計算", "單位與換算"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "由 P = (m/t)ℓ_v，得 42 = 10⁻⁴ × ℓ_v，故 ℓ_v = 42 × 10⁴ J kg⁻¹。",
      "trap": "留意選項科學記數法的指數（10³ vs 10⁴ vs 10⁵）。",
      "distractors": {
        "A": { "reason": "10⁴ 指數計算少了一位（應為 42 × 10⁴ J kg⁻¹）。", "misconceptionTag": "單位換算錯誤 (g/kg、kJ/J、kWh、min→s)" },
        "B": { "reason": "誤把 42 除以 2（數值運算錯誤）。", "misconceptionTag": "E = Pt = mℓ 移項或比例錯誤" },
        "D": { "reason": "數值與指數皆有誤。", "misconceptionTag": "E = Pt = mℓ 移項或比例錯誤" }
      },
      "relatedQs": ["ch3_q20", "ch3_q34", "ch3_q61"]
    },
    "ch3_q03": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1981 Paper II - 13",
      "title": "等質量 100°C 蒸氣與 0°C 冰混合",
      "topic": "Latent Heat Calculations & Mixtures (潛熱計算與混合)",
      "subtopic": "冰／水／蒸氣混合與熱平衡",
      "type": "計算",
      "skills": ["比例與比較", "概念辨析"],
      "difficulty": "中",
      "estTimeSec": 50,
      "focus": "蒸氣全凝結放熱 2260 kJ/kg，而冰熔化並升至 100°C 僅需 336 + 420 = 756 kJ/kg；剩餘蒸氣仍未凝結，終態為 100°C 水與蒸氣混合物。",
      "trap": "不要被「等質量」與「0°C + 100°C」騙去選 50°C 的水。",
      "distractors": {
        "B": { "reason": "蒸氣放出的汽化潛熱遠大於冰熔化所需，不可能全變成 0°C 水。", "misconceptionTag": "忽略潛熱量級或熱平衡計算錯誤" },
        "C": { "reason": "只用溫度平均 (0+100)/2，完全忽略汽化潛熱遠大於熔解潛熱。", "misconceptionTag": "忽略潛熱量級或熱平衡計算錯誤" },
        "D": { "reason": "只需約 1/3 的蒸氣凝結就能把冰加熱成 100°C 水，故仍有蒸氣剩餘。", "misconceptionTag": "忽略潛熱量級或熱平衡計算錯誤" }
      },
      "relatedQs": ["ch3_q06", "ch3_q38"]
    },
    "ch3_q04": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1982 Paper II - 10",
      "title": "由 T–t 圖求固體熔解比潛熱",
      "topic": "Latent Heat Calculations & Mixtures (潛熱計算與混合)",
      "subtopic": "E = mℓ 與 Pt = mℓ 基礎計算",
      "type": "圖像",
      "skills": ["圖像斜率判讀", "公式計算"],
      "difficulty": "易",
      "estTimeSec": 45,
      "focus": "升溫段與熔化段同為 100 s（等功率），故 mℓ_f = mcΔT → ℓ_f = 1000 × (70 − 20) = 50 000 J kg⁻¹。",
      "trap": "兩段時間相等，可以直接令能量相等而消去質量 m 與時間 t；ΔT 是 70 − 20 = 50°C。",
      "distractors": {
        "A": { "reason": "直接選了比熱容數值，未乘以溫差 50°C。", "misconceptionTag": "E = Pt = mℓ 移項或比例錯誤" },
        "B": { "reason": "誤把初溫 20°C 當成溫差（1000 × 20）。", "misconceptionTag": "忽略初始溫度／溫差計算錯誤" },
        "C": { "reason": "溫差讀數錯誤（誤用 30°C）。", "misconceptionTag": "曲線斜率／平台／熔沸點判讀錯誤" }
      },
      "relatedQs": ["ch3_q08", "ch3_q16", "ch3_q17"]
    },
    "ch3_q05": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1982 Paper II - 22",
      "title": "比較 250 K 升至 400 K 總吸熱最多物質",
      "topic": "Latent Heat Calculations & Mixtures (潛熱計算與混合)",
      "subtopic": "熱能比較與物質狀態判定",
      "type": "計算",
      "skills": ["比例與比較", "公式計算"],
      "difficulty": "中",
      "estTimeSec": 60,
      "focus": "S 在 250 K–400 K 內先熔化（270 K）再沸騰（370 K），經歷兩次相變，且比潛熱 ℓ_f 與 ℓ_v 均為四者最大，故總吸熱最多。",
      "trap": "切勿只比較比熱容 c（S 的 c 最小但潛熱貢獻遠遠主導總能量）。",
      "distractors": {
        "A": { "reason": "P 在 250–400 K 只經歷沸騰，潛熱遠小於 S。", "misconceptionTag": "物質狀態與熔沸點區間判讀錯誤" },
        "B": { "reason": "Q 的 c 最大，但在 250–400 K 內無任何物態變化，缺乏龐大潛熱吸收。", "misconceptionTag": "物質狀態與熔沸點區間判讀錯誤" },
        "C": { "reason": "R 在 250 K 時已為氣態，400 K 仍為氣態，無相變吸熱。", "misconceptionTag": "物質狀態與熔沸點區間判讀錯誤" }
      },
      "relatedQs": ["ch3_q11", "ch3_q19", "ch3_q65"]
    },
    "ch3_q06": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1983 Paper II - 15",
      "title": "1 kg 0°C 冰與 1 kg 100°C 蒸氣混合",
      "topic": "Latent Heat Calculations & Mixtures (潛熱計算與混合)",
      "subtopic": "冰／水／蒸氣混合與熱平衡",
      "type": "計算",
      "skills": ["比例與比較", "概念辨析"],
      "difficulty": "中",
      "estTimeSec": 45,
      "focus": "與第 3 題同理：蒸氣潛熱 2.3×10⁶ J/kg 遠高於冰熔化＋升溫至 100°C 所需，故最終為 100°C 蒸氣與沸水混合物。",
      "trap": "不可誤用溫度平均值猜測為 50°C 的水。",
      "distractors": {
        "A": { "reason": "蒸氣放熱遠大於冰融化所需，不會剩下冰。", "misconceptionTag": "忽略潛熱量級或熱平衡計算錯誤" },
        "C": { "reason": "蒸氣放出的潛熱足以把冰全部熔化並加熱至 100°C。", "misconceptionTag": "忽略潛熱量級或熱平衡計算錯誤" },
        "D": { "reason": "忽略了相變潛熱遠大於升溫所需的顯熱。", "misconceptionTag": "忽略潛熱量級或熱平衡計算錯誤" }
      },
      "relatedQs": ["ch3_q03", "ch3_q38"]
    },
    "ch3_q07": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1984 Paper II - 11",
      "title": "液態萘冷卻曲線判讀",
      "topic": "Heating & Cooling Curves (加熱與冷卻曲線)",
      "subtopic": "曲線斜率、平台與熔沸點判讀",
      "type": "圖像",
      "skills": ["多項陳述判斷", "圖像斜率判讀"],
      "difficulty": "易",
      "estTimeSec": 40,
      "focus": "水平平台 BC 維持在約 70°C，即為萘的熔點／凝固點 (1)。",
      "trap": "BC 期間固液共存 (2 錯)，且持續向環境散失凝固潛熱 (3 錯)。",
      "distractors": {
        "B": { "reason": "BC 段為凝固過程，固體與液體同時存在。", "misconceptionTag": "曲線斜率／平台／熔沸點判讀錯誤" },
        "C": { "reason": "溫度不變不代表不放熱，凝固時仍不斷向外釋放潛熱。", "misconceptionTag": "物態變化時誤以為溫度／動能改變" },
        "D": { "reason": "同時忽略了固液共存與持續散熱兩個基本概念。", "misconceptionTag": "物態變化時誤以為溫度／動能改變" }
      },
      "relatedQs": ["ch3_q10", "ch3_q31", "ch3_q55"]
    },
    "ch3_q08": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1984 Paper II - 10",
      "title": "由升溫時間推算全汽化時間",
      "topic": "Latent Heat Calculations & Mixtures (潛熱計算與混合)",
      "subtopic": "E = mℓ 與 Pt = mℓ 基礎計算",
      "type": "計算",
      "skills": ["比例與比較", "公式計算", "單位與換算"],
      "difficulty": "易",
      "estTimeSec": 45,
      "focus": "定功率下 t₂ / t₁ = ℓ_v / (cΔT) = 2268 / (4.2 × 80) = 6.75，故 t₂ = 10 × 6.75 = 67.5 min。",
      "trap": "溫升 ΔT = 100 − 20 = 80°C，且 c 與 ℓ_v 均為 kJ 單位可直接相消。",
      "distractors": {
        "A": { "reason": "誤把 4.2 算錯倍數或用錯溫差（例如 ΔT = 40°C）。", "misconceptionTag": "E = Pt = mℓ 移項或比例錯誤" },
        "B": { "reason": "比例計算錯誤（可能誤算為 54 min）。", "misconceptionTag": "E = Pt = mℓ 移項或比例錯誤" },
        "D": { "reason": "若誤加上原先 10 分鐘升溫時間會變成 77.5 min，且 75.4 為計算誤差。", "misconceptionTag": "E = Pt = mℓ 移項或比例錯誤" }
      },
      "relatedQs": ["ch3_q04", "ch3_q17"]
    },
    "ch3_q09": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1985 Paper II - 13",
      "title": "水沸騰時所需能量的微觀去向",
      "topic": "Molecular View & Internal Energy (微觀粒子與內能變化)",
      "subtopic": "物態變化中的動能／勢能與熱流",
      "type": "概念",
      "skills": ["多項陳述判斷", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "沸騰時溫度不變，故分子平均動能與平均速率皆不變；吸收能量只用來增加分子勢能 (1)。",
      "trap": "「吸收熱能」不代表分子動能或速率一定增加。",
      "distractors": {
        "B": { "reason": "沸騰期間溫度不變，故分子平均動能不變。", "misconceptionTag": "物態變化時誤以為溫度／動能改變" },
        "C": { "reason": "分子平均速率取決於溫度，沸騰期間不變。", "misconceptionTag": "物態變化時誤以為溫度／動能改變" },
        "D": { "reason": "把沸騰吸熱誤以為只增加動能與速率。", "misconceptionTag": "物態變化時誤以為溫度／動能改變" }
      },
      "relatedQs": ["ch3_q31", "ch3_q72", "ch3_q75"]
    },
    "ch3_q10": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1986 Paper II - 21",
      "title": "冷卻曲線中完全凝固的區間",
      "topic": "Heating & Cooling Curves (加熱與冷卻曲線)",
      "subtopic": "曲線斜率、平台與熔沸點判讀",
      "type": "圖像",
      "skills": ["圖像斜率判讀"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "P 為液態降溫；Q 為固液共存凝固中；R 結束凝固剛轉全固；S 為完全凝固的固態降溫。",
      "trap": "R 段仍包含平台後半段，直到 S 段才是「completely solidified（完全凝固）」。",
      "distractors": {
        "A": { "reason": "P 段處於凝固開始前的液態降溫階段。", "misconceptionTag": "曲線斜率／平台／熔沸點判讀錯誤" },
        "B": { "reason": "Q 段是水平凝固平台，固液共存。", "misconceptionTag": "曲線斜率／平台／熔沸點判讀錯誤" },
        "C": { "reason": "R 段仍處於凝固末期與剛完成瞬間，S 才是完全固態。", "misconceptionTag": "曲線斜率／平台／熔沸點判讀錯誤" }
      },
      "relatedQs": ["ch3_q07", "ch3_q55"]
    },
    "ch3_q11": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1987 Paper II - 26",
      "title": "排列四種加熱／相變能量大小",
      "topic": "Latent Heat Calculations & Mixtures (潛熱計算與混合)",
      "subtopic": "熱能比較與物質狀態判定",
      "type": "概念",
      "skills": ["比較排序"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "一般數量級 c_copper (~400) < c_water (4200) ≪ ℓ_f (3.34×10⁵) < ℓ_v (2.26×10⁶)，故 E₂ < E₄ < E₁ < E₃。",
      "trap": "看清 ascending order（由小到大），並記住汽化潛熱＞熔解潛熱＞水 1°C 顯熱＞銅 1°C 顯熱。",
      "distractors": {
        "B": { "reason": "誤把熔解潛熱排在汽化潛熱之上。", "misconceptionTag": "忽略潛熱量級或熱平衡計算錯誤" },
        "C": { "reason": "把大小順序大致排反了。", "misconceptionTag": "比較排序順序錯誤" },
        "D": { "reason": "銅的比熱容遠小於水，且 E₁ 遠小於 E₃。", "misconceptionTag": "忽略潛熱量級或熱平衡計算錯誤" }
      },
      "relatedQs": ["ch3_q05", "ch3_q50"]
    },
    "ch3_q12": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1988 Paper II - 11",
      "title": "由熔化平台長度比較最大比潛熱",
      "topic": "Heating & Cooling Curves (加熱與冷卻曲線)",
      "subtopic": "曲線斜率、平台與熔沸點判讀",
      "type": "圖像",
      "skills": ["圖像斜率判讀", "比例與比較"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "同質量同功率加熱，熔化所需的水平平台時間越長，熔解比潛熱 ℓ_f 越大（圖 A 平台最長）。",
      "trap": "熔點高低（平台縱軸高度）與比潛熱大小無關，應比較「水平寬度」。",
      "distractors": {
        "B": { "reason": "B 的水平平台較短（斜線段較長），代表 ℓ_f 較小。", "misconceptionTag": "曲線斜率／平台／熔沸點判讀錯誤" },
        "C": { "reason": "C 的水平平台短於 A。", "misconceptionTag": "曲線斜率／平台／熔沸點判讀錯誤" },
        "D": { "reason": "D 的斜率或平台高度與 ℓ_f 無直接關係，且平台時間不如 A 長。", "misconceptionTag": "曲線斜率／平台／熔沸點判讀錯誤" }
      },
      "relatedQs": ["ch3_q01", "ch3_q21", "ch3_q36"]
    },
    "ch3_q13": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1989 Paper II - 18",
      "title": "冰熔解比潛熱結果偏低的原因",
      "topic": "Experiments, Mixtures & Energy Loss (實驗與誤差分析)",
      "subtopic": "測量比潛熱誤差方向判斷",
      "type": "圖像",
      "skills": ["實驗與誤差分析", "因果解釋"],
      "difficulty": "中",
      "estTimeSec": 45,
      "focus": "由 ℓ = E / m：若從環境吸收額外熱量（heat gain），熔化的冰水質量 m 偏大，計算出的 ℓ 便偏低。",
      "trap": "熱量散失、水留在漏斗或冰低於 0°C 全都會令計算出的 ℓ「偏高」。",
      "distractors": {
        "B": { "reason": "熱量散失令電熱器需要供應更多 E（或熔冰 m 更少），結果會「偏高」。", "misconceptionTag": "實驗誤差方向判斷相反 (ℓ = E/m)" },
        "C": { "reason": "水留在漏斗令燒杯測得的 m 偏小，算出來的 ℓ 會「偏高」。", "misconceptionTag": "實驗誤差方向判斷相反 (ℓ = E/m)" },
        "D": { "reason": "冰低於 0°C 需額外能量升溫至 0°C，E 偏大令 ℓ 結果「偏高」。", "misconceptionTag": "實驗誤差方向判斷相反 (ℓ = E/m)" }
      },
      "relatedQs": ["ch3_q28", "ch3_q35", "ch3_q47"]
    },
    "ch3_q14": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1990 Paper II - 21",
      "title": "汽化比潛熱實驗錯誤步驟（選錯）",
      "topic": "Experiments, Mixtures & Energy Loss (實驗與誤差分析)",
      "subtopic": "測量比潛熱實驗步驟與控制組",
      "type": "圖像",
      "skills": ["反向選錯", "實驗與誤差分析"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "測汽化比潛熱必須讓蒸氣自由逸出才能測到質量減少量 m；加蓋 (A) 會令實驗失效。",
      "trap": "別把「測比熱容 c 要加蓋減散熱」的規則誤套在「測汽化比潛熱 ℓ_v」上！",
      "distractors": {
        "B": { "reason": "避免過劇沸騰防止水濺出是正確做法；留意題目問 NOT correct。", "misconceptionTag": "審題忽略否定詞" },
        "C": { "reason": "杯身包棉花可減少向環境散熱，是正確做法。", "misconceptionTag": "審題忽略否定詞" },
        "D": { "reason": "多次測量取平均可減少隨機誤差，是正確做法。", "misconceptionTag": "審題忽略否定詞" }
      },
      "relatedQs": ["ch3_q23", "ch3_q26"]
    },
    "ch3_q15": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1990 Paper II - 22",
      "title": "加熱功率加倍後的 T–t 圖變化",
      "topic": "Heating & Cooling Curves (加熱與冷卻曲線)",
      "subtopic": "改變功率或質量對曲線的影響",
      "type": "圖像",
      "skills": ["圖像斜率判讀", "比例與比較"],
      "difficulty": "中",
      "estTimeSec": 45,
      "focus": "功率由 20 W 加倍至 40 W：熔點不變（平台高度相同），到達熔點時間及熔化所需時間均減半（斜率加倍、平台縮短一半）→ 圖 A。",
      "trap": "熔點由物質決定，不會隨加熱功率改變。",
      "distractors": {
        "B": { "reason": "功率加倍後時間應減半（圖形橫向壓縮），不應拉長。", "misconceptionTag": "E = Pt = mℓ 移項或比例錯誤" },
        "C": { "reason": "功率不影響物質的熔點，平台高度不應下降。", "misconceptionTag": "曲線斜率／平台／熔沸點判讀錯誤" },
        "D": { "reason": "熔化段時間同樣會減半，平台不應維持原長度。", "misconceptionTag": "曲線斜率／平台／熔沸點判讀錯誤" }
      },
      "relatedQs": ["ch3_q32", "ch3_q49"]
    },
    "ch3_q16": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1991 Paper II - 18",
      "title": "由網格 T–t 圖求熔解比潛熱",
      "topic": "Latent Heat Calculations & Mixtures (潛熱計算與混合)",
      "subtopic": "E = mℓ 與 Pt = mℓ 基礎計算",
      "type": "圖像",
      "skills": ["圖像斜率判讀", "公式計算", "單位與換算"],
      "difficulty": "易",
      "estTimeSec": 50,
      "focus": "由圖讀出平台起終時間 100 s 至 500 s（Δt = 400 s）；ℓ_f = Pt / m = (400 × 400) / 0.4 = 400 kJ kg⁻¹。",
      "trap": "平台時間是「500 − 100 = 400 s」，不是直接用終點 500 s！",
      "distractors": {
        "A": { "reason": "質量或時間小數點／比例出錯。", "misconceptionTag": "E = Pt = mℓ 移項或比例錯誤" },
        "B": { "reason": "忘記除以質量 0.4 kg（算出總能量 160 kJ）。", "misconceptionTag": "E = Pt = mℓ 移項或比例錯誤" },
        "D": { "reason": "直接用平台終點 500 s 代入，忘記減去起點 100 s（400×500/0.4 = 500 kJ/kg）。", "misconceptionTag": "曲線斜率／平台／熔沸點判讀錯誤" }
      },
      "relatedQs": ["ch3_q04", "ch3_q52"]
    },
    "ch3_q17": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1992 Paper II - 17",
      "title": "由升溫時間計算水全汽化時間",
      "topic": "Latent Heat Calculations & Mixtures (潛熱計算與混合)",
      "subtopic": "E = mℓ 與 Pt = mℓ 基礎計算",
      "type": "計算",
      "skills": ["比例與比較", "公式計算"],
      "difficulty": "易",
      "estTimeSec": 45,
      "focus": "t₂ = t₁ × ℓ_v / (cΔT) = 10 × 2.268×10⁶ / (4200 × 80) = 67.5 min。",
      "trap": "注意溫差是 100 − 20 = 80°C，不要誤代 100°C。",
      "distractors": {
        "A": { "reason": "誤用 ΔT = 100°C（10 × 2.268×10⁶ / (4200×100) = 54 min）。", "misconceptionTag": "忽略初始溫度／溫差計算錯誤" },
        "B": { "reason": "比例計算誤差。", "misconceptionTag": "E = Pt = mℓ 移項或比例錯誤" },
        "D": { "reason": "67.5 + 10 = 77.5 min 是「由 20°C 算起的總時間」，題目只問沸水完全汽化所需時間。", "misconceptionTag": "審題忽略起訖範圍" }
      },
      "relatedQs": ["ch3_q08", "ch3_q04"]
    },
    "ch3_q18": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1994 Paper II - 17",
      "title": "雙漏斗測冰熔解比潛熱的安全／準確措施",
      "topic": "Experiments, Mixtures & Energy Loss (實驗與誤差分析)",
      "subtopic": "測量比潛熱實驗步驟與控制組",
      "type": "圖像",
      "skills": ["實驗與誤差分析"],
      "difficulty": "易",
      "estTimeSec": 40,
      "focus": "使用碎冰（crushed ice）可增加冰與電熱器的接觸面積，確保熱量充分傳給冰塊。",
      "trap": "必須用「正熔化的 0°C 冰」（非遠低於 0°C）、兩漏斗冰量相等，且有控制組抵消環境吸熱。",
      "distractors": {
        "B": { "reason": "低於 0°C 的冰會多消耗熱量升溫至 0°C，造成實驗誤差。", "misconceptionTag": "控制組／實驗步驟理解錯誤" },
        "C": { "reason": "控制組與實驗組條件必須一致，兩漏斗冰的質量應相同。", "misconceptionTag": "控制組／實驗步驟理解錯誤" },
        "D": { "reason": "漏斗 Y 本身就是用來抵消環境吸熱的控制組，不必包隔熱物料。", "misconceptionTag": "控制組／實驗步驟理解錯誤" }
      },
      "relatedQs": ["ch3_q24"]
    },
    "ch3_q19": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1995 Paper II - 19",
      "title": "判斷室溫 20°C 時為液態的物質",
      "topic": "Latent Heat Calculations & Mixtures (潛熱計算與混合)",
      "subtopic": "熱能比較與物質狀態判定",
      "type": "概念",
      "skills": ["概念辨析"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "液態條件：熔點 ＜ 20°C ＜ 沸點。Q（−39°C 至 357°C）符合條件。",
      "trap": "P 與 R 在 20°C 低於熔點為固態；S 高於沸點為氣態。",
      "distractors": {
        "A": { "reason": "20°C 低於 P 的熔點 25°C，故為固態。", "misconceptionTag": "物質狀態與熔沸點區間判讀錯誤" },
        "C": { "reason": "20°C 低於 R 的熔點 44°C，故為固態。", "misconceptionTag": "物質狀態與熔沸點區間判讀錯誤" },
        "D": { "reason": "20°C 高於 S 的沸點 −183°C，故為氣態。", "misconceptionTag": "物質狀態與熔沸點區間判讀錯誤" }
      },
      "relatedQs": ["ch3_q05", "ch3_q65"]
    },
    "ch3_q20": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1995 Paper II - 22",
      "title": "熔化 0.5 kg 銅所需能量表達式",
      "topic": "Latent Heat Calculations & Mixtures (潛熱計算與混合)",
      "subtopic": "E = mℓ 與 Pt = mℓ 基礎計算",
      "type": "計算",
      "skills": ["代數表達", "公式計算"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "物體已處於熔點，只需套用 E = mℓ_f = 0.5 × 2.1 × 10⁵ J。",
      "trap": "1080°C（熔點）是多餘資訊，切勿代入相變公式。",
      "distractors": {
        "A": { "reason": "把質量 m 除掉了而非相乘（應為 m × ℓ_f）。", "misconceptionTag": "E = Pt = mℓ 移項或比例錯誤" },
        "C": { "reason": "誤把熔點溫度 1080°C 代進潛熱公式中。", "misconceptionTag": "誤把熔點／沸點溫度代入潛熱公式" },
        "D": { "reason": "誤除以熔點溫度 1080°C（潛熱計算不涉及溫度）。", "misconceptionTag": "誤把熔點／沸點溫度代入潛熱公式" }
      },
      "relatedQs": ["ch3_q02", "ch3_q56"]
    },
    "ch3_q21": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1996 Paper II - 21",
      "title": "比較兩固體 X 與 Y 的加熱曲線",
      "topic": "Heating & Cooling Curves (加熱與冷卻曲線)",
      "subtopic": "曲線斜率、平台與熔沸點判讀",
      "type": "圖像",
      "skills": ["多項陳述判斷", "圖像斜率判讀"],
      "difficulty": "中",
      "estTimeSec": 45,
      "focus": "X 平台較低→熔點較低 (1 錯)；X 斜率較陡→比熱容 c 較小 (2)；X 平台較短→熔解比潛熱較小 (3)。",
      "trap": "看清 X 的水平平台位置低於 Y，且寬度短於 Y。",
      "distractors": {
        "A": { "reason": "X 水平段溫度較低，故熔點應低於 Y。", "misconceptionTag": "曲線斜率／平台／熔沸點判讀錯誤" },
        "B": { "reason": "漏選 (2)：斜率越陡，代表比熱容 c 越小。", "misconceptionTag": "混淆熱容量／比熱容與比潛熱" },
        "C": { "reason": "誤判熔點高低，且漏選 (3) 平台較短代表 ℓ_f 較小。", "misconceptionTag": "曲線斜率／平台／熔沸點判讀錯誤" }
      },
      "relatedQs": ["ch3_q01", "ch3_q12", "ch3_q36"]
    },
    "ch3_q22": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1996 Paper II - 19",
      "title": "含 20% 能量損耗的汽化比潛熱計算",
      "topic": "Latent Heat Calculations & Mixtures (潛熱計算與混合)",
      "subtopic": "E = mℓ 與 Pt = mℓ 基礎計算",
      "type": "計算",
      "skills": ["公式計算", "實驗與誤差分析"],
      "difficulty": "中",
      "estTimeSec": 45,
      "focus": "液體實際吸熱為輸出的 80%：150 × 200 × (1 − 20%) = 0.02 × ℓ_v → ℓ_v = 1.2 × 10⁶ J kg⁻¹。",
      "trap": "別漏乘 (1 − 20%) = 0.8，也別誤乘 0.2。",
      "distractors": {
        "A": { "reason": "質量或小數點／能量比例錯誤。", "misconceptionTag": "E = Pt = mℓ 移項或比例錯誤" },
        "B": { "reason": "數量級錯誤（少算了 10³ 以上的倍數）。", "misconceptionTag": "E = Pt = mℓ 移項或比例錯誤" },
        "C": { "reason": "誤乘損耗率 20%（0.2）而非吸收率 80%（0.8）：150×200×0.2/0.02 = 3.0×10⁵。", "misconceptionTag": "忽略熱量損耗或能量流向" }
      },
      "relatedQs": ["ch3_q34", "ch3_q44", "ch3_q52"]
    },
    "ch3_q23": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1996 Paper II - 20",
      "title": "改善汽化比潛熱實驗準確度的措施",
      "topic": "Experiments, Mixtures & Energy Loss (實驗與誤差分析)",
      "subtopic": "測量比潛熱實驗步驟與控制組",
      "type": "圖像",
      "skills": ["多項陳述判斷", "實驗與誤差分析"],
      "difficulty": "易",
      "estTimeSec": 40,
      "focus": "將發熱線圈完全浸入液體 (2) 可防止熱量直接散失至空氣，提升準確度。",
      "trap": "不可加蓋 (1 錯，蒸氣需逸出)；沸騰中水溫已均勻無須攪拌 (3 錯)。",
      "distractors": {
        "A": { "reason": "測汽化比潛熱不可加蓋，否則蒸氣無法離開燒杯。", "misconceptionTag": "誤以為汽化實驗可加蓋或須攪拌" },
        "C": { "reason": "既不可加蓋，沸水也無須額外攪拌。", "misconceptionTag": "誤以為汽化實驗可加蓋或須攪拌" },
        "D": { "reason": "沸騰液體內部劇烈對流溫度已均勻，攪拌並不能提升準確度。", "misconceptionTag": "誤以為汽化實驗可加蓋或須攪拌" }
      },
      "relatedQs": ["ch3_q14", "ch3_q26", "ch3_q35"]
    },
    "ch3_q24": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1998 Paper II - 20",
      "title": "雙漏斗測 ℓ_f 非必要預防措施（選錯）",
      "topic": "Experiments, Mixtures & Energy Loss (實驗與誤差分析)",
      "subtopic": "測量比潛熱實驗步驟與控制組",
      "type": "圖像",
      "skills": ["反向選錯", "實驗與誤差分析"],
      "difficulty": "易",
      "estTimeSec": 40,
      "focus": "控制組 Y 本身就是為了抵消從環境吸收的熱量，故不必要在漏斗上加蓋 (A)。",
      "trap": "看清題目問 not an essential precaution（非必要措施）。",
      "distractors": {
        "B": { "reason": "使用正在熔化的 0°C 冰是必須的，以防冰低於 0°C。", "misconceptionTag": "審題忽略否定詞" },
        "C": { "reason": "電熱器完全插進冰塊減少向環境散熱，是必要措施。", "misconceptionTag": "審題忽略否定詞" },
        "D": { "reason": "控制組與實驗組須使用相同質量的冰才能準確抵消環境吸熱。", "misconceptionTag": "審題忽略否定詞" }
      },
      "relatedQs": ["ch3_q18"]
    },
    "ch3_q25": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1998 Paper II - 22",
      "title": "冰塊熔於溫水的熱平衡列式",
      "topic": "Latent Heat Calculations & Mixtures (潛熱計算與混合)",
      "subtopic": "冰／水／蒸氣混合與熱平衡",
      "type": "計算",
      "skills": ["代數表達", "公式計算"],
      "difficulty": "中",
      "estTimeSec": 45,
      "focus": "水放熱 = 0.3 × 4200 × (20 − 14) = 0.3×4200×6；冰吸熱（熔化＋升溫至 14°C）= 0.02L + 0.02×4200×14。",
      "trap": "留意兩邊各自的溫差（冷水 20−14 = 6°C；熔冰後的水 14−0 = 14°C），且 0.02 不要誤乘進 4200×14。",
      "distractors": {
        "B": { "reason": "符號與溫差皆錯（冰吸熱應為相加且升溫 14°C）。", "misconceptionTag": "忘記熔冰後的水亦會升溫吸熱" },
        "C": { "reason": "把熔冰後水的溫升誤寫成 6°C（應為 14 − 0 = 14°C）。", "misconceptionTag": "忘記熔冰後的水亦會升溫吸熱" },
        "D": { "reason": "括號錯誤，導致 14 誤乘到潛熱項 0.02L 上。", "misconceptionTag": "E = Pt = mℓ 移項或比例錯誤" }
      },
      "relatedQs": ["ch3_q29", "ch3_q41", "ch3_q54"]
    },
    "ch3_q26": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 1999 Paper II - 17",
      "title": "改善液體汽化比潛熱實驗的方法",
      "topic": "Experiments, Mixtures & Energy Loss (實驗與誤差分析)",
      "subtopic": "測量比潛熱實驗步驟與控制組",
      "type": "圖像",
      "skills": ["實驗與誤差分析"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "用棉花包裹燒杯 (A) 可減少向空氣散熱，改善準確度。",
      "trap": "不可加蓋 (B)、不必攪拌沸騰液體 (C)。",
      "distractors": {
        "B": { "reason": "加蓋會阻止蒸氣逸出，導致無法測量蒸發質量 m。", "misconceptionTag": "誤以為汽化實驗可加蓋或須攪拌" },
        "C": { "reason": "沸騰液體溫度已均勻，攪拌並無幫助。", "misconceptionTag": "誤以為汽化實驗可加蓋或須攪拌" },
        "D": { "reason": "較短導線並不會顯著改變浸入式電熱器本身的供熱功率（焦耳計／電源供應端）。", "misconceptionTag": "控制組／實驗步驟理解錯誤" }
      },
      "relatedQs": ["ch3_q14", "ch3_q23", "ch3_q35"]
    },
    "ch3_q27": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2000 Paper II - 18",
      "title": "計算將 70°C 果汁冷卻至 0°C 最少冰塊質量",
      "topic": "Latent Heat Calculations & Mixtures (潛熱計算與混合)",
      "subtopic": "冰／水／蒸氣混合與熱平衡",
      "type": "計算",
      "skills": ["公式計算"],
      "difficulty": "易",
      "estTimeSec": 45,
      "focus": "果汁放熱 = 冰熔解吸熱：0.2 × 4000 × 70 = m × 3.34×10⁵ → m ≈ 0.17 kg。",
      "trap": "終溫是 0°C，故冰只需熔化，不需再升溫。",
      "distractors": {
        "B": { "reason": "計算誤差（56000 / 334000 = 0.168 ≈ 0.17 kg）。", "misconceptionTag": "忽略潛熱量級或熱平衡計算錯誤" },
        "C": { "reason": "可能誤代入錯誤質量或錯誤比熱容。", "misconceptionTag": "忽略潛熱量級或熱平衡計算錯誤" },
        "D": { "reason": "可能是忘記乘質量 0.2 kg（錯用 1 kg 或錯小數點）。", "misconceptionTag": "忽略潛熱量級或熱平衡計算錯誤" }
      },
      "relatedQs": ["ch3_q41", "ch3_q48"]
    },
    "ch3_q28": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2000 Paper II - 21",
      "title": "導致測得 ℓ_v 偏大的實驗誤差",
      "topic": "Experiments, Mixtures & Energy Loss (實驗與誤差分析)",
      "subtopic": "測量比潛熱誤差方向判斷",
      "type": "圖像",
      "skills": ["多項陳述判斷", "實驗與誤差分析"],
      "difficulty": "中",
      "estTimeSec": 50,
      "focus": "由 ℓ_v = E / m：散熱至環境 (E 偏大) (1) 與蒸氣冷凝滴回 (m 偏小) (2) 均令結果偏大。",
      "trap": "沸水濺出 (3) 會令讀數下降幅度 m 偏大，反而令 ℓ_v 偏小。",
      "distractors": {
        "A": { "reason": "漏選 (2)：蒸氣冷凝滴回令記錄的蒸發質量 m 偏小，ℓ_v 亦會偏大。", "misconceptionTag": "實驗誤差方向判斷相反 (ℓ = E/m)" },
        "B": { "reason": "水濺出令 m 偏大，ℓ_v 應偏小；且漏選了 (1) 與 (2)。", "misconceptionTag": "實驗誤差方向判斷相反 (ℓ = E/m)" },
        "D": { "reason": "漏選 (1) 散熱，且誤把水濺出 (3) 判成令結果偏大。", "misconceptionTag": "實驗誤差方向判斷相反 (ℓ = E/m)" }
      },
      "relatedQs": ["ch3_q13", "ch3_q35", "ch3_q47"]
    },
    "ch3_q29": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2001 Paper II - 16",
      "title": "加熱冰水混合物求原有水的質量",
      "topic": "Latent Heat Calculations & Mixtures (潛熱計算與混合)",
      "subtopic": "冰／水／蒸氣混合與熱平衡",
      "type": "計算",
      "skills": ["公式計算"],
      "difficulty": "中",
      "estTimeSec": 60,
      "focus": "總吸熱 = 熔冰潛熱 + (原水 + 熔冰後的水)升溫至 4°C：25000 = 0.05×3.34×10⁵ + (0.05 + x)×4200×4 → x ≈ 0.44 kg。",
      "trap": "最後升溫 4°C 的水質量是「0.05 + x」，別忘記加上剛熔化的 0.05 kg 冰！",
      "distractors": {
        "A": { "reason": "計算錯誤（可能多減了質量或算術出錯）。", "misconceptionTag": "忘記熔冰後的水亦會升溫吸熱" },
        "C": { "reason": "忘記加上剛熔化的 0.05 kg 冰水，算出 0.05 + x = 0.49 kg。", "misconceptionTag": "忘記熔冰後的水亦會升溫吸熱" },
        "D": { "reason": "可能把 0.05 冰熔解潛熱漏乘或算錯單位。", "misconceptionTag": "忽略潛熱量級或熱平衡計算錯誤" }
      },
      "relatedQs": ["ch3_q25", "ch3_q41", "ch3_q54"]
    },
    "ch3_q30": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2001 Paper II - 30",
      "title": "等質量兩液體升溫速率較快的推論",
      "topic": "Heating & Cooling Curves (加熱與冷卻曲線)",
      "subtopic": "曲線斜率、平台與熔沸點判讀",
      "type": "概念",
      "skills": ["多項陳述判斷", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "由 E = mcΔT，等質量同功率下 P 升溫較快，唯一確定的是 P 比熱容較小 (3)。",
      "trap": "升溫快慢與沸點高低 (2) 及比潛熱大小 (1) 均無關。",
      "distractors": {
        "A": { "reason": "升溫階段尚未相變，與比潛熱大小無關。", "misconceptionTag": "混淆熱容量／比熱容與比潛熱" },
        "C": { "reason": "比潛熱與沸點皆不影響液體升溫速率。", "misconceptionTag": "物態變化時誤以為溫度／動能改變" },
        "D": { "reason": "升溫速率只由熱容量（同質量即比熱容）決定，與沸點無關。", "misconceptionTag": "混淆熱容量／比熱容與比潛熱" }
      },
      "relatedQs": ["ch3_q01", "ch3_q21"]
    },
    "ch3_q31": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2001 Paper II - 18",
      "title": "冷卻曲線凝固段 PQ 的能量與分子變化",
      "topic": "Molecular View & Internal Energy (微觀粒子與內能變化)",
      "subtopic": "物態變化中的動能／勢能與熱流",
      "type": "圖像",
      "skills": ["多項陳述判斷", "圖像斜率判讀"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "液態轉固態（凝固）期間持續向環境放熱，分子平均勢能減少 (3)。",
      "trap": "冷卻曲線中 PQ 是「釋放潛熱」（不是吸收，也不是停止散熱）。",
      "distractors": {
        "A": { "reason": "凝固期間物體仍不斷向環境散失能量（潛熱）。", "misconceptionTag": "內能／熱／溫度／分子速度混淆" },
        "C": { "reason": "冷卻凝固是「釋放」潛熱而非吸收，且持續散熱。", "misconceptionTag": "混淆凝結放熱與蒸發吸熱" },
        "D": { "reason": "由液態轉固態是釋放潛熱，不是吸收潛熱。", "misconceptionTag": "混淆凝結放熱與蒸發吸熱" }
      },
      "relatedQs": ["ch3_q07", "ch3_q09", "ch3_q74"]
    },
    "ch3_q32": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2002 Paper II - 19",
      "title": "減少固體質量後的加熱曲線變化",
      "topic": "Heating & Cooling Curves (加熱與冷卻曲線)",
      "subtopic": "改變功率或質量對曲線的影響",
      "type": "圖像",
      "skills": ["圖像斜率判讀", "比例與比較"],
      "difficulty": "中",
      "estTimeSec": 45,
      "focus": "同物料質量減少：熔點不變（平台同高），升溫斜率變陡（較快達熔點），熔化平台亦縮短 → 圖 C。",
      "trap": "留意圖 A 熔點變高、圖 D 熔點變低、圖 B 斜率未變，皆不正確。",
      "distractors": {
        "A": { "reason": "質量減少不會改變物質的熔點，平台高度不應上升。", "misconceptionTag": "曲線斜率／平台／熔沸點判讀錯誤" },
        "B": { "reason": "質量減少後熱容量 C 變小，升溫段斜率應變陡（較早到達熔點）。", "misconceptionTag": "曲線斜率／平台／熔沸點判讀錯誤" },
        "D": { "reason": "質量減少不會令熔點下降。", "misconceptionTag": "曲線斜率／平台／熔沸點判讀錯誤" }
      },
      "relatedQs": ["ch3_q15", "ch3_q49"]
    },
    "ch3_q33": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2003 Paper II - 21",
      "title": "由電子秤讀數–時間圖判讀（選錯誤項）",
      "topic": "Experiments, Mixtures & Energy Loss (實驗與誤差分析)",
      "subtopic": "測量比潛熱實驗步驟與控制組",
      "type": "圖像",
      "skills": ["反向選錯", "圖像斜率判讀", "實驗與誤差分析"],
      "difficulty": "中",
      "estTimeSec": 55,
      "focus": "計算比熱容 c 應為 (1000 t₁) / (m₂ ΔT)，選項 C 漏除了溫升 ΔT（故不正確）。",
      "trap": "題目問 incorrect；0 至 t₁ 質量不變為升溫期，t₁ 後質量下降為沸騰期。",
      "distractors": {
        "A": { "reason": "t₁ 開始質量減少確實代表開始沸騰；留意題目問 incorrect。", "misconceptionTag": "審題忽略否定詞" },
        "B": { "reason": "沸騰前 t = 0 至 t₁ 吸熱升溫是正確描述。", "misconceptionTag": "審題忽略否定詞" },
        "D": { "reason": "沸騰段 ΔE = 1000(t₂−t₁)、Δm = m₂−m₁，故 ℓ_v 公式正確。", "misconceptionTag": "控制組／實驗步驟理解錯誤" }
      },
      "relatedQs": ["ch3_q52"]
    },
    "ch3_q34": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2004 Paper II - 19",
      "title": "用千瓦時計讀數計算汽化比潛熱",
      "topic": "Latent Heat Calculations & Mixtures (潛熱計算與混合)",
      "subtopic": "E = mℓ 與 Pt = mℓ 基礎計算",
      "type": "計算",
      "skills": ["公式計算", "單位與換算"],
      "difficulty": "易",
      "estTimeSec": 45,
      "focus": "E = 0.10 × 3.6×10⁶ = 360 000 J；m = 1.60 − 1.45 = 0.15 kg；ℓ_v = 360 000 / 0.15 = 2.40 × 10⁶ J kg⁻¹。",
      "trap": "記得 1 kWh = 3.6 × 10⁶ J，且 m 是「質量差 0.15 kg」而非剩餘質量 1.45 kg。",
      "distractors": {
        "A": { "reason": "誤除以總質量 1.60 kg（360000 / 1.60 = 2.25 × 10⁵）。", "misconceptionTag": "單位換算錯誤 (g/kg、kJ/J、kWh、min→s)" },
        "B": { "reason": "誤除以剩餘質量 1.45 kg（360000 / 1.45 = 2.48 × 10⁵）。", "misconceptionTag": "單位換算錯誤 (g/kg、kJ/J、kWh、min→s)" },
        "D": { "reason": "千瓦時換算或除法出現錯誤。", "misconceptionTag": "E = Pt = mℓ 移項或比例錯誤" }
      },
      "relatedQs": ["ch3_q02", "ch3_q22", "ch3_q35"]
    },
    "ch3_q35": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2004 Paper II - 20",
      "title": "改用保麗龍杯與完全浸入電熱器對 ℓ_v 影響",
      "topic": "Experiments, Mixtures & Energy Loss (實驗與誤差分析)",
      "subtopic": "測量比潛熱誤差方向判斷",
      "type": "概念",
      "skills": ["實驗與誤差分析", "因果解釋"],
      "difficulty": "中",
      "estTimeSec": 45,
      "focus": "兩項改善措施均減少熱量散失至空氣，使所需供給能量 E 減少，由 ℓ_v = E/m，計算出的 ℓ_v 兩者皆「下降（更接近真值）」。",
      "trap": "原本有散熱會令測得的 ℓ_v 偏大，因此減少散熱會令結果「下降」。",
      "distractors": {
        "A": { "reason": "完全浸入電熱器同樣減少散熱，ℓ_v 應下降而非上升。", "misconceptionTag": "實驗誤差方向判斷相反 (ℓ = E/m)" },
        "C": { "reason": "減少散熱會令所需 E 減小，ℓ_v 應下降。", "misconceptionTag": "實驗誤差方向判斷相反 (ℓ = E/m)" },
        "D": { "reason": "換用隔熱較佳的保麗龍杯會減少散熱，ℓ_v 應下降。", "misconceptionTag": "實驗誤差方向判斷相反 (ℓ = E/m)" }
      },
      "relatedQs": ["ch3_q13", "ch3_q28", "ch3_q47"]
    },
    "ch3_q36": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2004 Paper II - 18",
      "title": "兩物質 P 與 Q 加熱曲線綜合判斷",
      "topic": "Heating & Cooling Curves (加熱與冷卻曲線)",
      "subtopic": "曲線斜率、平台與熔沸點判讀",
      "type": "圖像",
      "skills": ["圖像斜率判讀", "比例與比較"],
      "difficulty": "中",
      "estTimeSec": 45,
      "focus": "由圖見 P 在固態段斜率較 Q 平緩，而斜率 ∝ 1/c，故 P 在固態的比熱容大於 Q (B)。",
      "trap": "P 的熔點平台溫度高於 Q，且平台時間短於 Q（ℓ_f 較小）。",
      "distractors": {
        "A": { "reason": "由圖明顯可見 P 的熔點高於 Q。", "misconceptionTag": "曲線斜率／平台／熔沸點判讀錯誤" },
        "C": { "reason": "P 的熔化平台時間短於 Q，故 P 的 ℓ_f 較小。", "misconceptionTag": "曲線斜率／平台／熔沸點判讀錯誤" },
        "D": { "reason": "P 到達沸點所需總時間短於 Q，故所需總能量較少。", "misconceptionTag": "曲線斜率／平台／熔沸點判讀錯誤" }
      },
      "relatedQs": ["ch3_q01", "ch3_q21", "ch3_q40"]
    },
    "ch3_q37": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2005 Paper II - 9",
      "title": "夏天落冷氣巴士眼鏡起霧再變清",
      "topic": "Evaporation, Boiling & Condensation (蒸發、沸騰與凝結)",
      "subtopic": "凝結、冷卻效應與生活應用",
      "type": "圖像",
      "skills": ["生活應用", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "水蒸氣遇冷鏡片「凝結（condensation）」成水霧，之後鏡片回暖，水滴「蒸發（evaporation）」變回水蒸氣。",
      "trap": "水霧消失是液體轉氣體（evaporation），不是熔解（fusion）。",
      "distractors": {
        "B": { "reason": "水霧變清是液體變氣體的「蒸發」，不是固變液的「熔解」。", "misconceptionTag": "混淆凝結放熱與蒸發吸熱" },
        "C": { "reason": "起霧是水蒸氣「凝結」成小水滴，不是凝固（結冰）。", "misconceptionTag": "混淆凝結放熱與蒸發吸熱" },
        "D": { "reason": "起霧與變清分別為凝結與蒸發，與凝固／熔解無關。", "misconceptionTag": "混淆凝結放熱與蒸發吸熱" }
      },
      "relatedQs": ["ch3_q66"]
    },
    "ch3_q38": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2005 Paper II - 33",
      "title": "等質量沸水與熔冰混合後的終態",
      "topic": "Latent Heat Calculations & Mixtures (潛熱計算與混合)",
      "subtopic": "冰／水／蒸氣混合與熱平衡",
      "type": "計算",
      "skills": ["公式計算"],
      "difficulty": "中",
      "estTimeSec": 50,
      "focus": "質量 m 可相消：(3.34×10⁵) + 4200(θ − 0) = 4200(100 − θ) → θ ≈ 10.2°C，為高於 0°C 的水。",
      "trap": "沸水降至 0°C 可放熱 4.2×10⁵ J/kg，高於熔冰所需的 3.34×10⁵ J/kg，故冰會全熔且水溫超過 0°C。",
      "distractors": {
        "A": { "reason": "沸水放熱大於冰熔化所需潛熱，故終溫高於 0°C。", "misconceptionTag": "忘記熔冰後的水亦會升溫吸熱" },
        "C": { "reason": "冰全部熔化仍有餘熱令水升溫至約 10.2°C。", "misconceptionTag": "忽略潛熱量級或熱平衡計算錯誤" },
        "D": { "reason": "已知兩者「質量相等」，方程兩邊的 m 會完全相消。", "misconceptionTag": "忽略等質量可消去未知數" }
      },
      "relatedQs": ["ch3_q03", "ch3_q06", "ch3_q41"]
    },
    "ch3_q39": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2006 Paper II - 10",
      "title": "太空梭隔熱罩的理想熱性質",
      "topic": "Evaporation, Boiling & Condensation (蒸發、沸騰與凝結)",
      "subtopic": "凝結、冷卻效應與生活應用",
      "type": "概念",
      "skills": ["多項陳述判斷", "生活應用"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "需要極高熔點防止熔化 (2) 與高比熱容減少溫升 (3)，並應為不良導熱體阻止熱量傳入艙內。",
      "trap": "隔熱罩目的在於阻熱，不可用良導熱體 (1 錯)。",
      "distractors": {
        "A": { "reason": "隔熱罩必須是「不良」導熱體才能阻止熱傳入。", "misconceptionTag": "混淆良導體與隔熱體" },
        "B": { "reason": "漏選 (2)：重返大氣層高溫極高，必須具備極高熔點。", "misconceptionTag": "概念辨析不全" },
        "C": { "reason": "誤選良導熱體 (1)，漏選高比熱容 (3)。", "misconceptionTag": "混淆良導體與隔熱體" }
      },
      "relatedQs": ["ch3_q51"]
    },
    "ch3_q40": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2006 Paper II - 11",
      "title": "由 T–t 曲線判斷錯誤陳述（選錯）",
      "topic": "Heating & Cooling Curves (加熱與冷卻曲線)",
      "subtopic": "曲線斜率、平台與熔沸點判讀",
      "type": "圖像",
      "skills": ["反向選錯", "圖像斜率判讀"],
      "difficulty": "易",
      "estTimeSec": 40,
      "focus": "由圖可見熔化段（0°C 平台）時間短於汽化段（80°C 平台），故 ℓ_f 應「小於」ℓ_v（D 錯）。",
      "trap": "看清楚題目要求選 incorrect（不正確）。",
      "distractors": {
        "A": { "reason": "0°C 位於圖中物質的熔點與沸點之間（或熔化階段），題意判其為液態正確；留意題目問 incorrect。", "misconceptionTag": "審題忽略否定詞" },
        "B": { "reason": "上方水平段 80°C 確為沸點。", "misconceptionTag": "審題忽略否定詞" },
        "C": { "reason": "固態斜率比氣態陡，代表固態比熱容確實較小。", "misconceptionTag": "曲線斜率／平台／熔沸點判讀錯誤" }
      },
      "relatedQs": ["ch3_q21", "ch3_q36"]
    },
    "ch3_q41": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2006 Paper II - 12",
      "title": "計算將 80°C 果汁降至 20°C 最少冰塊數",
      "topic": "Latent Heat Calculations & Mixtures (潛熱計算與混合)",
      "subtopic": "冰／水／蒸氣混合與熱平衡",
      "type": "計算",
      "skills": ["公式計算"],
      "difficulty": "中",
      "estTimeSec": 65,
      "focus": "m_i (3.34×10⁵) + m_i (4200)(20−0) = 2×4700×(80−20) → m_i = 1.35 kg → 1.35 / 0.15 = 9 塊。",
      "trap": "別忘了熔化後的冰水還會從 0°C 升溫至 20°C 吸收額外熱量！",
      "distractors": {
        "B": { "reason": "若計算出多於 9 塊可能漏算熔冰升溫項或小數進位錯誤。", "misconceptionTag": "忘記熔冰後的水亦會升溫吸熱" },
        "C": { "reason": "若忽略冰水從 0°C 升至 20°C 的吸熱：564000 / 334000 = 1.69 kg → 約 11.2 塊。", "misconceptionTag": "忘記熔冰後的水亦會升溫吸熱" },
        "D": { "reason": "忘記計算熔化後的冰水亦吸收 4200×20 的熱量。", "misconceptionTag": "忘記熔冰後的水亦會升溫吸熱" }
      },
      "relatedQs": ["ch3_q25", "ch3_q27", "ch3_q48"]
    },
    "ch3_q42": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2007 Paper II - 7",
      "title": "水高汽化比潛熱的現象應用",
      "topic": "Evaporation, Boiling & Condensation (蒸發、沸騰與凝結)",
      "subtopic": "凝結、冷卻效應與生活應用",
      "type": "概念",
      "skills": ["多項陳述判斷", "生活應用"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "100°C 蒸氣燙傷較沸水嚴重 (3)，正因為蒸氣凝結時釋放龐大的汽化比潛熱。",
      "trap": "汽車冷卻劑 (1) 與沿海溫和氣候 (2) 都是源於水的「高比熱容」，而非汽化比潛熱！",
      "distractors": {
        "A": { "reason": "汽車冷卻劑靠的是水的高「比熱容」。", "misconceptionTag": "混淆熱容量／比熱容與比潛熱" },
        "B": { "reason": "沿海溫差小靠的是水的高「比熱容」。", "misconceptionTag": "混淆熱容量／比熱容與比潛熱" },
        "D": { "reason": "混淆了「高比熱容」(1,2) 與「高汽化比潛熱」(3) 的應用例子。", "misconceptionTag": "混淆熱容量／比熱容與比潛熱" }
      },
      "relatedQs": ["ch3_q53", "ch3_q66"]
    },
    "ch3_q43": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2007 Paper II - 34",
      "title": "蒸發機制的正確描述",
      "topic": "Evaporation, Boiling & Condensation (蒸發、沸騰與凝結)",
      "subtopic": "蒸發與沸騰區辨及影響因素",
      "type": "概念",
      "skills": ["多項陳述判斷", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "蒸發只在液體表面發生 (1)，溫度越高速率越快 (2)。",
      "trap": "高能分子逃逸後，剩餘分子的平均動能應「下降」（令液體降溫），故 (3) 錯。",
      "distractors": {
        "B": { "reason": "蒸發後剩餘液體分子平均動能下降，且漏選 (2)。", "misconceptionTag": "忽略蒸發冷卻原理（高動能分子逃逸）" },
        "C": { "reason": "蒸發後剩餘液體會變冷，分子平均動能下降。", "misconceptionTag": "忽略蒸發冷卻原理（高動能分子逃逸）" },
        "D": { "reason": "誤以為蒸發後剩餘分子的平均動能會上升。", "misconceptionTag": "忽略蒸發冷卻原理（高動能分子逃逸）" }
      },
      "relatedQs": ["ch3_q58", "ch3_q64"]
    },
    "ch3_q44": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2007 Paper II - 8",
      "title": "同時升溫與部分汽化的鍋爐功率計算",
      "topic": "Latent Heat Calculations & Mixtures (潛熱計算與混合)",
      "subtopic": "E = mℓ 與 Pt = mℓ 基礎計算",
      "type": "計算",
      "skills": ["公式計算", "單位與換算"],
      "difficulty": "中",
      "estTimeSec": 60,
      "focus": "P(20×60) = 2×4200×(100−20) + (2−1.7)×2.26×10⁶ → 1200P = 672000 + 678000 → P = 1125 W。",
      "trap": "20 分鐘須換成 1200 秒，且汽化質量是「2 − 1.7 = 0.3 kg」（不是 1.7 kg）。",
      "distractors": {
        "A": { "reason": "只算了升溫或只算了汽化其中一項能量（約少了一半）。", "misconceptionTag": "忽略熱量損耗或能量流向" },
        "B": { "reason": "漏掉了蒸發 0.3 kg 所需的汽化潛熱或算錯溫差。", "misconceptionTag": "E = Pt = mℓ 移項或比例錯誤" },
        "D": { "reason": "誤用剩餘質量 1.7 kg 作為汽化質量代入。", "misconceptionTag": "單位換算錯誤 (g/kg、kJ/J、kWh、min→s)" }
      },
      "relatedQs": ["ch3_q22", "ch3_q52"]
    },
    "ch3_q45": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2008 Paper II - 34",
      "title": "比較不同溫度與質量的水分子平均速率",
      "topic": "Molecular View & Internal Energy (微觀粒子與內能變化)",
      "subtopic": "物態變化中的動能／勢能與熱流",
      "type": "概念",
      "skills": ["比較排序", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "分子平均速率取決於分子平均動能，即取決於「溫度」；100°C 的蒸氣溫度最高，速率最大。",
      "trap": "不要被「0.1 g（質量最小）」誤導，分子平均速率與質量多少無關。",
      "distractors": {
        "A": { "reason": "−10°C 溫度最低，分子平均速率最小。", "misconceptionTag": "內能／熱／溫度／分子速度混淆" },
        "B": { "reason": "0°C 冰溫度低於室溫水與 100°C 蒸氣。", "misconceptionTag": "內能／熱／溫度／分子速度混淆" },
        "C": { "reason": "雖然質量最大，但室溫低於 100°C，平均分子速率不及蒸氣。", "misconceptionTag": "內能／熱／溫度／分子速度混淆" }
      },
      "relatedQs": ["ch3_q73", "ch3_q75"]
    },
    "ch3_q46": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2008 Paper II - 11",
      "title": "熱流方向與物態變化的陳述判斷",
      "topic": "Molecular View & Internal Energy (微觀粒子與內能變化)",
      "subtopic": "物態變化中的動能／勢能與熱流",
      "type": "概念",
      "skills": ["多項陳述判斷", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "能量必從「較高溫度」流向「較低溫度」(3)。",
      "trap": "熱流不取決於內能高低 (1 錯)；物態變化也可能是「放熱」（如凝固／凝結），未必是吸熱 (2 錯)。",
      "distractors": {
        "A": { "reason": "物態變化（凝固、凝結）也可以是「釋放」能量。", "misconceptionTag": "物態變化時誤以為溫度／動能改變" },
        "C": { "reason": "熱流由溫度決定（非內能），且凝固會放熱。", "misconceptionTag": "內能／熱／溫度／分子速度混淆" },
        "D": { "reason": "高內能物體溫度可能反而較低，不能決定熱流方向。", "misconceptionTag": "內能／熱／溫度／分子速度混淆" }
      },
      "relatedQs": ["ch3_q09", "ch3_q74", "ch3_q75"]
    },
    "ch3_q47": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2009 Paper II - 12",
      "title": "水濺出與蒸氣冷凝滴回對 ℓ_v 影響",
      "topic": "Experiments, Mixtures & Energy Loss (實驗與誤差分析)",
      "subtopic": "測量比潛熱誤差方向判斷",
      "type": "圖像",
      "skills": ["實驗與誤差分析", "因果解釋"],
      "difficulty": "中",
      "estTimeSec": 45,
      "focus": "由 ℓ = E / m：(I) 水濺出令讀數減少量 m 偏大 → ℓ 偏小；(II) 蒸氣冷凝滴回令 m 偏小 → ℓ 偏大。",
      "trap": "一定要明確寫出「m 是電子秤質量減少量」，再套 ℓ = E/m 判斷反比關係。",
      "distractors": {
        "A": { "reason": "把 (I) 與 (II) 對 m（及最終 ℓ）的影響方向剛好搞反了。", "misconceptionTag": "實驗誤差方向判斷相反 (ℓ = E/m)" },
        "B": { "reason": "水濺出令測得 m 偏大，ℓ 應減小。", "misconceptionTag": "實驗誤差方向判斷相反 (ℓ = E/m)" },
        "C": { "reason": "蒸氣冷凝滴回令測得 m 偏小，ℓ 應增大。", "misconceptionTag": "實驗誤差方向判斷相反 (ℓ = E/m)" }
      },
      "relatedQs": ["ch3_q13", "ch3_q28", "ch3_q35"]
    },
    "ch3_q48": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2009 Paper II - 10",
      "title": "將 20°C 汽水降至 0°C 最少冰量",
      "topic": "Latent Heat Calculations & Mixtures (潛熱計算與混合)",
      "subtopic": "冰／水／蒸氣混合與熱平衡",
      "type": "計算",
      "skills": ["公式計算"],
      "difficulty": "易",
      "estTimeSec": 40,
      "focus": "m × 3.34×10⁵ = 0.3 × 5300 × (20 − 0) → m = 0.0952 kg ≈ 0.10 kg。",
      "trap": "留意題目寫汽水的比熱容為 5300（不是水的 4200）。",
      "distractors": {
        "A": { "reason": "若誤代入水的比熱容 4200：0.3×4200×20 / 334000 = 0.075 ≈ 0.08 kg。", "misconceptionTag": "忽略潛熱量級或熱平衡計算錯誤" },
        "C": { "reason": "計算式列錯或質量／溫差代錯。", "misconceptionTag": "忽略潛熱量級或熱平衡計算錯誤" },
        "D": { "reason": "忘記乘上汽水質量 0.3 kg（31800 × 10 / 334000 ≈ 0.95 等位數錯誤）。", "misconceptionTag": "忽略潛熱量級或熱平衡計算錯誤" }
      },
      "relatedQs": ["ch3_q27", "ch3_q41"]
    },
    "ch3_q49": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2009 Paper II - 11",
      "title": "增加固體質量後的加熱曲線",
      "topic": "Heating & Cooling Curves (加熱與冷卻曲線)",
      "subtopic": "改變功率或質量對曲線的影響",
      "type": "圖像",
      "skills": ["圖像斜率判讀", "比例與比較"],
      "difficulty": "易",
      "estTimeSec": 40,
      "focus": "質量增加、同物料同功率：熔點仍維持 60°C，但升溫斜率變緩（超過 60 s 才達熔點）→ 圖 D。",
      "trap": "質量改變不會影響物質的熔點（排除 B、C）。",
      "distractors": {
        "A": { "reason": "質量增加需要「更長」時間（超過 60 s）才達熔點，斜率應更平緩。", "misconceptionTag": "曲線斜率／平台／熔沸點判讀錯誤" },
        "B": { "reason": "物質熔點不隨質量改變，不應升高超過 60°C。", "misconceptionTag": "曲線斜率／平台／熔沸點判讀錯誤" },
        "C": { "reason": "物質熔點不隨質量改變，不應低於 60°C。", "misconceptionTag": "曲線斜率／平台／熔沸點判讀錯誤" }
      },
      "relatedQs": ["ch3_q15", "ch3_q32"]
    },
    "ch3_q50": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2010 Paper II - 8",
      "title": "比較三種固體哪個最先開始熔化",
      "topic": "Latent Heat Calculations & Mixtures (潛熱計算與混合)",
      "subtopic": "熱能比較與物質狀態判定",
      "type": "計算",
      "skills": ["比例與比較", "公式計算"],
      "difficulty": "易",
      "estTimeSec": 40,
      "focus": "表內給的是「熱容量 C（J °C⁻¹）」（已含質量），故只需計 E = CΔT：P = 59400 J、Q = 56000 J、R = 57600 J → Q 最先。",
      "trap": "題目給的是「熱容量 C」不是「比熱容 c」，因此不需要知道質量就能算！",
      "distractors": {
        "A": { "reason": "P 的 C 雖最小但熔點高，CΔT = 59400 J 反而最大。", "misconceptionTag": "忽略初始溫度／溫差計算錯誤" },
        "C": { "reason": "R 的熔點雖最低但 C 大，CΔT = 57600 J 仍大於 Q 的 56000 J。", "misconceptionTag": "忽略初始溫度／溫差計算錯誤" },
        "D": { "reason": "混淆了熱容量 C（單位 J °C⁻¹）與比熱容 c（J kg⁻¹ °C⁻¹），C 本身已包含質量。", "misconceptionTag": "混淆熱容量／比熱容與比潛熱" }
      },
      "relatedQs": ["ch3_q05", "ch3_q11"]
    },
    "ch3_q51": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2010 Paper II - 9",
      "title": "紙盤燒水而紙不著火的原因",
      "topic": "Evaporation, Boiling & Condensation (蒸發、沸騰與凝結)",
      "subtopic": "凝結、冷卻效應與生活應用",
      "type": "圖像",
      "skills": ["多項陳述判斷", "生活應用"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "熱量迅速傳遞給水 (1)，而水沸騰時最高溫維持在 100°C，低於紙的燃點 (2)。",
      "trap": "火焰與紙盤之間持續有熱量傳遞（(3) 錯）。",
      "distractors": {
        "B": { "reason": "火焰持續向紙盤傳熱（再由水帶走），(3) 錯誤。", "misconceptionTag": "忽略熱量損耗或能量流向" },
        "C": { "reason": "漏選了關鍵條件 (2) 水沸騰時溫度維持 100°C，且誤選 (3)。", "misconceptionTag": "忽略熱量損耗或能量流向" },
        "D": { "reason": "火焰與紙盤之間確實持續進行熱傳遞。", "misconceptionTag": "混淆良導體與隔熱體" }
      },
      "relatedQs": ["ch3_q39", "ch3_q69"]
    },
    "ch3_q52": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2010 Paper II - 11",
      "title": "由電子秤讀數圖估算電熱器功率",
      "topic": "Latent Heat Calculations & Mixtures (潛熱計算與混合)",
      "subtopic": "E = mℓ 與 Pt = mℓ 基礎計算",
      "type": "圖像",
      "skills": ["圖像斜率判讀", "公式計算", "單位與換算"],
      "difficulty": "中",
      "estTimeSec": 50,
      "focus": "沸騰汽化發生在 t = 2 至 7 min（Δt = 5 × 60 = 300 s），Δm = 0.05 kg；P = 0.05 × 2.26×10⁶ / 300 ≈ 377 W。",
      "trap": "切勿把前 2 分鐘未沸騰的升溫時間算進 Δt！",
      "distractors": {
        "A": { "reason": "誤代入了水的比熱容或算錯時間區間。", "misconceptionTag": "E = Pt = mℓ 移項或比例錯誤" },
        "B": { "reason": "誤用總時間 7 分鐘（420 s）除以總質量減少量（0.05×2.26×10⁶/420 ≈ 269 W）。", "misconceptionTag": "單位換算錯誤 (g/kg、kJ/J、kWh、min→s)" },
        "D": { "reason": "可能誤代了 t = 2 分鐘或其他錯誤數值。", "misconceptionTag": "E = Pt = mℓ 移項或比例錯誤" }
      },
      "relatedQs": ["ch3_q16", "ch3_q33", "ch3_q61"]
    },
    "ch3_q53": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2010 Paper II - 10",
      "title": "游泳上岸後感到涼快的原因",
      "topic": "Evaporation, Boiling & Condensation (蒸發、沸騰與凝結)",
      "subtopic": "凝結、冷卻效應與生活應用",
      "type": "概念",
      "skills": ["多項陳述判斷", "生活應用"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "皮膚上的水蒸發 (1)，並從皮膚吸收汽化比潛熱。",
      "trap": "不是熔解潛熱 (2 錯)，也不是「釋放」汽化潛熱 (3 錯)。",
      "distractors": {
        "B": { "reason": "蒸發是從皮膚「吸收」汽化比潛熱，而非釋放。", "misconceptionTag": "混淆凝結放熱與蒸發吸熱" },
        "C": { "reason": "液體變氣體涉及的是「汽化」比潛熱，不是「熔解」比潛熱。", "misconceptionTag": "混淆熱容量／比熱容與比潛熱" },
        "D": { "reason": "同時誤判了潛熱種類（熔解 vs 汽化）與吸放熱方向。", "misconceptionTag": "混淆凝結放熱與蒸發吸熱" }
      },
      "relatedQs": ["ch3_q67", "ch3_q71"]
    },
    "ch3_q54": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2011 Paper II - 9",
      "title": "由冰水混合降溫圖求冰熔解比潛熱",
      "topic": "Latent Heat Calculations & Mixtures (潛熱計算與混合)",
      "subtopic": "冰／水／蒸氣混合與熱平衡",
      "type": "圖像",
      "skills": ["圖像斜率判讀", "公式計算"],
      "difficulty": "中",
      "estTimeSec": 60,
      "focus": "Q 點達平衡溫度 40°C：(0.15)ℓ_f + (0.15)(4200)(40−0) = (1)(4200)(60−40) → ℓ_f = 3.92 × 10⁵ J kg⁻¹。",
      "trap": "切勿忘記計入熔化後的 0.15 kg 冰水由 0°C 升至 40°C 所吸收的熱量。",
      "distractors": {
        "A": { "reason": "3.34×10⁵ 是課本標準值，應依據圖中平衡溫度 40°C 計算。", "misconceptionTag": "忽略題目數據直接背答案" },
        "C": { "reason": "計算錯誤（可能溫差或質量代入有誤）。", "misconceptionTag": "忽略潛熱量級或熱平衡計算錯誤" },
        "D": { "reason": "忘記扣去熔冰水升溫至 40°C 所需的熱量（84000 / 0.15 = 5.60 × 10⁵）。", "misconceptionTag": "忘記熔冰後的水亦會升溫吸熱" }
      },
      "relatedQs": ["ch3_q25", "ch3_q41", "ch3_q55"]
    },
    "ch3_q55": {
      "part": "Part A：HKCE 歷屆試題",
      "source": "HKCE 2011 Paper II - 10",
      "title": "冰水混合溫度–時間曲線的正確描述",
      "topic": "Heating & Cooling Curves (加熱與冷卻曲線)",
      "subtopic": "曲線斜率、平台與熔沸點判讀",
      "type": "圖像",
      "skills": ["圖像斜率判讀", "實驗與誤差分析"],
      "difficulty": "中",
      "estTimeSec": 45,
      "focus": "曲線於 R 後漸趨穩定在 20°C，表示周圍環境溫度為 20°C (D)。",
      "trap": "PQ 段是溫水放熱給冰使冰熔化（不是水吸潛熱）；QR 段是 40°C 混合物向 20°C 環境散熱。",
      "distractors": {
        "A": { "reason": "方向寫反：是冰從溫水吸收潛熱（溫水放熱）。", "misconceptionTag": "忽略熱量損耗或能量流向" },
        "B": { "reason": "冰在熔化期間溫度維持 0°C 不變。", "misconceptionTag": "曲線斜率／平台／熔沸點判讀錯誤" },
        "C": { "reason": "40°C 的水高於室溫 20°C，是向環境放熱而非吸熱。", "misconceptionTag": "控制組／實驗步驟理解錯誤" }
      },
      "relatedQs": ["ch3_q07", "ch3_q54"]
    },
    "ch3_q56": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q56",
      "title": "製冰機將 10 kg 水結冰所需時間",
      "topic": "Latent Heat Calculations & Mixtures (潛熱計算與混合)",
      "subtopic": "E = mℓ 與 Pt = mℓ 基礎計算",
      "type": "計算",
      "skills": ["代數表達", "單位與換算"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "t = mℓ_f / P = (10 × 334 × 1000) / 500 s。",
      "trap": "334 的單位是 kJ kg⁻¹，必須乘以 1000 換成 J kg⁻¹。",
      "distractors": {
        "A": { "reason": "忘記把 kJ 換算成 J（少乘 1000）。", "misconceptionTag": "單位換算錯誤 (g/kg、kJ/J、kWh、min→s)" },
        "B": { "reason": "公式上下倒置且未換算 kJ → J。", "misconceptionTag": "E = Pt = mℓ 移項或比例錯誤" },
        "D": { "reason": "把 t = mℓ/P 的分子與分母倒置了。", "misconceptionTag": "E = Pt = mℓ 移項或比例錯誤" }
      },
      "relatedQs": ["ch3_q20", "ch3_q57"]
    },
    "ch3_q57": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q57",
      "title": "150 W 電熱器熔化 30 g 冰所需時間",
      "topic": "Latent Heat Calculations & Mixtures (潛熱計算與混合)",
      "subtopic": "E = mℓ 與 Pt = mℓ 基礎計算",
      "type": "計算",
      "skills": ["公式計算", "單位與換算"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "t = (0.03 × 334000) / 150 = 66.8 s。",
      "trap": "留意 30 g = 0.03 kg，且答案單位是 seconds（秒）而非 minutes（分鐘）。",
      "distractors": {
        "A": { "reason": "計算錯誤（可能除以 300 W）。", "misconceptionTag": "E = Pt = mℓ 移項或比例錯誤" },
        "C": { "reason": "忘記把 30 g 換成 0.03 kg，導致數值大了 1000 倍。", "misconceptionTag": "單位換算錯誤 (g/kg、kJ/J、kWh、min→s)" },
        "D": { "reason": "算對了數值 66.8，但錯選單位 minutes（應為 seconds）。", "misconceptionTag": "單位換算錯誤 (g/kg、kJ/J、kWh、min→s)" }
      },
      "relatedQs": ["ch3_q56", "ch3_q61"]
    },
    "ch3_q58": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q58",
      "title": "蒸發與沸騰的區別",
      "topic": "Evaporation, Boiling & Condensation (蒸發、沸騰與凝結)",
      "subtopic": "蒸發與沸騰區辨及影響因素",
      "type": "概念",
      "skills": ["多項陳述判斷", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "蒸發發生於任何溫度 (1) 及液體表面 (2)；沸騰只在沸點發生於整個液體內部。",
      "trap": "蒸發與沸騰都是液體轉氣體，兩者皆須吸收汽化比潛熱 (3 錯)。",
      "distractors": {
        "B": { "reason": "蒸發同樣需要吸收汽化比潛熱，且漏選 (2)。", "misconceptionTag": "混淆蒸發與沸騰的條件及差異" },
        "C": { "reason": "蒸發也需要吸收汽化比潛熱，且漏選 (1)。", "misconceptionTag": "混淆蒸發與沸騰的條件及差異" },
        "D": { "reason": "誤以為蒸發不吸收汽化比潛熱。", "misconceptionTag": "混淆蒸發與沸騰的條件及差異" }
      },
      "relatedQs": ["ch3_q43", "ch3_q63", "ch3_q69"]
    },
    "ch3_q59": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q59",
      "title": "加快濕衣晾乾的方法",
      "topic": "Evaporation, Boiling & Condensation (蒸發、沸騰與凝結)",
      "subtopic": "蒸發與沸騰區辨及影響因素",
      "type": "概念",
      "skills": ["多項陳述判斷", "生活應用"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "增加表面積（攤開）(1)、提高氣溫 (2) 與吹風 (3) 皆能加快蒸發速率。",
      "trap": "三項全都是加快蒸發的基本條件。",
      "distractors": {
        "A": { "reason": "漏選 (3)：通風／吹風能帶走水蒸氣，加快蒸發。", "misconceptionTag": "蒸發速率影響因素判斷錯誤" },
        "B": { "reason": "漏選 (2)：提高溫度會加快分子逃逸與蒸發速率。", "misconceptionTag": "蒸發速率影響因素判斷錯誤" },
        "C": { "reason": "漏選 (1)：增加暴露表面積能加快蒸發。", "misconceptionTag": "蒸發速率影響因素判斷錯誤" }
      },
      "relatedQs": ["ch3_q70"]
    },
    "ch3_q60": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q60",
      "title": "向乙醚吹氣令杯底水膜結冰實驗",
      "topic": "Evaporation, Boiling & Condensation (蒸發、沸騰與凝結)",
      "subtopic": "凝結、冷卻效應與生活應用",
      "type": "圖像",
      "skills": ["多項陳述判斷", "實驗與誤差分析"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "吹氣加速乙醚蒸發 (1)，蒸發吸熱令燒杯劇烈降溫，外壁形成水霧 (2) 且杯底水膜結冰 (3)。",
      "trap": "揮發性液體快速蒸發的吸熱效應足以把燒杯底的水凍成冰。",
      "distractors": {
        "A": { "reason": "漏選 (3)：乙醚迅速蒸發可把杯底薄水膜冷卻至結冰。", "misconceptionTag": "忽略蒸發冷卻原理（高動能分子逃逸）" },
        "B": { "reason": "漏選 (2)：冷燒杯外壁會令空氣中水蒸氣凝結起霧。", "misconceptionTag": "忽略蒸發冷卻原理（高動能分子逃逸）" },
        "C": { "reason": "漏選 (1)：吹氣確實加速了乙醚蒸發。", "misconceptionTag": "忽略蒸發冷卻原理（高動能分子逃逸）" }
      },
      "relatedQs": ["ch3_q64", "ch3_q71"]
    },
    "ch3_q61": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q61",
      "title": "計算流汗的冷卻速率（W 或 J s⁻¹）",
      "topic": "Latent Heat Calculations & Mixtures (潛熱計算與混合)",
      "subtopic": "E = mℓ 與 Pt = mℓ 基礎計算",
      "type": "計算",
      "skills": ["公式計算", "單位與換算"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "P = mℓ_v / t = (0.1 × 2.26×10⁶) / (10 × 60) ≈ 377 J s⁻¹。",
      "trap": "單位是 J s⁻¹，故必須將 10 分鐘換成 600 秒。",
      "distractors": {
        "B": { "reason": "計算多乘了 2 倍（可能除錯時間）。", "misconceptionTag": "E = Pt = mℓ 移項或比例錯誤" },
        "C": { "reason": "忘記把 10 分鐘換成秒（只除以 10 得 22600 J min⁻¹）。", "misconceptionTag": "單位換算錯誤 (g/kg、kJ/J、kWh、min→s)" },
        "D": { "reason": "除錯時間 6 s（小數點位數錯誤）。", "misconceptionTag": "單位換算錯誤 (g/kg、kJ/J、kWh、min→s)" }
      },
      "relatedQs": ["ch3_q02", "ch3_q52", "ch3_q57"]
    },
    "ch3_q62": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q62",
      "title": "雪櫃製冷循環的物態變化",
      "topic": "Evaporation, Boiling & Condensation (蒸發、沸騰與凝結)",
      "subtopic": "凝結、冷卻效應與生活應用",
      "type": "概念",
      "skills": ["多項陳述判斷", "生活應用"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "雪種在雪櫃內蒸發吸熱 (1)，在機背冷凝管凝結放熱 (2)，並透過機背散熱管釋熱至室外 (3)。",
      "trap": "三項陳述完整描述了雪櫃循環。",
      "distractors": {
        "A": { "reason": "漏選 (3)：從食物吸走的熱量確實透過雪櫃背面散出。", "misconceptionTag": "混淆凝結放熱與蒸發吸熱" },
        "B": { "reason": "漏選 (2)：雪種凝結時會釋出汽化潛熱。", "misconceptionTag": "混淆凝結放熱與蒸發吸熱" },
        "C": { "reason": "漏選 (1)：雪種蒸發時從食物吸收熱量降溫。", "misconceptionTag": "混淆凝結放熱與蒸發吸熱" }
      },
      "relatedQs": ["ch3_q53", "ch3_q60"]
    },
    "ch3_q63": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q63",
      "title": "25°C 室溫水的蒸發與沸騰起始溫度",
      "topic": "Evaporation, Boiling & Condensation (蒸發、沸騰與凝結)",
      "subtopic": "蒸發與沸騰區辨及影響因素",
      "type": "概念",
      "skills": ["概念辨析"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "蒸發可在任何溫度發生，故 25°C 即開始；沸騰須到沸點 100°C 才開始。",
      "trap": "不可把蒸發和沸騰都當成 50°C 或 100°C。",
      "distractors": {
        "A": { "reason": "水在標準大氣壓下的沸點是 100°C，不是 50°C。", "misconceptionTag": "混淆蒸發與沸騰的條件及差異" },
        "C": { "reason": "蒸發在任何溫度皆可開始，沸騰則於 100°C。", "misconceptionTag": "混淆蒸發與沸騰的條件及差異" },
        "D": { "reason": "蒸發不需等到 100°C（100°C 是沸騰溫度）。", "misconceptionTag": "混淆蒸發與沸騰的條件及差異" }
      },
      "relatedQs": ["ch3_q58", "ch3_q69"]
    },
    "ch3_q64": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q64",
      "title": "蒸發時逃逸分子能量與液體溫度變化",
      "topic": "Evaporation, Boiling & Condensation (蒸發、沸騰與凝結)",
      "subtopic": "蒸發與沸騰區辨及影響因素",
      "type": "概念",
      "skills": ["概念辨析", "因果解釋"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "「高（high）」動能分子從表面逃逸，令剩餘液體平均動能下降，故液體溫度「下降（decrease）」。",
      "trap": "高能分子帶走能量，剩餘液體必然降溫。",
      "distractors": {
        "A": { "reason": "逃逸的是高動能分子，剩餘液體應降溫而非升溫。", "misconceptionTag": "忽略蒸發冷卻原理（高動能分子逃逸）" },
        "B": { "reason": "逃逸的是具較高（high）動能的分子。", "misconceptionTag": "忽略蒸發冷卻原理（高動能分子逃逸）" },
        "C": { "reason": "高能分子離開後，剩餘液體溫度會下降而非上升。", "misconceptionTag": "忽略蒸發冷卻原理（高動能分子逃逸）" }
      },
      "relatedQs": ["ch3_q43", "ch3_q60", "ch3_q71"]
    },
    "ch3_q65": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q65",
      "title": "判斷 1000°C 時為液態的元素",
      "topic": "Latent Heat Calculations & Mixtures (潛熱計算與混合)",
      "subtopic": "熱能比較與物質狀態判定",
      "type": "概念",
      "skills": ["概念辨析"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "鋁（Al）熔點 660°C ＜ 1000°C ＜ 沸點 2470°C，故在 1000°C 為液態。",
      "trap": "水銀與氯在 1000°C 早已沸騰為氣態；鐵仍低於熔點 1540°C 為固態。",
      "distractors": {
        "B": { "reason": "1000°C 高於水銀沸點 357°C，故為氣態。", "misconceptionTag": "物質狀態與熔沸點區間判讀錯誤" },
        "C": { "reason": "1000°C 遠高於氯沸點 −35°C，故為氣態。", "misconceptionTag": "物質狀態與熔沸點區間判讀錯誤" },
        "D": { "reason": "1000°C 低於鐵熔點 1540°C，故為固態。", "misconceptionTag": "物質狀態與熔沸點區間判讀錯誤" }
      },
      "relatedQs": ["ch3_q05", "ch3_q19"]
    },
    "ch3_q66": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q66",
      "title": "走出冷氣商場眼鏡起霧的原因",
      "topic": "Evaporation, Boiling & Condensation (蒸發、沸騰與凝結)",
      "subtopic": "凝結、冷卻效應與生活應用",
      "type": "概念",
      "skills": ["多項陳述判斷", "生活應用"],
      "difficulty": "易",
      "estTimeSec": 35,
      "focus": "水蒸氣在冷鏡片凝結 (1)，因冷空氣飽和蒸氣容量低於暖空氣 (2)。",
      "trap": "凝結（氣→液）是「釋放」汽化潛熱，而不是「吸收」((3) 錯)。",
      "distractors": {
        "B": { "reason": "凝結是釋放潛熱（非吸收），且漏選 (2)。", "misconceptionTag": "混淆凝結放熱與蒸發吸熱" },
        "C": { "reason": "凝結形成水霧時會釋放潛熱（非吸收）。", "misconceptionTag": "混淆凝結放熱與蒸發吸熱" },
        "D": { "reason": "誤以為凝結會吸收汽化潛熱。", "misconceptionTag": "混淆凝結放熱與蒸發吸熱" }
      },
      "relatedQs": ["ch3_q37", "ch3_q42", "ch3_q74"]
    },
    "ch3_q67": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q67",
      "title": "離開泳池不擦乾感到冰冷的主因",
      "topic": "Evaporation, Boiling & Condensation (蒸發、沸騰與凝結)",
      "subtopic": "凝結、冷卻效應與生活應用",
      "type": "概念",
      "skills": ["生活應用", "因果解釋"],
      "difficulty": "易",
      "estTimeSec": 25,
      "focus": "皮膚上的水在空氣中蒸發 (D)，從身體吸收大量汽化比潛熱。",
      "trap": "主因是蒸發吸熱，並非水比空氣冷或水導熱／比熱容大。",
      "distractors": {
        "A": { "reason": "皮膚變冷主因是水「蒸發吸熱」，非水導熱快（水其實是不良導熱體）。", "misconceptionTag": "忽略蒸發冷卻原理（高動能分子逃逸）" },
        "B": { "reason": "即使水溫與室溫相近，蒸發仍會帶走身體熱量令你覺得冷。", "misconceptionTag": "忽略蒸發冷卻原理（高動能分子逃逸）" },
        "C": { "reason": "泳池上岸發冷的主因是蒸發吸取汽化潛熱，不是水的高比熱容。", "misconceptionTag": "混淆熱容量／比熱容與比潛熱" }
      },
      "relatedQs": ["ch3_q53", "ch3_q71"]
    },
    "ch3_q68": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q68",
      "title": "海水化為雲層的蒸發過程",
      "topic": "Evaporation, Boiling & Condensation (蒸發、沸騰與凝結)",
      "subtopic": "蒸發與沸騰區辨及影響因素",
      "type": "概念",
      "skills": ["概念辨析", "生活應用"],
      "difficulty": "易",
      "estTimeSec": 20,
      "focus": "水分子於常溫下從海面逃逸至天空，屬於蒸發（evaporation）。",
      "trap": "海水並沒有達到 100°C，故不是沸騰（boiling）。",
      "distractors": {
        "A": { "reason": "海水未到沸點 100°C，分子從表面緩慢逃逸屬於蒸發。", "misconceptionTag": "混淆蒸發與沸騰的條件及差異" },
        "B": { "reason": "對流是流體整體循環，不是水分子相變逃離海面。", "misconceptionTag": "概念辨析錯誤" },
        "D": { "reason": "輻射是電磁波熱傳遞，不是水分子轉變成水蒸氣。", "misconceptionTag": "概念辨析錯誤" }
      },
      "relatedQs": ["ch3_q58", "ch3_q63"]
    },
    "ch3_q69": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q69",
      "title": "穩定加熱的水何時停止升溫",
      "topic": "Evaporation, Boiling & Condensation (蒸發、沸騰與凝結)",
      "subtopic": "蒸發與沸騰區辨及影響因素",
      "type": "概念",
      "skills": ["概念辨析"],
      "difficulty": "易",
      "estTimeSec": 20,
      "focus": "水開始沸騰（boil）時，吸收能量全用於增加分子勢能，故溫度維持 100°C 不再上升。",
      "trap": "未達沸點前水也會蒸發及冒水蒸氣，但溫度仍會繼續上升。",
      "distractors": {
        "A": { "reason": "水在升溫期間亦會釋出水蒸氣，但未沸騰前溫度仍繼續上升。", "misconceptionTag": "混淆蒸發與沸騰的條件及差異" },
        "B": { "reason": "蒸發在低於 100°C 時即可發生，不會令加熱中的水停在恆溫。", "misconceptionTag": "混淆蒸發與沸騰的條件及差異" },
        "C": { "reason": "持續加熱會沸騰而非結冰。", "misconceptionTag": "物態變化時誤以為溫度／動能改變" }
      },
      "relatedQs": ["ch3_q51", "ch3_q58", "ch3_q63"]
    },
    "ch3_q70": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q70",
      "title": "在室內加快晾乾濕衣的方法",
      "topic": "Evaporation, Boiling & Condensation (蒸發、沸騰與凝結)",
      "subtopic": "蒸發與沸騰區辨及影響因素",
      "type": "概念",
      "skills": ["多項陳述判斷", "生活應用"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "開抽濕機降低濕度 (2) 與開暖爐提高室溫 (3) 均能加快蒸發晾乾。",
      "trap": "關窗 (1) 會阻礙空氣流通、令濕氣積聚，反而減慢蒸發。",
      "distractors": {
        "A": { "reason": "關窗減弱通風會減慢蒸發，且漏選 (3)。", "misconceptionTag": "蒸發速率影響因素判斷錯誤" },
        "B": { "reason": "關窗不利水蒸氣散去，且漏選 (2) 抽濕機。", "misconceptionTag": "蒸發速率影響因素判斷錯誤" },
        "D": { "reason": "關窗會令空氣流通變差與濕度升高，減慢衣服晾乾。", "misconceptionTag": "蒸發速率影響因素判斷錯誤" }
      },
      "relatedQs": ["ch3_q59"]
    },
    "ch3_q71": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q71",
      "title": "酒精比水抹在手上更覺冰冷的原因",
      "topic": "Evaporation, Boiling & Condensation (蒸發、沸騰與凝結)",
      "subtopic": "蒸發與沸騰區辨及影響因素",
      "type": "概念",
      "skills": ["多項陳述判斷", "生活應用", "因果解釋"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "酒精蒸發速率大於水 (3)，因此以較高速率從手部吸走汽化比潛熱。",
      "trap": "兩者皆會蒸發 (1 錯)，且液體導熱性均低且相近 (2 錯)。",
      "distractors": {
        "A": { "reason": "水在室溫下同樣會蒸發，只是速率慢於酒精。", "misconceptionTag": "混淆蒸發與沸騰的條件及差異" },
        "C": { "reason": "水也會蒸發，且主因不是酒精導熱較快。", "misconceptionTag": "忽略蒸發冷卻原理（高動能分子逃逸）" },
        "D": { "reason": "水與酒精都是液體不良導熱體，冰冷感主因是蒸發速率差異。", "misconceptionTag": "忽略蒸發冷卻原理（高動能分子逃逸）" }
      },
      "relatedQs": ["ch3_q53", "ch3_q64", "ch3_q67"]
    },
    "ch3_q72": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q72",
      "title": "液體沸騰時的能量與微觀變化",
      "topic": "Molecular View & Internal Energy (微觀粒子與內能變化)",
      "subtopic": "物態變化中的動能／勢能與熱流",
      "type": "概念",
      "skills": ["多項陳述判斷", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "沸騰時吸收大量汽化潛熱 (1)，溫度不變故平均動能不變，平均勢能增加 (3)。",
      "trap": "沸騰時平均動能「不變」(2 錯)。",
      "distractors": {
        "A": { "reason": "沸騰期間溫度不變，分子平均動能不會增加。", "misconceptionTag": "物態變化時誤以為溫度／動能改變" },
        "C": { "reason": "沸騰確實需要吸收大量能量 (1)，且平均動能不變 (2 錯)。", "misconceptionTag": "物態變化時誤以為溫度／動能改變" },
        "D": { "reason": "誤以為沸騰時分子平均動能也會上升。", "misconceptionTag": "物態變化時誤以為溫度／動能改變" }
      },
      "relatedQs": ["ch3_q09", "ch3_q74", "ch3_q75"]
    },
    "ch3_q73": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q73",
      "title": "加熱氣體時的溫度與分子動能變化",
      "topic": "Molecular View & Internal Energy (微觀粒子與內能變化)",
      "subtopic": "物態變化中的動能／勢能與熱流",
      "type": "概念",
      "skills": ["多項陳述判斷", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "氣體加熱時不會再進一步變態（題意範圍），溫度必上升 (1)，分子平均動能增加 (2)，運動變快 (3)。",
      "trap": "三者直接連貫：T↑ ⇔ 平均 KE↑ ⇔ 平均速率↑。",
      "distractors": {
        "A": { "reason": "漏選 (3)：動能增加代表氣體分子平均運動得更快。", "misconceptionTag": "內能／熱／溫度／分子速度混淆" },
        "B": { "reason": "漏選 (2)：溫度升高直接代表分子平均動能增加。", "misconceptionTag": "內能／熱／溫度／分子速度混淆" },
        "C": { "reason": "漏選 (1)：題意中氣體不會再相變，加熱必令溫度上升。", "misconceptionTag": "內能／熱／溫度／分子速度混淆" }
      },
      "relatedQs": ["ch3_q45", "ch3_q75"]
    },
    "ch3_q74": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q74",
      "title": "蒸氣在沸點凝結成液體時的變化",
      "topic": "Molecular View & Internal Energy (微觀粒子與內能變化)",
      "subtopic": "物態變化中的動能／勢能與熱流",
      "type": "概念",
      "skills": ["多項陳述判斷", "概念辨析"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "凝結期間釋放汽化潛熱至環境 (2)，分子平均勢能下降 (3)。",
      "trap": "在沸點凝結屬於物態變化，溫度維持不變（(1) 錯）。",
      "distractors": {
        "A": { "reason": "凝結期間溫度保持不變（(1) 錯），且漏選 (2) 與 (3)。", "misconceptionTag": "物態變化時誤以為溫度／動能改變" },
        "B": { "reason": "漏選 (2)：蒸氣凝結時會釋放汽化潛熱至環境。", "misconceptionTag": "混淆凝結放熱與蒸發吸熱" },
        "C": { "reason": "在沸點凝結期間溫度不會下降。", "misconceptionTag": "物態變化時誤以為溫度／動能改變" }
      },
      "relatedQs": ["ch3_q09", "ch3_q31", "ch3_q66"]
    },
    "ch3_q75": {
      "part": "Part B：補充練習",
      "source": "Supplemental Q75",
      "title": "加熱任何物體時「必定」正確的陳述",
      "topic": "Molecular View & Internal Energy (微觀粒子與內能變化)",
      "subtopic": "物態變化中的動能／勢能與熱流",
      "type": "概念",
      "skills": ["概念辨析"],
      "difficulty": "易",
      "estTimeSec": 30,
      "focus": "吸收熱量後，無論是升溫或物態變化，物體的「內能（internal energy）」必定增加 (A)。",
      "trap": "若正好在相變，溫度與平均動能不變 (B, C 錯)；若純升溫未相變，平均勢能未必增加 (D 錯)。",
      "distractors": {
        "B": { "reason": "若物體正在相變（如熔化／沸騰），加熱時溫度維持不變。", "misconceptionTag": "物態變化時誤以為溫度／動能改變" },
        "C": { "reason": "相變期間溫度不變，分子平均動能亦不變。", "misconceptionTag": "物態變化時誤以為溫度／動能改變" },
        "D": { "reason": "若沒有物態變化，分子平均勢能不一定增加（只保證內能總量增加）。", "misconceptionTag": "內能／熱／溫度／分子速度混淆" }
      },
      "relatedQs": ["ch3_q09", "ch3_q46", "ch3_q72", "ch3_q73"]
    }
  }
};