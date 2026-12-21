# HD-2D World Builder

[简体中文](README.md) · **English** · [日本語](README.ja.md)

You can see the bell tower from the town gate. How do you get there if the road runs under a bridge? Use this Skill with your AI coding assistant to compare routes, pick a layout, and walk through a 3D blockout before you spend time modeling the buildings.

[Download Skill](https://github.com/Return7-T/hd2d-world-builder/releases/latest/download/hd2d-world-builder.zip) · [Workflow](docs/en/guide.md) · [Issues](https://github.com/Return7-T/hd2d-world-builder/issues)

![Whitehearth in Godot, with the bell tower at the upper left, a covered bridge in the middle and the path to the hot spring on the right](docs/images/whitehearth.jpg)

*Whitehearth in Godot. Enter across the bridge at the lower left and take the western stairs up to the bell tower.*

## Try it in your project

1. Unzip the download or copy the `hd2d-world-builder` folder from this repository’s `skills` directory.
2. Place that folder in the project skills directory your assistant uses. Open it and check that `SKILL.md`, `references`, `scripts`, and `templates` are directly inside. If your assistant doesn’t discover skills automatically, ask it to read `skills/hd2d-world-builder/SKILL.md` in your project.
3. The installed workflow is in Chinese. You can give instructions in English and ask for the results in English.

> Use hd2d-world-builder to design a snowy mountain town. Reply in English. I want players to see the bell tower as they enter but take a winding route to reach it. Let them cross a bridge and walk underneath that same bridge. Show me three layouts with different routes. Wait for my choice, then build a blockout I can explore in a browser.

Have concept art already? Attach it and tell the assistant which landmarks to keep and where you want to walk. You can also pick up from an existing blockout or model.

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

## Field guides

| Question | Guide |
| --- | --- |
| How do I turn an angled view into routes above and below a bridge? | [Layout and routes](docs/en/layout.md) |
| Will the new buildings block the road? How do I soften the edges of a wall? | [Models and clearance](docs/en/clearance.md) |
| How do I vary roofs, windows and doors along a street? | [Materials](docs/en/materials.md) |
| How do I handle depth of field, pixel trees, outlines and footsteps? | [Camera, seasons and party](docs/en/exploration.md) |

Your coding assistant builds the scene and runs the checks you request. Two Node.js scripts compare the layout data and inspect untextured and textured GLBs. A Blender script checks ground support and headroom along supplied routes. The guides cover commands and data formats. An optional Godot shader draws an outline around hidden characters.

> **Using your own map?** The [untextured model check](skills/hd2d-world-builder/scripts/check-modeling.mjs) expects Whitehearth’s house and stall counts and specific names for two bridges and a church. Adjust the thresholds and node name checks at the end of the script to match your scene.

## Scope

The workflow focuses on outdoor maps. Blockouts have been tested in a browser and in Godot. The full scene has been tested in desktop Godot. End-to-end testing in Unity and Unreal Engine is still pending. Use your preferred image tool or import existing art. Modeling and playtesting require the relevant software on your machine.

The download contains the workflow, reference notes, scripts and template. The screenshots show a project built with the Skill. The game, map models and character art are separate.

When opening an issue, include your engine version, the intended route, screenshots and steps to reproduce the problem. Remove any keys and private settings first.

[MIT License](LICENSE)
