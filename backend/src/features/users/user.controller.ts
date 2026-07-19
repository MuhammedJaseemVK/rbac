import type { Request, Response } from 'express';
import { UserService } from './user.service.js';

export class UserController {
  public constructor(private readonly users: UserService) {}

  public list = async (_request: Request, response: Response): Promise<void> => {
    response.status(200).json({ data: await this.users.list() });
  };

  public create = async (request: Request, response: Response): Promise<void> => {
    response.status(201).json({ data: await this.users.create(request.body) });
  };

  public delete = async (request: Request, response: Response): Promise<void> => {
    await this.users.delete(String(request.params.id), request.auth!.userId);
    response.status(204).send();
  };

  public me = async (request: Request, response: Response): Promise<void> => {
    response.status(200).json({ data: await this.users.getById(request.auth!.userId) });
  };

  public permissions = async (request: Request, response: Response): Promise<void> => {
    response.status(200).json({ data: { permissions: request.auth!.permissions } });
  };

  public assignRoles = async (request: Request, response: Response): Promise<void> => {
    const { userId, roleIds } = request.body as { userId: string; roleIds: string[] };
    response.status(200).json({ data: await this.users.assignRoles(userId, roleIds) });
  };
}
