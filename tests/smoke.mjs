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
  return r.stdout
}
const save=(name,data)=>fs.writeFileSync(name,JSON.stringify(data))
const read=name=>JSON.parse(fs.readFileSync(name,'utf8'))
const rules='examples/terraces/rules.json'
try {
  for(const example of ['terraces','grove','basin','estuary']){
    const src='examples/'+example+'/world.json'
    const out=path.join(tmp,example)
    const result=path.join(out,'world.json'), routes=path.join(out,'routes.json')
    const model=[src,result,path.join(out,'blockout.glb')]
    run('scripts/check-world.mjs',[src])
    run('scripts/blockout.mjs',[src,out])
    run('scripts/blockout.mjs',[src,out],/new or empty/)
    for(const f of ['project.godot','preview.gd','preview.tscn','hd2d_light.gd','walk-data.json','plan.svg']){
      assert.ok(fs.statSync(path.join(out,f)).size>0,f)
    }
    if(['basin','estuary'].includes(example)){
      const plan=fs.readFileSync(path.join(out,'plan.svg'),'utf8')
      assert.match(plan,/<svg [^>]*viewBox=/)
      assert.ok(plan.includes('ROUTE 1'))
      for(const extra of [[],['--model',model[2]]]){
        const v=JSON.parse(run('scripts/check-views.mjs',[src,'--route','all',...extra]))
        assert.equal(v.issueCount,0)
        assert.ok(v.targets>0&&v.routeSamples>50)
      }
    }
    const html=fs.readFileSync(path.join(out,'index.html'),'utf8')
    assert.doesNotMatch(html,/<script[^>]*\bsrc\s*=|\/\*(?:THREE|MAP|APP)\*\//i)
    assert.ok(html.includes('Permission is hereby granted'))
    run('scripts/check-modeling.mjs',model)
    const original=fs.readFileSync(model[2])
    const size=original.readUInt32LE(12)
    const scene=JSON.parse(original.toString('utf8',20,20+size))
    // Reuse one object under a new name and transform. Keep a separate node outside the active scene.
    scene.nodes.push({...scene.nodes[0],name:'Copied part',translation:[0,2,0]})
    scene.scenes[0].nodes.push(scene.nodes.length-1)
    scene.nodes.push({...scene.nodes[0],name:'Not in scene'})
    const p=scene.meshes[0].primitives[0]
    scene.materials[p.material].pbrMetallicRoughness.baseColorTexture={index:0}
    const sample=path.join(out,'review.glb')
    const saveScene=()=>{
      const json=Buffer.from(JSON.stringify(scene))
      const data=Buffer.concat([original.subarray(0,20),json,Buffer.alloc((4-json.length%4)%4,32),original.subarray(20+size)])
      data.writeUInt32LE(data.length,8)
      data.writeUInt32LE(data.length-20-(original.length-20-size),12)
      fs.writeFileSync(sample,data)
    }
    saveScene()
    const report=JSON.parse(run('scripts/audit-art.mjs',[sample,model[2]]))
    assert.equal(report.nodes,scene.nodes.length-1)
    assert.equal(report.matchingBaseline.flatMap(group=>group.current).length,report.nodes)
    assert.ok(report.repeatedGeometry.some(group=>group.some(n=>n.endsWith('Copied part'))))
    assert.ok(report.uvReview.some(x=>x.notes.some(n=>n.issue==='missing TEXCOORD_0')))
    const position=scene.accessors[p.attributes.POSITION]
    const uvId=scene.accessors.push({...position,type:'VEC2'})-1
    p.attributes.TEXCOORD_0=uvId
    saveScene()
    const changed=fs.readFileSync(sample)
    const view=scene.bufferViews[position.bufferView]
    const start=28+changed.readUInt32LE(12)+(view.byteOffset??0)
    changed.fill(0,start,start+view.byteLength)
    fs.writeFileSync(sample,changed)
    const second=JSON.parse(run('scripts/audit-art.mjs',[sample,model[2]]))
    assert.ok(second.uvReview.some(x=>x.notes.some(n=>n.zeroAreaUVTriangles>0)))
    assert.ok(!second.matchingBaseline.flatMap(group=>group.current).some(n=>n.endsWith('Copied part')))
    run('scripts/audit-art.mjs',[result],/Expected GLB/)
    if(['grove','terraces'].includes(example))run('scripts/check-modeling.mjs',[...model,rules],example==='grove'?/Expected .*Floor_/:null)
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
