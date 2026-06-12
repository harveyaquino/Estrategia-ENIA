import { useEffect, useState } from "react";

const KEY = "enia-progreso-v1";

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? {};
  } catch {
    return {};
  }
}

// Progreso por entidad: { [entidadId]: { [obligacionId]: true } }
export function useProgress(entidadId) {
  const [all, setAll] = useState(load);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(all));
  }, [all]);

  const completadas = all[entidadId] ?? {};

  const toggle = (obligacionId) =>
    setAll((prev) => {
      const actual = { ...(prev[entidadId] ?? {}) };
      if (actual[obligacionId]) delete actual[obligacionId];
      else actual[obligacionId] = true;
      return { ...prev, [entidadId]: actual };
    });

  const reset = () => setAll((prev) => ({ ...prev, [entidadId]: {} }));

  return { completadas, toggle, reset };
}

export const NIVELES = [
  { min: 0, nombre: "Semilla Digital", emoji: "🌱" },
  { min: 20, nombre: "Explorador(a) IA", emoji: "🦙" },
  { min: 45, nombre: "Agente de Transformación", emoji: "⚡" },
  { min: 70, nombre: "Líder Digital", emoji: "🚀" },
  { min: 100, nombre: "Campeón(a) ENIA", emoji: "🏆" },
];

export function nivelPara(pct) {
  return [...NIVELES].reverse().find((n) => pct >= n.min) ?? NIVELES[0];
}
