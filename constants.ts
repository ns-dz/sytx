import { Product, UnitType, Supplier } from './types';

export const MOCK_SUPPLIERS: Supplier[] = [
  { id: '1', name: 'شركة النور للتوريدات', phone: '0501234567' },
  { id: '2', name: 'مؤسسة التقنية الحديثة', phone: '0559876543' },
  { id: '3', name: 'مصنع الملابس العالمية', phone: '0540000000' },
];

// Start with empty products as requested so Admin enters data
export const MOCK_PRODUCTS: Product[] = [];
