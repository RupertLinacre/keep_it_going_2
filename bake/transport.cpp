// Diffuse forward path tracer. Units of deposited power are radiant flux / pi.
// Only segments AFTER the first surface encounter enter the indirect field.
#include <algorithm>
#include <atomic>
#include <cmath>
#include <cstdint>
#include <cstdlib>
#include <stdexcept>
#include <fstream>
#include <iostream>
#include <thread>
#include <vector>
using namespace std;
constexpr float pi=3.14159265359f;
struct V {
  float x=0,y=0,z=0;
  float operator[](int i)const{return i==0?x:i==1?y:z;}
  V operator+(V b)const{return {x+b.x,y+b.y,z+b.z};}
  V operator-(V b)const{return {x-b.x,y-b.y,z-b.z};}
  V operator*(V b)const{return {x*b.x,y*b.y,z*b.z};}
  V operator*(float s)const{return {x*s,y*s,z*s};}
  float dot(V b)const{return x*b.x+y*b.y+z*b.z;}
  V cross(V b)const{return {y*b.z-z*b.y,z*b.x-x*b.z,x*b.y-y*b.x};}
  float norm()const{return sqrtf(dot(*this));}
  V unit()const{return *this*(1.f/norm());}
  float maxc()const{return max(x,max(y,z));}
  float lum()const{return .27f*x+.57f*y+.16f*z;}
};
V lo(V a,V b){return {min(a.x,b.x),min(a.y,b.y),min(a.z,b.z)};}
V hi(V a,V b){return {max(a.x,b.x),max(a.y,b.y),max(a.z,b.z)};}
struct Random {
  uint32_t state;
  float operator()(){state^=state<<13;state^=state>>17;state^=state<<5;return (state>>8)*(1.f/16777216.f);}
  // Normalising a uniformly random sphere direction plus the normal
  // gives a cosine-weighted outgoing hemisphere.
  V diffuse(V n){
    float z=2*(*this)()-1,a=2*pi*(*this)(),r=sqrtf(max(0.f,1-z*z));
    V v=n+V{r*cosf(a),z,r*sinf(a)};
    return v.dot(v)<1e-9f?n:v.unit();
  }
};
struct Matrix {
  float m[16];
  V point(V p)const{
    return {m[0]*p.x+m[4]*p.y+m[8]*p.z+m[12],m[1]*p.x+m[5]*p.y+m[9]*p.z+m[13],m[2]*p.x+m[6]*p.y+m[10]*p.z+m[14]};
  }
};
struct Input{V a,b,c,color,emission;float joint;};
static_assert(sizeof(Input)==64);
struct Tri{V a,e,f,n,color;};
struct Light{Tri tri;V energy;double cdf;};
struct Ray{V p,d,inv;};
struct Hit{float t;V n,color;bool floor=false;};
struct Box{
  V low={1e6,1e6,1e6},high={-1e6,-1e6,-1e6};
  void add(V p){low=lo(low,p);high=hi(high,p);}
  bool intersects(const Ray&r,float end)const{
    V p=(low-r.p)*r.inv,q=(high-r.p)*r.inv;
    V l=lo(p,q),h=hi(p,q);
    return max(0.f,l.maxc())<=min(end,min(h.x,min(h.y,h.z)));
  }
};
struct Node{Box box;int start,count,right;};
struct Scene {
  vector<Tri> tris;
  vector<Node> nodes;
  vector<Light> lights;
  double total=0;
  int build(int start,int end){
    int index=nodes.size();
    nodes.emplace_back();
    Box b;
    for(int i=start;i<end;i++){
      auto&t=tris[i];b.add(t.a);b.add(t.a+t.e);b.add(t.a+t.f);
    }
    nodes[index]={b,start,end-start,0};
    if(end-start<=6)return index;
    V span=b.high-b.low;
    int axis=span.x>span.y?0:1;
    if(span.z>span[axis])axis=2;
    int mid=(start+end)/2;
    nth_element(tris.begin()+start,tris.begin()+mid,tris.begin()+end,[axis](const Tri&a,const Tri&b){
      return 3*a.a[axis]+a.e[axis]+a.f[axis]<3*b.a[axis]+b.e[axis]+b.f[axis];
    });
    build(start,mid);
    int right=build(mid,end);
    nodes[index].right=right;
    return index;
  }
  Scene(const vector<Input>&source,const Matrix*pose=nullptr,int base=0){
    tris.reserve(source.size());
    for(auto in:source){
      if(pose){
        auto&m=pose[int(in.joint)-base];
        in.a=m.point(in.a);in.b=m.point(in.b);in.c=m.point(in.c);
      }
      V e=in.b-in.a,f=in.c-in.a,n=e.cross(f);
      float area=.5f*n.norm();
      if(area<1e-8f)continue;
      Tri t{in.a,e,f,n.unit(),in.color*.84f};
      tris.push_back(t);
      if(in.emission.maxc()>0){
        V energy=in.emission*area;
        total+=energy.maxc();
        lights.push_back({t,energy,total});
      }
    }
    if(!tris.empty())build(0,tris.size());
  }
  void intersect(const Ray&r,Hit&h)const{
    if(nodes.empty())return;
    int stack[48]={0},depth=1;
    while(depth){
      int i=stack[--depth];
      auto&b=nodes[i];
      if(!b.box.intersects(r,h.t))continue;
      if(b.right){stack[depth++]=b.right;stack[depth++]=i+1;continue;}
      for(int k=b.start;k<b.start+b.count;k++){
        auto&t=tris[k];
        V q=r.d.cross(t.f);
        float det=t.e.dot(q);
        if(fabsf(det)<1e-9f)continue;
        V d=r.p-t.a;
        float u=d.dot(q)/det;
        if(u<0||u>1)continue;
        V v=d.cross(t.e);
        float w=r.d.dot(v)/det;
        if(w<0||u+w>1)continue;
        float dist=t.f.dot(v)/det;
        if(dist>.0004f&&dist<h.t)h={dist,det<0?t.n*(-1):t.n,t.color,false};
      }
    }
  }
};
Ray ray(V p,V d){return {p,d,{1/d.x,1/d.y,1/d.z}};}
struct Probe{V rgb;float vertical=0;};
struct Field{
  int nx,ny,nz;
  float pitch;
  V origin;
  vector<Probe> probes;
  Field(int a,int b,int c,float step,V center):nx(a),ny(b),nz(c),pitch(step),
    origin(center-V{a*.5f,b*.5f,c*.5f}*step),probes(a*b*c){}
  // Track-length estimator. Trilinear splatting averages nearby paths.
  // The first vertical moment distinguishes light arriving from below.
  void segment(V p,V d,float t,V flux,Random&rng){
    const float ds=pitch*.84f;
    V weight=flux*(ds/(4*pitch*pitch*pitch));
    V step=d*(ds/pitch);
    float start=ds*rng();
    V q=(p+d*start-origin)*(1/pitch)-V{.5,.5,.5};
    for(float l=start;l<min(t,23.f);l+=ds,q=q+step){
      int x=floorf(q.x),y=floorf(q.y),z=floorf(q.z);
      if(x<-1||y<-1||z<-1||x>=nx||y>=ny||z>=nz)continue;
      float a=q.x-x,b=q.y-y,c=q.z-z;
      for(int k=0;k<2;k++)for(int j=0;j<2;j++)for(int i=0;i<2;i++){
        if(unsigned(x+i)>=nx||unsigned(y+j)>=ny||unsigned(z+k)>=nz)continue;
        V value=weight*((i?a:1-a)*(j?b:1-b)*(k?c:1-c));
        Probe&cell=probes[x+i+nx*(y+j+ny*(z+k))];
        cell.rgb=cell.rgb+value;cell.vertical-=value.lum()*d.y;
      }
    }
  }
};
// Separate photon density estimates on the receiving surface. The floor
// sees incoming rays only, avoiding self-light from its upward radiance.
constexpr int W=640,H=448;
struct Ground{
  vector<V> direct,indirect;
  Ground():direct(W*H),indirect(W*H){}
  void deposit(V p,V flux,bool first){
    int x=floorf((p.x+40)*8),z=floorf((p.z+36)*8);
    if(x<0||x>=W||z<0||z>=H)return;
    auto&cell=(first?direct:indirect)[x+W*z];
    cell=cell+flux*64;
  }
};
void blur(vector<V>&data,int passes){
  auto copy=data;
  for(int k=0;k<passes;k++)for(int stride:{1,W}){
    for(int i=stride;i<W*H-stride;i++){
      copy[i]=(data[i-stride]+data[i]*2+data[i+stride])*.25f;
    }
    swap(copy,data);
  }
}
void trace(const Scene&world,const Scene* moving,const Matrix*engine,Field&field,
           bool snow,int rays,int totalRays,unsigned seed,Ground* ground=nullptr){
  Random rng{seed};
  auto&sources=moving?*moving:world;
  const V floorColor=snow?V{.85,.88,.93}:V{.27,.142,.345};
  float spotChance=engine?.37f:0.f;
  for(int i=0;i<rays;i++){
    V p,d,flux;
    if(rng()<spotChance){
      // Uniform solid angle inside the headlamp, smooth radial intensity.
      p=engine->point({1.45,1.03,0});
      V forward=(engine->point({2.45,.89,0})-p).unit();
      forward=(forward-V{0,.148,0}).unit();
      V side=forward.cross({0,1,0}).unit(),up=side.cross(forward);
      float u=rng(),c=1-.064f*u,a=2*pi*rng();
      d=forward*c+(side*cosf(a)+up*sinf(a))*sqrtf(1-c*c);
      flux=(snow?V{18,7.8,1.7}:V{10,5,2})*((1-u)/(spotChance*totalRays));
    }else{
      double pick=rng()*sources.total;
      auto&src=*lower_bound(sources.lights.begin(),sources.lights.end(),pick,
        [](const Light&l,double v){return l.cdf<v;});
      auto&t=src.tri;
      float u=rng(),v=rng();
      if(u+v>1){u=1-u;v=1-v;}
      p=t.a+t.e*u+t.f*v+t.n*.001f;
      d=rng.diffuse(t.n);
      flux=src.energy*(float(sources.total)/(src.energy.maxc()*totalRays*(1-spotChance)));
    }
    for(int bounce=0;bounce<=4;bounce++){
      Ray r=ray(p,d);
      Hit h{36.f,{},{}};
      if(d.y<0&&p.y>0&&-p.y/d.y<h.t)h={-p.y/d.y,{0,1,0},floorColor,true};
      world.intersect(r,h);
      if(moving)moving->intersect(r,h);
      if(ground && h.floor)ground->deposit(p+d*h.t,flux,bounce==0);
      if(bounce)field.segment(p,d,h.t,flux,rng);
      if(h.t>=36||bounce==4)break;
      p=p+d*h.t+h.n*.001f;
      float survive=bounce?max(.1f,h.color.maxc()):1.f;
      if(rng()>survive)break;
      flux=flux*h.color*(1.f/survive);
      d=rng.diffuse(h.n);
    }
  }
}
constexpr int jobs=6;
template<typename F> void parallel(int count,F fn){
  atomic<int> next{0};
  vector<thread> pool;
  for(int j=0;j<jobs;j++)pool.emplace_back([&]{
    for(;;){int i=next++;if(i>=count)return;fn(i);}
  });
  for(auto&t:pool)t.join();
}
template<typename T> vector<T> readFile(string path){
  ifstream f(path,ios::binary|ios::ate);
  if(!f||f.tellg()%sizeof(T))throw runtime_error("Invalid "+path);
  vector<T> v(f.tellg()/sizeof(T));
  f.seekg(0);f.read((char*)v.data(),v.size()*sizeof(T));
  return v;
}
// A short separable tent kernel suppresses Monte Carlo noise without
// conflating the filtered diffuse field with direct-light detail.
void filter(Field&f){
  auto tmp=f.probes;
  for(int axis=0;axis<3;axis++){
    int stride=axis==0?1:axis==1?f.nx:f.nx*f.ny;
    int count=axis==0?f.nx:axis==1?f.ny:f.nz;
    for(int i=0;i<f.probes.size();i++){
      int u=(i/stride)%count;
      auto&a=f.probes[u?i-stride:i],&b=f.probes[i],&c=f.probes[u+1<count?i+stride:i];
      tmp[i]={(a.rgb+b.rgb*2+c.rgb)*.25f,(a.vertical+b.vertical*2+c.vertical)*.25f};
    }
    swap(tmp,f.probes);
  }
}
void encode(Field&f,uint8_t* pixels,int columns=1,int rows=1,int tile=0){
  filter(f);
  for(int z=0;z<f.nz;z++)for(int y=0;y<f.ny;y++)for(int x=0;x<f.nx;x++){
    auto&cell=f.probes[x+f.nx*(y+f.ny*z)];
    int idx=x+tile%columns*f.nx+columns*f.nx*(y+tile/columns*f.ny+rows*f.ny*z);
    auto*out=pixels+4*idx;
    for(int a=0;a<3;a++)out[a]=uint8_t(min(255.f,roundf(255*sqrtf(cell.rgb[a]/.5f))));
    float moment=cell.vertical/(cell.rgb.lum()+.0003f);
    out[3]=cell.rgb.maxc()<.00005f?128:uint8_t(roundf(16*moment)*7+128);
  }
}
int main(int argc,char**argv){
  if(argc<2)return 1;
  string name=argv[1],path="output/bake/"+name;
  bool snow=name=="lapland";
  const int samples=argc>2?atoi(argv[2]):1;
  auto poses=readFile<Matrix>(path+".poses");
  if(poses.size()!=1200+(snow?0:384))return 2;
  vector<Input> stat,train,ride;
  for(auto&t:readFile<Input>(path+".tri"))
    (t.joint==0?stat:t.joint>=5?train:ride).push_back(t);
  Scene world(stat);
  cerr<<name<<" static triangles "<<world.tris.size()<<", emitting triangles "<<world.lights.size()<<endl;
  ofstream out(path+".bin",ios::binary);
  auto write=[&](const vector<uint8_t>&b){out.write((char*)b.data(),b.size());out.flush();};
  vector<Ground> surfaces(jobs);
  vector<Field> fields(jobs,Field(160,24,112,.5,{0,6,-8}));
  parallel(jobs,[&](int i){
    trace(world,nullptr,nullptr,fields[i],snow,350000*samples,350000*samples*jobs,83445+i*8591,&surfaces[i]);
  });
  auto&sum=fields[0];
  for(int j=1;j<jobs;j++)for(int i=0;i<sum.probes.size();i++){
    auto&v=sum.probes[i],&q=fields[j].probes[i];
    v.rgb=v.rgb+q.rgb;v.vertical+=q.vertical;
  }
  vector<uint8_t> baked(sum.probes.size()*4);
  encode(sum,baked.data());write(baked);
  cerr<<"Static field complete"<<endl;
  // Cosine-weighted sky visibility with distance falloff for snow and pavement.
  vector<uint8_t> ao(640*448);
  parallel(448,[&](int z){
    Random rng{unsigned(7283+z*991)};
    for(int x=0;x<640;x++){
      float shade=0;
      for(int i=0;i<6*samples;i++){
        V p{(x+rng())*.125f-40,.012f,(z+rng())*.125f-36};
        Hit h{6,{},{}};
        world.intersect(ray(p,rng.diffuse({0,1,0})),h);
        shade+=powf(1-h.t/6,2);
      }
      ao[x+640*z]=uint8_t(roundf(255*(1-shade/(6*samples))));
    }
  });
  auto&ground=surfaces[0];
  for(int i=0;i<W*H;i++)for(int k=1;k<jobs;k++){
    ground.direct[i]=ground.direct[i]+surfaces[k].direct[i];
    ground.indirect[i]=ground.indirect[i]+surfaces[k].indirect[i];
  }
  blur(ground.direct,5);blur(ground.indirect,17);
  vector<uint8_t> lighting(8*W*H);
  for(int i=0;i<W*H;i++){
    for(int j=0;j<3;j++){
      lighting[i*4+j]=min(255.f,roundf(255*sqrtf(ground.direct[i][j])));
      lighting[(W*H+i)*4+j]=min(255.f,roundf(255*sqrtf(ground.indirect[i][j]*4)));
    }
    lighting[i*4+3]=ao[i];
  }
  write(lighting);
  cerr<<"Sky visibility complete"<<endl;
  auto moving=[&](bool isRide){
    int count=isRide?96:240,columns=16;
    int width=isRide?32:24,height=12;
    vector<uint8_t> atlas(count*width*width*height*4);
    parallel(count,[&](int i){
      auto pose=poses.data()+(isRide?1200+i*4:i*5);
      Scene dyn(isRide?ride:train,pose,isRide?1:5);
      V center=isRide?V{8,3,-9}:pose[2].point({0,0,0});
      Field field(width,height,width,isRide?.85f:.8f,center);
      const int rays=6000*samples;
      trace(world,&dyn,isRide?nullptr:pose,field,snow,rays,rays,19793+i*349);
      encode(field,atlas.data(),columns,count/columns,i);
    });
    write(atlas);
    cerr<<(isRide?"Ride":"Train")<<" field complete"<<endl;
  };
  moving(false);
  if(!snow)moving(true);
  return out?0:3;
}
