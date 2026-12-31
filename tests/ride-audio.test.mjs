import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {ascent,fireScore,portals,shellType} from '../src/fire-score.ts'
import {tourStats} from '../src/journey.ts'
import {midnight} from '../src/clock-tower.ts'
import {stops} from '../src/tour.ts'
import {leadOffset} from '../src/train.ts'
import {rideCues,sourcePosition} from '../src/ride-cues.ts'
import {listener,localise} from '../src/listener.ts'

const winter=tourStats(true),midway=tourStats(false),festival=tourStats(false,'bonfire')

test('scenery cues stay on the ride clock from departure to station',()=>{
  for(const route of [winter,midway,festival]){
    const events=rideCues(route)
    assert.deepEqual(rideCues(route),events)
    assert.equal(events.at(-1).sound,'station')
    let time=route.timeAt(route.start)
    for(const cue of events){
      assert.ok(cue.time>=time&&cue.time<route.duration)
      assert.ok(Math.abs(cue.pan)<=1&&cue.rate>0)
      time=cue.time
    }
  }
})

test('all scenery cues have a sample in the public audio directory',()=>{
  const names=new Set([winter,midway,festival].flatMap(rideCues).map(c=>c.sound))
  const missing=[...names].filter(name=>!existsSync(new URL('../public/audio/'+name+'.mp3',import.meta.url)))
  assert.deepEqual(missing,[])
})

test('clock, ice, globe and tree sounds follow the same landmarks as the lights',()=>{
  const [village,tree]=winter.parts
  const cues=rideCues(winter)
  const first=name=>cues.find(c=>c.sound===name).time
  assert.equal(first('clock'),village.timeAt(midnight))
  assert.equal(first('crystal'),village.duration+tree.timeAt(tree.crossings.cave-leadOffset))
  assert.equal(first('snowfall'),village.duration+tree.timeAt(tree.crossings.globe-leadOffset))
  assert.equal(first('bloom'),village.duration+tree.tree.summit)
  assert.ok(cues.some(c=>c.sound==='sleigh'&&c.time===winter.timeAt(winter.liftStart)))
})

test('one owl calls on the tree climb and hoofbeats wait for the reindeer to touch down',()=>{
  const [village,tree,takeoff]=winter.parts
  const wildlife=c=>c.sound==='owl'||c.sound==='hooves'
  const animals=rideCues(winter).filter(wildlife)
  assert.deepEqual(animals.map(c=>c.sound),['owl','hooves'])
  assert.ok(animals[0].time>village.duration+tree.timeAt(tree.tree.entry))
  assert.ok(animals[0].time<village.duration+tree.tree.summit)
  const d=takeoff.distance(animals[1].time-winter.timeAt(winter.liftStart))
  const phase=takeoff.flightPhase(takeoff.point(d).x)
  assert.ok(phase>=-41&&phase<=-40.5)
  for(const route of [midway,festival])assert.ok(!rideCues(route).some(wildlife))
})

test('midway cheers follow the two inversions, pendulum and chairs, with room between passes',()=>{
  const [opening,wheel,swing]=midway.parts
  const riders=c=>c.sound==='scream'||c.sound==='whoop'||c.sound==='glee'
  const cheers=rideCues(midway).filter(riders)
  const crown=p=>p.timeAt((p.inversion.entry+p.inversion.exit)*.5)
  const pendulum=stops('wheel').find(r=>r.name==='pendulum')
  const release=wheel.length*pendulum.start+pendulum.offset+63*.5
  assert.deepEqual(cheers.map(c=>c.sound),['whoop','scream','scream','glee'])
  assert.deepEqual(cheers.map(c=>Math.sign(c.pan)),[-1,1,1,-1])
  assert.equal(cheers[0].time,crown(opening))
  assert.equal(cheers[1].time,opening.duration+crown(wheel))
  assert.equal(cheers[2].time,opening.duration+wheel.timeAt(release))
  const d=swing.distance(cheers[3].time-opening.duration-wheel.duration)
  assert.ok(d>swing.feature.entry&&d<swing.feature.exit&&swing.point(d).x<0)
  for(let i=1;i<cheers.length;i++)assert.ok(cheers[i].time-cheers[i-1].time>15)
  for(const route of [winter,festival])assert.ok(!rideCues(route).some(riders))
})

