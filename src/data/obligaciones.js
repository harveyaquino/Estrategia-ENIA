// Obligaciones y compromisos derivados de la ENIA 2026-2030 (RM N° 152-2026-PCM),
// la Ley N° 31814 y su Reglamento (DS N° 115-2025-PCM), el Reglamento de la Ley de
// Gobierno Digital (DS N° 029-2021-PCM) y el Reglamento del Marco de Confianza
// Digital (DS N° 126-2025-PCM).
//
// Campos:
//  - aplicaA: ids de entidades (ver entidades.js). "publicas" expande a todas las públicas.
//  - fase: arranque (2026) | consolidacion (2027-2028) | madurez (2029-2030) | continuo
//  - eje: 1..4 (eje estratégico ENIA) | 0 (marco normativo transversal)
//  - xp: puntos de experiencia para la gamificación

const PUBLICAS = [
  "ministerio",
  "gore",
  "municipalidad",
  "organismo",
  "empresa",
  "educacion",
  "universidad",
];

const expand = (lista) =>
  lista.flatMap((x) => (x === "publicas" ? PUBLICAS : [x]));

const OBLIGACIONES_RAW = [
  // ─────────────────── FASE ARRANQUE (2026) ───────────────────
  {
    id: "politica-ia",
    titulo: "Aprobar la Política institucional de uso seguro, responsable y ético de la IA",
    descripcion:
      "El titular de la entidad aprueba (y supervisa) una política institucional que contenga, como mínimo, los principios del Reglamento de la Ley de IA, con enfoque en protección de derechos fundamentales y bienestar social.",
    responsable: "Titular de la entidad + Comité de Gobierno y Transformación Digital",
    baseLegal: "Art. 28.1, Reglamento de la Ley N° 31814 (DS N° 115-2025-PCM)",
    fase: "arranque",
    plazo: "2026 — primer hito de la hoja de ruta",
    eje: 3,
    aplicaA: ["publicas"],
    xp: 30,
    tip: "💡 Sin política aprobada, ningún proyecto de IA de tu entidad tiene paraguas normativo. ¡Es tu misión inicial!",
  },
  {
    id: "cgtd",
    titulo: "Activar el Comité de Gobierno y Transformación Digital (CGTD) con agenda IA",
    descripcion:
      "El CGTD es el máximo órgano de gobierno digital institucional: lidera, dirige, evalúa y supervisa los proyectos de sistemas basados en IA estratégicos para la entidad.",
    responsable: "Titular de la entidad / CGTD",
    baseLegal: "Art. 9.3, Reglamento de la Ley N° 31814; RM N° 087-2019-PCM",
    fase: "arranque",
    plazo: "2026",
    eje: 3,
    aplicaA: ["publicas"],
    xp: 20,
    tip: "🎯 Si tu entidad ya tiene CGTD, el paso es incorporar la IA a su agenda y actas.",
  },
  {
    id: "oficial-ia",
    titulo: "Designar al Oficial de Inteligencia Artificial (OIA)",
    descripcion:
      "Rol responsable de identificar, diseñar y planificar casos de uso de IA, supervisar su ejecución y reportar avances al CGTD.",
    responsable: "Titular de la entidad",
    baseLegal: "Tabla 6 de la ENIA — Roles para el Gobierno y Gestión Institucional",
    fase: "arranque",
    plazo: "2026",
    eje: 3,
    aplicaA: ["publicas"],
    xp: 25,
    tip: "🦸 El OIA es el 'campeón de IA' de tu entidad: sin este rol, los casos de uso quedan huérfanos.",
  },
  {
    id: "roles-soporte",
    titulo: "Designar los roles de soporte: Oficial de Gobierno de Datos, de Seguridad y Confianza Digital y de Datos Personales",
    descripcion:
      "Estos tres oficiales habilitan el Plan de Acción de IA: gobierno de datos, ciberseguridad de soluciones IA y cumplimiento del régimen de protección de datos personales.",
    responsable: "Titular de la entidad / CGTD",
    baseLegal: "Tabla 6 de la ENIA; Ley N° 29733 y normas del SNTD",
    fase: "arranque",
    plazo: "2026",
    eje: 3,
    aplicaA: ["publicas"],
    xp: 20,
    tip: "🧩 Son las 3 piezas que completan tu equipo de gobernanza. ¡Reúne al escuadrón!",
  },

  // ─────────────────── FASE CONSOLIDACIÓN (2027-2028) ───────────────────
  {
    id: "plan-accion-ia",
    titulo: "Formular el Plan de Acción de Inteligencia Artificial e integrarlo al Plan de Gobierno Digital",
    descripcion:
      "El OIA formula y propone el Plan de Acción de IA asegurando su integración al Plan de Gobierno Digital (PGD). Los proyectos de sistemas basados en IA deben incluirse en el PGD.",
    responsable: "Oficial de Inteligencia Artificial + CGTD",
    baseLegal: "Art. 28.10, Reglamento de la Ley N° 31814; Tabla 6 ENIA",
    fase: "consolidacion",
    plazo: "2027 — tras designar roles",
    eje: 3,
    aplicaA: ["publicas"],
    xp: 30,
    tip: "🗺️ El Plan de Acción es literalmente tu 'mapa del tesoro': casos de uso priorizados con recursos y plazos.",
  },
  {
    id: "ntp-42001",
    titulo: "Implementar la NTP-ISO/IEC 42001 (Sistema de Gestión de IA)",
    descripcion:
      "Implementar los requisitos de la norma técnica peruana de gestión de IA. Meta nacional acumulada: 5 entidades (2026), 15 (2027), 30 (2028), 50 (2029) y 80 (2030). La SGTD supervisa; INACAL publica la guía nacional de orientación.",
    responsable: "CGTD + OIA (supervisión: PCM-SGTD/SSPRD)",
    baseLegal: "Línea de acción 3.1 ENIA; Art. 20.2, Reglamento de la Ley N° 31814",
    fase: "consolidacion",
    plazo: "2027–2028 (guía INACAL disponible desde 2027)",
    eje: 3,
    aplicaA: ["publicas"],
    xp: 35,
    tip: "🏅 Implementar la 42001 te pone en la lista nacional de entidades pioneras. ¡Logro desbloqueable!",
  },
  {
    id: "capacitacion-servidores",
    titulo: "Capacitar a servidores públicos en IA (ENAP/SERVIR y Programa de IA de PCM)",
    descripcion:
      "Gestionar la participación del personal en las capacitaciones de ENAP/SERVIR (meta: 500 servidores certificados en 2026 → 8,000 al 2030) y del Programa de IA de la SGTD (200 → 2,000 al 2030).",
    responsable: "Oficina de RRHH + Líder de Gobierno y Transformación Digital",
    baseLegal: "Líneas de acción 1.3 y 1.4 ENIA",
    fase: "consolidacion",
    plazo: "Desde 2026, metas anuales acumuladas al 2030",
    eje: 1,
    aplicaA: ["publicas"],
    xp: 20,
    tip: "📚 Cada servidor capacitado suma al marcador nacional. ¿Cuántos puntos aporta tu entidad?",
  },
  {
    id: "asistencia-tecnica",
    titulo: "Solicitar asistencia técnica de la SGTD para pruebas de concepto de IA",
    descripcion:
      "La SGTD brinda asistencia técnica para diseñar e implementar pruebas de concepto o soluciones de IA. Meta: 5 entidades asistidas (2026) → 40 (2030). Los GORE y municipalidades tienen prioridad territorial.",
    responsable: "OIA + Líder de Gobierno y Transformación Digital",
    baseLegal: "Acción 1.4.2 ENIA; hoja de ruta — implementación escalable y diferenciada",
    fase: "consolidacion",
    plazo: "2026–2030 (cupos anuales)",
    eje: 1,
    aplicaA: ["publicas"],
    xp: 15,
    tip: "🤝 Es gratis y con prioridad para regiones: postula temprano a los cupos de asistencia técnica.",
  },

  // ─────────────────── FASE MADUREZ (2029-2030) ───────────────────
  {
    id: "certificacion-42001",
    titulo: "Buscar la certificación en la NTP-ISO/IEC 42001",
    descripcion:
      "Tras implementar el sistema de gestión de IA, certificarse con un organismo acreditado por INACAL (meta nacional: 5 organismos certificadores acreditados al 2030).",
    responsable: "CGTD + OIA",
    baseLegal: "Línea de acción 3.3 ENIA, en concordancia con el Reglamento de la Ley N° 31814",
    fase: "madurez",
    plazo: "2029–2030",
    eje: 3,
    aplicaA: ["publicas", "privado"],
    xp: 40,
    tip: "👑 La certificación es el 'nivel legendario' del mapa: prueba auditada de que tu gestión de IA es de clase mundial.",
  },
  {
    id: "escalar-soluciones",
    titulo: "Escalar soluciones de IA con valor público medible",
    descripcion:
      "Pasar de pilotos a soluciones en producción alineadas al Plan de Gobierno Digital, reportando indicadores de eficiencia y satisfacción ciudadana, en línea con la visión ENIA al 2030.",
    responsable: "CGTD + OIA + dueños de procesos",
    baseLegal: "Objetivo estratégico ENIA y visión al 2030",
    fase: "madurez",
    plazo: "2029–2030",
    eje: 2,
    aplicaA: ["publicas"],
    xp: 35,
    tip: "🚀 La meta final: que la IA de tu entidad mejore servicios reales para ciudadanos reales.",
  },

  // ─────────────────── PERMANENTES ───────────────────
  {
    id: "gestion-riesgos",
    titulo: "Gestionar riesgos: identificar sistemas de IA de riesgo alto o uso indebido",
    descripcion:
      "Clasificar los sistemas de IA según el esquema de riesgos del Reglamento. Los de riesgo alto y uso indebido son monitoreados preventivamente por el Centro Nacional de Seguridad Digital (CNSD). El incumplimiento se reporta a la Contraloría.",
    responsable: "Oficial de Seguridad y Confianza Digital + OIA",
    baseLegal: "Arts. 34.1 y 35, Reglamento de la Ley N° 31814",
    fase: "continuo",
    plazo: "Permanente, desde el primer sistema de IA",
    eje: 3,
    aplicaA: ["publicas", "privado"],
    xp: 30,
    tip: "⚠️ Ojo: la SGTD reporta incumplimientos a la Contraloría. Este check no es opcional.",
  },
  {
    id: "datos-personales",
    titulo: "Cumplir el régimen de protección de datos personales en proyectos de IA",
    descripcion:
      "El Oficial de Datos Personales verifica y asesora el cumplimiento del régimen jurídico de protección de datos en el diseño, desarrollo, implementación y uso de soluciones de IA.",
    responsable: "Oficial de Datos Personales",
    baseLegal: "Ley N° 29733; ANPD-MINJUSDH; Tabla 6 ENIA",
    fase: "continuo",
    plazo: "Permanente — en cada proyecto",
    eje: 3,
    aplicaA: ["publicas", "privado"],
    xp: 25,
    tip: "🔐 Las personas afectadas negativamente por sistemas de IA pueden reclamar (Art. 36.2 del Reglamento).",
  },
  {
    id: "calidad-datos",
    titulo: "Asegurar la calidad de los datos en las unidades dueñas de procesos",
    descripcion:
      "Los dueños de procesos son propietarios legales de sus datos: deben cumplir estándares de calidad (crítico para evitar sesgos en la IA) y la regulación vigente antes de que sus datos se procesen, coordinando con el OIA y el Oficial de Gobierno de Datos.",
    responsable: "Dueños de procesos / responsables de unidades de organización",
    baseLegal: "Art. 68.5, Reglamento de la Ley de Gobierno Digital (DS N° 029-2021-PCM)",
    fase: "continuo",
    plazo: "Permanente",
    eje: 3,
    aplicaA: ["publicas"],
    xp: 20,
    tip: "🧹 Regla de oro de la IA: datos sucios → decisiones sesgadas. La calidad empieza en cada área.",
  },
  {
    id: "equipos-tecnicos",
    titulo: "Conformar equipos técnicos multidisciplinarios por cada proyecto de IA",
    descripcion:
      "Para el desarrollo o uso de cada sistema basado en IA, conformar equipos técnicos de trabajo multidisciplinarios según la necesidad y complejidad del problema público a evaluar.",
    responsable: "CGTD",
    baseLegal: "Art. 28.3, Reglamento de la Ley N° 31814",
    fase: "continuo",
    plazo: "Al iniciar cada proyecto",
    eje: 3,
    aplicaA: ["publicas"],
    xp: 15,
    tip: "🎮 Modo cooperativo: legal + datos + tecnología + negocio en un mismo equipo.",
  },

  // ─────────────────── ESPECÍFICAS POR SECTOR ───────────────────
  {
    id: "docentes-basica",
    titulo: "Capacitar docentes de educación básica en uso pedagógico de la IA",
    descripcion:
      "Implementar acciones de capacitación presenciales y virtuales para la adopción responsable y aprovechamiento pedagógico de la IA. Meta: 2% de docentes capacitados (2026) → 15% (2030), medido por género y región.",
    responsable: "MINEDU/DITE con DRE, UGEL e IIEE",
    baseLegal: "Línea de acción 1.1 ENIA (acción 1.1.1)",
    fase: "consolidacion",
    plazo: "2026–2030, metas anuales por región",
    eje: 1,
    aplicaA: ["educacion"],
    xp: 25,
    tip: "🍎 Los docentes capacitados que usan IA en el aula suman doble: hay un indicador específico para ello.",
  },
  {
    id: "recursos-educativos",
    titulo: "Usar e integrar recursos educativos digitales con IA del MINEDU (CNEB)",
    descripcion:
      "Recursos educativos digitales con funcionalidades de IA en el marco del Currículo Nacional, accesibles por canales del MINEDU. Meta: 5% (2026) → 25% (2030) de recursos implementados.",
    responsable: "MINEDU/DITE + IIEE",
    baseLegal: "Acción 1.1.2 ENIA",
    fase: "consolidacion",
    plazo: "2026–2030",
    eje: 1,
    aplicaA: ["educacion"],
    xp: 15,
    tip: "🎒 La IA llega al aula vía recursos oficiales: aprovéchalos antes de comprar soluciones externas.",
  },
  {
    id: "diagnostico-tecnico",
    titulo: "Participar en el diagnóstico y programas de IA Generativa (educación técnico-productiva)",
    descripcion:
      "Diagnóstico territorial de capacidades en IA Generativa (50% regiones en 2026, 100% en 2027), programas de actualización pedagógica (1 → 6 al 2030) y comunidad de práctica (100 → 1,000 docentes).",
    responsable: "MINEDU/DIGETSUPA con CETPRO, IEST y escuelas de educación superior",
    baseLegal: "Línea de acción 1.2 ENIA",
    fase: "arranque",
    plazo: "Diagnóstico 2026–2027; programas desde 2026",
    eje: 1,
    aplicaA: ["educacion"],
    xp: 20,
    tip: "🛠️ CETPRO e institutos: el diagnóstico define qué formación de IA llega a tu región. ¡Participa!",
  },
  {
    id: "investigacion-ia",
    titulo: "Impulsar proyectos de investigación en IA (PROCIENCIA)",
    descripcion:
      "Incrementar los proyectos de investigación en IA con financiamiento de PROCIENCIA/CONCYTEC y articular laboratorios y áreas de I+D+i en coordinación con la SGTD y PRODUCE.",
    responsable: "Vicerrectorados de investigación / centros de I+D",
    baseLegal: "Línea de acción 2.2 ENIA; Arts. 16.3 y 18.3, Reglamento de la Ley N° 31814",
    fase: "consolidacion",
    plazo: "2026–2030 (convocatorias anuales)",
    eje: 2,
    aplicaA: ["universidad"],
    xp: 30,
    tip: "🔬 Las convocatorias de PROCIENCIA son tu fuente de XP (y de presupuesto) para investigación en IA.",
  },
  {
    id: "plataforma-nacional",
    titulo: "Conectarse a la Plataforma Nacional de IA y al CNIDIA",
    descripcion:
      "Aprovechar la Plataforma Nacional de Inteligencia Artificial (línea 2.3) y el Centro Nacional de Innovación Digital e IA (línea 2.4) como espacios de despliegue, experimentación y adopción de tecnologías emergentes.",
    responsable: "OIA + equipos técnicos",
    baseLegal: "Líneas de acción 2.3 y 2.4 ENIA; Art. 10.1.f, Reglamento de la Ley N° 31814",
    fase: "consolidacion",
    plazo: "Según despliegue nacional 2027–2030",
    eje: 2,
    aplicaA: ["publicas"],
    xp: 20,
    tip: "🧪 El CNIDIA será tu 'laboratorio aliado' para experimentar sin reinventar la rueda.",
  },
  {
    id: "sandbox",
    titulo: "Probar soluciones en el entorno seguro de experimentación (sandbox)",
    descripcion:
      "La ENIA promueve un entorno seguro para poner a prueba soluciones de IA antes de su despliegue (línea 2.5). Ideal para soluciones de riesgo medio/alto o innovadoras.",
    responsable: "OIA + Oficial de Seguridad y Confianza Digital",
    baseLegal: "Línea de acción 2.5 ENIA",
    fase: "consolidacion",
    plazo: "Según habilitación del sandbox nacional",
    eje: 2,
    aplicaA: ["publicas", "privado"],
    xp: 25,
    tip: "🏖️ Sandbox = zona de práctica sin riesgo regulatorio total. Perfecto para validar antes de escalar.",
  },
  {
    id: "fondos-innovacion",
    titulo: "Postular a fondos concursables de innovación en IA (PROINNÓVATE)",
    descripcion:
      "PROINNÓVATE cofinancia proyectos de innovación tecnológica basados en IA en sectores productivos. Meta: 5 proyectos cofinanciados (2027) → 43 (2030), con eventos de difusión anuales.",
    responsable: "Áreas de innovación / gremios y empresas",
    baseLegal: "Línea de acción 2.1 ENIA",
    fase: "consolidacion",
    plazo: "Convocatorias desde 2027",
    eje: 2,
    aplicaA: ["privado", "empresa", "universidad"],
    xp: 25,
    tip: "💰 Botín disponible: cofinanciamiento estatal para tu proyecto de IA. Las convocatorias arrancan en 2027.",
  },
  {
    id: "participacion-ciudadana",
    titulo: "Sumarse a la participación ciudadana y cultura digital en IA",
    descripcion:
      "Iniciativas de alfabetización ciudadana en IA (meta: 5,000 ciudadanos en 2026 → 80,000 al 2030), mecanismo de participación continua vía 'Participa Perú' y sesiones de la Alianza por una Internet Segura.",
    responsable: "Áreas de comunicación + OIA (lidera PCM-SGTD)",
    baseLegal: "Líneas de acción 4.2 y 4.3 ENIA",
    fase: "continuo",
    plazo: "Desde 2026",
    eje: 4,
    aplicaA: ["publicas", "privado"],
    xp: 15,
    tip: "📣 Difundir y educar también puntúa: la gobernanza de la IA se construye con la ciudadanía.",
  },
];

export const OBLIGACIONES = OBLIGACIONES_RAW.map((o) => ({
  ...o,
  aplicaA: expand(o.aplicaA),
}));

export function obligacionesPara(entidadId) {
  return OBLIGACIONES.filter((o) => o.aplicaA.includes(entidadId));
}
