"use client";

import { useMemo, useSyncExternalStore } from "react";

/*
 * Progresso salvo no próprio navegador (localStorage).
 * Guarda a lista de ids de exercícios que a pessoa acertou.
 */

const CHAVE = "matematicos:resolvidos";
const EVENTO = "matematicos:progresso";

function ler(): string {
  try {
    return localStorage.getItem(CHAVE) ?? "[]";
  } catch {
    return "[]";
  }
}

function gravar(ids: Set<string>) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(Array.from(ids)));
  } catch {
    /* navegação privada ou armazenamento cheio: segue sem salvar */
  }
  window.dispatchEvent(new Event(EVENTO));
}

function assinar(avisar: () => void) {
  window.addEventListener("storage", avisar);
  window.addEventListener(EVENTO, avisar);
  return () => {
    window.removeEventListener("storage", avisar);
    window.removeEventListener(EVENTO, avisar);
  };
}

function paraConjunto(json: string): Set<string> {
  try {
    const v = JSON.parse(json);
    return new Set(Array.isArray(v) ? v : []);
  } catch {
    return new Set();
  }
}

export function useResolvidos(): Set<string> {
  const json = useSyncExternalStore(assinar, ler, () => "[]");
  return useMemo(() => paraConjunto(json), [json]);
}

export function marcarResolvido(id: string) {
  const ids = paraConjunto(ler());
  if (ids.has(id)) return;
  ids.add(id);
  gravar(ids);
}

export function limparResolvidos(lista: string[]) {
  const ids = paraConjunto(ler());
  lista.forEach((id) => ids.delete(id));
  gravar(ids);
}
