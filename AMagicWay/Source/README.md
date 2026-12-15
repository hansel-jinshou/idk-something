# A Magic Way — 100 Custom Spell Expansion

Separate extension for the supplied A Magic Way v1.9 Behavior Pack.

## Compatibility and integration

- Built against the supplied A Magic Way v1.9 `MagicLibrary.js` API.
- Uses `@minecraft/server` 2.1.0, matching the supplied A Magic Way v1.9 manifest.
- The supplied A Magic Way Behavior Pack declares `min_engine_version` 1.21.0. This extension does not claim a newer verified compatibility ceiling.
- The extension has its own Behavior Pack UUID and Resource Pack UUID. It does not replace or edit the original pack.
- The extension's script copies the supplied `MagicLibrary.js` unchanged and registers spells with `addSpell`, `subscribe`, and `send`.
- Spell effects use Bedrock Script API entity/dimension methods and particle identifiers that were verified in the supplied A Magic Way Resource Pack.

## Installation on Android

1. Extract the ZIP. Import `A_Magic_Way_100_Spell_Expansion.mcpack` and `A_Magic_Way_100_Spell_Expansion_Resources.mcpack` by opening each file with Minecraft.
2. Open the world settings and activate the original **A Magic Way v1.9 Behavior Pack** and its matching Resource Pack.
3. Activate **A Magic Way - 100 Spell Expansion** under Behavior Packs and **A Magic Way - 100 Spell Expansion Resources** under Resource Packs.
4. Keep the original A Magic Way pack enabled. The expansion Behavior Pack declares a dependency on the original v1.9 Behavior Pack.
5. Enter the world and allow the script to finish its initial registration (about two seconds).
6. The expansion registers a 100-slot spellbook definition on `minecraft:book`, with all 100 spells preassigned. Use a vanilla book as the expansion grimoire in the A Magic Way spellbook flow.

## Notes and limitations

- The addon ZIP supplied for this task contains A Magic Way v1.9 plus Novelty API and UI Queue packs. The extension depends on the A Magic Way v1.9 Behavior Pack UUID and does not edit those files.
- The original library's sample registration uses `minecraft:stick` as the spell item type. This extension follows that exact convention for every spell, as requested.
- The spellbook registration uses the vanilla book item so no new custom item identifier or original item file needs to be added.
- Abilities are implemented with unique per-spell registrations and 25 distinct gameplay mechanic families, with grade-scaled power, varied attributes, costs, cast times, and per-spell names/descriptions. Some spells share a mechanic family but differ in their progression values and spell identity; they are not 100 unrelated bespoke engine subsystems.
- The pack has been statically checked for JavaScript syntax, 100 unique IDs, 100 icon files, manifest JSON, dependency UUIDs, and references to the original pack's particle identifiers. A live Minecraft world/device test was not available here, so runtime behavior cannot honestly be certified as fully tested.

## Spell catalogue

