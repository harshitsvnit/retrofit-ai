# RetroFit AI — Structural Health Intelligence

A React + Vite structural inspection prototype with a procedural Three.js viewport, sample defect workflows, mock diagnosis fallback, optional Gemini Vision API integration, webcam capture, video frame extraction and PDF export.

## Run locally

```bash
npm install
npm run dev
```

Run the API server in a second terminal:

```bash
cp .env.example .env
# Add GEMINI_API_KEY to .env to enable live Gemini Vision analysis
npm run server
```

The Vite dev server proxies `/api` to `http://localhost:8787`. Keep the Gemini key on the server; never expose it in a `VITE_` variable.

## Deploy to Render

This repository includes `render.yaml` for a single Node web service. In Render, choose **New → Blueprint**, select this repository, and apply the blueprint. Set `GEMINI_API_KEY` in the service environment for live Gemini analysis; without it, the UI uses the demonstration/mock diagnosis path.

## Features

- Five procedural defect models: corrosion, flexural damage, shear damage, masonry distress and soft-storey irregularity.
- Orbit, zoom, pan, X-ray view, defect/retrofit mode, playback and timeline controls.
- Image upload, video upload, webcam capture and frame extraction.
- Sample gallery, risk meter, structured diagnosis and PDF report export.
- Responsive dark technical/CAD-style interface.

## Engineering and safety notes

This is a demonstration and preliminary screening interface, not a validated computer-vision classifier, structural analysis package or code-compliance checker. The sample presets are curated examples; selecting a sample does not mean an uploaded image was scientifically classified. The 3D objects are schematic procedural illustrations, not fabrication or construction drawings. Risk scores, cost bands and retrofit sequences are illustrative. A qualified structural engineer must verify conditions on site, review drawings and loads, specify temporary works, and design/approve interventions. Confirm current editions, amendments and applicability of every Indian Standard before relying on a code reference.
