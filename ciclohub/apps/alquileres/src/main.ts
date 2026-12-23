import { NestFactory } from "@nestjs/core";
import { AlquileresModule } from "./alquileres.module";

async function bootstrap() {
  const app = await NestFactory.create(AlquileresModule);
  await app.listen(process.env.port ?? 3000);
}
void bootstrap();
