import type { EnvironmentLookupType, InterfaceVariable, TokenLiteralType, ValueType } from "./type.ibi.ts";

export class Environment {
  private readonly variables = new Map<string, InterfaceVariable>();

  // Cria a variável ou substitui a que já existe com o mesmo nome.
  public define(identifier: string, value: ValueType, type: TokenLiteralType): void {
    this.variables.set(identifier, { value, type });
  }

  // Procura a variável somente neste ambiente.
  public get(identifier: string): EnvironmentLookupType {
    const variable = this.variables.get(identifier);

    if (!variable) return { exists: false, value: null, type: null };

    return { exists: true, value: variable.value, type: variable.type };
  }
}
