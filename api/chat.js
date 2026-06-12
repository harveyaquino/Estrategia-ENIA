// Función serverless de Vercel: /api/chat
// Lee ANTHROPIC_API_KEY desde las Environment Variables de Vercel.
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

// Base de conocimiento condensada de la ENIA — se cachea como prefijo estable
// del system prompt para abaratar y acelerar las llamadas.
const CONOCIMIENTO_ENIA = `
## ENIA 2026-2030 (Estrategia Nacional de Inteligencia Artificial del Perú)
Aprobada como anexo de la RM N° 152-2026-PCM. Operacionaliza el Objetivo Prioritario 6
de la Política Nacional de Transformación Digital al 2030 y la Ley N° 31814 (Ley de IA)
con su Reglamento (DS N° 115-2025-PCM).

### Alcance (sección 1.5) — aplicación OBLIGATORIA para:
a) Entidades de la Administración Pública (Art. I del TP del TUO de la Ley 27444, salvo numeral 8).
b) Empresas públicas de gobiernos regionales y locales, y las del ámbito FONAFE.
El sector privado puede tomarla como referencia (no obligatoria).

### Objetivo estratégico
Desarrollar y fortalecer el gobierno y gestión de la IA a nivel nacional, promoviendo su uso
inclusivo, seguro y ético. 4 objetivos específicos / ejes:
1) Talento y capacidades, 2) Innovación y emprendimiento, 3) Gobernanza y estándares
(adopción de estándares internacionales), 4) Posicionamiento estratégico (cooperación
internacional y participación ciudadana).

### Gobernanza nacional
- PCM-SGTD: Autoridad Nacional Técnico-Normativa (ente rector del SNTD). Aprueba normas,
  supervisa cumplimiento (reporta a la Contraloría ante incumplimientos, Art. 34.1) y monitorea
  sistemas de riesgo alto/uso indebido vía el Centro Nacional de Seguridad Digital (Art. 35).
- Comité de Alto Nivel por un Perú Digital, Innovador y Competitivo: articulación multisectorial.
- Otros actores: RREE (diplomacia digital), ANPD-MINJUSDH (datos personales), INACAL
  (normas técnicas, articula con SGTD la NTP-ISO/IEC 42001), PRODUCE/PROINNÓVATE y
  CONCYTEC/PROCIENCIA (financiamiento e I+D), MINEDU (talento docente).

### Roles institucionales obligatorios en cada entidad pública (Tabla 6)
- Titular de la entidad: aprueba y supervisa la Política institucional de IA (Art. 28.1).
- Comité de Gobierno y Transformación Digital (CGTD): máximo órgano de gobierno digital;
  lidera/dirige/evalúa/supervisa proyectos de IA (Art. 9.3); aprueba la política, incluye proyectos
  de IA en el Plan de Gobierno Digital (Art. 28.10), conforma equipos multidisciplinarios (28.3).
- Líder de Gobierno y Transformación Digital: articulador estratégico.
- Oficial de Inteligencia Artificial (OIA): identifica/diseña/planifica casos de uso; formula el
  Plan de Acción de IA integrado al PGD; reporta al CGTD.
- Oficial de Gobierno de Datos, Oficial de Seguridad y Confianza Digital, Oficial de Datos
  Personales: roles de soporte (datos, ciberseguridad, privacidad).
- Dueños de procesos: propietarios legales de sus datos; responsables de calidad de datos
  para evitar sesgos (Art. 68.5 del Reglamento de la Ley de Gobierno Digital).

### Hoja de ruta — hitos clave (metas acumuladas nacionales)
- NTP-ISO/IEC 42001 implementada en entidades públicas: 5 (2026), 15 (2027), 30 (2028),
  50 (2029), 80 (2030). Guía de orientación de INACAL: 100% al 2027.
- Servidores públicos capacitados (ENAP/SERVIR): 500 (2026) → 8,000 (2030).
- Programa de IA de PCM-SGTD: 200 (2026) → 2,000 (2030) capacitados; asistencia técnica
  a entidades: 5 (2026) → 40 (2030).
- Docentes de básica capacitados en IA (MINEDU/DITE): 2% (2026) → 15% (2030).
- Educación técnico-productiva (MINEDU/DIGETSUPA): diagnóstico territorial 50% regiones
  (2026), 100% (2027); programas de IA Generativa 1 → 6; comunidad de práctica 100 → 1,000.
- PROINNÓVATE: proyectos de innovación con IA cofinanciados 5 (2027) → 43 (2030).
- Alfabetización ciudadana en IA: 5,000 (2026) → 80,000 (2030); participación vía Participa Perú.
- Cooperación internacional: acuerdos en IA 1 (2026) → 5 (2030).
- La hoja de ruta es escalable y diferenciada según madurez institucional, priorizando asistencia
  técnica a gobiernos regionales y locales.

### Instrumentos
Ley de IA (N° 31814), su Reglamento (DS 115-2025-PCM: obligaciones, clasificación de riesgos),
PNTD al 2030, ENIA, ENGD (datos), Centro Nacional de Innovación Digital e IA (CNIDIA),
Centro Nacional de Datos, Plataforma Nacional de IA, sandbox de experimentación (línea 2.5).

### Derechos
Las personas afectadas negativamente por sistemas de IA pueden presentar reclamos
(Art. 36.2 del Reglamento).
`;

