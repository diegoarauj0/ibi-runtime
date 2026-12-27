import type * as types from "./type.ibi.ts";
import { TokenType } from "./type.ibi.ts";

export class Parser {
  private currentIndex: number = 0;

  public parse(tokens: types.InterfaceToken[]): types.ASTNodeType[] {
    const ASTNodes: types.ASTNodeType[] = [];

    this.currentIndex = 0;

    while (this.currentIndex < tokens.length) {
      ASTNodes.push(this.parseStatement(tokens));
    }

    return ASTNodes;
  }

  private parseStatement(tokens: types.InterfaceToken[]): types.StatementASTNodeType {
    const currentToken = tokens[this.currentIndex]!;

    switch (currentToken.type) {
      case TokenType.VAR:
        return this.parseVariableDeclaration(tokens);

      case TokenType.PRINT:
        return this.parsePrintStatement(tokens);

      case TokenType.IF:
        return this.parseIfStatement(tokens);

      case TokenType.WHILE:
        return this.parseWhileStatement(tokens);

      case TokenType.IDENTIFIER:
        return this.parseAssignment(tokens);

      default: {
        const { type, value, line, column } = currentToken;
        const location = `(line: ${line}, column: ${column})`;

        const notImplemented = [TokenType.CONST, TokenType.FUNCTION, TokenType.RETURN, TokenType.ELSE];

        if (notImplemented.includes(type)) {
          throw new Error(`'${value}' is not supported yet. ${location}`, { cause: currentToken });
        }

        throw new Error(
          `Unexpected token '${value}'. Expected 'var', 'print', 'if', 'while' or an identifier. ${location}`,
          { cause: currentToken },
        );
      }
    }
  }

  private parseIfStatement(tokens: types.InterfaceToken[]): types.InterfaceIfStatementASTNode {
    let nextToken = tokens[this.currentIndex + 1] as types.InterfaceToken | undefined;
    let token = tokens[this.currentIndex] as types.InterfaceToken;

    let value: types.InterfaceIfStatementASTNode | null = null;

    while (true) {
      nextToken = tokens[this.currentIndex + 1] as types.InterfaceToken | undefined;
      token = tokens[this.currentIndex] as types.InterfaceToken;

      if (token.type === TokenType.IF) {
        if (nextToken?.type !== TokenType.LEFT_PAREN) throw new Error("Expected '(' after 'if'.");
        this.currentIndex += 1;
        continue;
      }

      if (token.type === TokenType.LEFT_PAREN) {
        if (nextToken?.type === undefined) throw new Error("Invalid if statement.");

        this.currentIndex += 1;
        const condition = this.parseExpression(tokens);

        this.currentIndex++;
        const body = this.parseBlock(tokens);

        value = { type: "IfStatement", condition: condition, body: body };
        break;
      }
    }

    return value!;
  }

  private parseWhileStatement(tokens: types.InterfaceToken[]): types.InterfaceWhileStatementASTNode {
    let nextToken = tokens[this.currentIndex + 1] as types.InterfaceToken | undefined;
    let token = tokens[this.currentIndex] as types.InterfaceToken;

    let value: types.InterfaceWhileStatementASTNode | null = null;

    while (true) {
      nextToken = tokens[this.currentIndex + 1] as types.InterfaceToken | undefined;
      token = tokens[this.currentIndex] as types.InterfaceToken;

      if (token.type === TokenType.WHILE) {
        if (nextToken?.type !== TokenType.LEFT_PAREN) throw new Error("Expected '(' after 'while'.");
        this.currentIndex += 1;
        continue;
      }

      if (token.type === TokenType.LEFT_PAREN) {
        if (nextToken?.type === undefined) throw new Error("Invalid while statement.");

        this.currentIndex += 1;
        const condition = this.parseExpression(tokens);

        this.currentIndex++;
        const body = this.parseBlock(tokens);

        value = { type: "WhileStatement", condition: condition, body: body };
        break;
      }
    }

    return value!;
  }

  private parsePrintStatement(tokens: types.InterfaceToken[]): types.InterfacePrintStatementASTNode {
    let nextToken = tokens[this.currentIndex + 1] as types.InterfaceToken | undefined;
    let token = tokens[this.currentIndex] as types.InterfaceToken;

    let value: types.InterfacePrintStatementASTNode | null = null;

    while (true) {
      nextToken = tokens[this.currentIndex + 1] as types.InterfaceToken | undefined;
      token = tokens[this.currentIndex] as types.InterfaceToken;

      //Verifica se o token atual e um print
      if (token.type === TokenType.PRINT) {
        //Verifica se o proximo token e um (, caso não seja lança uma 'error'
        if (nextToken?.type !== TokenType.LEFT_PAREN) throw new Error("Expected '(' after 'print'.");
        this.currentIndex += 1;
        continue;
      }

      //Verifica se o token atual e um (
      if (token.type === TokenType.LEFT_PAREN) {
        if (nextToken?.type === undefined) throw new Error("Invalid print statement.");
        this.currentIndex += 1;

        value = { type: "PrintStatement", value: this.parseExpression(tokens) };
        continue;
      }

      //Verifica se o token atual e um )
      if (token.type === TokenType.RIGHT_PAREN) {
        if (nextToken?.type !== TokenType.SEMICOLON) throw new Error("Invalid print statement. Expected ';' after ')'.");
        this.currentIndex += 2;
        break;
      }
    }

    return value!;
  }

