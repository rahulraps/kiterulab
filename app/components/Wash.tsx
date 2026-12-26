"use client";

import { useEffect, useRef } from "react";
import { wash } from "../feelings";
import styles from "./Wash.module.css";

/** Four colours from the top of the page to the bottom, one row for each feeling. */
const COLOURS = [
  ["#FFFDF8", "#FFC76B", "#FF7A1F", "#D92B1E"],
  ["#FFFDF8", "#8FE3CF", "#1FA88F", "#0B5FA8"],
  ["#FFFDF8", "#FFB3C4", "#F0457B", "#7A1FA2"],
  ["#FFFDF8", "#A9C8FF", "#4A6BF2", "#3B1FA0"],
  ["#FFFDF8", "#FFE27A", "#FFB01F", "#F2541B"],
].map((row) => row.flatMap((c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255)));

const VERTEX = `attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const FRAGMENT = `precision highp float;varying vec2 v;uniform vec2 R,M;uniform float T;uniform vec3 C[4];
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=mat2(.8,.6,-.6,.8)*p*2.03+7.1;a*=.5;}return s;}
void main(){vec2 p=v*vec2(max(R.x/R.y,.8),1.);float t=T*.09;vec2 w=vec2(fb(p*1.1+t),fb(p*1.1-t+3.));
float a=v.y+(w.x-.5)*.62+M.y*.03,b=v.x+(w.y-.5)*.9-M.x*.05,s=smoothstep(.88,.42,a);
vec3 c=mix(C[0],C[1],s);c=mix(c,C[2],smoothstep(.56,.16,a+(b-.5)*.34));c=mix(c,C[3],smoothstep(.30,-.10,a-(b-.5)*.44));
c+=(fb(vec2(p.x*1.2+w.y*2.,p.y*4.-t*3.))-.45)*.10*s+(h(gl_FragCoord.xy)-.5)*.008;gl_FragColor=vec4(c,1.);}`;

/** The colour behind the page. It drifts slowly and changes with the feeling. */
export default function Wash({ index = 0 }: { index?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const target = useRef(index);

  useEffect(() => {
    target.current = index;
  }, [index]);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false });
    if (!canvas || !gl) return;
    const program = gl.createProgram()!;
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, FRAGMENT],
    ] as const) {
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
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const [R, M, T, C] = ["R", "M", "T", "C"].map((name) => gl.getUniformLocation(program, name));

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const colour = new Float32Array(COLOURS[target.current]);
    const mouse = [0, 0, 0, 0];
    let visible = true;
    let id = 0;
    let last = 0;
    let time = 3;
    let shown = -1;
    // The wash is soft, so a small picture stretched to fit looks the same and costs very little.
    const size = () => {
      const w = Math.max(2, Math.round(canvas.clientWidth * 0.4));
      const h = Math.max(2, Math.round(canvas.clientHeight * 0.4));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };
    const draw = () => {
      size();
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(R, canvas.width, canvas.height);
      gl.uniform2f(M, mouse[0], mouse[1]);
      gl.uniform1f(T, time);
      gl.uniform3fv(C, colour);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => {
      id = requestAnimationFrame(loop);
      if (!visible || now - last < 30) return;
      const gap = Math.min(now - last, 80) / 1000;
      last = now;
      const to = COLOURS[target.current];
      if (still) {
        if (shown === target.current) return;
        colour.set(to);
        shown = target.current;
      } else {
        time += gap;
        const k = 1 - Math.exp(-gap * 2.4);
        for (let i = 0; i < 12; i++) colour[i] += (to[i] - colour[i]) * k;
        mouse[0] += (mouse[2] - mouse[0]) * 0.08;
        mouse[1] += (mouse[3] - mouse[1]) * 0.08;
      }
      draw();
    };
    const move = (e: PointerEvent) => {
      mouse[2] = (e.clientX / innerWidth) * 2 - 1;
      mouse[3] = 1 - (e.clientY / innerHeight) * 2;
    };
    const watch = new IntersectionObserver((e) => (visible = e[0].isIntersecting));
    watch.observe(canvas);
    addEventListener("pointermove", move);
    draw();
    canvas.style.opacity = "1";
    id = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(id);
      removeEventListener("pointermove", move);
      watch.disconnect();
    };
  }, []);

  return (
    <div className={styles.wash} style={{ backgroundImage: wash(index) }} aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}
