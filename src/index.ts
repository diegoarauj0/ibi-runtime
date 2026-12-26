import { Interpreter } from "./interpreter.ibi.ts";
import { Parser } from "./parser.ibi.ts";
import { Lexer } from "./lexer.ibi.ts";
import { join } from "@std/path";

const interpreter = new Interpreter();
const parser = new Parser();
const lexer = new Lexer();

console.log("Carregando arquivo de test.ibi");
const bytes = Deno.readFileSync(join(Deno.cwd(), "test.ibi"));
const valor = new TextDecoder("utf-8").decode(bytes);

console.log("\nArquivo carregado com sucesso");
console.log(valor);

console.log("\nTransformando arquivo em tokens");
const tokens = lexer.generateTokenByText(valor);
console.log(tokens);

console.log("\nTransformando tokens em nodes");
const nodes = parser.parse(tokens);
console.log(nodes);

console.log("\nIntepretando e executando os nodes\n");
interpreter.interpret(nodes);

console.log("\nPrograma finalizado :D\n");
