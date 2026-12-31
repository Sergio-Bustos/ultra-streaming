/* ============================================================
   MÚSICA DE FONDO (resources/sounds/music.m4a)
   - Activada por defecto en cada carga de la página.
   - El navegador no deja sonar audio hasta que la persona hace clic, toca o
     pulsa una tecla (el scroll por sí solo no cuenta). La música intenta
     arrancar al cargar y, si la bloquean, arranca con la primera interacción.
   - El botón de la nota la pausa o la reanuda. Se ve encendido solo si suena.
   - Se pausa al cambiar de pestaña y sigue donde iba, también al recargar.
   ============================================================ */
(function () {
    'use strict';
    var VOL = 0.6, POS = 'us-musica-pos', fadeT;
    var audio = new Audio(new URL('../../resources/sounds/music.m4a', document.currentScript.src));
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;
    var activada = true;   // false solo si la persona la apaga con el botón

    // ── Botón de la barra ─────────────────────────────────────────────
    var sonidos = document.getElementById('son');
    if (!sonidos) return;
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'music-toggle'; btn.id = 'musicToggle'; btn.title = 'Música';
    btn.setAttribute('aria-label', 'Activar o silenciar música');
    btn.setAttribute('aria-pressed', 'false');
    btn.innerHTML = '<svg class="mi" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle><path class="ms-slash" d="M3.5 3.5l17 17"></path></svg>';
    sonidos.parentNode.insertBefore(btn, sonidos.nextSibling);

    function play() {
        if (!activada || !audio.paused || document.hidden) return;
        var r = audio.play();
        if (r) r.catch(function () {});   // bloqueada: se reintenta en la siguiente interacción
    }

    function paint() {
        var on = !audio.paused;
        btn.classList.toggle('on', on);
        btn.setAttribute('aria-pressed', String(on));
    }

    function fadeIn() {
        clearInterval(fadeT);
        fadeT = setInterval(function () {
            audio.volume = Math.min(VOL, audio.volume + 0.04);
            if (audio.volume >= VOL - 0.001) clearInterval(fadeT);
        }, 60);
    }

    audio.addEventListener('playing', function () { paint(); fadeIn(); });
    audio.addEventListener('pause', function () { clearInterval(fadeT); audio.volume = 0; paint(); });

    btn.addEventListener('click', function () {
        activada = audio.paused;
        if (activada) play(); else audio.pause();
    });

    // Estos escuchas nunca se quitan: si algo detiene la música, el siguiente toque la recupera.
    ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown', 'scroll', 'wheel'].forEach(function (ev) {
        window.addEventListener(ev, function (e) {
            if (e.target instanceof Node && btn.contains(e.target)) return;   // el botón decide por sí mismo
            play();
        }, { capture: true, passive: true });
    });

    document.addEventListener('visibilitychange', function () {
        if (document.hidden) audio.pause(); else play();
    });

    // Recordar el punto de la canción al recargar
    window.addEventListener('pagehide', function () {
        try { sessionStorage.setItem(POS, String(audio.currentTime)); } catch (e) {}
    });
    audio.addEventListener('loadedmetadata', function () {
        try {
            var t = parseFloat(sessionStorage.getItem(POS));
            if (t > 0 && t < audio.duration) audio.currentTime = t;
        } catch (e) {}
    }, { once: true });

    play();
})();
