import * as T from "three";

// The glyphs only supply sample coordinates. There is no text plane in the scene.
function letterSamples(seed) {
  const c = document.createElement('canvas');
  c.width=2048; c.height=520;
  const g=c.getContext('2d',{willReadFrequently:true});
  g.font="bold 470px Arial, sans-serif";
  g.textAlign="center";g.fillStyle="white";
  g.fillText("didri.art",1024,420,1910);
  const a=g.getImageData(0,0,c.width,c.height).data;
  const pixels=[],edge=[];
  let x0=2048,x1=0,y0=520,y1=0;
  for(let x=3;x<c.width-3;x++)for(let y=3;y<c.height-3;y++){
    const k=4*(x+y*c.width)+3;
    if(a[k]<128)continue;
    x0=Math.min(x,x0);x1=Math.max(x,x1);y0=Math.min(y,y0);y1=Math.max(y,y1);
    pixels.push(x+y*c.width);
    if(Math.min(a[k-12],a[k+12],a[k-24576],a[k+24576])<128)edge.push(x+y*c.width);
  }
  return (list,i,u)=>{
    const rim=seed()<.155;
    const set=rim?edge:pixels;
    const n=set[Math.floor(set.length*u)];
    list[i]=(n%c.width+seed()-(x0+x1)/2)/(x1-x0);
    list[i+1]=((y0+y1)/2-Math.floor(n/c.width)-seed())/(x1-x0);
    list[i+2]=rim?1:0;
  }
}

