"use client";
import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import * as T from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { annualReport } from "../lib/annual-report";
import { translator, type Language } from "../lib/locale";

export default function Growth3D({
  lang,
  onFallback,
}: {
  lang: Language;
  onFallback: () => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const spin = useRef<(dir: number) => void>(() => {});
  const onFallbackRef = useRef(onFallback);
  onFallbackRef.current = onFallback;
  const t = translator(lang);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    let renderer: T.WebGLRenderer;
    try {
      renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      onFallbackRef.current();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    el.appendChild(renderer.domElement);

    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 5.2, 11.5);

    const key = new T.DirectionalLight(0xfff5e4, 2.0);
    key.position.set(5, 9, 7);
    scene.add(key, new T.HemisphereLight(0xffffff, 0xc8daf0, 1.55));

    const chart = new T.Group();
    const disposables: Array<{ dispose: () => void }> = [];

    const rows = annualReport.progress;
    const maxVal = Math.max(...rows.map((r) => r.deposits));
    const maxHeight = 3.8;
    const spacing = 1.05;
    const offsetX = ((rows.length - 1) * spacing) / 2;

    const baseGeo = new T.BoxGeometry(rows.length * spacing + 0.8, 0.14, 2.6);
    const baseMat = new T.MeshStandardMaterial({
      color: 0xeaf2fc,
      roughness: 0.85,
    });
    const base = new T.Mesh(baseGeo, baseMat);
    base.position.set(0, -0.07, 0);
    chart.add(base);
    disposables.push(baseGeo, baseMat);

    const depMat = new T.MeshStandardMaterial({
      color: 0x154ea4,
      roughness: 0.45,
      metalness: 0.08,
    });
    const loanMat = new T.MeshStandardMaterial({
      color: 0xc99441,
      roughness: 0.45,
      metalness: 0.08,
    });
    disposables.push(depMat, loanMat);

    rows.forEach((row, i) => {
      const x = i * spacing - offsetX;
      const depH = Math.max(0.18, (row.deposits / maxVal) * maxHeight);
      const loanH = Math.max(0.14, (row.loans / maxVal) * maxHeight);

      const depGeo = new T.BoxGeometry(0.32, depH, 0.42);
      const depMesh = new T.Mesh(depGeo, depMat);
      depMesh.position.set(x - 0.18, depH / 2, -0.2);
      chart.add(depMesh);

      const loanGeo = new T.BoxGeometry(0.32, loanH, 0.42);
      const loanMesh = new T.Mesh(loanGeo, loanMat);
      loanMesh.position.set(x + 0.18, loanH / 2, 0.28);
      chart.add(loanMesh);
      disposables.push(depGeo, loanGeo);

      const canvas = document.createElement("canvas");
      canvas.width = 160;
      canvas.height = 56;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#102e58";
        ctx.font = "bold 30px Segoe UI, Arial, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(row.year.slice(2), 80, 28);
      }
      const tex = new T.CanvasTexture(canvas);
      tex.colorSpace = T.SRGBColorSpace;
      const labelGeo = new T.PlaneGeometry(0.85, 0.3);
      const labelMat = new T.MeshBasicMaterial({
        map: tex,
        transparent: true,
      });
      const labelMesh = new T.Mesh(labelGeo, labelMat);
      labelMesh.rotation.x = -Math.PI / 2;
      labelMesh.position.set(x, 0.015, 0.92);
      chart.add(labelMesh);
      disposables.push(tex, labelGeo, labelMat);
    });

    scene.add(chart);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 1.5, 0);
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.maxPolarAngle = Math.PI / 2.05;
    controls.minPolarAngle = 0.3;
    controls.update();
    controls.saveState();

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let autoRotate = !reducedMotion;
    let raf = 0;

    const draw = () => renderer.render(scene, camera);
    controls.addEventListener("start", () => {
      autoRotate = false;
    });
    controls.addEventListener("change", draw);

    const resize = new ResizeObserver(() => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      draw();
    });
    resize.observe(el);

    const tick = () => {
      if (autoRotate) {
        chart.rotation.y += 0.0035;
        draw();
      }
      raf = window.requestAnimationFrame(tick);
    };
    if (autoRotate) raf = window.requestAnimationFrame(tick);
    else draw();

    spin.current = (dir: number) => {
      autoRotate = false;
      if (dir === 0) {
        chart.rotation.y = 0;
        controls.reset();
      } else {
        chart.rotation.y += dir * 0.45;
      }
      draw();
    };

    return () => {
      window.cancelAnimationFrame(raf);
      resize.disconnect();
      controls.dispose();
      renderer.domElement.remove();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div className="growth3d">
      <div className="growth3d-legend">
        <span>
          <i className="swatch-dep" /> {t("Deposits", "ಠೇವಣಿಗಳು")}
        </span>
        <span>
          <i className="swatch-loan" /> {t("Loans", "ಸಾಲಗಳು")}
        </span>
        <small>
          {t("Drag to rotate 3D bars", "ತಿರುಗಿಸಲು ಎಳೆಯಿರಿ")}
        </small>
      </div>
      <div
        className="growth3d-stage"
        ref={host}
        role="img"
        aria-label={t(
          "Interactive 3D bar chart of deposits and loans from 2017 to 2026",
          "2017 ರಿಂದ 2026 ರವರೆಗಿನ ಠೇವಣಿ ಮತ್ತು ಸಾಲಗಳ 3D ಸ್ತಂಭ ನಕ್ಷೆ",
        )}
      />
      <div className="row spin">
        <button
          type="button"
          aria-label={t("Rotate left", "ಎಡಕ್ಕೆ ತಿರುಗಿಸಿ")}
          onClick={() => spin.current(-1)}
        >
          <ArrowLeft />
        </button>
        <button type="button" onClick={() => spin.current(0)}>
          <RotateCcw /> {t("Reset view", "ಮರುಹೊಂದಿಸಿ")}
        </button>
        <button
          type="button"
          aria-label={t("Rotate right", "ಬಲಕ್ಕೆ ತಿರುಗಿಸಿ")}
          onClick={() => spin.current(1)}
        >
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}
