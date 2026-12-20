import { BadRequestException, Injectable } from '@nestjs/common';
import  jwt from 'jsonwebtoken';

@Injectable()
export class JwtAdapter {


  createToken(payload: string): string {
    const token = jwt.sign({payload}, process.env.JWT_SECRET!);
    return token;
  }

  validate(token: string) {
    try {
      return jwt.verify(token, process.env.JWT_SECRET!);
    } catch {
      throw new BadRequestException('Invalid token')
    }
  }
}
