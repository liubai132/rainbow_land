import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}
   async validateUser(id: string): Promise<User | null> {
  return this.userRepository.findOne({ where: { id } });
}
  // 注册
  async register(username: string, password: string): Promise<{ message: string }> {

    console.log('注册用户username: ${username}, password: ${password}', username, password);
  const existingUser = await this.userRepository.findOne({ where: { username } });
  if (existingUser) {
    throw new ConflictException('用户名已存在');
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = this.userRepository.create({ username, password: hashedPassword });
  await this.userRepository.save(user);

  return { message: '注册成功' };
}
  // 登录
  async login(username: string, password: string): Promise<{ access_token: string ,user: { id: string; username: string }}> {
    const user = await this.userRepository.findOne({ where: { username } });
    if (!user) {
      throw new UnauthorizedException('用户名或密码错误');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('用户名或密码错误');
    }
    const payload = { username: user.username, sub: user.id };
  
     const access_token = this.jwtService.sign(payload, {
    secret: process.env.JWT_SECRET, // 明确指定密钥
    expiresIn: '1h' // 设置过期时间，比如 1小时
  });
  return {
    access_token: access_token,          // 字段名改为 access_token
    user: {
      id: user.id,
      username: user.username,
    },
  };
  }
}