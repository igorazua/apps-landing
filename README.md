# igorazua — Portfolio de apps / App Portfolio

Web estática bilingüe (ES / EN) donde muestro las apps y tests que he creado: **Brutox**, **Oracool**, **Block Out**, **Biblioteca**, **Modo Avión** y **Tests entre amigos** (`/tests/`).

*Bilingual static website (ES / EN) showcasing the apps and tests I've built: **Brutox**, **Oracool**, **Block Out**, **Biblioteca**, **Modo Avión**, and **Tests entre amigos** (`/tests/`).*

- Portfolio: https://igorazua.vercel.app
- Tests: https://igorazua.vercel.app/tests/

## Estructura / Structure

HTML, CSS y JS sin frameworks ni paso de build.  
*Plain HTML, CSS, and JS — no framework or build step.*

- `index.html` — portada del portfolio / main portfolio page
- `tests/index.html` — página conjunta de los 3 tests (Atlas, Querencia y Cómo me ven) / shared landing for the 3 tests
- `styles.css`, `i18n.js`, `main.js` — estilos, traducciones ES/EN e interacciones / styles, ES/EN translations, and interactions
- `assets/` — iconos, capturas e ilustraciones / icons, screenshots, and illustrations

## Abrir en local / Run locally

```bash
python -m http.server 8000
```

o / or:

```bash
npx serve .
```
