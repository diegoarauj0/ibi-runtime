import type { TokenType } from "./type.ibi.ts";

export const NUMBER_LITERAL_REGEX = new RegExp("^\\d+(\\.\\d+)?$");
export const IDENTIFIER_REGEX = new RegExp("^[a-zA-Z_][a-zA-Z0-9_]*$");
export const VALID_SCAPES = ['"', "'", "\\", "n", "t", "r"];
export const STRING_DELIMITERS: string[] = ['"', "'"];
export const DECIMAL_SEPARATOR = ".";
export const SCAPE_CHAR = "\\";

export const TOKEN: Partial<Record<TokenType, string[]>> = {
  VAR: ["var"],
  CONST: ["const"],

  FUNCTION: ["function"],
  RETURN: ["return"],

  IF: ["if"],
  ELSE: ["else"],

  WHILE: ["while"],

  NUMBER_TYPE: ["number"],
  STRING_TYPE: ["string"],
  BOOLEAN_TYPE: ["bool"],
  VOID_TYPE: ["void"],

  LESS_THAN: ["<"],
  LESS_THAN_OR_EQUAL: ["<="],

  GREATER_THAN: [">"],
  GREATER_THAN_OR_EQUAL: [">="],

  EQUAL_EQUAL: ["=="],
  NOT_EQUAL: ["NOT_EQUAL"],

  AND: ["&&", "and"],
  OR: ["||", "or"],

  LEFT_BRACE:["{"],
  RIGHT_BRACE: ["}"],

  LEFT_PAREN: ["("],
  RIGHT_PAREN: [")"],

  PRINT: ["print"],

  BOOLEAN: ["true", "false"],

  PLUS: ["+"],
  MINUS: ["-"],
  MULTIPLY: ["*"],
  DIVIDE: ["/"],

  RECEIVE: ["="],

  SEMICOLON: [";"],
};