const vertex=`
attribute vec4 info;
attribute vec3 target;
attribute vec3 origin;
uniform float time,scatter,res,aspect,wordWidth,brightness;
uniform mat3 turn;
varying vec3 col;
varying float alpha;
varying float bloom;
uniform vec2 steer;
const float PI=3.14159265359;
const float TAU=6.28318530718;
vec2 rotate2(vec2 v,float a){
  float c=cos(a),s=sin(a);
  return mat2(c,s,-s,c)*v;
}
vec3 curve(float a,float p){
  float r=1.44+.48*cos(3.*a+p)+.18*sin(5.*a-p);
  return vec3(r*cos(2.*a),r*sin(2.*a),.76*sin(3.*a+p+.35));
}
void main(){
  float t=time;
  float cycle=t*TAU/18.;
  float phase=position.y;
  float seed=info.y;
  float rnd=position.z;
  float h=seed*93.7;
  bloom=step(.963,fract(0.39*h+phase*1.73));
  float arc=position.x;
  float mouse=scatter*scatter;
  // Stagger the three transitions across the word, and along the fibres.
  float pull=smoothstep(.46,4.78,t-.78*seed-1.10*target.x);
  float weave=smoothstep(7.93,10.81,t-.9*target.x-.38*rnd);
  float release=smoothstep(14.68,17.23,t-.49*sin(arc*2.+phase)-.17*seed);
  float background=step(.978,fract(h*.71+position.z));
  #ifdef FIBER
  background=0.;
  #endif
  pull*=1.-background; weave*=1.-background;
  float glyph=pull*(1.-weave);
  float shape=weave*(1.-release);
  float loose=1.-glyph-shape;
  float along=sin(PI*pull),spin=sin(PI*weave),burst=sin(PI*release)*(1.-background);
  // Positions in the cloud are a periodic 3D vector field, including across the loop seam.
  vec3 mist=origin;
  mist.x+=.12*sin(2.*cycle+origin.y*2.+phase)+.035*cos(cycle*4.+h);
  mist.y+=.13*cos(2.*cycle+origin.x*2.+h)+.024*sin(cycle*5.+phase);
  mist.z+=.13*sin(3.*cycle+h);
  vec3 cloud=vec3(mist.xy*vec2(aspect,1.)*3.23,mist.z*3.12);
  cloud.xy=rotate2(cloud.xy, steer.x*.25+steer.y*.25+.15*sin(cycle+origin.z)+along*(.97+.54*rnd)-burst*(.66+.3*rnd));
  // Shallow relief on the name and a small corona of unbound motes.
  vec3 word=vec3(target.xy*wordWidth,(rnd-.5)*.11+.045*sin(11.*target.x+t));
  vec3 jitter=vec3(cos(h*1.6+cycle),sin(h+2.*cycle),cos(h*.78-cycle));
  word+=jitter*(.003+.23*info.w*seed*seed);
  word.xz=rotate2(word.xz,.22*steer.x);word.yz=rotate2(word.yz,.32*steer.y);
  word.xy*=1.+.014*sin(t*1.4);
  // Twisted trefoil and the cross-section of a bundle of light filaments.
  float k=t-11.35;
  float a=arc+k*.132;
  float p=k*.27;
  float b=phase+1.5*sin(2.*a+k*.32)+a*2.+k*.27;
  vec3 tangent=normalize(curve(a+.001,p)-curve(a-.001,p));
  vec3 side=normalize(cross(tangent,vec3(0.,0.,1.)));
  vec3 up=cross(side,tangent);
  float q=.47+.14*sin(5.*a+k*.52)+.07*cos(9.*a-2.*b);
  float r=q*(.98+.04*rnd+.165*sin(6.*phase+3.*a)+info.x);
  vec3 knot=curve(a,p)+r*(cos(b)*side+sin(b)*up);
  knot+=info.w*info.x*jitter*.62;
  knot=turn*knot;
  knot.y-=.03;
  // Preserve the identity of every particle along each curved trajectory.
  vec3 pos=cloud*loose+word*glyph+knot*shape;
  pos.xy+=along*vec2(.45*cos(h+cycle),.56*sin(phase+cycle+target.x*5.));
  pos.z+=along*sin(phase)*1.2;
  pos.xy=rotate2(pos.xy,spin*(.7+.26*cos(phase)));
  pos+=spin*vec3(.45*cos(phase+arc),sin(arc*2.+phase)*.72,1.3*cos(phase));
  pos+=burst*vec3(sin(phase+arc),cos(phase-arc),.88*cos(phase))*.97;
  pos+=mouse*jitter*(.8+1.5*seed);
  pos.xy=rotate2(pos.xy,mouse*.18*cos(phase));
  vec4 mv=modelViewMatrix*vec4(pos,1.);
  gl_Position=projectionMatrix*mv;
  // Spectral accents independent of particle count and screen resolution.
  float colorMix=.5+.46*sin(a*2.+.76*sin(b)+.45+k*.23)+.22*cos(b*2.+a);
  vec3 cold=mix(vec3(.015,.25,.72),vec3(.41,.94,1.),smoothstep(-.4,.7,sin(b+2.*a)));
  vec3 warm=mix(vec3(1.,.165,.052),vec3(1.,.798,.52),smoothstep(.0,.84,sin(3.*a+b)));
  vec3 fire=mix(cold,warm,smoothstep(.35,.68,colorMix));
  vec3 ice=mix(vec3(.07,.38,.95),vec3(.53,.98,1.),rnd);
  vec3 amber=mix(vec3(1.,.22,.05),vec3(1.,.78,.41),rnd);
  vec3 ink=mix(ice,amber,smoothstep(.06,.081,target.x+.005*sin(19.*target.y+t)));
  vec3 dust=mix(ice,amber,smoothstep(.41,.76,fract(seed*2.7)+.19*sin(phase)));
  float glint=pow(seed,21.);
  float spark=pow(.5+.5*cos(9.*phase+1.6*sin(a*3.+k*.6)),4.);
  col=dust*loose+ink*glyph+fire*shape;
  float flux=.5+.5*sin(h+cycle*4.);
  float depth=clamp(9.+mv.z,.24,1.);
  float flame=(.22+.66*spark+.47*glint)*(.66+depth*.36);
  float shine=(.30+.50*pow(rnd,4.)+.4*glint+.22*target.z)*brightness;
  shine*=1.+.7*exp(-pow(abs((target.x-.32*(t-6.64))*12.),2.));
  alpha=(.028+.088*flux*flux+.47*glint)*loose+shine*glyph+flame*shape;
  alpha+=.13*spin+.085*(along+burst);
  alpha*=mix(1.,.112,bloom);
  float dotSize=1.06+glint*2.35+glint*info.w*3.5;
  float size=mix(1.52+glint*1.4,dotSize,1.-glyph)*info.z;
  size+=bloom*(16.+9.*glint+5.*glyph);
  gl_PointSize=clamp((size+loose*(.4+pow(seed,76.)*4.))*res*8.4/(-mv.z),1.,34.);
}`;
const fragment=`
varying vec3 col;
varying float alpha;
varying float bloom;
void main(){
  float d=length(gl_PointCoord-.5)*2.;
  float radiance=(1.-smoothstep(.05,.94,d))*.78+.23*exp(-3.7*d*d);
  gl_FragColor=vec4(col,alpha*mix(radiance,exp(-8.*d*d),bloom));
}`;

