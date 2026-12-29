/* The camera tour goes inside: every so often it visits the next room, glides round it,
   and comes back out. Click or press a key in a room to take over and walk about. */
(() => {
  const FIRST = 40; // seconds of outside tour before the first visit
  const GAP = 75; // seconds outside between visits

  // each stop: [seconds, x, height, z, yaw, pitch]   yaw 0 looks towards -z, pi looks towards +z
  const ROOMS = [
    {
      button: "deckEnter",
      name: "Observation deck",
      path: [
        [0, 0, 2.0, 9.5, 0, -0.04],
        [6, 0, 1.9, 3.2, 0, 0],
        [12, 0, 1.85, -3.2, 0, 0.04],
        [16, 0, 1.85, -3.4, 0.55, 0.02],
        [21, 0, 1.9, -3.2, -0.55, 0.02],
        [27, 0, 2.2, 1.2, 0, -0.04],
      ],
    },
    {
      button: "embEnter",
      name: "Embarkation room",
      flipAt: 9, // open the gate
      path: [
        [0, 0, 2.2, 2, Math.PI, 0],
        [8, 0, 2.3, 12, Math.PI, 0.03],
        [15, 0, 2.3, 17, Math.PI, 0.02],
        [20, 0, 2.4, 14, Math.PI + 0.9, 0.08],
        [25, 0, 2.6, 12, Math.PI + 2.6, 0.1],
        [29, 0, 2.6, 10, Math.PI * 2, 0.08],
      ],
    },
    {
      button: "chairEnter",
      name: "Chair room",
      flipAt: 9, // power up the chair
      // a slow circle round the chair
      path: Array.from({ length: 9 }, (_, i) => {
        const a = -0.66 + i * 0.5,
          r = 8 - 2.6 * Math.sin((i / 8) * Math.PI);
        return [i * 3.4, Math.sin(a) * r, 2.7, Math.cos(a) * r, a, -0.12];
      }),
    },
  ];

  let on = nn.get("roomTour", true),
    next = 0,
    wait = FIRST,
    visit = null, // the visit under way
    last = performance.now();

  const label = document.createElement("div");
  label.className = "roomLabel";
  label.style.cssText =
    "position:fixed;left:50%;bottom:calc(7vh + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:30;pointer-events:none;display:none;white-space:nowrap;padding:6px 16px;border-radius:16px;background:rgba(3,8,18,.7);border:1px solid rgba(61,125,255,.5);color:#dcebff;font:13px ui-monospace,monospace";
  document.body.appendChild(label);

  const button = document.createElement("button");
  button.id = "bRooms";
  const text = () => (button.textContent = "Tour rooms: " + (on ? "on" : "off"));
  button.onclick = () => {
    on = !on;
    nn.set("roomTour", on);
    wait = 3; // turning it on shows a room almost at once
    on || (visit && leave());
    text();
  };
  text();
  document.getElementById("bPause").after(button);

  const inRoom = () => !!document.getElementById("deckBack");
  const fighting = () => war.on || !!(BORG && BORG.state) || !!(DOOM && DOOM.state);
  // only the ordinary outside tour is interrupted: not free camera, flying, a battle, and so on
  const free = () =>
    !dn && !lr && !Sn && !fighting() && _t === "cruise" && gt === "cruise" && !AB() && !PILOT.mode &&
    !PILOT.shuttle && !inRoom() && !document.hidden && document.getElementById("chart")?.offsetParent == null;

  const ease = (u) => u * u * (3 - 2 * u);
  function pose(path, t) {
    let i = 0;
    while (i < path.length - 2 && t > path[i + 1][0]) i++;
    const a = path[i],
      b = path[i + 1],
      u = Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0]))),
      // Catmull-Rom, so the camera flows through the stops instead of halting at each one
      p = path[i - 1] || a,
      q = path[i + 2] || b;
    return [1, 2, 3, 4, 5].map((k) => {
      const m0 = (b[k] - p[k]) / 2,
        m1 = (q[k] - a[k]) / 2,
        u2 = u * u,
        u3 = u2 * u;
      return (
        (2 * u3 - 3 * u2 + 1) * a[k] + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * b[k] + (u3 - u2) * m1
      );
    });
  }

  function leave() {
    visit = null;
    wait = GAP;
    label.style.display = "none";
    window.deckExit();
  }
  // the visitor takes the controls and stays in the room
  function takeOver() {
    if (!visit) return;
    const v = visit;
    visit = null;
    wait = GAP;
    label.style.display = "none";
    v.release && v.release();
  }

  // hook the room's own frame: while touring, our path moves the camera in place of the walking code
  function drive(v, w) {
    const walk = w.step;
    const room = v.room;
    // the deck and gate rooms keep their camera in page variables, the chair room offers setView
    const inner = w.document.createElement("script");
    inner.textContent =
      "window.setView||(window.setView=(Y,P,H)=>{yaw=Y;pitch=P;high=H});window.tourCam=window.kino?window.kino.cam:cam;";
    w.document.body.appendChild(inner);
    let now = [0, 0, 0, 0, 0];
    w.step = (dt) => {
      if (visit !== v) return walk(dt);
      // timed by the clock, so a slow computer doesn't stretch the visit
      const clock = performance.now();
      lr || (v.t += Math.min(1, (clock - (v.clock || clock)) / 1000));
      v.clock = clock;
      now = pose(room.path, v.t);
      const [x, y, z, yaw, pitch] = now;
      w.tourCam.position.set(x, y, z);
      w.tourCam.rotation.order = "YXZ";
      w.tourCam.rotation.set(pitch, yaw, 0);
      if (room.flipAt && !v.flipped && v.t > room.flipAt && w.flip) (v.flipped = true), w.flip();
    };
    v.release = () => {
      w.setView(now[3], now[4], now[1]);
      w.step = walk;
      w.hint && w.hint(true);
    };
    for (const type of ["pointerdown", "keydown", "wheel"])
      w.addEventListener(
        type,
        (e) => {
          if (e.code === "KeyN" || e.code === "Backspace") return; // these leave the room
          takeOver();
        },
        true,
      );
  }

  function start() {
    const room = ROOMS[next];
    next = (next + 1) % ROOMS.length;
    visit = { room, t: 0, frame: null, flipped: false, asked: performance.now() };
    document.getElementById(room.button).click();
  }

  addEventListener("keydown", (e) => {
    if (visit && (e.code === "KeyN" || e.code === "ArrowRight")) leave();
  });
  document.getElementById("bNext").addEventListener("click", () => visit && leave());

  setInterval(() => {
    const t = performance.now(),
      dt = Math.min(1, (t - last) / 1000);
    last = t;
    if (!visit) {
      if (on && free() && (wait -= dt) <= 0) start();
      return;
    }
    const frame = document.querySelector("body > iframe"),
      w = frame && frame.contentWindow;
    if (!visit.frame) {
      // still unpacking the room
      if (w && w.step && w.draw && (w.kino || w.camQ || w.document.readyState === "complete")) {
        visit.frame = frame;
        drive(visit, w);
        label.textContent = visit.room.name + " \u00b7 click to walk around, N for the next shot";
        label.style.display = "block";
      } else if (t - visit.asked > 60000) leave();
      return;
    }
    if (frame !== visit.frame) {
      // closed by hand ("Exit to Destiny", Backspace, free camera)
      visit = null;
      wait = GAP;
      label.style.display = "none";
      return;
    }
    if (fighting() || visit.t >= visit.room.path.at(-1)[0]) leave();
  }, 100);
})();
