import {execFileSync} from 'node:child_process'
import './export.mjs'
const run=(program,args)=>execFileSync(program,args,{stdio:'inherit'})
const binary='output/bake/transport'
run(process.env.CXX||'c++',['-std=c++17','-O3','-ffp-contract=off','bake/transport.cpp','-o',binary])
for(const scene of ['lapland','fairground'])run(binary,[scene,'5'])
await import('./pack.mjs')
