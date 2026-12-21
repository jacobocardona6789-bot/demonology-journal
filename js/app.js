(function () {
  "use strict";
  const D = window.DEMONOLOGY;
  const bookEl = document.getElementById("book");
  if (!D) {
    bookEl.innerHTML = '<section class="page paper"><p>No se pudo cargar <code>js/data.js</code>.</p></section>';
    return;
  }

  const EV = {}, GHOST = {}, EQUIP = {};
  D.evidence.forEach(e => EV[e.id] = e);
  D.ghosts.forEach(g => GHOST[g.id] = g);
  D.equipment.forEach(e => EQUIP[e.id] = e);

  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const TABS = [
    { id: "ghosts", label: "Ghosts" },
    { id: "checklist", label: "4.04x" },
    { id: "evidence", label: "Evidence" },
    { id: "equipment", label: "Equipment" },
    { id: "perks", label: "Perks" },
    { id: "cursed", label: "Cursed" },
    { id: "sites", label: "Sites" },
    { id: "difficulty", label: "Difficulty" },
    { id: "guide", label: "Guide" },
  ];

  /* ---------------- persistencia ---------------- */
  const LS_EV = "demo404x.evidence", LS_CL = "demo404x.checklist", LS_X = "demo404x.crossed";
  function loadJSON(k, fb) { try { const v = JSON.parse(localStorage.getItem(k)); return v && typeof v === "object" ? v : fb; } catch (e) { return fb; } }
  function saveJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* almacenamiento no disponible */ } }

  const state = {
    tab: "ghosts",
    ghost: null,
    query: "",
    evState: loadJSON(LS_EV, {}),
    crossed: loadJSON(LS_X, {}),
    equip: null,
    clState: loadJSON(LS_CL, {}),
  };
  let lastTab = null;

  /* ---------------- checklist 4.04x ---------------- */
  const CHECKLIST = [
    { title: "0 · Antes de entrar", items: [
      "Job site: <b>Juniper Road</b> (mapa pequeño, el meta se juega aquí)",
      "Dificultad: <b>Custom → 0 evidencia</b>, fantasma rápido/agresivo, energía y jugador castigados → <b>4.04x</b>",
      "Perks: <b>Strength</b> ($20) · <b>The Chariot</b> ($20) · <b>The Empress</b> ($25) · <b>The Hanged Man</b> ($15) · <b>Sun</b> ($25) · <b>Temperance</b> ($10) <i>(+ The Emperor $40 opcional)</i>",
      "Equipo: <b>2× Cross</b> · Holy Oil · Salt Canister · Salt Shotgun · LIDAR Scanner · Photo Camera · Energy Drink · Defibrillator (opcional)",
      "Ajustes: <b>Hearing Accessibility / subtítulos</b> ON · fuente legible del Umbra Board",
      "Journal: tecla <b>J</b> para ir tachando en directo",
    ]},
    { title: "1 · Primeros 30 segundos", items: [
      "Coger cruces + aceite + sal + LIDAR + cámara",
      "<b>Aceite bendito</b> en el paso obligado (meta actual: foyer de Juniper, horizontal a la pared de la oficina, junto a la estantería)",
      "<b>Sal</b> en las puertas de las habitaciones candidatas",
      "<b>LIDAR</b> para localizar al fantasma y no comerte un spawn encima",
      "Escuchar / observar: pasos, susurros, objetos que se mueven, puertas",
      "Beber <b>Energy Drink</b> si hace falta subir la energía media",
    ]},
    { title: "2 · Tells fuera de caza 🟩", items: [
      "Orbe visible sin evidencia → <b>Doppelganger</b>",
      "Tu cruz flota → <b>Demon</b>",
      "Un evento (p. ej. parpadeo de luces) deja EMF 5 → <b>Ravager</b>",
      "La temperatura salta &gt; 0.1 °C de golpe → <b>NO</b> es Shadow",
      "Sal perturbada en varias salas seguidas antes de una caza → <b>NO</b> Specter · <b>NO</b> Wraith",
      "El fantasma aparece en el LIDAR → <b>NO</b> es Vex",
      "Apaga un interruptor (no parpadeo) → <b>Leviathan</b>",
      "Llama de vela / aceite azul → <b>Spirit</b> (o Doppelganger) 🟨",
      "Vela encendida que nadie encendió → <b>Wisp</b> (o Doppelganger) 🟨",
      "Una caza empieza junto a una vela encendida → <b>NO</b> es Wretch",
      "Tira cadáveres o te tira objetos de las manos → <b>Dybbuk</b>",
      "Objetos teleportados con humo → <b>Entity</b>",
      "Rompe 1–3 cristales / espejos de golpe → <b>Banshee</b> 🟨",
      "Se te aparece mucho / muchos eventos → <b>Oni</b> 🟨",
      "Poca actividad en salas iluminadas → <b>Shadow</b> 🟨",
    ]},
    { title: "3 · Tells durante la caza 🟩", items: [
      "<b>Sin pasos audibles</b> → Umbra",
      "<b>No parpadea tu cámara ni el Spirit Box</b> al acercarse → Ghoul",
      "<b>Cruza el aceite encendido:</b> se quema → <b>Wisp</b> · no se quema → <b>Doppelganger</b>",
      "<b>Atraviesa una pared:</b> no sale en LIDAR → <b>Vex</b> · sí sale → <b>Doppelganger</b> 🟨",
      "<b>Atraviesa la sal sin perturbarla</b> → Wraith",
      "<b>La caza termina cuando alguien muere</b> → Revenant (en 4x la muerte alarga la caza, así que nunca coincide por casualidad)",
      "<b>Modelo femenino</b> → Siren o Keres · <b>masculino</b> → NO Siren, NO Keres",
      "<b>Aullido al empezar la caza</b> (subtítulo distinto) → Banshee o Doppelganger 🟨",
      "<b>Parpadeo lento y constante</b> → Phantom 🟨",
      "<b>Pasos agudos / muy rápido</b> → Oni 🟨 · <b>pasos como sprint normal</b> → Wretch 🟨",
      "<b>Te ignora teniendo tú más energía que el resto</b> → Keres 🟩",
      "<b>Quieto y sin ruido y no te encuentra</b> → Vesper 🟨 (es ciego, va por sonido)",
      "<b>Vortex de objetos girando a su alrededor</b> → Ravager (1/3 de probabilidad)",
    ]},
    { title: "4 · Si no salta nada: el Big 5", items: [
      "<b>Nightmare</b> — caza muy agresiva; sonidos de “doble lanzamiento”; alucinaciones (cristales rotos que no encuentras)",
      "<b>Entity</b> — teleporta objetos (humo) y a sí mismo; sal imposible de cruzar sin pisar otra",
      "<b>Leviathan</b> — apaga interruptores de luz; parpadea el equipo",
      "<b>Banshee</b> — rompe varios cristales de golpe; único que puede aullar (aparte de Doppel)",
      "<b>Dybbuk</b> — lanza cadáveres; te desarma",
      "Teoría de la comunidad: las cazas se calculan por “oportunidades” cada ~4–7 s (o 14–17 s si falla). Si el fantasma falla muchas oportunidades, es menos probable que sea de los agresivos (Nightmare / Revenant). Nightmare suele fallar solo 1.",
    ]},
    { title: "5 · Supervivencia", items: [
      "<b>Looping:</b> gira alrededor de un objeto con espacio (sofá del salón de Juniper) e invierte el movimiento del fantasma",
      "<b>Rompe línea de visión:</b> Dullahan acelera si te ve; Siren te ralentiza si te ve",
      "<b>Cruces:</b> una para bloquear caza / foto, <b>guarda una para revivir</b> sin que te maten",
      "<b>Salt Shotgun:</b> atrae al fantasma y dispara al <b>torso</b>; corta una caza de emergencia y sirve para testear Siren / Keres",
      "<b>0 cruces</b> → a esconderse en un closet",
      "<b>Velas encendidas:</b> evitan la pérdida de energía del equipo y el Wretch no caza si está en la misma sala",
      "<b>Keres:</b> si llevas más energía que tu compañero, te ignora",
      "<b>Vesper:</b> quédate completamente quieto y en silencio",
    ]},
    { title: "6 · Errores comunes", items: [
      "Buscar evidencia (en 4.04x es 0): termómetro, EMF, cámara… no sirven",
      "Confiar en un solo tell 🟥 (velocidad, rotura de cristales, “caza desde otra sala”)",
      "Olvidar descartar <b>Doppelganger</b> antes de cantar Wisp, Vex, Spirit, Banshee o Wraith",
      "Morir: en 4x cada muerte <b>alarga la caza</b> y te deja sin fotos ni objetos",
      "No beber Energy Drink: la energía baja dispara cazas",
      "Quedarse sin cruces y sin salida preparada",
      "Adivinar tarde: en 4x el cash por minuto importa más que el 100 % de certeza",
    ]},
  ];

  /* ---------------- guía ---------------- */
  const GUIDE_HTML = `
  <div class="guide-grid">
    <div>
      <section class="guide-sec">
        <h3>🎯 Cómo se juega</h3>
        <ul>
          <li>El líder del grupo elige <b>Job Site</b> y <b>dificultad</b> en el lobby.</li>
          <li>En la base hay una <b>pizarra de objetivos</b>: 1 principal (identificar al fantasma, $50) + 3 opcionales ($25 cada uno; los 4 dan $150 antes de multiplicadores).</li>
          <li>Entra, coge equipo y encuentra la <b>ghost room</b>: la sala donde el fantasma está más activo (suele ser la más fría, ~5 °C menos).</li>
          <li>Cada fantasma tiene <b>3 evidencias</b> únicas. Reúne 3 confirmadas y márcalo en el <b>Journal</b> (<span class="kbd">J</span>).</li>
          <li>Sal por la camioneta para cerrar el trabajo. Si aciertas, cobras; si no, el trabajo cuenta como fallido.</li>
        </ul>
      </section>
      <section class="guide-sec">
        <h3>⚡ Energía y cazas</h3>
        <ul>
          <li>La <b>energía media</b> del equipo decide cuándo puede cazar el fantasma: Easy ≤ 25 %, Medium ≤ 50 %, Hard ≤ 75 %, Nightmare desde el inicio con 90 %.</li>
          <li>Los <b>ghost events</b> drenan energía; cuanto menos energía, más agresivo se vuelve.</li>
          <li><b>Energy Drink</b>: +50 % de energía (+30 % en Nightmare).</li>
          <li>Las <b>velas encendidas</b> evitan la pérdida de energía del equipo (y el Wretch no caza si está en la misma sala).</li>
          <li>Durante una caza la puerta principal se bloquea. La caza acaba cuando termina el tiempo… o cuando te matan.</li>
        </ul>
      </section>
      <section class="guide-sec">
        <h3>🏃 Sobrevivir a una caza</h3>
        <ul>
          <li><b>Esconderse</b> en un <b>closet</b> es lo más seguro. No corras delante del fantasma sin plan.</li>
          <li><b>Looping / juking</b>: atrae al fantasma alrededor de un objeto con espacio (sofá, mesa) y gira en sentido contrario a su movimiento. Sprint solo cuando lo necesites.</li>
          <li>Rompe la <b>línea de visión</b>: Dullahan acelera si te ve; Siren te ralentiza si te ve.</li>
          <li><b>Cross</b>: evita una caza si el fantasma está en rango, pero solo <u>antes</u> de que empiece (no la corta).</li>
          <li><b>Rock Salt Shotgun</b>: 2 disparos que terminan una caza al instante; apunta al torso.</li>
          <li>Ojo con <b>Oni</b> y <b>Wretch</b> (corren como tú), <b>Keres</b> (va a por el de menos energía) y <b>Vesper</b> (ciego: quédate quieto).</li>
        </ul>
      </section>
    </div>
    <div>
      <section class="guide-sec">
        <h3>💡 Tips de la comunidad</h3>
        <ul>
          <li>Activa <b>Hearing Accessibility</b> / subtítulos: distinguen el aullido de Banshee, los pasos (Umbra) y las alucinaciones (Nightmare).</li>
          <li>Cambia la fuente del <b>Umbra Board</b> si te cuesta leer las letras germánicas.</li>
          <li><b>Photo Camera</b>: haz fotos de actividad paranormal para ganar cash extra ($1–$24 por foto).</li>
          <li><b>Salt Canister</b>: la sal se perturba al pisarla (salvo Wraith) y deja huellas para la Blacklight.</li>
          <li><b>Prompts ocultos del Spirit Box</b> (escríbelos en el chat): <i>“Can you write in the book?”</i>, <i>“Give me a sign.”</i> (debes estar en la ghost room) y <i>“Show yourself.”</i>.</li>
          <li>En <b>Custom</b>, sube solo lo que te interese: cada categoría suma hasta su extra (ver <a href="#/difficulty">Difficulty</a>).</li>
        </ul>
      </section>
      <section class="guide-sec">
        <h3>🗣 Términos</h3>
        <ul>
          <li><b>Ntt</b> → Entity · <b>Poltergeist</b> → Ravager · <b>Sb</b> → Spirit Box · <b>Nm</b> → Nightmare · <b>Jr</b> → Juniper Road</li>
          <li><b>4.04 / 4x</b> → la dificultad Custom máxima (antes 4.07 y 3.99)</li>
          <li><b>Grace period</b> → segundos entre el grito de caza y la manifestación del fantasma</li>
          <li><b>Big 5</b> → los 5 fantasmas difíciles de distinguir cuando no salta ningún tell: Nightmare, Entity, Leviathan, Banshee y Dybbuk</li>
        </ul>
      </section>
      <section class="guide-sec">
        <h3>🔥 Guía exprés 4.04x</h3>
        <p>En 4.04x se juega a <b>0 evidencia</b>: nada de termómetro, EMF ni cámara. El fantasma se identifica por sus <b>traits</b> y por cómo se comporta en caza.</p>
        <ul>
          <li><b>Gear:</b> 2 Crosses, Holy Oil, Salt Canister, Salt Shotgun, LIDAR, Photo Camera, Energy Drink, Defibrillator (opcional).</li>
          <li><b>Perks:</b> Strength, The Chariot, The Empress, The Hanged Man, Sun, Temperance.</li>
          <li><b>Antes de la caza:</b> orbe = Doppelganger · cruz flota = Demon · evento con EMF 5 = Ravager · LIDAR lo ve = no Vex · apaga interruptor = Leviathan · salto de temperatura &gt; 0.1 °C = no Shadow.</li>
          <li><b>En caza:</b> sin pasos = Umbra · no parpadea equipo = Ghoul · aceite (arde = Wisp / no arde = Doppelganger) · sal intacta = Wraith · la caza acaba con una kill = Revenant · modelo masculino = no Siren / Keres.</li>
          <li>Si nada salta: piensa en el <b>Big 5</b>. Y recuerda: en 4x cada muerte <b>alarga la caza</b>.</li>
        </ul>
        <p><a class="btn btn-red" href="#/checklist" style="text-decoration:none; display:inline-block">Abrir la checklist 4.04x →</a></p>
      </section>
    </div>
  </div>`;

  /* ---------------- vistas ---------------- */
  function evBtn(e) {
    const st = state.evState[e.id] || 0;
    return `<button type="button" class="ev-btn ${st === 1 ? "on" : st === 2 ? "off" : ""}" data-ev="${e.id}" title="${esc(e.name)}: clic para marcar encontrada / descartada" aria-pressed="${st > 0}">
      <img src="${e.img}" alt=""><span>${esc(e.short)}</span></button>`;
  }

  function ghostMatches(g) {
    for (const e of D.evidence) {
      const st = state.evState[e.id] || 0;
      if (!st) continue;
      const has = g.evidence.includes(e.id);
      if (st === 1 && !has) return false;
      if (st === 2 && has) return false;
    }
    return true;
  }

  function isCrossed(id) { return !!state.crossed[id]; }
  function crossedCount() { return D.ghosts.filter(g => isCrossed(g.id)).length; }

  function ghostView() {
    const g = state.ghost && GHOST[state.ghost] ? GHOST[state.ghost] : null;
    return `
    <section class="page left paper">
      <h2 class="page-title">Ghost Types</h2>
      <p class="page-sub">27 fantasmas · 3 evidencias cada uno</p>
      <div class="tracker">
        <p class="hint">Marca la evidencia <b>encontrada</b> (✓) o <b>descartada</b> (✗) y pulsa <b>✕</b> para <b>tachar</b> un fantasma descartado. Clic para alternar.</p>
        <div class="ev-tracker">${D.evidence.map(evBtn).join("")}</div>
      </div>
      <div class="list-tools">
        <span class="counter" id="ghost-count" aria-live="polite"></span>
        <span class="list-actions">
          <button type="button" class="mini-btn" data-action="uncross-all" id="uncross-btn" hidden>Destachar</button>
          <button type="button" class="mini-btn" data-action="clear-ev">Limpiar</button>
        </span>
      </div>
      <input id="ghost-search" class="search" type="search" placeholder="Buscar fantasma…" value="${esc(state.query)}" autocomplete="off" aria-label="Buscar fantasma">
      <ul class="ghost-list" id="ghost-list"></ul>
    </section>
    <section class="page right paper" id="ghost-detail">
      ${g ? ghostDetail(g) : ghostWelcome()}
    </section>`;
  }

  function ghostWelcome() {
    return `<div class="welcome">
      <h2 class="page-title">Elige un fantasma</h2>
      <p>Selecciona un fantasma de la lista de la izquierda para ver su <b>página del journal</b>, sus <b>evidencias</b>, sus <b>rasgos</b> y los <b>tells</b> para identificarlo en 4.04x.</p>
      <p><b>Truco:</b> usa los botones de evidencia de la izquierda como en el journal del juego:</p>
      <ul>
        <li><b>1 clic</b> → evidencia <span style="color:#1d4526"><b>encontrada ✓</b></span>: solo quedan fantasmas que la tengan.</li>
        <li><b>2 clics</b> → evidencia <span style="color:#7c1214"><b>descartada ✗</b></span>: se eliminan los fantasmas que la tengan.</li>
        <li><b>3 clics</b> → vuelve a neutro.</li>
      </ul>
      <p><b>Tachados:</b> pulsa el botón <b>✕</b> de un fantasma en la lista (o <b>«Tachar fantasma»</b> en su ficha) para tacharlo como descartado. Se queda al final de la lista, tachado, y deja de contar como candidato; pulsa <b>Destachar</b> para recuperarlo. Se guarda en este navegador.</p>
      <p>En <b>4.04x</b> no hay evidencia: déjalo todo en neutro y usa la lista de tells de cada fantasma (o la pestaña <a href="#/checklist">4.04x</a>).</p>
      <p><button type="button" class="btn btn-red" data-action="random-ghost">🎲 Sorpréndeme</button></p>
    </div>`;
  }

  function ghostDetail(g) {
    const idx = D.ghosts.findIndex(x => x.id === g.id);
    const prev = D.ghosts[(idx - 1 + D.ghosts.length) % D.ghosts.length];
    const next = D.ghosts[(idx + 1) % D.ghosts.length];
    const crossed = isCrossed(g.id);
    return `
    <div class="ghost-head">
      <button type="button" class="icon-btn" data-ghost="${prev.id}" aria-label="Fantasma anterior">←</button>
      <div class="ghost-title-wrap">
        <h2 class="ghost-title ${crossed ? "crossed" : ""}">${esc(g.name)}</h2>
        <button type="button" class="cross-toggle ${crossed ? "active" : ""}" data-cross="${g.id}" aria-pressed="${crossed}" title="${crossed ? "Destachar este fantasma" : "Tachar este fantasma como descartado"}">${crossed ? "↺ Destachar" : "✕ Tachar fantasma"}</button>
      </div>
      <button type="button" class="icon-btn" data-ghost="${next.id}" aria-label="Fantasma siguiente">→</button>
    </div>
    <div class="ghost-grid">
      <figure class="journal-wrap" data-zoom="${g.img}" title="Clic para ampliar">
        <img src="${g.img}" alt="Página del journal de ${esc(g.name)}" loading="lazy">
      </figure>
      <div class="ghost-info">
        <div class="ev-chips">
          ${g.evidence.map(id => {
            const e = EV[id]; const st = state.evState[id] || 0;
            return `<button type="button" class="ev-chip ${st === 1 ? "on" : st === 2 ? "off" : ""}" data-ev="${id}" title="${esc(e.name)}: clic para marcar encontrada / descartada"><img src="${e.img}" alt=""><span>${esc(e.name)}</span></button>`;
          }).join("")}
        </div>
        <h3 class="sec-title">Rasgos</h3>
        <ul class="trait-list">
          ${g.traits.map(t => `<li class="trait trait-${t.kind}"><span class="trait-ico" aria-hidden="true">${t.kind === "str" ? "▲" : "▼"}</span><span>${t.es || t.html}</span></li>`).join("")}
        </ul>
      </div>
    </div>
    <h3 class="sec-title">Cómo identificarlo <span class="badge-red">4.04x</span></h3>
    <ul class="tells">
      ${g.tells.map(t => `<li class="tell"><span class="conf" aria-hidden="true">${t.c}</span><span>${esc(t.t)}</span></li>`).join("")}
    </ul>
    <details class="wiki">
      <summary>Texto del journal + notas de la wiki (EN)</summary>
      <p class="journal-text">${g.journal}</p>
      <div class="wiki-body">${g.body}</div>
    </details>`;
  }

  function ghostRowHtml(g) {
    const x = isCrossed(g.id);
    const label = `${x ? "Destachar" : "Tachar"} ${g.name}`;
    return `<li class="ghost-li ${x ? "crossed" : ""}">
      <button type="button" class="ghost-row ${g.id === state.ghost ? "selected" : ""}" data-ghost="${g.id}">
        <span class="gname">${esc(g.name)}</span>
        <span class="ev-mini">${g.evidence.map(id => {
          const e = EV[id]; const st = state.evState[id] || 0;
          return `<img class="${st === 2 ? "ruled" : ""}" src="${e.img}" alt="${esc(e.short)}" title="${esc(e.name)}">`;
        }).join("")}</span>
      </button>
      <button type="button" class="cross-btn ${x ? "active" : ""}" data-cross="${g.id}" aria-pressed="${x}" aria-label="${esc(label)}" title="${esc(label)}">✕</button>
    </li>`;
  }

  function renderGhostList() {
    const listEl = $("#ghost-list");
    if (!listEl) return;
    const prevScroll = listEl.scrollTop;
    const q = state.query.trim().toLowerCase();
    const matching = D.ghosts.filter(g => ghostMatches(g) && (!q || g.name.toLowerCase().includes(q)));
    const active = matching.filter(g => !isCrossed(g.id));
    const crossed = matching.filter(g => isCrossed(g.id));
    if (!matching.length) {
      listEl.innerHTML = `<li class="empty-list">Ningún fantasma coincide con esas evidencias. Revisa las marcas ✗ o pulsa <b>Limpiar</b>.</li>`;
    } else {
      listEl.innerHTML = (!active.length
        ? `<li class="empty-list">Todos los fantasmas que coinciden están tachados. Destacha alguno para recuperarlo como candidato.</li>`
        : "") + active.map(ghostRowHtml).join("") + crossed.map(ghostRowHtml).join("");
    }
    const counter = $("#ghost-count");
    if (counter) {
      const cx = crossedCount();
      counter.textContent = `${active.length} / ${D.ghosts.length} candidatos` + (cx ? ` · ${cx} tachado${cx === 1 ? "" : "s"}` : "");
    }
    const uncrossBtn = $("#uncross-btn");
    if (uncrossBtn) {
      const cx = crossedCount();
      uncrossBtn.hidden = !cx;
      uncrossBtn.textContent = `Destachar (${cx})`;
    }
    listEl.scrollTop = prevScroll;
  }

  function equipmentView() {
    const e = state.equip && EQUIP[state.equip] ? EQUIP[state.equip] : D.equipment[0];
    const idx = D.equipment.indexOf(e);
    const prev = D.equipment[(idx - 1 + D.equipment.length) % D.equipment.length];
    const next = D.equipment[(idx + 1) % D.equipment.length];
    const starters = D.equipment.filter(x => x.starter);
    const buyable = D.equipment.filter(x => !x.starter);
    const row = x => `<li><button type="button" class="ghost-row ${x.id === e.id ? "selected" : ""}" data-equip="${x.id}">
        <span class="gname">${esc(x.name)}</span>
        <span class="eq-lvl">${x.starter ? "Starter" : "Nv. " + x.level}</span>
      </button></li>`;
    const stats = [
      ["Precio", e.price || "—"],
      ["Nivel", e.starter ? "Starter (gratis)" : "Nivel " + e.level],
      e.maxAmount ? ["Máx.", e.maxAmount] : null,
      e.uses ? ["Usos", e.uses] : null,
      e.evidence && e.evidence !== "N/A" ? ["Evidencia", e.evidence] : null,
    ].filter(Boolean);
    return `
    <section class="page left paper">
      <h2 class="page-title">Equipment</h2>
      <p class="page-sub">${D.equipment.length} objetos · starter y comprables</p>
      <h3 class="sec-title">Starter <span class="badge-red">gratis</span></h3>
      <ul class="ghost-list" style="max-height:none">${starters.map(row).join("")}</ul>
      <h3 class="sec-title">Comprables</h3>
      <ul class="ghost-list">${buyable.map(row).join("")}</ul>
    </section>
    <section class="page right paper">
      <div class="ghost-head">
        <button type="button" class="icon-btn" data-equip="${prev.id}" aria-label="Objeto anterior">←</button>
        <h2 class="ghost-title ghost-title-sm">${esc(e.name)}</h2>
        <button type="button" class="icon-btn" data-equip="${next.id}" aria-label="Objeto siguiente">→</button>
      </div>
      <div class="equip-grid">
        <figure class="equip-fig" data-zoom="${e.img}" title="Clic para ampliar"><img src="${e.img}" alt="${esc(e.name)}" loading="lazy"></figure>
        <div>
          <dl class="stat-grid">
            ${stats.map(([k, v]) => `<div class="stat"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}
          </dl>
          ${e.desc ? `<p class="equip-desc">${esc(e.desc)}</p>` : ""}
        </div>
      </div>
      ${e.quote ? `<blockquote class="quote"><p>${e.quote}</p><cite>— ${esc(e.name)}'s Journal Page</cite></blockquote>` : ""}
      ${e.body ? `<details class="wiki"><summary>Notas de la wiki (EN)</summary><div class="wiki-body">${e.body}</div></details>` : ""}
    </section>`;
  }

  function evidenceView() {
    return `<section class="page paper">
      <h2 class="page-title">Evidence</h2>
      <p class="page-sub">8 tipos de evidencia · cada fantasma tiene exactamente 3</p>
      <div class="cards">
        ${D.evidence.map(e => `<article class="card flat ev-card">
          <img src="${e.img}" alt="">
          <h4>${esc(e.name)}</h4>
          ${e.aliases.length > 1 ? `<span class="alias">${e.aliases.filter(a => a !== e.name).map(esc).join(" · ")}</span>` : ""}
          <p>${e.desc}</p>
        </article>`).join("")}
      </div>
      <p class="note"><b>Recuerda:</b> en <b>Custom 4.04x</b> se juega con 0 evidencia: aquí no sirve de nada y el fantasma se identifica solo por sus tells (pestaña <a href="#/checklist">4.04x</a>). En el resto de dificultades, marca las evidencias en la pestaña <a href="#/ghosts">Ghosts</a> para filtrar candidatos.</p>
    </section>`;
  }

  function perksView() {
    const total = D.perks.reduce((s, p) => s + p.cost, 0);
    return `<section class="page paper">
      <h2 class="page-title">Perks</h2>
      <p class="page-sub">Cartas tarot · duran una sola partida · ${D.perks.length} perks · $${total} en total</p>
      <div class="cards">
        ${D.perks.map(p => `<article class="card flat perk-card">
          <img src="${p.img}" alt="">
          <h4>${esc(p.name)}</h4>
          <span class="cost">$${p.cost} · Nv. ${p.level}</span>
          <p>${esc(p.effect)}</p>
        </article>`).join("")}
      </div>
      <div class="callout">
        <h3>Loadout recomendado para 4.04x</h3>
        <ul>
          <li><b>Strength</b> + <b>The Chariot</b> + <b>The Empress</b>: en 4x tu velocidad y stamina están reducidas; estos tres te salvan la vida.</li>
          <li><b>The Hanged Man</b>: las cruces arden el doble → 4 fotos de cruz (dinero extra).</li>
          <li><b>Sun</b>: el Holy Oil arde el doble → más oportunidades de detectar Wisp / Doppelganger.</li>
          <li><b>Temperance</b>: +2 descartes de foto si no te fías de tu puntería con la cámara.</li>
          <li><b>The Emperor</b> (opcional): slot extra de inventario.</li>
        </ul>
      </div>
    </section>`;
  }

  function cursedView() {
    return `<section class="page paper">
      <h2 class="page-title">Cursed Objects</h2>
      <p class="page-sub">Objetos de alto riesgo: ayudan a encontrar al fantasma, pero drenan energía y provocan Cursed Hunts (ninguna cruz las para)</p>
      <div class="cards" style="grid-template-columns:repeat(auto-fill,minmax(270px,1fr))">
        ${D.cursed.map(c => `<article class="card flat cursed-card">
          ${c.img ? `<img src="${c.img}" alt="">` : ""}
          <h4>${esc(c.name)}</h4>
          <span class="cost">Energía: ${esc(c.cost)}</span>
          <p class="cursed-desc">${c.desc}</p>
          ${c.body ? `<details class="wiki"><summary>Notas de la wiki (EN)</summary><div class="wiki-body">${c.body}</div></details>` : ""}
        </article>`).join("")}
      </div>
      <p class="note">Solo aparece <b>un</b> Cursed Object por partida (aleatorio), y en <b>Nightmare</b> no hay ninguno. En Custom, poner Cursed Objects baja el multiplicador (categoría Map).</p>
    </section>`;
  }

  function sitesView() {
    const groups = ["Small", "Medium", "Large"];
    return `<section class="page paper">
      <h2 class="page-title">Job Sites</h2>
      <p class="page-sub">${D.sites.length} ubicaciones · el mapa lo elige el líder del grupo en el lobby</p>
      ${groups.map(sz => {
        const list = D.sites.filter(s => s.size === sz);
        if (!list.length) return "";
        return `<div class="section-head"><h3>${sz}</h3><span>${list.length} ${list.length === 1 ? "mapa" : "mapas"}</span></div>
        <div class="cards" style="grid-template-columns:repeat(auto-fill,minmax(260px,1fr))">
          ${list.map(s => `<article class="card flat site-card">
            ${s.img ? `<div class="site-img"><img src="${s.img}" alt="${esc(s.name)}" loading="lazy"></div>` : ""}
            <div class="site-body">
              <h4>${esc(s.name)}</h4>
              <div class="meta">
                <span>${s.level === 0 ? "Desde el inicio" : "Nivel " + (s.level == null ? "?" : s.level)}</span>
                ${s.rooms ? `<span>${esc(s.rooms)} salas</span>` : ""}
                ${s.floors && s.floors !== "N/A" ? `<span>${esc(s.floors)} ${String(s.floors) === "1" ? "planta" : "plantas"}</span>` : ""}
              </div>
              ${s.quote ? `<p class="site-quote">“${s.quote}”</p>` : ""}
              <div class="lead">${s.es ? `<p>${s.es}</p>` : s.lead}</div>
              ${s.body ? `<details class="wiki"><summary>Notas de la wiki (EN)</summary><div class="wiki-body">${s.body}</div></details>` : ""}
            </div>
          </article>`).join("")}
        </div>`;
      }).join("")}
    </section>`;
  }

  function difficultyView() {
    const d = D.difficulty;
    return `<section class="page paper">
      <h2 class="page-title">Difficulty</h2>
      <p class="page-sub">De Easy a Nightmare, o crea tu propia dificultad en Custom</p>
      <div class="mode-grid">
        ${d.modes.map(m => `<article class="mode" style="--mc:${m.color}"><h4>${esc(m.name)} <b>${esc(m.mult)}</b></h4><ul>${m.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul></article>`).join("")}
      </div>
      <h3 class="sec-title" style="margin-top:26px !important">Custom · de dónde sale el 4.04x</h3>
      <div style="overflow-x:auto">
      <table class="tbl">
        <thead><tr><th>Categoría</th><th>Extra máx.</th><th>Qué se ajusta</th></tr></thead>
        <tbody>
          ${d.custom.map(c => `<tr><td>${esc(c.cat)}</td><td><b>+${esc(c.max)}</b></td><td>${esc(c.items)}</td></tr>`).join("")}
          <tr><td>Base</td><td><b>1.00x</b></td><td>Multiplicador base de cualquier partida</td></tr>
          <tr><td>Total máx.</td><td><b>4.04x</b></td><td>1 + 3.04 = 4.04</td></tr>
        </tbody>
      </table>
      </div>
      <p class="note">${esc(d.note)}</p>
      <div class="callout">
        <h3>¿Cómo es un 4.04x?</h3>
        <ul>
          <li><b>0 evidencia</b> (la categoría que más multiplicador da): el fantasma se identifica solo por sus traits.</li>
          <li>Fantasma <b>muy rápido</b>, cazas frecuentes, grace period mínimo y cooldown bajo.</li>
          <li>Jugador <b>más lento y con menos stamina</b>; la energía se drena rápido.</li>
          <li>Recompensa x4.04, pero morir alarga las cazas. Mira la <a href="#/checklist">checklist 4.04x</a>.</li>
        </ul>
      </div>
    </section>`;
  }

  function guideView() {
    return `<section class="page paper">
      <h2 class="page-title">Guía rápida</h2>
      <p class="page-sub">Todo lo básico para empezar a cazar… y para sobrevivir a tu primer 4.04x</p>
      ${GUIDE_HTML}
    </section>`;
  }

  function checklistView() {
    return `<section class="page paper">
      <h2 class="page-title">Checklist 4.04x</h2>
      <p class="page-sub">Referencia rápida para runs de Custom 4.04x (0 evidencia) en Juniper Road · tu progreso se guarda en este navegador</p>
      <div class="cl-top">
        <div class="progress" aria-hidden="true"><i id="cl-bar"></i></div>
        <span class="cl-pct" id="cl-pct">0 / 0</span>
        <button type="button" class="mini-btn" data-action="reset-checklist">Reiniciar</button>
      </div>
      <p class="hint">🟩 = fiable · 🟨 = útil pero verificar · 🟥 = arriesgado, no usar solo. Toca una casilla para marcarla.</p>
      <div class="cl-grid">
        ${CHECKLIST.map((sec, si) => `<section class="cl-section">
          <h3>${sec.title}</h3>
          ${sec.items.map((it, ii) => {
            const id = `s${si}i${ii}`;
            return `<label class="cl-item ${state.clState[id] ? "done" : ""}" data-cl="${id}">
              <input type="checkbox" data-cl="${id}" ${state.clState[id] ? "checked" : ""}><span>${it}</span>
            </label>`;
          }).join("")}
        </section>`).join("")}
      </div>
      <p class="note">Fuentes: <a href="https://demonology.fandom.com/wiki/Guide#Getting_started_in_4.04x" target="_blank" rel="noopener">Demonology Wiki — Guide</a>, <a href="https://demonology.fandom.com/wiki/Ghosts/Types" target="_blank" rel="noopener">Ghosts/Types</a>, <a href="https://demonology.fandom.com/wiki/Difficulty" target="_blank" rel="noopener">Difficulty</a> y la <a href="https://bestguide.bomboclatyourwish.workers.dev/" target="_blank" rel="noopener">guía fan de la comunidad</a>.</p>
    </section>`;
  }

  /* ---------------- render ---------------- */
  const VIEWS = {
    ghosts: { single: false, html: ghostView },
    checklist: { single: true, html: checklistView },
    evidence: { single: true, html: evidenceView },
    equipment: { single: false, html: equipmentView },
    perks: { single: true, html: perksView },
    cursed: { single: true, html: cursedView },
    sites: { single: true, html: sitesView },
    difficulty: { single: true, html: difficultyView },
    guide: { single: true, html: guideView },
  };

  function renderTabs() {
    $("#tabs").innerHTML = TABS.map(t => `<a class="tab ${t.id === state.tab ? "active" : ""}" href="#/${t.id}" ${t.id === state.tab ? 'aria-current="page"' : ""}>${t.label}</a>`).join("");
  }

  function render() {
    renderTabs();
    const view = VIEWS[state.tab] || VIEWS.ghosts;
    bookEl.className = "book" + (view.single ? " single" : "");
    bookEl.innerHTML = view.html();
    void bookEl.offsetWidth;
    bookEl.classList.add("turn");
    if (state.tab === "ghosts") renderGhostList();
    if (state.tab === "checklist") updateChecklistUI();
  }

  function updateChecklistUI() {
    let total = 0, done = 0;
    CHECKLIST.forEach((sec, si) => sec.items.forEach((_, ii) => {
      total++;
      if (state.clState[`s${si}i${ii}`]) done++;
    }));
    const pct = total ? Math.round(done / total * 100) : 0;
    const bar = $("#cl-bar"), lbl = $("#cl-pct");
    if (bar) bar.style.width = pct + "%";
    if (lbl) lbl.textContent = `${done} / ${total} · ${pct} %`;
  }

  /* ---------------- router ---------------- */
  function onRoute() {
    const h = location.hash.replace(/^#\/?/, "");
    const parts = h.split("/");
    const tab = TABS.some(t => t.id === parts[0]) ? parts[0] : "ghosts";
    const param = parts[1] ? decodeURIComponent(parts[1]) : null;
    state.tab = tab;
    if (tab === "ghosts") state.ghost = param && GHOST[param] ? param : null;
    if (tab === "equipment") state.equip = param && EQUIP[param] ? param : null;
    render();
    if (tab !== lastTab) window.scrollTo(0, 0);
    lastTab = tab;
  }

  /* ---------------- interacciones ---------------- */
  function cycleEv(id) {
    const cur = state.evState[id] || 0;
    const nxt = (cur + 1) % 3;
    if (nxt === 0) delete state.evState[id]; else state.evState[id] = nxt;
    saveJSON(LS_EV, state.evState);
    syncEvUI();
  }

  function toggleCross(id, fromDetail) {
    if (!GHOST[id]) return;
    if (state.crossed[id]) delete state.crossed[id]; else state.crossed[id] = true;
    saveJSON(LS_X, state.crossed);
    syncCrossUI(id, fromDetail);
  }

  function syncCrossUI(focusId, fromDetail) {
    if (state.tab !== "ghosts") return;
    renderGhostList();
    if (state.ghost && GHOST[state.ghost]) {
      const detail = $("#ghost-detail");
      if (detail) detail.innerHTML = ghostDetail(GHOST[state.ghost]);
    }
    if (focusId) {
      const again = $(fromDetail ? `#ghost-detail [data-cross="${focusId}"]` : `#ghost-list [data-cross="${focusId}"]`);
      if (again) again.focus({ preventScroll: true });
    }
  }

  function syncEvUI() {
    $$(".ev-btn").forEach(b => {
      const st = state.evState[b.dataset.ev] || 0;
      b.classList.toggle("on", st === 1);
      b.classList.toggle("off", st === 2);
      b.setAttribute("aria-pressed", st > 0);
    });
    $$(".ev-chip").forEach(b => {
      const st = state.evState[b.dataset.ev] || 0;
      b.classList.toggle("on", st === 1);
      b.classList.toggle("off", st === 2);
    });
    if (state.tab === "ghosts") renderGhostList();
  }

  const lb = $("#lightbox");
  function openLightbox(src) {
    const img = $("img", lb);
    img.src = src;
    img.alt = "Página ampliada";
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    lb.hidden = true;
    $("img", lb).removeAttribute("src");
    document.body.style.overflow = "";
  }
  lb.addEventListener("click", e => { if (e.target === lb || e.target.tagName === "BUTTON") closeLightbox(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !lb.hidden) closeLightbox(); });

  document.addEventListener("click", e => {
    const t = e.target.closest("[data-ghost],[data-cross],[data-ev],[data-equip],[data-zoom],[data-action]");
    if (!t) return;
    if (t.dataset.cross) { toggleCross(t.dataset.cross, !!t.closest("#ghost-detail")); return; }
    if (t.dataset.ghost) {
      const id = t.dataset.ghost;
      if (location.hash === `#/ghosts/${id}`) onRoute(); else location.hash = `#/ghosts/${id}`;
      return;
    }
    if (t.dataset.equip) {
      const id = t.dataset.equip;
      if (location.hash === `#/equipment/${id}`) onRoute(); else location.hash = `#/equipment/${id}`;
      return;
    }
    if (t.dataset.ev) { cycleEv(t.dataset.ev); return; }
    if (t.dataset.zoom) { openLightbox(t.dataset.zoom); return; }
    const act = t.dataset.action;
    if (act === "clear-ev") {
      state.evState = {};
      saveJSON(LS_EV, state.evState);
      syncEvUI();
    } else if (act === "uncross-all") {
      state.crossed = {};
      saveJSON(LS_X, state.crossed);
      syncCrossUI(null, false);
      const clr = $('[data-action="clear-ev"]');
      if (clr) clr.focus({ preventScroll: true });
    } else if (act === "random-ghost") {
      let pool = D.ghosts.filter(g => ghostMatches(g) && !isCrossed(g.id));
      if (!pool.length) pool = D.ghosts.filter(g => !isCrossed(g.id));
      if (!pool.length) pool = D.ghosts;
      const g = pool[Math.floor(Math.random() * pool.length)];
      location.hash = `#/ghosts/${g.id}`;
    } else if (act === "reset-checklist") {
      state.clState = {};
      saveJSON(LS_CL, state.clState);
      $$(".cl-item").forEach(l => { l.classList.remove("done"); const i = $("input", l); if (i) i.checked = false; });
      updateChecklistUI();
    }
  });

  document.addEventListener("input", e => {
    if (e.target && e.target.id === "ghost-search") {
      state.query = e.target.value;
      renderGhostList();
    }
  });

  document.addEventListener("change", e => {
    const inp = e.target;
    if (inp && inp.matches && inp.matches("input[data-cl]")) {
      const id = inp.dataset.cl;
      if (inp.checked) state.clState[id] = true; else delete state.clState[id];
      saveJSON(LS_CL, state.clState);
      const lbl = inp.closest(".cl-item");
      if (lbl) lbl.classList.toggle("done", inp.checked);
      updateChecklistUI();
    }
  });

  window.addEventListener("hashchange", onRoute);
  if (!location.hash) location.replace("#/ghosts");
  onRoute();
})();
