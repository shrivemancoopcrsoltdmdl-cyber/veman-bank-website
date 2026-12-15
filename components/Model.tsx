"use client";
import { useRef, useState, useEffect } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import * as T from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { type Language, translator } from "../lib/locale";

function building() {
  const model = new T.Group();
  const parts = new Map<number, T.BoxGeometry[]>();
  function block(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    depth: number,
    color: number,
    side = 0,
  ) {
    const box = new T.BoxGeometry(w, h, depth);
    box.translate(x, y, z).rotateY((side * Math.PI) / 2);
    if (!parts.has(color)) parts.set(color, []);
    parts.get(color)!.push(box);
  }
  const stone = 0xf6ead4,
    trim = 0xfff9e8,
    metal = 0x233344,
    blue = 0x527a99;
  block(0, 2.6, 0, 4, 5.2, 4, stone);
  block(0, -0.12, 0, 5.8, 0.2, 5.8, 0x75965d);
  block(0, 0, 0, 4.8, 0.16, 4.8, 0xc5bbae);
  block(0, 5.26, 0, 4.28, 0.15, 4.28, trim);
  block(0, 5.12, 0, 4.18, 0.13, 4.18, stone);
  block(0, 1.34, 0, 4.23, 0.27, 4.23, trim);
  for (let s = 0; s < 4; s++) {
    for (let i = 0; i < 4; i++) {
      const x = i - 1.5;
      for (let floor = 0; floor < 4; floor++) {
        const y = 0.68 + floor * 1.24;
        const h = floor ? 0.81 : 1.06;
        block(x, y, 2.03, 0.64, h + 0.12, 0.12, trim, s);
        block(x, y, 2.105, 0.55, h, 0.05, metal, s);
        block(x, y, 2.14, 0.47, h - 0.08, 0.025, blue, s);
        block(x, y, 2.16, 0.03, h, 0.02, metal, s);
        block(x, y + 0.17, 2.16, 0.53, 0.035, 0.02, metal, s);
        block(x, y - h / 2, 2.12, 0.69, 0.065, 0.23, stone, s);
        if (floor === 2) {
          block(x, y - 0.13, 2.24, 0.65, 0.035, 0.04, metal, s);
          for (let n = -4; n <= 4; n++)
            block(x + n * 0.075, y - 0.26, 2.24, 0.014, 0.27, 0.02, metal, s);
        }
      }
    }
    for (let j = -2; j <= 2; j++) {
      block(j, 3.3, 2.08, 0.13, 3.6, 0.16, trim, s);
      block(j, 4.97, 2.09, 0.24, 0.13, 0.2, trim, s);
    }
  }
  for (const [color, boxes] of parts) {
    const merged = mergeGeometries(boxes);
    if (merged) {
      const mesh = new T.Mesh(
        merged,
        new T.MeshStandardMaterial({ color, roughness: 0.75 }),
      );
      model.add(mesh);
    }
    boxes.forEach((b) => b.dispose());
  }
  const label = document.createElement("canvas");
  label.width = 1024;
  label.height = 64;
  const ctx = label.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#142f4e";
    ctx.fillRect(0, 0, 1024, 64);
    ctx.fillStyle = "#ffe5a4";
    ctx.font = "bold 42px Georgia";
    ctx.textAlign = "center";
    ctx.fillText("SHRI VEMAN CO-OP. CREDIT SOCIETY LTD.", 512, 48);
  }
  const tex = new T.CanvasTexture(label);
  tex.colorSpace = T.SRGBColorSpace;
  const sign = new T.Mesh(
    new T.PlaneGeometry(3.92, 0.24),
    new T.MeshBasicMaterial({ map: tex }),
  );
  sign.position.set(0, 1.34, 2.13);
  model.add(sign);
  for (let n = 1; n < 4; n++) {
    const other = sign.clone();
    other.rotation.y = (n * Math.PI) / 2;
    other.position.applyAxisAngle(new T.Vector3(0, 1, 0), other.rotation.y);
    model.add(other);
  }
  return model;
}
export default function Model({ lang }: { lang: Language }) {
  const host = useRef<HTMLDivElement>(null),
    spin = useRef((direction: number) => {});
  const [fallback, setFallback] = useState(false);
  const t = translator(lang);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: T.WebGLRenderer;
    try {
      renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setFallback(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    el.appendChild(renderer.domElement);
    const scene = new T.Scene(),
      camera = new T.PerspectiveCamera(36, 1, 0.1, 100);
    const key = new T.DirectionalLight(0xffefdd, 2.15);
    key.position.set(3, 7, 5);
    const model = building();
    scene.add(model, key, new T.HemisphereLight(0xffffff, 0xbdd0e4, 1.7));
    camera.position.set(-7, 5.6, 10);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 2.45, 0);
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.maxPolarAngle = Math.PI / 2;
    controls.update();
    controls.saveState();
    const draw = () => renderer.render(scene, camera);
    controls.addEventListener("change", draw);
    const resize = new ResizeObserver(() => {
      const w = el.clientWidth,
        h = el.clientHeight;
      if (w && h) {
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.fov = (2 * Math.atan(0.45 / Math.min(1, w / h)) * 180) / Math.PI;
        camera.updateProjectionMatrix();
        draw();
      }
    });
    resize.observe(el);
    spin.current = (n) => {
      if (!n) controls.reset();
      model.rotation.y = n ? model.rotation.y + n * 0.5 : 0;
      draw();
    };
    return () => {
      resize.disconnect();
      controls.dispose();
      renderer.domElement.remove();
      model.traverse((m) => {
        if (m instanceof T.Mesh) {
          m.geometry.dispose();
          m.material.map?.dispose();
          m.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, []);
  return (
    <>
      <h3>{t("Mudalagi in miniature", "ಮೂಡಲಗಿಯ ಕಿರು ಮಾದರಿ")}</h3>
      <p>
        {fallback
          ? t("Building render · WebGL unavailable", "ಕಟ್ಟಡದ ಚಿತ್ರ · WebGL ಲಭ್ಯವಿಲ್ಲ")
          : t(
              "Illustrative model · Drag to rotate",
              "ಸಾಂಕೇತಿಕ ಮಾದರಿ · ತಿರುಗಿಸಲು ಎಳೆಯಿರಿ",
            )}
      </p>
      <div className="stage" ref={host}>
        {fallback && (
          <Image
            src="/front.jpg"
            width={330}
            height={337}
            alt={t("Building", "ಕಟ್ಟಡ")}
          />
        )}
      </div>
      {!fallback && (
        <div className="row spin">
          <button
            aria-label={t("Turn left", "ಎಡಕ್ಕೆ")}
            onClick={() => spin.current(-1)}
          >
            <ArrowLeft />
          </button>
          <button onClick={() => spin.current(0)}>
            {t("Reset view", "ಮರುಹೊಂದಿಸಿ")}
          </button>
          <button
            aria-label={t("Turn right", "ಬಲಕ್ಕೆ")}
            onClick={() => spin.current(1)}
          >
            <ArrowRight />
          </button>
        </div>
      )}
    </>
  );
}
