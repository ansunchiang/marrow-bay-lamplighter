# marrow-bay-lamplighter

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/ansunchiang/marrow-bay-lamplighter/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/ansunchiang/marrow-bay-lamplighter/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/reward?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**The Last Lamp of Marrow Bay** is an original painterly point-and-click adventure set on a fogbound fishing harbour at dusk. As Wren, the old lighthouse keeper's apprentice, you repair, fuel, focus, and relight the great Fresnel beacon to guide the approaching doctor's packet boat safely past the Blind Shoals.

## Design

### Concept & World
Old Keeper Orin fell ill before dusk, and last night's squall cracked the lighthouse prism and drowned its wick. Out beyond the shoals, the fog-packet *Starling* carries Dr. Halvorsen with medicine for the bay. There is no stressful countdown timer — dusk advances through the story as Wren explores five hand-painted coastal scenes, earns the trust of people and creatures along the breakwater, and restores the lamp piece by piece.

### Five Painted Scenes
1. **Marrow Quay** (`quay`) — Cool slate-blue harbour mist against warm tavern lantern light; wet granite jetty, herring barrels, Orin's chalked Tide-Board, and Bram the ferryman by the mooring bollard.
2. **Harbour-Master's Net Loft** (`netloft`) — Warm amber timber beams, hanging sage-green nets, glowing copper workbench lamp, seized cellar winch, Bram's lunch tin, and Orin's locked tool chest.
3. **Foggy Cliff Path** (`cliff`) — Heather twilight overlooking the bay, wind-bent hawthorn, mossy cairn where Mackerel the three-legged harbour cat guards a loose slate niche.
4. **Lighthouse Base** (`base`) — Deep Prussian twilight beneath the salt-washed stone drum, foaming basalt surf, Orin's porch storm-box, and the heavy Watch-Door sealed by a three-pin Tide Lock.
5. **The Lamp Room** (`lamproom`) — Panoramic glass lantern dome overlooking Marrow Bay, the shattered Fresnel housing, dry brass burner, and the tiny lantern of the *Starling* waiting past the shoals.

### Six Story-Driven Puzzles
Every puzzle follows directly from in-world clues — never guesswork or combining every item with every object:
1. **Oil the Seized Winch**: Take the **Spouted Oil Can** from the Quay herring barrel and oil the salt-rusted **Seized Winch** in the Net Loft (hinted by inspecting the winch).
2. **Win Over Mackerel**: Take the **Smoked Sprat** from Bram's Net Loft lunch tin (labelled for Mackerel) and offer it to **Mackerel** on the Cliff Path, who steps aside to reveal **Orin's Brass Crank**.
3. **Hoist the Sea-Cellar Crate**: Fit **Orin's Brass Crank** onto the oiled **Seized Winch** in the Net Loft to pull up the storm-stashed crate containing **Bram's Brass Fog-Bell** and the **Sealed Lamp-Oil Flask**.
4. **Return Bram's Grandfather's Bell & Open Orin's Chest**: Return the **Brass Fog-Bell** to **Bram**; moved by Wren's care, Bram entrusts Wren with **Orin's Brass Chest Key** and climbs up to the Lighthouse Base to ring the bell toward the shoals. Unlock **Orin's Tool Chest** in the Net Loft to recover the **Cut-Glass Fresnel Prism**.
5. **Read the Tide-Board & Set the Tide Lock**: Read the chalked safe-channel tide mark on the Quay **Tide-Board** (*Ebb Tide · Half-Moon · Third Bell*) and dial the three brass pins on the Lighthouse Base **Watch-Door** to enter the tower. Also collect the **Dry Cotton Wick** from Orin's porch storm-box.
6. **Rebuild & Light the Great Lamp**: In the Lamp Room, fit the **Cut-Glass Fresnel Prism** into the cracked housing, prime the **Dry Cotton Wick** with the **Sealed Lamp-Oil Flask** (in inventory or directly at the burner), and strike a flame with **Wren's Brass Tinderbox** to sweep the beacon across Marrow Bay.

