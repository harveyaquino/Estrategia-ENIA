import { useEffect, useRef, useState } from "react";

const SUGERENCIAS = [
  "¿Por dónde empieza mi entidad en 2026?",
  "¿Qué es el Oficial de Inteligencia Artificial?",
  "¿Qué pasa si no cumplimos?",
  "Explícame la NTP-ISO/IEC 42001 con un ejemplo",
];

export default function ChatWidget({ entidad, abierto, setAbierto, preguntaInicial, onPreguntaConsumida }) {
  const [mensajes, setMensajes] = useState([]);
  const [input, setInput] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [mensajes, abierto]);

  // Pregunta lanzada desde una tarjeta de obligación
  useEffect(() => {
    if (preguntaInicial && abierto) {
      enviar(preguntaInicial);
      onPreguntaConsumida();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preguntaInicial, abierto]);

  async function enviar(texto) {
    const pregunta = (texto ?? input).trim();
    if (!pregunta || cargando) return;
    setInput("");
    setError(null);

    const historial = [...mensajes, { role: "user", content: pregunta }];
    setMensajes([...historial, { role: "assistant", content: "" }]);
    setCargando(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          entidad: entidad?.nombre ?? "ciudadano interesado",
          messages: historial,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? `Error ${res.status}`);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acumulado = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acumulado += decoder.decode(value, { stream: true });
        const snapshot = acumulado;
        setMensajes([...historial, { role: "assistant", content: snapshot }]);
      }
    } catch (e) {
      setError(e.message);
      setMensajes(historial);
    } finally {
      setCargando(false);
    }
  }

  if (!abierto) {
    return (
      <button
        onClick={() => setAbierto(true)}
        className="fixed right-5 bottom-5 z-30 flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-amber-500 px-5 py-3 font-bold text-white shadow-xl transition hover:scale-105 focus:ring-4 focus:ring-red-300 focus:outline-none"
      >
        <span className="animate-float text-2xl">🦙</span>
        Pregúntale a Quipu
      </button>
    );
  }

  return (
    <div className="fixed right-0 bottom-0 z-30 flex h-[min(640px,90vh)] w-full flex-col rounded-t-2xl border border-slate-200 bg-white shadow-2xl sm:right-5 sm:bottom-5 sm:w-[420px] sm:rounded-2xl">
      <div className="flex items-center gap-3 rounded-t-2xl bg-gradient-to-r from-red-600 to-amber-500 px-4 py-3 text-white">
        <span className="text-3xl">🦙</span>
        <div className="flex-1">
          <p className="font-bold leading-tight">Quipu</p>
          <p className="text-xs opacity-90">
            Tu guía de la ENIA {entidad ? `· ${entidad.nombre}` : ""}
          </p>
        </div>
        <button
          onClick={() => setAbierto(false)}
          className="rounded-full px-2 text-xl transition hover:bg-white/20"
          aria-label="Cerrar chat"
        >
          ✕
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
        {mensajes.length === 0 && (
          <div className="space-y-3">
            <div className="rounded-2xl rounded-tl-sm bg-slate-100 p-3 text-sm text-slate-700">
              ¡Hola! Soy <strong>Quipu</strong> 🦙, tu guía en el mapa de la
              ENIA. Pregúntame sobre obligaciones, plazos, roles o base legal
              — te respondo claro y al grano.
            </div>
            <div className="flex flex-wrap gap-2">
              {SUGERENCIAS.map((s) => (
                <button
                  key={s}
                  onClick={() => enviar(s)}
                  className="rounded-full border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 transition hover:bg-red-100"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {mensajes.map((m, i) => (
          <div
            key={i}
            className={`max-w-[85%] rounded-2xl p-3 text-sm whitespace-pre-wrap ${
              m.role === "user"
                ? "ml-auto rounded-br-sm bg-red-600 text-white"
                : "rounded-tl-sm bg-slate-100 text-slate-800"
            }`}
          >
            {m.content || (cargando && i === mensajes.length - 1 ? "🦙 pensando…" : "")}
          </div>
        ))}

        {error && (
          <div className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">
            ⚠️ {error}. Verifica que ANTHROPIC_API_KEY esté configurada en
            Vercel.
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          enviar();
        }}
        className="flex gap-2 border-t border-slate-200 p-3"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribe tu pregunta sobre la ENIA…"
          className="flex-1 rounded-full border border-slate-300 px-4 py-2 text-sm focus:border-red-400 focus:ring-2 focus:ring-red-200 focus:outline-none"
        />
        <button
          type="submit"
          disabled={cargando || !input.trim()}
          className="rounded-full bg-red-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-red-700 disabled:opacity-40"
        >
          {cargando ? "…" : "Enviar"}
        </button>
      </form>
    </div>
  );
}
