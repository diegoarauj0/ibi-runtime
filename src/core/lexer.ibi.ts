import { type InterfaceToken, TokenType } from "./type.ibi.ts";
import * as constant from "./constant.ibi.ts";

export class Lexer {
  private readonly lexemeToTokenMap: Map<string, TokenType> = new Map();

  constructor() {
    Object.entries(constant.TOKEN).forEach(([token, lexames]) => {
      lexames.forEach((lexame) => {
        this.lexemeToTokenMap.set(lexame, token as TokenType);
      });
    });
  }

  public generateTokenByText(text: string): InterfaceToken[] {
    const textInArray: string[] = text.split("");
    const tokens: InterfaceToken[] = [];

    let currentStringDelimiter: string | undefined = undefined;
    let charsBuffer: string = "";
    let isEscaped = false;

    let line = 1;
    let column = 1;

    for (const index in textInArray) {
      const position = Number(index);

      const nextChar = textInArray[position + 1];
      const currentChar = textInArray[position]!;

      //Aumenta 1 na column
      column++;

      //Essa codigo aumenta a linha caso ver um \n
      if (currentChar === "\n") {
        column = 1;
        line++;
      }

      //Do jeito que eu fiz o codigo as aspas seguem um comportamento parecido com as crase do js
      //Caso tenha uma quebra de linha no meio do texto o laxer vai ler isso como \n
      const isWhitespace = /\s/.test(currentChar);

      const isInsideString = currentStringDelimiter !== undefined;

      //Se o char atual for vazio ele não salva, mas se o lexer estiver no meio de uma string
      //Ele vai continaur salvando os espaços vazios
      if (!isWhitespace || isInsideString) {
        charsBuffer += currentChar;
      }

      const currentCharIsStringDelimiter = constant.STRING_DELIMITERS.indexOf(currentChar) !== -1;

      //Procura o final do delimitador de 'string", e depois adiciona um novo token
      //do tipo lietral string
      if (currentCharIsStringDelimiter && currentChar === currentStringDelimiter && !isEscaped) {
        tokens.push({
          column: column - charsBuffer.slice(1, -1).length,
          value: charsBuffer.slice(1, -1),
          type: TokenType.STRING,
          line: line,
        });

        currentStringDelimiter = undefined;
        charsBuffer = "";
        continue;
      }

      //Verificação da '\', se o proximo char e um valido ou não
      //Essa parte foi chata demais de criar -_-
      if (isInsideString) {
        if (isEscaped) {
          if (!constant.VALID_ESCAPES.includes(currentChar)) {
            throw new Error(`Escape inválido: \\${currentChar}. (line: ${line}, column: ${column})`);
          }

          isEscaped = false;
        } else if (currentChar === "\\") {
          isEscaped = true;
        }
      }

      //Procura o começo do delimitador de 'string'
      if (currentCharIsStringDelimiter && !isInsideString) {
        currentStringDelimiter = currentChar;
        continue;
      }

      const nextCharIsDecimalDelimiter = this.lexemeToTokenMap.has(nextChar || "") || /\s/.test(nextChar || " ");
      const charsBufferIsDecimal = constant.NUMBER_LITERAL_REGEX.test(charsBuffer);
      const nextCharIsDecimalSeparator = nextChar === constant.DECIMAL_SEPARATOR;

      const nextCharIsInvalidDecimal = nextChar === undefined ? false : !constant.NUMBER_LITERAL_REGEX.test(nextChar);

      const isInvalidDecimal = charsBufferIsDecimal && nextCharIsInvalidDecimal;
      const isDecimalException = nextCharIsDecimalSeparator || nextCharIsDecimalDelimiter;

      //Esse exceção pega casos como '2fdf' ou '35s', mas não pega os casos de "1.1" ou "20 20"
      if (isInvalidDecimal && !isDecimalException) {
        throw new Error(
          `Identificador inválido "${charsBuffer}${nextChar}". Um identificador não pode começar com um número. (line: ${line}, column: ${column})`,
        );
      }

      if (nextCharIsDecimalDelimiter && charsBuffer.indexOf(".") !== -1 && !isInsideString) {
        const decimalParts = charsBuffer.split(constant.DECIMAL_SEPARATOR);

        if (decimalParts.length > 2) {
          throw new Error(
            `Número decimal inválido "${charsBuffer}". Mais de um separador decimal encontrado. (line: ${line}, column: ${column})`,
          );
        }

        if (!constant.NUMBER_LITERAL_REGEX.test(decimalParts[0] || "")) {
          throw new Error(
            `Número decimal inválido "${charsBuffer}". Esperado um dígito antes do separador decimal. (line: ${line}, column: ${column})`,
          );
        }

        if (!constant.NUMBER_LITERAL_REGEX.test(decimalParts[1] || "")) {
          throw new Error(
            `Número decimal inválido "${charsBuffer}". Esperado um dígito após o separador decimal. (line: ${line}, column: ${column})`,
          );
        }
      }

      if (charsBufferIsDecimal && nextCharIsDecimalDelimiter) {
        tokens.push({ column: column - charsBuffer.length, line: line, type: TokenType.NUMBER, value: charsBuffer });
        charsBuffer = "";
        continue;
      }

      const nextCharIsDelimiter = /\s/.test(nextChar || " ") || constant.TOKEN.SEMICOLON?.indexOf(nextChar || "") !== -1;
      const nextCharIsInvalidIdentifier = nextChar === undefined ? false : !constant.IDENTIFIER_REGEX.test(nextChar);
      const currentCharIsInvalidIdentifier = !constant.IDENTIFIER_REGEX.test(currentChar);

      const matchedToken = this.lexemeToTokenMap.get(charsBuffer);
      const candidateCount = this.findTokenCandidates(charsBuffer + nextChar);

      if (matchedToken && candidateCount > 0 && !/\s/.test(nextChar || " ")) {
        continue;
      }

      if (matchedToken && (nextCharIsDelimiter || nextCharIsInvalidIdentifier || currentCharIsInvalidIdentifier)) {
        tokens.push({
          column: column - charsBuffer.length,
          line: line,
          type: matchedToken as TokenType,
          value: charsBuffer,
        });
        charsBuffer = "";
        continue;
      }

      if (
        (nextCharIsDelimiter || nextCharIsInvalidIdentifier) &&
        !isWhitespace &&
        !isInsideString &&
        nextCharIsInvalidDecimal
      ) {
        tokens.push({
          column: column - charsBuffer.length,
          type: TokenType.IDENTIFIER,
          value: charsBuffer,
          line: line,
        });

        charsBuffer = "";
      }
    }

    if (currentStringDelimiter !== undefined) {
      throw new Error(`Unterminated string literal. (line: ${line}, column: ${column})`);
    }

    return tokens;
  }

  private findTokenCandidates(chars: string): number {
    let candidateCount: number = 0;

    Array.from(this.lexemeToTokenMap.keys()).forEach((lexame) => {
      if (lexame.indexOf(chars) === 0) {
        candidateCount += 1;
      }
    });

    return candidateCount;
  }
}
