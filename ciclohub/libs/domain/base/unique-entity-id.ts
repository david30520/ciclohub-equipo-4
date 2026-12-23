import { v4 as uuidv4, validate } from "uuid";

export class UniqueEntityID {
  readonly id: string;
  private constructor(plainId?: string) {
    if (plainId) this.id = plainId;
    else this.id = uuidv4();
  }
  equals(other: UniqueEntityID) {
    return this.id === other.id;
  }
  static create(plainId?: string): UniqueEntityID {
    if (plainId && !validate(plainId))
      throw Error(`Invalid UUID v4: ${plainId}`);
    return new UniqueEntityID(plainId);
  }
}
