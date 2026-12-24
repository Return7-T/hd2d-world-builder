# Checking the view on a walk

[Home](../../README.en.md) · [Workflow](guide.md) · [中文](../../skills/hd2d-world-builder/references/view-checks.md) · [日本語](../ja/view-checks.md)

[Site](scene-adaptation.md) · [Camera](view-checks.md) · [Surfaces](surfaces.md)

## Set up the blockout

- In [world.json](../../skills/hd2d-world-builder/schemas/world.schema.json), a box or water solid can take an outline of 3–512 [x,z] points instead of x,z,X,Z. Use one simple ring in either direction. Omit the repeated endpoint, collinear vertices and holes. Its vertical range runs from y to top. The same vertices drive walking and rendering. A bridge above the water stays open. For a ford use a walkable floor and a separate visual surface.
- Houses and towers accept roof values flat, gable, pyramid or dome and a facing of N, E, S or W. Doors are cues. Trees can use a fan, round or conifer crown. Spread is the full width of the crown in metres. Leave room for the player beneath it. The trunk rectangle controls collision. Tint uses six hex digits without a hash on floors and solids.
- Open plan.svg to see the first positive route and numbered stops with heights. Keep separate floor views for stacked passages. Before upgrading to detailed meshes, reserve space for ladders, awnings, windowsills and opened shutters.

## Test the route between screenshots

```sh
node scripts/check-views.mjs examples/basin/world.json --route all
node scripts/check-views.mjs project/world.json --model project/scene.glb --route 1 --details
python3 scripts/inspect-atlas.py plants.png 4 3 > regions.json
```

Match the project's real camera. The check assumes a north-facing perspective camera. For the same default walk framing in the browser and Godot, supply `"camera":{}`. Without it the check uses the Godot default and old previews retain their own defaults. The oasis example shows pitch and vertical fov in degrees, distance, lift above the player's feet, northward ahead offset and extra Godot farFocus in metres. Optional cues blend around a uniquely named spot within a 3D radius. A target has a spot, label, [x,z,y] point in at and optional margin (default 0.05). Select a point just outside the facade at the moment the player should discover it.

A body sample passes when at least two of three points are in frame and clear. The check casts rays before fading walls. It visits every spot and optionally samples each selected positive route at most half a metre apart. Add --aspect 1.333333 for another width-to-height ratio. Exit 2 flags frames to inspect, 1 indicates invalid input. Use --details for all rows. The basic check reads blockout triangles. The optional model must be a static, uncompressed triangle GLB. Alpha, animated characters, the rest of the party, fog and external sprites still need a playthrough. Inspect both directions. Try a low display in front of a recessed shop before changing the camera.
