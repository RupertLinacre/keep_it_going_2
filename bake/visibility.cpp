#include "tracer.hpp"

// An orthographic key light. Project each caster along (35,50,42) onto
// the tabletop and keep the highest intersection. Eight bits resolve
// 10 cm vertically, enough for the soft edge of the moon shadow.
constexpr int side=3072, beam=48;
V tabletop(V p){
  return {(p.x-.70f*p.y+88)*side/160,p.y,(p.z-.84f*p.y+88)*side/160};
}
void scan(vector<uint8_t>& map,const Input& tri){
  V a=tabletop(tri.a),b=tabletop(tri.b),c=tabletop(tri.c);
  V low=lo(a,lo(b,c)),high=hi(a,hi(b,c));
  V e=b-a,f=c-a;
  float det=e.x*f.z-e.z*f.x;
  if(fabsf(det)<1.e-6f)return;
  for(int y=max(0,int(low.z));y<min(side,int(high.z)+1);y++)
    for(int x=max(0,int(low.x));x<min(side,int(high.x)+1);x++){
      float dx=x+.5f-a.x,dz=y+.5f-a.z;
      float u=(dx*f.z-dz*f.x)/det,v=(dz*e.x-dx*e.z)/det;
      if(u<0||v<0||u+v>1)continue;
      auto& pixel=map[y*side+x];
      pixel=max(pixel,uint8_t(clamp(roundf((a.y+u*e.y+v*f.y)*10),0.f,255.f)));
    }
}

// Sample the headlamp frustum in the lead car's moving coordinate frame.
// Store linear axial distance so interpolating two visibility tests works
// across the near/far range, including when the track inverts.
void headlamp(const Scene& world,const Matrix& car,uint8_t* out,int stride){
  V pos=car.point({1.45f,1.03f,0});
  V dir=((car.point({1,-.14f,0})-car.point({})).unit()-V{0,.148f,0}).unit();
  V right=dir.cross({0,1,0}).unit(),up=right.cross(dir);
  float slope=tanf(pi*65/360);
  for(int y=0;y<beam;y++)for(int x=0;x<beam;x++){
    V d=dir+right*(slope*((2*x+1.f)/beam-1))+up*(slope*((2*y+1.f)/beam-1));
    Hit h{12.f-.105f};
    world.intersect(ray(pos+d*.105f,d),h);
    out[y*stride+x]=uint8_t(roundf((h.t+.105f)*255/12));
  }
}
int main(int argc,char**argv){
  if(argc!=2)return 1;
  string path=argv[1];
  auto triangles=readFile<Input>(path+".tri");
  auto poses=readFile<Matrix>(path+".poses");
  int frames=poses.size()/5;
  vector<uint8_t> pixels(side*side+frames*beam*beam);
  triangles.erase(remove_if(triangles.begin(),triangles.end(),[](auto& t){return t.joint!=0;}),triangles.end());
  for(const auto& t:triangles)scan(pixels,t);
  Scene scene(triangles);
  parallel(frames,[&](int i){
    headlamp(scene,poses[5*i],pixels.data()+side*side+beam*((i%16)+(i/16)*beam*16),beam*16);
  });
  ofstream out(path+".visibility",ios::binary);
  out.write((char*)pixels.data(),pixels.size());
  return out?0:1;
}
