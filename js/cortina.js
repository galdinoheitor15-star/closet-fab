/* Cortina de provador em WebGL: tecido com dobras, luz e atraso na barra.
   abertura 0 = fechada, 1 = aberta. Sem WebGL, cai para dois painéis em 2D. */
window.Cortina = function (canvas, cor) {
  const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const FS = `precision highp float;
uniform vec2 r;uniform float t,a;uniform vec3 c;
void main(){
  vec2 u=gl_FragCoord.xy/r;
  float lado=u.x<.5?0.:1.;
  float x=min(u.x,1.-u.x);
  float baixo=1.-u.y;
  float o=clamp(a*1.32-baixo*baixo*.3,0.,1.);
  o=o*o*(3.-2.*o);
  float vivo=o*(1.-o)*4.;
  float e=.505*(1.-o)-.02*o;
  e+=vivo*(.016*sin(u.y*7.+t*2.2+lado*1.7)+.03*baixo*baixo);
  if(x>e){
    float s=(x-e)/.05;
    float q=a<=0.||e<=0.?0.:.34*exp(-s*s*2.5)*(1.-o*.6)*smoothstep(0.,.09,e);
    gl_FragColor=vec4(0.,0.,0.,q);return;
  }
  float k=x/max(e,.001);
  float asp=r.x/r.y;
  float n=mix(4.5,9.,clamp(asp-.5,0.,1.3)/1.3);
  float z=6.2832*k*n+lado*2.1;
  z+=.55*sin(u.y*2.3+lado*3.+t*.35)+vivo*.9*sin(u.y*5.-t*3.);
  z+=.35*sin(k*11.+u.y*1.3);
  float ap=.5/max(e,.05);
  float amp=.4+.16*min(ap-1.,4.);
  float d=cos(z)+.42*cos(z*2.1+1.3)+.16*cos(z*4.7+u.y*3.);
  vec3 N=normalize(vec3(-d*amp*(lado<.5?1.:-1.),.05*sin(u.y*9.+z),1.));
  vec3 L=normalize(vec3(-.55,.35,.8));
  float dif=max(dot(N,L),0.);
  float h=.5+.5*sin(z);
  float ao=mix(.8,1.,h);
  float esp=pow(max(dot(N,normalize(vec3(-.3,.25,1.))),0.),26.)*.1;
  float topo=mix(.8,1.04,smoothstep(1.,.72,u.y))*mix(.86,1.,smoothstep(0.,.25,u.y));
  vec3 q=c*(.3+.86*dif)*ao*topo+esp;
  q+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5)-.5)*.018;
  float borda=smoothstep(e,e-.0025,x);
  q*=mix(.72,1.,smoothstep(0.,.018,e-x));
  gl_FragColor=vec4(q*borda,borda);
}`;
  let gl = null, loc = {}, ab = 0, vivo = false, raf = 0;
  const ini = performance.now();
  const cx = {};
  try { gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false, powerPreference: 'low-power' }); } catch (e) { /* segue em 2D */ }
  if (gl) {
    const mk = (tipo, src) => { const s = gl.createShader(tipo); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    const pr = gl.createProgram();
    gl.attachShader(pr, mk(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    ['r', 't', 'a', 'c'].forEach(n => loc[n] = gl.getUniformLocation(pr, n));
    gl.uniform3fv(loc.c, cor);
  } else cx.d = canvas.getContext('2d');

  function medir() {
    const q = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.round(canvas.clientWidth * q), h = Math.round(canvas.clientHeight * q);
    if (w && h && (canvas.width !== w || canvas.height !== h)) { canvas.width = w; canvas.height = h; }
  }
  function desenhar() {
    medir();
    const w = canvas.width, h = canvas.height;
    if (gl) {
      gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(loc.r, w, h); gl.uniform1f(loc.t, (performance.now() - ini) / 1000); gl.uniform1f(loc.a, ab);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    } else if (cx.d) {
      cx.d.clearRect(0, 0, w, h); cx.d.fillStyle = `rgb(${cor.map(v => Math.round(v * 255)).join()})`;
      const l = w / 2 * (1 - ab); cx.d.fillRect(0, 0, l, h); cx.d.fillRect(w - l, 0, l, h);
    }
  }
  function ciclo() { desenhar(); if (vivo) raf = requestAnimationFrame(ciclo); }
  return {
    set abertura(v) { ab = v; if (!vivo) desenhar(); }, get abertura() { return ab; },
    ligar() { if (!vivo) { vivo = true; ciclo(); } }, parar() { vivo = false; cancelAnimationFrame(raf); },
    desenhar,
    soltar() { this.parar(); if (gl) { const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } }
  };
};
