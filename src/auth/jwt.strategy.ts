import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UserService } from '../modules/user/user.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private configService: ConfigService,
    private userService: UserService,
  ) {

     const secret = configService.get('JWT_SECRET');
  if (!secret) {
    throw new Error('JWT_SECRET is not defined');
  }
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET') || 'fallback_secret', // 确保有值
    });
  }

  async validate(payload: any) {
    console.log('🔍 后端收到请求，正在验证 JWT...');
    console.log('📦 Payload 内容:', payload);
    const user = await this.userService.validateUser(payload.sub);
    console.log('JWT Payload:', payload);
    if (!user) {
      return null;
    }
    return { userId: user.id, username: user.username };
  }
}
