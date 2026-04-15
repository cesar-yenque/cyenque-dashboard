import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hola bienvenido a BFF Dashbard by Cesar Yenque';
  }
}
