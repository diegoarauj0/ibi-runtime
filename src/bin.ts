#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import process from "node:process";
import { run } from "./mod.ts";

const USO = "usage: ibi <file.ibi>";

function falhar(mensagem: string): void {
  console.error(mensagem);
  process.exit(1);
}

const arquivo = process.argv[2];

if (!arquivo || extname(arquivo) !== ".ibi") {
  falhar(USO);
}

let codigo: string;

try {
  codigo = await readFile(arquivo!, "utf8");
} catch (error) {
  const { code } = error as { code?: string };
  if (code === "ENOENT") falhar(`ibi: file not found: ${arquivo}`);
  if (code === "EISDIR") falhar(`ibi: is a directory, not a file: ${arquivo}`);
  falhar(`ibi: could not read ${arquivo}: ${(error as Error).message}`);
}

try {
  run(codigo!);
} catch (error) {
  falhar(error instanceof Error ? error.message : String(error));
}
