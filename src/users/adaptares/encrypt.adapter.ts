import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

@Injectable()
export class EcryptAdapter {
  encryptPassword(password: string): string {
    const hashedPassword = bcrypt.hashSync(password, 10);
    return hashedPassword;
  }

  comparePassword(password: string, passwordUser: string): boolean{
    return bcrypt.compareSync(password, passwordUser );
  }
}