test('the lift chain only engages on rising rails',()=>{
  for(const route of [midway,festival]){
    const lifts=rideCues(route).filter(c=>c.sound==='ratchet')
    assert.ok(lifts.length)
    for(const lift of lifts){
      let t=lift.time
      for(const part of route.parts){
        if(t>part.duration){t-=part.duration;continue}
        const d=part.distance(t)
        assert.ok(part.point(d+8).y>part.point(d).y)
        break
      }
    }
  }
})

test('the fairground prize bell follows the wheel crown between two spark fountains',()=>{
  const [opening,wheel]=midway.parts
  const {entry,exit}=wheel.feature
  const crown=opening.duration+wheel.timeAt((entry+exit)*.5)
  const events=rideCues(midway)
  const i=events.findIndex(c=>c.time===crown&&c.sound==='prize')
  assert.equal(events[i-1].sound,'sparks')
  assert.equal(events[i+1].sound,'sparks')
})

test('Bonfire selects distinct shell families, sharing the exact visual launch and burst times',()=>{
  const score=fireScore(festival.parts[0])
  const shells=score.filter(e=>e.type==='shell')
  const cues=rideCues(festival)
  const launches=cues.filter(c=>c.sound==='launch'||c.sound==='whizz'||c.sound==='zipper')
  const sounds={
    [shellType.chrysanthemum]:'bloom',[shellType.peony]:'bloom',[shellType.dahlia]:'bloom',
    [shellType.willow]:'willow',[shellType.horsetail]:'willow',
    [shellType.palm]:'thunder',[shellType.pistil]:'thunder',
    [shellType.cracklingRain]:'crackle',[shellType.strobe]:'crackle',[shellType.crossette]:'crackle',
    [shellType.brocade]:'finale',
  }
  const bursts=cues.filter(c=>Object.values(sounds).includes(c.sound))
  assert.ok(launches.length<shells.length/4)
  assert.ok(launches.some(c=>c.sound==='whizz')&&launches.some(c=>c.sound==='launch'))
  assert.equal(launches[0].time,shells[0].time)
  assert.equal(launches.length,bursts.length)
  const styles=new Set()
  launches.forEach((cue,i)=>{
    const shell=shells.find(e=>e.time===cue.time)
    assert.ok(shell)
    styles.add(shell.style)
    assert.equal(bursts[i].sound,sounds[shell.style])
    assert.equal(bursts[i].time,cue.time+ascent)
    assert.equal(bursts[i].pan,cue.pan)
    if(bursts[i].sound!=='finale'){
      assert.ok(shells.some(s=>s.time===cue.time&&s.p.clone().add(s.axis).equals(bursts[i].spot)))
    }
    if(i)assert.ok(cue.time-launches[i-1].time>5)
  })
  assert.deepEqual(styles,new Set(shells.map(e=>e.style)))
  for(const cue of cues.filter(c=>c.sound==='sparks'))
    assert.ok(score.some(e=>e.type!=='shell'&&e.time===cue.time))
})

test('one full-width finale covers the entire brocade volley until the station',()=>{
  const first=fireScore(festival.parts[0]).find(e=>e.type==='shell'&&e.style===shellType.brocade)
  const cues=rideCues(festival)
  assert.deepEqual(cues.filter(c=>c.sound==='finale').map(c=>c.time),[first.time+ascent])
  assert.equal(cues.at(-2).sound,'finale')
  assert.equal(cues.at(-2).pan,0)
  assert.ok(cues.at(-1).time-cues.at(-2).time>=3)
})

test('environmental accents follow encounters in the right order',()=>{
  const between=(route,prior,name,next)=>{
    const events=rideCues(route)
    const i=events.findIndex(c=>c.sound===name)
    assert.ok(i>0&&i<events.length-1)
    assert.equal(events[i-1].sound,prior)
    assert.equal(events[i+1].sound,next)
  }
  between(winter,'swoop','grotto','crystal')
  between(winter,'hooves','flurry','swoop')
  between(midway,'prize','tokens','balloons')
  between(midway,'tokens','balloons','ratchet')
  between(midway,'whoop','mat','prize')
  between(midway,'sparks','rattle','airbrake')
  between(midway,'rattle','airbrake','scream')
  between(winter,'crystal','thaw','swoop')
  between(winter,'sparks','windup','lantern')
  between(winter,'swoop','touchdown','station')
  between(festival,'ratchet','logfall','whizz')
  between(festival,'whirligig','cascade','whizz')
  between(festival,'thunder','gasps','zipper')
})