### Inventory Items
- **Brass Tinderbox** *(starting tool)* — Wren's apprentice flint-and-steel striker.
- **Orin's Tide-Note** *(starting note)* — Keeper's checklist and clues; can be re-read or shown to Bram.
- **Spouted Oil Can** — Frees rusted winch pawls.
- **Smoked Sprat** — Mackerel's favourite harbour snack.
- **Brass Winch Crank** — Turns the Net Loft sea-cellar winch.
- **Bram's Brass Fog-Bell** — Engraved family heirloom lost in the winter gale.
- **Sealed Lamp-Oil Flask** — Refined whale-free rapeseed beacon oil.
- **Brass Chest Key** — Opens Orin's cedar tool chest.
- **Cut-Glass Fresnel Prism** — Replacement optical lens sector.
- **Dry Cotton Wick** / **Primed Lamp Wick** — Storm-braided burner wick (combinable with oil in inventory or on the lamp).

### NPC Memory & Branching Dialogue
**Bram the Ferryman** remembers how Wren acts across the adventure:
- Whether Wren comforted him kindly or spoke bluntly during their first conversation.
- Whether Wren returned his grandfather's **Brass Fog-Bell** (he moves up to the Lighthouse Base to watch the shoals and unlocks a gold-bordered `[Remembered]` dialogue branch).
- Whether Wren fed **Mackerel** the harbour cat (unlocks an extra warm remembered exchange and reflects in the ending card).
- Whether Wren asked about Keeper Orin's old vow from the Tide-Note.

Every hotspot features evolving multi-read **Look** descriptions that shift on re-examination and after major story events, plus specific witty lines for every mismatched item combination.

### Controls
- **Left Click**: Walk to location, use default hotspot action, pick dialogue choices, or select/use an inventory item.
- **Double Click**: Skip walking animation and act at once.
- **Right Click**: Cycle active verb (`Use` → `Look` → `Take` → `Talk`) or cancel a held item.
- **Verb Bar** (bottom left): Switch between `Look`, `Use`, `Take`, `Talk`, request a gentle hint, or toggle audio.
- **Space / Click**: Advance or skip the current dialogue line immediately.
- **H**: Ask Wren for a context-aware hint (zero dead ends).
- **L**: Toggle persistent named hotspot labels on or off (on by default).
- **M**: Mute / unmute procedural WebAudio ambience and effects.
- **Esc**: Cancel held item or close an open lock panel / dialogue menu.

## Architecture
Static HTML5 Canvas (1280×800 logical resolution, 16:10 letterboxed) using classic `<script src="src/...">` scripts with zero external assets, zero network calls, and no build step — plays both via `node serve.ts` and directly via `file://`:
- `game/src/state.js` — World state, NPC memory flags, inventory, and context hints.
- `game/src/pathfinding.js` — Walkable polygon rasterizer and smoothed A* pathfinding.
- `game/src/items.js` — Item definitions, story combinations, specific refusals, and hand-drawn canvas icon painters.
- `game/src/dialogue.js` — Dialogue runner, branching choices, gold-bordered memory branches, and text-wrapping guards.
- `game/src/art-core.js` — Seeded PRNG and painterly gouache brushwork, mist, water, flagstones, and light-shaft utilities.
- `game/src/art-harbour.js` — Cached offscreen paintings for Marrow Quay, Harbour-Master's Net Loft, and Foggy Cliff Path.
- `game/src/art-lighthouse.js` — Cached offscreen paintings for Lighthouse Base & Lamp Room plus live animated props and beacon beams.
- `game/src/characters.js` — Layered silhouette renderers and animations for Wren, Bram, Mackerel, and the *Starling*.
- `game/src/audio.js` — Procedural WebAudio ocean wind, footsteps, brass fog-bell, winch clanks, and ending chord swell.
- `game/src/world-scenes.js` — Scene walkmasks, dynamic hotspots, and evolving multi-read Look descriptions.
- `game/src/puzzles.js` — Story puzzle resolution, Bram's memory-aware branching dialogues, Tide Lock, and ending sequence.
- `game/src/ui.js` — Bottom verb bar, big inventory strip, glinting hotspots, custom painted cursor, tide-lock modal, and ending card.
- `game/src/engine.js` — Main loop, responsive input coordinate mapping, walk-to-act queue, scene fades, and bootstrap.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in desktop Chrome.

---

<sub>Entered on [make.fun](https://make.fun/?ref=m3asd97g&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
