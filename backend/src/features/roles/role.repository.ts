import { RoleModel, type RoleDocument } from './role.model.js';

export class RoleRepository {
  public findAll(): Promise<RoleDocument[]> {
    return RoleModel.find().lean<RoleDocument[]>().exec();
  }

  public findByIds(ids: string[]): Promise<RoleDocument[]> {
    return RoleModel.find({ _id: { $in: ids } }).lean<RoleDocument[]>().exec();
  }

  public findByNames(names: string[]): Promise<RoleDocument[]> {
    return RoleModel.find({ name: { $in: names } }).lean<RoleDocument[]>().exec();
  }

  public async createIfMissing(name: string, permissions: string[]): Promise<RoleDocument> {
    return RoleModel.findOneAndUpdate(
      { name },
      { $setOnInsert: { name, permissions } },
      { new: true, upsert: true },
    ).lean<RoleDocument>().exec();
  }
}
