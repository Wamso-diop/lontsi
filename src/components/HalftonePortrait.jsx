import { useEffect, useRef } from "react";
import dotsSrc from "../assets/boris-dots.png";

// Portrait en trame de points : chaque pixel de boris-dots.png (déjà détouré, en niveaux de gris)
// devient un carré dont la taille et l'opacité suivent la luminosité.
const LIME = [212, 242, 60];
const PAPER = [242, 242, 236];
const RADIUS = 110; // rayon d'influence du curseur, en px CSS

const HalftonePortrait = ({ className = "" }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let values = null; // luminosités 0..1
    let cols = 0, rows = 0, cell = 0, offX = 0, offY = 0;
    let pointer = null;
    let reveal = reduceMotion ? 1 : 0; // 0 → 1 : progression du balayage d'ouverture
    let frame = 0;
    let start = 0;

    const layout = () => {
      const { width, height } = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!values) return;
      cell = Math.min(width / cols, height / rows);
      offX = (width - cols * cell) / 2;
      offY = height - rows * cell; // portrait posé en bas
    };

    const draw = () => {
      const { width, height } = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, width, height);
      const scanY = offY + rows * cell * reveal;
      for (let y = 0; y < rows; y++) {
        const py = offY + y * cell;
        if (py > scanY) break;
        for (let x = 0; x < cols; x++) {
          const v = values[y * cols + x];
          if (v < 0.04) continue;
          const px = offX + x * cell;
          let boost = 0;
          if (pointer) {
            const d = Math.hypot(px - pointer.x, py - pointer.y);
            if (d < RADIUS) boost = 1 - d / RADIUS;
          }
          const s = cell * (0.16 + 0.62 * v + 0.3 * boost);
          const a = 0.18 + 0.72 * v + 0.3 * boost;
          const c = boost > 0.05 ? LIME : PAPER;
          ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${Math.min(1, a)})`;
          ctx.fillRect(px + (cell - s) / 2, py + (cell - s) / 2, s, s);
        }
      }
      // Ligne de balayage lime pendant l'ouverture.
      if (reveal < 1) {
        ctx.fillStyle = "rgba(212,242,60,0.6)";
        ctx.fillRect(offX, scanY, cols * cell, 1);
      }
    };

    const tick = (now) => {
      if (!start) start = now;
      reveal = Math.min(1, (now - start) / 1600);
      draw();
      if (reveal < 1) frame = requestAnimationFrame(tick);
    };

    const img = new Image();
    img.src = dotsSrc;
    img.onload = () => {
      cols = img.width;
      rows = img.height;
      const off = document.createElement("canvas");
      off.width = cols;
      off.height = rows;
      const octx = off.getContext("2d");
      octx.drawImage(img, 0, 0);
      const data = octx.getImageData(0, 0, cols, rows).data;
      values = new Float32Array(cols * rows);
      for (let i = 0; i < values.length; i++) values[i] = data[i * 4] / 255;
      layout();
      if (reduceMotion) draw();
      else frame = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      if (reduceMotion || !values) return;
      const r = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
      if (reveal >= 1) {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(draw);
      }
    };
    const onLeave = () => {
      pointer = null;
      if (values && reveal >= 1) draw();
    };

    const ro = new ResizeObserver(() => {
      layout();
      if (values) draw();
    });
    ro.observe(canvas);
    const host = canvas.parentElement;
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} role="img" aria-label="Portrait de Boris Lontsie, développeur Full-Stack à Douala, Cameroun" />;
};

export default HalftonePortrait;
