export type RepairStatus =
  | 'Received'
  | 'Diagnosing'
  | 'In Repair'
  | 'Ready for pickup';

export type Repair = {
  id: string;
  customer: string;
  device: string;
  issue: string;
  price: number;
  status: RepairStatus;

  // วันที่รับซ่อม
  createdAt?: string;
};

export const REPAIR_STATUSES: RepairStatus[] = [
  'Received',
  'Diagnosing',
  'In Repair',
  'Ready for pickup',
];