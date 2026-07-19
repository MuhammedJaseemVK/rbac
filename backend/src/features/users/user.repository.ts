import type { RoleDocument } from '../roles/role.model.js';
import { UserModel, type UserDocument } from './user.model.js';

export interface PopulatedUser extends Omit<UserDocument, 'roles'> {
  roles: RoleDocument[];
}

export class UserRepository {
  public findAll(): Promise<PopulatedUser[]> {
    return UserModel.find()
      .populate('roles')
      .sort({ createdAt: -1 })
      .lean<PopulatedUser[]>()
      .exec();
  }

  public findById(id: string): Promise<PopulatedUser | null> {
    return UserModel.findById(id).populate('roles').lean<PopulatedUser>().exec();
  }

  public findByEmailWithPassword(email: string): Promise<PopulatedUser | null> {
    return UserModel.findOne({ email })
      .select('+passwordHash')
      .populate('roles')
      .lean<PopulatedUser>()
      .exec();
  }

  public create(input: {
    name: string;
    email: string;
    passwordHash: string;
    roles: string[];
  }): Promise<UserDocument> {
    return UserModel.create(input);
  }

  public deleteById(id: string): Promise<UserDocument | null> {
    return UserModel.findByIdAndDelete(id).lean().exec();
  }

  public assignRoles(id: string, roleIds: string[]): Promise<PopulatedUser | null> {
    return UserModel.findByIdAndUpdate(id, { $set: { roles: roleIds } }, { new: true })
      .populate('roles')
      .lean<PopulatedUser>()
      .exec();
  }
}
