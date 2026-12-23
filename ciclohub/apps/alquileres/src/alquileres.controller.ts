import { Controller, Get } from "@nestjs/common";
import { AlquileresService } from "./alquileres.service";

@Controller()
export class AlquileresController {
  constructor(private readonly alquileresService: AlquileresService) {}

  @Get()
  getHello(): string {
    return this.alquileresService.getHello();
  }
}
