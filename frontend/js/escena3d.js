/* Fondo 3D hecho a codigo con WebGL puro: un nudo toroidal iridiscente y un campo de estrellas. */
(()=>{
const cv=document.getElementById("fondo"),gl=cv.getContext("webgl",{alpha:true,antialias:true});
if(!gl){cv.remove();return}
const quieto=matchMedia("(prefers-reduced-motion: reduce)").matches;
function prog(vs,fs){
  const p=gl.createProgram();
  [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]].forEach(([t,s])=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);gl.attachShader(p,o)});
  gl.linkProgram(p);return gl.getProgramParameter(p,gl.LINK_STATUS)?p:null;
}
const ROT="mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1,0,0,0,c,s,0,-s,c);}mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0,-s,0,1,0,s,0,c);}";
const malla=prog(
 "attribute vec3 P,N;uniform float t,asp,esc;uniform vec2 pos,m;varying vec3 n,v;"+ROT+
 "void main(){mat3 R=ry(t*.28+m.x*.7)*rx(t*.19+m.y*.5);vec3 p=R*P*esc;n=R*N;v=p;float z=6.-p.z;gl_Position=vec4(p.x*2.4/asp+pos.x*z,p.y*2.4+pos.y*z,-p.z*.1,z);}",
 "precision mediump float;varying vec3 n,v;uniform float tf,al;void main(){vec3 N=normalize(n),V=normalize(vec3(0,0,6)-v);float f=pow(1.-abs(dot(N,V)),2.);"+
 "float k=.5+.5*sin(N.y*2.2+N.x*1.6+tf*.6);vec3 c=mix(vec3(1.,.18,.59),vec3(.55,.36,1.),smoothstep(0.,.5,k));c=mix(c,vec3(.13,.89,1.),smoothstep(.5,1.,k));vec3 H=normalize(V+vec3(.5,.8,.4));float s=pow(max(dot(N,H),0.),48.);"+
 "gl_FragColor=vec4((c*(.18+.55*max(dot(N,V),0.))+f*vec3(.3,.9,1.)+s)*al,al);}");
const polvo=prog(
 "attribute vec3 P;uniform float t,asp,dpr,sc;varying vec3 c;void main(){vec3 p=P;p.y=mod(p.y+t*.12+sc*(.4+fract(P.x*7.))+5.,10.)-5.;float z=7.-p.z;gl_Position=vec4(p.x*2./max(asp,1.),p.y*2.,0,z);"+
 "gl_PointSize=(2.+3.*fract(P.z*13.))*dpr*5./z;c=.6+.4*cos(6.283*(vec3(0,.33,.67)+fract(P.x*3.)));}",
 "precision mediump float;varying vec3 c;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float a=(1.-d*2.)*.8;gl_FragColor=vec4(c*a,a);}");
if(!malla||!polvo){cv.remove();return}

const U=220,W=22,vert=[],idx=[];
const curva=u=>{const r=1+.42*Math.cos(3*u);return[r*Math.cos(2*u),r*Math.sin(2*u),.55*Math.sin(3*u)]};
const nor=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)};
const cruz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
for(let i=0;i<=U;i++){
  const u=i/U*Math.PI*2,a=curva(u),b=curva(u+.01),T=nor(b.map((x,k)=>x-a[k])),B=nor(cruz(T,a.map((x,k)=>x+b[k]))),N=cruz(B,T);
  for(let j=0;j<=W;j++){const v=j/W*Math.PI*2,n=N.map((x,k)=>x*Math.cos(v)+B[k]*Math.sin(v));vert.push(...a.map((x,k)=>x+n[k]*.27),...n)}
}
for(let i=0;i<U;i++)for(let j=0;j<W;j++){const a=i*(W+1)+j,b=a+W+1;idx.push(a,b,a+1,b,b+1,a+1)}
const pts=[];for(let i=0;i<260;i++)pts.push((Math.random()-.5)*12,(Math.random()-.5)*10,(Math.random()-.5)*6);
const buf=(t,d)=>{const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,gl.STATIC_DRAW);return b};
const bv=buf(gl.ARRAY_BUFFER,new Float32Array(vert)),bi=buf(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx)),bp=buf(gl.ARRAY_BUFFER,new Float32Array(pts));
const u=(p,n)=>gl.getUniformLocation(p,n);
const mP=gl.getAttribLocation(malla,"P"),mN=gl.getAttribLocation(malla,"N"),pP=gl.getAttribLocation(polvo,"P");

let asp=1,dpr=1,mx=0,my=0,sx=0,sy=0;
function mide(){dpr=Math.min(devicePixelRatio||1,1.5);const w=cv.clientWidth,h=cv.clientHeight;cv.width=w*dpr;cv.height=h*dpr;asp=w/h;gl.viewport(0,0,cv.width,cv.height);if(quieto)dibuja(4000)}
addEventListener("pointermove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
function dibuja(ms){
  const t=ms/1000,h=scrollY/Math.max(1,innerHeight);
  sx+=(mx-sx)*.05;sy+=(my-sy)*.05;
  gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.disable(gl.DEPTH_TEST);
  gl.useProgram(polvo);gl.bindBuffer(gl.ARRAY_BUFFER,bp);gl.enableVertexAttribArray(pP);gl.vertexAttribPointer(pP,3,gl.FLOAT,false,0,0);
  gl.uniform1f(u(polvo,"t"),t);gl.uniform1f(u(polvo,"asp"),asp);gl.uniform1f(u(polvo,"dpr"),dpr);gl.uniform1f(u(polvo,"sc"),h);gl.drawArrays(gl.POINTS,0,pts.length/3);
  gl.enable(gl.DEPTH_TEST);
  gl.useProgram(malla);gl.bindBuffer(gl.ARRAY_BUFFER,bv);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,bi);
  gl.enableVertexAttribArray(mP);gl.enableVertexAttribArray(mN);
  gl.vertexAttribPointer(mP,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(mN,3,gl.FLOAT,false,24,12);
  const ancho=asp>1,k=Math.min(1,h);
  gl.uniform1f(u(malla,"t"),t+h*2.2);gl.uniform1f(u(malla,"tf"),t);gl.uniform1f(u(malla,"asp"),asp);
  gl.uniform1f(u(malla,"esc"),ancho?1.05:Math.max(.55,asp*1.15));
  gl.uniform2f(u(malla,"pos"),(ancho?.5:.35)+Math.sin(h*1.3)*.25,(ancho?.05:-.42)+k*(ancho?-.1:.5));
  gl.uniform2f(u(malla,"m"),sx,sy);
  gl.uniform1f(u(malla,"al"),(ancho?.85:.5)-k*(ancho?.55:.22));
  gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0);
}
addEventListener("resize",mide);mide();
if(!quieto){const lazo=ms=>{if(!document.hidden)dibuja(ms);requestAnimationFrame(lazo)};requestAnimationFrame(lazo)}
cv.addEventListener("webglcontextlost",()=>cv.remove());
})();
