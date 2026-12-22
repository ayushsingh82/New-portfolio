"use client";

import { useEffect, useRef } from "react";

const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

// Sky printed on paper, torn open to show what is underneath.
const FRAG = `precision highp float;
uniform vec2 res,mouse;uniform float time,openness,split;
uniform sampler2D paper,under,hand;uniform vec3 tears[18];
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y)*2.-1.;}
float smax(float a,float b){float k=.045,t=clamp(.5+.5*(a-b)/k,0.,1.);return mix(b,a,t)+k*t*(1.-t);}
vec2 cover(vec2 p,float zoom){float a=res.x/res.y,t=16./9.;vec2 s=a>t?vec2(a,a/t):vec2(t,1.);return p/(s*zoom)+.5;}
void main(){
 vec2 p=(gl_FragCoord.xy-.5*res)/res.y;float asp=res.x/res.y;
 float f=-1.;
 if(split<.5){vec2 q=(p-vec2(0.,-.03))*vec2(1.14,1.);
  f=(.235*openness-length(q))+(n(p*5.)*.055+n(p*9.)*.025)*openness;}
 else{f=p.x-(asp*.1+p.y*.22+n(vec2(p.y*4.,1.7))*.12+n(vec2(p.y*11.,4.))*.05)-(1.-openness)*asp;}
 for(int i=0;i<18;i++){if(tears[i].z>0.)f=smax(f,tears[i].z-length(p-tears[i].xy));}
 f+=n(p*13.)*.05+n(p*42.)*.022+n(p*120.)*.006;
 vec2 flow=vec2(n(p*2.+time*.05),n(p*2.-time*.04))*.006;
 vec3 top=texture2D(paper,cover(p,1.06)+flow+vec2(sin(time*.052)*.012,0.)+mouse*.006).rgb;
 float core=.007+.016*(n(p*26.)*.5+.5);
 top*=1.-.13*smoothstep(-core-.05,-core,f);
 vec3 col=top;
 if(f>-core){col=vec3(.984,.980,.965)+n(p*300.)*.025;col*=1.-.08*smoothstep(-.006,0.,f);}
 if(f>0.){col=texture2D(under,cover(p,1.1)-mouse*.016).rgb*mix(.42,1.,smoothstep(0.,.075,f));}
 if(split<.5){
  vec2 hu=(p-vec2(.045,-.195+(1.-openness)*.05))/.5+.5;
  float show=smoothstep(.5,.9,openness);
  if(show>0.&&hu.x>0.&&hu.x<1.&&hu.y>0.&&hu.y<1.){
   vec4 t=texture2D(hand,hu);
   float fade=1.-smoothstep(.55,.98,min(hu.x,hu.y));
   vec2 su=hu+vec2(-.035,.045);
   float shade=texture2D(hand,su).a;
   if(f<=0.)col*=1.-.42*shade*show*fade;
   col=mix(col,t.rgb*(f>0.?.62:1.),t.a*show*fade);
  }
 }
 col+=(h(gl_FragCoord.xy+fract(time)*100.)-.5)*.018;
 gl_FragColor=vec4(col,1.);
}`;

type Tear = { x: number; y: number; born: number; r: number; life: number };

export default function Tear({ night = false }: { night?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl");
    if (!gl) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const at = (name: string) => gl.getUniformLocation(program, name);

    let loaded = 0;
    const urls = ["/tpl/sky.webp", night ? "/tpl/night.webp" : "/tpl/paint.webp", "/tpl/hand.webp"];
    urls.forEach((url, i) => {
      const image = new window.Image();
      image.onload = () => {
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
        for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
        loaded += 1;
      };
      image.src = url;
    });
    ["paper", "under", "hand"].forEach((name, i) => gl.uniform1i(at(name), i));

    let tears: Tear[] = [];
    let live: [number, number] | null = null;
    let mouse: [number, number] = [0, 0];
    let last: [number, number] = [9, 9];
    let opened = 0;
    let frame = 0;

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (loaded < 3) return;
      const scale = Math.min(window.devicePixelRatio, 1.5);
      const width = Math.round(canvas.clientWidth * scale);
      const height = Math.round(canvas.clientHeight * scale);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
      opened ||= now;
      const t = still ? 1 : Math.max(0, Math.min((now - opened - 350) / 1500, 1));
      const openness = (1 - (1 - t) ** 4) * (1 + 0.06 * Math.sin(Math.PI * t));
      const data = new Float32Array(54);
      tears = tears.filter((k) => now - k.born < k.life);
      tears.slice(-17).forEach((k, i) => {
        const age = (now - k.born) / k.life;
        data.set([k.x, k.y, k.r * Math.min(1, age / 0.07 + 0.2) * (1 - age * age * (3 - 2 * age))], i * 3);
      });
      if (live) data.set([live[0], live[1], 0.075], 51);
      gl.uniform2f(at("res"), width, height);
      gl.uniform2f(at("mouse"), mouse[0], mouse[1]);
      gl.uniform1f(at("time"), still ? 0 : now / 1000);
      gl.uniform1f(at("openness"), openness);
      gl.uniform1f(at("split"), night ? 1 : 0);
      gl.uniform3fv(at("tears"), data);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const point = (e: PointerEvent): [number, number] => {
      const box = canvas.getBoundingClientRect();
      return [(e.clientX - box.left - box.width / 2) / box.height, (box.height / 2 - (e.clientY - box.top)) / box.height];
    };
    const tear = ([x, y]: [number, number], r: number, life: number) => {
      tears.push({ x, y, r, life, born: performance.now() });
    };
    const move = (e: PointerEvent) => {
      if (still) return;
      live = point(e);
      mouse = live;
      if (Math.hypot(live[0] - last[0], live[1] - last[1]) > 0.055) {
        last = live;
        tear(live, 0.085 + Math.random() * 0.03, night ? 3600 : 2800);
      }
    };
    const down = (e: PointerEvent) => { if (!still) tear(point(e), 0.17, 4200); };
    const leave = () => { live = null; };
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(draw);
    });
    seen.observe(canvas);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointerleave", leave);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, [night]);

  return <canvas ref={ref} className="tear" style={{ backgroundImage: "url(/tpl/sky.webp)" }} aria-hidden="true" />;
}
