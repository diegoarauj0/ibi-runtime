import type { InterfaceScopeLookup, TokenLiteralType, ValueType } from "./type.ibi.ts";
import { Environment } from "./environment.ibi.ts";

export class Scope {
  private readonly environment = new Environment();
  private readonly parent: Scope | null;

  constructor(parent: Scope | null = null) {
    this.parent = parent;
  }

  public define(identifier: string, value: ValueType, type: TokenLiteralType): void {
    this.environment.define(identifier, value, type);
  }

  public assign(identifier: string, value: ValueType, type: TokenLiteralType): void {
    const { hasVariable, hasParentVariable } = this.get(identifier);

    if (!hasVariable && hasParentVariable && this.parent) {
      this.parent.assign(identifier, value, type);
      return;
    }

    this.environment.define(identifier, value, type);
  }

  public get(identifier: string): InterfaceScopeLookup {
    const current = this.environment.get(identifier);
    const parent = this.parent?.get(identifier);

    return {
      hasParentVariable: Boolean(parent?.hasVariable || parent?.hasParentVariable),
      value: current.exists ? current.value : (parent?.value ?? null),
      type: current.exists ? current.type : (parent?.type ?? null),
      hasVariable: current.exists,
    };
  }
}
