import type { Request, Response } from 'express';
import { RoleService } from './role.service.js';

export class RoleController {
  public constructor(private readonly roles: RoleService) {}

  public list = async (_request: Request, response: Response): Promise<void> => {
    response.status(200).json({ data: await this.roles.list() });
  };
}
