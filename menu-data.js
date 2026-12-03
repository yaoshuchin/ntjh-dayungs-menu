// 大苑子 中部價目表資料 (2026/12/02 ~ 2027/01/24)
window.MENU_META = {
  brand: "大苑子 DaYungs",
  region: "中部",
  validPeriod: "2026/12/02 ~ 2027/01/24",
  lineOfficial: "@079zojxf",
  promo: "Dayungs Pay 儲值消費立即GET 10% 黃金點數回饋，筆筆消費，回饋無上限！",
  toppings: [
    "珍珠",
    "百年仙草凍",
    "蘆薈",
    "奇亞籽",
    "愛玉",
    "布丁",
    "椰果",
    "雙Q(蘆薈+愛玉)"
  ],
  sweetnessOptions: ["7分糖", "5分糖", "3分糖", "無糖"],
  iceOptions: ["多冰", "少冰", "去冰"],
  caffeineLegend: {
    low: { label: "100毫克以下", color: "#22a047", short: "低咖啡因" },
    medium: { label: "200毫克", color: "#f59e0b", short: "中咖啡因" },
    high: { label: "200-300毫克以上", color: "#ef4444", short: "高咖啡因" },
    none: { label: "無咖啡因", color: "#94a3b8", short: "無咖啡因" }
  }
};

