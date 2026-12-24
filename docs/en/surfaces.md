# Ground, water and sprites

[Home](../../README.en.md) · [Workflow](guide.md) · [中文](../../skills/hd2d-world-builder/references/surfaces.md) · [日本語](../ja/surfaces.md)

[Site](scene-adaptation.md) · [Camera](view-checks.md) · [Surfaces](surfaces.md)

The generated GLB estimates shore proximity for each water surface. In the Godot preview press V to toggle the water material. The HTML viewer keeps a flat tint. Refine depth by hand in narrow channels.

Align ground textures across patch boundaries. Mix scales and vary wear according to usage. Keep vegetation near moisture and let drier areas breathe. The optional Python tool needs Pillow. It looks for transparent gutters, reports [x,y,width,height] bounds and suggests absolute foot positions from the upper left. Check hanging objects and shadows manually. Exit 2 can mean that slices touch or are empty. The script never edits the image.

Copy [surface_kit.gd](../../skills/hd2d-world-builder/templates/godot/surface_kit.gd), [pixel_ground.gdshader](../../skills/hd2d-world-builder/templates/godot/pixel_ground.gdshader) and [pixel_water.gdshader](../../skills/hd2d-world-builder/templates/godot/pixel_water.gdshader) together. See the [binding example](../../skills/hd2d-world-builder/references/surfaces.md). Ground needs a tileable texture and up to 32 segments per patch. Include only paths on this floor. Give water a U coordinate from 0 in deep water to 1 along the bank. The optional mirror pass uses one additional view per water level. Put reflected scenery on a separate layer, excluding the floor and water. Call sync after moving the camera. Disable the pass on slower devices or when the water is out of view.

Tested with a desktop Godot scene. The two example folders ship as blockout data. Final models, textures and character sheets are project work.
