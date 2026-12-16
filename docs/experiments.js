// Small, self-contained studies of the models linked from the directory.
(() => {
  const tau = Math.PI * 2;
  const zh = document.documentElement.lang === "zh";

  // Equal-amplitude waves emitted in phase. Distances are in wavelengths.
  function interference(ctx, d) {
    const { width, height } = ctx.canvas;
    const field = ctx.createImageData(width, height);
    const unit = height / 11;
    const barrier = Math.round(width * .12);
    for (let j = 0; j < height; j++) {
      const y = (j - height / 2) / unit;
      const top = (y + d / 2) ** 2;
      const bottom = (y - d / 2) ** 2;
      for (let i = 0; i < width; i++) {
        const x = (i - barrier) / unit;
        const v = x < 0 ? Math.cos(tau * x) * .48 :
          (Math.cos(tau * Math.sqrt(x*x + top)) + Math.cos(tau * Math.sqrt(x*x + bottom))) / 2;
        const k = 4 * (j * width + i);
        const crest = Math.max(0, v);
        const trough = Math.max(0, -v);
        field.data[k] = 13 + 155 * crest ** 3 + 44 * trough;
        field.data[k+1] = 32 + 194 * crest + 47 * trough;
        field.data[k+2] = 80 + 175 * crest + 132 * trough;
        field.data[k+3] = 255;
      }
    }
    ctx.putImageData(field, 0, 0);
    ctx.fillStyle = "#eef7ff";
    const slit = unit * .42;
    const gap = (height - d * unit - slit) / 2;
    ctx.fillRect(barrier - 3, 0, 6, gap);
    ctx.fillRect(barrier - 3, gap + slit, 6, d * unit - slit);
    ctx.fillRect(barrier - 3, height - gap, 6, gap);
  }

  function orbit(ctx, frequency) {
    const { width, height } = ctx.canvas;
    ctx.fillStyle = "#073a37";
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = "#a2efe71c";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x < width; x += 36) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
    }
    for (let y = 0; y < height; y += 36) {
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();
    const ink = ctx.createLinearGradient(0, height, width, 0);
    ink.addColorStop(0, "#33d6ee");
    ink.addColorStop(.5, "#9affe1");
    ink.addColorStop(1, "#f7e995");
    ctx.strokeStyle = ink;
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= 2400; i++) {
      const t = tau * i / 2400;
      ctx.lineTo(width * (.5 + .44 * Math.sin(frequency * t + Math.PI / 32)),
        height * (.5 - .4 * Math.sin(8 * t)));
    }
    ctx.stroke();
  }

  // Trace |(z² - 1)(z² - a²)| = r using the two quadratic inverses.
  // Solve for z² about the midpoint of 1 and a², then take square roots.
  function contours(ctx, a) {
    const { width, height } = ctx.canvas;
    ctx.fillStyle = "#351e26";
    ctx.fillRect(0, 0, width, height);
    ctx.save();
    ctx.translate(width / 2, height / 2);
    const unit = width / 3.05;
    const middle = (1 + a*a) / 2;
    const offset = (1 - a*a) ** 2 / 4;
    for (let level = -20; level <= 6; level++) {
      const r = Math.exp(level * .21);
      ctx.strokeStyle = level === 0 ? "#fff7ca" : level % 3 ? "#ea7652" : "#ffbe6a";
      ctx.lineWidth = level === 0 ? 4 : 1.9;
      // Upper half of the image circle, reflected by conjugation and z ↦ -z.
      const quadrant = new Path2D();
      for (const sign of [-1, 1]) {
        for (let j = 0; j <= 360; j++) {
          const t = Math.PI * j / 360;
          const x = offset + r * Math.cos(t);
          const radius = Math.hypot(x, r * Math.sin(t));
          const u = middle + sign * Math.sqrt((radius + x) / 2);
          const v = Math.sqrt((radius - x) / 2);
          const length = Math.hypot(u, v);
          const re = unit * Math.sqrt((length + u) / 2);
          const im = unit * Math.sqrt((length - u) / 2);
          if (!j) quadrant.moveTo(re, im);
          else quadrant.lineTo(re, im);
        }
      }
      ctx.stroke(quadrant);
    }
    for (const root of [a, 1]) {
      ctx.fillStyle = "#fff8d4";
      ctx.beginPath();
      ctx.arc(root * unit, 0, 5, 0, tau);
      ctx.fill();
    }
    // Reflect the same raster to preserve the symmetry of the thin contours.
    ctx.scale(-1, 1);
    ctx.drawImage(ctx.canvas, width/2, height/2, width/2, height/2, 0, 0, width/2, height/2);
    ctx.scale(-1, -1);
    ctx.drawImage(ctx.canvas, 0, height/2, width, height/2, -width/2, 0, width, height/2);
    ctx.restore();
  }

  function connect(id, draw, format, description) {
    const canvas = document.getElementById(id);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const slider = document.getElementById(id + "-value");
    const panel = slider.closest(".parameter");
    const output = panel.querySelector("output");
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", description);
    function render() {
      const value = slider.valueAsNumber;
      output.value = format(value);
      slider.setAttribute("aria-valuetext", output.value);
      draw(ctx, value);
    }
    let frame;
    slider.addEventListener("input", () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(render);
    });
    render();
    canvas.hidden = panel.hidden = false;
  }

  connect("slit", interference, d => d.toFixed(1) + " λ",
    zh ? "两束同相波穿过双缝后叠加形成的波场" : "Wave field from two in-phase sources at the slits");
  connect("orbit", orbit, n => n + " ∶ 8",
    zh ? "两个垂直方向的简谐振动合成的轨迹" : "Path traced by two perpendicular harmonic oscillations");
  connect("roots", contours, a => "±" + a.toFixed(2),
    zh ? "多项式 (z²−1)(z²−a²) 的模的等值线" : "Contours of the modulus of (z²−1)(z²−a²)");
})();
