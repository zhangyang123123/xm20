import {
  mockCoreStats,
  mockBrandRank,
  mockProvinceData,
  mockMonthlyTrend,
  mockVehicleMix,
} from "./mock";
import type {
  CoreStats,
  BrandSales,
  ProvincePenetration,
  MonthlyData,
  VehicleMix,
  DashboardData,
} from "./types";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const dashboardApi = {
  async getCoreStats(): Promise<CoreStats> {
    await delay(200);
    return { ...mockCoreStats };
  },

  async getBrandRank(): Promise<BrandSales[]> {
    await delay(300);
    return mockBrandRank.map((item) => ({ ...item }));
  },

  async getProvinceData(): Promise<ProvincePenetration[]> {
    await delay(400);
    return mockProvinceData.map((item) => ({ ...item }));
  },

  async getMonthlyTrend(): Promise<MonthlyData[]> {
    await delay(300);
    return mockMonthlyTrend.map((item) => ({ ...item }));
  },

  async getVehicleMix(): Promise<VehicleMix> {
    await delay(350);
    return {
      byBody: mockVehicleMix.byBody.map((item) => ({ ...item })),
      byPowertrain: mockVehicleMix.byPowertrain.map((item) => ({ ...item })),
    };
  },

  async getAllData(): Promise<DashboardData> {
    const [coreStats, brandRank, provinceData, monthlyTrend, vehicleMix] =
      await Promise.all([
        this.getCoreStats(),
        this.getBrandRank(),
        this.getProvinceData(),
        this.getMonthlyTrend(),
        this.getVehicleMix(),
      ]);
    return { coreStats, brandRank, provinceData, monthlyTrend, vehicleMix };
  },
};