test('launch sounds move from their own mortar to the burst on the display clock',()=>{
  const [part]=festival.parts
  const launches=rideCues(festival).filter(c=>['launch','whizz','zipper'].includes(c.sound))
  for(const {time,spot} of launches){
    const {p,axis}=spot.rocket
    const point=age=>sourcePosition(spot,part.distance(time+age),time+age)
    assert.ok(point(0).distanceTo(p)<1e-8)
    // The rocket loses speed on its way up.
    assert.ok(point(ascent/2).y>p.y+axis.y*.5)
    assert.ok(point(ascent).distanceTo(p.clone().add(axis))<1e-8)
    assert.ok(point(2).distanceTo(point(ascent))<1e-8)
  }
  // The first strobe crosses the train from right to left.
  const {time,spot}=launches.find(c=>c.spot.rocket.style===shellType.strobe)
  function pan(t){
    const d=part.distance(t)
    return localise(listener(festival,d),sourcePosition(spot,d,t)).pan
  }
  assert.ok(pan(time)>.25&&pan(time+ascent)<-.4)
})

test('moving riders follow the mat and gondola across the park',()=>{
  const [opening,wheel]=midway.parts
  const cues=rideCues(midway)
  const mat=cues.find(c=>c.sound==='mat'),prize=cues.find(c=>c.sound==='prize')
  const top=sourcePosition(mat.spot,opening.distance(mat.time),mat.time)
  const foot=sourcePosition(mat.spot,opening.distance(prize.time),prize.time)
  assert.ok(top.y>8&&foot.y<.4&&foot.x>top.x+5)
  const swing=cues.find(c=>c.sound==='scream'&&c.spot)
  const d=opening.length+wheel.distance(swing.time-opening.duration)
  const right=sourcePosition(swing.spot,d,swing.time)
  const left=sourcePosition(swing.spot,d+63/4,swing.time)
  assert.ok(right.x-left.x>16)
  assert.ok(sourcePosition(swing.spot,d+63/8,swing.time).y<2.1)
})

test('skates trace the pond and landing follows the end of the flight arc',()=>{
  const events=rideCues(winter)
  const skates=events.find(c=>c.sound==='skates')
  const a=sourcePosition(skates.spot,20,0),b=sourcePosition(skates.spot,50,0)
  assert.ok(a.x>b.x+2&&a.z>b.z+2)
  const landing=winter.parts.at(-1)
  const t=events.find(c=>c.sound==='touchdown').time-winter.duration+landing.duration
  const phase=landing.flightPhase(landing.point(landing.distance(t)).x)
  assert.ok(phase>=29&&phase<29.5)
})

test('the flare lands on the fifth flame hoop and the cascade on an actual falling jet',()=>{
  const [part]=festival.parts
  const cues=rideCues(festival)
  const flare=cues.find(c=>c.sound==='flare'),cascade=cues.find(c=>c.sound==='cascade')
  const hoop=portals(part).find(p=>p.j===4&&p.d>=part.cues.roll)
  assert.equal(flare.time,hoop.time)
  assert.ok(part.point(hoop.d).distanceTo(flare.spot)<1e-8)
  assert.ok(fireScore(part).some(e=>e.type==='cascade'&&e.time===cascade.time&&e.p.equals(cascade.spot)))
})

test('new landmark sounds belong to the approaching scene',()=>{
  for(const [route,names] of [
    [winter,['tock','finch','tiny','lantern']],
    [midway,['arcade','chains','tins']],
    [festival,['whirligig','flare','rowboat']]
  ]){
    for(const name of names){
      const matching=rideCues(route).filter(e=>e.sound===name)
      assert.equal(matching.length,1,name)
      const [{time,spot}]=matching
      let t=time
      for(const part of route.parts){
        if(t>part.duration){t-=part.duration;continue}
        const p=part.point(part.distance(t)).add(part.origin)
        assert.ok(p.distanceTo(spot)<25,name)
        break
      }
    }
  }
})
