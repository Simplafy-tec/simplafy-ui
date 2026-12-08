/*
 * Canto de botão e campo no degrau do Hub V2.0: botão padrão e campo = md; botão pequeno = sm.
 * Teste de FONTE (o pacote não tem renderizador). Prova invertida: voltar qualquer um a rounded-xs deixa vermelho.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const ler = (n) => readFileSync(new URL(`../../src/components/${n}.tsx`, import.meta.url), 'utf8');

test('Button: base md, sm e icon = sm', () => {
  const button = ler('button');
  assert.match(button, /whitespace-nowrap rounded-md font-semibold/);
  assert.match(button, /sm: `min-h-7 rounded-sm /);
  assert.match(button, /icon: '[^']*rounded-sm /);
});

test('Input, SelectTrigger e Textarea = md', () => {
  assert.match(ler('input'), /items-center rounded-md border /);
  assert.match(ler('select'), /"whitespace-nowrap rounded-md border /);
  assert.match(ler('textarea'), /w-full rounded-md border /);
});
