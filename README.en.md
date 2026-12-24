# HD-2D World Builder

[简体中文](README.md) · **English** · [日本語](README.ja.md)

You can see the bell tower from the town gate. How do you get there if the road runs under a bridge? Use this Skill with your AI coding assistant to compare routes, pick a layout, and walk through a 3D blockout before you spend time modeling the buildings.

[Download Skill](https://github.com/Return7-T/hd2d-world-builder/releases/latest/download/hd2d-world-builder.zip) · [Workflow](docs/en/guide.md) · [Issues](https://github.com/Return7-T/hd2d-world-builder/issues)

**[v0.4.0](https://github.com/Return7-T/hd2d-world-builder/releases/tag/v0.4.0)** adds an oasis market and a tidal forest. Plan a route with the [six prompts](docs/en/prompts.md), then use the [scene guide](docs/en/scene-adaptation.md) to shape the map around terrain and daily life. Each blockout now includes a scale plan in metres. You can also check where the player or a landmark disappears from view along the route.

![Whitehearth in Godot, with the bell tower at the upper left, a covered bridge in the middle and the path to the hot spring on the right](docs/images/whitehearth.jpg)

*Whitehearth in Godot. Enter across the bridge at the lower left and take the western stairs up to the bell tower.*

## Try it in your project

1. Unzip the download or copy the `hd2d-world-builder` folder from this repository’s `skills` directory.
2. Place that folder in the project skills directory your assistant uses. Open it and check that `SKILL.md`, `references`, `scripts`, and `templates` are directly inside. If your assistant doesn’t discover skills automatically, ask it to read `skills/hd2d-world-builder/SKILL.md` in your project.
3. The installed workflow is in Chinese. You can give instructions in English and ask for the results in English.

Upgrading? Back up local edits, then replace the entire Skill folder. Existing maps stay as they are. To try the new lighting, generate a fresh preview in a new folder from your saved map data.

> Use hd2d-world-builder to design a snowy mountain town. Reply in English. I want players to see the bell tower as they enter but take a winding route to reach it. Let them cross a bridge and walk underneath that same bridge. Show me three layouts with different routes. Wait for my choice, then build a blockout I can explore in a browser.

Have concept art already? Attach it and tell the assistant which landmarks to keep and where you want to walk. You can also pick up from an existing blockout or model.

## Walk through four sample maps

Run these commands inside `hd2d-world-builder` with Node.js 18+. Three.js is bundled for offline use. Choose a new or empty directory for each build.

```sh
node scripts/check-world.mjs examples/terraces/world.json
node scripts/blockout.mjs examples/terraces/world.json ../demo-port
node scripts/blockout.mjs examples/grove/world.json ../demo-forest
node scripts/blockout.mjs examples/basin/world.json ../demo-basin
node scripts/blockout.mjs examples/estuary/world.json ../demo-estuary
node scripts/check-views.mjs examples/basin/world.json --route all
```

Open the generated `index.html`. Walk with WASD and press Space for an overview. Cross the upper bridge and walk underneath it in the harbor, or try the single house on level ground in the grove. For your own map, ask the assistant to turn your chosen plan into [world.json](skills/hd2d-world-builder/examples/terraces/world.json) and [routes.json](skills/hd2d-world-builder/examples/terraces/routes.json). Each build also includes a GLB and a Godot project.

## How terrain changes a route

The oasis splits the road around a deep pool. The east stairs and west ramp make a loop. In the tidal forest a boardwalk crosses a channel and branches to a lookout. Both examples generate a scale drawing in `plan.svg`, a walkable blockout and a Godot preview.

| Oasis market · generated blockout | Same camera · custom modeling and pixel art |
| --- | --- |
| ![Oasis market · generated blockout](docs/images/adaptation/basin-blockout.jpg) | ![Same camera · custom modeling and pixel art](docs/images/adaptation/basin.jpg) |

The left image shows what the generator builds. The right image also required custom Blender meshes, textures and Godot materials. The Skill includes the workflow, layout data and templates. Finished town assets are separate.

[Visibility checks](docs/en/view-checks.md) · [Surfaces and sprite sheets](docs/en/surfaces.md) · [Tidal forest blockout](docs/images/adaptation/estuary.jpg)

## Building Whitehearth

**Trace the route first.** The chosen plan, option C, is on the left. On the right is the playable 3D blockout. Start at the orange figure in the lower left and follow the streets to the covered wooden bridge (木廊桥) in the middle of town. The plan also marks the hilltop church (钟楼教堂) and the hot spring (温泉).

<img src="docs/images/plan.jpg" width="45%" alt="Plan C with the hilltop church, covered bridge and mountain pass marked in Chinese"> <img src="docs/images/blockout.jpg" width="53%" alt="Browser blockout with an orange player character outside the south gate">

**Switch to the gameplay camera.** On the left, the party is on the street beneath the bridge. On the right, they’ve reached the hot spring. Look for the uneven snow and icicles along the stone wall.

<img src="docs/images/under-bridge.jpg" width="49%" alt="Four party members beneath the arch, with soft focus on the foreground roofs and distant snow"> <img src="docs/images/hot-spring.jpg" width="49%" alt="The party by the hot spring, with snow piled along the wall and icicles below the railing">

## What to check as you go

- **Layout.** What’s visible from the entrance? Which landmarks do you pass? Can you take another way back? Choose the size of the town and the complexity of the routes separately.
- **Blockout.** Turn the angled concept into a plan for each level. Mark stairs and underpasses, add a character at game scale, then walk over and under the same bridge. Watch for sudden jumps between levels.
- **Modeling and materials.** Save the approved walk data. Compare the clay model, textured scene and party from the same camera. Try pixel sprites for small props and 3D geometry for bridges and buildings you can walk around.
- **In game.** Switch to the gameplay camera. Walk along walls, go through doors, lead the party upstairs, then retrace your steps.

## From blockout to pixel art

> Keep the approved layout. Build an editable street with shared beams and tiles. Turn off textures and check whether the entrances, rooflines and side walls still distinguish adjacent buildings. Scale wall textures in metres and paint each shop window as a complete panel. Compare clay, base color and lighting from the same gameplay camera. List any remaining placeholders.

[Site design and concepts](docs/en/concepts.md) · [Detailed modeling](docs/en/modeling.md) · [Pixel art and atlases](docs/en/pixel-art.md) · [Visual review and GLB inspection](docs/en/review.md)

### Eight lighting setups from one camera

Import the generated `project.godot` in Godot 4.8 Forward+ and run it. Keys 1–8 change the lighting. F toggles depth of field independently. Overview mode disables blur. These captures use the same harbor blockout and camera position.

| 1 · Neutral daylight (default) | 2 · Snow at dusk |
| --- | --- |
| ![1 · Neutral daylight (default)](docs/images/light/neutral.jpg) | ![2 · Snow at dusk](docs/images/light/snow.jpg) |
| **3 · Woodland** | **4 · Sunny coast** |
| ![3 · Woodland](docs/images/light/forest.jpg) | ![4 · Sunny coast](docs/images/light/coast.jpg) |
| **5 · Overcast** | **6 · Lantern night** |
| ![5 · Overcast](docs/images/light/overcast.jpg) | ![6 · Lantern night](docs/images/light/lantern.jpg) |
| **7 · Cavern** | **8 · Dry daylight** |
| ![7 · Cavern](docs/images/light/cavern.jpg) | ![8 · Dry daylight](docs/images/light/dry.jpg) |

[Neutral · depth of field off](docs/images/light/sharp.jpg)

## Field guides

| Question | Guide |
| --- | --- |
| What should I ask at each stage? | [Six prompts](docs/en/prompts.md) |
| How do I build a playable preview from map data? | [Blockout and map format](docs/en/blockout.md) |
| How do I change lighting and keep the whole party in focus? | [Lighting and depth of field](docs/en/lighting.md) |
| How do I turn an angled view into routes above and below a bridge? | [Layout and routes](docs/en/layout.md) |
| Will the new buildings block the road? How do I soften the edges of a wall? | [Models and clearance](docs/en/clearance.md) |
| How do I vary roofs, windows and doors along a street? | [Materials](docs/en/materials.md) |
| How do I handle depth of field, pixel trees, outlines and footsteps? | [Camera, seasons and party](docs/en/exploration.md) |

Your coding assistant builds the scene and runs the checks you request. Two Node.js scripts compare the layout data and inspect untextured and textured GLBs. A Blender script checks ground support and headroom along supplied routes. The guides cover commands and data formats. An optional Godot shader draws an outline around hidden characters.

Run `node scripts/audit-art.mjs current.glb accepted/blockout.glb` to spot identical geometry and possible UV issues in two static models. Shared beams can be intentional. Check the game view before deciding what to change.

Model checks work across maps. Add an optional [rules.json](skills/hd2d-world-builder/examples/terraces/rules.json) for project-specific counts or landmark name prefixes.

## Scope

The workflow focuses on outdoor maps. Blockouts have been tested in a browser and in Godot. The full scene has been tested in desktop Godot. End-to-end testing in Unity and Unreal Engine is still pending. Use your preferred image tool or import existing art. Modeling and playtesting require the relevant software on your machine.

The package includes the workflow, prompts, four sample layouts, a generator, checks and templates. The bundled offline viewer includes the [Three.js license](skills/hd2d-world-builder/templates/web/vendor/THREE-LICENSE.txt). The Whitehearth game, finished models and character art are separate.

When opening an issue, include your engine version, the intended route, screenshots and steps to reproduce the problem. Remove any keys and private settings first.

[MIT License](LICENSE)
