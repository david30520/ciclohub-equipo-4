import { Module } from "@nestjs/common";
import { TransportistasController } from "./transportistas.controller";
import { TransportistasService } from "./transportistas.service";

@Module({
  imports: [],
  controllers: [TransportistasController],
  providers: [TransportistasService],
})
export class TransportistasModule {}
