const assetURL = (path) => new URL(path, import.meta.url).href;

export const SAMPLE_UPLOADS = {
  front: {
    name: "示例前视图",
    url: assetURL("../assets/photos/sample-front.svg"),
    type: "sample",
    size: 430 * 1024,
    width: 800,
    height: 1000
  },
  side: {
    name: "示例侧视图",
    url: assetURL("../assets/photos/sample-side.svg"),
    type: "sample",
    size: 410 * 1024,
    width: 800,
    height: 1000
  },
  top: {
    name: "示例顶部图",
    url: assetURL("../assets/photos/sample-top.svg"),
    type: "sample",
    size: 390 * 1024,
    width: 800,
    height: 1000
  }
};

export const STYLE_CATEGORIES = [
  { id: "all", label: "全部" },
  { id: "long", label: "长发" },
  { id: "short", label: "短发" },
  { id: "curly", label: "卷发" },
  { id: "pony", label: "马尾" }
];

export const STYLE_OPTIONS = [
  {
    id: "soft-wave",
    name: "云感大波浪",
    productCode: "WG-SW-2401",
    description: "自然蓬松，视觉增发量明显，适合轻熟与通勤场景。",
    category: "long",
    categoryLabel: "长发",
    price: 1299,
    companyAbbr: "WG",
    heatScore: 95,
    fitFace: "圆脸 / 方脸",
    tags: ["蓬松", "显脸小", "通勤"],
    preview: assetURL("../assets/wigs/soft-wave.svg"),
    overlay: assetURL("../assets/wigs/soft-wave.svg")
  },
  {
    id: "urban-bob",
    name: "都市短波波",
    productCode: "WG-UB-1932",
    description: "干练线条，利落感强，适合门店与商务接待。",
    category: "short",
    categoryLabel: "短发",
    price: 899,
    companyAbbr: "WG",
    heatScore: 87,
    fitFace: "鹅蛋脸 / 瓜子脸",
    tags: ["利落", "减龄", "高级感"],
    preview: assetURL("../assets/wigs/urban-bob.svg"),
    overlay: assetURL("../assets/wigs/urban-bob.svg")
  },
  {
    id: "retro-curl",
    name: "复古弹力卷",
    productCode: "WG-RC-3077",
    description: "层次感卷度，舞台与写真风格表现强烈。",
    category: "curly",
    categoryLabel: "卷发",
    price: 1499,
    companyAbbr: "WG",
    heatScore: 90,
    fitFace: "长脸 / 心形脸",
    tags: ["氛围感", "复古", "显发量"],
    preview: assetURL("../assets/wigs/retro-curl.svg"),
    overlay: assetURL("../assets/wigs/retro-curl.svg")
  },
  {
    id: "high-pony",
    name: "高位马尾",
    productCode: "WG-HP-1168",
    description: "利于五官提拉，运动风和年轻化场景友好。",
    category: "pony",
    categoryLabel: "马尾",
    price: 699,
    companyAbbr: "WG",
    heatScore: 83,
    fitFace: "圆脸 / 鹅蛋脸",
    tags: ["青春", "活力", "轻量"],
    preview: assetURL("../assets/wigs/high-pony.svg"),
    overlay: assetURL("../assets/wigs/high-pony.svg")
  }
];

export function getStyleById(id) {
  return STYLE_OPTIONS.find((item) => item.id === id) || null;
}
