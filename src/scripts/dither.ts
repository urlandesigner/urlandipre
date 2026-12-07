// Campo de pontos pontilhado (dither de Bayer) em WebGL puro, para o banner do UD Labs.
// Renderiza em baixa resolução (1 pixel = 1 ponto) e o CSS amplia sem suavizar.
const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
const FRAG = `precision mediump float;
uniform vec2 uRes; uniform float uT; uniform vec2 uPtr; uniform float uOn;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 4; i++){ v += a*n(p); p *= 2.03; a *= .5; } return v; }
float b2(vec2 a){ a = floor(a); return fract(a.x/2. + a.y*a.y*.75); }
float b4(vec2 a){ return b2(.5*a)*.25 + b2(a); }
float b8(vec2 a){ return b4(.5*a)*.25 + b2(a); }
void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 q = vec2(uv.x * uRes.x / uRes.y, uv.y);
  float f = fbm(q * 2.4 + vec2(uT * .05, -uT * .035));
  f += .35 * fbm(q * 5. - vec2(uT * .08, 0.));
  float edge = smoothstep(0., .55, uv.x) * .5 + .5;          // mais denso à direita
  float v = f * edge * .8;
  vec2 d = (uv - uPtr) * vec2(uRes.x / uRes.y, 1.);
  v += uOn * .55 * exp(-dot(d, d) * 14.);                    // brilho sob o ponteiro
  float t = b8(gl_FragCoord.xy);
  float on = step(t + .34, v);
  float hi = step(t + .62, v);
  vec3 col = mix(vec3(.84, .70, 1.), vec3(1., .9, 1.), hi);
  float a = on * mix(.38, .7, hi);
  gl_FragColor = vec4(col * a, a);
}`;

export function startDither(card: HTMLElement, canvas: HTMLCanvasElement, dot = 4) {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) return;
  const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const pr = gl.createProgram()!;
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const u = (n: string) => gl.getUniformLocation(pr, n);
  const uRes = u("uRes"), uT = u("uT"), uPtr = u("uPtr"), uOn = u("uOn");

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(hover: hover) and (pointer: fine)").matches;
  let t = 0, last = 0, raf = 0, visible = false;
  let px = 0.7, py = 0.5, tx = 0.7, ty = 0.5, on = 0, ton = 0;

  const size = () => {
    const w = Math.max(1, Math.ceil(card.clientWidth / dot)), h = Math.max(1, Math.ceil(card.clientHeight / dot));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
    gl.uniform2f(uRes, w, h);
  };
  const draw = () => {
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(uT, t); gl.uniform2f(uPtr, px, py); gl.uniform1f(uOn, on);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const frame = (now: number) => {
    raf = 0;
    if (!visible || document.hidden) return;
    if (now - last >= 1000 / 24) {
      t += (now - last) / 1000; last = now;
      px += (tx - px) * 0.12; py += (ty - py) * 0.12; on += (ton - on) * 0.1;
      draw();
    }
    raf = requestAnimationFrame(frame);
  };
  const kick = () => { if (!raf && visible && !still) { last = performance.now(); raf = requestAnimationFrame(frame); } };

  new ResizeObserver(() => { size(); draw(); }).observe(card);
  size(); t = 3; draw();
  if (still) return;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); }).observe(card);
  document.addEventListener("visibilitychange", kick);
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    tx = (e.clientX - r.left) / r.width; ty = 1 - (e.clientY - r.top) / r.height; ton = 1;
  }, { passive: true });
  card.addEventListener("pointerleave", () => { ton = 0; });
}
