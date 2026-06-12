// Tipos de entidad según el alcance de la ENIA (sección 1.5) y el Reglamento
// de la Ley N° 31814 (DS N° 115-2025-PCM).
export const ENTIDADES = [
  {
    id: "ministerio",
    nombre: "Ministerio / Poder Ejecutivo",
    emoji: "🏛️",
    descripcion:
      "Ministerios, organismos públicos ejecutores y especializados del Gobierno Nacional.",
    color: "from-red-600 to-rose-500",
  },
  {
    id: "gore",
    nombre: "Gobierno Regional",
    emoji: "🗺️",
    descripcion:
      "Gobiernos regionales y sus direcciones. La hoja de ruta ENIA prioriza la asistencia técnica territorial hacia ustedes.",
    color: "from-amber-600 to-orange-500",
  },
  {
    id: "municipalidad",
    nombre: "Gobierno Local (Municipalidad)",
    emoji: "🏙️",
    descripcion:
      "Municipalidades provinciales y distritales. Implementación escalable según madurez institucional.",
    color: "from-emerald-600 to-teal-500",
  },
  {
    id: "organismo",
    nombre: "Organismo Autónomo / Regulador",
    emoji: "⚖️",
    descripcion:
      "Organismos constitucionalmente autónomos, reguladores (OSITRAN, OSIPTEL...) y entidades técnicas especializadas.",
    color: "from-indigo-600 to-blue-500",
  },
  {
    id: "empresa",
    nombre: "Empresa Pública",
    emoji: "🏭",
    descripcion:
      "Empresas del ámbito FONAFE y empresas públicas de gobiernos regionales y locales (alcance ENIA, literal b).",
    color: "from-slate-600 to-zinc-500",
  },
  {
    id: "educacion",
    nombre: "Sector Educación (DRE/UGEL/IIEE)",
    emoji: "🎓",
    descripcion:
      "DRE, UGEL, instituciones de educación básica, CETPRO e institutos de educación superior tecnológica y artística.",
    color: "from-fuchsia-600 to-purple-500",
  },
  {
    id: "universidad",
    nombre: "Universidad Pública / Investigación",
    emoji: "🔬",
    descripcion:
      "Universidades públicas y centros de investigación: protagonistas del eje de innovación e investigación en IA.",
    color: "from-cyan-600 to-sky-500",
  },
  {
    id: "privado",
    nombre: "Sector Privado (referencial)",
    emoji: "💼",
    descripcion:
      "Para empresas privadas la ENIA es referencial, pero abre oportunidades: fondos, sandbox y certificación NTP-ISO/IEC 42001.",
    color: "from-lime-600 to-green-500",
  },
];

export const EJES = {
  1: { nombre: "Talento y capacidades", emoji: "🧠", color: "bg-fuchsia-100 text-fuchsia-800 border-fuchsia-300" },
  2: { nombre: "Innovación y emprendimiento", emoji: "🚀", color: "bg-cyan-100 text-cyan-800 border-cyan-300" },
  3: { nombre: "Gobernanza y estándares", emoji: "🛡️", color: "bg-amber-100 text-amber-800 border-amber-300" },
  4: { nombre: "Posicionamiento estratégico", emoji: "🌎", color: "bg-emerald-100 text-emerald-800 border-emerald-300" },
};

export const FASES = [
  { id: "arranque", nombre: "Arranque", periodo: "2026", emoji: "🏁" },
  { id: "consolidacion", nombre: "Consolidación", periodo: "2027–2028", emoji: "🏗️" },
  { id: "madurez", nombre: "Madurez", periodo: "2029–2030", emoji: "🏆" },
  { id: "continuo", nombre: "Permanente", periodo: "Continuo", emoji: "🔄" },
];