| # | Spell | Attribute | Type | Grade | Soul | Cast ticks | Description |
|---:|---|---|---|---|---:|---:|---|
| 1 | Aether Lance | Creation | Combat | Basic | 12 | 8 | Fires a piercing line of condensed aether through the first ranks of foes. |
| 2 | Prism Ward | Restoration | Action | Basic | 14 | 10 | Raises a brief refracting ward that reduces incoming harm. |
| 3 | Hollow Step | Void | Action | Basic | 16 | 12 | Blinks forward and leaves a disorienting rift at the departure point. |
| 4 | Cinder Crown | Fire | Enchance | Basic | 18 | 14 | Surrounds the caster with a damaging ring of embers. |
| 5 | Verdant Snare | Nature | Curse | Basic | 20 | 8 | Roots nearby enemies while nourishing the ground beneath the caster. |
| 6 | Tidal Reversal | Water | Action | Basic | 12 | 10 | A sweeping tide knocks nearby foes away and dampens their momentum. |
| 7 | Storm Brand | Thunder | Curse | Basic | 14 | 12 | Brands one nearby foe; the mark discharges repeated thunder damage. |
| 8 | Gale Lift | Wind | Action | Basic | 16 | 14 | Lifts nearby enemies briefly and grants the caster a burst of mobility. |
| 9 | Glacial Mantle | Ice | Enchance | Basic | 18 | 8 | Forms a frost shell that slows attackers and protects the caster. |
| 10 | Daybreak Mend | Light | Create | Basic | 20 | 10 | Converts radiant energy into a strong burst of healing. |
| 11 | Umbral Leash | Dark | Curse | Basic | 12 | 12 | Tethers nearby foes toward a shadow anchor, disrupting their formation. |
| 12 | Matter Stitch | Transmutation | Create | Basic | 14 | 14 | Repairs nearby terrain by replacing a small set of damaged blocks with stone. |
| 13 | Gravity Well | Manipulation | Combat | Basic | 16 | 8 | Creates a short-lived gravity well that draws enemies inward. |
| 14 | Familiar of Sparks | Conjuration | Summon | Basic | 18 | 10 | Summons a temporary allied vex-like familiar to harry nearby enemies. |
| 15 | Soul Siphon | Dark | Curse | Basic | 20 | 12 | Damages nearby enemies and converts a portion of their vitality into caster healing. |
| 16 | Bloom Sanctuary | Restoration | Create | Basic | 12 | 14 | Creates a restorative circle that heals the caster and allies in pulses. |
| 17 | Emberstep | Fire | Action | Basic | 14 | 8 | Propels the caster forward in a fiery dash, scorching foes along the path. |
| 18 | Mirror Hex | Manipulation | Curse | Basic | 16 | 10 | Confuses nearby foes with a mirror image pulse and brief weakness. |
| 19 | Frostbind Sigil | Ice | Curse | Basic | 18 | 12 | Freezes nearby foes in place with a chilling sigil. |
| 20 | Thunderclap | Thunder | Combat | Basic | 20 | 14 | Releases a radial thunderclap that damages and launches nearby enemies. |
| 21 | Stoneheart | Creation | Enchance | Intermediate | 24 | 14 | Grants resistance and a short defensive surge. |
| 22 | Moonwell | Light | Create | Intermediate | 26 | 16 | Creates a moonlit blessing that restores health and grants night vision. |
| 23 | Rift Mine | Void | Combat | Intermediate | 28 | 18 | Plants a delayed rift mine at the caster's feet that detonates when foes approach. |
| 24 | Wildcall | Nature | Summon | Intermediate | 30 | 20 | Calls a swarm of bees to defend the caster and attack nearby enemies. |
| 25 | Aqua Veil | Water | Enchance | Intermediate | 32 | 14 | Surrounds the caster with water, extinguishing fire and granting brief protection. |
| 26 | Starfall | Light | Combat | Intermediate | 24 | 16 | Calls a sequence of star-like impacts onto nearby enemies. |
| 27 | Ashen Prison | Fire | Curse | Intermediate | 26 | 18 | Raises a ring of fire around a target area and punishes trapped foes. |
| 28 | Tempest Orbit | Wind | Combat | Intermediate | 28 | 20 | Creates rotating gusts that repeatedly strike and repel nearby enemies. |
| 29 | Null Exchange | Void | Action | Intermediate | 30 | 14 | Exchanges the caster's position with the nearest hostile target. |
| 30 | Rootbound Colossus | Nature | Summon | Intermediate | 32 | 16 | Summons a temporary iron guardian as a frontline protector. |
| 31 | Crystal Requiem | Ice | Combat | Intermediate | 24 | 18 | Launches a fan of ice shards at nearby foes and slows survivors. |
| 32 | Phoenix Oath | Fire | Enchance | Intermediate | 26 | 20 | Grants a one-time emergency recovery window and a fiery aura. |
| 33 | Arcane Compass | Conjuration | Action | Intermediate | 28 | 14 | Reveals nearby entities with a pulse and grants the caster speed. |
| 34 | Gravity Shear | Manipulation | Combat | Intermediate | 30 | 16 | Slams nearby foes downward with a focused gravity pulse. |
| 35 | Purity Wave | Restoration | Action | Intermediate | 32 | 18 | Cleanses negative effects from the caster and heals nearby allies. |
| 36 | Dread Lantern | Dark | Summon | Intermediate | 24 | 20 | Creates a hovering wisp that weakens and damages enemies around it. |
| 37 | Magma Bloom | Fire | Combat | Intermediate | 26 | 14 | Erupts a circle of magma-like flame beneath nearby enemies. |
| 38 | Rime Passage | Ice | Action | Intermediate | 28 | 16 | Creates a short temporary ice path ahead and grants safe passage. |
| 39 | Zephyr Cloak | Wind | Enchance | Intermediate | 30 | 18 | Wraps the caster in wind, granting speed and jump power. |
| 40 | Abyssal Maw | Void | Combat | Intermediate | 32 | 20 | A void burst damages and pulls nearby enemies toward its center. |
| 41 | Lifeweave | Restoration | Create | Advanced | 40 | 20 | Weaves a long regeneration blessing for the caster and nearby allies. |
| 42 | Sundering Note | Thunder | Combat | Advanced | 42 | 22 | Releases a focused sonic burst that staggers and damages enemies. |
| 43 | Phantom Decoy | Manipulation | Summon | Advanced | 44 | 24 | Creates a decoy marker and briefly makes nearby enemies target the distraction. |
| 44 | Tectonic Ring | Creation | Combat | Advanced | 46 | 26 | Sends a ground shockwave that damages and launches foes. |
| 45 | Serpent Current | Water | Combat | Advanced | 48 | 20 | Sends a curving water surge through nearby enemies, slowing each hit. |
| 46 | Solar Flare | Light | Combat | Advanced | 40 | 22 | Flashes radiant energy, damaging and blinding nearby enemies. |
| 47 | Nightfall Mantle | Dark | Enchance | Advanced | 42 | 24 | Veils the caster in shadow with brief invisibility and resistance. |
| 48 | Pollen Burst | Nature | Combat | Advanced | 44 | 26 | Releases a pollen cloud that poisons and weakens nearby enemies. |
| 49 | Kinetic Reversal | Manipulation | Action | Advanced | 46 | 20 | Pushes foes away and grants the caster a brief resistance window. |
| 50 | Prismatic Gate | Conjuration | Action | Advanced | 48 | 22 | Teleports the caster a short distance upward and forward with a safe landing check. |
| 51 | Frost Nova | Ice | Combat | Advanced | 40 | 24 | Detonates a frost nova that slows enemies in an expanding radius. |
| 52 | Cauterize | Fire | Restoration | Advanced | 42 | 26 | Burns away harmful effects while restoring the caster's health. |
| 53 | Thunder Cage | Thunder | Curse | Advanced | 44 | 20 | Creates a crackling perimeter that repeatedly shocks enemies inside. |
| 54 | Windshear | Wind | Combat | Advanced | 46 | 22 | Cuts through a line of foes with a high-speed gust. |
| 55 | Deepwell | Water | Create | Advanced | 48 | 24 | Creates a restorative water pulse and grants water breathing. |
| 56 | Void Anchor | Void | Action | Advanced | 40 | 26 | Anchors the caster against knockback and pulls hostile entities toward a marked point. |
| 57 | Briar Bastion | Nature | Enchance | Advanced | 42 | 20 | Forms a defensive thorn aura that retaliates against nearby attackers. |
| 58 | Runic Arsenal | Creation | Summon | Advanced | 44 | 22 | Summons a rotating volley of magical projectiles around the caster. |
| 59 | Dawn Chorus | Light | Restoration | Advanced | 46 | 24 | Heals nearby allies in repeated pulses and grants regeneration. |
| 60 | Black Comet | Dark | Combat | Advanced | 48 | 26 | Calls a dark impact onto the strongest nearby foe. |
| 61 | Mirrorwalk | Transmutation | Action | Expert | 62 | 28 | Briefly phases the caster with speed and resistance, then returns them safely. |
| 62 | Tempest Eye | Thunder | Enchance | Expert | 64 | 30 | Surrounds the caster with a storm aura that strikes nearby enemies. |
| 63 | Coral Bulwark | Water | Enchance | Expert | 66 | 32 | Raises a water barrier effect and grants strong resistance. |
| 64 | Worldroot Dominion | Nature | Curse | Expert | 68 | 34 | Immobilizes nearby enemies while creating a healing root circle. |
| 65 | Absolute Zero | Ice | Combat | Expert | 70 | 28 | Expands a freezing field before detonating a powerful frost burst. |
| 66 | Celestial Judgment | Light | Combat | Expert | 62 | 30 | Marks nearby foes and strikes them in several radiant waves. |
| 67 | Chrono Prison | Manipulation | Curse | Expert | 64 | 32 | Locks nearby enemies in place with an extended slowness and weakness seal. |
| 68 | Dimension Rift | Void | Action | Expert | 66 | 34 | Teleports the caster to a nearby safe point and disrupts enemies at the origin. |
| 69 | Phoenix Resurrection | Fire | Enchance | Expert | 68 | 28 | Triggers a powerful survival blessing with healing, fire resistance and a fiery counter-aura. |
| 70 | Leviathan Surge | Water | Combat | Expert | 70 | 30 | Unleashes a towering surge that launches and slows nearby enemies. |
| 71 | Eclipse Engine | Dark | Combat | Expert | 62 | 32 | Creates a darkened zone that weakens foes and drains their vitality. |
| 72 | Aurora Bastion | Light | Enchance | Expert | 64 | 34 | Builds a radiant defensive field that heals allies and repels enemies. |
| 73 | Thunder Sovereign | Thunder | Combat | Expert | 66 | 28 | Calls successive lightning strikes around the caster. |
| 74 | Worldforge | Creation | Create | Expert | 68 | 30 | Raises a compact ring of protective stone around the caster. |
| 75 | Entropy Touch | Transmutation | Curse | Expert | 70 | 32 | Weakens nearby foes and applies a damaging decay effect. |
| 76 | Astral Fleet | Conjuration | Summon | Expert | 62 | 34 | Summons several temporary spectral allies to fight at the caster's side. |
| 77 | Seraphic Renewal | Restoration | Create | Expert | 64 | 28 | Restores health, clears harmful effects and grants sustained regeneration. |
| 78 | Infernal Singularity | Fire | Combat | Expert | 66 | 30 | Compresses nearby foes into a blazing center before a final eruption. |
| 79 | Eventide Passage | Void | Action | Expert | 68 | 32 | Opens a brief escape passage by teleporting the caster and slowing pursuers. |
| 80 | Verdant Rebirth | Nature | Restoration | Expert | 70 | 34 | Heals the caster and allies while granting a protective nature blessing. |
| 81 | Maelstrom Throne | Water | Combat | Master | 90 | 38 | Creates a spiraling current that repeatedly damages and pulls enemies. |
| 82 | Skybreaker | Thunder | Combat | Master | 92 | 40 | Delivers a powerful thunder strike to a marked target and nearby foes. |
| 83 | Glacier Citadel | Ice | Create | Master | 94 | 42 | Builds a protective ice enclosure and chills nearby enemies. |
| 84 | Solar Apotheosis | Light | Enchance | Master | 96 | 44 | Grants strong healing, resistance and radiant damage pulses. |
| 85 | Abyssal Covenant | Dark | Curse | Master | 98 | 38 | Marks foes with a draining curse and empowers the caster for each target hit. |
| 86 | Genesis Pulse | Creation | Create | Master | 90 | 40 | Releases a restorative creation pulse that heals allies and fortifies the caster. |
| 87 | Sovereign Gale | Wind | Combat | Master | 92 | 42 | Summons a rotating cyclone that lifts and damages enemies. |
| 88 | Transmute Horizon | Transmutation | Action | Master | 94 | 44 | Transforms the caster's momentum into a long-range blink and defensive surge. |
| 89 | Eternal Winter | Ice | Combat | Master | 96 | 38 | Covers a wide area in frost, heavily slowing foes before a final burst. |
| 90 | Heaven's Verdict | Light | Combat | Master | 98 | 40 | Calls multiple radiant impacts upon hostile entities in a broad area. |
| 91 | Null Cathedral | Void | Summon | Master | 90 | 42 | Raises a temporary void sentinel that guards the caster and attacks nearby foes. |
| 92 | Primordial Canopy | Nature | Create | Master | 92 | 44 | Creates a living sanctuary with healing pulses and thorn retaliation. |
| 93 | Dragonheart Ascension | Fire | Enchance | Master | 94 | 38 | Empowers the caster with fire resistance, strength and a devastating flame nova. |
| 94 | Absolute Dominion | Manipulation | Curse | Master | 96 | 40 | Seizes control of the battlefield with a powerful pull, stun-like slow and knockback finish. |
| 95 | Aetherion's Last Light | Restoration | Create | Master | 98 | 42 | A master restoration rite that heals allies, weakens foes and grants the caster a final ward. |
| 96 | Tempest Requiem | Wind | Combat | Master | 90 | 44 | A sustained storm ring lashes enemies while granting the caster swift movement. |
| 97 | Primal Transfiguration | Transmutation | Enchance | Master | 92 | 38 | Temporarily reinforces the caster with regeneration, resistance and strength. |
| 98 | Starforged Aegis | Creation | Enchance | Master | 94 | 40 | Creates a radiant armor blessing that absorbs pressure and retaliates with sparks. |
| 99 | Black Hole Canticle | Void | Combat | Master | 96 | 42 | Forms a dense void core that draws enemies inward before a concussive release. |
| 100 | World's Last Dawn | Light | Create | Master | 98 | 44 | An ultimate dawn pulse heals allies, burns foes and grants the caster a brief sanctuary. |
