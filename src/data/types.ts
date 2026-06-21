export interface CoreStats {
  totalSales: number;
  yoyGrowth: number;
  penetrationRate: number;
  totalMarket: number;
  updateTime: string;
}

export interface BrandSales {
  brand: string;
  sales: number;
  share: number;
  yoy: number;
}

export interface ProvincePenetration {
  province: string;
  code: string;
  penetration: number;
  sales: number;
}

export interface MonthlyData {
  month: string;
  nevSales: number;
  totalSales: number;
  penetration: number;
}

export interface VehicleCategory {
  category: string;
  value: number;
}

export interface PowertrainMix {
  type: string;
  value: number;
}

export interface VehicleMix {
  byBody: VehicleCategory[];
  byPowertrain: PowertrainMix[];
}

export interface DashboardData {
  coreStats: CoreStats;
  brandRank: BrandSales[];
  provinceData: ProvincePenetration[];
  monthlyTrend: MonthlyData[];
  vehicleMix: VehicleMix;
}
