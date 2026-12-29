/* on a phone, close the menu once something is picked */
addEventListener("click", (e) => {
  const b = e.target.closest && e.target.closest("#ui .pan button");
  b &&
    b.id !== "bRestart" &&
    b.id !== "shutMenu" &&
    matchMedia("(max-width:700px),(pointer:coarse)").matches &&
    b.closest(".grp").classList.remove("open");
});
