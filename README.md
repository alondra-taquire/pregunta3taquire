# Buscador de universidades del Perú

Proyecto integrador construido con React y Vite. Consulta universidades de Perú
mediante un proxy de Vite, filtra los datos en el navegador y usa un JSON local
cuando la API no está disponible.

## Ejecutar

```bash
npm install
npm run dev
```

Abre la URL que muestra Vite. El servidor escucha en `0.0.0.0`, por lo que
Codespaces puede abrir el puerto de desarrollo.

## Validar

```bash
npm run build
```

## Cómo funciona

- `useEffect` carga los datos una sola vez al iniciar.
- El navegador consulta `/api/search?country=Peru`.
- Vite reenvía `/api` a `http://universities.hipolabs.com`.
- `useMemo` filtra localmente por nombre, dominio o provincia.
- Si falla la API, se carga `src/data/universities.json`.
- La lista usa `.map()` y el dominio como `key`.