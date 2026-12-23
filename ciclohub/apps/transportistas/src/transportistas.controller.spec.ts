import { Test, TestingModule } from "@nestjs/testing";
import { TransportistasController } from "./transportistas.controller";
import { TransportistasService } from "./transportistas.service";

describe("TransportistasController", () => {
  let transportistasController: TransportistasController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [TransportistasController],
      providers: [TransportistasService],
    }).compile();

    transportistasController = app.get<TransportistasController>(
      TransportistasController,
    );
  });

  describe("root", () => {
    it('should return "Hello World!"', () => {
      expect(transportistasController.getHello()).toBe("Hello World!");
    });
  });
});
