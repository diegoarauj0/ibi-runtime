import { type ASTNodeType, type TokenLiteralType, TokenType } from "./type.ibi.ts";
import { TOKEN } from "./constant.ibi.ts";
import { Scope } from "./scope.ibi.ts";

export class Interpreter {
  private scope: Scope = new Scope();

  private readonly variableTypeToTokenType: Record<"string" | "number" | "boolean", TokenLiteralType> = {
    boolean: TokenType.BOOLEAN,
    string: TokenType.STRING,
    number: TokenType.NUMBER,
  };

  public interpret(nodes: ASTNodeType[]): void {
    for (const node of nodes) {
      this.execute(node);
    }
  }

  private execute(node: ASTNodeType): void {
    if (node.type === "VariableDeclaration") {
      const variable = this.evaluate(node.value);
      const type = this.variableTypeToTokenType[typeof variable as "string" | "number" | "boolean"];
      return this.scope.define(node.identifier, variable, type);
    }

    if (node.type === "Assignment") {
      const { hasParentVariable, hasVariable } = this.scope.get(node.identifier);
      if (!hasParentVariable && !hasVariable) throw new Error(`Variable '${node.identifier}' is not defined.`);

      const variable = this.evaluate(node.value);
      const type = this.variableTypeToTokenType[typeof variable as "string" | "number" | "boolean"];

      return this.scope.assign(node.identifier, variable, type);
    }

    if (node.type === "WhileStatement") {
      while (true) {
        const condition = this.evaluate(node.condition) as boolean;
        if (condition === false) break;

        const previousScope = this.scope;
        this.scope = new Scope(previousScope);

        this.interpret(node.body);

        this.scope = previousScope;
      }
    }

    if (node.type === "PrintStatement") {
      const text = this.evaluate(node.value);
      return console.log(text);
    }

    if (node.type === "IfStatement") {
      const condition = this.evaluate(node.condition) as boolean;

      if (condition === true) {
        const previousScope = this.scope;
        this.scope = new Scope(previousScope);

        this.interpret(node.body);
        this.scope = previousScope;

        return;
      }

      if (condition === false && node.elseBody) {
        const previousScope = this.scope;
        this.scope = new Scope(previousScope);

        this.interpret(node.elseBody);
        this.scope = previousScope;

        return;
      }

      return;
    }
  }

  private evaluate(node: ASTNodeType): number | string | boolean {
    if (node.type === "NumberLiteral" || node.type === "StringLiteral" || node.type === "BooleanLiteral") {
      return node.value;
    }

    if (node.type === "IdentifierExpression") {
      const { hasParentVariable, hasVariable, value } = this.scope.get(node.identifier);
      if (!hasParentVariable && !hasVariable) throw new Error(`Variable '${node.identifier}' is not defined.`);

      return value as number | string | boolean;
    }

    if (node.type !== "BinaryExpression") throw new Error("Invalid Node.");

    const left = this.evaluate(node.left);
    const right = this.evaluate(node.right);

    const arithmetic = [...TOKEN.PLUS!, ...TOKEN.MINUS!, ...TOKEN.MULTIPLY!, ...TOKEN.DIVIDE!];
    const isArithmetic = arithmetic.indexOf(node.operation) !== -1;

    const logic = [...TOKEN.OR!, ...TOKEN.OR!];
    const isLogic = logic.indexOf(node.operation) !== -1;

    const equalOrNotEqual = [...TOKEN.EQUAL_EQUAL!, ...TOKEN.NOT_EQUAL!];
    const isEqualOrNotEqual = equalOrNotEqual.indexOf(node.operation) !== -1;

    const greaterOrLess = [
      ...TOKEN!.GREATER_THAN!,
      ...TOKEN.GREATER_THAN_OR_EQUAL!,
      ...TOKEN.LESS_THAN!,
      ...TOKEN.LESS_THAN_OR_EQUAL!,
    ];
    const isGreaterOrLess = greaterOrLess.indexOf(node.operation) !== -1;

    const rightIsBoolean = typeof right === "boolean";
    const leftIsBoolean = typeof left === "boolean";

    const rightIsString = typeof right === "string";
    const leftIsString = typeof left === "string";

    if (isLogic) {
      if (!leftIsBoolean || !rightIsBoolean) {
        throw new Error(
          `Invalid logic operation: operator '${node.operation}' cannot be applied to values of type '${typeof left}' and '${typeof right}'.`,
        );
      }
    }

    if (isArithmetic) {
      //Invalida situações com true + false ou false * false
      if (leftIsBoolean || rightIsBoolean) {
        throw new Error(
          `Invalid arithmetic operation: operator '${node.operation}' cannot be applied to values of type '${typeof left}' and '${typeof right}'.`,
        );
      }

      //Invalida situações como "mundo" - "terra" ou "terra" * "pedra"
      //A condição extra serve para não lança um erro para concatenação de strings
      if ((leftIsString || rightIsString) && TOKEN.PLUS?.indexOf(node.operation) === -1) {
        throw new Error(
          `Invalid arithmetic operation: operator '${node.operation}' cannot be applied to values of type '${typeof left}' and '${typeof right}'.`,
        );
      }

      //Invalida situações como "mundo" == 0 ou 0 == false ou true == "pedra"
      if (isEqualOrNotEqual && typeof left !== typeof right) {
        throw new Error(
          `Invalid arithmetic operation: operator '${node.operation}' cannot be applied to values of type '${typeof left}' and '${typeof right}'.`,
        );
      }
    }

    if (isGreaterOrLess) {
      //Invalida situações como  false < true ou true >= true
      if (leftIsBoolean || rightIsBoolean) {
        throw new Error(
          `Invalid relational operation: operator '${node.operation}' cannot be applied to values of type '${typeof left}' and '${typeof right}'.`,
        );
      }

      //Invalida sistuações como "mundo" < "terra" ou "lua" > "planeta"
      if (leftIsString || rightIsString) {
        throw new Error(
          `Invalid relational operation: operator '${node.operation}' cannot be applied to values of type '${typeof left}' and '${typeof right}'.`,
        );
      }
    }

    switch (node.operation) {
      // Arithmetic
      case "+":
        return (left as number) + (right as number);
      case "-":
        return (left as number) - (right as number);
      case "*":
        return (left as number) * (right as number);
      case "/":
        return (left as number) / (right as number);

      // Comparison
      case ">":
        return Number(left) > Number(right);
      case "<":
        return Number(left) < Number(right);
      case ">=":
        return Number(left) >= Number(right);
      case "<=":
        return Number(left) <= Number(right);
      case "==":
        return left === right;
      case "!=":
        return left !== right;

      // Logical
      case "&&":
        return left && right;
      case "||":
        return left || right;
    }
  }
}
