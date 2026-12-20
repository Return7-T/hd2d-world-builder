// Usage: node check-stage.mjs before/world.json after/world.json after/town.glb
// Both snapshots are expected to contain just the accepted walk layout.
import fs from 'node:fs'
import assert from 'node:assert/strict'
const [src,dst,glb] = process.argv.slice(2)
if(!glb) throw Error('Expected original layout, current layout and a self-contained textured GLB')
const read=path=>JSON.parse(fs.readFileSync(path,'utf8'))
assert.deepEqual(read(dst),read(src),'The accepted layout changed. Check the diff before continuing.')
const b=fs.readFileSync(glb)
assert.equal(b.readUInt32LE(0),0x46546c67)
assert.equal(b.readUInt32LE(4),2)
assert.equal(b.readUInt32LE(8),b.length)
const end=20+b.readUInt32LE(12)
const doc=JSON.parse(b.toString('utf8',20,end))
assert.equal(b.readUInt32LE(end+4),0x004e4942)
let total=0, mapped=0
const used=new Set()
for(const mesh of doc.meshes)for(const p of mesh.primitives){
 total++
 const t=doc.materials[p.material]?.pbrMetallicRoughness?.baseColorTexture
 if(t==null)continue
 const uv=doc.accessors[p.attributes['TEXCOORD_'+(t.texCoord||0)]]
 assert.equal(uv.type,'VEC2')
 assert.equal(uv.count,doc.accessors[p.attributes.POSITION].count)
 const image=doc.images[doc.textures[t.index].source]
 const view=doc.bufferViews[image.bufferView]
 const at=end+8+(view.byteOffset||0)
 assert(view.buffer===0&&view.byteLength>0&&at+view.byteLength<=b.length,'missing embedded image')
 if(image.mimeType==='image/png')assert.equal(b.readUInt32BE(at),0x89504e47)
 used.add(image.bufferView)
 mapped++
}
assert(mapped>0,'No embedded base color textures in use')
console.log({layout:'unchanged', primitives:total, texturedPrimitives:mapped, embeddedBaseColorImages:used.size})
