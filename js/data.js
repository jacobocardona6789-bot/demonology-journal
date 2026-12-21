window.DEMONOLOGY = {
 "evidence": [
  {
   "id": "emf",
   "name": "EMF Level 5",
   "short": "EMF 5",
   "aliases": [
    "EMF Level 5",
    "EMF 5"
   ],
   "desc": "La última luz roja del <b>EMF Reader</b> se enciende. Puede saltar cuando el fantasma interactúa con objetos, se manifiesta o empieza una caza. También se nota porque las luces de la sala parpadean de forma frenética. <b>Ojo:</b> durante una caza el EMF Reader falla y da lecturas aleatorias.",
   "file": "Evi_EMF.png",
   "img": "img/evidence/emf.webp"
  },
  {
   "id": "prints",
   "name": "Prints",
   "short": "Prints",
   "aliases": [
    "Handprints",
    "Prints"
   ],
   "desc": "Usa la <b>Blacklight</b> para revelar huellas dactilares y pisadas. Aparecen en puertas, ventanas, paredes y jugadores tras una interacción. Si el fantasma pisa una línea de <b>sal</b>, la huella es segura. Duran 120 s (60 s en Nightmare).",
   "file": "Evi_Prints.png",
   "img": "img/evidence/prints.webp"
  },
  {
   "id": "spiritbox",
   "name": "Spirit Box",
   "short": "Spirit Box",
   "aliases": [
    "Spirit Box"
   ],
   "desc": "El fantasma responde por el <b>Spirit Box</b>. Debes estar cerca de él, en la sala y <b>con las luces apagadas</b>. La luz azul indica respuesta. La respuesta quita energía. El <b>Plushie</b> puede forzar una respuesta.",
   "file": "Evi_SpiritBox.png",
   "img": "img/evidence/spiritbox.webp"
  },
  {
   "id": "orb",
   "name": "Ghost Orb",
   "short": "Ghost Orb",
   "aliases": [
    "Ghost Orb"
   ],
   "desc": "Esferas blancas flotando en la ghost room; solo se ven con la <b>Video Camera</b>, el monitor o la <b>Head-Mounted Camera</b>. Cuidado: el <b>Doppelganger</b> falsifica orbes.",
   "file": "Evi_GhostOrb.png",
   "img": "img/evidence/orb.webp"
  },
  {
   "id": "freezing",
   "name": "Freezing Temperatures",
   "short": "Freezing",
   "aliases": [
    "Freezing Temperatures"
   ],
   "desc": "El <b>Thermometer</b> marca por debajo de 0 °C. También se ve como vaho, niebla en el suelo o ventanas empañadas. Si la temperatura baja y sube rápido, probablemente no sea esta evidencia.",
   "file": "Evi_Freezing.png",
   "img": "img/evidence/freezing.webp"
  },
  {
   "id": "inscription",
   "name": "Inscription",
   "short": "Inscription",
   "aliases": [
    "Ghost Writing",
    "Inscription"
   ],
   "desc": "El fantasma escribe en el <b>Spirit Book</b> (colócalo en su sala) o en las paredes. Antes se llamaba <i>Ghost Writing</i>. Si el fantasma tira el libro fuera de una caza, se descarta.",
   "file": "Evi Inscription.png",
   "img": "img/evidence/inscription.webp"
  },
  {
   "id": "laser",
   "name": "Laser Projector",
   "short": "Laser",
   "aliases": [
    "Laser Projector"
   ],
   "desc": "El <b>Laser Projector</b> proyecta puntos verdes; si el fantasma tiene esta evidencia, se ve una silueta translúcida al cruzar los haces. Se detecta mejor con la Video Camera y con gráficos al mínimo.",
   "file": "Evi_Laser.png",
   "img": "img/evidence/laser.webp"
  },
  {
   "id": "wither",
   "name": "Wither",
   "short": "Wither",
   "aliases": [
    "Wither"
   ],
   "desc": "Con el tiempo, la materia se marchita: flores, metal, pinturas... Coloca el <b>Flower Pot</b> en la sala. El tiempo que tarda es aleatorio (en Nightmare tarda 8 min en reflejarse).",
   "file": "Evi_Wither.png",
   "img": "img/evidence/wither.webp"
  }
 ],
 "ghosts": [
  {
   "id": "aswang",
   "name": "Aswang",
   "evidence": [
    "emf",
    "inscription",
    "wither"
   ],
   "traits": [
    {
     "kind": "str",
     "html": "Speed increases 20% per player killed.",
     "es": "Gana +20 % de velocidad por cada jugador que mata."
    },
    {
     "kind": "weak",
     "html": "Step in Salt slow down ghost speed.",
     "es": "Pisar sal lo ralentiza."
    }
   ],
   "journal": "Aswangs have historically only been reported in the Philippines and surrounding areas but have recently been increasingly common on a global scale. They are vampiric creatures empowered by death with seemingly no desire outside of attacking people. <br>Aswang's speed increases every time they kill. Walking through salt slows them.",
   "body": "<p>Aswang is one of the 27 ghosts in Demonology. Every time an Aswang kills a player, its movement speed increases. This can be countered by salt, which slows the Aswang when walking through.</p><h3>Behavior</h3><p>Aswangs most of the time do not behave differently from other ghosts as both of their traits are conditional; however, they become increasingly dangerous as more hunters die. For each hunter that is killed, the Aswang's speed is increased by 20% per kill, giving players a much harder time if one of their teammates die early on. This speed increase only applies once to unique kills. Hunters who leave or disconnect or any revived (via Defibrillator or Robux) hunters that die a second time are not counted towards being \"killed\" and do not make the Aswang faster. Although, every time an Aswang crosses a line of salt (disturbed or undisturbed), they will slow down, which is its main weakness.</p><h3>Strategy</h3><ul><li>Before hunts start, place down lines of salt near areas where the Aswang is likely to go like hallways and its ghost room OR your escape route to a safe spot, making them slow down when a hunt does start. This will be helpful if you or a teammate dies, where the Aswang will speed up.</li><li>Many Job Sites may have naturally spawned Salt Canisters somewhere in the site. Use this to your advantage when facing a ghost of any sort, if not an Aswang, you can still take pictures of Disturbed Salt with the Photo Camera.</li><li>Keep track of any dead players; this determines the choice between trying to outrun the Aswang or to just hide in a safe spot when a hunt begins. Conserve your stamina and only use it if the Aswang is closing in on you or a teammate (if you need to save them).</li></ul><h3>Additional Info</h3>",
   "tells": [
    {
     "c": "🟨",
     "t": "Se vuelve más rápido con cada jugador que mata (+20 % por kill)."
    },
    {
     "c": "🟨",
     "t": "La sal lo ralentiza (no lo detiene)."
    }
   ],
   "file": "Aswang.png.png",
   "img": "img/ghosts/aswang.webp"
  },
  {
   "id": "banshee",
   "name": "Banshee",
   "evidence": [
    "freezing",
    "orb",
    "prints"
   ],
   "traits": [
    {
     "kind": "weak",
     "html": "Rare chance can emit a unique scream at the start of a hunt",
     "es": "Tiene una probabilidad rara de emitir un aullido único al iniciar una caza."
    },
    {
     "kind": "str",
     "html": "Increase chance to break glass(ex: windows,...)",
     "es": "Mayor probabilidad de romper cristales (ventanas, espejos…)."
    }
   ],
   "journal": "Banshees are characterized as harbingers of death and demise. They most commonly manifest as wailing and mournful spirits, occupying spaces where misfortune is bound to occur. Be less cautious of them, and more cautious of what they may be warning you of.<br>Banshees are more likely to break glass. They might use [a] distinct wail when hunting.",
   "body": "<p>Banshee is one of the 27 ghosts in Demonology. This type of ghost breaks glass more often than other ghost types. Occasionally, the Banshee will emit a distinct, recognizable wail before hunting. This scream is exclusive to the Banshee and can serve as a key indicator of its identity.</p><h3>Behavior</h3><p>One of the rarer Ghost Interactions happens when a Ghost breaks glass, which can originate from glass cups or windows. However, Banshees have an increased chance to cause nearby windows or glasses to suddenly shatter, though not guaranteed. Occasionally when a hunt begins, the Banshee will emit a distinct, unique wail. This wail is different from standard ghost hunt sounds and can serve as a key indicator of its identity.</p><h3>Strategy</h3><ul><li>Other ghosts can break glass, however this occurs less frequently than if the ghost is a Banshee. It is advisable to remain cautious and avoid identifying such as a Banshee from glass shattering. On the other hand, glass shattering is not guaranteed to happen despite the ghost being a Banshee.</li><li>Keep in mind that Doppelgangers can mimic the Banshee's wail.</li><li>Sometimes, hunters can be stuck between Banshee or Doppelganger, where both of their evidence requires Freezing Temperatures and whether the Ghost Orb is real or fake. The easiest ways to confirm the ghost type is by finding Handprints evidence, which can be confirmed easily using the Salt Salt Canister. (Try placing salt for it to leave footsteps on, or closing doors for it to open while hunting/roaming) or Spirit Box ''(When the ghost's location is tracked down, asking many questions is the easiest way to get response)''.</li></ul><h3>Additional Info</h3><ul><li>The Banshee is one of few ghosts that have unique audio cues, the others being the Siren and the Wretch.</li></ul>",
   "tells": [
    {
     "c": "🟩",
     "t": "Aullido al iniciar la caza (distinto del grito normal; con subtítulos es seguro)."
    },
    {
     "c": "🟨",
     "t": "Rompe varios cristales/espejos de golpe (1–3 a la vez)."
    },
    {
     "c": "🟩",
     "t": "Modelo femenino."
    }
   ],
   "file": "Banshee_journal_page_updated.png",
   "img": "img/ghosts/banshee.webp"
  },
  {
   "id": "demon",
   "name": "Demon",
   "evidence": [
    "emf",
    "freezing",
    "prints"
   ],
   "traits": [
    {
     "kind": "str",
     "html": "Higher hunt sanity threshold",
     "es": "Umbral de caza más alto: caza con más energía."
    },
    {
     "kind": "str",
     "html": "Lower cooldown between hunts",
     "es": "Menor tiempo de espera entre cazas."
    },
    {
     "kind": "weak",
     "html": "Causes Crosses to float when burning and spinning",
     "es": "Hace que las cruces floten y giren al arder."
    }
   ],
   "journal": "USE EXTREME CAUTION WHEN INTERACTING WITH A DEMON! THEY ARE EXTREMELY HOSTILE AND DANGEROUS! <br>DEMONS HUNT FREQUENTLY. CROSSES ARE MORE EFFECTIVE ON THEM.",
   "body": "<p>Demon is one of the 27 ghosts in Demonology. This type of ghost hunts frequently but in a consistent manner where they will hunt as soon as the cooldown is over. Crosses are more likely to work on Demons than any other ghost with its increased area of effect and will also float and spin while burning, which is an obvious sign of a Demon being present.</p><h3>Behaviour</h3><p>Demons excel in hunting in that they hunt more frequently compared to other ghosts. Demons hunt as soon as the hunt threshold of 85% average energy is met and hunts as soon as the cooldown between each hunt ends. This causes hunts to occur in a consistent manner, making it set apart from a similar ghost type, Revenant. On the contrary, Crosses have a larger area of effect against Demons and will also float and spin upon burning (not to be confused with the ghost event where objects float). Because of their tendency to frequent and consistent hunting, they are regarded as incredibly dangerous and aggressive.</p><h3>Strategy</h3><ul><li>Keep an eye on any Crosses. If they spin while burning, the ghost is a Demon.</li><li>The rework causing Crosses to spin while burning makes it easier to differentiate between Ghost Events and the Demon's weakness.</li><li>If your party brought 2 Crosses, it's best to spread them slightly far apart from each other to have their range encompass a larger area.</li><li>Always keep note of any Closets or safe spots in the event that you need to retreat when a hunt begins. Lots of maps have these. If not, you can sprint outside if you suspect a hunt is going to occur soon and you’re close to the exit, or juke the ghost.</li><li>Generally, a Demon is easily distinguishable by its very high hunt frequency (likely to chain hunts) and tendency to hunt even when energy levels are high.</li></ul><h3>Additional Info</h3><ul><li>The journal page for Demon has all highlighted text is in red and all writing in capital letters, making its page stand out compared to the other ghost types.</li><li>Prior to V1.3.0, the Demon's artwork resembled that of a Tengu, a legendary Japanese Yōkai formerly regarded as a demon.</li></ul>",
   "tells": [
    {
     "c": "🟩",
     "t": "Tu cruz flota al arder (y las cruces tienen más rango contra él)."
    },
    {
     "c": "🟨",
     "t": "Caza con mucha frecuencia."
    }
   ],
   "file": "Demon_journal_page_updated.png",
   "img": "img/ghosts/demon.webp"
  },
  {
   "id": "doppelganger",
   "name": "Doppelganger",
   "evidence": [
    "freezing",
    "inscription",
    "spiritbox"
   ],
   "traits": [
    {
     "kind": "str",
     "html": "Mimics other ghost types one after another for brief periods of time",
     "es": "Imita a otros fantasmas uno tras otro durante breves periodos."
    },
    {
     "kind": "weak",
     "html": "Will always produce false Ghost Orbs",
     "es": "Siempre produce Ghost Orbs falsos."
    }
   ],
   "journal": "Doppelgangers are elusive ghosts with the unique ability to mimic the abilities of other ghost types. They are frequent roamers, spending more time outside of their favorite room. Identifying Doppelgangers requires extreme precision. <br>Doppelgangers \u00010\u0001. They \u00011\u0001 other ghosts' abilities.",
   "body": "<p>Doppelganger is one of the 27 ghosts in Demonology. This type of ghost often tricks hunters by displaying false Ghost Orbs and mimicking other ghosts' abilities ''(e.g., Banshee's ability to wail at the start hunting, Vex's ability to walk through the walls)''.</p><h3>Behavior</h3><p>Doppelgangers can produce a fake Ghost Orb, which can trick hunters into marking evidence incorrectly. Doppelgangers are able to mimic other ghost abilities and usually can mimic one or two abilities at a time. @askforheaven on Discord, December 26 2025 - \"It copies all ghosts at all times ... Well, at least where applicable\"</p><p>Beware this quote was made before the Doppelganger pre-nerf when AbilityProbability was set to 10. So it is not accurate at all now</p><p>Below is a list of ghost types with their abilities that can be mimicked by a Doppelganger. (Do note, this list is conclusive and has been confirmed by Code finders, do not spread misinformation by editing this table and adding Ravager or The Wisp).</p><h4>Strategy</h4><ul><li>It is advisable to identify a Ghost based on traits, abilities, AND evidence, as the Doppelganger can mimic certain abilities.</li><li>It's extremely important to keep track of the evidence you've found in the case that the ghost may be a Doppelganger. Always keep in mind that the Ghost Orb evidence could be faked. If you've found Ghost Orb evidence first, it is advisable to not mark it down immediately until you've found 3 evidences.</li><li>When two evidence alongside Ghost Orb is marked, but not a single ghost aligns with this evidence, then beyond all doubt that the ghost is a Doppelganger.</li><li>If you discover a total of four evidence, then the Ghost Orb is fake and the ghost is a Doppelganger.</li><li>If you witness a mimicked ability, double-check with your evidence if the unique ability is actually the associated ghost, or a Doppelganger.</li><li>Sometimes, hunters can be stuck between Ghoul or Doppelganger, where both of their evidence requires Spirit Box and Freezing Temperatures as well as whether the Ghost Orb is real or fake.</li><li>Exploiting Ghoul's weakness of not being able to disable electronics or strength of starting a hunt after using a Spirit Box can help identify the correct ghost between the two.</li><li>The alternative is to check the Spirit Book for Ghost Writing for a Doppelganger; if it's a Ghoul, they may throw the book and disprove it.</li><li>Doppelgangers are the only ghosts that will produce ghost orbs in Custom Difficulty runs that have evidence entirely disabled. This is because it is their trait rather than a true piece of evidence.</li></ul><h3>Additional Info</h3><ul><li>Doppelganger is the only ghost so far who is designed to deceive hunters.</li><li>Doppelgangers still show a fake Ghost Orb in 0 evidence and it's orb is Grey (normally it is white).</li></ul>",
   "tells": [
    {
     "c": "🟩",
     "t": "Orbe visible sin evidencia: siempre falsifica Ghost Orb."
    },
    {
     "c": "🟩",
     "t": "Cruza el aceite bendito y NO se quema."
    },
    {
     "c": "🟩",
     "t": "Atraviesa paredes y SÍ aparece en el LIDAR."
    },
    {
     "c": "🟨",
     "t": "Imita a otros: aullido de Banshee, llama azul, velas, atravesar paredes..."
    }
   ],
   "file": "DoppelgangerJournalPage.png",
   "img": "img/ghosts/doppelganger.webp"
  },
  {
   "id": "draugr",
   "name": "Draugr",
   "evidence": [
    "freezing",
    "spiritbox",
    "wither"
   ],
   "traits": [
    {
     "kind": "str",
     "html": "Targets hunters with the highest energy",
     "es": "Va a por los cazadores con MÁS energía."
    },
    {
     "kind": "weak",
     "html": "Rock salt gun only slows them down",
     "es": "La escopeta de sal solo lo ralentiza (no lo detiene)."
    }
   ],
   "journal": "Draugrs are the restless dead of Norse sagas, heavy corpses that rise to guard what is theirs. They do not take kindly to guests, and old tales often speak of seemingly innocuous thudding being a harbinger of doom.<br>Rock salt \u00010\u0001 Draugrs down. They target hunters with \u00011\u0001",
   "body": "<p>Draugr is one of the 27 ghosts in Demonology. Its evidence is Freezing Temperatures, Spirit Box, and Wither. Draugr can be slowed down by using the Rock Salt Shotgun, it will show a small white splash effect when hit, and the hunt will not end. It also targets hunters with the highest energy.</p><h3>Behavior</h3><p>Rock Salt Shotgun only slows Draugrs down. Draugrs only targets the hunter with the highest energy. A Draugr hit by the Rock Salt Shotgun is only slowed down, and a white splash effect appears on hit. The hunt will not end when the Draugr is hitted by the Rock Salt Shotgun.</p><h3>Strategy</h3><ul><li>If a hunter is being targeted, a teammate can drink an Energy Drink to take over the Draugr's target, since Draugrs target the hunter with the highest energy.</li><li>Use the Rock Salt Shotgun to slow a Draugr down during a hunt.</li><li>You can identify Draugr by using the Rock Salt Shotgun on it. After shooting it,if the hunt doesnt end,it's a Draugr.</li><li>You can also identify by asking the person with the lowest energy to stand out.</li></ul>",
   "tells": [
    {
     "c": "🟨",
     "t": "Va a por el jugador con MÁS energía."
    },
    {
     "c": "🟩",
     "t": "La sal solo lo ralentiza (no lo detiene)."
    }
   ],
   "file": "Draugr.png",
   "img": "img/ghosts/draugr.webp"
  },
  {
   "id": "dullahan",
   "name": "Dullahan",
   "evidence": [
    "freezing",
    "laser",
    "wither"
   ],
   "traits": [
    {
     "kind": "str",
     "html": "Get a speed boost when saw a player",
     "es": "Acelera cuando ve a un jugador (rompe la línea de visión)."
    },
    {
     "kind": "weak",
     "html": "Capturing a Photo Camera of the ghost renders it will appears headless",
     "es": "En las fotos aparece sin cabeza."
    },
    {
     "kind": "weak",
     "html": "Reset fastest speed when no Line-Of-Sight",
     "es": "Pierde la velocidad extra cuando deja de verte."
    }
   ],
   "journal": "Dullahans, more commonly known as Headless Horsemen, are legendary characters of folklore, often travelling long distances on their horses, they can be very dangerous when they decide to stick around. <br>Dullahans appear headless in photos. They move faster the longer they see their target.",
   "body": "<p>Dullahan is one of the 27 ghosts in Demonology. This type of ghost gains speed when they see a player and appears headless in photos.</p><h3>Behavior</h3><p>As stated above, the Dullahan's speed increases the longer they see their target. However, the Dullahan's speed is reset when they lose sight of a player. Any time a photo is taken of the Dullahan, the ghost model can be seen visibly missing a head.</p><h3>Strategy</h3><ul><li>Hide in closets to break the ghost's line of sight, slowing them down as a result.</li><li>If it is not possible, crouching behind furniture will also break line of sight.</li><li>Taking a picture of the ghost using the Photo Camera will help distinguish a Dullahan from the other ghosts. If your energy is high and there is no present Summoning Circle, this ghost can appear in laser projections.</li><li>Also be careful to not confuse the Mouthpiece skin with Dullahan.</li><li>Dullahans are male 100% of the time.</li></ul><h3>Additional Info</h3><ul><li>While not completely uncommon, there's a chance that the head of a ghost will not show even when the ghost isn't a Dullahan. It's likely that a Roblox rendering error took place.</li><li>Before their unique journal image was created, the Aswang's photo was used as a placeholder.</li><li>In a recent update, the Dullahan was updated so that it will only appear with a male ghost model. Similar to how the Keres and Siren only appear with a female ghost model, and only respond to the Spirit Box in a female voice.</li></ul>",
   "tells": [
    {
     "c": "🟩",
     "t": "Usa modelo masculino."
    },
    {
     "c": "🟨",
     "t": "Acelera cuanto más tiempo lo tienes a la vista (rompe línea de visión)."
    }
   ],
   "file": "Dullahan.png",
   "img": "img/ghosts/dullahan.webp"
  },
  {
   "id": "dybbuk",
   "name": "Dybbuk",
   "evidence": [
    "freezing",
    "prints",
    "wither"
   ],
   "traits": [
    {
     "kind": "weak",
     "html": "Can throw corpses.",
     "es": "Puede lanzar cadáveres."
    },
    {
     "kind": "str",
     "html": "Can knock items out of hunters' hands.",
     "es": "Puede quitarte los objetos de las manos."
    },
    {
     "kind": "weak",
     "html": "Stunned few seconds when a Music Box is first played.",
     "es": "Queda aturdido unos segundos la primera vez que suena la Music Box."
    }
   ],
   "journal": "Dybbuks are malicious ghosts that have a strong association with possession and pursue a specific goal or ideal before parting from the mortal plane. They have the unique ability to interact with corpses.\nDybbuks can \u00010\u0001 hunters' hands.",
   "body": "<p>Dybbuk is one of the 27 ghosts in Demonology. This type of ghost is able to throw corpses, which helps give away the Dybbuk’s identity. In addition, when a Music Box is first played, they become stunned for around 3 seconds. They are also able to knock items out of hunters' hands.</p><h3>Behavior</h3><p>Dybbuks are able to throw any dead hunters' bodies at any time, moving the corpse from its original position. Although, when a Music Box is first played, the Dybbuk will be stunned for 3 seconds, allowing hunters to gain some distance if they're being actively chased.</p><p>Dybbuks will also try to knock an item out of a hunter's hands and throw it, currently with a 20% chance every 50 seconds.</p><h3>Strategy</h3><ul><li>If you have a Music Box, check if it successfully stuns them to confirm that it is a Dybbuk. This object is best to used when being chased, allowing you to regain stamina and giving you enough time to run away.</li><li>However, note that this cursed object is not guaranteed to show up in every map and is fully absent in Nightmare difficulty.</li><li>Take note on where deceased hunters died. If a corpse is observed to be moved, it indicates the trait of the Dybbuk.</li><li>However, this is not 100% accurate as corpses may be hit by moving objects and move as a result, so it is better to observe the throw.</li></ul><ul><li>Corpses that float without being thrown or are seen hanged from the ceiling doesn't necessarily mean it's a Dybbuk.</li></ul><h3>Additional Info</h3>",
   "tells": [
    {
     "c": "🟩",
     "t": "Lanza cadáveres."
    },
    {
     "c": "🟩",
     "t": "Te tira objetos de las manos."
    },
    {
     "c": "🟨",
     "t": "Aturdido la primera vez que se usa la caja de música."
    }
   ],
   "file": "Dybbuk_journal_page_V1.15.1.png",
   "img": "img/ghosts/dybbuk.webp"
  },
  {
   "id": "eidolon",
   "name": "Eidolon",
   "evidence": [
    "emf",
    "inscription",
    "orb"
   ],
   "traits": [
    {
     "kind": "str",
     "html": "Taking its photo triggers a hunt",
     "es": "Hacerle una foto desencadena una caza."
    },
    {
     "kind": "weak",
     "html": "Shows up in photos even while invisible",
     "es": "Aparece en las fotos aunque sea invisible."
    }
   ],
   "journal": "Eidolons are the afterimages of the dead, closer to a reflection than a spirit. They are rarely seen with the naked eye, but are often caught in photographs, and some claim to have watched one step straight out of a mirror.<br>Eidolons \u00010\u0001 even while invisible. Taking \u00011\u0001",
   "body": "<p>Eidolon is one of the 27 ghosts in Demonology. Its evidence is EMF Level 5, Inscription, and Ghost Orb. Taking a photo of Eidolon will always show up even when it's invisible, taking a photo of Eidolon for the first time will cause a hunt to be triggered.</p><h3>Behavior</h3><p>Eidolons show up in photos taken at their location even while invisible. The first photo taken of an Eidolon triggers a hunt that starts immediately and is not affected by Crosses; later hunts are affected as usual. Photos taken afterward do not trigger another hunt for the rest of the job.</p><h3>Strategy</h3><ul><li>Taking a photo at the ghost room makes an Eidolon start a hunt immediately, which makes it very easy to identify. Be ready to hide before taking the photo.</li><li>The ghost room can be found beforehand with a Ghost Orb or the LIDAR Scanner.</li></ul>",
   "tells": [
    {
     "c": "🟨",
     "t": "Aparece en las fotos aunque sea invisible."
    },
    {
     "c": "🟨",
     "t": "Hacerle una foto dispara una caza."
    }
   ],
   "file": "Eidolon.png",
   "img": "img/ghosts/eidolon.webp"
  },
  {
   "id": "entity",
   "name": "Entity",
   "evidence": [
    "prints",
    "laser",
    "spiritbox"
   ],
   "traits": [
    {
     "kind": "str",
     "html": "Can teleport around while roaming or hunting",
     "es": "Puede teletransportarse mientras vaga o caza."
    },
    {
     "kind": "weak",
     "html": "Can leave behind colorful smoke when teleport objects before throwing",
     "es": "Deja humo de colores cuando teletransporta objetos antes de lanzarlos."
    }
   ],
   "journal": "The Entity is a powerful force that transcends typical hauntings. While [its] control over the environment is limited, it has been observed to teleport, granting it heavy influence.",
   "body": "<p>Entity is one of the 27 ghosts in Demonology. This type of ghost has the ability to teleport from room to room, which can throw hunters off. On top of this, objects that are interacted with will teleport, leaving a colored smoke upon being teleported.</p><h3>Behavior</h3><p>Entities can teleport to rooms around the Job Site while passively roaming or actively hunting. Entities may passively teleport any object (including Equipment) they interact with into another room that the Entity is not currently in before throwing, usually this is most prevalent outside of hunts. Teleported items leave a smoke effect that has the same color as the object upon disappearing.</p><h3>Strategy</h3><ul><li>Leave lines of salt at areas that the Entity is more likely to walk through at various places (ex: hallways or doorways). Leaving salt in one singular room like the Ghost Room is not ideal considering its teleportation ability.</li><li>Keep in mind that the Doppelganger can mimic the Entity's teleport, since it is an ability.</li><li>Sometimes, hunters can fail to hear the ghost's snarl that indicates the start of a hunt, especially on larger job sites; this can happen more commonly with an Entity that is teleporting around. Utilize your radio or Spirit Box to figure out if it's hunting where the message being encrypted confirms that.</li><li>Keep track of where you left all of your Equipment. If you end up finding equipment that was left in a different room that it wasn't originally in, there's a good chance that it was teleported.</li><li>You may also catch this in action as well.</li></ul><h3>Additional Info</h3><ul><li>The onomatopoeic acronym \"NTT\" refers to the Entity.</li><li>Sometimes, items that disappear due to lag or other issues may look like they teleported. Remember teleportation usually leaves a particle effect behind.</li><li>Note that during hunts, the ghost flickering between visible and invisible is not teleporting, which hunters can be confused by.</li><li>Interestingly, the journal description refers to the Entity as \"it/its\" instead of \"they/them\" like in most ghosts' descriptions, likely making a reference to how it is a being far more than a ghost.</li></ul>",
   "tells": [
    {
     "c": "🟩",
     "t": "Objetos teleportados que dejan humo de colores."
    },
    {
     "c": "🟨",
     "t": "Sal imposible de cruzar sin pisar otra (teleporta)."
    },
    {
     "c": "🟨",
     "t": "Se teletransporta entre salas."
    }
   ],
   "file": "Entity_journal_page_updated2.png",
   "img": "img/ghosts/entity.webp"
  },
  {
   "id": "ghoul",
   "name": "Ghoul",
   "evidence": [
    "freezing",
    "orb",
    "spiritbox"
   ],
   "traits": [
    {
     "kind": "str",
     "html": "Talking near it will temporarily hunting immediately",
     "es": "Si hablas cerca de él, puede iniciar una caza al instante."
    },
    {
     "kind": "weak",
     "html": "Cannot disruptive electronics during hunts",
     "es": "No parpadea ni interfiere con la electrónica durante las cazas."
    }
   ],
   "journal": "Ghouls are regarded as troublemaking ghosts, more focused on \"playing\" than harming. They often engage in behavior to frighten people in their vicinity, but are also quick to anger. Exercise caution when in the presence of a Ghoul. <br>Ghouls may become enraged if they hear talking. They can't disable electronics.",
   "body": "<p>Ghoul is one of the 27 ghosts in Demonology. This type of ghost is associated with electronics where its strength is to start hunts when they hear talking. However, its weakness renders them unable to disable electronics during hunts.</p><h3>Behavior</h3><p>A Ghoul's active behavior during hunts is not too different to other ghosts, besides being able to start one from a hunter using the Spirit Box. Passively, Ghouls cannot turn on/off electronics present during hunts unlike regular ghosts, as well as being unable to cause the Video Camera to static during hunts.</p><h3>Strategy</h3><ul><li>Leave electronic equipment, such as a Spirit Box, turned on and on the ground to see whether or not they are disabled after a hunt in order to prove that the ghost is a Ghoul.</li><li>You can also wait in a closet with the Spirit Box, Flashlight, or/and Blacklight in hand. It wouldn't flicker if the ghost is nearby.</li><li>Utilize the Video Camera while the ghost is near; if the screen doesn't get blocked by static while looking through, it's a Ghoul.</li><li>Using Crosses can help prevent Ghouls starting a hunt upon using talking in chat or using the Spirit Box multiple times, especially when trying to get the Spirit Box evidence.</li><li>Sometimes, hunters can be stuck between Ghoul or Doppelganger, where both of their evidence requires Spirit Box and Freezing Temperatures as well as whether the Ghost Orb is real or fake. Use both strategies above to help identify if it's a Ghoul or not.</li></ul><h3>Additional Info</h3><ul><li>While it states it starts hunts upon using the Spirit Box. This is however not true. it can only start hunts until the average energy is below the hunt threshold like other ghosts.</li><li>Unlike the other electronic equipment, the EMF Reader still malfunctions near a Ghoul due the equipment being unable to be turned off.</li></ul>",
   "tells": [
    {
     "c": "🟩",
     "t": "No parpadea tu cámara ni el Spirit Box al acercarse."
    },
    {
     "c": "🟨",
     "t": "El spam de mensajes en el chat provoca una caza."
    }
   ],
   "file": "Ghoul.png.png",
   "img": "img/ghosts/ghoul.webp"
  },
  {
   "id": "keres",
   "name": "Keres",
   "evidence": [
    "prints",
    "spiritbox",
    "wither"
   ],
   "traits": [
    {
     "kind": "str",
     "html": "Targets the hunter with the lowest energy<br>(Solo only) Will only target you if you are below 90% energy.",
     "es": "Va a por el cazador con MENOS energía.<br>(Solo) Solo te perseguirá si tienes menos del 90 % de energía."
    },
    {
     "kind": "weak",
     "html": "Slows down by 10% per kill",
     "es": "Se ralentiza un 10 % por cada jugador que mata."
    }
   ],
   "journal": "Keres' are best described as angels of death. They wander aiming to feed on the souls of the deceased. They prey on the weakest targets that they are able to sense. It is best to remain mindful of and maintain high energy levels when dealing with a Keres to avoid being targeted.<br>Keres' speed decreases with each kill. They target hunters with the lowest energy.",
   "body": "<p>Keres is one of the 27 ghosts in Demonology. This type of ghost is drawn to hunters with lower energy levels; however, its speed drops by 10% upon killing someone.</p><h3>Behavior</h3><p>Keres will target the hunter that has the lowest energy actively in the house, while ignoring any other hunters with higher energy levels. Although, in solo, the Keres will only target the hunter if they are below 90% energy and ignore them otherwise. Their speed will drop 10% for each unique kill the Keres makes, meaning that the slow is applied only once should the same hunter die a second time after being revived with a Defibrillator.</p><h3>Strategy</h3><ul><li>Use Energy Drinks to keep your energy levels high.</li><li>This is especially useful in solo runs where if a Keres starts to hunt, you can then drink an Energy Drink to check if it's still chasing you or not.</li><li>Use the Energy Monitor or Energy Watches to keep track of everyone's energy levels.</li><li>Keep in mind that the Energy Monitor is unusable when it rains or in Nightmare Difficulty.</li></ul><h3>Additional Info</h3><ul><li>Even when a Keres ignores other hunters, they may still kill anyone caught in the crossfire between the ghost and the person its targeting.</li><li>Similarly to the Siren, Keres' will always use a feminine Ghost Model. This may be due to the fact that they are angels of death, presumably an allusion to the Abaddon.</li><li>This also extends to the Spirit Box, where they will always respond in a feminine voice.</li></ul>",
   "tells": [
    {
     "c": "🟩",
     "t": "Te ignora si tienes más energía que el resto del equipo."
    },
    {
     "c": "🟨",
     "t": "Va a por quien tiene MENOS energía."
    },
    {
     "c": "🟩",
     "t": "Modelo femenino."
    }
   ],
   "file": "Keres.png",
   "img": "img/ghosts/keres.webp"
  },
  {
   "id": "leviathan",
   "name": "Leviathan",
   "evidence": [
    "inscription",
    "prints",
    "orb"
   ],
   "traits": [
    {
     "kind": "weak",
     "html": "Can flicker nearby equipment",
     "es": "Puede parpadear el equipo cercano."
    },
    {
     "kind": "str",
     "html": "Can turn off lights outside of hunts",
     "es": "Puede apagar luces fuera de las cazas."
    }
   ],
   "journal": "Leviathans are ancient monsters from the deepest parts of the sea where no light reaches. Their presence drowns nearby electricity, causing lights and equipment to fail.<br>Leviathan can flicker equipment and disable lights outside of hunts.",
   "body": "<p>Leviathan is one of the 27 ghosts in Demonology. This type of ghost is known to cause chaos and disturbance to electronics. It has the ability to flicker nearby equipment and can tamper with light switches outside of hunts.</p><h3>Behavior</h3><ul><li>Leviathan is also able to turn on/off lights switches outside of hunts.</li><li>Leviathan can also flick surrounding equipment. ( Laser projectors,EMF Reader,Spirit Box and more )</li></ul><h3>Strategy</h3><ul><li>The Leviathan is currently the only ghost capable of disabling light switches ( Not to be confused with Entity's flicking lights ) outside of a hunt. Be sure to keep note of your surroundings and keep an eye on light switches.</li><li>Remember that because both of the Leviathan's traits are abilities, it is possible that a Doppelganger can mimic one of them. To confirm that it is a Leviathan, both abilities must be present.</li><li>It is best to put a laser projector inside the ghost room and observe if it flickers to prove leviathan.</li><li>Leviathan's gender in the game is female,so ghost model that are female-only can show a hint about leviathan</li></ul><h3>Additional Info</h3><ul><li>Note that the power going out (broken fuse box) is not a part of the Leviathan's ability to disable lights.</li><li>Previously, Leviathan had the ability to throw multiple objects until it was given to the Ravager.</li></ul>",
   "tells": [
    {
     "c": "🟩",
     "t": "Apaga un interruptor de luz (no es parpadeo)."
    },
    {
     "c": "🟨",
     "t": "Parpadea el equipo."
    }
   ],
   "file": "LeviathanV10.png",
   "img": "img/ghosts/leviathan.webp"
  },
  {
   "id": "nightmare",
   "name": "Nightmare",
   "evidence": [
    "emf",
    "orb",
    "spiritbox"
   ],
   "traits": [
    {
     "kind": "str",
     "html": "Lowest cooldown between hunts in an unlit room",
     "es": "Tiene el menor tiempo de espera entre cazas en salas a oscuras."
    },
    {
     "kind": "str",
     "html": "Can cause hallucinations",
     "es": "Puede causar alucinaciones."
    },
    {
     "kind": "str",
     "html": "More likely to hunt in the dark",
     "es": "Es más propenso a cazar a oscuras."
    }
   ],
   "journal": "Nightmares, as the name suggests, commonly manifest themselves as bad dreams and are usually harmless, however particularly powerful nightmares can manifest themselves in the physical world, exhibiting much of the same behavior expected from an average ghost. <br>Nightmares can cause hallucinations. They hunt more often in the dark.",
   "body": "<p>Nightmare is one of the 27 ghosts in Demonology. This type of ghost can cause auditory hallucinations and will hunt more often in the absence of light.</p><h3>Behavior</h3><p>Nightmares can cause auditory hallucinations to hunters where sound effects will play (such as windows breaking or objects being thrown), but the corresponding actions didn't take place. This type of ghost also has a higher chance of hunting when the room they are currently in is dark.</p><h3>Hallucinations</h3><h3>Strategy</h3><ul><li>Since Nightmares are more likely to hunt in the dark, this will grant the hunters a bit of safety in a lit room. On the contrary, it'll likely be more difficult to observe their hunts.</li><li>In the dark, Nightmares only get an increased chance to hunt. Their hunts don't occur consistently (unlike Demon), nor does another hunt follow quickly right after (unlike Revenant).</li><li>If you suspect the ghost is a Nightmare, be silent and listen for auditory hallucinations. A common hallucination played is glass breaking, and a dead team member could be useful to scan the house for any broken glass/mirrors.</li><li>When you find auditory evidence, look around for if the event really happens to not confuse with other ghosts abilities (Example: Banshee's common glass breaking)</li></ul><h3>Additional Info</h3><ul><li>Nightmare is the first ghost type you encounter in the game as it's always guaranteed to be the ghost type in the Tutorial ''(though this may not be the case if you've skipped the Tutorial)''.</li></ul>",
   "tells": [
    {
     "c": "🟨",
     "t": "Alucinaciones: oyes cristales rotos que no existen."
    },
    {
     "c": "🟨",
     "t": "Caza más en la oscuridad; le afecta la luz."
    }
   ],
   "file": "Nightmare journal page updated.png",
   "img": "img/ghosts/nightmare.webp"
  },
  {
   "id": "oni",
   "name": "Oni",
   "evidence": [
    "freezing",
    "laser",
    "spiritbox"
   ],
   "traits": [
    {
     "kind": "str",
     "html": "Can sprint during hunts",
     "es": "Puede esprintar durante las cazas."
    },
    {
     "kind": "weak",
     "html": "Increased chance of ghost event",
     "es": "Mayor probabilidad de eventos y apariciones."
    }
   ],
   "journal": "Onis are a class of ghost believed to originate in Japan, but sightings have been reported all across the globe. They are known for manifesting often and having a terrifying physical appearance. <br>Onis sprint during hunts. They manifest more commonly than other ghosts.",
   "body": "<p>Oni is one of the 27 Ghosts in Demonology. This type of ghost is infamous for being the fastest ghost in the game where they passively sprint, making them extremely hard to outrun. Outside of hunts, they have a higher chance of showing themselves in a ghost event.</p><h3>Behavior</h3><p>The Oni moves at high speeds consistently, having the same speed as a sprinting player during a hunt. This allows it to close the distance between the target and itself very quickly, if not kill the target when they're close enough after their stamina runs out. Outside of hunts, the Oni has a higher chance of triggering manifestation ghost events (visibly appear in front of hunters for a few seconds).</p><h3>Strategy</h3><ul><li>Along with their high speeds, Onis have noticeably rapid footsteps. This audio cue is especially helpful when you cannot visibly see the ghost moving.</li><li>It's best to stay in a safe spot the entire hunt rather than trying to maneuver around them when the ghost is an Oni.</li><li>Otherwise, try to break line of sight with the ghost, conserve your stamina, and lure the ghost around furniture (ex: Couch) or a kitchen island. Don't engage in chase for too long though.</li><li>Conserve your stamina and use it to gain distance, be careful not to run out of stamina while being chased.</li><li>Due to Oni having a higher chance to manifest, this gives a greater opportunity to safely take a photo of the ghost with the Photo Camera without having to risk your life.</li><li>At Cafe, you can grab a Coffee cup and fill it with Mocha + Strawberry + Caramel in order to obtain \"Adrenaline Boost\". From your high speeds, you should be able to outrun any ghosts, including the Oni.</li><li>Oni consistently moves fast, unlike similar ghost types such as Wretch who requires low energy to be fast (and can be slowed down by consume Energy Drinks and Dullahan that only gets faster when a player is within line-of-sight (and their speed reset when LoS is broken).</li></ul><h3>Additional Info</h3><ul><li>Note that during hunts, the ghost flickering between visible and invisible is not an Oni sprinting, which hunters can be confused by. Sprinting is instead a noticeable increase in movement speed.</li><li>Projections from the Laser Projector are not manifestations that are referred to in Oni's journal page.</li><li>The word \"Oni\" (鬼) means \"demon\" in Japanese.</li><li>Manifestation means that the Oni's ghost events can happen more frequently, and the duration of said events may be slightly longer than other ghosts.</li></ul>",
   "tells": [
    {
     "c": "🟨",
     "t": "Muy rápido en caza; pasos agudos."
    },
    {
     "c": "🟨",
     "t": "Muchos eventos y apariciones."
    }
   ],
   "file": "Oni (v10).webp",
   "img": "img/ghosts/oni.webp"
  },
  {
   "id": "phantom",
   "name": "Phantom",
   "evidence": [
    "emf",
    "prints",
    "orb"
   ],
   "traits": [
    {
     "kind": "str",
     "html": "Remains invisible for longer periods when hunting",
     "es": "Permanece invisible más tiempo durante las cazas."
    },
    {
     "kind": "str",
     "html": "Faster while invisible",
     "es": "Es más rápido mientras es invisible."
    }
   ],
   "journal": "Phantoms are ethereal apparitions that manifest less frequently than similar ghosts. They are misattributed as \"shy\" and \"timid\", but can certainly be aggressive. They are commonly associated with and can be aggravated by intense emotions. <br>Phantoms blink slower during hunts, and move faster while invisible.",
   "body": "<p>Phantom is one of the 27 ghosts in Demonology. This type of ghost blinks between visible to invisible slower than other ghosts but is faster while they are invisible.</p><h3>Behavior</h3><p>Phantoms have a slower blinking pattern speed compared to other ghosts, meaning it has a longer invisibility time (and possibly a subtle extra visible time) that can throw you off guard when looping. Their speed will also increase during the time they are invisible.</p><h3>Strategy</h3><ul><li>Phantoms are deadly while invisible; rely on your heartbeat in order to tell the proximity between you and the ghost. Use your stamina in order to gain a safe distance.</li><li>Pay attention to its blinking patterns. If it becomes invisible for a longer duration of time, you will know it's a Phantom.</li><li>A way to differentiate between normal blinks and Phantom blinks are the quick succession of \"in-outs\" (visible-invisible). If the ghost doesn't have quick successions of in-outs, it's a Phantom, for instance:</li><li>A normal ghost blink pattern would have \"in-out...in-out-in-out-in-out...in-out...\". (bold texts are the quick blink successions)</li><li>A Phantom blink would have: \"In-out.........in-out..............in-out...........\".</li></ul><h3>Additional Info</h3><ul><li>Phantom's former inability to hunt larger groups was removed.</li></ul>",
   "tells": [
    {
     "c": "🟨",
     "t": "Parpadeo lento y constante."
    },
    {
     "c": "🟨",
     "t": "Más rápido mientras es invisible."
    }
   ],
   "file": "Phantom journal page updated2.png",
   "img": "img/ghosts/phantom.webp"
  },
  {
   "id": "ravager",
   "name": "Ravager",
   "evidence": [
    "emf",
    "inscription",
    "spiritbox"
   ],
   "traits": [
    {
     "kind": "str",
     "html": "Can throw multiple objects at once",
     "es": "Puede lanzar varios objetos a la vez."
    },
    {
     "kind": "weak",
     "html": "Can create a \"vortex\" capable of pulling nearby objects into a tornado",
     "es": "Puede crear un «vórtice» que arrastra objetos cercanos como un tornado."
    },
    {
     "kind": "weak",
     "html": "All ghost events will leave behind EMF level 5 evidence",
     "es": "Todos sus eventos dejan EMF Nivel 5."
    }
   ],
   "journal": "A Ravager is a violent manifestation that uses the environment as a weapon. Ravagers announce themselves through destruction. Overturned furniture, thrown objects, and sudden bursts of chaotic movement. Ravagers can throw multiple objects at once. All abilities leave EMF level 5.",
   "body": "<p>Ravager is one of the 27 Ghosts in Demonology. This type of ghost is able to manipulate their environment to their liking, being one of, if not the most destructive type of Ghost.</p><h3>Behaviour</h3><p>The Ravager can throw multiple objects. Any item thrown will be able to knock down nearby objects. In addition, they have a chance of creating a vortex during a hunt, pulling nearby objects into a tornado around themselves. However, the Ravager will always leave behind EMF level 5 evidence.</p><h3>Strategy</h3><ul><li>Because the Ravager's vortex is unique, hunters can observe whether the ghost is able to create said tornado.</li><li>If the ghost's abilities constantly leave behind EMF level 5 evidence, the ghost is likely a Ravager.</li><li>In a no-evidence run, if the EMF Reader still produces Level 5, the Ghost is a Ravager.</li></ul><h3>Additional Info</h3><ul><li>The Ravager was first teased on May 24th, 2026.</li><li>However, the Ravager was previously hinted at on the 21st of May.@askforheaven on Discord, May 21 2026 - \"</li></ul><p>''I wonder if they're giving [the Leviathan's] old trait to a new ghost or something...\"''</p><ul><li>The Ravager's vortex does not affect players directly.</li><li>The Ravager's ability to throw multiple objects previously belonged to the Leviathan.</li><li>The Ravager is considered to be a Poltergeist, according to the game.</li><li>If so, the Ravager (Poltergeist) was previously teased to Corporate Sponsors.</li></ul><p>@titsai on Discord, May 26 2026 - \"jk, it was in corporate sponsor leaks for v1.10.0\" in response to \"Since when was [Ravager] confirmed?\"</p>",
   "tells": [
    {
     "c": "🟩",
     "t": "Un evento (p. ej. luces) deja EMF 5."
    },
    {
     "c": "🟩",
     "t": "Vortex de objetos girando a su alrededor (1/3 de probabilidad)."
    },
    {
     "c": "🟨",
     "t": "Lanza varios objetos a la vez."
    }
   ],
   "file": "RavagerJournalEntry.png",
   "img": "img/ghosts/ravager.webp"
  },
  {
   "id": "revenant",
   "name": "Revenant",
   "evidence": [
    "emf",
    "freezing",
    "inscription"
   ],
   "traits": [
    {
     "kind": "str",
     "html": "Lower cooldown between hunts",
     "es": "Menor tiempo de espera entre cazas."
    },
    {
     "kind": "weak",
     "html": "Immediately stops hunting after killing a hunter",
     "es": "Termina la caza al instante en cuanto mata a un cazador."
    }
   ],
   "journal": "Revenants are highly vengeful, often drawing their strength not from fear, but from anger. They are relentless, hunting anyone they have the opportunity to. They are unstoppable when enraged. <br>Revenants have a low hunt cooldown. They will rest if they've killed someone.",
   "body": "<p>Revenant is one of the 27 ghosts in Demonology. This type of ghost excels in hunts where they hunt more often than other ghosts. However, their hunts can be immediately cut short upon killing someone.</p><h3>Behavior</h3><p>Revenants cause the cooldown between one hunt and another hunt to be shorter, allowing hunts to occur more often. These won't occur consistently, unlike a similar ghost type, the Demon. If they've successfully killed a hunter, the ghost hunt ends immediately.</p><h3>Strategy</h3><ul><li>Both of the Revenant's traits give away their identity without the use of evidence.</li><li>If you've noticed the ghost has been hunting extremely often (outside of Nightmare difficulty), there is a high chance that the ghost type is a Revenant. Same thing applies if you have more than one Cross and they burn one after the other quickly.</li><li>If a hunter met their demise and the ghost stops hunting immediately, you can discern that the ghost is a Revenant.</li><li>Unlike Demons who have a similar trait to the Revenant, this ghost type's hunt cooldown is simply short compared to Demon's back-to-back hunts.</li><li>Make sure to have a clear escape route to a safe spot at any given time.</li></ul><h3>Additional Info</h3><ul><li>Revenant's trait to stop hunting after killing someone will still override difficulty (ex: Nightmare) if that isn't allowed.</li></ul>",
   "tells": [
    {
     "c": "🟩",
     "t": "La caza termina en cuanto mata a alguien."
    },
    {
     "c": "🟨",
     "t": "Cooldown de caza muy bajo."
    }
   ],
   "file": "Revenant.png",
   "img": "img/ghosts/revenant.webp"
  },
  {
   "id": "shadow",
   "name": "Shadow",
   "evidence": [
    "emf",
    "inscription",
    "laser"
   ],
   "traits": [
    {
     "kind": "str",
     "html": "Does not alter temperatures much",
     "es": "Apenas altera la temperatura."
    },
    {
     "kind": "weak",
     "html": "Inactive in well-lit rooms",
     "es": "Está inactivo en salas bien iluminadas."
    },
    {
     "kind": "weak",
     "html": "Flashlights and lanterns can end its ghost events early",
     "es": "Las linternas y faroles cortan sus eventos antes de tiempo."
    }
   ],
   "journal": "Shadows are barely perceptible apparitions that rarely interact with their environment, preferring to reside calmly in the dark. They are shy, and tend to avoid people, though are known to be defensive of their favorite room. <br>Shadows barely alter \u00010\u0001 and lanterns can repel a \u00011\u0001",
   "body": "<p>Shadow is one of the 27 ghosts in Demonology. This type of ghost does not alter temperature very much, often having fairly high temperature readings. Their ghost activity can be hindered by any lights present in the room.</p><h3>Behavior</h3><p>Shadows passively make temperatures decrease much slower (by decimals) and barely alter them, causing temperatures to be fairly high and making finding the ghost room using the Thermometer more difficult. Shadows are also less likely to perform any form of ghost activity in well-lit rooms. If the lights are turned on in the room they're present in, the chance of ghost events (e.g. writing, appearing in projections, starting hunts, etc) are decreased.</p><p>Shining a Flashlight on a Shadow or holding a lit Lantern near it will end its ghost event early. Blacklights do not have this effect.</p><h3>Strategy</h3><ul><li>Keep in mind that hindering Shadows' ghost activity has both its pros and cons:</li><li>Lit rooms will help lessen ghost hunts, especially on more dangerous difficulties or when having low energy. Ensure the Fuse Box is turned on in order to be able to use the lights.</li><li>The downside is that all of Shadow's evidences rely on ghost actions; turning on lights will slightly hinder any evidence gain and leading to longer waiting. Unless evidence isn't a priority (such as Custom difficulty), it's better to keep rooms dark as long as you can survive the ghost hunts.</li><li>It's best to locate the ghost room or where the ghost currently is in to use the Thermometer to check room temperature differences. Shadows will cause the temperature to drop by Celsius per second, compared to normal ghosts that drops it by up to 0.15-0.2/s, with the coldest temperature in the house being at least above/around 10°C. Additionally, make sure to pay attention to the rate at which the temperature drops. The temperature will drop slower compared to other ghosts.</li><li>Besides the Thermometer, laser projections and LIDAR scans will help identify the ghost's location.</li><li>An alternative method, while risky, is to loop and manuever around the ghost during a hunt while holding a Thermometer. This guarantees you can observe how the temperature decreases, dropping only by 0.06-0.03°C per second IN THE CURRENT ROOM.</li><li>In 4.04x, Shadow will decrease the temperature in the current room it is in by 0.06-0.03c . Temperature changes of 0.07 and 0.08 mean that you are Outside of the room ghost is currently in. 0.07 and 0.08 are temperatures that ALL ghosts do</li></ul><h3>Additional Info</h3>",
   "tells": [
    {
     "c": "🟩",
     "t": "La temperatura salta > 0.1 °C de golpe → NO es Shadow."
    },
    {
     "c": "🟨",
     "t": "Poca actividad en salas iluminadas; la linterna corta sus eventos."
    }
   ],
   "file": "Shadow_journal_page_V1.15.1.png",
   "img": "img/ghosts/shadow.webp"
  },
  {
   "id": "siren",
   "name": "Siren",
   "evidence": [
    "emf",
    "spiritbox",
    "wither"
   ],
   "traits": [
    {
     "kind": "weak",
     "html": "Can produce a unique response through the Spirit Box",
     "es": "Puede dar una respuesta única por el Spirit Box."
    },
    {
     "kind": "str",
     "html": "Slows hunters within line of sight",
     "es": "Ralentiza a los cazadores que tiene a la vista."
    },
    {
     "kind": "weak",
     "html": "Responds to Spirit Box in a feminine voice",
     "es": "Responde al Spirit Box con voz femenina."
    }
   ],
   "journal": "Siren's are most known for their distinct singing voice which they commonly use to lure sailors to their demise, though they have also been seen roaming far away from the ocean. <br>Keep an ear out for their distinct singing voice that you can hear through the spirit box. <br>Sirens slow players they see while hunting. They always respond in a female voice.",
   "body": "<p>Siren is one of the 27 ghosts in Demonology. This type of ghost can hinder hunters' movement during hunts, and can uniquely hum in response to a Spirit Box query.</p><h3>Behavior</h3><p>During hunts, any hunters within the Siren's line of sight will have their movement speed decreased, allowing the Siren to catch up easier. Otherwise, when using the Spirit Box, it will always respond in a feminine voice. Uniquely, there is a chance that it will hum in response to a question.</p><h3>Strategy</h3><ul><li>It's a good idea to conserve and use stamina wisely while being chased by a Siren in the event that if they catch up, you can use stamina to gain some distance.</li><li>To confirm the ghost's identity as a Siren, keep using the Spirit Box until you hear an echoing melody. This would be displayed as - HUMMING - in red text on the bottom.</li></ul><h3>Additional Info</h3><ul><li>Siren is the only ghost so far that has a unique sound effect for certain items.</li><li>Alongside having a feminine voice, Sirens will always have a female ghost model (ex: Abaddon, Leech, Watcher, Rattle). This is the same for Keres.</li><li>The Siren's humming may have been inspired by a fan-made concept of the Poltergeist.</li></ul><p>@gillitofire192 on Discord, May 18 2018 - \"GHOST IDEA!!\" https://discord.com/channels/1291235059835080805/1505784847304757388/1505784847304757388</p>",
   "tells": [
    {
     "c": "🟩",
     "t": "Modelo y voz femeninos."
    },
    {
     "c": "🟨",
     "t": "Responde \"-HUMMING-\" en el Spirit Box."
    },
    {
     "c": "🟨",
     "t": "Ralentiza a quien tiene a la vista."
    }
   ],
   "file": "Siren.png",
   "img": "img/ghosts/siren.webp"
  },
  {
   "id": "specter",
   "name": "Specter",
   "evidence": [
    "emf",
    "freezing",
    "laser"
   ],
   "traits": [
    {
     "kind": "str",
     "html": "Can turn off equipment in its favorite room",
     "es": "Puede apagar el equipo en su sala favorita."
    },
    {
     "kind": "str",
     "html": "More likely to throw objects",
     "es": "Lanza objetos con más frecuencia."
    },
    {
     "kind": "str",
     "html": "Moves faster near its favorite room",
     "es": "Se mueve más rápido cerca de su sala favorita."
    }
   ],
   "journal": "Specters are strongly bound to their favorite room. When in the same room as one, many say they feel an ominous sense of unease. Specters are known for their profound control over their environment. <br>Specters move \u00010\u0001 their favorite room. \u00011\u0001 off equipment there.",
   "body": "<p>Specter is one of the 27 ghosts in Demonology. This type of ghost has a strong connection to its favorite room, where it moves faster and can turn off equipment. It can also roam outside of it. Similar to Ravagers, it's more likely to throw objects.</p><h3>Behavior</h3><p>While Specters lack hunting abilities, they are more active outside of a hunt and throw items more frequently than the majority of the ghosts. This trait can be confused with Ravager's trait to throw multiple objects, but Specters only grant a higher chance of throwing items but only do so one at a time. Specters can roam outside of their favorite room.</p><p>Specters move faster when they are near their favorite room, and can turn off equipment left in there.</p><h3>Strategy</h3><ul><li>Specters are more likely to throw objects, so expect to witness a lot of objects being thrown when in the same room as one.</li><li>If a ghost's footsteps sound like those of a Phantom during a hunt, but it does not blink slowly, it is most likely a Specter.</li></ul>",
   "tells": [
    {
     "c": "🟩",
     "t": "Sal perturbada en varias salas seguidas → NO es Specter."
    },
    {
     "c": "🟨",
     "t": "Lanza objetos a menudo; más rápido cerca de su sala."
    }
   ],
   "file": "Specter_journal_page_V1.15.1.png",
   "img": "img/ghosts/specter.webp"
  },
  {
   "id": "spirit",
   "name": "Spirit",
   "evidence": [
    "inscription",
    "prints",
    "spiritbox"
   ],
   "traits": [
    {
     "kind": "weak",
     "html": "Can alter flame colors",
     "es": "Puede cambiar el color de las llamas (azul)."
    }
   ],
   "journal": "Spirits are a manifestation of the souls of the deceased. They are able to project in the physical world and have been observed to manipulate electronic frequencies. They are often eager to communicate with the living, and are generally considered harmless. <br>Spirits have no documented strengths. They can alter the flame color of candles.",
   "body": "<p>Spirit is one of the 27 ghosts in Demonology. This type of ghost can change the flame color of candles to negate their reduction of passive lower energy drain.</p><h3>Behavior</h3><p>Spirits, like other ghosts, can still hunt and kill players. They have no notable strengths or weaknesses, but can alter lit candles. For example, the ghost might interact with the lit lantern and change the flame color into blue (close to white). Keep it in mind that candles affected by Spirit's ability will remain as the same color for the entire job, even when blown out and re-lit. On top of this, upon being summoned via a Summoning Circle, Spirits will cause the flames to appear to be blue as well. Upon the Holy Oil igniting during a hunt, the flame will also become Blue like the lantern and candles.</p><h3>Strategy</h3><ul><li>Bring a Lighter in order to light up candles around the site. Some sites, such as Lincoln Street, have naturally occurring lighters, however it is recommended to bring one due to its cheap price, nevertheless.</li><li>It is recommended to bring a Lantern along, as Spirits can also change the flame color of lanterns, in case the ghost's favorite room does not have any candles. Sites such as Lilim Lane naturally spawn lanterns.</li><li>Drink Energy Drinks to keep your energy high. The Spirit's ability will also negate a candle's reduction of passive energy drain.</li><li>Holy Oil will become blue upon the start of a hunt if it is a Spirit.</li></ul><h3>Additional Info</h3><ul><li>Alongside Wraiths, Spirits are one of the only ghosts who have an ability which helps them drain energy from players.</li><li>The Spirit and the Leviathan have the least amount of design changes for their journal illustrations.</li><li>If the player has the Divine Elixir Holy Oil, the Spirit will turn its flame purple instead blue.</li></ul>",
   "tells": [
    {
     "c": "🟨",
     "t": "La llama de una vela o del aceite se vuelve azul."
    },
    {
     "c": "🟩",
     "t": "Azul + Doppelganger descartado = Spirit."
    }
   ],
   "file": "Spirit journal page updated.png",
   "img": "img/ghosts/spirit.webp"
  },
  {
   "id": "umbra",
   "name": "Umbra",
   "evidence": [
    "prints",
    "orb",
    "laser"
   ],
   "traits": [
    {
     "kind": "str",
     "html": "Lacks footsteps sounds",
     "es": "No hace ruido de pasos."
    },
    {
     "kind": "weak",
     "html": "Speed slows down in lit rooms",
     "es": "Se ralentiza en salas iluminadas."
    }
   ],
   "journal": "The namesake of the Umbra Board, Umbras are elusive, shadowy apparitions born from fear. As they weigh as much as shadow, they make no sound when walking. Their presence is often said to be deeply unsettling. <br>Umbras do not make footstep sounds. They move slower in lit rooms.",
   "body": "<p>Umbra is one of the 27 ghosts in Demonology. This type of ghost lacks footfalls while hunting, but in turn, moving through lit rooms slows them down.</p><h3>Behavior</h3><p>Umbras' strengths and weaknesses only show during ghost hunts and do not behave any different compared to other ghosts outside of hunts. While hunting, no footsteps can be heard when an Umbra moves around. However, Umbras slow down in lit rooms.</p><h3>Strategy</h3><ul><li>Umbras are the only ghost so far who do not make footstep sounds, making their identity obvious. This trait differentiates the Umbra from ghosts that shares at least two evidences with the Umbra such as Banshee, Entity, Leviathan, Phantom or The Wisp and Wretch.</li><li>Triggering hunts on purpose via Cursed Objects can help check for footsteps early or tell the Umbra apart from the ghosts aforementioned.</li><li>Hunters must rely on their heartbeat to know if the Umbra is close to them.</li><li>Have areas that ghosts pass through often during hunts (ex: hallways, the ghost room) lit.</li><li>When the ghost begins hunting, try to stay silent to check if you can hear the ghost's footsteps.</li></ul><h3>Additional Info</h3><ul><li>The word \"umbra\" means shade or shadow, derived from the Latin noun of the same name.</li><li>The lore behind why the Umbra lack footfalls has been changed multiple times since the game's release. Currently, it is because the Umbra weighs as much as a shadow, but this wouldn't explain why the Shadow still retains footfalls.</li></ul>",
   "tells": [
    {
     "c": "🟩",
     "t": "No hace pasos audibles."
    },
    {
     "c": "🟨",
     "t": "Más lento en salas iluminadas."
    }
   ],
   "file": "UmbraV3.png",
   "img": "img/ghosts/umbra.webp"
  },
  {
   "id": "vesper",
   "name": "Vesper",
   "evidence": [
    "inscription",
    "prints",
    "wither"
   ],
   "traits": [
    {
     "kind": "str",
     "html": "Echolocation",
     "es": "Ecolocalización: se guía por el sonido (oye a través de paredes)."
    },
    {
     "kind": "weak",
     "html": "Lacks ocular vision",
     "es": "Es ciego: no ve, solo oye."
    }
   ],
   "journal": "Vespers are the malignant lingering souls of creatures living in complete darkness. They've evolved to rely solely on their auditory senses, a sort of echolocation, making them adept hunters despite lacking ocular vision of any kind. Vespers rely solely on sound to hunt. They can track through walls.",
   "body": "<p>Vesper is one of the 27 ghosts in Demonology. This type of ghost has exceptional hearing and can track players by the sounds they make, even through walls.</p><h3>Behavior</h3><p>The Vesper behaves uniquely compared to other ghost types as it is blind and solely relies on echolocation. If a hunter or an Equipment makes a sound anywhere on the map, the Vesper will immediately move to that location, regardless of walls or whether the two are in different rooms.</p><h3>Strategy</h3><ul><li>If Hunters stands still during a Hunt, they will be immune from being attacked and ignored as the Vesper relies on echolocation.</li><li>If you do make a sound, the ghost will target you. Prepare to retreat to a closet or loop the ghost. You are no longer immune, even if you stand still again.</li><li>Avoid holding an equipment that makes sounds (such as the Spirit Box and EMF Reader), this will also lead the ghost to target you.</li></ul><h3>Additional Info</h3><ul><li>The Vesper was first mentioned in a Livestream. However, it was not officially teased until Testing, unlike the Ravager.</li></ul><p>@Nathanatitgo2 on Discord, May 26 2026 - \"It was shown in the livestream\".</p><ul><li>During testing, the Vesper was able to kill hunters inside a closet if they detect sounds inside. This was changed before release after the majority disapproved, as reflected in a feedback poll.</li><li>The Vesper's Journal Entry mentions selection pressure, a prominent theory in evolutionary biology first proposed by Jean-Baptiste Lamarck. The Vesper is therefore the only Ghost that undergoes evolution, similarly to an organism, despite being non-living.</li><li>Vesper and Aswang are the only ghosts that have both Inscription and Wither Evidence. Make sure to double-check for Prints and/or EMF Level 5 before making your guess.</li></ul>",
   "tells": [
    {
     "c": "🟨",
     "t": "Quieto y en silencio y no te encuentra."
    },
    {
     "c": "🟨",
     "t": "Es ciego: se guía por sonido y oye a través de paredes."
    }
   ],
   "file": "Vesper.webp",
   "img": "img/ghosts/vesper.webp"
  },
  {
   "id": "vex",
   "name": "Vex",
   "evidence": [
    "freezing",
    "orb",
    "wither"
   ],
   "traits": [
    {
     "kind": "weak",
     "html": "Can walk through walls",
     "es": "Puede atravesar paredes."
    },
    {
     "kind": "weak",
     "html": "Invisible on LIDAR Scans",
     "es": "No aparece en el LIDAR."
    }
   ],
   "journal": "A vex, while not a ghost in the traditional sense, is a presence that acts as the physical embodiment of anger and displeasure. They do not occupy the physical space in the same way we'd expect from other ghosts.",
   "body": "<p>Vex is one of the 27 ghosts in Demonology. This type of \"ghost\" will be fully invisible in LIDAR maps and can passively walk through walls.</p><h3>Behavior</h3><p>Using a LIDAR Scanner to locate a Vex will be ineffective as the ghost will be invisible (no red dots or dots around the ghost) to any scans. While hunting or roaming, Vexes passively ignores walls and can walk through them, especially when getting to their target, but they can't go through furniture.</p><h3>Strategy</h3><ul><li>Use the LIDAR Scanner in the ghost room and other adjacent rooms to check if the ghost's presence is detected. If there are no signs of red dots, the ghost is likely a Vex. The opposite can be used to exclude the Vex among the other ghost types.</li><li>Vexes will often cut through corners while roaming aimlessly, which quickly exposes their identity.</li><li>Although Vexes can ignore walls, they cannot walk through Holy Oil.</li></ul><h3>Additional Info</h3>",
   "tells": [
    {
     "c": "🟩",
     "t": "No aparece en el LIDAR."
    },
    {
     "c": "🟩",
     "t": "Atraviesa paredes (y no sale en LIDAR)."
    }
   ],
   "file": "Vex.png",
   "img": "img/ghosts/vex.webp"
  },
  {
   "id": "the-wisp",
   "name": "The Wisp",
   "evidence": [
    "orb",
    "laser",
    "wither"
   ],
   "traits": [
    {
     "kind": "str",
     "html": "Immune to and can walk through lines of fire",
     "es": "Es inmune al aceite encendido y lo atraviesa sin quemarse."
    },
    {
     "kind": "weak",
     "html": "Can light Candles",
     "es": "Puede encender velas."
    },
    {
     "kind": "weak",
     "html": "They can only start a hunt in their favorite room",
     "es": "Solo puede iniciar una caza si estás en su sala favorita."
    }
   ],
   "journal": "A Will-o-the-Wisp, commonly known as The Wisp or just \"Wisp\" is a spirit that typically haunts swamps, but have recently been observed invading homes and other buildings. They have a particular affinity for fire.",
   "body": "<p>The Wisp is one of the 27 ghosts in Demonology. This type of ghost has a strong bond with fire as they are able to walk through lines of fire and light Candles, but are unable to blow them , they can only start a hunt in their favorite room.</p><h3>Behavior</h3><p>As stated above, they are able to passively walk through any ignited lines of fire from the Holy Oil. However, they will visibly be set on fire afterwards. Wisps will always start hunts in their favorite room but aren't bonded to it as they can roam around, unlike the Specter. They have a secret trait of being able to light Candles, and Lanterns and are unable to blow Candles unshown in the journal@askforheaven on Discord, August 28 2025 - \"No, [the Wisp's ability to light candles] wasn't replaced, it was turned into a hidden trait.\"  .</p><h3>Strategy</h3><ul><li>This ghost will teleport to the Ghost room once it starts a hunt, unlike Entity, that can teleport to any room into the Job site. Observe if it suddenly disappears when a hunt starts and if the hunt always starts in the Ghost room.</li><li>Since The Wisp can only start hunts in the ghost room, it's best to place Holy Oil on the doorway in the ghost room in order to confirm its ability. If they end up at the outside of the ghost room while the fire is ignited or can be seen on fire, then it can be certain that it is a Wisp. Remember the ignited fire will not protect you.</li><li>While The Wisp and Specter are similar, Wisps may roam outside of the ghost room then teleport back for hunts while Specters do not roam at all (can be seen standing still). Use the Laser Projector (as both ghosts have this evidence) or LIDAR Scanner to uncover the ghost's location.</li><li>When The Wisp walks through the Holy Oil they will be set on fire and easily visible, allowing Hunters to easily track its movement.</li><li>If a candle lights by itself, the Ghost may be a Wisp.</li></ul><h3>Additional Info</h3><ul><li>The Wisp originally had a strength to \"overcharge\" electronic equipment, making said equipment permanently malfunction and become unable to produce results. This strength was revealed with The Wisp and Siren's sneak peak, but removed before being developed into the game due to the creator being displeased with how it was presented.</li></ul>",
   "tells": [
    {
     "c": "🟩",
     "t": "Cruza el aceite encendido y se quema."
    },
    {
     "c": "🟨",
     "t": "Enciende velas él solo."
    },
    {
     "c": "🟨",
     "t": "Solo puede empezar una caza si estás en su sala favorita."
    }
   ],
   "file": "Wisp updated page.png",
   "img": "img/ghosts/the-wisp.webp"
  },
  {
   "id": "wraith",
   "name": "Wraith",
   "evidence": [
    "emf",
    "laser",
    "spiritbox"
   ],
   "traits": [
    {
     "kind": "str",
     "html": "Depletes hunters' energies by 0.2-0.4% per second",
     "es": "Drena la energía de los cazadores entre 0,2 y 0,4 % por segundo."
    },
    {
     "kind": "weak",
     "html": "Never step line of salt",
     "es": "Nunca pisa la sal (la atraviesa sin perturbarla)."
    }
   ],
   "journal": "Wraiths are malevolent, shadowy, apparitions, noted for their profound aggression. They are known to inflict an impending sense of doom on people around them. Be weary when interacting with a Wraith in any capacity. <br>Wraiths quickly deplete energy from hunters. They refuse to step in lines of salt.",
   "body": "<p>Wraith is one of the 27 ghosts in Demonology. This type of ghost lowers energy and starts hunts earlier. However, they are easy to identify when they proceed to cross over salt and the line isn't disturbed.</p><h3>Behavior</h3><p>Being in a site haunted by a Wraith lowers hunters' energies faster than any other ghosts, resulting in hunts starting earlier than normal. Although, when a Wraith steps on a line of salt on the ground, it will not disturb it.</p><h3>Strategy</h3><ul><li>Leave lines of salt at areas that the Wraith is more likely to walk on (ex: in the Ghost Room, hallways, or at doorways). Check to see if the salt has been disturbed after a hunt.</li><li>Drink Energy Drinks to keep your energy high. Use an Energy Watch if you need an easier way to keep track of your energy or check the Energy Monitor at Base Camp.</li><li>Bringing a Lantern can help counter the rapid energy drain from its trait.</li></ul><h3>Additional Info</h3><ul><li>Note that lines of salt do not prevent Wraiths being able to cross them during hunts, not in the way how Holy Oil works on ghosts. Wraiths can in fact cross the salt, but they simply do not disturb it.</li><li>Alongside Spirits, Wraiths are one of the only ghosts who have a strength that helps them drain energy from players.</li><li>It's best to hold off on using Cursed Objects (such as the Haunted Mirror, Music Box or Umbra Board) since it can deplete your energy faster, which can be confused with the Wraith's strength.</li></ul>",
   "tells": [
    {
     "c": "🟩",
     "t": "Atraviesa la sal sin perturbarla."
    },
    {
     "c": "🟨",
     "t": "Drena energía muy rápido (~0.2–0.4 %/s)."
    }
   ],
   "file": "Wraith journal page updated.png",
   "img": "img/ghosts/wraith.webp"
  },
  {
   "id": "wretch",
   "name": "Wretch",
   "evidence": [
    "inscription",
    "orb",
    "laser"
   ],
   "traits": [
    {
     "kind": "str",
     "html": "Can begin to sprint as average energy lowers",
     "es": "Empieza a esprintar a medida que baja la energía media."
    },
    {
     "kind": "weak",
     "html": "Won't start a hunt near a lit flame",
     "es": "No inicia una caza cerca de una llama encendida."
    }
   ],
   "journal": "Wretches are horribly malformed creatures, less ghost and more monster caricature. Wretches are incredibly afraid of fire, making candles and lanterns good tools for fending them off - still, it is best to be cautious. <br>Wretches won't start a hunt near a lit flame. They move faster as average sanity lowers.",
   "body": "<p>Wretch is one of the 27 ghosts in Demonology. This type of ghost becomes faster when the energy of the hunters around them starts decreasing, making them very dangerous in hunts. However, Wretches will not start hunts near any present flames on things such as candles or lanterns.</p><h3>Behavior</h3><p>Wretches hunt just like other ghost types, only they won't start a hunt near any lit flames; they may move away and start a hunt from there. But as time goes on, the average hunters' energies will naturally decrease and in turn strengthen the Wretch to increase in speed.</p><h3>Strategy</h3><ul><li>Candles are likely to be interacted and extinguished by the ghost, so make sure to bring one or more lighters (in case one runs out) to keep out Wretches. Candles also slow down energy drain while being near one.</li><li>Lanterns also serve a similar purpose.</li><li>Drink Energy Drinks to keep your energy high to reduce Wretches speed increase. Use an Energy Watch if you need an easier way to keep track of your energy or check the Energy Monitor at Base Camp.</li><li>Note that Wretches can roam out of rooms and start hunts outside of where flames can be. It'd be best to light up multiple candles if possible (especially on sites like Lilim Lane) if you are still preventing a hunt, or use a Cross.</li><li>Despite the Wretch and Oni’s footsteps being mainly at the same speed, take note that if the average energy drops below 30%, Wretch’s footsteps will sound faster. (It's recommended to listen closely for its footsteps behind the cover of the Holy Oil.)</li><li>In addition, the Wretch will cause the floor to creak. The Wretches creaking is distinct from the Oni's, which is longer and quieter.</li></ul><h3>Additional Info</h3><ul><li>In Nightmare Difficulty, its higher rate of extinguishing lit flames is not reliable as ghost interactions increase, thus it is advised to instead collect evidence.</li></ul>",
   "tells": [
    {
     "c": "🟩",
     "t": "Una caza empieza junto a una vela encendida → NO es Wretch."
    },
    {
     "c": "🟨",
     "t": "Acelera según baja la energía media; pasos como un sprint normal."
    }
   ],
   "file": "WretchJournalPage.png",
   "img": "img/ghosts/wretch.webp"
  }
 ],
 "equipment": [
  {
   "id": "blacklight",
   "name": "Blacklight",
   "price": "Free (Additional: $15)",
   "level": 0,
   "starter": true,
   "maxAmount": "2",
   "uses": "Infinite",
   "evidence": "Prints",
   "quote": "Blacklights emit ultraviolet radiation that enables us to see things that are otherwise imperceptible to the naked eye. Shine the blacklight on surfaces - especially doors - to check for handprints, fingerprints, or footprints. These are considered \"Prints\" evidence[.] When a ghost steps through a salt pile, if it has Prints evidence, it is guaranteed to leave a footprint behind. This is a way to prove or disprove Prints evidence.",
   "desc": "Revela huellas dactilares y pisadas. Úsala tras perturbar la sal.",
   "body": "<p>A Blacklight is a piece of Starter Equipment in Demonology that is provided in every job for free with additional duplicates costing $15. The Blacklight is used to detect ultraviolet evidence, such as Prints.</p><h3>Gameplay</h3><p>When turned on, the Blacklight will project an ultraviolet light source, which is used to scan for handprints, fingerprints and footprints left by ghosts with the Prints evidence. Handprints and fingerprints can be found on certain surfaces such as doors, light switches, furniture and walls. After a while, prints will disappear. It will also continue to illuminate if it rests in your inventory or if it was dropped, as long as it's turned on.</p><h3>Strategy</h3><ul><li>When a ghost steps in salt and they have the Handprint evidence, they are guaranteed to leave a footprint behind. This is a great way to disprove this piece of evidence.</li><li>When a ghost interacts with a door and they have the Handprint evidence, they are guaranteed to leave a handprint or fingerprint behind. This is another great way to disprove this piece of evidence.</li><li>The Blacklight is an electronic device, meaning it will malfunction and constantly be turned on/off when the ghost is nearby during a hunt, players can utilize this to determine whether the ghost is a Ghoul or not.</li></ul><h3>Skins</h3><h3>Additional Info</h3><ul><li>On Hard difficulty and below, all prints disappear after 2 minutes. However, on Nightmare difficulty, they fade away after just 1 minute.</li><li>The Blacklight can still take effect when shone through a window.</li><li>Although the Blacklight is a type of flashlight, it can still work regardless if the \"Broken Flashlights\" is enabled on Custom difficulty.</li></ul>",
   "file": "Blacklight.png",
   "img": "img/equipment/blacklight.webp"
  },
  {
   "id": "emf-reader",
   "name": "EMF Reader",
   "price": "Free (Additional: $20)",
   "level": 0,
   "starter": true,
   "maxAmount": "2",
   "uses": "Infinite",
   "evidence": "EMF Level 5",
   "quote": "The EMF Reader is a tool used to track ghost activity. Anytime a ghost performs an actions, it gives off an electromagnetic frequency. If all 5 indicator lights turn on, this can be logged as a piece of evidence - \"EMF Level 5\". If less than 5 turn on, this represents a specific type of activity.<br>EMF sources have a 'Max Strength' reading, but are primarily based on your proximity to the source.<br>All ghosts will cause the EMF Reader to malfunction during a hunt, giving inaccurate and wildly random readings.",
   "desc": "Mide la actividad electromagnética. 5 luces rojas = evidencia EMF Level 5.",
   "body": "<p>An EMF Reader is a piece of Starter Equipment that is provided in every job for free with additional duplicates costing $20. The EMF Reader is used to detect electromagnetic frequencies, such as EMF Level 5.</p><h3>Gameplay</h3><p>When turned on, an EMF Reader will default to a Level 1 reading. The EMF Reader glows the color of its current reading, shakes harder the higher the reading is, and squeals at Level 5. If the EMF Reader is closer to the source of activity, often located in the ghost room, the reader can display the maximum strength of the reading. The EMF Reader can work while being held or dropped. Although, alongside other electronics, the EMF Reader will go berserk and display random numbers during hunts. Readings may be unreliable when the ghost is near, unless the EMF Reader displays a Level 5 reading as a result of the ghost throwing an object during the hunt, which is counted as \"EMF Level 5\" evidence.</p><p>Below is the maximum strength of readings based on a specific type of ghost activity corresponding to its level.</p><h3>Strategy</h3><ul><li>Ghost Events and Ghost Writing have a higher chance of causing EMF Level 5.</li></ul><ul><li>It may be good to note that Level 4 EMF can be produced from flickering lights, including if the Ghost is flickering the lights of the Ghost Room.</li><li>EMF Level 5 has a chance to occur every time the ghost throws an object during a hunt. This is an easy way to find the evidence.</li></ul><h3>Skins</h3><h3>Additional Info</h3><ul><li>Unlike the other electronic equipment, the EMF Reader still malfunctions near a Ghoul due the equipment being unable to be turned off unless done so manually.</li></ul>",
   "file": "EMFReader.png",
   "img": "img/equipment/emf-reader.webp"
  },
  {
   "id": "flashlight",
   "name": "Flashlight",
   "price": "Free (Additional: $10)",
   "level": 0,
   "starter": true,
   "maxAmount": "4",
   "uses": "Infinite",
   "evidence": "N/A",
   "quote": "A trusty beacon of light to help you get through your darkest days.",
   "desc": "Linterna básica. En 4x suelen estar rotas o limitadas.",
   "body": "<p>A Flashlight is a piece of Equipment in Demonology that is provided in every job for free with additional duplicates costing $10. The Flashlight provides illumination for the holder. This equipment does not yield any evidence.</p><h3>Gameplay</h3><p>Turning on the flashlight allows a beam of light that only illuminates the area it is pointed to. It will also continue to illuminate if it rests in your inventory or if it was dropped, as long as it's turned on.</p><p>The flashlight only illuminates in the default white color; the color can be changed in the game settings at the Lobby if you own the VIP Gamepass. This is only reserved for the VIP Gamepass owner and the color will change depending on the holder.</p><h3>Strategy</h3><ul><li>Since having the Flashlight in your inventory while turned on gives illumination, this allows room for other equipment that need to be held, use that to your advantage! (ex: Thermometer, EMF Reader, Spirit Box)</li><li>If there aren't any flashlights available, the Lantern, Video Camera, or the Laser Projector are also other equipment alternatives for illumination.</li><li>You may also turn on light switches if the fuse box has been powered on, just make sure to turn them off as you leave a room in order to not overload the power.</li></ul><h3>Skins</h3><h3>Additional Info</h3><ul><li>Flashlight is the only Starter Equipment that does not yield any evidence.</li><li>The Flashlight was the first piece of equipment to have a skin which affects gameplay, that being the BIG FLASHLIGHT skin, which provides a higher level of light.</li></ul>",
   "file": "Flashlight.png",
   "img": "img/equipment/flashlight.webp"
  },
  {
   "id": "flower-pot",
   "name": "Flower Pot",
   "price": "Free (Additional: $20)",
   "level": 0,
   "starter": true,
   "maxAmount": "2",
   "uses": "1",
   "evidence": "Wither",
   "quote": "Flowers are our tool for procuring Wither evidence, by observing wilting or dead flowers. If a ghost interacts with a flower pot and the flowers will wilt and die, this means the ghost has \"Wither\" evidence. Outside of Flowers, a way to find Wither evidence is by noticing metal rusting, or paintings being distorted on the walls - but make sure you observe the change.",
   "desc": "Maceta pasiva: si el fantasma tiene Wither, la planta se marchita.",
   "body": "<p>A Flower Pot (simply referred to as flowers) is a piece of Starter Equipment that is provided in every job for free with additional duplicates costing $20. The Flower Pot is used to discover Wither evidence.</p><h3>Gameplay</h3><p>When a flower pot is placed in the ghost's favorite room, there's a chance that a ghost possessing the Wither evidence interacts with the flowers then cause it to wilt and die. How long this may take is purely random.</p><h3>Strategy</h3><ul><li>Place the flower pot in the ghost's favorite room in order to test for evidence.</li><li>Despite this, the Wither evidence can be discovered without the Flower Pot. After a certain amount of time, the site starts to decay where there is rust on metal and distorted paintings. This can be used to confirm or deny the Wither evidence.</li></ul><h3>Skins</h3><h3>Additional Info</h3><ul><li>Flower Pots and Lighters can change their cosmetic appearance without the use of a skin. The color of the flowers, alongside the color of the flower pot are randomly generated at the beginning of each game.</li><li>The Aquarium flower pot skin, animated by Steven_Spectacle (@stevenspectacle) was teased in a May 16th teaser.</li></ul>",
   "file": "FlowerPot.png",
   "img": "img/equipment/flower-pot.webp"
  },
  {
   "id": "laser-projector",
   "name": "Laser Projector",
   "price": "Free (Additional: $25)",
   "level": 0,
   "starter": true,
   "maxAmount": "2",
   "uses": "Infinite",
   "evidence": "Laser Projector",
   "quote": "Laser Projectors contain a bright light emitting diode that is passed through a cover to project a number of dots on the surrounding area. If a ghost becomes slightly opaque when passing through the light of a laser projector, you can mark this as \"Laser Projector\" evidence. Ghosts with Laser Projector evidence occasionally enter into a form that makes them visible to Laser Projectors. Be careful not to confuse ghost events with Laser Projector evidence.",
   "desc": "Proyecta láseres verdes; si el fantasma los cruza, deja una silueta visible (evidencia Laser).",
   "body": "<p>A Laser Projector is a piece of Equipment in Demonology that is provided in every job for free with additional duplicates costing $25. The Laser Projector can project dots of light, allowing things that are unseen to be seen such as ghosts with the Laser Projector evidence.</p><h3>Gameplay</h3><p>When turned on, the projector will display multiple green dots and illuminate areas where the dots are present. This equipment does not need to be held and can be dropped, as long as it's turned on. If the ghost has Laser Projector evidence, it has a chance to reveal a translucent version of the model when within the projector's radius, proving the evidence. This can be confused with similar ghost events such as the ghost appearing nearby and screaming at a hunter, but ghost projections do not emit sounds.</p><h3>Strategy</h3><ul><li>Ghosts will often stay by or return to their ghost room. This is a good place to leave the projector, though keep in mind that the ghost can roam around and not be present.</li><li>Laser Projections of the ghost is audibly signaled as an EMF 2 Reading if the EMF Reader is nearby. This helps as an audio indicator to check for a projection so that you won't miss it.</li></ul><h3>Skins</h3><h3>Additional Info</h3><ul><li>On lower graphics, the Laser Projector does not display the circular dots, rather, it looks more like its emitting green light. This can technically be used as a good light source.</li><li>The Disco Ball Skin displays the ghost dancing instead of their default idle.</li><li>The Laser Projector is one of two passive equipment that must be turned on to gather evidence, with the other being the Video Camera.</li></ul>",
   "file": "LaserProjector.png",
   "img": "img/equipment/laser-projector.webp"
  },
  {
   "id": "spirit-book",
   "name": "Spirit Book",
   "price": "Free (Additional: $20)",
   "level": 0,
   "starter": true,
   "maxAmount": "2",
   "uses": "1",
   "evidence": "Inscription",
   "quote": "Spirit Books are special journals that the ghost is able to interact with, writing various messages to communicate. If the ghost chooses to write in the book, it will pick up the pencil and scribble a message on the pages. You can mark this as \"Inscription\" evidence. Ghosts don't always write in the Spirit Book instantly - make sure you place the book near the ghost and be patient. If a ghost throws a book outside of a hunt, this disproves Inscription evidence.",
   "desc": "Libro pasivo: si el fantasma escribe en él, evidencia Inscription.",
   "body": "<p>A Spirit Book is a piece of Starter Equipment that is provided in every job for free with additional duplicates costing $20. The Spirit Book is used to discover Inscription evidence.</p><h3>Gameplay</h3><p>When a Spirit Book is placed in the Ghost Room, as long as the ghost possesses the Inscription evidence, the ghost may write in the book.</p><p>To use the book, simply place the book on the ground, similar to other passive equipment; the ghost may write in it via chance.</p><h3>Strategy</h3><ul><li>If the ghost throws the Spirit Book outside of a hunt, this means the ghost CANNOT write in it, thus disproving ghost writing evidence.</li></ul><h3>Skins</h3><h3>Additional Info</h3><ul><li>The writing in the spirit book is random, cycling between, \"GET OUT OF MY HOUSE\", \"WHO ARE YOU?\", \"DO YOU SEE ME NOW?\", \"YOU DONT BELONG HERE\", and \"WHY ARE YOU HERE?\" for each page.</li><li>When the ghost writes on the Easel skin, the \"writing\" instead features the 5 contest winners' art submissions. These artists include:</li><li>@LastbraincellUvO</li><li>@Windaroon</li><li>@forever_walk</li><li>@CutesieKitty426</li><li>@coolpaotato_17</li></ul>",
   "file": "SpiritBook.png",
   "img": "img/equipment/spirit-book.webp"
  },
  {
   "id": "spirit-box",
   "name": "Spirit Box",
   "price": "Free (Additional: $20)",
   "level": 0,
   "starter": true,
   "maxAmount": "2",
   "uses": "Infinite",
   "evidence": "Spirit Box",
   "quote": "A Spirit Box is a device that allows ghosts to combine different radio frequencies to produce a vocal response to a question. When the red light turns on, the spirit box has heard your question. When the ghost responds, you will hear a voice and the blue light will turn on. This is \"Spirit Box\" evidence. In order to receive a response from the Spirit Box, the ghost must have Spirit Box evidence and you must be near them when asking a question. The ghost will not reply if the lights are turned on in your current room or if you are too far away.",
   "desc": "Pregunta al fantasma con las luces apagadas. Luz azul = respuesta (evidencia Spirit Box).",
   "body": "<p>A Spirit Box is a piece of Starter Equipment that is provided in every job for free with additional duplicates costing $20. The Spirit Box is used to detect voices from ghosts, giving Spirit Box evidence if successful.</p><h3>Gameplay</h3><p>When turning on the Spirit Box, a text-based UI will appear on the user's screen with three questions for the user to ask. When inputting an answer via clicking one of the questions or through Roblox chat, if the question is successful transmitted to the ghost, a red light will flash from the device and the UI will undergo a cooldown until another question can be asked.</p><p>In order for the ghost to answer the questions, the user must be in a room with its light switch turned off and the ghost must enter the Spirit Box's range. If the ghost chooses to answer, a blue light will flash from the device, as well as red text of the ghost's answer will appear above the user's and nearby hunters' inventory slots, which counts as Spirit Box evidence. However, an answer will drain a small portion of the user's energy.</p><h4>Questions and Answers</h4><h4>Prompts and Responses</h4><p>In addition to the above, the following have a 1 in 5 chance to prompt the Ghost into interacting with other objects or hunters. These prompts work regardless of if the Ghost has Spirit Box evidence, but the Ghost may also respond as if an ordinary question. They function similarly to questions, except Spirit Boxes are not required.</p><h3>Strategy</h3><ul><li>In smaller maps such as Juniper Road, hunters can open the front entrance, turn off the lights, and spam the Spirit Box.</li><li>Try to use the Spirit Box as close to the ghost's location as possible, such as being in the ghost room. This will help guarantee a response quicker or guarantee that the ghost is not answering.</li><li>Note that you lose energy whenever the Ghost responds to the Spirit Box.</li><li>The Plushie can also be used to guarantee a response from the Ghost if it starts levitating, provided the Ghost has said evidence.</li><li>The Spirit Box can also help determine specific Ghost Types.</li><li>You can use the Spirit Box to determine if the ghost is a Ghoul, since they cannot disable electronics.</li><li>The Spirit Box can be used as a tool to determine whether the ghost is a Siren, if the ghost answers with \"-HUMMING-\".</li><li>If the Ghost responds in a masculine voice, the Ghost cannot be a Keres or Siren.</li></ul><h3>Skins</h3><h3>Additional Info</h3><ul><li>Voice chat cannot be used on the Spirit Box.</li><li>Though the Spirit Box will malfunction during a hunt, it can still be used to ask the ghost.</li><li>Spirit Box questions will still transmit no matter the scope (Local or Radio) nor if its text is jargoned during a hunt.</li><li>Ghouls are the only ghosts who are unable to malfunction the Spirit Box during a hunt.</li><li>The Black Phone Skin displays all of the past responses the ghost made visually on the screen.</li><li>Following V1.10.0, the subtitles for the Ghost's responses will become gendered, i.e. pink and blue colors indicating their respective genders of the Ghosts.</li><li>The Spirit Box may count messages through Roblox chat if there are similar keywords to the actual questions (ex: \"What do you want to do with us?\" and \"What do you do in your free time as a ghost?\").</li></ul>",
   "file": "SpiritBox.png",
   "img": "img/equipment/spirit-box.webp"
  },
  {
   "id": "thermometer",
   "name": "Thermometer",
   "price": "Free (Additional: $15)",
   "level": 0,
   "starter": true,
   "maxAmount": "2",
   "uses": "Infinite",
   "evidence": "Freezing Temperatures",
   "quote": "Our Thermometers are no different than your run-of-the-mill outdoor thermometers - they track the temperature of any given room. If you see any temperature[s] below freezing - 0.0°C or 32.0°F - or you see your own breath, this is \"Freezing Temperatures\" evidence. When the ghost is in a room, it's temperature will gradually drop - if the ghost has Freezing Temperatures evidence, the room will eventually reach a temperature at or below freezing.",
   "desc": "Mide la temperatura; bajo 0 °C = Freezing Temperatures. También encuentra la ghost room.",
   "body": "<p>A Thermometer is a piece of Starter Equipment in Demonology that is provided in every job for free with additional duplicates costing $15. The Thermometer is that reads the ambient temperature of the environment and displays it inside the screen. This equipment can also detect Freezing Temperatures.</p><h3>Gameplay</h3><p>When turned on, the green screen of the Thermometer will display the current temperature of the room/area you are standing in. The temperature will update every second and update every time you walk into a different room. If the ghost has Freezing Temperatures as a piece of evidence, the room of where the ghost is located will continue to decrease and reach on or below the freezing point (0.0°C or 32.0°F) and will stay that way for a few minutes.</p><h3>Strategy</h3><ul><li>The Thermometer can be used to find the ghost room as the room's temperatures is colder than any other rooms in the site. It may take a few minutes until this difference is more noticeable.</li><li>Note that the ghost has to be in the room in order for the temperatures to drop.</li></ul><h3>Skins</h3><h3>Additional Info</h3><ul><li>The Thermometer will continue to display the surrounding temperatures if it's still on when dropped.</li></ul>",
   "file": "Thermometer.png",
   "img": "img/equipment/thermometer.webp"
  },
  {
   "id": "video-camera",
   "name": "Video Camera",
   "price": "Free (Additional: $20)",
   "level": 0,
   "starter": true,
   "maxAmount": "3",
   "uses": "Infinite",
   "evidence": "Ghost Orb",
   "quote": "Video Cameras are multifaceted tool, particularly useful for identifying Ghost Orbs, but also provide night vision for visibility. Using the video camera, you may see a small white orb floating around the screen, this can be marked as \"Ghost Orb\" evidence. Be careful when identifying a ghost orb, as the Skinwalker is able to fake ghost orb evidence. Ghost can perform a \"Mist\" event, which should not be confused with a ghost orb.",
   "desc": "Muestra los Ghost Orbs y mejora la detección del Laser Projector.",
   "body": "<p>A Video Camera (Not to be confused with a Photo Camera) is a piece of Starter Equipment in Demonology that is provided in every job for free with additional duplicates costing $20. The Video Camera has built-in night vision and can detect Ghost Orbs.</p><h3>Gameplay</h3><p>The Video Camera (Not to be confused with a Photo Camera) can be viewable by the holder and anyone looking through the Video Monitor in Base Camp; a camera cannot be viewable in the Video Monitor if the camera is in the inventory, by the person holding the camera while they are already viewing it, or the monitor is broken by rain.</p><p>Viewing the camera will allow the viewer to be able to see in the dark and a white orb floating near the ghost room, known as a Ghost Orb, if the ghost has its corresponding evidence (or is a Doppelganger). Ghost Orbs glow so they are easier to spot, and interference sounds and visual effects occur when the camera is near a Ghost Orb. The interference can be heard once the camera gets close to the orb, as shown in the video in the Gallery. Each Video Camera shows its number on its flip screen, and the Video Monitor in the truck lists every Video Camera, the room it is in, and who is watching it. The audio meter picks up sounds around the camera and also indicates the interference.</p><h3>Strategy</h3><ul><li>When you first enter the map, make sure to bring the Video Camera with you as it helps you find ghost orbs. Whether there are ghost orbs or not already narrows down the possible ghosts by half.</li><li>If you do not have a light source (Flashlight, Blacklight, or Lantern), the Video Camera is a great replacement as it provides night vision.</li><li>It is advisable to not consider Ghost Orb evidence first as it may be a faked by a Doppelganger. Therefore, confirming other evidences before Ghost Orbs is highly recommended.</li><li>The Hollywood Camera does not make the background as bright, helping hunters more easily see ghost orbs without a bright white background.</li></ul><h3>Skins</h3><h3>Additional Info</h3><ul><li>Doppelgangers still show a fake Ghost Orb in a custom run that is supposed to produce 0 evidence.</li></ul>",
   "file": "Video Camera.png",
   "img": "img/equipment/video-camera.webp"
  },
  {
   "id": "photo-camera",
   "name": "Photo Camera",
   "price": "$15",
   "level": 2,
   "starter": false,
   "maxAmount": "3",
   "uses": "12 (13 times when deleting a photo, 15 times with Temperance card)",
   "evidence": "N/A",
   "quote": "Photo Cameras are our primary way of keeping a record of evidence - certain photos can earn you monetary rewards.<br>Point your camera at an object and take a photo - if you capture an artifact or ghost activity, the company may pay you for it!<br>Photos that yield monetary rewards are rated on a scale of 1-3 stars, based on the quality of the photo. The bigger the object in the picture, the higher the rating.",
   "desc": "Haz fotos de actividad paranormal para ganar cash extra.",
   "body": "<p>A Photo Camera is a piece of Equipment in Demonology that can be unlocked at Level 2 and costs $15. The Photo Camera can be used to capture paranormal activities or Cursed Objects within the map. All hunters in the party will be granted extra money for photographs.</p><h3>Gameplay</h3><p>When used by a hunter, a picture will be taken and saved within the Journal which can store up to 12 photos. If the hunter manages to capture a photo containing a paranormal activity of the ghost, noted by the auto generated caption of the picture, they will be rewarded at the end of the match. Depending on the quality of the photos and how close the main subjects are to the camera, the rewards will be higher as indicated by the stars given for the photos. You cannot photograph the same subject for the exact same reward, but subjects can be photographed multiple times.</p><p>These are the photos that will be rewarded:</p><ul><li>\"Ghost\" - A photo of the Ghost, including visuals of the Ghost revealed by the Laser Projector and manifestations (ghost events)</li><li>\"Corpse\" - A photo of the corpse of a slain hunter</li><li>\"Ghost Writing\" - A photo of Ghost Writing evidence present on the Spirit Book or in carvings.</li><li>\"Withered Flowers\" - A photo of Wither evidence present on the Flower Pot, only.</li><li>\"Handprints\" - A photo of a Handprint/Footprint/Fingerprint.</li><li>\"Disturbed Salt\" - A photo of a line of salt that is stepped on.</li><li>\"Burnt Cross\" - A photo of a Cross that already prevented a hunt and burnt.</li><li>\"Cursed Object\" - A photo of any of the Cursed Objects.</li><li>\"Interaction\" - A photo of an object that was interacted by and thrown by the ghost, excluding objects moved due to ghost events.</li><li>\"Broken Glass\" - A photo of any shattered pieces of glass on the ground.</li><li>\"Friendly Fire\" - A photo of a player who got stunned from being shot by the Rock Salt Shotgun.</li><li>\"Anomaly\" - A photo of a shadowy figure that appeared in the picture.</li></ul><h4>Photobombing</h4><ul><li>When a photo of another player is taken near the Ghost, there is a chance the Ghost will appear in the photo, which gives a \"Ghost\" photo reward if the hunter did not already have one. The closer the hunter is to the Ghost, the higher the chance.</li></ul><p> Photobombing (Photo Camera).png|The Ghost photobombing a photo of another hunter. </p><h4>Photo Priority</h4><ul><li>Photos containing the Ghost are always prioritized.</li><li>An \"Anomaly\" can only occur if the existing photo rewards would pay less than the Anomaly would.</li><li>Anomalies spawn by random chance, as long as there is space in the photo for one to appear.</li></ul><h3>Strategy</h3><ul><li>Make sure to have the subject as close to you as possible and is at the center of your camera before you capture a 3-star-rated photo, as you will acquire less money for a 2-star or 1-star photograph.</li><li>Crouching is a good way to get closer to your subject, depending on what it is (ex.: \"Disturbed Salt,\" \"Burnt Cross\").</li><li>Be sure to take a picture of the Umbra Board before use, as a broken Umbra Board will no longer count as a Cursed Object in photographs.</li><li>Use the Summoning Circle as an easy way to get a \"Ghost\" photo during the few seconds of the ghost manifesting and before it starts the Cursed Hunt. Similarly, ensure to take a picture of the Summoning Circle before use, as the photograph may recognize a photo of the Ghost as a photo of a \"Cursed Object\" instead.</li></ul><h3>Skins</h3><h3>Additional Info</h3><ul><li>The actual photo happens as soon as you interact with the camera, not after the flash, allowing you to move immediately after clicking.</li><li>The Field Camera skin renders photos in the journal with a black-and-white filter.</li><li>The Seashell Camera skin gives a unique summer post card border to every photo you take.</li></ul>",
   "file": "PhotoCamera.png",
   "img": "img/equipment/photo-camera.webp"
  },
  {
   "id": "cross",
   "name": "Cross",
   "price": "$25",
   "level": 5,
   "starter": false,
   "maxAmount": "2",
   "uses": "1 per Cross, 2 with the Hanged Man perk equipped.",
   "evidence": "N/A",
   "quote": "Crosses are powerful talismans that, when near a ghost, have the ability to prevent them from hunting. When a cross is in-range of a ghost that tries to hunt, the cross will burn up and prevent the hunt. A burned cross can not be used again. A common misconception is that a cross can stop a hunt while it is happening, but in reality, a cross can only prevent a hunt before it occurs. Crosses have a larger effective range against Demons.",
   "desc": "Evita una caza si el fantasma está en rango. Solo funciona ANTES de que empiece la caza.",
   "body": "<p>A Cross (or Crucifix) is a piece of Equipment in Demonology that can be unlocked at Level 5 and costs $25. The Cross can be bought from the shop in order to prevent hunts from occurring.</p><h3>Gameplay</h3><p>Crosses can be used to prevent a hunt once before being used up and burnt, notifying that its one use has been consumed. Burnt crosses can no longer prevent a hunt afterwards, but they can be photographed using the Photo Camera to get a \"Burnt Cross\" photo reward. If you have The Hanged Man perk, each second burn can be photographed as well, as long as you do so before it fully burns to ash. Crosses must be present BEFORE a hunt starts. They can only be in effect and burnt if they are being held or left on the ground; if held, once the cross is burnt, it is automatically dropped by the hunter. They can be picked up multiple times. Crosses have a limited range based on the current job site's size (Small: 40 studs, Medium: 60 studs, Large: 120 studs). In some cases, that can be changed (ex: Demon's weakness where the range is doubled).</p><h3>Strategy</h3><ul><li>It's best to leave a cross in the Ghost Room where ghosts will usually start their hunts. If there is a 2nd one, leave it somewhere nearby (not directly next to/on top of the 1st) that a ghost is likely to roam to (ex: hallways, doorways).</li><li>Note that this strategy is not a 100% foolproof as ghosts can defy crosses, such as an Entity teleporting or being in a large site, and the ghost starts a hunt outside of a cross' range. Always be ready to head into a safe spot, even if crosses are present.</li><li>While a cross is present, use your time to gather evidence while it is likely safe, especially those that require to be in the Ghost Room (ex: Spirit Box, Freezing Temps).</li><li>It's a good idea to invest in buying The Hanged Man perk where crosses can burn twice.</li><li>(1 Cross = 2 hunts prevented; 2 Crosses = 4 hunts prevented)</li><li>If a Cross burns far from the ghost room and/or starts floating while burning, the ghost may be a Demon.</li><li>This is distinct from the ghost immediately hunting while they cause objects nearby to levitate, causing the cross to burn and float at the same time.</li></ul><h3>Skins</h3><h3>Additional Info</h3><ul><li>If there are two crosses within' range of the ghost, it will randomly pick between the two on which to burn.</li><li>Ghoul's ability to start hunts from hunters using the Spirit Box is still prevented by a Cross.</li><li>Cursed Hunts (via from breaking/using a Cursed Object) cannot be prevented from a Cross even if it's in range.</li><li>Though quite rare, it is possible for the cross to burn outside while in range.</li></ul>",
   "file": "Cross.png",
   "img": "img/equipment/cross.webp"
  },
  {
   "id": "lighter",
   "name": "Lighter",
   "price": "$5",
   "level": 5,
   "starter": false,
   "maxAmount": "3",
   "uses": "7",
   "evidence": "N/A",
   "quote": "Lighters are used to light candles and lanterns, and can provide a tiny amount of light.",
   "desc": "Enciende velas, el aceite bendito y el círculo de invocación.",
   "body": "<p>A Lighter is a piece of Equipment in Demonology that can be unlocked at Level 5 and costs $5. The Lighter is able to light up Candles and Lanterns.</p><h3>Gameplay</h3><p>Lighters can light up to 7 candles before running out of uses in its fuel. Lighters are often used to: light up a candle that is found on the site, illuminating a Lantern (via being present in the inventory), or light up the 5 candles around a Summoning Circle in order to activate it - draining energy with every candle lit. Flicking the Lighter on without using it on a candle does not drain any uses. Once all 7 uses have been used up, the item becomes unusable.</p><h3>Strategy</h3><ul><li>It's best to bring at least one Lighter to every job for its cheap price as well as for a few other reasons:</li><li>There is a chance that a Summoning Circle may appear.</li><li>A naturally spawned Lantern may appear.</li><li>Spirits have the ability to alter the color of a lit candle to blue, in order to do that, a lighter is needed.</li></ul><h3>Skins</h3><h3>Additional Info</h3><ul><li>Flower Pots and Lighters can change their cosmetic appearance without the use of a skin. The color of the base is randomly generated at the beginning of each game.</li><li>However, this does not apply to the skins.</li></ul>",
   "file": "Lighter.png",
   "img": "img/equipment/lighter.webp"
  },
  {
   "id": "lantern",
   "name": "Lantern",
   "price": "$10",
   "level": 7,
   "starter": false,
   "maxAmount": "3",
   "uses": "Infinite until extinguished",
   "evidence": "N/A",
   "quote": "A Lantern is a calming light source that dramatically lowers passive energy drain when lit.",
   "desc": "Fuente de luz portátil. Como las velas, molesta a los fantasmas que temen la luz.",
   "body": "<p>A Lantern is a piece of Equipment in Demonology that can be unlocked at Level 7 and costs $10. The Lantern provides illumination and slows down nearby hunters' energy drain by 70%.</p><h3>Gameplay</h3><p>The Lantern serves as a portable candle as it can only be lit upon usage if a Lighter is present in the inventory, consuming a use off the lighter. The Lantern can slow energy drain for nearby hunters in a radius, and can be affected by Spirit's ability. It provides a warm, orange glow which lights up the surroundings. The Lantern is still in effect when dropped or placed into the inventory. It will continue to be in effect until extinguished by the ghost as an interaction.</p><h3>Strategy</h3><ul><li>It's best to travel the site with other people while holding the Lantern, allowing for enough illumination for everyone and slows down everyone's energy drain.</li><li>Leave the Lantern at an area where you often spend the most time in.</li><li>Just be wary that the ghost is able to extinguish the Lantern anytime, which can result in having to burn a use off the Lighter in order to light it again.</li></ul><h3>Skins</h3><h3>Additional Info</h3><ul><li>The Lantern qualifies for the Objective where the player witnesses the Ghost blowing out a Candle. As such, it can be recommended to have the Lantern in hand.</li></ul>",
   "file": "Lantern.png",
   "img": "img/equipment/lantern.webp"
  },
  {
   "id": "salt-canister",
   "name": "Salt Canister",
   "price": "$20",
   "level": 10,
   "starter": false,
   "maxAmount": "3",
   "uses": "3 (per canister)",
   "evidence": "Handprints",
   "quote": "Salt can be used to capture Handprint evidence. Shine a Blacklight on a salt pile while it's been disturbed to see if the ghost has left any footprints.",
   "desc": "Coloca sal en el suelo: se perturba al pisarla (salvo Wraith) y deja huellas.",
   "body": "<p>A Salt Canister is a piece of Equipment that can be unlocked at Level 10 and costs $20. The Salt Canister can used to spread a salt line in order for the ghost to step on and leave a guaranteed footprint, proving Handprint evidence if the ghost’s type has it.</p><h3>Gameplay</h3><p>When the canister is used, it will create a line of salt on ground that can be walked on by the ghost. The disturbed salt has a high chance to prove Handprint evidence in the form of a footprint. The opposite is also true where the ghost does not leave footprint, therefore disproving the Handprint evidence. Additionally, taking a picture of disturbed salt with a Photo Camera can grant the Hunter extra cash, as does taking a picture of a Handprint imprinted in disturbed salt.</p><h3>Strategy</h3><ul><li>Place the salt on crucial spots on where the ghost is likely to step, like hallways or doorways near the ghost room or near a Summoning Circle</li><li>If the disturbed salt does not have a footprint, Handprint evidence can be crossed out.</li><li>It's best to check the disturbed salt once it has been immediately stepped on as it can fade away after a few seconds, depending on the difficulty (ex: fades away after 60 seconds on Nightmare).</li></ul><h3>Skins</h3><h3>Additional Info</h3><ul><li>The Wraith is the only ghost that has a special interaction with salt as crossing over salt won't disturb the salt line (leave a gap in the line).</li><li>The Salt Canister can be used against Aswang, as they will slow down if stepped on, giving hunters time to evade the said ghost.</li></ul>",
   "file": "SaltCanister.png",
   "img": "img/equipment/salt-canister.webp"
  },
  {
   "id": "energy-drink",
   "name": "Energy Drink",
   "price": "$20",
   "level": 12,
   "starter": false,
   "maxAmount": "4",
   "uses": "1",
   "evidence": "N/A",
   "quote": "Baron's Brew is not only Demonology Solutions, LLC's highest paying sponsor, they are also the highest quality energy drink on the market in the history of ever!",
   "desc": "Restaura +50 % de energía (30 % en Nightmare). Clave para retrasar cazas.",
   "body": "<p>An Energy Drink is a piece of equipment in Demonology that can be unlocked at Level 12 and costs $20. The Energy Drink helps quickly restore lost energy by 50%.</p><h3>Gameplay</h3><p>When used, an animation of the holder opening the can and drinking it will play. The restored energy will increase in a rolling manner (not immediately) until it reaches the full 50%. Once opened and consumed, the Energy Drink will exit the inventory and dropped to the floor, unable to be picked up again.</p><h3>Strategy</h3><ul><li>The best time to use an Energy Drink is after using a Cursed Object that deprive energy drastically and the drink can serve as a counterbalance by restoring back that lost energy.</li><li>Take advantage of the several naturally spawned Energy Drinks in some of the Job Sites, it may be a better alternative in order to save up some money instead of bringing them in every job.</li><li>Energy Drinks can be used to raise your energy to prevent ghost hunts from occurring too frequently, or raise the energy above the hunt threshold to avoid hunts altogether.</li></ul><h3>Skins</h3><h3>Additional Info</h3><ul><li>The Coffee Skin has a unique animation when consumed and after shatter into pieces, sharing the same animation and model as the coffee mugs in Cafe. The only way to differentiate the two items is that the skin will always be named “Energy Drink” and share the same inventory icon as its default skin.</li><li>The Energy Drink will only give you 30% energy in Nightmare difficulty.</li></ul>",
   "file": "EnergyDrink.png",
   "img": "img/equipment/energy-drink.webp"
  },
  {
   "id": "head-mounted-camera",
   "name": "Head-Mounted Camera",
   "price": "$15",
   "level": 15,
   "starter": false,
   "maxAmount": "4",
   "uses": "<small>(Equipping)</small> One-time<br/><small>(Functionally)</small> Infinite",
   "evidence": "Ghost Orb",
   "quote": "The Head Mounted Camera gives you a hand free camera for your teammates to monitor from the base camp!",
   "desc": "Cámara en la cabeza: el equipo ve lo que tú ves (y los orbes) desde el monitor.",
   "body": "<p>A Head-Mounted Camera is a piece of Equipment in Demonology that can be unlocked at Level 15 and costs $15. The Head-Mounted Camera can be equipped and worn by a hunter without taking up an inventory slot, allowing any viewers in the Video Monitor to see the wearer’s perspective. This functions similar to the Video Camera, providing night vision and the ability to see Ghost Orbs for the viewer.</p><h3>Gameplay</h3><p>Once picked up, the Head-Mounted Camera will be automatically worn. This does not take up an inventory slot. This equipment shows the perspective of the wearer in the Video Monitor that displays all Video and Head-Mounted Cameras. This equipment can also be visually seen on the hunter’s avatar being worn around their forehead. This equipment cannot be taken off once worn.</p><h3>Strategy</h3><ul><li>Since the Head-Mounted Camera functions similarly to the Video Camera and frees up an inventory slot, at least two people may cooperate in finding a Ghost Orb with the wearer roaming around the site with other equipment, meanwhile, anyone at the Video Monitor can search for a present orb.</li><li>Having a task such as viewing the Video Monitor may help hunters who'd prefer to avoid hunts and find safety in being in the Base Camp.</li></ul><h3>Skins</h3><h3>Additional Info</h3><ul><li>Unfortunately, the Head-Mounted Camera proves useless when it’s raining as the Video Monitor becomes broken.</li></ul>",
   "file": "HeadMountedCamera.png",
   "img": "img/equipment/head-mounted-camera.webp"
  },
  {
   "id": "holy-oil",
   "name": "Holy Oil",
   "price": "$40",
   "level": 19,
   "starter": false,
   "maxAmount": "1",
   "uses": "3",
   "evidence": "N/A",
   "quote": "Holy Oil is our primary method of defending ourselves from ghosts during a hunt. You can pour out a line of Holy Oil, which will ignite whenever the ghost begins a hunt. Ghosts are unable to cross through the fire caused by Holy Oil. Holy Oil does not ignite if it is placed while a hunt is ongoing, and can only burn once. Once it has burned, it can not be ignited again.",
   "desc": "Línea de aceite que se enciende con el mechero; si el fantasma la cruza, quema (Wisp) o no (Doppelganger).",
   "body": "<p>Holy Oil is a piece of Equipment in Demonology that can be unlocked at Level 19 and costs $40. The Holy Oil is used to block off paths from ghosts during hunts one-time. This equipment yields no evidence.</p><h3>Gameplay</h3><p>When used, an animation of the oil being spread down in a neat line will play. That line of oil (along with others) will start to ignite once a hunt starts and will automatically extinguish once that hunt is over. Holy Oil that is spread during a hunt will not ignite for the ongoing hunt and will ignite for the next one. This can be indicated by the oil now being black. Extinguished oil cannot reignite on the next hunt. Hunters are immune to the Holy Oil as they are able to pass through the wall of fire.</p><h3>Strategy</h3><ul><li>Pouring down 3 lines of oil to last a singular hunt (since all will ignite regardless) can be wasteful and is not as efficient as conserving and using one use per hunt, totaling to 3 hunts with a line of ignited oil. These can be placed at the same exact location thrice is so desired.</li><li>Doorways or narrow paths are the best places to put oil as one use covers the distance.</li><li>Holy Oil can be used to prevent the ghost from exiting the ghost room or entering if they roamed out.</li><li>Holy Oil can also be used to loop and maneuver ghosts easier with the ability to block off a path from the ghost.</li><li>Standing on the other side of the ghost with a wall of fire to separate you two is in fact safe and can help in photographing ghosts using the Photo Camera for additional money. Still, don't get too close to the ghost's hitbox.</li><li>It's a good idea to invest in buying the Sun perk where Holy Oil lines can ignite twice.</li><li>Holy Oil can help identify The Wisp, due to the ghost's ability to walk through Holy Oil when ignited, which will set him on fire. ( if the Doppelganger copies this ability, he won't be set on fire like The Wisp)</li><li>Holy Oil can also help identify a Spirit, due to the ghost's ability to change the color of flames.</li></ul><h3>Skins</h3><h3>Additional Info</h3><ul><li>Holy Oil will ignite no matter where the ghost is, so long as it started a hunt. It can be seen as an indicator that the ghost started hunting if you failed to hear the beginning wail. Same goes to find out if the ghost has finished hunting.</li><li>Ignited oil does not block line of sight.</li><li>This isn't to be confused with Crosses where they prevent hunts from entirely happening, but Holy Oil is meant to prevent access to ghosts during hunts.</li><li>Spirit can alter the flame color of holy oil.</li></ul>",
   "file": "HolyOil.png",
   "img": "img/equipment/holy-oil.webp"
  },
  {
   "id": "energy-watch",
   "name": "Energy Watch",
   "price": "$15",
   "level": 20,
   "starter": false,
   "maxAmount": "4",
   "uses": "<small>(Equipping)</small> One-time<br/><small>(Functionally)</small> Infinite",
   "evidence": "N/A",
   "quote": "\"With the Energy Watch, we can check our energy without having to return to base camp\"",
   "desc": "Reloj que muestra la energía del equipo; útil cuando el monitor está roto.",
   "body": "<p>A Energy Watch is a piece of Equipment in Demonology that can be unlocked at Level 20 and costs $15. The Energy Watch can be equipped and worn by a hunter without taking up an inventory slot, allowing its wearer to view their Energy levels from any location.</p><h3>Gameplay</h3><p>When equipped, the Energy Watch will appear next to the journal in the inventory area. When pressing its icon or hitting the \"Y\" key on Desktop keyboard, an animation of the wearer lifting up their arm can be seen, and the watch will display the wearer's current energy levels. Though you'll be unable to check the watch while actively holding a double-handed item, such as the Laser Projector or Video Camera. This equipment cannot be taken off once worn.</p><h3>Strategy</h3><ul><li>An Energy Watch is most effective when it is raining. Rain has a 10% chance to spawn on any map, and the rain causes the base camp energy monitor to malfunction. It can also be handy on Nightmare difficulty as the energy monitor is broken there.</li><li>As a supportive item, it doesn't contribute to finding key evidence as do other Equipment. Instead, it is advisable to use the Energy Watch as a source of information, e.g. monitoring energy levels before a hunt begins.</li><li>However, it is redundant in that it cannot measure the average energy level amongst the player's party.</li><li>Thus, it is advisable to save and invest resources into other Equipment such as the Cross or Salt Canister, especially on smaller Maps or Nightmare difficulty.</li></ul><h3>Skins</h3><h3>Additional Info</h3><ul><li>The Boss wears an Energy Watch during the tutorial.</li><li>The Energy Watch is the first piece of equipment to feature a ghost model in its design, being succeeded by the Plushie.</li></ul>",
   "file": "EnergyWatch.png",
   "img": "img/equipment/energy-watch.webp"
  },
  {
   "id": "plushie",
   "name": "Plushie",
   "price": "$25",
   "level": 23,
   "starter": false,
   "maxAmount": "1",
   "uses": "Infinite",
   "evidence": "Spirit Box",
   "quote": "Plushies act as vessels for ghosts to communicate. They can be used to gather or disprove Spirit Box evidence.",
   "desc": "Peluche que puede forzar una respuesta del Spirit Box.",
   "body": "<p>A Plushie is a piece of Equipment in Demonology that can be unlocked at Level 23 and costs $25. The Plushie allows ghosts to use it as a vessel speak through it to guarantee a Spirit Box response.</p><h3>Gameplay</h3><p>The plushie can be used in effect only if the ghost interacts with it by making it levitate. When the plushie is floating, it is guaranteed to give a Spirit Box response if the ghost has the Spirit Box evidence. If there is no response despite using the Spirit Box within the timeframe, this can be a way to disprove this evidence without having to repeatedly spam the equipment.</p><p>If the player is too far away from the Plushie when asking the Spirit Box a question, the ghost will not be able to give a guaranteed reply.</p><h3>Strategy</h3><ul><li>Leave the plushie in the Ghost Room where the ghost is more likely to interact with it.</li><li>Make sure you are mindful of your position when trying to interacting with a Plushie being used as a vessel.</li></ul><h3>Skins</h3><h3>Additional Info</h3><ul><li>The Previous Plushie is a reference to the Biter plushie merch as it was added to coincide with its release. The merch plushie's sales is now closed as of May 19, 2025.</li><li>Coincidentally, the re-addition of the Plushie coincided with the release of the Dr. Ratched plushie.</li></ul>",
   "file": "PlushieNew.png",
   "img": "img/equipment/plushie.webp"
  },
  {
   "id": "lidar-scanner",
   "name": "LIDAR Scanner",
   "price": "$30",
   "level": 25,
   "starter": false,
   "maxAmount": "2",
   "uses": "Infinite w/ a 15s cooldown",
   "evidence": "N/A",
   "quote": "LIDAR Scanners are mapping tools that can be particularly useful for finding the ghost's current location. When you scan a room, dots will map out every object in your view. If you notice an odd \"blockage\", this is a good sign that the ghost is there. LIDAR Scanners do not themselves yield evidence, however knowing the ghost's location can be useful for gathering other types of evidence.",
   "desc": "Escanea y muestra la posición del fantasma. El Vex no aparece en él.",
   "body": "<p>A LIDAR Scanner is a piece of Equipment in Demonology that can be unlocked at Level 25 and costs $30. The LIDAR Scanner is used to find the location of ghosts and other equipment through the use of LIDAR Mapping.</p><h3>Gameplay</h3><p>When using the scanner, multiple dots will appear in a 360° area of effect radius around the room. The scanner can also be used while on the ground. Most dots will appear as white, but they may also appear in different colors either green (outlining an Equipment) or red (outlining a Ghost). These dots will mesh around anything that is blocking it, forming a blockage. Once used, the LIDAR Scanner will undergo a 15 second cooldown before performing another scan. Any current scans will slowly fade and disappear, indicating that its cooldown has ended.</p><h3>Strategy</h3><ul><li>The LIDAR Scanner is useful for locating ghosts that are invisible, forming a blockage of red dots around seemingly \"nothing\".</li><li>This is especially useful for locating ghosts that do not have Laser Projector evidence to check if they are in the current room.</li><li>The Vex will not be seen on LIDAR scanner.</li><li>The LIDAR Scanner doesn't need to be held to perform a scan as it can turned on while on the ground. This helps free inventory space.</li><li>It is recommended to use the LIDAR Scanner to place salt on the ghost’s current position, thus granting handprints evidence. Note that this doesn’t work if the Ghost is a Wraith.</li></ul><h3>Skins</h3><h3>Additional Info</h3><ul><li>LIDAR maps are static, meaning it will only reflect the image that was just scanned. If something moves, such as a ghost, the image won't change to reflect that until another scan.</li><li>The LIDAR Scanner is one of few Equipment that lacks skins.</li><li>It later got a skin in V1.11.0.</li><li>The LIDAR Scanner is the only Equipment titular to its name that can give evidence of paranormal activity in no-evidence runs, following V1.10.0.</li></ul>",
   "file": "LIDARScannerNew.png",
   "img": "img/equipment/lidar-scanner.webp"
  },
  {
   "id": "defibrillator",
   "name": "Defibrillator",
   "price": "$60",
   "level": 35,
   "starter": false,
   "maxAmount": "1",
   "uses": "1",
   "evidence": "N/A",
   "quote": "The Defibrillator can be used to revive a teammate in the event of their untimely (and totally unpredictable!) death.",
   "desc": "Revive a un compañero muerto.",
   "body": "<p>A Defibrillator is a piece of Equipment in Demonology that can be unlocked at Level 35 and costs $60. The Defibrillator can revive a dead hunter one time.</p><h3>Gameplay</h3><p>While holding a Defibrillator, interact with a dead hunter to revive them which then plays a usage animation that takes a few seconds. Once the animation is over, the dead hunter will return and appear at the exact spot where they died, regardless of where they were standing while dead. The item will also exit the inventory and be unable to be picked up again.</p><p>To be revived, at least one other hunter must be present for them to be able to use the Defibrillator on you: hence rendering this item useless in solo jobs as you cannot use the Defibrillator on yourself. You also cannot revive a disconnected hunter.</p><h3>Strategy</h3><ul><li>If a hunter died at an area where the ghost can easily reach them (ex: the ghost room), wait to revive them when the ghost isn't hunting.</li><li>Know that you do not have to revive someone right away in order to make sure a revive doesn't go to waste.</li></ul><h3>Skins</h3><h3>Additional Info</h3><ul><li>Being revived with the Defibrillator will not cause you to receive the -$25 deduction for dying at the end of a job.</li></ul>",
   "file": "Defibrillator.png",
   "img": "img/equipment/defibrillator.webp"
  },
  {
   "id": "rock-salt-shotgun",
   "name": "Rock Salt Shotgun",
   "price": "$70",
   "level": 40,
   "starter": false,
   "maxAmount": "1",
   "uses": "2",
   "evidence": "N/A",
   "quote": "This shotgun contains rock salt shells that can instantly end a ghost's hunt.",
   "desc": "Dos disparos de sal que terminan una caza al instante. Apunta al torso.",
   "body": "<p>A Rock Salt Shotgun is a Equipment in Demonology that can be unlocked at Level 40 and costs $70. The Rock Salt Shotgun can be fired at a ghost to end its current hunt immediately.</p><h3>Gameplay</h3><p>The shotgun can fire up to 2 shots and will shoot based on where you're facing and the position of the crosshair. This can be shot at ghosts in order to end an ongoing hunt immediately, and at other hunters which will cause them to be ragdolled and flung ''(no, this doesn't kill them)''. You can shoot ghosts performing a ghost event, aswell laser projections [it does require some aiming due to it being harder to spot]. You may also take a photo of a player that is stunned on the ground from being shot for the \"Friendly Fire\" photo reward.</p><h3>Strategy</h3><ul><li>Due to your limited number of shots, it's important to not waste any bullets. Make sure to only shoot when your aim is perfectly on the target. Utilize your crosshair on your screen.</li><li>With ghosts, it's best to shoot while they are visible and a clear line to them.</li><li>If you'd like to use the shotgun against other hunters, even to their detriment, it's best to do it when they're facing away from you (due to their first-person perspective) and take them by surprise.</li><li>Hunters that were shot can also help make some quick money using the Photo Camera if there is still some leftover space in the photos page.</li></ul><h3>Skins</h3><h3>Additional Info</h3><ul><li>The Rock Salt Shotgun is one of the most expensive equipment in the game priced as $70 and holds the highest level threshold at Level 40.</li></ul>",
   "file": "RockSaltShotgun.png",
   "img": "img/equipment/rock-salt-shotgun.webp"
  }
 ],
 "perks": [
  {
   "id": "strength",
   "name": "Strength",
   "cost": 20,
   "level": 22,
   "file": "Strength.png",
   "effect": "Todos los cazadores tienen el doble de stamina.",
   "img": "img/perks/strength.webp"
  },
  {
   "id": "sun",
   "name": "Sun",
   "cost": 25,
   "level": 24,
   "file": "Sun.png",
   "effect": "El Holy Oil arde el doble.",
   "img": "img/perks/sun.webp"
  },
  {
   "id": "temperance",
   "name": "Temperance",
   "cost": 10,
   "level": 14,
   "file": "Temperance.png",
   "effect": "+2 descartes de Photo Camera.",
   "img": "img/perks/temperance.webp"
  },
  {
   "id": "chariot",
   "name": "The Chariot",
   "cost": 20,
   "level": 18,
   "file": "Chariot.png",
   "effect": "Todos los cazadores caminan más rápido.",
   "img": "img/perks/chariot.webp"
  },
  {
   "id": "emperor",
   "name": "The Emperor",
   "cost": 40,
   "level": 33,
   "file": "Emperor.png",
   "effect": "Todos los cazadores tienen un slot extra de inventario.",
   "img": "img/perks/emperor.webp"
  },
  {
   "id": "empress",
   "name": "The Empress",
   "cost": 25,
   "level": 15,
   "file": "Empress.png",
   "effect": "Todos los cazadores regeneran stamina más rápido.",
   "img": "img/perks/empress.webp"
  },
  {
   "id": "hangedman",
   "name": "The Hanged Man",
   "cost": 15,
   "level": 12,
   "file": "HangedMan.png",
   "effect": "Las cruces arden el doble (4 fotos de cruz).",
   "img": "img/perks/hangedman.webp"
  }
 ],
 "cursed": [
  {
   "id": "fortune-teller",
   "name": "Fortune Teller",
   "cost": "0 %/s (algunos tickets quitan 40 %)",
   "desc": "Máquina de la fortuna: introduce una <b>Fortune Coin</b> (2–3 en mapas Small, 3–5 en Medium, 5–8 en Large) y recoge el ticket. El ticket es aleatorio: puede ayudarte o perjudicarte, y su efecto se aplica cuando arde. No drena energía salvo algunos tickets.",
   "body": "<p>The Fortune Teller is a cursed object in Demonology that has a chance to either help or hurt hunters. The Fortune Teller requires a Fortune Coin to receive a reading; these coins are spawned all over the site and the amount they spawn differs in the site's size. Upon inserting a Fortune Coin into the object, music and animations will play before a Fortune Ticket is deposited and can be picked up by anyone. No one can insert another coin until the ticket is picked up. When the ticket is equipped, it will show a reading and its effect for a few seconds before exiting your inventory and be burnt to the ground. The ticket you receive is purely random. Effects take place once the ticket starts to burn.</p><ul><li>Each job site has a minimum and maximum number of Fortune Coins that can spawn depending on its size.</li><li>Small: 2-3 Fortune Coins</li><li>Medium: 3-5 Fortune Coins</li><li>Large: 5-8 Fortune Coins</li><li>The music that plays from the Fortune Teller can be found here.</li><li>This is the only cursed object that doesn't have a usage energy cost, aside from a certain ticket that does drain energy.</li></ul>",
   "file": "FortuneTeller.png",
   "img": "img/cursed/fortune-teller.webp"
  },
  {
   "id": "haunted-mirror",
   "name": "Haunted Mirror",
   "cost": "30 % al usarlo + 20 %/s extra",
   "desc": "Muestra una visión estática de la <b>ghost room</b>. El primer uso cuesta un 30 % de energía y, si sigues sosteniéndolo, drena un 20 %/s más. Si llegas a 0 % mientras lo usas, se rompe y empieza una <b>Cursed Hunt</b>.",
   "body": "<p>The Haunted Mirror is a cursed object in Demonology that can be used to find the ghost room. When used, 30% energy will be drained, and the hunter will see a static vision of the ghost room in the mirror. If the hunter continues to hold it, their energy will begin to rapidly drain by 20% per second. If the aforementioned player continues to use the mirror while lacking the energy needed due to them holding it for too long, the mirror will break and trigger a Cursed Hunt. This cannot be used once broken.</p>",
   "file": "HauntedMirrorIcon.png",
   "img": "img/cursed/haunted-mirror.webp"
  },
  {
   "id": "magnifying-glass",
   "name": "Magnifying Glass",
   "cost": "3 %/s",
   "desc": "Si lo pasas por encima del fantasma, revela su <b>posición actual</b>. Drena un 3 % de energía por segundo; si llega a 0 %, se rompe y desencadena una <b>Cursed Hunt</b>.",
   "body": "<p>The Magnifying Glass is a cursed object in Demonology that can be used to find the Ghost's current position, provided the Holder hovers the magnifying glass over the Ghost. When using the Magnifying Glass, it will begin to drain 3% of the player's energy per second. Like the Haunted Mirror, it will break when the holder's energy reaches 0%, triggering a Cursed Hunt and rendering it unable to be used again.</p>",
   "file": "MagnifyingGlass.png",
   "img": "img/cursed/magnifying-glass.webp"
  },
  {
   "id": "music-box",
   "name": "Music Box",
   "cost": "2,5 %/s",
   "desc": "Colócala en la ghost room: si estás cerca, el fantasma <b>canta</b>. Drena un 2,5 %/s; al llegar a 0 % empieza una <b>Cursed Hunt</b> y la melodía suena al revés. Sirve para detectar al <b>Dybbuk</b>, que queda aturdido mientras suena.",
   "body": "<p>The Music Box is a cursed object in Demonology that can be used to find the ghost room. When using the Music Box, it will begin to play music. If the player is in close proximity to the ghost room, the ghost will begin to sing. While in use, the Music Box will drain the player's energy by 2.5% per second until it reaches zero. Once this point is reached, a cursed hunt is triggered, and the Music Box will begin playing its melody in reverse. The ghost will no longer respond to the music, nor will it drain energy.</p><ul><li>This can also be used to determine whether or not if the ghost type is a Dybbuk, as the said ghost will be stunned while using the Music Box.</li><li>The music that plays from the Music Box can be found here.</li><li>The voice actors for the Music Box are unknown. They were purchased and licensed from a sound effects library.</li></ul>",
   "file": "MusicBoxIcon.png",
   "img": "img/cursed/music-box.webp"
  },
  {
   "id": "summoning-circle",
   "name": "Summoning Circle",
   "cost": "50 % (10 % por vela)",
   "desc": "Enciende sus 5 velas con el mechero (10 % de energía por vela) para <b>invocar al fantasma</b>. Tras la animación las puertas se cierran y comienza una <b>Cursed Hunt</b>. Solo se puede usar una vez. Si las velas y el círculo brillan en azul, puede ser un <b>Spirit</b>.",
   "body": "<p>The Summoning Circle in Demonology is used to summon the ghost. To summon the ghost, the player will have to light up all 5 candles using a Lighter. Each time a candle is lit, the player's energy will be reduced by 10% per candle, totaling to 50% energy lost. When all five candles are lit, the ghost will play an animation upon appearance for a few seconds and cause all nearby doors to start opening and closing, leaving the hunter who summoned them unable to escape the room. Once the animation concludes, a Cursed Hunt starts and the doors will go back to normal, giving the hunter time to escape. The Summoning Circle can only be used once and will appear black when no longer in use.</p><ul><li>The Summoning Circle helps guarantee a clear and safe ghost photo without having to risk your life, though in exchange for your energy.</li><li>If the candles and the circle glow blue upon using the Summoning Circle, it's a clear indication that the ghost is a Spirit (keep in mind that it can be mimicked).</li></ul>",
   "file": "SummoningCircle.png",
   "img": "img/cursed/summoning-circle.webp"
  },
  {
   "id": "umbra-board",
   "name": "Umbra Board",
   "cost": "≥ 40 % por pregunta",
   "desc": "Pregunta al fantasma por el chat (no vale voz): sala, posición o energía. Consume mucha energía; si no tienes suficiente, la tabla se rompe y empieza una <b>Cursed Hunt</b>. En ajustes puedes cambiar su fuente para leerla mejor.",
   "body": "<p>The Umbra Board is a cursed object in Demonology that can be used to find the ghost room, alongside other information about the ghost. The hunter is able to ask the ghost questions through Roblox's chat function while nearby or while it is being held. If held, the 3 default prompt questions will appear to either: find the Ghost Room, check for the Ghost's location, or check your Energy, after asking, the Umbra Board will be dropped. Using the board while lacking the energy needed will cause the board to levitate and permanently break, therefore triggering a hunt.</p><ul><li>Voice chat cannot be used on the Umbra Board.</li><li>There is also a setting that changes the Umbra Board's font, allowing for better readability.</li><li>A broken Umbra Board will no longer count as a \"Cursed Object\" with the Photo Camera.</li></ul>",
   "file": "UmbraBoardIcon.png",
   "img": "img/cursed/umbra-board.webp"
  }
 ],
 "sites": [
  {
   "id": "fenway-drive",
   "name": "Fenway Drive",
   "size": "Small",
   "level": 0,
   "rooms": "10",
   "floors": "1",
   "quote": "A real estate agent called us concerned about an onimous feeling they had in one of their listings.",
   "es": "Casa de una planta disponible desde el inicio. Muebles de lujo pero habitaciones estrechas y poco espacio para maniobrar. Creada por @AlexW0ndxr con @AskForHeaven; rediseñada en la V1.10.0.",
   "lead": "<p>Fenway Drive, also commonly referred to as Fenway, is a single-story Small Job Site that is unlocked from the start. In contrast to its fantastic quality of furniture, its rooms are a bit tight with little room to maneuver. This site was created by @AlexW0ndxr, with the help of @AskForHeaven, and added during the game's first release. However, its appearance was revamped on V1.10.0.</p><p>(Fenway Drive prior to V1.10.0 can be found here.)</p>",
   "body": "<p>Fenway Drive, also commonly referred to as Fenway, is a single-story Small Job Site that is unlocked from the start. In contrast to its fantastic quality of furniture, its rooms are a bit tight with little room to maneuver. This site was created by @AlexW0ndxr, with the help of @AskForHeaven, and added during the game's first release. However, its appearance was revamped on V1.10.0.</p><p>(Fenway Drive prior to V1.10.0 can be found here.)</p><h3>Structure</h3><p>Fenway Drive has a total of 10 rooms.</p><h4>Closets</h4><p>Fenway Drive has a singular closet throughout the Job Site, found in the bathroom. File:FenwayDriveCloset(2).png </p><h3>Cursed Objects</h3><h4>Fortune Teller</h4><p>Up to 2-3 Fortune Coins may spawn at: Kitchen, Garage (x2), Bathroom, Master Bedroom (x2), Blue Bedroom, Living Room  Fortune Teller (Fenway Drive) 1.png|The Fortune Teller is found against the door of the Garage. </p><h4>Haunted Mirror</h4><p>The Haunted Mirror has multiple spawn locations in Fenway Drive.  File:Haunted Mirror (Fenway Drive Revamp) 2.png|The Haunted Mirror is found next to the dining table in the Dining Room. File:HauntedMirrorFD(1).png|The Haunted Mirror is found hanging above the lamp in the Blue Bedroom. File:Placeholder.png|The Haunted Mirror is found left of the television in the Master Bedroom. File:Haunted Mirror (Fenway Drive Revamp) .png|The Haunted Mirror is found on the wall of the Master Bedroom. File:Haunted Mirror (Fenway Drive Revamp) 1 .png|The Haunted Mirror is found next to the window in the Living Room. </p><h4>Magnifying Glass</h4><p>The Magnifying Glass has multiple spawn locations in Fenway Drive.  File:MagnifyingGlassFD(1).png|The Magnifying Glass on the shelf of the Master Bedroom. File:MGFenwayDriveDR.png|The Magnifying Glass on the coffee table in the Dining Room. File:Magnifying Glass (Fenway Drive Revamp).png| The Magnifying Glass on the counter in the Garage. </p><h4>Music Box</h4><p>The Music Box has multiple spawn locations in Fenway Drive.  File:MusicBoxFD(1).png|On top of the dresser next to the bed in the Pink Bedroom. File:Placeholder.png|On the desk below the television in the Master Bedroom. File:MusicBoxFD(2).png|On top of the wooden dresser in the Blue Bedroom. File:Music Box (Fenway Drive Revamp).png|On top of the countertop in the Laundry Room. File:Placeholder.png|On top of a shelf in the Living Room. </p><h4>Summoning Circle</h4><p> File:FenwayDriveSummoningCircle.png|The Summoning Circle is found in the middle of the Garage. </p><h4>Umbra Board</h4><p>The Umbra Board has multiple spawn locations in Fenway Drive.  File:UmbraBoardFD1.png|On the shelf in the Living Room. File:Umbra Board (Fenway Drive Revamp) 3.png|Next to the closet in the Bathroom. File:Placeholder.png|In front of the nightstand, at the left of the bed in the Master Bedroom. File:Placeholder.png|Between the mirror and drawer in the Blue Bedroom. File:Umbra Board (Fenway Drive Revamp).png|Under the pink bed in the Pink Bedroom File:Umbra Board (Fenway Drive Revamp) 1.png|Leaning on the wall in the Master Closet. File:Umbra Board (Fenway Drive Revamp) .png|On the counter in the Garage. Umbra Board (Fenway Drive Revamp) 2.png|On the floor in the Living Room. </p><h3>Additional Info</h3><ul><li>The map was revamped following V1.10.0.</li></ul>",
   "file": "NewFenwayDriveIcon.png",
   "img": "img/sites/fenway-drive.webp"
  },
  {
   "id": "juniper-road",
   "name": "Juniper Road",
   "size": "Small",
   "level": 0,
   "rooms": "8",
   "floors": "1",
   "quote": "We had multiple reports of a haunting on Juniper Road.",
   "es": "Hogar pequeño de una planta, bien amueblado y acogedor. Disponible desde el inicio; es <b>el mapa meta para 4.04x</b> por su tamaño reducido. Creado por @w4570 con @AskForHeaven.",
   "lead": "<p>Juniper Road is a Small Job Site that is unlocked from the start. It presents as a small, one-story home but well-furnished and rather cozy. This site was created by @w4570, with the help of @AskForHeaven, and added during the game's first release.</p>",
   "body": "<p>Juniper Road is a Small Job Site that is unlocked from the start. It presents as a small, one-story home but well-furnished and rather cozy. This site was created by @w4570, with the help of @AskForHeaven, and added during the game's first release.</p><h3>Layout</h3><h3>Structure</h3><p>Juniper Road has a total of 8 rooms.</p><h3>Closets</h3><p>Juniper Road has one closet in the Kitchen. File:JuniperRoadCloset.png </p><h3>Cursed Objects</h3><h4>Fortune Teller</h4><p>Up to 2-3 Fortune Coins may spawn at: Living Room (x2), Office (x2), Laundry Room, Bathroom, Bedroom  Fortune Teller (Juniper Road).png|The Fortune Teller can be found at the corner of the Bedroom. </p><h4>Haunted Mirror</h4><p> Haunted Mirror (Juniper Road) New.png|The Haunted Mirror spawns on an empty wall in the Living Room. </p><h4>Magnifying Glass</h4><p>The Magnifying Glass has multiple spawn locations in Juniper Road  File:Magnifying glass.jpg|The Magnifying Glass can be found on the shelf in the Living Room. File:Magnifying glass 2.jpg|The Magnifying Glass can also be found on the dresser in the Living Room. It is the only cursed object in Juniper Road that can spawn in 2 different places. </p><h4>Music Box</h4><p> Music Box (Juniper Road) New.png|The Music Box spawns on the nightstand next to the bed in the Bedroom. </p><h4>Summoning Circle</h4><p> Summoning Circle (Juniper Road).png|The Summoning Circle can be found in the Kitchen. </p><h4>Umbra Board</h4><p> Umbra Board (Juniper Road) New.png|The Umbra Board spawns on the desk in the Office. </p><h3>Additional Info</h3><ul><li>Juniper Road has the least number of rooms with a total of 8 compared to other Job Sites that are present in the game.</li><li>This site is also used for the game tutorial with The Boss.</li><li>This map is optimal for speed runs as it is the smallest map.</li></ul>",
   "file": "JuniperRoad.png",
   "img": "img/sites/juniper-road.webp"
  },
  {
   "id": "lincoln-street",
   "name": "Lincoln Street",
   "size": "Small",
   "level": 0,
   "rooms": "10",
   "floors": "1",
   "quote": "We received a call from a family reporting paranormal activity at their house.",
   "es": "Casa familiar de una planta, espaciosa y acogedora, con habitaciones repartidas entre los miembros de la familia. Creada por @nokomls con @w4570 y @AlexW0ndxr; rediseñada en la V1.12.0.",
   "lead": "<p>Lincoln Street is a single story Small Job Site that is unlocked from the start. It presents as a cozy, spacious family-centered home with rooms divided between each family member. This site was created by @nokomls with the help of @w4570 and @AlexW0ndxr. This site was first added during the game's first release, receiving its current appearance on V1.12.0.</p><p>''(Lincoln Street's V2 version can be found here, and its original version here.)''</p>",
   "body": "<p>Lincoln Street is a single story Small Job Site that is unlocked from the start. It presents as a cozy, spacious family-centered home with rooms divided between each family member. This site was created by @nokomls with the help of @w4570 and @AlexW0ndxr. This site was first added during the game's first release, receiving its current appearance on V1.12.0.</p><p>''(Lincoln Street's V2 version can be found here, and its original version here.)''</p><h3>Structure</h3><p>Lincoln Street has a total of 10 rooms:</p><h3>Cursed Objects</h3><h4>Fortune Teller</h4><p>The Fortune Teller has multiple spawn locations in Lincoln Street.<br> Fortune Coins may spawn at: Master Bedroom, Master Bathroom, Kitchen (X2), Pink Bedroom, Garage, Living Room  File:Fortune Teller Lincoln Street Garage.png|The Fortune Teller at the side of the Garage. File:Fortune Teller (Lincoln Street) 2.png|The Fortune Teller at the side of the Basement. </p><h4>Haunted Mirror</h4><p>The Haunted Mirror has multiple spawn locations in Lincoln Street.  File:Placeholder.png|The Haunted Mirror on the wall in the Living Room. File:Placeholder.png|The Haunted Mirror on the floor of the Basement, leaning on a box. File:Haunted Mirror (Lincoln Street).png|The Haunted Mirror glitched in the wall in the Pink Bedroom. </p><h4>Magnifying Glass</h4><p>The Magnifying Glass has multiple spawn locations in Lincoln Street.  File:Placeholder.png|The Magnifying Glass on the bottom shelf in the Living Room. File:Placeholder.png|The Magnifying Glass on the dresser in the Pink Bedroom. File:Placeholder.png|The Magnifying Glass on metal shelf in the Garage. File:Placeholder.png|The Magnifying Glass on the desk in the Master Bedroom. </p><h4>Music Box</h4><p>The Music Box has multiple spawn locations in Lincoln Street.  File:Music Box (Lincoln Street-Living Room).png|The Music Box on top of the TV stand in the Living Room. File:Placeholder.png|The Music Box on top of the dresser in the Master Bedroom. File:Placeholder.png|The Music Box on a metal shelf in the Basement. File:Music Box Lincoln Street Pink Room Vanity.png|The Music Box on top of the vanity in the Pink Bedroom. File:Music Box (Lincoln Street).png|The Music Box in the closet of the Master Bedroom. </p><h4>Summoning Circle</h4><p>The Summoning Circle has multiple spawn locations in Lincoln Street.  File:Summoning Circle (Lincoln Street).png|The Summoning Circle in the middle of the Garage. File:Placeholder.png|The Summoning Circle in the middle of the Basement. </p><h4>Umbra Board</h4><p>The Umbra Board has multiple spawn locations in Lincoln Street.  File:Placeholder.png|The Umbra Board on the floor in the corner of the Living Room beside a lamp. File:Umbra Board (Lincoln Street).png|The Umbra Board in the shower of the Master Bathroom. File:Placeholder.png|The Umbra Board on the floor beside a furnace in the Basement. File:Placeholder.png|The Umbra Board on top of a box in the Garage. File:Umbra Board (Pink Bedroom).png|The Umbra Board leaning against a bedside table in the Pink Bedroom. File:Umbra Board (Lincoln Street-Kitchen).png|The Umbra Board on top of the Kitchen counter. </p><h3>Additional Info</h3><ul><li>The fuse box has a chance to appear in one of two locations, that being the Garage or Basement. This occurrence is present in only Lincoln Street, Cafe, and Bodega, while the fuse box in other job sites only appears at one location.</li></ul>",
   "file": "Lincoln Street.png",
   "img": "img/sites/lincoln-street.webp"
  },
  {
   "id": "bodega",
   "name": "Bodega",
   "size": "Small",
   "level": 5,
   "rooms": "9",
   "floors": "2",
   "quote": "The owner of this NYC Bodega believes they've seen ghostly activity.",
   "es": "Bodega de dos plantas: tienda y almacén abajo, zona residencial deteriorada arriba. Creada por @w4570 con @Calilies; añadida en la V1.4.0.",
   "lead": "<p>Bodega is a two-story Small Job Site that can be unlocked at Level 5. The bodega's main store and storage rooms are on the first floor, while a run-down, residential area can be found above it. This site was created by @w4570, with the help of @Calilies, and added to the game on V1.4.0.</p>",
   "body": "<p>Bodega is a two-story Small Job Site that can be unlocked at Level 5. The bodega's main store and storage rooms are on the first floor, while a run-down, residential area can be found above it. This site was created by @w4570, with the help of @Calilies, and added to the game on V1.4.0.</p><h3>Layout</h3><h3>Structure</h3><p>Bodega has a total of 9 rooms: 5 on the 1st floor and 4 on the 2nd floor.</p><h3>Cursed Objects</h3><h4>Fortune Teller</h4><p>Up to 2-3 Fortune Coins may spawn at: Living Room, Bedroom, Main Store, Office, Main Store (x2)  Fortune Teller (Bodega).png|The Fortune Teller at the side of the Office. </p><h4>Haunted Mirror</h4><p>The Haunted Mirror has multiple spawn locations in Bodega.  Haunted Mirror (Bodega) 1.png|The Haunted Mirror leaning on the wall in the corner of the Cold Storage Room. Haunted Mirror (Bodega) 2.png|The Haunted Mirror hanging on a wall in the Cleaning Room. Haunted Mirror (Bodega) 3.png|The Haunted Mirror hanging on a wall near the air conditioner in Bedroom. Haunted Mirror (Bodega) 4.png|The Haunted Mirror hanging above the sink in the Bathroom. </p><h4>Magnifying Glass</h4><p>The Magnifying Glass has multiple spawn locations in Bodega.  Magnifying Glass (Bodega).png|The Magnifying Glass on the counter in the Service Station. Magnifying Glass (Bodega) 1.png|The Magnifying Glass on the metal table, next to the sink in the Cleaning Room. </p><h4>Music Box</h4><p>The Music Box has multiple spawn locations in Bodega.  Music Box (Bodega) 1.png|The Music Box inside a small shelf in Service Station. Music Box (Bodega) 2.png|The Music Box on the table beside the TV in the Living Room. Music Box (Bodega) 3.png|The Music Box on top of the nightstand beside the bed in Bedroom. Music Box (Bodega) 4.png|The Music Box on top of a shelf in the Cold Storage Room. Music Box (Bodega) 5.png|The Music Box on top of a shelf in the Storage Room. </p><h4>Summoning Circle</h4><p>The Summoning Circle has multiple spawn locations in Bodega.  Summoning Circle (Bodega - Living Room).png|The Summoning Circle in the Living Room. Summoning Circle (Bodega) 2.png|The Summoning Circle in the Office. </p><h4>Umbra Board</h4><p>The Umbra Board has multiple spawn locations in Bodega.  Umbra Board (Bodega) 1.png|The Umbra Board on the circular table in Storage Room. Umbra Board (Bodega) 2.png|The Umbra Board leaning on a white freezer in the Main Store. Umbra Board (Bodega) 3.png|The Umbra Board on top of a counter in the Living Room. Umbra Board (Bodega) 4.png|The Umbra Board on the eggs shelf in the Main Store. </p><h3>Additional Info</h3><ul><li>According to a developer, the Bodega's architecture was inspired by bodegas found in New York City.</li><li>Bodega is currently the only 'Small' map to feature a second floor.</li></ul>",
   "file": "Bodega.png",
   "img": "img/sites/bodega.webp"
  },
  {
   "id": "beach-house",
   "name": "Beach House",
   "size": "Small",
   "level": 18,
   "rooms": "10",
   "floors": "1",
   "quote": "You've been selected for a complimentary one-way getaway to this extravagant Beach House.",
   "es": "Casa de playa de una planta. Creada por @AlexW0ndxr con @w4570; añadida en la V1.11.0.",
   "lead": "<p>Beach House, is a single-story Small Job Site that can be unlocked at Level 18. This site was created by @AlexW0ndxr, with the help of @w4570, and added during V1.11.0.</p>",
   "body": "<p>Beach House, is a single-story Small Job Site that can be unlocked at Level 18. This site was created by @AlexW0ndxr, with the help of @w4570, and added during V1.11.0.</p><h3>Structure</h3><p>Beach House has a total of 10 rooms.</p><h4>Closets</h4><p> Closet (Beach House).png|The Closet in the Guest Bedroom. Closet (Beach House) 1.png|The Closet in the Medium Bedroom. Closet (Beach House) 2.png|The Closet in the Kitchen. </p><h3>Cursed Objects</h3><h4>Fortune Teller</h4><p>Up to 2-3 Fortune Coins may spawn at: Common Area, Medium Bedroom, Small Bathroom, Master Bedroom(x4), Laundry Room, Garage  Fortune Teller (Beach House).png|The Fortune Teller next to a workbench in the Garage. </p><h4>Haunted Mirror</h4><p>The Haunted Mirror has multiple spawn locations in Beach House.  Haunted Mirror (Beach House).png|Next to a potted plant in the Common Area. Haunted Mirror (Beach House) 1.png|Next to a rear entrance door in the Common Area. Haunted Mirror (Beach House) 2.png|Next to a light switch in the Laundry Room. </p><h4>Magnifying Glass</h4><p>The Magnifying Glass has multiple spawn locations in Beach House.  Magnifying Glass (Beach House).png|On a coffee table in the Common Area. Magnifying Glass (Beach House) 1.png|On a console table in the Guest Bedroom. Magnifying Glass (Beach House) 2.png|On a desk next to a laptop in the Medium Room. Magnifying Glass (Beach House) 3.png|On a desk in the Master Bedroom. Magnifying Glass (Beach House) 4.png|On the kitchen island in the Kitchen. Magnifying Glass (Beach House) 5.png|On a workbench in the Garage. </p><h4>Music Box</h4><p>The Music Box has multiple spawn locations in Beach House.  Music Box (Beach House).png|On a shelf inside a wardrobe in the Master Bedroom. Music Box (Beach House) 1.png|On a counter in the Kitchen. Music Box (Beach House) 2.png|On a shelf in the Laundry Room. </p><h4>Summoning Circle</h4><p>The Summoning Circle has multiple spawn locations in Beach House.  Summoning Circle (Beach House).png|Between the kitchen island and the dining table in the Common Area. Summoning Circle (Beach House) 1.png|In the middle of the Garage. </p><h4>Umbra Board</h4><p>The Umbra Board has multiple spawn locations in Beach House.  Umbra Board (Beach House).png|On the lower shelf in the Common Area. Umbra Board (Beach House) 1.png|Leaning against a console table in the Guest Room. Umbra Board (Beach House) 2.png|Leaning against the wall, next to a toilet in the Small Bathroom. Umbra Board (Beach House) 3.png|On the kitchen island in the Kitchen. Umbra Board (Beach House) 4.png|On the floor in the Garage. </p><h3>Additional Info</h3><p>TBA.</p>",
   "file": "BeachHouseMap.png",
   "img": "img/sites/beach-house.webp"
  },
  {
   "id": "lilim-lane",
   "name": "Lilim Lane",
   "size": "Medium",
   "level": 3,
   "rooms": "16",
   "floors": "2",
   "quote": "A traditional Filipino home has been reported as haunted by the architect.",
   "es": "Vivienda mediana de dos plantas con estética filipina tradicional. Creada por @w4570 con @AskForHeaven; añadida en la V1.2.0.",
   "lead": "<p>Lilim Lane is a Medium Job Site that can be unlocked at Level 3. It presents a medium sized, two-story home with a traditionally Filipino aesthetic. This site was created by @w4570, with the help of @AskForHeaven, and added to the game on V1.2.0.</p>",
   "body": "<p>Lilim Lane is a Medium Job Site that can be unlocked at Level 3. It presents a medium sized, two-story home with a traditionally Filipino aesthetic. This site was created by @w4570, with the help of @AskForHeaven, and added to the game on V1.2.0.</p><h3>Structure</h3><p>Lilim Lane has a total of 16 rooms:<br> Floor 1:</p><ul><li>Foyer - Location of the front door, a Lantern can sometimes spawn on a pedestal under the stairs.</li><li>Blue Bedroom - There is a closet in this room.</li><li>Living Room</li><li>Dining Room - A Lighter can sometimes spawn on top of a wooden cabinet.</li><li>Kitchen - A Salt Canister can sometimes spawn in this room on top of the counter.</li><li>F1 Hallway</li><li>Staff Quarters - There is a closet in this room.</li><li>Staff Bathroom - A Lighter can sometimes spawn on top of the wooden table</li><li>Laundry - This is outside of the house and where the Fuse box is located.</li></ul><p>Floor 2:</p><ul><li>F2 Hallway - A Flower Pot can sometimes spawn on a pedestal near the Office.</li><li>Bathroom</li><li>Pink Bedroom</li><li>Office</li><li>Master Bedroom - A Holy Oil bottle can sometimes spawn on top of a wooden dresser.</li><li>Closet Room - There is a closet in this room.</li><li>Master Bathroom</li></ul><h4>Closets</h4><p>There are 3 Closets in Lilim Lane. File:Closerts.png|The Closet in the Blue Bedroom File:Clst.png|The Closet in the Staff Quarters File:Closte.png|The Closet in the Closet Room </p><h3>Cursed Objects</h3><h4>Fortune Teller</h4><p>The Fortune Teller has multiple spawn locations in Lilim Lane. Up to 3-5 Fortune Coins may spawn at: Closet Room, Kitchen, Staff Quarters (x2), Pink Bedroom, Master Bedroom (x2), Staff Bathroom, Office (x2), F2 Hallway  Fortune Teller (Lilim Lane) 1.png|The Fortune Teller outside, past the Laundry. Fortune Teller (Lilim Lane) 2.png|The Fortune Teller at the side of the Pink Bedroom. Fortune Teller (Lilim Lane) 3.png|The Fortune Teller at the side of the Office. </p><h4>Haunted Mirror</h4><p>The Haunted Mirror has multiple spawn locations in Lilim Lane.</p><p> Haunted Mirror (Lilim Lane) 1.png|The Haunted Mirror on the wall in the Foyer near the Living Room Haunted Mirror (Lilim Lane) 2.png|The Haunted Mirror on the wall in the Staff Quarters Haunted Mirror (Lilim Lane) 3.png|The Haunted Mirror on the wall in the Office Haunted Mirror (Lilim Lane) 4.png|The Haunted Mirror on the wall in the F1 Hallway, near the Kitchen. </p><h4>Magnifying Glass</h4><p>The Magnifying Glass has multiple spawn locations in Lilim Lane. </p><p>Magnifying Glass (Lilim Lane).png|The Magnifying Glass on the wooden console table in the F2 Hallway. Magnifying Glass (Lilim Lane) 1.png|The Magnifying Glass on the counter in the Kitchen. Magnifying Glass (Lilim Lane) 2.png|The Magnifying Glass on the bathroom vanity in the Master Bathroom. </p><h4>Music Box</h4><p>The Music Box has multiple spawn locations in Lilim Lane.  Music Box (Lilim Lane) 1.png|The Music Box on the coffee table in the Living Room Music Box (Lilim Lane) 2.png|The Music Box on the table next to the entrance in the Foyer Music Box (Lilim Lane) 3.png|The Music Box on the desk in the Office Music Box (Lilim Lane) 4.png|The Music Box on the table in the Office Music Box (Lilim Lane) 5.png|The Music Box on the table in the Master Bathroom Music Box (Lilim Lane) 6.png|The Music Box on the desk in the Pink Bedroom Music Box (Lilim Lane) 7.png|The Music Box on top of the chest in the Master Bedroom Music Box (Lilim Lane) 8.png|The Music Box on top of the nightstand in the Blue Bedroom Music Box (Lilim Lane) 9.png|The Music Box on the cabinet between the photos in Foyer, under the stairwell </p><h4>Summoning Circle</h4><p>The Summoning Circle has multiple spawn locations in Lilim Lane.</p><p> Summoning Circle (Lilim Lane).png|The Summoning Circle outside, past the Laundry. Summoning Circle (Lilim Lane) 2.png|The Summoning Circle in the Master Bathroom. Summoning Circle (Lilim Lane) 3.png|The Summoning Circle in the Office. </p><h4>Umbra Board</h4><p>The Umbra Board has multiple spawn locations in Lilim Lane.  Umbra Board (Lilim Lane) 1.png|The Umbra Board under the table behind the stairs in the Foyer Umbra Board (Lilim Lane) 2.png|The Umbra Board on the table in the Blue Bedroom Umbra Board (Lilim Lane) 3.png|The Umbra Board on the table in the Living Room Umbra Board (Lilim Lane) 4.png|The Umbra Board on the desk in the Pink Bedroom Umbra Board (Lilim Lane) 5.png|The Umbra Board on the table in the F2 Hallway Umbra Board (Lilim Lane) 6.png|The Umbra Board on the table in the Master Bedroom Umbra Board (Lilim Lane) 7.png|The Umbra Board on the table in the Closet Room Umbra Board (Lilim Lane) 8.png|The Umbra Board on the floor in the Master Bathroom </p><h3>Additional Info</h3><ul><li>The creation of this map was inspired by Filipino architecture, specifically resembling a báhay na bató based on its exterior. This is very likely as the map’s creator, w4570, was confirmed to be Filipino.</li></ul>",
   "file": "LilimLane.png",
   "img": "img/sites/lilim-lane.webp"
  },
  {
   "id": "cafe",
   "name": "Cafe",
   "size": "Medium",
   "level": 7,
   "rooms": "16",
   "floors": "2",
   "quote": "HVNLY Coffee has had a ton of customers harmed by flying furniture.",
   "es": "Cafetería de madera de dos plantas (HVNLY Cafe), amplia y con muchos asientos. Creada por @w4570 con @AskForHeaven; añadida en la V1.3.0.",
   "lead": "<p>Cafe is a two-story Medium Job Site that can be unlocked at Level 7. This cafe is also known as HVNLY Cafe, the name of the store as seen in front. It presents as a comfortable, wooden cafe with a large space and lots of seats for all of their customers. This site was created by @w4570, with the help of @AskForHeaven, and added to the game on V1.3.0.</p>",
   "body": "<p>Cafe is a two-story Medium Job Site that can be unlocked at Level 7. This cafe is also known as HVNLY Cafe, the name of the store as seen in front. It presents as a comfortable, wooden cafe with a large space and lots of seats for all of their customers. This site was created by @w4570, with the help of @AskForHeaven, and added to the game on V1.3.0.</p><h3>Layout</h3><h3>Structure</h3><p>Cafe has a total of 16 rooms: 11 on the 1st floor and 5 on the 2nd floor.</p><h4>Closets</h4><p> File:Closet 1 Cafe.png|The Closet in the Cleaning Room. File:Closet 2 Cafe.png|The Closet in the Storage Room. </p><h3>Coffee</h3><p>:''Not to be confused with Energy Drink's Coffee Skin.'' Coffee affects the hunters in mainly beneficial ways, this is exclusive to the Cafe Job Site.<br> First find and pick up a Coffee Cup, an exclusive item only to this site; about 1-7 Coffee Cups can spawn on this map. The cup must be first filled with coffee using the coffee machine, located in the Coffee Bar behind the counter.</p><p>Near the coffee machine can be found 4 pumps labeled with a flavor, using these pumps will add the corresponding flavor into the coffee being held. You cannot add the same flavor more than once and flavors can be combined in any order (ex: Caramel -> Mocha -> Vanilla is the same as Mocha -> Vanilla -> Caramel). File:CoffeeCup.webp|Example of a Coffee Cup in-game. </p><h4>Coffee Perks</h4><p>Each flavor provides a unique perk, when combined with other flavors will add a perk and/or enhance an existing perk. Perks cannot be stacked, however, a perk with a higher % can replace a lower % perk (ex: +10% -> 20% Night Vision) (You can have multiple active perks however)</p><ul><li>Adrenaline Boost - Gradually increases your speed the longer you are sprinting until it hits x1.5 speed. Speed may carry over after recently sprinting.</li><li>EMF Range - Affects how far EMF readings span.</li><li>Energy Drain - How fast your energy decreases.</li><li>Energy Drain Aura - Ditto but affects other hunters around you, similar to how Candles work.</li><li>Night Vision - Brightens the darkness of the environment's ambience in the player's field-of-view.</li><li>Ghost Sense - Causes your screen to be surrounded by a dark vignette when in close proximity to the ghost. Works even when the ghost is not visible.</li><li>Speed - Affects both walk and sprint speed.</li><li>Sprint Speed - Affects only the speed while sprinting.</li><li>Spirit Box Range - Affects how far the Spirit Box's responses can reach the ghost.</li><li>Stamina Regen - Recovery after using up stamina.</li></ul>",
   "file": "Cafe.png",
   "img": "img/sites/cafe.webp"
  },
  {
   "id": "bridgewood-drive",
   "name": "Bridgewood Drive",
   "size": "Medium",
   "level": 16,
   "rooms": "17",
   "floors": "3",
   "quote": "One of our high-end clients reported unusual activity at their mansion located in the forest.",
   "es": "Casa moderna y minimalista de tres plantas, con habitaciones amplias. Creada por @w4570; añadida en la V1.5.0.",
   "lead": "<p>Bridgewood Drive, also commonly referred to as Bridgewood, is a three-story Medium Job Site that can be unlocked at Level 16. This house is well-furnished in a modern, minimalist style with its spacious rooms and many floors. This site was created by @w4570 and added to the game on V1.5.0.</p>",
   "body": "<p>Bridgewood Drive, also commonly referred to as Bridgewood, is a three-story Medium Job Site that can be unlocked at Level 16. This house is well-furnished in a modern, minimalist style with its spacious rooms and many floors. This site was created by @w4570 and added to the game on V1.5.0.</p><h3>Structure</h3><p>Bridgewood Drive has a total of 17 rooms: 2 on the Ground floor, 8 on the 1st floor and 7 on the 2nd floor.</p><h4>Closets</h4><p> File:CLASTE2.png|The First Closet in the Master Bathroom File:CLASTE.png|The Second Closet in the Master Bathroom </p><h3>Cursed Objects</h3><h4>Fortune Teller</h4><p>The Fortune Teller has multiple spawn locations in Bridgewood Drive.<br> Up to 3-5 Fortune Coins may spawn at: Den, Master Bedroom (x2), F1 Bathroom, Laundry Room, F1 Hallway, Black Bedroom, Dining Room, Living Room, F2 Bathroom  Fortune Teller (Bridgewood Drive).png|The Fortune Teller in the Garage. </p><h4>Haunted Mirror</h4><p>The Haunted Mirror has multiple spawn locations in Bridgewood Drive.  Haunted Mirror (Bridgewood).png|The Haunted Mirror hanging on a wall in the Garage. Haunted Mirror (Bridgewood) 2.png|The Haunted Mirror hanging on a wall to the left of the F1 Bathroom Door. Haunted Mirror (Bridgewood) 3.png|The Haunted Mirror hanging on a wall left of the sink in the Master Bathroom. </p><h4>Magnifying Glass</h4><p>The Magnifying Glass has multiple spawn locations in Bridgewood Drive.  Magnifying Glass (Bridgewood).png|The Magnifying Glass on the shelving unit in the F2 Hallway. Magnifying Glass (Bridgewood) 1.png|The Magnifying Glass on a shelf in the closet in the Closet Room. Magnifying Glass (Bridgewood) 2.png|The Magnifying Glass on top of a cardboard box in the Storage Room </p><h4>Music Box</h4><p>The Music Box has multiple spawn locations in Bridgewood Drive.  Music Box (Bridgewood) 1.jpeg|The Music Box on the half-wall behind the bed in the Master Bedroom. Music Box (Bridgewood) 2.jpeg|The Music Box on the white shelf in the Den. </p><h4>Summoning Circle</h4><p>The Summoning Circle has multiple spawn locations in Bridgewood Drive.  Summoning Circle (Bridgewood) 1.png|The Summoning Circle in the middle of the F2 Hallway. Summoning Circle (Bridgewood) 2.jpeg|The Summoning Circle in the middle of the Storage Room. </p><h4>Umbra Board</h4><p>The Umbra Board has multiple spawn locations in Bridgewood Drive.  Umbra Board (Bridgewood).png|The Umbra Board leaning inside a higher cabinet in the Kitchen. Umbra Board (Bridgewood) 2.png|The Umbra Board inside a closet in the Black Bedroom. Umbra Board (Bridgewood) 3.jpeg|The Umbra Board on top of the coffee table in the Living Room. </p><h3>Additional Info</h3><ul><li>This map was known as \"Maple Ridge Drive\" as a placeholder name when first revealed.</li><li>This map was initially planned to be released on V1.4.0, but pushed back to the next update.</li><li>The fuse box has a chance to appear in one of three locations. This occurrence is present only in this map, while the fuse box in other job sites only appears either at one or two locations.</li></ul>",
   "file": "BridgewoodDrive.png",
   "img": "img/sites/bridgewood-drive.webp"
  },
  {
   "id": "oakbridge-estates",
   "name": "Oakbridge Estates",
   "size": "Medium",
   "level": 25,
   "rooms": "25",
   "floors": "N/A",
   "quote": "A haunting has been reported somewhere on this estate, though the exact origin within the property remains unknown.",
   "es": "Vecindario con un gran patio que conecta tres mansiones, un almacén público y un edificio precintado. Cada casa tiene un estilo cultural distinto. Creado por @w4570; añadido en la V1.9.0.",
   "lead": "<p>Oakbridge Estates is a neighborhood Medium Job Site that can be unlocked at Level 25. This neighborhood consists of a large courtyard that connects to three estates, a public storage hall, and a closed-off building with caution tape. Each estate resembles different cultural styles based on their owners. This site was created by @w4570 and added to the game on V1.9.0.</p>",
   "body": "<p>Oakbridge Estates is a neighborhood Medium Job Site that can be unlocked at Level 25. This neighborhood consists of a large courtyard that connects to three estates, a public storage hall, and a closed-off building with caution tape. Each estate resembles different cultural styles based on their owners. This site was created by @w4570 and added to the game on V1.9.0.</p><h3>Structure</h3><p>Oakbridge Estates has a total of 25 rooms: the Courtyard, 3 in the Storage Hall, 7 in Estate 561, 9 in Estate 562, and 5 in Estate 563. 20 of these rooms can be assigned as a ghost room.</p><h3>Cursed Objects</h3><h4>Fortune Teller</h4><p>The Fortune Teller has multiple spawn locations in Oakbridge Estates.<br> Up to 3-5 Fortune Coins may spawn at: Storage Hallway, 561 Office, 561 Dining Room, 561 Bedroom, 562 Den, 562 Bathroom, 562 Living Room, 562 Master Bedroom, 563 Living Room, 563 Bathroom, 563 Bedroom  Fortune Teller (Oakbridge Estates) 1.png|The Fortune Teller at the corner of the of 561 Storage Room. Fortune Teller (Oakbridge Estates).png|The Fortune Teller next to a nightstand in the 561 Office. </p><h4>Haunted Mirror</h4><p>The Haunted Mirror has multiple spawn locations in Oakbridge Estates.  Haunted Mirror (Oakbridge Estates).png|The Haunted Mirror on the wall in the 561 Bedroom. Haunted Mirror (Oakbridge Estates) 2.png|The Haunted Mirror on the wall in the 562 Master Bathroom. Haunted Mirror (Oakbridge Estates) 1.png|The Haunted Mirror on the wall in the 563 Bathroom. </p><h4>Magnifying Glass</h4><p>The Magnifying Glass has multiple spawn locations in Oakbridge Estates.  Magnifying Glass (Oakbridge) 2.png|The Magnifying Glass on the wooden sideboard in the 561 Dining Room. Magnifying Glass (Oakbridge).png|The Magnifying Glass on top of a dresser in the 562 Living Room. Magnifying Glass (Oakbridge) 1.png|The Magnifying Glass on the desk in the 563 Bedroom. </p><h4>Music Box</h4><p>The Music Box has multiple spawn locations in Oakbridge Estates.  Music Box (Oakbridge Estates) 5.png|The Music Box on the lower shelf in the Storage Hallway. Music Box (Oakbridge Estates) 1.png|The Music Box on the bottom shelf in the 561 Office. Music Box (Oakbridge Estates) 4.png|The Music Box on the counter in the 561 Kitchen. Music Box (Oakbridge Estates).png|The Music Box on the shelf in the 562 Bedroom. Music Box (Oakbridge Estates) 3.png|The Music Box on the built-in bookshelf in the 562 Living Room. Music Box (Oakbridge Estates) 2.png|The Music Box on the floor near a shelf in the 563 Living Room. </p><h4>Summoning Circle</h4><p>The Summoning Circle has multiple spawn locations in Oakbridge Estates.  Summoning Circle (Oakbridge Estates).png|The Summoning Circle in the 563 Storage Room. Summoning Circle (Oakbridge Estates) 2.png|The Summoning Circle in the 562 Kitchen. Summoning Circle (Oakbridge Estates) 1.png|The Summoning Circle in the 563 Bedroom. </p><h4>Umbra Board</h4><p>The Umbra Board has multiple spawn locations in Oakbridge Estates.  Umbra Board (Oakbridge Estates).png|The Umbra Board on the coffee table in the 561 Living Room. Umbra Board (Oakbridge Estates) 2.png|The Umbra Board leaning against the shower partition in the 561 Bathroom. Umbra Board (Oakbridge Estates) 1.png|The Umbra Board on the dining table in the 562 Dining Room. Umbra Board (Oakbridge Estates) 3.png|The Umbra Board leaning against the shower partition in the 562 Bathroom. Umbra Board (Oakbridge Estates) 4.png|The Umbra Board on the counter in the 563 Dining Room. </p><h3>Additional Info</h3><ul><li>The Courtyard can be accessed by the ghost despite being outside.</li><li>During its early stages of development, Oakbridge Estates was originally referred to as \"Bungalow Court\" as seen in a post from @w4570.</li></ul>",
   "file": "OakbridgeEstates.png",
   "img": "img/sites/oakbridge-estates.webp"
  },
  {
   "id": "manor",
   "name": "Manor",
   "size": "Medium",
   "level": 28,
   "rooms": "15",
   "floors": "2",
   "quote": "The owner of this Manor returned from a vacation to find several household items misplaced.",
   "es": "Mansión mediana de dos plantas. Creada por @nokomls y @w4570; añadida en la V1.14.0.",
   "lead": "<p>Manor is a Medium Job Site that can be unlocked at Level 28. It presents a medium sized, two-story manor. This site was created by @nokomls and @w4570, and added to the game on V1.14.0.</p>",
   "body": "<p>Manor is a Medium Job Site that can be unlocked at Level 28. It presents a medium sized, two-story manor. This site was created by @nokomls and @w4570, and added to the game on V1.14.0.</p><h3>Layout</h3><p> Manor Layout.png|Map Layout (by: @inazzan)<br> (Last Updated: 12/05/2026) </p><h3>Structure</h3><p>Manor has a total of 15 rooms.</p><h3>Closets</h3><p>There are 8 Closets in Manor.</p><h3>Cursed Objects</h3><h4>Fortune Teller</h4><p>The Fortune Teller has multiple spawn locations in Manor.<br> At least 3 Fortune Coins may spawn at: Blue Bedroom (side table), Purple Bedroom (bed bench), Dark Blue Bedroom (sofa), Green Bedroom (bed), Grey Bedroom (floor), Dark Red Library (stool), Purple Library (side table), Dining Room (dining table), Dining Room (plant table), F2 Hallway (in front of Green Bedroom), F2 Hallway (near Office)  Fortune Teller (Manor).png|The Fortune Teller at the side of the Office. Fortune Teller (Manor) 1.png|On the 2F balcony of the Entrance Hall. Fortune Teller (Manor) 2.png|At the end of the F2 Hallway on the Dining Room side. </p><h4>Haunted Mirror</h4><p>The Haunted Mirror has multiple spawn locations in Manor.  Haunted Mirror (Manor).png|In the F2 Hallway near the Dining Room. Haunted Mirror (Manor) 1.png|In the F2 Hallway near the Purple Library. Haunted Mirror (Manor) 2.png|In the General Bathroom. </p><h4>Magnifying Glass</h4><p>The Magnifying Glass spawns in the Dining Room in Manor.  Magnifying Glass (Manor).png|On a side table in the Dining Room. Magnifying Glass (Manor) 1.png|On a table near the closet in the Entrance hall. </p><h4>Music Box</h4><p>The Music Box has multiple spawn locations in Manor.  Music Box (Manor).png|Beside the bed in the Green Bedroom. Music Box (Manor) 1.png|On a side table in the Library. Music Box (Manor) 2.png|On a table in the Grey Bedroom. </p><h4>Summoning Circle</h4><p>The Summoning Circle has multiple spawn locations in Manor.  Summoning Circle (Manor).png|On the carpet in the Library. Summoning Circle (Manor) 1.png|In the Purple Bedroom. Summoning Circle (Manor) 2.png|In the Furniture Room. </p><h4>Umbra Board</h4><p>The Umbra Board has multiple spawn locations in Manor.  Umbra Board (Manor).png|On a table in the Dark Red Library. Umbra Board (Manor) 1.png|Near the closet in the Floral Bedroom. </p>",
   "file": "Manor.png",
   "img": "img/sites/manor.webp"
  },
  {
   "id": "catacombs",
   "name": "Catacombs",
   "size": "Medium",
   "level": 30,
   "rooms": "19",
   "floors": "1",
   "quote": "These Catacombs have been abondoned for years, yet urban explorers report hearing strange sounds from just beyond the door.",
   "es": "Catacumbas de una planta con 19 salas. Creadas por @w4570; añadidas en la V1.12.0.",
   "lead": "<p>Catacombs, is a single-story Medium Job Site that can be unlocked at Level 30. This site was created by @w4570 and added to the game on V1.12.0.</p>",
   "body": "<p>Catacombs, is a single-story Medium Job Site that can be unlocked at Level 30. This site was created by @w4570 and added to the game on V1.12.0.</p><h3>Structure</h3><p>Catacombs has a total of 19 rooms.</p><h4>Closets</h4><p> File:Demonology Catacombscloset Shrine.jpeg|The Closet in the Shrine. File:Demonology_Catacombscloset_Loculi.jpeg|The Closet in the Loculi Gallery File:Demonology Catacombscloset Martyrcrypt.jpeg|The Closet in the Martyrs Crypt. File:Demonology Catacombscloset Sealedarchive.jpeg|The Closet in the Sealed Archive. File:Demonology Catacombscloset Office.jpeg|The Closet in the Office. </p><h3>Cursed Objects</h3><h4>Fortune Teller</h4><p>Up to 3-5 Fortune Coins may spawn at: Antechamber (unconfirmed), Reliquary Chamber, Baptistery, Votive Chamber, Sealed Archive, Chapel  Catacombs_Fortuneman.jpeg|In the Ossuary. Catacombs_Fortuneman2.jpeg|In the Antechamber.</p><h4>Haunted Mirror</h4><p>The Haunted Mirror has multiple spawn locations in Catacombs.  Catacombs_Mirror.jpeg|Nearby the Shrine. </p><h4>Magnifying Glass</h4><p>The Magnifying Glass has multiple spawn locations in Catacombs.  Catacombs_Magnifying.jpeg|In the West Hallway. Catacombs_Magnifying2.jpeg|In the Ossuary. </p><h4>Music Box</h4><p>The Music Box has multiple spawn locations in Catacombs.  Demonology_Catacombs_Musicbox.jpeg|In Votive Chamber. Catacombs Musicbox2.jpeg|In the Ossuary. </p><h4>Summoning Circle</h4><p>The Summoning Circle has multiple spawn locations in Catacombs.  Demonology_Catacombs_Ritual.png|In Votive Chamber. </p><h4>Umbra Board</h4><p>The Umbra Board has multiple spawn locations in Catacombs.  Catacombs_Umbraboard.jpeg|In the Shrine. </p><h3>Additional Info</h3><ul><li>Through out the map, there are texts in Latin as well as statues and banners of the Abbadon. This shows that the Abbadon has a lore connection to the Catacombs.</li></ul>",
   "file": "Catacombs.png",
   "img": "img/sites/catacombs.webp"
  },
  {
   "id": "prison",
   "name": "Prison",
   "size": "Large",
   "level": 10,
   "rooms": "28",
   "floors": "2",
   "quote": "The state had to shut down their prison due to several injuries caused by a ghost.",
   "es": "La «Inescapable Prison», prisión de dos plantas: zona de policía y visitas al entrar, celdas en el resto. Creada originalmente por @AskForHeaven, @Ostinyo y @Disgruntled_Skeleton; rediseñada por @w4570 en la V1.10.0.",
   "lead": "<p>The Prison is a two-story Large Job Site that can be unlocked at Level 10. This prison is known as the \"Inescapable Prison\". The first area upon walking in are dedicated to police and visitors, while the rest of the site are for the prisoners. This site was originally created by @AskForHeaven, @Ostinyo, and @Disgruntled_Skeleton; it was then added during the game's first release, but its appearance was completely revamped on V1.10.0 by @w4570.</p><p>''(Prison's previous look can be found here.)''</p>",
   "body": "<p>The Prison is a two-story Large Job Site that can be unlocked at Level 10. This prison is known as the \"Inescapable Prison\". The first area upon walking in are dedicated to police and visitors, while the rest of the site are for the prisoners. This site was originally created by @AskForHeaven, @Ostinyo, and @Disgruntled_Skeleton; it was then added during the game's first release, but its appearance was completely revamped on V1.10.0 by @w4570.</p><p>''(Prison's previous look can be found here.)''</p><h3>Structure</h3><p>Prison has a total of 46 rooms:</p><h3>Prisoners</h3><p>Living inside the cells of this prison are NPCs who are incarcerated prisoners who serve as indicators to the ghost's actions based on their animations. This is exclusive to the Prison Job Site.<br>  PrisonPrisoners1.mp4 PrisonPrisoners2.mp4  These prisoners have unique animations that will play when the ghost is hunting and when affected by Wither evidence.</p><h3>Cursed Objects</h3><h4>Fortune Teller</h4><p>The Fortune Teller has multiple spawn locations in Prison.<br> Up to 5-8 Fortune Coins may spawn at: Utility Room F1 (x1) TBA  File:Fortune Teller Prison Light Control Room F1.png|In the Utility Room on F1. Fortune Teller (Prison Revamp).png|In the middle of the Block B Hallway. Fortune Teller (Prison Revamp) 1.png|Next to the metal detector in the Prison Intake. </p><h4>Haunted Mirror</h4><p>The Haunted Mirror has multiple spawn locations in Prison.  Haunted Mirror (Prison Revamp).png|On the wall in the Admin Restroom. Haunted Mirror (Prison Revamp) 1.png|On the wall in the Showers. Haunted Mirror (Prison Revamp) 2.png|In the middle of the Program Room. Haunted Mirror (Prison Revamp) 3.png|On the wall between two windows in the Infirmary. Haunted Mirror (Prison Revamp) 4.png|On the wall next to a door in the Block A Guard Room F2. </p><h4>Magnifying Glass</h4><p>The Magnifying Glass has multiple spawn locations in Prison.  Magnifying Glass (Prison Revamp).png|On a library bookshelf in the Library. Magnifying Glass (Prison Revamp) 1.png|In front of the Yard door in the Security Hallway. Magnifying Glass (Prison Revamp) 2.png|Beneath a wall-mounted bed in the Cell B02. Magnifying Glass (Prison Revamp) 3.png|On a shelf in the Prison Intake. Magnifying Glass (Prison Revamp) 4.png|On a counter next to some pill bottles in the Infirmary. Magnifying Glass (Prison Revamp) 5.png|On a desk in the Guards Office. Magnifying Glass (Prison Revamp) 6.png|Under the sink in the Cell A06. </p><h4>Music Box</h4><p>The Music Box has multiple spawn locations in Prison.  Music Box (Prison Revamp).png|Under a bench in the Holding Cell. Music Box (Prison Revamp) 1.png|On the visitation booth counter in the Visitation Room. Music Box (Prison Revamp) 2.png|On a bottom shelf in the Mail Room. Music Box (Prison Revamp) 3.png|On a workbench in the Workshop. Music Box (Prison Revamp) 4.png|Beneath a wall-mounted bed in the Cell B10. Music Box (Prison Revamp) 5.png|Under a row of waiting chairs in the Prison Intake. Music Box (Prison Revamp) 6.png|On the floor beside the cell bars in the Cell A10. Music Box (Prison Revamp) 7.png|On a reception desk in the Lobby. Music Box (Prison Revamp) 8.png|Behind a pillar next to a rack of basketballs in the Block B Yard. </p><h4>Summoning Circle</h4><p>The Summoning Circle has multiple spawn locations in Prison.  Summoning Circle (Prison Revamp).png|At the front of the Classroom. Summoning Circle (Prison Revamp) 1.png|In the middle of the Workshop. Summoning Circle (Prison Revamp) 2.png|Under the hoop in the Block B Yard. Summoning Circle (Prison Revamp) 3.png|In the middle of the Showers. </p><h4>Umbra Board</h4><p>The Umbra Board has multiple spawn locations in Prison.  Umbra Board (Prison Revamp).png|Under a bed in the Cell A19. Umbra Board (Prison Revamp) 1.png|Under a desk in the Office. Umbra Board (Prison Revamp) 2.png|On a bench in the Cafeteria. Umbra Board (Prison Revamp) 3.png|On the bottom shelf in the Utility Room. Umbra Board (Prison Revamp) 4.png|Leaning against the wall in the Staff Restroom. Umbra Board (Prison Revamp) 5.png|On the bottom shelf in the Library. </p><h3>Additional Info</h3><ul><li>This map is inspired by a similar Prison styled map from VRChat: Prison Escape with permissions from Ostinyo, hence why his name is on the credits.</li><li>The map's previous version was directly modeled and laid out after the map.</li></ul>",
   "file": "New Prison logo.png",
   "img": "img/sites/prison.webp"
  },
  {
   "id": "school",
   "name": "School",
   "size": "Large",
   "level": 13,
   "rooms": "29",
   "floors": "2",
   "quote": "Several students have been injured by objects thrown seemingly by nothing.",
   "es": "La «Black Magic Academy» (BMA): colegio de dos plantas accesibles con pasillos largos y muchas aulas. Creado por @w4570 y @AskForHeaven; añadido en la V1.1.0.",
   "lead": "<p>School is a two-story Large Job Site that can be unlocked at Level 13. This school, also known as \"Black Magic Academy\" or BMA, is technically a 4-story building by design; however, only the first two floors are accessible. It presents to be a large school with its long hallways and many rooms, with some of these rooms being exclusive to the staff. This site was created by @w4570 and @AskForHeaven and added to the game on V1.1.0.</p>",
   "body": "<p>School is a two-story Large Job Site that can be unlocked at Level 13. This school, also known as \"Black Magic Academy\" or BMA, is technically a 4-story building by design; however, only the first two floors are accessible. It presents to be a large school with its long hallways and many rooms, with some of these rooms being exclusive to the staff. This site was created by @w4570 and @AskForHeaven and added to the game on V1.1.0.</p><h3>Layout</h3><h3>Structure</h3><p>School has a total of 29 rooms: 14 on the 1st floor and 15 on the 2nd floor. Only 25 of these rooms can be assigned as a ghost room.</p><h4>Closets</h4><p> File:SchoolCloset(1).png|The Closet in the Faculty Room. </p><h3>Cursed Objects</h3><h4>Fortune Teller</h4><p>The Fortune Teller has multiple spawn locations in School.<br> Up to 5-8 Fortune Coins may spawn at: Cafeteria, Library, F2 Bathroom 2, Science Classroom, Meeting Room, 'Steven's Room, Common Room, Admin Office, Nurses Office, Kitchen (x2)'  Fortune Teller (School).png|The Fortune Teller at the corner of Stairwell 2. Fortune Teller (School) 1.png|The Fortune Teller at the side of the Lounge. </p><h4>Haunted Mirror</h4><p>The Haunted Mirror has multiple spawn locations in School.  Haunted Mirror (School) 1.png|The Haunted Mirror hanging on a pillar in the Cafeteria. Haunted Mirror (School) 2.png|The Haunted Mirror hanging above the globe in the History Classroom. Haunted Mirror (School) 3.png|The Haunted Mirror on top of one of the tables in Common Room. Haunted Mirror (School) 4.png|The Haunted Mirror hanging on a wall above the light switch in the Library. Haunted Mirror (School) 5.png|The Haunted Mirror on the wall in Meeting Room 2. Haunted Mirror (School) 6.png|The Haunted Mirror hanging on a wall in the Math Classroom. </p><h4>Magnifying Glass</h4><p>The Magnifying Glass has multiple spawn locations in School.  Magnifying Glass (School).png|The Magnifying Glass on the cabinet in the Nurses Office. Magnifying Glass (School) 1.png|The Magnifying Glass on a cubicle desk in the Faculty Office. Magnifying Glass (School) 2.png|The Magnifying Glass on the serving counter in the Cafeteria. </p><h4>Music Box</h4><p>The Music Box has multiple spawn locations in School.  Music Box (School) 1.png|The Music Box on the white desk in the Library. Music Box (School) 2.png|The Music Box on one of the desks in the cubicles in Admin Office. Music Box (School) 3.png|The Music Box on the teacher's desk in the English Classroom. The naturally spawned Energy Drink can also be seen. Music Box (School) 4.png|The Music Box on top of a chair in the Music Room. Music Box (School) 5.png|The Music Box on the lowest shelf in the Common Room. Music Box (School) 6.png|The Music Box on the table in Meeting Room 2. Music Box (School) 7.png|The Music Box on one of the desks in Facility Office. Music Box (School) 8.png|The Music Box on one of the tables between two computers in the Computer Lab. </p><h4>Summoning Circle</h4><p>The Summoning Circle has multiple spawn locations in School.  Summoning Circle (School) 1.png|The Summoning Circle in the empty space on the floor of the Music Room. Summoning Circle (School) 2.png|The Summoning Circle in the middle of Steven's Room. Summoning Circle (School) 3.png|The Summoning Circle is near the pin board on the wall in the Lounge. </p><h4>Umbra Board</h4><p>The Umbra Board has multiple spawn locations in School.  Umbra Board (School) 1.png|The Umbra Board on one of the tables in Common Room. Umbra Board (School) 2.png|The Umbra Board on the floor in the Men's Restroom on the 2nd floor (F2 Restroom 1) Umbra Board (School) 3.png|The Umbra Board on one of the tables in Science Classroom. Umbra Board (School) 4.png|The Umbra Board on the table in Meeting Room. Umbra Board (School) 5.png|The Umbra Board on the floor under the table in Admin Office. Umbra Board (School) 6.png|The Umbra Board on one of the tables in Math Classroom. Umbra Board (School) 7.png|The Umbra Board on the orange table in the middle of Lounge. Umbra Board (School) 8.png|The Umbra Board under the metal counter in Kitchen. </p><h3>Additional Info</h3><ul><li>Professor Stevens is a reference to one of the developers, Steven_Spectacle, where his avatar can also be seen.</li><li>The Seventh Trumpet can be heard playing on loop in Steven's Room.</li></ul>",
   "file": "School.png",
   "img": "img/sites/school.webp"
  },
  {
   "id": "asylum",
   "name": "Asylum",
   "size": "Large",
   "level": 20,
   "rooms": "38",
   "floors": "3",
   "quote": "This 20th century Lunatic Asylum has long been subject of haunting rumors, and the state has decided to do something about it.",
   "es": "El «Psiquiátrico Abandonado»: manicomio de tres plantas, desordenado y vandalizado. Creado por @w4570; añadido en la V1.7.0.",
   "lead": "<p>Asylum is a three-story Large Job Site that can be unlocked at Level 20. This asylum is also known as the \"Psychiatric Hospital\" or \"Abandoned Asylum\". The asylum seems cluttered, vandalized, and run-down, giving the site an eerie feeling all around. This site was created by @w4570 and added to the game on V1.7.0.</p>",
   "body": "<p>Asylum is a three-story Large Job Site that can be unlocked at Level 20. This asylum is also known as the \"Psychiatric Hospital\" or \"Abandoned Asylum\". The asylum seems cluttered, vandalized, and run-down, giving the site an eerie feeling all around. This site was created by @w4570 and added to the game on V1.7.0.</p><h3>Layout</h3><p>Map Blueprint Layout (by: @LewisS220808 and @mherse)</p><p>Note: \"Known ghost rooms\" refers to the possible ghost rooms known by the authors of the map.</p><p>''There may be rooms that aren't in purple, yet are actually possible ghost rooms<br>(Last Updated: 28/01/2026) - ''</p><p>  File:Asylum basement.png|Basement File:Capture d'écran 2026-01-28 021914.png|2nd Floor File:Capture d'écran 2026-01-28 022252.png|Main floor  </p><h3>Structure</h3><p>Asylum has a total of 40 rooms: 6 in the basement, 23 on the 1st floor, and 11 on the 2nd floor.</p><h3>Cursed Objects</h3><h4>Fortune Teller</h4><p>The Fortune Teller has multiple spawn locations in Asylum.<br> Up to 5-8 Fortune Coins may spawn at: White Room, F2 Hallway, Medicine Room, Therapy Room, F1 Hallway(x2), Staff Recreation Room, Reception Office, Mens Staff Room, Chief Physician Room, Kitchen, Surgery Room, Green Sleeping Hall, Basement Hallway, Nurses Restroom, TBA  Fortune Teller (Asylum).png|The Fortune Teller in the F2 Hallway near the Nurses Office. Fortune Teller (Asylum) 1.png|The Fortune Teller in the Hidden Hallway. Fortune Teller (Asylum) 2.png|The Fortune Teller in the Meeting Room. </p><h4>Haunted Mirror</h4><p>The Haunted Mirror has multiple spawn locations in Asylum.  Haunted Mirror (Asylum).png|The Haunted Mirror on the wall in Emergency Restroom. Haunted Mirror (Asylum) 1.png|The Haunted Mirror on the floor of Cafeteria. Haunted Mirror (Asylum) 2.webp|The Haunted Mirror on the floor of Bathroom. Haunted Mirror (Asylum) 3.png|The Haunted Mirror on the wall with graffiti in the Nurses Room. Haunted Mirror (Asylum) 4.png|The Haunted Mirror on the wall in the Private Bedroom. Haunted Mirror (Asylum) 5.png|The Haunted Mirror on the floor next to trash bags in the Basement Hallway. </p><h4>Magnifying Glass</h4><p>The Magnifying Glass has multiple spawn locations in Asylum.  Magnifying Glass (Asylum).png|The Magnifying Glass on the cabinet shelf in the F2 Hallway. Magnifying Glass (Asylum) 1.png|The Magnifying Glass on the top shelf in the Surgery Room. Magnifying Glass (Asylum) 2.png|The Magnifying Glass on the metal bench in the Lobby. </p><h4>Music Box</h4><p>The Music Box has multiple spawn locations in Asylum.  File:Music Box (Asylum).png|The Music Box on top of a desk in the Therapy Room. Music Box (Asylum) 2.png|The Music Box on top of one of the desks in the Emergency Room. File:Music Box(Asylum).png|The Music Box behind the crate on the floor in the Plumbing Room. Music Box (Asylum) 1.png|The Music Box on top of a desk in the Private Bedroom. Music Box (Asylum) 3.png|The Music Box on a wooden desk with a book in the Consultation Room. Music Box (Asylum) 4.png|The Music Box on a small metal table in the Morgue. Music Box (Asylum) 5.png|The Music Box on the floor next to a shelf in the Records Room. Music Box (Asylum) 6.png|The Music Box on top of a nightstand in the Blue Sleeping Hall. Music Box (Asylum) 7.png|The Music Box on the floor in the Surgery Room. </p><h4>Summoning Circle</h4><p>The Summoning Circle has multiple spawn locations in Asylum.  File:Summoning Circle (Asylum).png|The Summoning Circle in the middle of X Ray Lab. File:Summoning Circle (Asylum) 1.png|The Summoning Circle in the middle of two shelves General Storage. File:BasementHallway SummoningCircle.png|The Summoning Circle in the middle of the Basement Hallway. Summoning Circle (Asylum) 2.png|The Summoning Circle in the middle of F1 Hallway. Summoning Circle (Asylum) 3.png|The Summoning Circle in the middle of the Activity Hall. </p><h4>Umbra Board</h4><p>The Umbra Board has multiple spawn locations in Asylum.  Umbra Board (Asylum) 1.png|The Umbra Board leaning against a wall in the Mens Staff Restroom. Umbra Board (Asylum) 2.png|The Umbra Board under a hospital bed in the Green Sleeping Hall. Umbra Board (Asylum) 3.png|The Umbra Board on a table in the Staff Recreation Room. Umbra Board (Asylum) 4.png|The Umbra Board on a desk in the Chief Physician Office. Umbra Board (Asylum) 5.png|The Umbra Board on the lower shelf of the prep table in the Kitchen. Umbra Board (Asylum) 6.png|The Umbra Board leaning against a wall in the Nurses Restroom. Umbra Board (Asylum) 7.png|The Umbra Board lying on the floor in next to a desk in the Medicine Room. Umbra Board (Asylum) 8.png|The Umbra Board lying on a stack of lumber in the Basement Hallway. </p><h3>Additional Info</h3><ul><li>The Fuse Box has a chance to appear in one of four locations. This occurrence is present only in this map, while the fuse box in other job sites only appears either at one or two locations.</li><li>At the Surgery Room, notes on a corkboard reveal information on Marrow, confirming that he has a lore connection to this site.</li><li>There is an image of Human Dr. Ratched shaking hands with an unknown person in the Chief Physician Office.</li></ul>",
   "file": "Asylum.png",
   "img": "img/sites/asylum.webp"
  }
 ],
 "difficulty": {
  "modes": [
   {
    "name": "Easy",
    "mult": "1x",
    "color": "#6f8f5a",
    "points": [
     "75 s de setup",
     "Drenaje de energía más lento",
     "El fantasma caza con energía media ≤ 25 %",
     "Más interacciones de evidencia",
     "Fuse box encendido automáticamente",
     "Todos los fantasmas dejan de cazar tras una kill"
    ]
   },
   {
    "name": "Medium",
    "mult": "1.25x",
    "color": "#b89b3c",
    "points": [
     "45 s de setup",
     "El fantasma caza con energía media ≤ 50 %",
     "Sin modificadores extra"
    ]
   },
   {
    "name": "Hard",
    "mult": "1.5x",
    "color": "#c0703a",
    "points": [
     "30 s de setup",
     "El fantasma caza con energía media ≤ 75 %"
    ]
   },
   {
    "name": "Nightmare",
    "mult": "2x",
    "color": "#a3272a",
    "points": [
     "15 s de setup",
     "Sin grace period; cazas de 36,5 s y cooldown de 25 s",
     "Empiezas al 90 % de energía; el monitor de energía se rompe",
     "Energy Drinks regeneran 30 %",
     "La ghost room cambia con el tiempo",
     "Huellas duran 60 s; Wither tarda 8 min",
     "Más agresividad; sin Cursed Objects"
    ]
   }
  ],
  "custom": [
   {
    "cat": "Evidence",
    "max": "1.61x",
    "items": "Temperatura, evidencia dada, respuestas del Spirit Box, tasa de EMF 5, duración de huellas"
   },
   {
    "cat": "Ghost",
    "max": "0.89x",
    "items": "Duración de caza, energía de caza, cooldown, grace period, probabilidad, velocidad, cambio de sala, agresividad, setup"
   },
   {
    "cat": "Energy",
    "max": "0.22x",
    "items": "Energía inicial, restauración del Energy Drink, drenaje, monitor roto"
   },
   {
    "cat": "Player",
    "max": "0.17x",
    "items": "Velocidad de caminar, linternas rotas, stamina máxima"
   },
   {
    "cat": "Map",
    "max": "0.15x",
    "items": "Nº de Cursed Objects, puertas abiertas, fuse box encendido"
   }
  ],
  "note": "Custom va de 0x (desactivado) a 4.04x. Cada categoría suma su extra sobre 1x base: 1 + 3.04 = 4.04. En V1.15.1 el tope bajó de 4.07x a 4.04x y los ajustes que no afectan a la dificultad máxima (tasa de EMF 5, Spirit Box, duración de huellas...) ya no suben el multiplicador."
 }
};
