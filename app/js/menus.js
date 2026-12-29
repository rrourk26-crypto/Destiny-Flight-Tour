/* tidy menus: one mode picker, a shuttle submenu, gate teams inside the ship database */
(function tidy() {
  const $ = (id) => document.getElementById(id);
  if (!["bMode", "bFreePlay", "bGate", "bDB", "sg", "db"].every($)) return void setTimeout(tidy, 200);
  const css = document.createElement("style");
  css.textContent = `#bMode,#bFreePlay,#bGate,#tdgo,#rdgo{display:none!important}
#shutSub{display:none;flex-direction:column;gap:4px;padding-left:10px;border-left:2px solid #3d7dff}#shutSub.open{display:flex}
@media (max-width:700px),(pointer:coarse){body #ui #shutSub{grid-column:1/-1;padding:0 0 0 8px}body #ui #shutSub.open{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}body #ui #shutSub{box-sizing:border-box;min-width:0}body #ui #shutSub button{min-width:0;width:auto}}
#db #sg{display:block!important;position:static!important;transform:none!important;inset:auto!important;width:auto!important;max-width:none!important;max-height:none!important;overflow:visible!important;margin:0 0 14px}
#db #sg button[data-a="x"]{display:none}`;
  document.head.appendChild(css);

  const mb = $("bMode"),
    fb = $("bFreePlay"),
    sel = document.createElement("select");
  sel.id = "modeSel";
  sel.setAttribute("aria-label", "Play mode");
  for (const [v, t] of [
    ["auto", "Auto play"],
    ["user", "User play"],
    ["free", "Free play"],
  ])
    sel.add(new Option(t, v));
  const isFree = () => fb.textContent.endsWith("On"),
    sync = () => (sel.value = isFree() ? "free" : mb.textContent.endsWith("On") ? "auto" : "user");
  sel.onchange = () => {
    const v = sel.value;
    if ((v === "free") !== isFree()) fb.click();
    if (v !== "free" && mb.textContent.endsWith("On") !== (v === "auto")) mb.click();
    sync();
    sel.blur();
  };
  for (const b of [mb, fb])
    new MutationObserver(sync).observe(b, { childList: true, characterData: true, subtree: true });
  mb.before(sel);
  sync();

  const shut = $("bShut"),
    head = document.createElement("button"),
    sub = document.createElement("div");
  head.id = "shutMenu";
  head.textContent = "Shuttles \u25B8";
  sub.id = "shutSub";
  head.onclick = () => {
    const o = sub.classList.toggle("open");
    head.textContent = "Shuttles " + (o ? "\u25BE" : "\u25B8");
  };
  shut.before(head, sub);
  for (const id of ["bShut", "bMission", "bFire", "bPilot"]) sub.appendChild($(id));
  const ship = sub.parentNode;
  ship.appendChild($("bDB"));

  for (const id of ["deckEnter", "embEnter", "chairEnter", "bDB"])
    $(id).addEventListener("click", () =>
      document.querySelectorAll("#ui .grp.open").forEach((g) => g.classList.remove("open")),
    );
  const sg = $("sg"),
    db = $("db"),
    main = db.querySelector("main"),
    gate = $("bGate");
  const place = () => {
    const want = !db.hidden && !!main.querySelector(".net");
    if (want) {
      if (sg.parentNode !== main) {
        main.querySelector("h3").after(sg);
        if (sg.hidden) {
          gate.click();
          db.hidden = false;
        }
      } else if (sg.hidden) sg.hidden = false;
    } else if (sg.parentNode !== document.body) {
      sg.hidden = true;
      document.body.appendChild(sg);
    }
  };
  new MutationObserver(place).observe(main, { childList: true });
  for (const e of [db, sg])
    new MutationObserver(place).observe(e, { attributes: true, attributeFilter: ["hidden"] });
})();
