import bcrypt from 'bcrypt';
import { connectDatabase, disconnectDatabase } from '../config/database.js';
import { RoleRepository } from '../features/roles/role.repository.js';
import { UserModel } from '../features/users/user.model.js';

const run = async (): Promise<void> => {
  await connectDatabase();
  const roles = new RoleRepository();
  const adminRole = await roles.createIfMissing('admin', ['users:read', 'users:create', 'users:delete', 'roles:assign']);
  await roles.createIfMissing('user', []);
  const email = process.env.ADMIN_EMAIL ?? 'admin@example.com';
  
  if (!(await UserModel.exists({ email }))) {
    await UserModel.create({ name: process.env.ADMIN_NAME ?? 'System Administrator', email, passwordHash: await bcrypt.hash(process.env.ADMIN_PASSWORD ?? 'AdminPassword123!', 12), roles: [adminRole._id] });
  }
  
  await disconnectDatabase();
};
run().catch(async (error: unknown) => { console.error(error); await disconnectDatabase(); process.exit(1); });
