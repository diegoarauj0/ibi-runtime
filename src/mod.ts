// src/mod.ts
import { Interpreter } from "./core/interpreter.ibi.ts";
import { Parser } from "./core/parser.ibi.ts";
import { Lexer } from "./core/lexer.ibi.ts";

export function run(source: string): void {
  const interpreter = new Interpreter();
  const parser = new Parser();
  const lexer = new Lexer();

  const tokens = lexer.generateTokenByText(source);

  const nodes = parser.parse(tokens);

  interpreter.interpret(nodes);
}
