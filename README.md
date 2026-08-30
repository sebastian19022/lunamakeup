# LUNA — Make-up Artist

Landing page de LUNA Make-up Artist (Santo Domingo, República Dominicana). Vite + React + TypeScript + Tailwind CSS v4 + Motion.

## Desarrollo local

```bash
npm install
npm run dev
```

## Build de producción

```bash
npm run build
```

Los archivos listos para subir a cualquier hosting quedan en `dist/`.

## Despliegue en GitHub Pages

Este repo ya incluye un workflow (`.github/workflows/deploy.yml`) que compila y publica el sitio automáticamente en cada push a `main`.

1. Sube este proyecto a un repositorio de GitHub.
2. En el repo: **Settings → Pages → Source → GitHub Actions**.
3. Haz push a `main` (o corre el workflow manualmente desde la pestaña *Actions*).
4. El sitio queda publicado en `https://<tu-usuario>.github.io/<nombre-del-repo>/`.
