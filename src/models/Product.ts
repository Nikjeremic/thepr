import mongoose, { Document, Schema } from 'mongoose';
import { Product as IProduct, ProductCategory } from '../types';

export interface ProductDocument extends Document {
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

const ProductSchema = new Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  sku: { type: String, required: true, unique: true },
  category: { 
    type: String, 
    required: true, 
    enum: ['fast_moving', 'medium_moving', 'slow_moving', 'critical'] 
  },
  currentStock: { type: Number, required: true, default: 0 },
  minStock: { type: Number, required: true },
  maxStock: { type: Number, required: true },
  reorderPoint: { type: Number, required: true },
  unit: { type: String, required: true },
  cost: { type: Number, required: true },
  supplier: { type: String },
  location: { type: String },
}, {
  timestamps: true
});

// ⚡ Rešenje: castovanje na Model<ProductDocument>
const Product = mongoose.models.Product as mongoose.Model<ProductDocument> || mongoose.model<ProductDocument>('Product', ProductSchema);

export default Product;
