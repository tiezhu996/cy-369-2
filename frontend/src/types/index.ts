export interface FeatureItem {
  id: number;
  title: string;
  description: string;
  status: string;
  metric: string;
}

export interface KpiItem {
  label: string;
  value: string;
  trend: string;
  tone: string;
}

export interface OperationRecord {
  key: string;
  name: string;
  owner: string;
  status: string;
  metric: string;
  priority: string;
}

export interface OverviewResponse {
  appName: string;
  appCode: string;
  description: string;
  features: FeatureItem[];
  kpis: KpiItem[];
  records: OperationRecord[];
}

export type EquipmentCategory = "tent" | "sleepingBag" | "cookware" | "tableChair";

export type EquipmentStatus = "sufficient" | "warning" | "shortage";

export interface EquipmentStats {
  category: EquipmentCategory;
  name: string;
  icon: string;
  totalStock: number;
  rentedCount: number;
  availableCount: number;
  status: EquipmentStatus;
}

export interface EquipmentBoardResponse {
  categories: EquipmentStats[];
  summary: {
    totalEquipment: number;
    totalRented: number;
    totalAvailable: number;
    shortageCategories: number;
  };
}
