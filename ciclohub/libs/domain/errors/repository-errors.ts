import type { DomainError } from "../base/either.js";

export class EntidadNoEncontradaError implements DomainError {
  private constructor(private readonly _id: string) {}

  get errorMessage(): string {
    return `No se ha encontrado la entidad: ${this._id}`;
  }

  static create(id: string): EntidadNoEncontradaError {
    return new EntidadNoEncontradaError(id);
  }
}

export class PersistenciaError implements DomainError {
  private constructor(private readonly _error: unknown) {}

  get errorMessage(): string {
    return "No se ha podido completar la operación de persistencia";
  }

  get error(): unknown {
    return this._error;
  }

  static create(error: unknown): PersistenciaError {
    return new PersistenciaError(error);
  }
}