window.MENU_CATEGORIES = [
  {
    id: "seasonal",
    name: "著時必喝",
    subtitle: "依產季供應",
    color: "#e85d2a",
    note: "",
    items: [
      {
        id: "s1",
        name: "柳丁茉莉凍飲",
        tags: ["NEW"],
        variants: [{ size: "大杯", price: 80, sugar: 72, cal: 312, caffeine: "low" }]
      },
      {
        id: "s2",
        name: "刺波鮮奶茶",
        tags: ["店長推薦"],
        variants: [{ size: "大杯", price: 75, sugar: 92, cal: 435, caffeine: "low" }]
      },
      {
        id: "s3",
        name: "刺波輕檸",
        tags: ["店長推薦"],
        variants: [{ size: "大杯", price: 75, sugar: 74, cal: 322, caffeine: "low" }]
      },
      {
        id: "s4",
        name: "刺波芭樂",
        tags: ["店長推薦"],
        variants: [{ size: "大杯", price: 90, sugar: 63, cal: 283, caffeine: "none" }]
      },
      {
        id: "s5",
        name: "台灣鮮搾柳丁綠",
        tags: [],
        variants: [{ size: "大杯", price: 70, sugar: 66, cal: 291, caffeine: "low" }]
      },
      {
        id: "s6",
        name: "許慶良酪梨布丁鮮奶",
        tags: [],
        variants: [{ size: "中杯", price: 80, sugar: 26, cal: 243, caffeine: "none" }]
      },
      {
        id: "s7",
        name: "巨峰葡萄芭樂",
        tags: [],
        variants: [{ size: "大杯", price: 80, sugar: 65, cal: 298, caffeine: "none" }]
      },
      {
        id: "s8",
        name: "巨峰葡萄冰茶",
        tags: [],
        variants: [{ size: "大杯", price: 70, sugar: 55, cal: 240, caffeine: "low" }]
      },
      {
        id: "s9",
        name: "巨峰葡萄雪沙",
        tags: ["蘆薈果肉"],
        variants: [{ size: "大杯", price: 90, sugar: 79, cal: 344, caffeine: "low" }]
      }
    ]
  },
  {
    id: "fruit-tea",
    name: "果茶系列",
    subtitle: "鮮果茶飲",
    color: "#e89a1e",
    note: "",
    items: [
      {
        id: "f1",
        name: "繽紛雙Q茶(蘆薈+愛玉)",
        tags: ["店長推薦", "蘆薈果肉"],
        variants: [{ size: "大杯", price: 70, sugar: 67, cal: 295, caffeine: "low" }]
      },
      {
        id: "f2",
        name: "大苑子水果茶[含果片]",
        tags: ["店長推薦", "含果片"],
        variants: [{ size: "大杯", price: 75, sugar: 70, cal: 317, caffeine: "low" }]
      },
      {
        id: "f3",
        name: "台灣檸檬春烏龍",
        tags: ["店長推薦"],
        variants: [{ size: "大杯", price: 60, sugar: 57, cal: 254, caffeine: "low" }]
      },
      {
        id: "f4",
        name: "翡翠檸檬",
        tags: [],
        variants: [
          { size: "大杯", price: 60, sugar: 68, cal: 329, caffeine: "low" },
          { size: "分享瓶", price: 95, sugar: 98, cal: 474, caffeine: "medium" }
        ]
      },
      {
        id: "f5",
        name: "埔里百香果綠",
        tags: [],
        variants: [
          { size: "大杯", price: 60, sugar: 55, cal: 260, caffeine: "low" },
          { size: "分享瓶", price: 95, sugar: 78, cal: 372, caffeine: "medium" }
        ]
      },
      {
        id: "f6",
        name: "鮮搾葡萄柚綠",
        tags: [],
        variants: [
          { size: "大杯", price: 70, sugar: 64, cal: 288, caffeine: "low" },
          { size: "分享瓶", price: 105, sugar: 90, cal: 402, caffeine: "high" }
        ]
      }
    ]
  },
  {
    id: "tremella",
    name: "冰釀銀耳",
    subtitle: "使用台灣新鮮銀耳",
    color: "#a89f5d",
    note: "",
    items: [
      {
        id: "t1",
        name: "冰釀蜜朵朵",
        tags: ["甜度固定", "100%蜂蜜", "期間限定", "優惠價"],
        variants: [{ size: "大杯", price: 75, sugar: 52, cal: 199, caffeine: "none" }]
      },
      {
        id: "t2",
        name: "鮮搾蘋果蜜朵朵",
        tags: [],
        variants: [{ size: "大杯", price: 75, sugar: 63, cal: 251, caffeine: "none" }]
      },
      {
        id: "t3",
        name: "錫蘭紅茶蜜朵朵",
        tags: [],
        variants: [{ size: "大杯", price: 60, sugar: 52, cal: 210, caffeine: "low" }]
      }
    ]
  },
  {
    id: "special",
    name: "特調",
    subtitle: "經典特調飲品",
    color: "#433a2f",
    note: "",
    items: [
      {
        id: "sp1",
        name: "古早味冬瓜茶",
        tags: ["甜度固定"],
        variants: [
          { size: "大杯", price: 35, sugar: 55, cal: 233, caffeine: "none" },
          { size: "分享瓶", price: 60, sugar: 82, cal: 350, caffeine: "none" }
        ]
      },
      {
        id: "sp2",
        name: "蘋果醋冰茶",
        tags: ["店長推薦", "蘆薈果肉"],
        variants: [
          { size: "大杯", price: 55, sugar: 71, cal: 299, caffeine: "none" },
          { size: "分享瓶", price: 90, sugar: 115, cal: 488, caffeine: "none" }
        ]
      },
      {
        id: "sp3",
        name: "百年蜜仙草",
        tags: ["甜度固定"],
        variants: [
          { size: "大杯", price: 55, sugar: 53, cal: 250, caffeine: "none" },
          { size: "分享瓶", price: 90, sugar: 89, cal: 419, caffeine: "none" }
        ]
      },
      {
        id: "sp4",
        name: "百香愛玉",
        tags: [],
        variants: [{ size: "大杯", price: 60, sugar: 49, cal: 229, caffeine: "none" }]
      },
      {
        id: "sp5",
        name: "檸檬愛玉",
        tags: [],
        variants: [{ size: "大杯", price: 60, sugar: 47, cal: 208, caffeine: "none" }]
      },
      {
        id: "sp6",
        name: "冬瓜檸檬",
        tags: ["甜度固定"],
        variants: [{ size: "大杯", price: 60, sugar: 55, cal: 242, caffeine: "none" }]
      },
      {
        id: "sp7",
        name: "冬瓜檸檬奇亞籽",
        tags: ["甜度固定"],
        variants: [{ size: "大杯", price: 60, sugar: 38, cal: 201, caffeine: "none" }]
      },
      {
        id: "sp8",
        name: "養樂多綠茶",
        tags: [],
        variants: [
          { size: "大杯", price: 55, sugar: 57, cal: 273, caffeine: "medium" },
          { size: "分享瓶", price: 90, sugar: 93, cal: 436, caffeine: "high" }
        ]
      },
      {
        id: "sp9",
        name: "蘋果多輕飲",
        tags: [],
        variants: [{ size: "大杯", price: 65, sugar: 61, cal: 278, caffeine: "none" }]
      },
      {
        id: "sp10",
        name: "蜂蜜檸檬",
        tags: ["100%蜂蜜"],
        variants: [{ size: "大杯", price: 70, sugar: 67, cal: 313, caffeine: "none" }]
      },
      {
        id: "sp11",
        name: "蜂蜜檸檬奇亞籽",
        tags: ["100%蜂蜜"],
        variants: [{ size: "大杯", price: 70, sugar: 54, cal: 282, caffeine: "none" }]
      },
      {
        id: "sp12",
        name: "真蜜桂花凍飲",
        tags: ["NEW", "100%蜂蜜"],
        variants: [{ size: "大杯", price: 70, sugar: 52, cal: 222, caffeine: "medium" }]
      },
      {
        id: "sp13",
        name: "柚美粒",
        tags: ["店長推薦", "蘆薈果肉"],
        variants: [
          { size: "大杯", price: 70, sugar: 49, cal: 224, caffeine: "none" },
          { size: "分享瓶", price: 105, sugar: 79, cal: 357, caffeine: "none" }
        ]
      }
    ]
  },
  {
    id: "bottled",
    name: "瓶裝飲料",
    subtitle: "限店販售・品項依現場販售為準",
    color: "#3d3328",
    note: "瓶裝飲料為固定規格，甜度冰量依原裝為主。",
    items: [
      { id: "b1", name: "超級綠綜合果蔬汁", tags: ["瓶裝"], variants: [{ size: "250ml", price: 100, sugar: null, cal: null, caffeine: "none" }] },
      { id: "b2", name: "六顆柳丁汁", tags: ["100%果汁", "瓶裝"], variants: [{ size: "250ml", price: 70, sugar: null, cal: null, caffeine: "none" }] },
      { id: "b3", name: "荔枝玫瑰在一起", tags: ["瓶裝"], variants: [{ size: "250ml", price: 70, sugar: null, cal: null, caffeine: "none" }] },
      { id: "b4", name: "蘋果蜜桃在一起", tags: ["瓶裝"], variants: [{ size: "250ml", price: 80, sugar: null, cal: null, caffeine: "none" }] },
      { id: "b5", name: "芭樂檸檬在一起", tags: ["瓶裝"], variants: [{ size: "850ml", price: 160, sugar: null, cal: null, caffeine: "none" }] },
      { id: "b6", name: "旺來芭樂在一起", tags: ["瓶裝"], variants: [{ size: "850ml", price: 160, sugar: null, cal: null, caffeine: "none" }] },
      { id: "b7", name: "蜂蜜檸檬在一起", tags: ["瓶裝"], variants: [{ size: "850ml", price: 160, sugar: null, cal: null, caffeine: "none" }] },
      { id: "b8", name: "西瓜椰子在一起", tags: ["瓶裝"], variants: [{ size: "850ml", price: 160, sugar: null, cal: null, caffeine: "none" }] },
      { id: "b9", name: "大苑子水果茶(瓶裝)", tags: ["店長推薦", "瓶裝"], variants: [{ size: "850ml", price: 160, sugar: null, cal: null, caffeine: "low" }] },
      { id: "b10", name: "四季春烏龍茶", tags: ["瓶裝"], variants: [{ size: "850ml", price: 120, sugar: null, cal: null, caffeine: "low" }] },
      { id: "b11", name: "阿里山高山茶", tags: ["瓶裝"], variants: [{ size: "850ml", price: 120, sugar: null, cal: null, caffeine: "low" }] },
      { id: "b12", name: "嵐萃台灣高山烏龍(無糖)", tags: ["無糖", "瓶裝"], variants: [{ size: "900ml", price: 60, sugar: 0, cal: 0, caffeine: "low" }] },
      { id: "b13", name: "祇作茶_梨山紅烏龍", tags: ["瓶裝"], variants: [{ size: "1050ml", price: 180, sugar: null, cal: null, caffeine: "low" }] },
      { id: "b14", name: "百年仙草_仙草甘茶", tags: ["瓶裝"], variants: [{ size: "960ml", price: 120, sugar: null, cal: null, caffeine: "none" }] },
      { id: "b15", name: "茉莉花不知春", tags: ["氣泡茶", "瓶裝"], variants: [{ size: "500ml", price: 100, sugar: null, cal: null, caffeine: "low" }] },
      { id: "b16", name: "蜜香花蓮紅茶", tags: ["氣泡茶", "瓶裝"], variants: [{ size: "500ml", price: 100, sugar: null, cal: null, caffeine: "low" }] }
    ]
  },
  {
    id: "winter",
    name: "冬季限定",
    subtitle: "冷熱皆宜",
    color: "#6b5038",
    note: "本系列冷熱皆宜，點購時可於備註或冰量選擇熱飲。",
    items: [
      {
        id: "w1",
        name: "窯燒桂圓茶",
        tags: ["店長推薦", "甜度固定", "冷熱皆宜"],
        variants: [{ size: "大杯", price: 70, sugar: 57, cal: 254, caffeine: "low" }]
      },
      {
        id: "w2",
        name: "許慶良窯燒桂圓鮮奶茶",
        tags: ["店長推薦", "甜度固定", "冷熱皆宜"],
        variants: [{ size: "大杯", price: 75, sugar: 64, cal: 360, caffeine: "low" }]
      },
      {
        id: "w3",
        name: "窯燒桂圓蜜朵朵",
        tags: ["店長推薦", "甜度固定", "冷熱皆宜"],
        variants: [{ size: "大杯", price: 75, sugar: 48, cal: 192, caffeine: "low" }]
      },
      {
        id: "w4",
        name: "許慶良紫米紅豆鮮奶",
        tags: ["冷熱皆宜"],
        variants: [
          { size: "中杯", price: 70, sugar: 47, cal: 396, caffeine: "none" },
          { size: "大杯", price: 90, sugar: 52, cal: 457, caffeine: "none" }
        ]
      },
      {
        id: "w5",
        name: "紫米紅豆奶茶",
        tags: ["冷熱皆宜"],
        variants: [
          { size: "中杯", price: 65, sugar: 41, cal: 411, caffeine: "low" },
          { size: "大杯", price: 85, sugar: 46, cal: 505, caffeine: "low" }
        ]
      }
    ]
  },
  {
    id: "juice",
    name: "鮮搾果汁",
    subtitle: "無咖啡因",
    color: "#8eb922",
    note: "羽衣甘藍為生鮮現打，腎功能不良、甲狀腺功能異常及低血壓族群，請酌量攝取。",
    items: [
      {
        id: "j1",
        name: "羽衣甘藍5蔬果汁",
        tags: ["店長推薦"],
        variants: [{ size: "中杯", price: 79, sugar: 20, cal: 97, caffeine: "none" }]
      },
      {
        id: "j2",
        name: "天天5蔬果汁",
        tags: [],
        variants: [{ size: "中杯", price: 69, sugar: 26, cal: 136, caffeine: "none" }]
      },
      {
        id: "j3",
        name: "芭樂甘草",
        tags: [],
        variants: [
          { size: "大杯", price: 70, sugar: 42, cal: 205, caffeine: "none" },
          { size: "分享瓶", price: 105, sugar: 68, cal: 328, caffeine: "none" }
        ]
      },
      {
        id: "j4",
        name: "芭樂檸檬",
        tags: ["店長推薦"],
        variants: [
          { size: "大杯", price: 70, sugar: 58, cal: 271, caffeine: "none" },
          { size: "分享瓶", price: 105, sugar: 84, cal: 395, caffeine: "none" }
        ]
      },
      {
        id: "j5",
        name: "芭樂梅",
        tags: [],
        variants: [
          { size: "大杯", price: 70, sugar: 44, cal: 221, caffeine: "none" },
          { size: "分享瓶", price: 105, sugar: 72, cal: 356, caffeine: "none" }
        ]
      },
      {
        id: "j6",
        name: "番茄梅",
        tags: [],
        variants: [
          { size: "大杯", price: 70, sugar: 54, cal: 254, caffeine: "none" },
          { size: "分享瓶", price: 105, sugar: 81, cal: 376, caffeine: "none" }
        ]
      }
    ]
  },
  {
    id: "tea",
    name: "好茶",
    subtitle: "台灣嚴選茶葉",
    color: "#3f5328",
    note: "",
    items: [
      {
        id: "tea1",
        name: "台灣春烏龍",
        tags: ["店長推薦"],
        variants: [
          { size: "大杯", price: 39, sugar: 0, cal: 0, caffeine: "medium" },
          { size: "分享瓶", price: 70, sugar: 0, cal: 0, caffeine: "high" }
        ]
      },
      {
        id: "tea2",
        name: "古城錫蘭紅茶",
        tags: ["店長推薦"],
        variants: [
          { size: "大杯", price: 30, sugar: 56, cal: 264, caffeine: "medium" },
          { size: "分享瓶", price: 55, sugar: 77, cal: 363, caffeine: "high" }
        ]
      },
      {
        id: "tea3",
        name: "文山青茶",
        tags: ["店長推薦"],
        variants: [
          { size: "大杯", price: 30, sugar: 35, cal: 154, caffeine: "medium" },
          { size: "分享瓶", price: 55, sugar: 57, cal: 245, caffeine: "high" }
        ]
      },
      {
        id: "tea4",
        name: "纖活綠茶",
        tags: [],
        variants: [
          { size: "大杯", price: 30, sugar: 35, cal: 154, caffeine: "medium" },
          { size: "分享瓶", price: 55, sugar: 57, cal: 245, caffeine: "high" }
        ]
      },
      {
        id: "tea5",
        name: "百年仙草干茶",
        tags: [],
        variants: [
          { size: "大杯", price: 35, sugar: 51, cal: 243, caffeine: "none" },
          { size: "分享瓶", price: 60, sugar: 72, cal: 344, caffeine: "none" }
        ]
      }
    ]
  },
  {
    id: "fresh-milk",
    name: "許慶良鮮乳",
    subtitle: "產地台灣 A+牧場",
    color: "#2e401d",
    note: "鮮奶系列飲品加珍珠/百年仙草凍不另加價(二擇一)，布丁鮮奶茶除外。",
    items: [
      {
        id: "m1",
        name: "許慶良珍珠鮮奶茶/鮮奶綠",
        tags: ["店長推薦"],
        variants: [
          { size: "中杯", price: 55, sugar: 55, cal: 436, caffeine: "low" },
          { size: "大杯", price: 65, sugar: 72, cal: 603, caffeine: "low" },
          { size: "分享瓶", price: 100, sugar: 102, cal: 885, caffeine: "low" }
        ]
      },
      {
        id: "m2",
        name: "許慶良鮮奶茶/鮮奶綠",
        tags: [],
        variants: [
          { size: "中杯", price: 55, sugar: 53, cal: 303, caffeine: "low" },
          { size: "大杯", price: 65, sugar: 72, cal: 409, caffeine: "low" },
          { size: "分享瓶", price: 100, sugar: 96, cal: 562, caffeine: "low" }
        ]
      },
      {
        id: "m3",
        name: "許慶良鮮奶冬瓜",
        tags: ["甜度固定"],
        variants: [
          { size: "中杯", price: 55, sugar: 35, cal: 208, caffeine: "none" },
          { size: "大杯", price: 65, sugar: 49, cal: 287, caffeine: "none" },
          { size: "分享瓶", price: 100, sugar: 68, cal: 404, caffeine: "none" }
        ]
      },
      {
        id: "m4",
        name: "許慶良觀音拿鐵",
        tags: ["店長推薦"],
        variants: [
          { size: "中杯", price: 55, sugar: 53, cal: 303, caffeine: "low" },
          { size: "大杯", price: 65, sugar: 72, cal: 409, caffeine: "low" },
          { size: "分享瓶", price: 100, sugar: 96, cal: 562, caffeine: "low" }
        ]
      },
      {
        id: "m5",
        name: "許慶良布丁鮮奶茶",
        tags: ["店長推薦"],
        variants: [{ size: "大杯", price: 75, sugar: 74, cal: 437, caffeine: "low" }]
      }
    ]
  },
  {
    id: "milk-tea",
    name: "奶茶",
    subtitle: "香醇濃郁",
    color: "#224d36",
    note: "奶茶、纖活奶綠加珍珠/百年仙草凍不另加價(二擇一)，布丁奶茶除外。",
    items: [
      {
        id: "mt1",
        name: "珍珠奶茶",
        tags: ["店長推薦"],
        variants: [
          { size: "中杯", price: 45, sugar: 52, cal: 512, caffeine: "low" },
          { size: "大杯", price: 55, sugar: 69, cal: 704, caffeine: "medium" },
          { size: "分享瓶", price: 90, sugar: 98, cal: 1020, caffeine: "high" }
        ]
      },
      {
        id: "mt2",
        name: "奶茶",
        tags: [],
        variants: [
          { size: "中杯", price: 45, sugar: 50, cal: 405, caffeine: "low" },
          { size: "大杯", price: 55, sugar: 68, cal: 545, caffeine: "medium" },
          { size: "分享瓶", price: 90, sugar: 91, cal: 765, caffeine: "high" }
        ]
      },
      {
        id: "mt3",
        name: "纖活奶綠",
        tags: [],
        variants: [
          { size: "中杯", price: 45, sugar: 50, cal: 405, caffeine: "low" },
          { size: "大杯", price: 55, sugar: 68, cal: 545, caffeine: "medium" },
          { size: "分享瓶", price: 90, sugar: 91, cal: 765, caffeine: "high" }
        ]
      },
      {
        id: "mt4",
        name: "布丁奶茶",
        tags: ["店長推薦"],
        variants: [{ size: "大杯", price: 65, sugar: 71, cal: 539, caffeine: "low" }]
      }
    ]
  },
  {
    id: "redbull",
    name: "Red Bull能量",
    subtitle: "能量特調",
    color: "#1593c9",
    note: "不建議孩童及對咖啡因不適者飲用。",
    items: [
      {
        id: "rb1",
        name: "Red Bull能量大吉利",
        tags: ["甜度固定"],
        variants: [{ size: "大杯", price: 99, sugar: 23, cal: 106, caffeine: "low" }]
      },
      {
        id: "rb2",
        name: "Red Bull能量小葡丁",
        tags: ["甜度固定"],
        variants: [{ size: "大杯", price: 99, sugar: 51, cal: 212, caffeine: "low" }]
      },
      {
        id: "rb3",
        name: "Red Bull能量大巨峰",
        tags: ["甜度固定"],
        variants: [{ size: "大杯", price: 99, sugar: 51, cal: 210, caffeine: "low" }]
      },
      {
        id: "rb4",
        name: "Red Bull能量小巨峰",
        tags: ["甜度固定"],
        variants: [{ size: "大杯", price: 99, sugar: 49, cal: 203, caffeine: "low" }]
      }
    ]
  }
];
