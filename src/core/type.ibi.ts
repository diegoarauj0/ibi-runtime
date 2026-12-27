export enum TokenType {
  VAR = "VAR",
  CONST = "CONST",

  FUNCTION = "FUNCTION",
  RETURN = "RETURN",

  IF = "IF",
  ELSE = "ELSE",
  WHILE = "WHILE",

  LEFT_BRACE = "LEFT_BRACE",
  RIGHT_BRACE = "RIGHT_BRACE",

  LEFT_PAREN = "LEFT_PAREN",
  RIGHT_PAREN = "RIGHT_PAREN",

  EQUAL_EQUAL = "EQUAL_EQUAL",
  NOT_EQUAL = "NOT_EQUAL",

  LESS_THAN = "LESS_THAN",
  LESS_THAN_OR_EQUAL = "LESS_THAN_OR_EQUAL",
  GREATER_THAN = "GREATER_THAN",
  GREATER_THAN_OR_EQUAL = "GREATER_THAN_OR_EQUAL",

  PLUS = "PLUS",
  MINUS = "MINUS",
  MULTIPLY = "MULTIPLY",
  DIVIDE = "DIVIDE",

  OR = "OR",
  AND = "AND",

  PRINT = "PRINT",
  IDENTIFIER = "IDENTIFIER",

  NUMBER_TYPE = "NUMBER_TYPE",
  STRING_TYPE = "STRING_TYPE",
  BOOLEAN_TYPE = "BOOLEAN_TYPE",
  VOID_TYPE = "VOID_TYPE",

  NUMBER = "NUMBER",
  STRING = "STRING",
  BOOLEAN = "BOOLEAN",

  RECEIVE = "RECEIVE",
  SEMICOLON = "SEMICOLON",
}

export type TokenLiteralType = TokenType.NUMBER | TokenType.STRING | TokenType.BOOLEAN;

export type ValueType = string | number | boolean;

export type ArithmeticOperationType = "+" | "-" | "*" | "/";
export type ComparisonOperationType = "==" | "!=" | "<" | ">" | "<=" | ">=";
export type LogicalOperationType = "&&" | "||";

export type OperationType = ArithmeticOperationType | ComparisonOperationType | LogicalOperationType;

export interface InterfaceToken {
  type: TokenType;
  column: number;
  value: string;
  line: number;
}

export interface InterfaceStringLiteralASTNode {
  type: "StringLiteral";
  value: string;
}

export interface InterfaceNumberLiteralASTNode {
  type: "NumberLiteral";
  value: number;
}

export interface InterfaceBooleanLiteralASTNode {
  type: "BooleanLiteral";
  value: boolean;
}

export interface InterfaceIdentifierExpressionASTNode {
  type: "IdentifierExpression";
  identifier: string;
}

export interface InterfaceBinaryExpressionASTNode {
  type: "BinaryExpression";
  left: ExpressionASTNodeType;
  right: ExpressionASTNodeType;
  operation: OperationType;
}

export type ValueLiteralASTNodeType =
  | InterfaceBooleanLiteralASTNode
  | InterfaceNumberLiteralASTNode
  | InterfaceStringLiteralASTNode;

export type ExpressionASTNodeType =
  | ValueLiteralASTNodeType
  | InterfaceIdentifierExpressionASTNode
  | InterfaceBinaryExpressionASTNode;

export type BlockType = StatementASTNodeType[];

export interface InterfacePrintStatementASTNode {
  type: "PrintStatement";
  value: ExpressionASTNodeType;
}

export interface InterfaceVariableDeclarationASTNode {
  type: "VariableDeclaration";
  identifier: string;
  value: ExpressionASTNodeType;
}

export interface InterfaceAssignmentASTNode {
  type: "Assignment";
  identifier: string;
  value: ExpressionASTNodeType;
}

export interface InterfaceIfStatementASTNode {
  type: "IfStatement";
  condition: ExpressionASTNodeType;
  body: BlockType;
  elseBody?: BlockType;
}

export interface InterfaceWhileStatementASTNode {
  type: "WhileStatement";
  condition: ExpressionASTNodeType;
  body: BlockType;
}

export type StatementASTNodeType =
  | InterfacePrintStatementASTNode
  | InterfaceVariableDeclarationASTNode
  | InterfaceIfStatementASTNode
  | InterfaceAssignmentASTNode
  | InterfaceWhileStatementASTNode;

export type ASTNodeType = ExpressionASTNodeType | StatementASTNodeType;

export interface InterfaceVariable {
  type: TokenLiteralType;
  value: ValueType;
}

export type EnvironmentLookupType = ({ exists: true } & InterfaceVariable) | { exists: false; value: null; type: null };

export interface InterfaceScopeLookup {
  type: TokenLiteralType | null;
  hasParentVariable: boolean;
  value: ValueType | null;
  hasVariable: boolean;
}
