import { useState } from "react";
import { EJES } from "../data/entidades.js";

export default function ObligationCard({ obligacion, hecha, onToggle, onAsk }) {
  const [abierta, setAbierta] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const eje = EJES[obligacion.eje];

  const marcar = () => {
    if (!hecha) {
      setConfetti(true);
      setTimeout(() => setConfetti(false), 900);
    }
    onToggle(obligacion.id);
  };

  return (
    <div
      className={`relative rounded-2xl border-2 bg-white shadow-sm transition ${
        hecha ? "border-emerald-300 bg-emerald-50/60" : "border-slate-200 hover:border-slate-300"
      }`}
    >
      {confetti && (
        <div className="pointer-events-none absolute -top-2 left-1/2 z-10 flex gap-1 text-xl">
          {["🎉", "⭐", "✨", "🎊", "💫"].map((c, i) => (
            <span
              key={i}
              className="animate-confetti"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              {c}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-start gap-3 p-4">
        <button
          onClick={marcar}
          aria-label={hecha ? "Marcar como pendiente" : "Marcar como cumplida"}
          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold transition ${
            hecha
              ? "border-emerald-500 bg-emerald-500 text-white"
              : "border-slate-300 text-transparent hover:border-emerald-400 hover:text-emerald-300"
          }`}
        >
          ✓
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${eje.color}`}>
              {eje.emoji} Eje {obligacion.eje}: {eje.nombre}
            </span>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
              📅 {obligacion.plazo}
            </span>
            <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-600">
              +{obligacion.xp} XP
            </span>
          </div>

          <h3
            className={`mt-1.5 font-bold text-slate-900 ${hecha ? "line-through opacity-60" : ""}`}
          >
            {obligacion.titulo}
          </h3>

          <p className="mt-1 text-sm text-slate-600">{obligacion.descripcion}</p>

          {abierta && (
            <div className="animate-pop mt-3 space-y-2 rounded-xl bg-slate-50 p-3 text-sm">
              <p>
                <span className="font-semibold text-slate-700">👤 Responsable:</span>{" "}
                {obligacion.responsable}
              </p>
              <p>
                <span className="font-semibold text-slate-700">📜 Base legal:</span>{" "}
                {obligacion.baseLegal}
              </p>
              <p className="rounded-lg bg-amber-50 p-2 text-amber-900">{obligacion.tip}</p>
            </div>
          )}

          <div className="mt-2 flex gap-3">
            <button
              onClick={() => setAbierta(!abierta)}
              className="text-xs font-semibold text-slate-500 transition hover:text-slate-800"
            >
              {abierta ? "▲ Menos detalle" : "▼ Responsable, base legal y tip"}
            </button>
            <button
              onClick={() => onAsk(obligacion)}
              className="text-xs font-semibold text-red-600 transition hover:text-red-800"
            >
              🦙 Preguntar a Quipu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
