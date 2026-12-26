import type { TokenLiteralType, ValueType } from "./type.ibi.ts";
import { Environment } from "./environment.ibi.ts";

export class Scope {
  private readonly environment: Environment = new Environment();
  private parent: Scope | null;

  constructor(parent: Scope | null = null) {
    this.parent = parent;
  }

  public define(identifier: string, value: ValueType, type: TokenLiteralType): void {
    return this.environment.define(identifier, value, type);
  }

  public assing(identifier: string, value: ValueType, type: TokenLiteralType): void {
    const { hasParentVariable, hasVariable } = this.get(identifier);

    if (hasVariable) return this.environment.define(identifier, value, type);
    if (hasParentVariable && this.parent) return this.parent.assing(identifier, value, type);

    return this.environment.define(identifier, value, type);
  }

  public get(identifier: string): {
    type: TokenLiteralType | null;
    hasParentVariable: boolean;
    value: unknown | null;
    hasVariable: boolean;
  } {
    const currentVariable = this.environment.get(identifier);
    const parentVariable = this.parent?.get(identifier);

    return {
      type: currentVariable.exists ? currentVariable.type : (parentVariable?.type ?? null),
      value: currentVariable.exists ? currentVariable.value : (parentVariable?.value ?? null),
      hasVariable: currentVariable.exists,
      hasParentVariable: parentVariable?.hasVariable || parentVariable?.hasParentVariable || false,
    };
  }
}