  private parseAssignment(tokens: types.InterfaceToken[]): types.InterfaceAssignmentASTNode {
    let nextToken = tokens[this.currentIndex + 1] as types.InterfaceToken | undefined;
    let token = tokens[this.currentIndex] as types.InterfaceToken;

    let value: types.ExpressionASTNodeType | null = null;
    let identifier: string | null = null;

    while (true) {
      nextToken = tokens[this.currentIndex + 1] as types.InterfaceToken | undefined;
      token = tokens[this.currentIndex] as types.InterfaceToken;

      if (token.type === TokenType.IDENTIFIER) {
        if (nextToken?.type !== TokenType.RECEIVE) throw new Error("Expected '=' after identifier.");
        identifier = token.value;
        this.currentIndex += 1;
        continue;
      }

      if (token.type === TokenType.RECEIVE) {
        this.currentIndex += 1;
        value = this.parseExpression(tokens);
        continue;
      }

      if (token.type === TokenType.SEMICOLON) {
        this.currentIndex += 1;
        break;
      }
    }

    return { identifier: identifier!, type: "Assignment", value: value! };
  }

  private parseVariableDeclaration(tokens: types.InterfaceToken[]): types.InterfaceVariableDeclarationASTNode {
    let nextToken = tokens[this.currentIndex + 1] as types.InterfaceToken | undefined;
    let token = tokens[this.currentIndex] as types.InterfaceToken;

    let value: types.ExpressionASTNodeType | null = null;
    let identifier: string | null = null;

    while (true) {
      nextToken = tokens[this.currentIndex + 1] as types.InterfaceToken | undefined;
      token = tokens[this.currentIndex] as types.InterfaceToken;

      //Verifica se o token atual e uma variavel
      if (token.type === TokenType.VAR) {
        //Verifica se o proximo token e um identificador, caso não seja lança uma 'error'
        if (nextToken?.type !== TokenType.IDENTIFIER) throw new Error("Expected an identifier after 'var'.");
        this.currentIndex += 1;
        continue;
      }

      //Verifica se o token atual e um identificador
      if (token.type === TokenType.IDENTIFIER) {
        //Verifica se o proximo token e um recebe, caso não seja lança uma 'error'
        if (nextToken?.type !== TokenType.RECEIVE) throw new Error(`Expected '=' after '${token.value}'.`);
        identifier = token.value;
        this.currentIndex += 1;
        continue;
      }

      //Caso uma variavel seja declarada mas o valor não for definido.
      if (token.type === TokenType.RECEIVE) {
        if (nextToken?.type === TokenType.SEMICOLON) break;
        this.currentIndex += 1;
        value = this.parseExpression(tokens);
      }

      if (token.type === TokenType.SEMICOLON) {
        this.currentIndex += 1;
        break;
      }
    }

    return { identifier: identifier!, type: "VariableDeclaration", value: value! };
  }

  private parseBlock(tokens: types.InterfaceToken[]): types.StatementASTNodeType[] {
    const body: types.StatementASTNodeType[] = [];

    this.currentIndex++;

    while (tokens[this.currentIndex]?.type !== TokenType.RIGHT_BRACE) {
      if (!tokens[this.currentIndex]) {
        throw new Error("Unterminated block. Expected '}'.");
      }

      body.push(this.parseStatement(tokens));
    }

    this.currentIndex++;

    return body;
  }

  private parseExpression(tokens: types.InterfaceToken[]): types.ExpressionASTNodeType {
    return this.parseLogicalOrExpression(tokens);
  }

  private parsePrimaryExpression(tokens: types.InterfaceToken[]): types.ExpressionASTNodeType {
    const currentToken = tokens[this.currentIndex]!;

    const isBoolean = currentToken.type === TokenType.BOOLEAN;
    const isNumber = currentToken?.type === TokenType.NUMBER;
    const isString = currentToken?.type === TokenType.STRING;
    const isIdentifier = currentToken.type === TokenType.IDENTIFIER;

    if (isNumber || isString || isBoolean || isIdentifier) {
      this.currentIndex += 1;

      if (currentToken.type === TokenType.IDENTIFIER) {
        return {
          type: "IdentifierExpression",
          identifier: currentToken.value,
        };
      }

      if (currentToken?.type === TokenType.NUMBER) {
        return {
          type: "NumberLiteral",
          value: Number(currentToken.value),
        };
      }

      if (currentToken?.type === TokenType.BOOLEAN) {
        return {
          type: "BooleanLiteral",
          value: Boolean(currentToken.value === "true"),
        };
      }

      return {
        type: "StringLiteral",
        value: currentToken.value,
      };
    }

    throw new Error("Invalid expression.", { cause: currentToken });
  }

