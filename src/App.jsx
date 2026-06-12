import { useMemo, useState } from "react";
import EntitySelector from "./components/EntitySelector.jsx";
import ProgressHeader from "./components/ProgressHeader.jsx";
import ObligationMap from "./components/ObligationMap.jsx";
import ChatWidget from "./components/ChatWidget.jsx";
import { obligacionesPara } from "./data/obligaciones.js";
import { useProgress } from "./hooks/useProgress.js";

export default function App() {
  const [entidad, setEntidad] = useState(null);
  const [chatAbierto, setChatAbierto] = useState(false);
  const [preguntaInicial, setPreguntaInicial] = useState(null);

  const obligaciones = useMemo(
    () => (entidad ? obligacionesPara(entidad.id) : []),
    [entidad],
  );
  const { completadas, toggle, reset } = useProgress(entidad?.id ?? "_");

  const hechas = obligaciones.filter((o) => completadas[o.id]).length;
  const xp = obligaciones
    .filter((o) => completadas[o.id])
    .reduce((s, o) => s + o.xp, 0);
  const xpTotal = obligaciones.reduce((s, o) => s + o.xp, 0);

  const preguntarPorObligacion = (o) => {
    setPreguntaInicial(
      `Explícame de forma sencilla la obligación "${o.titulo}" (${o.baseLegal}): qué implica para mi entidad, quién es responsable y cómo empezar a cumplirla.`,
    );
    setChatAbierto(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-slate-50">
      {!entidad ? (
        <EntitySelector onSelect={setEntidad} />
      ) : (
        <>
          <ProgressHeader
            entidad={entidad}
            hechas={hechas}
            total={obligaciones.length}
            xp={xp}
            xpTotal={xpTotal}
            onBack={() => setEntidad(null)}
            onReset={reset}
          />
          <ObligationMap
            obligaciones={obligaciones}
            completadas={completadas}
            onToggle={toggle}
            onAsk={preguntarPorObligacion}
          />
          <footer className="pb-28 text-center text-xs text-slate-400">
            Hecho con 🦙 para el ecosistema digital peruano · ENIA 2026–2030 ·
            Fuente oficial:{" "}
            <a
              className="underline hover:text-slate-600"
              href="https://www.gob.pe/institucion/pcm/normas-legales"
              target="_blank"
              rel="noreferrer"
            >
              gob.pe / PCM
            </a>
          </footer>
        </>
      )}

      <ChatWidget
        entidad={entidad}
        abierto={chatAbierto}
        setAbierto={setChatAbierto}
        preguntaInicial={preguntaInicial}
        onPreguntaConsumida={() => setPreguntaInicial(null)}
      />
    </div>
  );
}
