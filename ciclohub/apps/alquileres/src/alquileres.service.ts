import { Injectable } from "@nestjs/common";

@Injectable()
export class AlquileresService {
  getHello(): string {
    return "Hello World!";
  }
}
