import { Test, TestingModule } from "@nestjs/testing";
import { AlquileresController } from "./alquileres.controller";
import { AlquileresService } from "./alquileres.service";

describe("AlquileresController", () => {
  let alquileresController: AlquileresController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AlquileresController],
      providers: [AlquileresService],
    }).compile();

    alquileresController = app.get<AlquileresController>(AlquileresController);
  });

  describe("root", () => {
    it('should return "Hello World!"', () => {
      expect(alquileresController.getHello()).toBe("Hello World!");
    });
  });
});
