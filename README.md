# Demonology Journal · Guía fan 4.04x

Sitio web estático (fan-made, sin ánimo de lucro) sobre **Roblox Demonology**, con el estilo del *journal* del juego: papel envejecido, páginas dibujadas a mano, tipografía manuscrita y marcador rojo.

Incluye **todo lo del juego original** y una guía completa para runs de **Custom 4.04x** (0 evidencia):

- 👻 **Ghosts** — los 27 fantasmas con su página auténtica del journal, evidencias (filtro interactivo como el del juego: ✓ encontrada / ✗ descartada), *tells* para identificarlos en 4.04x y opción de **tachar fantasmas** descartados (✕ en la lista o «Tachar fantasma» en la ficha; se guarda en `localStorage`).
- 🧾 **Evidence** — los 8 tipos de evidencia y cómo detectarlos.
- 🔦 **Equipment** — los 22 objetos (starter y comprables) con precio, nivel, usos y notas.
- 🃏 **Perks** — las 7 cartas tarot con coste, nivel y efecto, más el loadout recomendado.
- 🕯 **Cursed Objects** — los 6 objetos malditos, su coste de energía y qué hace cada uno.
- 🏠 **Job Sites** — los 14 mapas (Small / Medium / Large) con nivel, salas, plantas y descripción.
- 🎚 **Difficulty** — Easy, Medium, Hard, Nightmare y la tabla de Custom (de dónde sale el 4.04x).
- 📖 **Guide** — cómo se juega, energía y cazas, supervivencia, tips de la comunidad y guía exprés.
- ✅ **4.04x** — checklist interactiva de 61 puntos; el progreso se guarda en `localStorage`.

## Ver online

**https://jacobocardona6789-debug.github.io/demonology-journal/** *(sustituir por la URL real de GitHub Pages)*

## Tecnología

- HTML + CSS + JavaScript vanilla, sin build ni dependencias.
- Datos generados a partir de la [Demonology Wiki](https://demonology.fandom.com/wiki/Demonology_Wiki) (Fandom, CC-BY-SA).
- Imágenes del juego descargadas de la wiki y servidas en local como WebP.
- Fuentes de Google Fonts: *Permanent Marker*, *Indie Flower* y *Special Elite*.
- Routing por hash (`#/ghosts`, `#/ghosts/aswang`, `#/equipment/cross`, `#/checklist`, …), sin recargas.

## Estructura

```
index.html
css/style.css
js/app.js      vistas, router, filtro de evidencias, checklist y lightbox
js/data.js     datos (window.DEMONOLOGY = {...})
img/
  ghosts/ equipment/ evidence/ perks/ cursed/ sites/
```

## Ejecutar en local

Abre `index.html` en el navegador o sirve la carpeta con cualquier servidor estático:

```powershell
node -e "const http=require('http'),fs=require('fs'),path=require('path');http.createServer((q,s)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';let f=path.join(process.cwd(),p);if(!fs.existsSync(f)){s.writeHead(404);return s.end()}s.writeHead(200,{'Content-Type':{'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp'}[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(s)}).listen(4173)"
```

Y abre `http://127.0.0.1:4173`.

## Aviso legal y créditos

- Proyecto **fan** no oficial, sin ánimo de lucro y no afiliado a los desarrolladores del juego.
- Textos e imágenes basados en la **Demonology Wiki** (Fandom), disponible bajo **CC-BY-SA**; las páginas del journal, iconos y capturas son recursos del juego **Demonology** y pertenecen a sus autores (**Blaqk Magic Blue**).
- Los textos de la wiki se muestran en inglés dentro de secciones plegables («Notas de la wiki (EN)»); el resto del sitio está en español.
- Datos de la comunidad y de la [guía fan de referencia](https://bestguide.bomboclatyourwish.workers.dev/).
