import { useMemo, useState } from "react";
import { FASES, EJES } from "../data/entidades.js";
import ObligationCard from "./ObligationCard.jsx";

export default function ObligationMap({ obligaciones, completadas, onToggle, onAsk }) {
  const [filtroEje, setFiltroEje] = useState(null);

  const visibles = useMemo(
    () => obligaciones.filter((o) => (filtroEje ? o.eje === filtroEje : true)),
    [obligaciones, filtroEje],
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold text-slate-500">Filtrar por eje:</span>
        <button
          onClick={() => setFiltroEje(null)}
          className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
            filtroEje === null
              ? "border-slate-800 bg-slate-800 text-white"
              : "border-slate-300 bg-white text-slate-600 hover:bg-slate-100"
          }`}
        >
          Todos
        </button>
        {Object.entries(EJES).map(([num, eje]) => (
          <button
            key={num}
            onClick={() => setFiltroEje(filtroEje === Number(num) ? null : Number(num))}
            className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
              filtroEje === Number(num)
                ? "border-slate-800 bg-slate-800 text-white"
                : `${eje.color} hover:opacity-80`
            }`}
          >
            {eje.emoji} {eje.nombre}
          </button>
        ))}
      </div>

      <div className="space-y-10">
        {FASES.map((fase, idx) => {
          const deFase = visibles.filter((o) => o.fase === fase.id);
          if (deFase.length === 0) return null;
          const hechasFase = deFase.filter((o) => completadas[o.id]).length;

          return (
            <section key={fase.id} className="relative">
              {/* línea del camino */}
              {idx < FASES.length - 1 && (
                <div className="absolute top-12 bottom-[-40px] left-[22px] hidden w-1 rounded bg-gradient-to-b from-red-300 to-transparent sm:block" />
              )}

              <div className="mb-4 flex items-center gap-3">
                <div className="z-10 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-red-500 to-amber-400 text-2xl shadow-md">
                  {fase.emoji}
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    Etapa: {fase.nombre}{" "}
                    <span className="text-base font-normal text-slate-500">
                      · {fase.periodo}
                    </span>
                  </h2>
                  <p className="text-xs font-semibold text-slate-500">
                    {hechasFase}/{deFase.length} misiones completadas
                    {hechasFase === deFase.length && " 🏅"}
                  </p>
                </div>
              </div>

              <div className="space-y-3 sm:ml-16">
                {deFase.map((o) => (
                  <ObligationCard
                    key={o.id}
                    obligacion={o}
                    hecha={!!completadas[o.id]}
                    onToggle={onToggle}
                    onAsk={onAsk}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
