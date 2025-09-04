import mongoose, { Document, Schema } from 'mongoose';
import { PurchaseOrder as IPurchaseOrder, OrderStatus, Priority } from '../types';

export interface PurchaseOrderDocument extends Document {
  orderNumber: string;
  requestedBy: string;
  department: string;
  items: Array<{
    productId: string;
    productName: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    notes?: string;
  }>;
  status: OrderStatus;
  totalAmount: number;
  priority: Priority;
  requestedDate: Date;
  expectedDelivery?: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const PurchaseOrderItemSchema = new Schema({
  productId: { type: String, required: true },
  productName: { type: String, required: true },
  quantity: { type: Number, required: true },
  unitPrice: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
  notes: { type: String }
});

const PurchaseOrderSchema = new Schema({
  orderNumber: { type: String, required: true, unique: true },
  requestedBy: { type: String, required: true },
  department: { type: String, required: true },
  items: [PurchaseOrderItemSchema],
  status: { 
    type: String, 
    required: true, 
    enum: ['pending', 'approved', 'ordered', 'delivered', 'cancelled'],
    default: 'pending'
  },
  totalAmount: { type: Number, required: true },
  priority: { 
    type: String, 
    required: true, 
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  requestedDate: { type: Date, required: true, default: Date.now },
  expectedDelivery: { type: Date },
  notes: { type: String }
}, {
  timestamps: true
});

export default mongoose.models.PurchaseOrder || mongoose.model<PurchaseOrderDocument>('PurchaseOrder', PurchaseOrderSchema);
