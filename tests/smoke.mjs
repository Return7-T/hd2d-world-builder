// Run with node tests/smoke.mjs [path-to-unpacked-skill]. No dependencies.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'

const skill = process.argv[2] ? path.resolve(process.argv[2]) :
  fileURLToPath(new URL('../skills/hd2d-world-builder/',import.meta.url))
const tmp = fs.mkdtempSync(path.join(os.tmpdir(),'hd2d-test-'))
const run = (tool,args,expectedError) => {
  const r=spawnSync(process.execPath,[tool,...args],{cwd:skill, encoding:'utf8'})
  assert.ifError(r.error)
  assert.equal(r.status,expectedError ? 1 : 0,r.stderr||r.stdout)
  if(expectedError) assert.match(r.stderr,expectedError)
}
const save=(name,data)=>fs.writeFileSync(name,JSON.stringify(data))
const read=name=>JSON.parse(fs.readFileSync(name,'utf8'))
const rules='examples/terraces/rules.json'
try {
  for(const example of ['terraces','grove']){
    const src='examples/'+example+'/world.json'
    const out=path.join(tmp,example)
    const result=path.join(out,'world.json'), routes=path.join(out,'routes.json')
    const model=[src,result,path.join(out,'blockout.glb')]
    run('scripts/check-world.mjs',[src])
    run('scripts/blockout.mjs',[src,out])
    run('scripts/blockout.mjs',[src,out],/new or empty/)
    for(const f of ['project.godot','preview.gd','preview.tscn','hd2d_light.gd','walk-data.json']){
      assert.ok(fs.statSync(path.join(out,f)).size>0,f)
    }
    const html=fs.readFileSync(path.join(out,'index.html'),'utf8')
    assert.doesNotMatch(html,/<script[^>]*\bsrc\s*=|\/\*(?:THREE|MAP|APP)\*\//i)
    assert.ok(html.includes('Permission is hereby granted'))
    run('scripts/check-modeling.mjs',model)
    run('scripts/check-modeling.mjs',[...model,rules],example==='grove'?/Expected .*Floor_/:null)
    run('scripts/check-stage.mjs',model,/texture|base color/i)
    const accepted=read(result), paths=read(routes)
    save(result,{...accepted,name:accepted.name+' changed'})
    run('scripts/check-modeling.mjs',model,/accepted layout changed/)
    save(result,accepted)
    save(routes,paths.slice(0,1))
    run('scripts/check-modeling.mjs',model,/accepted routes changed/)
    if(example==='grove'){
      save(routes,[[[-1,-1,0],[-1,-5,0]]])
      run('scripts/check-world.mjs',[result],/blocked before destination/)
      save(routes,[[[-1,-1,0],[5,2,0,false]]])
      run('scripts/check-world.mjs',[result],/expected a block/)
      save(routes,[[[-1,-1,0],[5,2,3]]])
      run('scripts/check-world.mjs',[result],/expected height/)
      save(routes,paths)
      accepted.lights.push({x:-1,z:-1,y:2.1})
      save(result,accepted)
      run('scripts/check-world.mjs',[result],/cannot stand/)
    }
    console.log('PASS',example)
  }
} finally {
  fs.rmSync(tmp,{recursive:true,force:true})
}
