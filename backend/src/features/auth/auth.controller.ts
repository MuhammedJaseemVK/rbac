import type { Request, Response } from 'express';
import { env, isProduction } from '../../config/env.js';
import { AuthService } from './auth.service.js';

export class AuthController {
  public constructor(private readonly authService: AuthService) {}

  public login = async (request: Request, response: Response): Promise<void> => {
    const { email, password } = request.body as { email: string; password: string };
    const { token, user } = await this.authService.login(email, password);
    response.cookie('accessToken', token, {
      httpOnly: true,
      secure: isProduction,
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000,
      path: '/',
    });
    response.status(200).json({ data: { user } });
  };

  public logout = async (_request: Request, response: Response): Promise<void> => {
    response.clearCookie('accessToken', {
      httpOnly: true,
      secure: isProduction,
      sameSite: 'lax',
      path: '/',
    });
    response.status(204).send();
  };
}
