export type EquipmentCategory = "tent" | "sleepingBag" | "cookware" | "tableChair";

export interface EquipmentStats {
  category: EquipmentCategory;
  name: string;
  icon: string;
  totalStock: number;
  rentedCount: number;
  availableCount: number;
  status: "sufficient" | "warning" | "shortage";
}

export const equipmentData: EquipmentStats[] = [
  {
    category: "tent",
    name: "帐篷",
    icon: "⛺",
    totalStock: 50,
    rentedCount: 18,
    availableCount: 32,
    status: "sufficient",
  },
  {
    category: "sleepingBag",
    name: "睡袋",
    icon: "🛏️",
    totalStock: 80,
    rentedCount: 45,
    availableCount: 35,
    status: "warning",
  },
  {
    category: "cookware",
    name: "炊具",
    icon: "🍳",
    totalStock: 30,
    rentedCount: 28,
    availableCount: 2,
    status: "shortage",
  },
  {
    category: "tableChair",
    name: "桌椅",
    icon: "🪑",
    totalStock: 40,
    rentedCount: 12,
    availableCount: 28,
    status: "sufficient",
  },
];

export interface EquipmentBoardResponse {
  categories: EquipmentStats[];
  summary: {
    totalEquipment: number;
    totalRented: number;
    totalAvailable: number;
    shortageCategories: number;
  };
}

export const equipmentBoardData: EquipmentBoardResponse = {
  categories: equipmentData,
  summary: {
    totalEquipment: equipmentData.reduce((sum, item) => sum + item.totalStock, 0),
    totalRented: equipmentData.reduce((sum, item) => sum + item.rentedCount, 0),
    totalAvailable: equipmentData.reduce((sum, item) => sum + item.availableCount, 0),
    shortageCategories: equipmentData.filter((item) => item.status === "shortage").length,
  },
};
