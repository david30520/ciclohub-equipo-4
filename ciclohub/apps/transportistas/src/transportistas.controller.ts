import { Controller, Get } from "@nestjs/common";
import { TransportistasService } from "./transportistas.service";

@Controller()
export class TransportistasController {
  constructor(private readonly transportistasService: TransportistasService) {}

  @Get()
  getHello(): string {
    return this.transportistasService.getHello();
  }
}
