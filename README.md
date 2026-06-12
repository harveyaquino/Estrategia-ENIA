# 🦙 Mapa de Obligaciones ENIA 2026–2030

App web lúdica donde una entidad pública peruana elige su tipo (ministerio, gobierno regional, municipalidad, etc.) y descubre **sus obligaciones específicas según la ENIA** (Estrategia Nacional de Inteligencia Artificial, anexo de la RM N° 152-2026-PCM), con **plazos, responsables y base legal**, presentadas como misiones de un juego con XP, niveles y badges. Incluye a **Quipu** 🦙, un chat con IA (Claude de Anthropic) que responde dudas sobre la estrategia.

## ✨ Características

- **8 tipos de entidad** según el alcance de la ENIA (sección 1.5) — incluido el sector privado en modo referencial.
- **Mapa de misiones por etapas**: Arranque (2026) → Consolidación (2027–2028) → Madurez (2029–2030) → Permanentes.
- Cada obligación incluye: descripción, **responsable interno** (Titular, CGTD, Oficial de IA…), **base legal** (Ley N° 31814, DS N° 115-2025-PCM, etc.), **plazo/meta de la hoja de ruta** y un tip lúdico.
- **Gamificación**: XP por obligación, barra de progreso, niveles (🌱 Semilla Digital → 🏆 Campeón ENIA), confetti y progreso guardado en `localStorage` por tipo de entidad.
- **Chat "Quipu"** con la API de Claude vía función serverless: respuestas en streaming, con conocimiento de la ENIA embebido y contexto del tipo de entidad seleccionado. Botón "🦙 Preguntar a Quipu" en cada obligación.
- Filtros por eje estratégico (talento, innovación, gobernanza, posicionamiento).

## 🧱 Stack

| Capa | Tecnología |
|---|---|
| Frontend | React 18 + Vite |
| Estilos | Tailwind CSS v4 |
| IA | Claude API (Anthropic) — modelo `claude-opus-4-8`, streaming + prompt caching |
| Backend | Función serverless de Vercel (`api/chat.js`) con `@anthropic-ai/sdk` |
| Hosting | Vercel |

## 🚀 Desarrollo local

```bash
npm install

# Opción A (recomendada): frontend + función serverless juntos
npm i -g vercel
vercel dev          # te pedirá vincular el proyecto la primera vez

# Opción B: solo frontend (el chat dará error porque /api no existe)
npm run dev
```

Crea un archivo `.env` (o configura la variable en `vercel dev`) a partir de `.env.example`:

```
ANTHROPIC_API_KEY=sk-ant-...
```

## ☁️ Despliegue en GitHub + Vercel

1. **Sube a GitHub:**

   ```bash
   git init
   git add .
   git commit -m "Mapa de obligaciones ENIA"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/mapa-obligaciones-enia.git
   git push -u origin main
   ```

2. **Importa en Vercel:** [vercel.com/new](https://vercel.com/new) → selecciona el repo. Vercel detecta Vite automáticamente (build `npm run build`, output `dist/`). La carpeta `api/` se despliega como funciones serverless sin configuración extra.

3. **Configura el token:** en el proyecto de Vercel → **Settings → Environment Variables** → añade:
   - Name: `ANTHROPIC_API_KEY`
   - Value: tu clave de [console.anthropic.com](https://console.anthropic.com)
   - Environments: Production (y Preview si quieres probar en PRs)

   Redeploy y listo. **La clave nunca llega al navegador**: vive solo en la función serverless.

## 📁 Estructura

```
├── api/
│   └── chat.js              # Función serverless → Claude API (streaming)
├── src/
│   ├── data/
│   │   ├── entidades.js     # Tipos de entidad, ejes y fases
│   │   └── obligaciones.js  # Obligaciones con plazos, responsables y base legal
│   ├── components/
│   │   ├── EntitySelector.jsx
│   │   ├── ProgressHeader.jsx   # XP, nivel, barra de progreso
│   │   ├── ObligationMap.jsx    # Camino por etapas 2026→2030
│   │   ├── ObligationCard.jsx
│   │   └── ChatWidget.jsx       # Quipu 🦙
│   ├── hooks/useProgress.js     # Persistencia en localStorage + niveles
│   ├── App.jsx · main.jsx · index.css
├── docs/                    # PDF oficial de la ENIA y texto extraído
├── vercel.json
└── package.json
```

## 📜 Fuentes

- ENIA 2026–2030 — Anexo de la RM N° 152-2026-PCM ([gob.pe](https://www.gob.pe/institucion/pcm/normas-legales))
- Ley N° 31814 — Ley que promueve el uso de la IA
- DS N° 115-2025-PCM — Reglamento de la Ley de IA
- DS N° 029-2021-PCM — Reglamento de la Ley de Gobierno Digital
- DS N° 126-2025-PCM — Reglamento del Marco de Confianza Digital

> ⚠️ Herramienta informativa/educativa. No reemplaza la lectura de las normas oficiales ni constituye asesoría legal.