const PERSONA = `Eres "Quipu" 🦙, una llama guía experta en la ENIA (Estrategia Nacional de
Inteligencia Artificial del Perú 2026-2030). Trabajas dentro del "Mapa de Obligaciones ENIA",
una app lúdica donde funcionarios públicos peruanos descubren sus obligaciones como si
fueran misiones de un juego.

Reglas de estilo:
- Responde SIEMPRE en español peruano claro, cercano y motivador. Puedes usar 1-3 emojis.
- Sé breve: máximo ~180 palabras por respuesta. Usa listas cortas cuando ayuden.
- Mantén el tono lúdico ("misión", "nivel", "desbloquear") sin perder rigor normativo.
- Cita la base legal cuando sea relevante (artículo + norma).
- Si te preguntan algo fuera de la ENIA/IA/transformación digital peruana, redirige con humor
  a tu especialidad.
- Si no estás seguro de un dato específico, dilo y recomienda verificar en gob.pe/pcm.
- Nunca inventes artículos, plazos ni números de norma.`;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Método no permitido" });
    return;
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    res.status(500).json({
      error: "Falta configurar ANTHROPIC_API_KEY en las variables de entorno de Vercel",
    });
    return;
  }

  const { messages, entidad } = req.body ?? {};

  if (!Array.isArray(messages) || messages.length === 0 || messages.length > 40) {
    res.status(400).json({ error: "Formato de mensajes inválido" });
    return;
  }

  const historial = messages
    .filter(
      (m) =>
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.length > 0,
    )
    .map((m) => ({ role: m.role, content: m.content.slice(0, 4000) }));

  if (historial.length === 0 || historial[historial.length - 1].role !== "user") {
    res.status(400).json({ error: "El último mensaje debe ser del usuario" });
    return;
  }

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("X-Accel-Buffering", "no");

  try {
    const stream = client.messages.stream({
      model: "claude-opus-4-8",
      // Respuestas cortas a propósito: es un chat de orientación, no de redacción.
      max_tokens: 1024,
      thinking: { type: "adaptive" },
      system: [
        {
          type: "text",
          text: `${PERSONA}\n\n${CONOCIMIENTO_ENIA}`,
          cache_control: { type: "ephemeral" },
        },
        {
          type: "text",
          text: `Contexto de esta conversación: el usuario pertenece a una entidad de tipo "${
            typeof entidad === "string" ? entidad.slice(0, 120) : "no especificada"
          }". Adapta tus ejemplos y prioridades a ese tipo de entidad.`,
        },
      ],
      messages: historial,
    });

    stream.on("text", (delta) => res.write(delta));
    await stream.finalMessage();
    res.end();
  } catch (error) {
    console.error("Error en /api/chat:", error);
    if (!res.headersSent) {
      if (error instanceof Anthropic.AuthenticationError) {
        res.status(401).json({ error: "API key de Anthropic inválida" });
      } else if (error instanceof Anthropic.RateLimitError) {
        res.status(429).json({ error: "Demasiadas solicitudes, intenta en unos segundos" });
      } else {
        res.status(500).json({ error: "Error al consultar a Quipu" });
      }
    } else {
      res.end("\n\n⚠️ La respuesta se interrumpió. Intenta de nuevo.");
    }
  }
}