export default function createScene({scene,renderer,rand,fit,clamp}){
 const seed=rand(821),sample=letterSamples(seed);
 const mobile=matchMedia("(max-width: 700px)").matches;
 const bands=mobile?128:256, steps=mobile?472:688,count=bands*steps;
 const data=new Float32Array(count*3), info=new Float32Array(count*4),target=new Float32Array(count*3),origin=new Float32Array(count*3);
 const lines=[];
 for(let j=0;j<bands;j++){
   const v=seed()*Math.PI*2,l=seed(),haze=j>=bands*.85;
   const scale=j%21===0?1.58:.76+seed()*.46;
   for(let i=0;i<steps;i++){
     const n=j*steps+i,o=n*3;
     data[o]=(i+seed()*.45)*Math.PI*2/steps;data[o+1]=v;data[o+2]=l;
     info[n*4]=(seed()-.5)*(haze?1.6:.004);info[n*4+1]=seed();
     info[n*4+2]=scale*(haze?.65:1);info[n*4+3]=haze?1:0;
     for(let c=0;c<3;c++)origin[o+c]=(2*seed()-1)*(c===2?1:1.04);
     sample(target,o,(i+seed())/steps);
     if(!haze && j%2===0 && i!==steps-1)lines.push(n,n+1);
   }
 }
 const g=new T.BufferGeometry();
 for(const [name,vals,width] of [['position',data,3],['info',info,4],['origin',origin,3],['target',target,3]]){
    g.setAttribute(name,new T.BufferAttribute(vals,width))
 }
 const uniforms={time:{value:0},scatter:{value:0},res:{value:1},aspect:{value:1},wordWidth:{value:1},
 brightness:{value:1},turn:{value:new T.Matrix3()},thread:{value:0},steer:{value:new T.Vector2()}};
 const config={vertexShader:vertex,uniforms,transparent:true,blending:T.AdditiveBlending,depthWrite:false,depthTest:false};
 const points=new T.Points(g,new T.ShaderMaterial({...config,fragmentShader:fragment}));
 points.frustumCulled=false;scene.add(points);
 const wire=new T.BufferGeometry();
 for(const [name,attr] of Object.entries(g.attributes))wire.setAttribute(name,attr);
 wire.setIndex(lines);
 const fibers=new T.LineSegments(wire,new T.ShaderMaterial({...config,defines:{FIBER:1},fragmentShader:`
  varying vec3 col; varying float alpha; uniform float thread;
  void main(){gl_FragColor=vec4(col,alpha*thread);}`}));
 fibers.frustumCulled=false;scene.add(fibers);
 const rot=new T.Matrix4(),orientation=new T.Euler();
 let x=.47,y=-.38;
 return {
   resize(w,h){
     fit(8.7,1.0);
     uniforms.aspect.value=Math.max(1,w/h);
     uniforms.wordWidth.value=6.68*Math.min(1.68,Math.max(1,w/h)*(w<700?.86:.72));
     const pixels=h*renderer.getPixelRatio();
     uniforms.res.value=clamp(pixels/660,.83,2);
     uniforms.brightness.value=clamp((uniforms.wordWidth.value/8)**1.4*(mobile?1.25:1),.43,1.45);
   },
   adjust(value){uniforms.scatter.value=value/100},
   drag(p,dx,dy){x-=dy*2.45;y+=dx*2.45;uniforms.steer.value.set(Math.sin(y+.38),Math.sin(x-.47))},
   frame(t){
     const phase=t%18,k=phase-11.35;
     uniforms.time.value=phase;
     orientation.set(x+.19*Math.sin(k*.65),y+.38*Math.sin(k*.55),-.5+.13*Math.sin(k*.7));
     uniforms.turn.value.setFromMatrix4(rot.makeRotationFromEuler(orientation));
     const thread=T.MathUtils.smoothstep(phase,11.26,11.69)*(1-T.MathUtils.smoothstep(phase,13.68,14.12));
     uniforms.thread.value=.42*thread*(1-T.MathUtils.smoothstep(uniforms.scatter.value,.02,.22));
     fibers.visible=uniforms.thread.value>.001;
   }
 }
}
