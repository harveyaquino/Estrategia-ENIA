import { nivelPara, NIVELES } from "../hooks/useProgress.js";

export default function ProgressHeader({ entidad, hechas, total, xp, xpTotal, onBack, onReset }) {
  const pct = total === 0 ? 0 : Math.round((hechas / total) * 100);
  const nivel = nivelPara(pct);
  const completo = pct === 100;

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto max-w-5xl px-4 py-3">
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={onBack}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
          >
            ← Cambiar entidad
          </button>

          <div className="flex items-center gap-2">
            <span className="text-2xl">{entidad.emoji}</span>
            <span className="font-bold text-slate-900">{entidad.nombre}</span>
          </div>

          <div className="ml-auto flex items-center gap-3">
            <span
              key={nivel.nombre}
              className="animate-pop rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-800"
              title={`Niveles: ${NIVELES.map((n) => `${n.emoji} ${n.nombre} (${n.min}%)`).join(" · ")}`}
            >
              {nivel.emoji} {nivel.nombre}
            </span>
            <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-bold text-indigo-800">
              ⭐ {xp}/{xpTotal} XP
            </span>
            <button
              onClick={onReset}
              title="Reiniciar progreso"
              className="text-sm text-slate-400 transition hover:text-red-500"
            >
              ↺
            </button>
          </div>
        </div>

        <div className="mt-2 flex items-center gap-3">
          <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-200">
            <div
              className={`h-full rounded-full transition-all duration-700 ${
                completo
                  ? "bg-gradient-to-r from-amber-400 via-red-500 to-fuchsia-500"
                  : "bg-gradient-to-r from-red-500 to-amber-400"
              }`}
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="w-24 text-right text-sm font-semibold text-slate-600">
            {hechas}/{total} · {pct}%
          </span>
        </div>

        {completo && (
          <p className="animate-pop mt-2 text-center text-sm font-bold text-fuchsia-600">
            🎉 ¡Misión cumplida! Tu entidad completó el mapa ENIA. Eres
            Campeón(a) ENIA 🏆
          </p>
        )}
      </div>
    </header>
  );
}
