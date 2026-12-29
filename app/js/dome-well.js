/* cup-holder recess under the garden dome: hide the hull inside the well and line it with a wall */
var WELL = {
  dome: null,
  wait: 0,
  done: new Set(),
  u: { value: null },
  tick(dt) {
    const d = this.dome;
    if (!d) return;
    if (!this.wall) {
      this.u.value = d.matrixWorld.clone();
      const w = (this.wall = BORG.ring(
        10.65,
        0.25,
        1.75,
        1,
        new qn({ color: 5919350, metalness: 0.7, roughness: 0.5, side: 2 }),
      ));
      w.rotation.x = Math.PI / 2;
      w.position.y = -0.575;
      d.add(w);
    }
    d.updateWorldMatrix(!0, !1);
    this.u.value.copy(d.matrixWorld).invert();
    if ((this.wait -= dt || 0.02) > 0) return;
    this.wait = 2;
    const mine = new Set();
    d.traverse((o) => o.material && mine.add(o.material));
    zt.traverse((o) => {
      const m = o.material;
      if (!o.isMesh || !m || !m.isMeshStandardMaterial || mine.has(m) || this.done.has(m)) return;
      this.done.add(m);
      const old = m.onBeforeCompile,
        key = m.customProgramCacheKey();
      m.onBeforeCompile = (s, r) => {
        old.call(m, s, r);
        s.uniforms.wellInv = this.u;
        s.vertexShader =
          "uniform mat4 wellInv;varying vec3 vWell;\n" +
          s.vertexShader.replace(
            "#include <project_vertex>",
            "#include <project_vertex>\nvWell=(wellInv*modelMatrix*vec4(transformed,1.)).xyz;",
          );
        s.fragmentShader =
          "varying vec3 vWell;\n" +
          s.fragmentShader.replace(
            "#include <clipping_planes_fragment>",
            "#include <clipping_planes_fragment>\nif(length(vWell.xz)<10.55&&vWell.y<1.2&&vWell.y>-7.)discard;",
          );
      };
      m.customProgramCacheKey = () => key + "well";
      m.needsUpdate = !0;
    });
  },
};
