// Usage: node check-modeling.mjs accepted/world.json current/world.json current/model.glb
// Confirms the walk data is unchanged and the model is self-contained, untextured GLB.
import fs from 'node:fs'
import assert from 'node:assert/strict'
const [beforePath,afterPath,glbPath]=process.argv.slice(2)
if(!glbPath)throw Error('Expected accepted layout, current layout and model GLB')
const readJson=path=>JSON.parse(fs.readFileSync(path,'utf8'))
assert.deepEqual(readJson(afterPath),readJson(beforePath),'The accepted walk layout changed')
const bytes=fs.readFileSync(glbPath)
assert.equal(bytes.readUInt32LE(0),0x46546c67,'Not a GLB file')
assert.equal(bytes.readUInt32LE(4),2,'Unsupported GLB version')
assert.equal(bytes.readUInt32LE(8),bytes.length,'Invalid GLB length')
const jsonEnd=20+bytes.readUInt32LE(12)
const doc=JSON.parse(bytes.toString('utf8',20,jsonEnd))
assert.equal(bytes.readUInt32LE(jsonEnd+4),0x004e4942,'Missing binary chunk')
assert.equal((doc.images||[]).length,0,'The modeling stage unexpectedly includes images')
assert.equal((doc.textures||[]).length,0,'The modeling stage unexpectedly includes textures')
assert((doc.materials||[]).length>0,'No clay materials were exported')
let primitiveCount=0,vertexCount=0
for(const mesh of doc.meshes||[])for(const primitive of mesh.primitives||[]){
 primitiveCount++
 const position=doc.accessors[primitive.attributes.POSITION]
 assert(position&&position.type==='VEC3','Missing mesh position accessor')
 vertexCount+=position.count
}
assert(primitiveCount>30,`Too few mesh primitives for a detailed scene (${primitiveCount})`)
assert(vertexCount>5000,`Too few model vertices (${vertexCount})`)
const names=(doc.nodes||[]).map(node=>node.name||'')
assert(names.filter(name=>name.startsWith('MarketHouse')).length>=4,'Expected four refined market houses')
assert(names.filter(name=>name.startsWith('MarketStall')).length>=5,'Expected five individually built market stalls')
assert(names.some(name=>name.startsWith('WoodBridge')),'Missing refined covered bridge')
assert(names.some(name=>name.startsWith('StoneBridge')),'Missing refined stone bridge')
assert(names.some(name=>name.startsWith('Church')),'Missing refined church landmark')
console.log({layout:'unchanged',textured:false,primitives:primitiveCount,vertices:vertexCount,materials:doc.materials.length})
