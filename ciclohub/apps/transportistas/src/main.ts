import { NestFactory } from "@nestjs/core";
import { TransportistasModule } from "./transportistas.module";

async function bootstrap() {
  const app = await NestFactory.create(TransportistasModule);
  await app.listen(process.env.port ?? 3000);
}
void bootstrap();
