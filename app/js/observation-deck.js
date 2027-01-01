(() => {
  const DECKZ = ASSET[73],
    CHAIRZ = ASSET[74];
  const ROOMZ = ASSET[75];
  const btn = document.getElementById("deckEnter"),
    emb = document.getElementById("embEnter"),
    chr = document.getElementById("chairEnter");
  let f = null,
    mount = null;
  /* KINO footage: power flash, dirt on the lens, random signal glitches */
  const FLASH_MS = 42;
  const pic = (src, css) => {
    const e = document.createElement("img");
    e.src = src;
    e.alt = "";
    e.style.cssText =
      "position:fixed;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;" + css;
    return e;
  };
  const flashPic = pic(ASSET[76], "z-index:2147483647;background:#000;visibility:hidden");
  document.body.appendChild(flashPic);
  const dirtPic = pic(ASSET[77], "opacity:.75");
  let flashT = 0;
  const flash = () => {
    clearTimeout(flashT);
    flashPic.style.visibility = "visible";
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        flashT = setTimeout(() => (flashPic.style.visibility = "hidden"), FLASH_MS);
      }),
    );
  };
  let gl = null,
    next = 0,
    until = 0,
    seen = 0;
  function glitch(sim) {
    const w = f && f.contentWindow,
      now = performance.now();
    if (!w || !w.draw || !gl) return;
    if (now > next) {
      until = now + 90 + Math.random() * 260;
      next = until + 2500 + Math.random() * 6500;
    }
    const g = gl.getContext("2d");
    if (now > until) {
      if (seen) {
        g.clearRect(0, 0, gl.width, gl.height);
        dirtPic.style.transform = "";
        seen = 0;
      }
      return;
    }
    const W = Math.round(innerWidth * 0.6),
      H = Math.round(innerHeight * 0.6);
    if (gl.width !== W || gl.height !== H) {
      gl.width = W;
      gl.height = H;
    }
    const src = [sim, w.draw()];
    g.clearRect(0, 0, W, H);
    seen = 1;
    for (let n = (1 + Math.random() * 4) | 0; n > 0; n--) {
      const y = (Math.random() * H) | 0,
        bh = Math.min(H - y, (4 + Math.random() * H * 0.09) | 0),
        dx = (Math.random() - 0.5) * W * 0.12;
      if (bh < 1) continue;
      g.globalAlpha = 1;
      g.globalCompositeOperation = "source-over";
      g.fillStyle = "#000";
      g.fillRect(0, y, W, bh);
      for (const c of src)
        if (c.width && c.height)
          g.drawImage(c, 0, (y / H) * c.height, c.width, (bh / H) * c.height, dx, y, W, bh);
      g.globalCompositeOperation = "screen";
      g.globalAlpha = 0.3;
      for (const c of src)
        if (c.width && c.height)
          g.drawImage(c, 0, (y / H) * c.height, c.width, (bh / H) * c.height, -dx * 0.5, y, W, bh);
      g.globalAlpha = 0.22;
      g.fillStyle = Math.random() < 0.5 ? "#7fb4ff" : "#ffffff";
      g.fillRect(0, y, W, 1 + Math.random() * 2);
      for (let i = 0; i < 60; i++)
        g.fillRect(Math.random() * W, y + Math.random() * bh, 2 + Math.random() * 5, 1);
    }
    g.globalAlpha = 1;
    g.globalCompositeOperation = "source-over";
    dirtPic.style.transform =
      Math.random() < 0.5 ? "translate(" + (Math.random() * 6 - 3) + "px,0) scale(1.02)" : "";
  }
  // Forward-looking spot: on the centreline, just above the highest hull near z=60 (the bow is -z).
  function find(ship, v) {
    let y = -1e9;
    ship.updateMatrixWorld(true);
    ship.traverseVisible((m) => {
      if (!m.isMesh || m.isInstancedMesh || m.material.transparent) return;
      const p = m.geometry.attributes.position;
      if (!p) return;
      for (let i = 0, n = Math.ceil(p.count / 900); i < p.count; i += n) {
        v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld);
        ship.worldToLocal(v);
        if (Math.abs(v.x) < 30 && Math.abs(v.z - 60) < 30 && v.y > y && v.y < 200) y = v.y;
      }
    });
    return (y > -1e9 ? y : 30) + 12;
  }
  window.__deckCam = (cam, ship, free) => {
    const w = f && f.contentWindow;
    if (!w || !w.camQ) return;
    const v = cam.position.clone();
    if (mount === null) mount = find(ship, v);
    ship.updateMatrixWorld(true);
    ship.localToWorld(v.set(0, mount, 60));
    cam.position.copy(v);
    ship.getWorldQuaternion(cam.quaternion);
    const q = cam.quaternion.clone();
    const c = w.camQ();
    cam.quaternion.multiply(q.set(c.x, c.y, c.z, c.w));
    cam.fov = w.camFov;
  };
  const enter = (page, solid) => {
    if (f) return;
    window.__skip = solid;
    f = document.createElement("iframe");
    f.style.cssText =
      "position:fixed;inset:0;width:100%;height:100%;border:0;background:transparent;color-scheme:normal";
    f.srcdoc = page.replace("</head>", "<style>#bar{display:none}</style></head>");
    const cv = document.querySelector("body>canvas");
    cv.after(f);
    f.onload = () => {
      const w = f.contentWindow;
      window.deckMenu(false);
      w.focus();
      /* with a keyboard, Esc opens the top menu, so the room's own Back and Portal buttons are not needed */
      if (!matchMedia("(pointer:coarse)").matches) {
        const st = w.document.createElement("style");
        st.textContent = "#kback,#kgate{display:none!important}";
        w.document.head.appendChild(st);
        if (w.flip) {
          const p = document.createElement("button");
          p.id = "deckPortal";
          p.textContent = "Portal";
          p.title = "P";
          p.onclick = () => {
            w.flip();
            p.blur();
          };
          document.getElementById("deckBack").after(p);
        }
      }
      gl = document.createElement("canvas");
      gl.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none";
      f.after(gl, dirtPic);
      next = performance.now() + 1800;
      until = 0;
      flash();
      document.body.classList.add("kino");
      for (const t of ["pointermove", "pointerdown", "keydown", "keyup"])
        w.addEventListener(t, (e) => {
          if (t === "keydown" && e.code === "KeyC" && !e.altKey && !e.ctrlKey && !e.metaKey) {
            e.repeat || window.deckFly();
            return;
          }
          if (t === "keydown" && e.code === "Backspace") {
            e.preventDefault();
            window.deckExit();
            return;
          }
          if (t[0] === "k" && e.code === "KeyP" && w.flip) return;
          if (t[0] === "k" && walkKey(e, t === "keydown")) return;
          if (t === "keyup") return;
          const E = t === "keydown" ? KeyboardEvent : PointerEvent,
            o = {
              bubbles: true,
              key: e.key,
              code: e.code,
              altKey: e.altKey,
              clientX: e.clientX,
              clientY: e.clientY,
              pointerId: e.pointerId,
              pointerType: e.pointerType,
            };
          (t === "pointermove" ? cv : window).dispatchEvent(new E(t, o));
        });
    };
    btn.hidden = emb.hidden = chr.hidden = true;
    const ex = document.createElement("button");
    ex.id = "deckBack";
    ex.textContent = "Exit to Destiny";
    ex.onclick = () => window.deckExit();
    document.getElementById("ui").prepend(ex);
  };
  const pages = {},
    unz = async (z) =>
      await new Response(
        new Blob([Uint8Array.from(atob(z), (c) => c.charCodeAt(0))])
          .stream()
          .pipeThrough(new DecompressionStream("gzip")),
      ).text();
  const room = (button, name, z, solid) =>
    (button.onclick = async () => {
      pages[name] = pages[name] || (await unz(z));
      // lets the room tour put the chair room camera back where it left it
      pages.chair &&
        !pages.chair.includes("window.setView=") &&
        (pages.chair = pages.chair.replace(
          "window.key=(F,oe)=>",
          "window.setView=(Y,P,H)=>{a=Y,o=P,h=H},window.key=(F,oe)=>",
        ));
      enter(pages[name], solid);
    });
  room(btn, "deck", DECKZ, false);
  room(emb, "emb", ROOMZ, true);
  room(chr, "chair", CHAIRZ, true);
  // Leave the deck with the free camera on, so it can orbit the whole ship.
  window.deckFly = () => {
    if (!f) return;
    const b = document.getElementById("bFree"),
      on = b.textContent === "Resume tour";
    window.deckExit();
    if (!on) b.click();
    const cv = document.querySelector("body>canvas");
    for (const d of [-1e4, 2030]) cv.dispatchEvent(new WheelEvent("wheel", { deltaY: d, cancelable: true }));
  };
  addEventListener(
    "keydown",
    (e) => {
      if (f && e.code === "KeyC" && !e.altKey && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        e.stopImmediatePropagation();
        e.repeat || window.deckFly();
      }
    },
    true,
  );
  document.getElementById("bFree").addEventListener(
    "click",
    (e) => {
      if (f) {
        e.stopImmediatePropagation();
        window.deckFly();
      }
    },
    true,
  );
  // FTL shift: ghosted, offset, blue-tinted frames while the jump sound plays (entering and leaving FTL)
  const SHIFT = 2.6;
  let was = null,
    t0 = -1e9,
    fx = null,
    mix = null;
  window.__deckPost = (sim, state) => {
    glitch(sim);
    const inFtl = state === "ftl";
    if (was !== null && inFtl !== was && f) t0 = performance.now();
    was = inFtl;
    const t = (performance.now() - t0) / 1000,
      w = f && f.contentWindow;
    if (!w || !w.draw || t > SHIFT) {
      if (fx) {
        fx.remove();
        fx = null;
      }
      return;
    }
    const W = Math.round(innerWidth * 0.6),
      H = Math.round(innerHeight * 0.6);
    if (!fx || fx.width !== W || fx.height !== H) {
      if (fx) fx.remove();
      fx = document.createElement("canvas");
      fx.width = W;
      fx.height = H;
      fx.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none";
      f.after(fx);
      mix = document.createElement("canvas");
      mix.width = W;
      mix.height = H;
      const g = fx.getContext("2d");
      g.drawImage(sim, 0, 0, W, H);
      g.drawImage(w.draw(), 0, 0, W, H);
    }
    const m = mix.getContext("2d"),
      g = fx.getContext("2d");
    m.drawImage(sim, 0, 0, W, H);
    m.drawImage(w.draw(), 0, 0, W, H);
    const k = Math.min(1, t / 0.12) * Math.min(1, (SHIFT - t) / 0.9),
      o = W * 0.035 * k * (0.7 + 0.3 * Math.sin(t * 14));
    g.globalCompositeOperation = "source-over";
    g.globalAlpha = 1 - 0.68 * k;
    g.drawImage(mix, 0, 0);
    g.globalCompositeOperation = "screen";
    g.globalAlpha = 0.11 * k;
    g.drawImage(mix, o, o * 0.12);
    g.drawImage(mix, -o * 0.7, -o * 0.08);
    const z = 0.05 * k;
    g.globalAlpha = 0.07 * k;
    g.drawImage(mix, (-W * z) / 2, (-H * z) / 2, W * (1 + z), H * (1 + z));
    g.globalCompositeOperation = "soft-light";
    g.globalAlpha = 0.2 * k;
    g.fillStyle = "#2f6bff";
    g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = "source-over";
    g.globalAlpha = 1;
  };
  // walking keys go to the deck only, so D and S don't also call the seed ship or shuttle
  const WALK = /^(Key[WASDEQZ]|Space|Arrow(Up|Down|Left|Right)|Shift(Left|Right))$/;
  function walkKey(e, down) {
    const w = f && f.contentWindow;
    if (!w || !w.key || !WALK.test(e.code) || (down && (e.ctrlKey || e.metaKey || e.altKey))) return false;
    e.preventDefault();
    w.key(e.code, down);
    return true;
  }
  for (const t of ["keydown", "keyup"])
    addEventListener(
      t,
      (e) => {
        if (walkKey(e, t === "keydown")) e.stopImmediatePropagation();
      },
      true,
    );
  addEventListener(
    "keydown",
    (e) => {
      if (f && e.code === "Backspace") {
        e.preventDefault();
        e.stopImmediatePropagation();
        window.deckExit();
      }
    },
    true,
  );
  addEventListener(
    "keydown",
    (e) => {
      const w = f && f.contentWindow;
      if (w && w.flip && e.code === "KeyP") {
        e.preventDefault();
        e.stopImmediatePropagation();
        e.repeat || w.flip();
      }
    },
    true,
  );
  addEventListener("blur", () => {
    const w = f && f.contentWindow;
    if (w && w.clearKeys) w.clearKeys();
  });
  const style = document.createElement("style");
  style.textContent =
    "body.kino .bar,body.kino #credit{display:none!important}body.deck-look #ui,body.deck-look #bMute{display:none!important}";
  document.head.appendChild(style);
  window.deckMenu = (open) => {
    document.body.classList.toggle("deck-look", !open);
    if (open) {
      document.body.classList.remove("idle");
      dispatchEvent(new PointerEvent("pointermove"));
    }
  };
  addEventListener(
    "keydown",
    (e) => {
      const w = f && f.contentWindow;
      if (e.key === "Escape" && w && w.escape) {
        e.preventDefault();
        e.stopImmediatePropagation();
        e.repeat || w.escape();
      }
    },
    true,
  );
  window.deckExit = () => {
    if (!f) return;
    flash();
    if (gl) {
      gl.remove();
      gl = null;
    }
    dirtPic.remove();
    dirtPic.style.transform = "";
    document.body.classList.remove("kino");
    document.body.classList.remove("deck-look");
    if (fx) {
      fx.remove();
      fx = null;
    }
    t0 = -1e9;
    f.remove();
    f = null;
    btn.hidden = emb.hidden = chr.hidden = false;
    window.__skip = false;
    document.getElementById("deckBack").remove();
    document.getElementById("deckPortal")?.remove();
  };
})();