  private parseMultiplicationExpression(tokens: types.InterfaceToken[]): types.ExpressionASTNodeType {
    let left = this.parsePrimaryExpression(tokens);

    let isMultiply = tokens[this.currentIndex]?.type === TokenType.MULTIPLY;
    let isDivide = tokens[this.currentIndex]?.type === TokenType.DIVIDE;

    while (isMultiply || isDivide) {
      const currentOperation = tokens[this.currentIndex]!.value as types.OperationType;

      this.currentIndex++;

      const right = this.parsePrimaryExpression(tokens);

      left = { type: "BinaryExpression", left, right, operation: currentOperation };

      isMultiply = tokens[this.currentIndex]?.type === TokenType.MULTIPLY;
      isDivide = tokens[this.currentIndex]?.type === TokenType.DIVIDE;
    }

    return left;
  }

  private parseAdditionExpression(tokens: types.InterfaceToken[]): types.ExpressionASTNodeType {
    let left = this.parseMultiplicationExpression(tokens);

    let isPlus = tokens[this.currentIndex]?.type === TokenType.PLUS;
    let isMinus = tokens[this.currentIndex]?.type === TokenType.MINUS;

    while (isPlus || isMinus) {
      const currentOperation = tokens[this.currentIndex]!.value as types.OperationType;

      this.currentIndex++;

      const right = this.parseMultiplicationExpression(tokens);

      left = { type: "BinaryExpression", left, right, operation: currentOperation };

      isPlus = tokens[this.currentIndex]?.type === TokenType.PLUS;
      isMinus = tokens[this.currentIndex]?.type === TokenType.MINUS;
    }

    return left;
  }

  private parseComparisonExpression(tokens: types.InterfaceToken[]): types.ExpressionASTNodeType {
    let left = this.parseAdditionExpression(tokens);

    let isGreaterThan = tokens[this.currentIndex]?.type === TokenType.GREATER_THAN;
    let isGreaterOrEqual = tokens[this.currentIndex]?.type === TokenType.GREATER_THAN_OR_EQUAL;

    let isLessThan = tokens[this.currentIndex]?.type === TokenType.LESS_THAN;
    let isLessThanOrEqual = tokens[this.currentIndex]?.type === TokenType.LESS_THAN_OR_EQUAL;

    while (isGreaterThan || isGreaterOrEqual || isLessThan || isLessThanOrEqual) {
      const currentOperation = tokens[this.currentIndex]!.value as types.OperationType;

      this.currentIndex++;

      const right = this.parseAdditionExpression(tokens);

      left = { type: "BinaryExpression", left, right, operation: currentOperation };

      isGreaterThan = tokens[this.currentIndex]?.type === TokenType.GREATER_THAN;
      isGreaterOrEqual = tokens[this.currentIndex]?.type === TokenType.GREATER_THAN_OR_EQUAL;

      isLessThan = tokens[this.currentIndex]?.type === TokenType.LESS_THAN;
      isLessThanOrEqual = tokens[this.currentIndex]?.type === TokenType.LESS_THAN_OR_EQUAL;
    }

    return left;
  }

  private parseEqualityExpression(tokens: types.InterfaceToken[]): types.ExpressionASTNodeType {
    let left = this.parseComparisonExpression(tokens);

    let isEqual = tokens[this.currentIndex]?.type === TokenType.EQUAL_EQUAL;
    let isNotEqual = tokens[this.currentIndex]?.type === TokenType.NOT_EQUAL;

    while (isEqual || isNotEqual) {
      const currentOperation = tokens[this.currentIndex]!.value as types.OperationType;

      this.currentIndex++;

      const right = this.parseComparisonExpression(tokens);

      left = { type: "BinaryExpression", left, right, operation: currentOperation };

      isEqual = tokens[this.currentIndex]?.type === TokenType.EQUAL_EQUAL;
      isNotEqual = tokens[this.currentIndex]?.type === TokenType.NOT_EQUAL;
    }

    return left;
  }

  private parseLogicalAndExpression(tokens: types.InterfaceToken[]): types.ExpressionASTNodeType {
    let left = this.parseEqualityExpression(tokens);

    while (tokens[this.currentIndex]?.type === TokenType.AND) {
      const currentOperation = tokens[this.currentIndex]!.value as types.OperationType;

      this.currentIndex++;

      const right = this.parseEqualityExpression(tokens);

      left = { type: "BinaryExpression", left, right, operation: currentOperation };
    }

    return left;
  }

  private parseLogicalOrExpression(tokens: types.InterfaceToken[]): types.ExpressionASTNodeType {
    let left = this.parseLogicalAndExpression(tokens);

    while (tokens[this.currentIndex]?.type === TokenType.OR) {
      const currentOperation = tokens[this.currentIndex]!.value as types.OperationType;

      this.currentIndex++;

      const right = this.parseLogicalAndExpression(tokens);

      left = { type: "BinaryExpression", left, right, operation: currentOperation };
    }

    return left;
  }
}
