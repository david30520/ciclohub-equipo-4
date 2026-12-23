import type { Entity } from "../base/entity.js";
import type { Either } from "../base/either.js";
import type {
  EntidadNoEncontradaError,
  PersistenciaError,
} from "../errors/repository-errors.js";

export abstract class Repository<T extends Entity<unknown>> {
  abstract save(obj: T): Promise<Either<PersistenciaError, void>>;
  abstract findById(
    id: string,
  ): Promise<Either<EntidadNoEncontradaError | PersistenciaError, T>>;
  abstract remove(id: string): Promise<Either<PersistenciaError, boolean>>;
}
