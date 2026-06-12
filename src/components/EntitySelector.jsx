import { ENTIDADES } from "../data/entidades.js";
import { obligacionesPara } from "../data/obligaciones.js";

export default function EntitySelector({ onSelect }) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="text-center">
        <div className="animate-float inline-block text-7xl">🦙</div>
        <h1 className="font-display mt-4 text-4xl font-bold text-slate-900 sm:text-5xl">
          Mapa de Obligaciones <span className="text-red-600">ENIA</span>
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-slate-600">
          Estrategia Nacional de Inteligencia Artificial 2026–2030 (RM N°
          152-2026-PCM). Elige tu tipo de entidad y descubre{" "}
          <strong>tu misión</strong>: obligaciones, plazos y responsables —
          como un mapa de aventura. 🎮
        </p>
      </div>

      <h2 className="mt-10 text-center text-sm font-semibold tracking-widest text-slate-500 uppercase">
        ⚔️ Elige tu personaje (tipo de entidad)
      </h2>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ENTIDADES.map((e) => (
          <button
            key={e.id}
            onClick={() => onSelect(e)}
            className="group flex flex-col rounded-2xl border-2 border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-red-400 hover:shadow-lg focus:ring-4 focus:ring-red-200 focus:outline-none"
          >
            <div
              className={`inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${e.color} text-3xl shadow-md transition group-hover:scale-110`}
            >
              {e.emoji}
            </div>
            <h3 className="mt-3 font-bold text-slate-900">{e.nombre}</h3>
            <p className="mt-1 flex-1 text-sm text-slate-500">{e.descripcion}</p>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-red-600">
              {obligacionesPara(e.id).length} misiones en tu mapa →
            </span>
          </button>
        ))}
      </div>

      <p className="mt-10 text-center text-xs text-slate-400">
        Fuente: Anexo de la RM N° 152-2026-PCM (ENIA 2026–2030), Ley N° 31814 y
        su Reglamento (DS N° 115-2025-PCM). Esta herramienta es informativa y no
        reemplaza la lectura de las normas oficiales.
      </p>
    </div>
  );
}
