export enum UnitType {
  PIECE = 'قطعة',
  KG = 'كجم',
  LITER = 'لتر',
  BOX = 'كرتون',
  METER = 'متر'
}

export enum MovementType {
  IN = 'IN',   // شراء، إرجاع، هبة
  OUT = 'OUT'  // بيع، تالف، هدر
}

export interface Product {
  id: string;
  name: string;
  code: string;
  barcode: string;
  category: string;
  cost: number;
  price: number;
  stock: number;
  minStock: number;
  unit: UnitType;
  supplier: string;
  image?: string;
}

export interface Movement {
  id: string;
  productId: string;
  type: MovementType;
  quantity: number;
  date: string; // ISO string
  notes?: string;
}

export interface Supplier {
  id: string;
  name: string;
  phone: string;
}

export interface DashboardStats {
  totalProducts: number;
  totalValue: number;
  lowStockCount: number;
  recentMovements: number;
}