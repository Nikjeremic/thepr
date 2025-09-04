import mongoose, { Document, Schema } from 'mongoose';
import { User as IUser, UserRole } from '../types';

export interface UserDocument extends Document {
  username: string;
  email: string;
  role: UserRole;
  department: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  role: { 
    type: String, 
    required: true, 
    enum: ['admin', 'director', 'logistics', 'procurement', 'maintenance', 'warehouse'] 
  },
  department: { type: String, required: true },
}, {
  timestamps: true
});

export default mongoose.models.User || mongoose.model<UserDocument>('User', UserSchema);
