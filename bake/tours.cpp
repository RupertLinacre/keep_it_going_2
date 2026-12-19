#include "tracer.hpp"

// Real tabletop coordinates. The surface map and 3D grid cover the same
// 144 x 128 metres as the runtime pavement and window projections.
constexpr int ppm=6,W=144*ppm,H=128*ppm;
int main(int argc,char**argv){
  if(argc!=3)return 1;
  const string name=argv[1],path="output/bake/tour-"+name;
  const bool snow=name=="lapland";
  const int samples=atoi(argv[2]);
  const auto poses=readFile<Matrix>(path+".poses");
  const int count=poses.size()/5;
  if(!count||count%16||count>512||poses.size()!=count*5||samples<1)return 2;
  vector<Input> stat,train;
  for(auto&t:readFile<Input>(path+".tri")){
    if(t.joint==0)stat.push_back(t);
    else if(t.joint>=5&&t.joint<=9)train.push_back(t);
    else return 3;
  }
  Scene world(stat);
  stat.clear();stat.shrink_to_fit();
  if(world.lights.empty()||train.empty())return 4;
  cerr<<name<<": "<<world.tris.size()<<" fixed triangles, "<<world.lights.size()<<" emissive"<<endl;
  ofstream out(path+".raw",ios::binary);
  auto write=[&](const vector<uint8_t>&b){out.write((char*)b.data(),b.size());out.flush();};
  {
    vector<Ground> ground(jobs,Ground(W,H,ppm,-72,-72));
    vector<Field> fields(jobs,Field(144,20,128,1,{0,10,-8}));
    const int rays=450000*samples;
    parallel(jobs,[&](int i){
      trace(world,nullptr,nullptr,fields[i],snow,rays,rays*jobs,83445+i*8591,&ground[i]);
    });
    auto&sum=fields[0];
    auto&floor=ground[0].indirect;
    for(int j=1;j<jobs;j++){
      for(size_t i=0;i<sum.probes.size();i++){
        auto&v=sum.probes[i],&q=fields[j].probes[i];
        v.rgb=v.rgb+q.rgb;v.vertical+=q.vertical;
      }
      for(int i=0;i<W*H;i++)floor[i]=floor[i]+ground[j].indirect[i];
    }
    vector<uint8_t> baked(sum.probes.size()*4);
    encode(sum,baked.data());write(baked);
    cerr<<"Scenery transport complete"<<endl;
    // Record only bounced photons. The game retains the direct lights,
    // window projections and beam occlusion so they can change in real time.
    blur(floor,12,W);
    vector<uint8_t> surface(W*H*4);
    parallel(H,[&](int z){
      Random rng{unsigned(7283+z*991)};
      for(int x=0;x<W;x++){
        float shade=0;
        for(int i=0;i<6*samples;i++){
          V p{(x+rng())/ppm-72,.012f,(z+rng())/ppm-72};
          Hit h{6,{},{}};
          world.intersect(ray(p,rng.diffuse({0,1,0})),h);
          float a=1-h.t/6;
          shade+=a*a;
        }
        int j=x+W*z;
        for(int c=0;c<3;c++)surface[4*j+c]=min(255.f,roundf(255*sqrtf(floor[j][c]*4)));
        surface[4*j+3]=roundf(255*(1-shade/(6*samples)));
      }
    });
    write(surface);
    cerr<<"Ground bounce and sky visibility complete"<<endl;
  }
  // A moving 18 x 9 x 18 metre volume follows the middle car, including
  // the inversion, tree climb and flight. Each pose sees the same world BVH.
  vector<uint8_t> atlas(count*16*8*16*4);
  parallel(count,[&](int i){
    auto pose=poses.data()+i*5;
    Scene dyn(train,pose,5);
    Field field(16,8,16,1.125f,pose[2].point({0,0,0}));
    const int rays=4000*samples;
    trace(world,&dyn,pose,field,snow,rays,rays,19793+i*349);
    encode(field,atlas.data(),16,count/16,i);
  });
  write(atlas);
  cerr<<count<<" train poses complete"<<endl;
  return out?0:5;
}
