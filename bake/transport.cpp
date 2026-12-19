#include "tracer.hpp"
constexpr int W=640,H=448;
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
