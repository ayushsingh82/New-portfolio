"use client";

import { useEffect, useRef, useState } from "react";
import { airliner } from "./plane";
import { FLIGHT, stops, WAIT } from "./stops";

// A turning globe (same library as the FreshRoles map) with a plane flying stop to stop.
export default function Globe({ at, onArrive, satellite, zoom }: { at: number; onArrive: (next: number) => void; satellite: boolean; zoom: number }) {
  const box = useRef<HTMLDivElement>(null);
  const goal = useRef(at);
  const arrive = useRef(onArrive);
  const scale = useRef(zoom);
  const [failed, setFailed] = useState(false);

  useEffect(() => { goal.current = at; arrive.current = onArrive; scale.current = zoom; });

  useEffect(() => {
    let stop = () => {};
    let gone = false;
    (async () => {
      const [THREE, { default: ThreeGlobe }, { OrbitControls }, { feature }, atlas] = await Promise.all([
        import("three"), import("three-globe"), import("three/examples/jsm/controls/OrbitControls.js"),
        import("topojson-client"), import("world-atlas/countries-110m.json"),
      ]);
      const el = box.current;
      if (gone || !el) return;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      el.prepend(renderer.domElement);

      /* eslint-disable @typescript-eslint/no-explicit-any */
      const world = atlas.default as any;
      const land = (feature(world, world.objects.countries) as any).features;
      const visited = stops.map((s) => s.land);
      const globe = new ThreeGlobe()
        .showAtmosphere(true).atmosphereColor("#93c5fd").atmosphereAltitude(0.18)
        .pointsData(stops).pointLat("lat").pointLng("lon").pointColor(() => "#ff7a1a").pointAltitude(0.015).pointRadius(0.55)
        .ringsData(stops).ringLat("lat").ringLng("lon").ringColor(() => "#ffb36b").ringMaxRadius(2.5).ringPropagationSpeed(1.4).ringRepeatPeriod(1600);
      const skin = globe.globeMaterial() as InstanceType<typeof THREE.MeshPhongMaterial>;
      if (satellite) {
        const earth = new THREE.TextureLoader().load("/earth.jpg");
        earth.colorSpace = THREE.SRGBColorSpace;
        skin.map = earth;
        skin.color = new THREE.Color("#ffffff");
      } else {
        // Antarctica is left out, and the dot renderer throws on North Korea's outline.
        globe.hexPolygonsData(land.filter((f: any) => !["Antarctica", "North Korea"].includes(f.properties.name)))
          .hexPolygonResolution(3).hexPolygonMargin(0.45)
          .hexPolygonAltitude((f: any) => (visited.includes(f.properties.name) ? 0.012 : 0.001))
          .hexPolygonColor((f: any) => (visited.includes(f.properties.name) ? "#ff7a1a" : "rgba(147,180,240,0.38)"));
        skin.color = new THREE.Color("#142a63");
        skin.emissive = new THREE.Color("#0b1a45");
      }

      const plane = airliner(THREE);
      plane.scale.setScalar(1.05);

      const scene = new THREE.Scene();
      const light = new THREE.DirectionalLight("#ffffff", 1.5);
      light.position.set(-200, 200, 300);
      scene.add(globe, plane, light, new THREE.AmbientLight("#b9ccff", satellite ? 2.2 : 1.6));

      const trail = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: "#ffd8b0" }));
      scene.add(trail);

      const camera = new THREE.PerspectiveCamera(45, 1, 1, 2000);
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enablePan = false;
      controls.enableZoom = false;
      controls.enableDamping = true;

      const ground = (i: number) => {
        const p = globe.getCoords(stops[i].lat, stops[i].lon, 0);
        return new THREE.Vector3(p.x, p.y, p.z).normalize();
      };
      // Point on the great circle from a to b, lifted highest half way.
      const along = (a: InstanceType<typeof THREE.Vector3>, b: InstanceType<typeof THREE.Vector3>, t: number) => {
        const turn = new THREE.Quaternion().setFromUnitVectors(a, b);
        const q = new THREE.Quaternion().slerp(turn, t);
        const height = 1.03 + Math.min(0.2, a.angleTo(b) * 0.3) * Math.sin(Math.PI * t);
        return a.clone().applyQuaternion(q).multiplyScalar(100 * height);
      };

      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let from = goal.current;
      let to = goal.current;
      let began = performance.now();
      let landed = false;
      camera.position.copy(ground(to)).multiplyScalar(260);

      const resize = () => {
        renderer.setSize(el.clientWidth, el.clientHeight);
        camera.aspect = el.clientWidth / el.clientHeight;
        camera.updateProjectionMatrix();
      };
      const watch = new ResizeObserver(resize);
      watch.observe(el);
      resize();

      let dragging = false;
      controls.addEventListener("start", () => { dragging = true; });
      controls.addEventListener("end", () => { dragging = false; });

      renderer.setAnimationLoop((now) => {
        if (goal.current !== to) {
          from = to;
          to = goal.current;
          began = now;
          landed = false;
          const a = ground(from);
          const b = ground(to);
          trail.geometry.dispose();
          trail.geometry = new THREE.BufferGeometry().setFromPoints(Array.from({ length: 65 }, (_, i) => along(a, b, i / 64)));
        }
        const raw = still ? 1 : Math.min(1, (now - began) / FLIGHT);
        const t = raw * raw * (3 - 2 * raw);
        const a = ground(from);
        const b = ground(to);
        const here = along(a, b, t);
        const next = along(a, b, Math.min(1, t + 0.01));
        const prev = along(a, b, Math.max(0, t - 0.01));
        plane.position.copy(here);
        plane.up.copy(here).normalize();
        if (from !== to) plane.lookAt(here.clone().add(next.sub(prev)));
        // Follow the plane unless someone is turning the globe.
        if (!dragging) {
          const want = here.clone().normalize().multiplyScalar(260 * scale.current * Math.max(1, 0.9 / camera.aspect));
          camera.position.lerp(want, 0.03);
          // Keep the distance steady, so zoom stays quick while the view pans gently.
          camera.position.setLength(camera.position.length() + (want.length() - camera.position.length()) * 0.1);
        }
        controls.update();
        renderer.render(scene, camera);
        if (!still && raw === 1 && !landed && now - began > FLIGHT + WAIT) {
          landed = true;
          arrive.current((to + 1) % stops.length);
        }
      });

      stop = () => {
        renderer.setAnimationLoop(null);
        watch.disconnect();
        controls.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })().catch((e) => { console.error(e); setFailed(true); });
    return () => { gone = true; stop(); };
  }, [satellite]);

  if (failed) return <p className="nogl">The 3D globe needs WebGL, which this browser does not provide. Try the flat map.</p>;
  return <div className="globe3d" ref={box} role="img" aria-label="Globe with a plane flying between the countries I have visited" />;
}
