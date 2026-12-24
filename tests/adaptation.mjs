// Geometry & camera regressions. Run on either the source folder or a freshly unpacked Skill.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {spawnSync} from 'node:child_process'
import {fileURLToPath,pathToFileURL} from 'node:url'
const dir=process.argv[2]?path.resolve(process.argv[2]):fileURLToPath(new URL('../skills/hd2d-world-builder/',import.meta.url))
const script=name=>import(pathToFileURL(path.join(dir,'scripts',name+'.mjs')))
const {prepare,stand,inOutline,viewAt}=await script('world')
const {geometry,glb}=await script('geometry')
const {planSVG}=await script('plan')
const {inspectViews}=await script('check-views')
const {staticGeometry}=await script('static-geometry')
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'maps-preview-'))
const ring=[[0,0],[5,0],[5,1],[1,1],[1,4],[0,4]]
const outline={kind:'water',outline:ring,y:0,top:.08}
const map={version:1,name:'<Rock & Road>',floors:[{name:'bank',x:-8,z:-9,X:8,Z:9,y:0}],solids:[outline],spots:[['gate',-3,3,0]]}
const base=prepare(map)
const withSolid=properties=>prepare({...map,solids:[{...outline,...properties}]})
const withCamera=camera=>prepare({...map,camera})
try {
  for(const p of [ring,[...ring].reverse()]){
    const w=withSolid({outline:p})
    assert.ok(inOutline(p,5,.7)&&!inOutline(p,4,3))
    assert.ok(stand(w,3,3,0)&&!stand(w,.5,2,0)&&!stand(w,1.1,2,0))
    assert.equal(w.solids[0].X,5)
    const mesh=geometry(w).find(t=>t.name.startsWith('Water_'))
    const waterBytes=glb([mesh])
    const wdoc=JSON.parse(waterBytes.toString('utf8',20,20+waterBytes.readUInt32LE(12)))
    const attrs=wdoc.meshes[0].primitives[0].attributes
    assert.equal(wdoc.accessors[attrs.TEXCOORD_0].count,wdoc.accessors[attrs.POSITION].count)
    assert.equal(wdoc.accessors[attrs.TEXCOORD_0].type,'VEC2')
    let area=0
    for(let i=0;i<mesh.positions.length;i+=9){
      const [x,y,z,X,Y,Z,u,v,q]=mesh.positions.slice(i,i+9)
      if(y===.08&&Y===.08&&v===.08){
        area+=Math.abs((X-x)*(q-z)-(Z-z)*(u-x))*.5
        assert.ok(mesh.normals[i+1]>.99)
      }
    }
    assert.equal(area,8)
  }
  for(const bad of [[[0,0],[1,1],[0,1],[1,0]],[[0,0],[1,0],[1,0],[1,1]],[[0,0],[1,1],[0,0]],[[0,0],[1,0],[2,0]]]){
    assert.throws(()=>withSolid({outline:bad}),/vertex|intersect/)
  }
  for(const bad of [{tint:'red'},{kind:'house'},{x:6},{roof:'flat'},{facing:'E'},{spread:0}])assert.throws(()=>withSolid(bad))
  const h=prepare({...map,solids:[{kind:'tree',x:0,X:.6,z:1,Z:1.6,y:0,top:5,crown:'round',spread:4}]})
  assert.ok(stand(h,1.5,1.25,0)&&!stand(h,.3,1.25,0))
  assert.throws(()=>prepare({...map,solids:[{...h.solids[0],top:1.2}]}),/clearance/)
  const plan=planSVG(base,[])
  assert.ok(plan.includes('&lt;Rock &amp; Road&gt;')&&!plan.includes(map.name))
  assert.equal(viewAt(base,{x:0,y:0,z:0}).fov,24.5)
  const lens=withCamera({fov:30,cues:[{spot:'gate',radius:4,fov:40,farFocus:7}]})
  assert.equal(viewAt(lens,{x:-3,z:3,y:0}).fov,40)
  assert.equal(viewAt(lens,{x:-3,z:3,y:2}).fov,35)
  assert.equal(viewAt(lens,{x:-3,z:3,y:4}).fov,30)
  for(const bad of [{fov:0},{farFocus:-1},{pitch:90},{cues:[{spot:'bad',radius:4}]},{targets:[{spot:'gate',at:[0,1]}]}])assert.throws(()=>withCamera(bad))
  const hidden=withCamera({targets:[{label:'sky',at:[0,0,99],spot:'gate'}]})
  assert.equal(inspectViews(hidden).issues[0].inFrame,false)
  const blocked=prepare({...map,solids:[{x:-3.5,X:-2.5,z:4,Z:5,y:0,top:6}]})
  assert.equal(inspectViews(blocked).issues[0].visibleSamples,0)
  const model=path.join(tmp,'test.glb')
  fs.writeFileSync(model,glb(geometry(blocked)))
  assert.equal(inspectViews(blocked,16/9,model).issues[0].visibleSamples,0)
  const bytes=fs.readFileSync(model), end=20+bytes.readUInt32LE(12)
  const doc=JSON.parse(bytes.toString('utf8',20,end))
  doc.nodes[1].translation=[1,0,0]
  const root=doc.nodes.push({children:[1],scale:[2,1,1],rotation:[0,0,1,0],translation:[8,0,0]})-1
  doc.scenes[0].nodes=[root]
  const text=Buffer.from(JSON.stringify(doc)),pad=Buffer.alloc((4-text.length%4)%4,32)
  const buf=Buffer.concat([bytes.subarray(0,20),text,pad,bytes.subarray(end)])
  buf.writeUInt32LE(buf.length,8);buf.writeUInt32LE(text.length+pad.length,12)
  fs.writeFileSync(model,buf)
  assert.equal(staticGeometry(model)[0].positions[0],13)
  assert.equal(inspectViews(blocked,16/9,model).issues.length,0)
  const file=path.join(tmp,'world.json')
  fs.writeFileSync(file,JSON.stringify(blocked))
  const run=(...args)=>spawnSync(process.execPath,['scripts/check-views.mjs',file,...args],{cwd:dir,encoding:'utf8'})
  assert.equal(run().status,2)
  assert.equal(run('--aspect','zero').status,1)
  assert.equal(run('--route','all').status,1)
  assert.ok(JSON.parse(run('--details').stdout).rows[0].body.length===3)
  console.log('PASS outlines, winding, crown clearance, scale plan, camera, GLB transforms, exit codes')
}finally{fs.rmSync(tmp,{recursive:true,force:true})}
