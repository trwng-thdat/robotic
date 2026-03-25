import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private configService: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const authHeader = request.headers.authorization;

    if (!authHeader) {
      throw new UnauthorizedException('Missing token');
    }

    const [type, token] = authHeader.split(' ');

    if (type !== 'Bearer' || !token) {
      throw new UnauthorizedException('Invalid token format');
    }

    try {
      const secret = this.configService.get<string>('SECRET_KEY');
      if (!secret) {
        throw new Error('SECRET_KEY not configured');
      }
      const decoded = jwt.verify(token, secret);
      (request as any).user = decoded;
      return true;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Invalid or expired token';
      throw new UnauthorizedException(message);
    }
  }
}
