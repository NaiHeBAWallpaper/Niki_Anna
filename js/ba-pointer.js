(() => {
  const target = document.querySelector("#ba-pointer-effects");
  const listener = window.wallpaperPropertyListener;
  const { applyUserProperties, applyGeneralProperties, setPaused } = listener;
  const effectScale = 0.4;
  const hoverId = -1;
  const heldButtons = new Set();
  let effect;
  let contextLost = false;
  let effectsEnabled = true;
  let persistentTrail = false;
  let hoverActive = false;
  let paused = false;
  let wallpaperFps = 60;
  let engineFps = Infinity;

  function effectsActive() {
    return Boolean(effect && !contextLost && effectsEnabled && !paused && !document.hidden);
  }

  function releasePointers() {
    effect?.endAll();
    heldButtons.clear();
    hoverActive = false;
  }

  function syncVisibility() {
    const active = effectsActive();
    target.style.visibility = active ? "" : "hidden";
    if (!active) releasePointers();
  }

  function syncFps() {
    effect?.updateConfig({ performance: { maxFps: Math.min(wallpaperFps, engineFps) } });
  }

  const point = event => ({ x: event.clientX, y: event.clientY, space: "client" });

  window.addEventListener("mousedown", event => {
    if (!effectsActive() || event.button < 0 || event.button > 2) return;
    if (persistentTrail) {
      effect.trigger(point(event));
    } else if (effect.begin(event.button, point(event))) {
      heldButtons.add(event.button);
    }
  }, { passive: true });

  window.addEventListener("mousemove", event => {
    if (!effectsActive()) return;
    const position = point(event);
    if (persistentTrail) {
      if (!hoverActive) {
        // Start a hover trail without playing the click burst.
        effect.updateConfig({ click: { enabled: false } });
        hoverActive = effect.begin(hoverId, position);
        effect.updateConfig({ click: { enabled: true } });
      } else {
        effect.move(hoverId, position);
      }
    } else {
      for (const button of heldButtons) effect.move(button, position);
    }
  }, { passive: true });

  window.addEventListener("mouseup", event => {
    if (heldButtons.delete(event.button)) effect.end(event.button);
  }, { passive: true });
  document.documentElement.addEventListener("mouseleave", releasePointers);
  window.addEventListener("blur", releasePointers);
  document.addEventListener("visibilitychange", syncVisibility);

  listener.applyUserProperties = function (props) {
    applyUserProperties?.call(this, props);
    if (props.bapointer) effectsEnabled = props.bapointer.value;
    if (props.bapersistenttrail && props.bapersistenttrail.value !== persistentTrail) {
      persistentTrail = props.bapersistenttrail.value;
      releasePointers();
    }
    if (props.targetfps) {
      wallpaperFps = Math.max(1, props.targetfps.value);
      syncFps();
    }
    syncVisibility();
  };

  listener.applyGeneralProperties = function (props) {
    applyGeneralProperties?.call(this, props);
    if (props.fps) {
      engineFps = Math.max(1, props.fps.value);
      syncFps();
    }
  };

  listener.setPaused = function (isPaused) {
    setPaused?.call(this, isPaused);
    paused = isPaused;
    syncVisibility();
  };

  try {
    effect = BlueArchiveTouchEffect.createTouchEffect({
      target,
      autoBindPointer: false,
      config: {
        performance: { maxFps: wallpaperFps },
        click: { scale: effectScale },
        swipe: { particles: { scale: effectScale } }
      }
    });
    effect.canvas.addEventListener("webglcontextlost", () => {
      contextLost = true;
      syncVisibility();
    });
    effect.canvas.addEventListener("webglcontextrestored", () => {
      contextLost = false;
      syncVisibility();
    });
  } catch (error) {
    console.warn("BA touch effects are unavailable", error);
  }
  syncVisibility();
})();
