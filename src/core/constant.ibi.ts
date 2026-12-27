import type { TokenType } from "../core/type.ibi.ts";

export const NUMBER_LITERAL_REGEX = /^\d+(\.\d+)?$/;
export const IDENTIFIER_REGEX = /^[a-zA-Z_][a-zA-Z0-9_]*$/;

export const STRING_DELIMITERS: string[] = ['"', "'"];
export const DECIMAL_SEPARATOR = ".";
export const ESCAPE_CHAR = "\\";

// Caractere escrito após a barra caractere que ele representa.
export const ESCAPE_SEQUENCES: Readonly<Record<string, string>> = {
  '"': '"',
  "'": "'",
  "\\": "\\",
  n: "\n",
  t: "\t",
  r: "\r",
};

export const VALID_ESCAPES: string[] = Object.keys(ESCAPE_SEQUENCES);

/** Tokens sem texto fixo: o lexer os reconhece pelo formato. */
type DynamicTokenType = TokenType.IDENTIFIER | TokenType.NUMBER | TokenType.STRING;

// `satisfies` faz a compilação falhar se um token novo ficar sem texto aqui.
const FIXED_TOKENS = {
  VAR: ["var"],
  CONST: ["const"],

  FUNCTION: ["function"],
  RETURN: ["return"],

  IF: ["if"],
  ELSE: ["else"],
  WHILE: ["while"],

  PRINT: ["print"],

  NUMBER_TYPE: ["number"],
  STRING_TYPE: ["string"],
  BOOLEAN_TYPE: ["bool"],
  VOID_TYPE: ["void"],

  BOOLEAN: ["true", "false"],

  EQUAL_EQUAL: ["=="],
  NOT_EQUAL: ["!="],
  LESS_THAN: ["<"],
  LESS_THAN_OR_EQUAL: ["<="],
  GREATER_THAN: [">"],
  GREATER_THAN_OR_EQUAL: [">="],

  AND: ["&&", "and"],
  OR: ["||", "or"],

  PLUS: ["+"],
  MINUS: ["-"],
  MULTIPLY: ["*"],
  DIVIDE: ["/"],

  RECEIVE: ["="],

  LEFT_BRACE: ["{"],
  RIGHT_BRACE: ["}"],
  LEFT_PAREN: ["("],
  RIGHT_PAREN: [")"],

  SEMICOLON: [";"],
} satisfies Record<Exclude<TokenType, DynamicTokenType>, string[]>;

export const TOKEN: Partial<Record<TokenType, string[]>> = FIXED_TOKENS;

export const LEXEME_TO_TOKEN: ReadonlyMap<string, TokenType> = new Map(
  Object.entries(FIXED_TOKENS).flatMap(([type, lexemes]) =>
    lexemes.map((lexeme): [string, TokenType] => [lexeme, type as TokenType]),
  ),
);
