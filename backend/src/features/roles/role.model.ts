import { Schema, model, type Types } from 'mongoose';
import { PERMISSIONS, type Permission } from './role.types.js';

export interface RoleDocument {
  _id: Types.ObjectId;
  name: string;
  permissions: Permission[];
  createdAt: Date;
  updatedAt: Date;
}

const roleSchema = new Schema<RoleDocument>(
  {
    name: { type: String, required: true, unique: true, trim: true, lowercase: true },
    permissions: { type: [String], enum: PERMISSIONS, required: true, default: [] },
  },
  { timestamps: true, versionKey: false },
);

export const RoleModel = model<RoleDocument>('Role', roleSchema);
