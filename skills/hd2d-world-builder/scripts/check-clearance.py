"""Check the actual model along positive walk segments. See references/clearance.md."""
from pathlib import Path
import bpy, math, json, collections
from mathutils import Vector as V
import sys
import argparse
args = argparse.ArgumentParser(description='Inspect metre-scale, Y-up walk data against the active Blender scene.')
args.add_argument('world', type=Path)
args.add_argument('routes', type=Path)
args.add_argument('--height',type=float, default=1.86)
args.add_argument('--radius',type=float,default=.247)
args.add_argument('--spacing',type=float,default=.1)
args.add_argument('--step',type=float,default=.217)
cfg=args.parse_args(sys.argv[sys.argv.index('--')+1:])
if not (cfg.height>cfg.step>0 and cfg.spacing>0 and cfg.radius>=0):
    args.error('Require height > step > 0, spacing > 0 and radius >= 0')
paths=json.loads(cfg.routes.read_text(encoding='utf-8'))
world=json.loads(cfg.world.read_text(encoding='utf-8'))
dg=bpy.context.evaluated_depsgraph_get()
def height(x,z,p):
    choices=[]
    for f in world['floors']:
        if f['x']-.0001<=x<=f['X']+.0001 and f['z']-.0001<=z<=f['Z']+.0001:
            t=(x-f['x'])/(f['X']-f['x']) if f['axis']=='x' else (z-f['z'])/(f['Z']-f['z']) if f['axis']=='z' else 0
            value=f['y']+t*(f['end']-f['y'])
            if f['axis'] and abs(value-p)<.36:return value
            choices.append(value)
    return min(choices,key=lambda h:abs(h-p))
checks=collections.defaultdict(list)
count=0
def test(x,z,h):
    global count
    count+=1
    for a,b in [(0,0),(cfg.radius,0),(-cfg.radius,0),(0,cfg.radius),(0,-cfg.radius)]:
        foot=height(x+a,z+b,h)
        ray=bpy.context.scene.ray_cast
        hit,point,normal,idx,obj,m=ray(dg,V((x+a,-z-b,foot+cfg.step)),V((0,0,1)),distance=cfg.height-cfg.step)
        if hit: checks[obj.name].append((x,z,h,point.z))
        if not (a or b) and not ray(dg,V((x,-z,h+cfg.step)),V((0,0,-1)),distance=2*cfg.step)[0]:checks['missing_ground'].append((x,z,h,0))
for path in paths:
    for start,end in zip(path,path[1:]):
        if len(end)>3:continue
        h=start[2]
        n=max(1,math.ceil(math.dist(start,end)/cfg.spacing))
        for j in range(n+1):
            x,z=[start[i]+(end[i]-start[i])*j/n for i in range(2)]
            h=height(x,z,h)
            test(x,z,h)
for name,x,z,y in world.get('spots',[]):test(x,z,y)
for name,samples in checks.items():
    print('ISSUE',name,len(samples),[tuple(round(v,2) for v in row) for row in samples[::max(1,len(samples)//5)]])
print('CHECKPOINTS',count,'issues',len(checks))
if count==0:raise RuntimeError('No walk samples supplied')
if checks:raise RuntimeError('Check intrusions above')
