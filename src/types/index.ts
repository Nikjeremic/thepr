export interface User {
  _id: string;
  username: string;
  email: string;
  role: UserRole;
  department: string;
  createdAt: Date;
  updatedAt: Date;
}

export type UserRole = 'admin' | 'director' | 'logistics' | 'procurement' | 'maintenance' | 'warehouse';

export interface Product {
  _id: string;
  name: string;
  description: string;
  sku: string;
  category: ProductCategory;
  currentStock: number;
  minStock: number;
  maxStock: number;
  reorderPoint: number;
  unit: string;
  cost: number;
  supplier?: string;
  location?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type ProductCategory = 'fast_moving' | 'medium_moving' | 'slow_moving' | 'critical';

export interface PurchaseOrder {
  _id: string;
  orderNumber: string;
  requestedBy: string;
  department: string;
  items: PurchaseOrderItem[];
  status: OrderStatus;
  totalAmount: number;
  priority: Priority;
  requestedDate: Date;
  expectedDelivery?: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PurchaseOrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  notes?: string;
}

export type OrderStatus = 'pending' | 'approved' | 'ordered' | 'delivered' | 'cancelled';
export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export interface Project {
  _id: string;
  title: string;
  description: string;
  assignedTo: string[];
  department: string;
  priority: Priority;
  status: ProjectStatus;
  startDate: Date;
  dueDate: Date;
  completedDate?: Date;
  progress: number;
  tasks: Task[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Task {
  _id: string;
  title: string;
  description: string;
  assignedTo: string;
  status: TaskStatus;
  priority: Priority;
  dueDate: Date;
  completedDate?: Date;
  estimatedHours: number;
  actualHours?: number;
  projectId: string;
  createdAt: Date;
  updatedAt: Date;
}

export type ProjectStatus = 'planning' | 'in_progress' | 'on_hold' | 'completed' | 'cancelled';
export type TaskStatus = 'todo' | 'in_progress' | 'review' | 'completed';

export interface InventoryTransaction {
  _id: string;
  productId: string;
  type: TransactionType;
  quantity: number;
  reason: string;
  responsiblePerson: string;
  department: string;
  notes?: string;
  createdAt: Date;
}

export type TransactionType = 'in' | 'out' | 'adjustment' | 'transfer';

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}
