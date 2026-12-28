import * as T from 'three'

// Linear HDR until the final triangle. The half-resolution pass shares its
// neighbourhood between the bloom prefilter and view-space contact shadows.
const vertexShader=`
varying vec2 v;
void main(){v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.);}
`
const common=`
varying vec2 v;
uniform sampler2D frame,depthMap;
uniform mat4 inv;
uniform vec2 pixel;
vec3 eyeAt(vec2 uv) {
 vec4 p=inv*vec4(uv*2.-1.,texture2D(depthMap,uv).r*2.-1.,1.);
 return p.xyz/p.w;
}
`
const gather=common+`
void main(){
 vec3 p=eyeAt(v),normal=normalize(cross(dFdx(p),dFdy(p))+vec3(0.,0.,1e-10));
 float occ=0.;
 vec3 lit=vec3(0.);
 vec2 dir=vec2(.73,.68);
 for(int i=0;i<8;i++){
   float k=(float(i)+1.)*.125;
   vec2 q=v+dir*pixel*clamp(100./max(.3,-p.z),5.,27.)*k;
   vec3 d=eyeAt(q)-p;
   float r=length(d);
   occ+=max(0.,dot(normal,d)/(.002+r)-.17)*(1.-smoothstep(.06,.68,r));
   vec3 l=texture2D(frame,v+pixel*dir*(2.+6.*k)).rgb;
   lit+=min(vec3(3.),max(vec3(0.),l-.56));
   dir=mat2(-.737,.676,-.676,-.737)*dir;
 }
 gl_FragColor=vec4(lit*.125,1.-min(.38,occ*.16)*smoothstep(.6,1.3,-p.z));
}
`
const finish=common+`
uniform sampler2D halfFX;
uniform float time,air,grain,beam;
uniform mat4 world;
float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
void main(){
 vec3 view=eyeAt(v),ray=mat3(world)*view;
 float dist=min(32.,length(ray));
 float noise=hash(gl_FragCoord.xy+floor(time*18.));
 vec4 fx=texture2D(halfFX,v);
 vec3 c=texture2D(frame,v).rgb*fx.a;
 vec2 r=pixel*4.;
 vec3 glow=texture2D(halfFX,v+r).rgb+texture2D(halfFX,v-r).rgb+
           texture2D(halfFX,v+vec2(r.x,-r.y)).rgb+texture2D(halfFX,v+vec2(-r.x,r.y)).rgb;
 c+=.072*fx.rgb+.036*glow;
 float density=0.;
 for(int i=0;i<5;i++){
   vec3 p=world[3].xyz+normalize(ray)*dist*((float(i)+.33+.34*noise)*.2);
   float mist=sin(p.x*.62+time*.25)*cos(p.z*.56-time*.19);
   density+=max(0.,1.-max(0.,p.y-.35*mist)*.39)*(.68+.32*mist);
 }
 float f=air*(1.-exp(-dist*density*.0038));
 c=mix(c,vec3(.118,.17,.19),f);
 c+=vec3(.039,.032,.021)*beam*(1.-exp(-dist*.13))*smoothstep(.885,.994,normalize(view).z*-1.);
 float y=dot(c,vec3(.2126,.7152,.0722));
 c=mix(vec3(y),c,.95)*mix(vec3(.94,1.02,1.055),vec3(1.055,1.,.945),smoothstep(.10,.75,y));
 c*=1.-.24*smoothstep(.15,.55,dot(v-.5,v-.5));
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 gl_FragColor.rgb+=grain*((noise-.5)*.032+.003*sin(gl_FragCoord.y*2.7+time));
}
`
export function cinema(renderer:T.WebGLRenderer,camera:T.PerspectiveCamera,scene:T.Scene){
 if(!renderer.extensions.has('EXT_color_buffer_float'))return
 const target=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthTexture:new T.DepthTexture(1,1)})
 const half=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:false})
 const size=new T.Vector2()
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3))
 const uniforms={
  frame:{value:target.texture},depthMap:{value:target.depthTexture},halfFX:{value:half.texture},
  inv:{value:camera.projectionMatrixInverse},world:{value:camera.matrixWorld},pixel:{value:new T.Vector2()},
  time:{value:0},beam:{value:0},air:{value:0},grain:{value:0}
 }
 function pass(fragmentShader:string){
  const triangle=new T.Mesh(geo,new T.ShaderMaterial({vertexShader,fragmentShader,uniforms,depthTest:false,depthWrite:false}))
  triangle.frustumCulled=false
  return triangle
 }
 const filter=pass(gather),grade=pass(finish)
 const ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
 return (time:number,torch:boolean,gentle:boolean)=>{
   renderer.getDrawingBufferSize(size)
   target.setSize(size.x,size.y)
   half.setSize(Math.ceil(size.x/2),Math.ceil(size.y/2))
   uniforms.pixel.value.set(1/size.x,1/size.y)
   uniforms.time.value=time*.001
   uniforms.beam.value=+torch
   uniforms.grain.value=gentle?0:1
   uniforms.air.value=camera.position.y<0||!scene.fog?0:scene.userData.roof?.09:.52+(scene.userData.wet??0)*.33
   const reset=renderer.info.autoReset
   renderer.info.autoReset=false;renderer.info.reset()
   try{
    renderer.setRenderTarget(target);renderer.render(scene,camera)
    renderer.setRenderTarget(half);renderer.render(filter,ortho)
    renderer.setRenderTarget(null);renderer.render(grade,ortho)
   }finally{renderer.setRenderTarget(null);renderer.info.autoReset=reset}
 }
}
