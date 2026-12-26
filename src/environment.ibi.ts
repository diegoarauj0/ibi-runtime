import type { TokenLiteralType, ValueType } from "./type.ibi.ts";

export class Environment {
  private readonly variables: Map<string, { value: unknown; type: TokenLiteralType }> = new Map();

  public define(identifier: string, value: ValueType, type: TokenLiteralType): void {
    this.variables.set(identifier, { value, type });
  }

  public get(identifier: string): { type: TokenLiteralType | null; value: unknown | null; exists: boolean } {
    const exists = this.variables.has(identifier);
    const variable = this.variables.get(identifier);

    if (!exists) return { exists: false, type: null, value: null };

    return { exists: true, type: variable!.type, value: variable!.value };
  }
}
