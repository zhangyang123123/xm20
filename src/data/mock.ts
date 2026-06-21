import type {
  CoreStats,
  BrandSales,
  ProvincePenetration,
  MonthlyData,
  VehicleMix,
} from "./types";

export const mockCoreStats: CoreStats = {
  totalSales: 11865420,
  yoyGrowth: 35.8,
  penetrationRate: 42.6,
  totalMarket: 27853200,
  updateTime: "2025-06-21 10:30:00",
};

export const mockBrandRank: BrandSales[] = [
  { brand: "比亚迪", sales: 3256800, share: 27.4, yoy: 42.3 },
  { brand: "特斯拉", sales: 1185600, share: 10.0, yoy: 18.5 },
  { brand: "吉利汽车", sales: 786200, share: 6.6, yoy: 55.2 },
  { brand: "长安汽车", sales: 698400, share: 5.9, yoy: 38.7 },
  { brand: "上汽通用五菱", sales: 568900, share: 4.8, yoy: 12.3 },
  { brand: "理想汽车", sales: 523600, share: 4.4, yoy: 68.5 },
  { brand: "奇瑞汽车", sales: 498700, share: 4.2, yoy: 45.8 },
  { brand: "长城汽车", sales: 456300, share: 3.8, yoy: 32.1 },
  { brand: "小鹏汽车", sales: 389200, share: 3.3, yoy: 78.6 },
  { brand: "蔚来汽车", sales: 325800, share: 2.7, yoy: 29.4 },
];

export const mockProvinceData: ProvincePenetration[] = [
  { province: "北京", code: "110000", penetration: 58.2, sales: 685400 },
  { province: "上海", code: "310000", penetration: 56.8, sales: 725600 },
  { province: "广东", code: "440000", penetration: 48.5, sales: 1586200 },
  { province: "浙江", code: "330000", penetration: 52.3, sales: 896400 },
  { province: "江苏", code: "320000", penetration: 47.8, sales: 985700 },
  { province: "山东", code: "370000", penetration: 38.6, sales: 725800 },
  { province: "四川", code: "510000", penetration: 36.2, sales: 568400 },
  { province: "河南", code: "410000", penetration: 32.8, sales: 512300 },
  { province: "湖北", code: "420000", penetration: 39.4, sales: 486200 },
  { province: "福建", code: "350000", penetration: 44.2, sales: 425800 },
  { province: "河北", code: "130000", penetration: 30.5, sales: 398700 },
  { province: "湖南", code: "430000", penetration: 35.6, sales: 385400 },
  { province: "安徽", code: "340000", penetration: 37.2, sales: 356800 },
  { province: "辽宁", code: "210000", penetration: 28.4, sales: 289500 },
  { province: "陕西", code: "610000", penetration: 34.8, sales: 278600 },
  { province: "江西", code: "360000", penetration: 33.5, sales: 256400 },
  { province: "重庆", code: "500000", penetration: 41.2, sales: 312500 },
  { province: "天津", code: "120000", penetration: 45.6, sales: 245800 },
  { province: "云南", code: "530000", penetration: 28.9, sales: 215700 },
  { province: "广西", code: "450000", penetration: 26.8, sales: 198600 },
  { province: "山西", code: "140000", penetration: 25.6, sales: 185400 },
  { province: "贵州", code: "520000", penetration: 27.4, sales: 168900 },
  { province: "黑龙江", code: "230000", penetration: 22.3, sales: 156800 },
  { province: "吉林", code: "220000", penetration: 23.8, sales: 142500 },
  { province: "新疆", code: "650000", penetration: 18.5, sales: 98600 },
  { province: "甘肃", code: "620000", penetration: 21.2, sales: 85700 },
  { province: "内蒙古", code: "150000", penetration: 20.6, sales: 92400 },
  { province: "海南", code: "460000", penetration: 52.8, sales: 125600 },
  { province: "宁夏", code: "640000", penetration: 24.5, sales: 45800 },
  { province: "青海", code: "630000", penetration: 22.8, sales: 32500 },
  { province: "西藏", code: "540000", penetration: 15.6, sales: 12800 },
];

export const mockMonthlyTrend: MonthlyData[] = [
  { month: "2024-07", nevSales: 786500, totalSales: 2058000, penetration: 38.2 },
  { month: "2024-08", nevSales: 823400, totalSales: 2125000, penetration: 38.7 },
  { month: "2024-09", nevSales: 925800, totalSales: 2286000, penetration: 40.5 },
  { month: "2024-10", nevSales: 968400, totalSales: 2356000, penetration: 41.1 },
  { month: "2024-11", nevSales: 1056800, totalSales: 2528000, penetration: 41.8 },
  { month: "2024-12", nevSales: 1268500, totalSales: 2896000, penetration: 43.8 },
  { month: "2025-01", nevSales: 856200, totalSales: 2125000, penetration: 40.3 },
  { month: "2025-02", nevSales: 725800, totalSales: 1856000, penetration: 39.1 },
  { month: "2025-03", nevSales: 1025600, totalSales: 2458000, penetration: 41.7 },
  { month: "2025-04", nevSales: 1086400, totalSales: 2542000, penetration: 42.7 },
  { month: "2025-05", nevSales: 1168900, totalSales: 2685000, penetration: 43.5 },
  { month: "2025-06", nevSales: 1258600, totalSales: 2825000, penetration: 44.6 },
];

export const mockVehicleMix: VehicleMix = {
  byBody: [
    { category: "轿车", value: 4856200 },
    { category: "SUV", value: 5428600 },
    { category: "MPV", value: 685200 },
    { category: "皮卡", value: 286400 },
    { category: "其他", value: 609020 },
  ],
  byPowertrain: [
    { type: "纯电 BEV", value: 7485200 },
    { type: "插混 PHEV", value: 3258600 },
    { type: "增程 EREV", value: 856200 },
    { type: "氢燃料 FCV", value: 265420 },
  ],
};
