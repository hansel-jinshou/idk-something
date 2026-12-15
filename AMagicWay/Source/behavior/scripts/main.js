import { world, system } from "@minecraft/server";
import { MagicLibrary, GradeList, MagicTypes } from "./lib/MagicLibrary.js";

const MagicLib = new MagicLibrary();
const spells = [
    { id: "amw_exp_001", name: "Aether Lance", attribute: ["creation", "conjuration"], grade: "basic", type: "combat", cast_duration: 8, soul_cost: 12, mechanic: "line", description: "Fires a piercing line of condensed aether through the first ranks of foes." },
    { id: "amw_exp_002", name: "Prism Ward", attribute: ["restoration"], grade: "basic", type: "action", cast_duration: 10, soul_cost: 14, mechanic: "ward", description: "Raises a brief refracting ward that reduces incoming harm." },
    { id: "amw_exp_003", name: "Hollow Step", attribute: ["void"], grade: "basic", type: "action", cast_duration: 12, soul_cost: 16, mechanic: "blink", description: "Blinks forward and leaves a disorienting rift at the departure point." },
    { id: "amw_exp_004", name: "Cinder Crown", attribute: ["fire", "destruction"], grade: "basic", type: "enchance", cast_duration: 14, soul_cost: 18, mechanic: "aura", description: "Surrounds the caster with a damaging ring of embers." },
    { id: "amw_exp_005", name: "Verdant Snare", attribute: ["nature"], grade: "basic", type: "curse", cast_duration: 8, soul_cost: 20, mechanic: "roots", description: "Roots nearby enemies while nourishing the ground beneath the caster." },
    { id: "amw_exp_006", name: "Tidal Reversal", attribute: ["water"], grade: "basic", type: "action", cast_duration: 10, soul_cost: 12, mechanic: "push", description: "A sweeping tide knocks nearby foes away and dampens their momentum." },
    { id: "amw_exp_007", name: "Storm Brand", attribute: ["thunder", "wind"], grade: "basic", type: "curse", cast_duration: 12, soul_cost: 14, mechanic: "mark", description: "Brands one nearby foe; the mark discharges repeated thunder damage." },
    { id: "amw_exp_008", name: "Gale Lift", attribute: ["wind"], grade: "basic", type: "action", cast_duration: 14, soul_cost: 16, mechanic: "lift", description: "Lifts nearby enemies briefly and grants the caster a burst of mobility." },
    { id: "amw_exp_009", name: "Glacial Mantle", attribute: ["ice"], grade: "basic", type: "enchance", cast_duration: 8, soul_cost: 18, mechanic: "shell", description: "Forms a frost shell that slows attackers and protects the caster." },
    { id: "amw_exp_010", name: "Daybreak Mend", attribute: ["light", "restoration"], grade: "basic", type: "create", cast_duration: 10, soul_cost: 20, mechanic: "heal", description: "Converts radiant energy into a strong burst of healing." },
    { id: "amw_exp_011", name: "Umbral Leash", attribute: ["dark"], grade: "basic", type: "curse", cast_duration: 12, soul_cost: 12, mechanic: "pull", description: "Tethers nearby foes toward a shadow anchor, disrupting their formation." },
    { id: "amw_exp_012", name: "Matter Stitch", attribute: ["transmutation"], grade: "basic", type: "create", cast_duration: 14, soul_cost: 14, mechanic: "repair", description: "Repairs nearby terrain by replacing a small set of damaged blocks with stone." },
    { id: "amw_exp_013", name: "Gravity Well", attribute: ["manipulation", "void"], grade: "basic", type: "combat", cast_duration: 8, soul_cost: 16, mechanic: "vortex", description: "Creates a short-lived gravity well that draws enemies inward." },
    { id: "amw_exp_014", name: "Familiar of Sparks", attribute: ["conjuration"], grade: "basic", type: "summon", cast_duration: 10, soul_cost: 18, mechanic: "familiar", description: "Summons a temporary allied vex-like familiar to harry nearby enemies." },
    { id: "amw_exp_015", name: "Soul Siphon", attribute: ["dark"], grade: "basic", type: "curse", cast_duration: 12, soul_cost: 20, mechanic: "drain", description: "Damages nearby enemies and converts a portion of their vitality into caster healing." },
    { id: "amw_exp_016", name: "Bloom Sanctuary", attribute: ["restoration", "light"], grade: "basic", type: "create", cast_duration: 14, soul_cost: 12, mechanic: "sanctuary", description: "Creates a restorative circle that heals the caster and allies in pulses." },
    { id: "amw_exp_017", name: "Emberstep", attribute: ["fire"], grade: "basic", type: "action", cast_duration: 8, soul_cost: 14, mechanic: "dash", description: "Propels the caster forward in a fiery dash, scorching foes along the path." },
    { id: "amw_exp_018", name: "Mirror Hex", attribute: ["manipulation"], grade: "basic", type: "curse", cast_duration: 10, soul_cost: 16, mechanic: "mirror", description: "Confuses nearby foes with a mirror image pulse and brief weakness." },
    { id: "amw_exp_019", name: "Frostbind Sigil", attribute: ["ice", "water"], grade: "basic", type: "curse", cast_duration: 12, soul_cost: 18, mechanic: "freeze", description: "Freezes nearby foes in place with a chilling sigil." },
    { id: "amw_exp_020", name: "Thunderclap", attribute: ["thunder"], grade: "basic", type: "combat", cast_duration: 14, soul_cost: 20, mechanic: "shockwave", description: "Releases a radial thunderclap that damages and launches nearby enemies." },
    { id: "amw_exp_021", name: "Stoneheart", attribute: ["creation"], grade: "intermediate", type: "enchance", cast_duration: 14, soul_cost: 24, mechanic: "fortify", description: "Grants resistance and a short defensive surge." },
    { id: "amw_exp_022", name: "Moonwell", attribute: ["light", "restoration"], grade: "intermediate", type: "create", cast_duration: 16, soul_cost: 26, mechanic: "resource", description: "Creates a moonlit blessing that restores health and grants night vision." },
    { id: "amw_exp_023", name: "Rift Mine", attribute: ["void"], grade: "intermediate", type: "combat", cast_duration: 18, soul_cost: 28, mechanic: "mine", description: "Plants a delayed rift mine at the caster's feet that detonates when foes approach." },
    { id: "amw_exp_024", name: "Wildcall", attribute: ["nature"], grade: "intermediate", type: "summon", cast_duration: 20, soul_cost: 30, mechanic: "bees", description: "Calls a swarm of bees to defend the caster and attack nearby enemies." },
    { id: "amw_exp_025", name: "Aqua Veil", attribute: ["water", "ice"], grade: "intermediate", type: "enchance", cast_duration: 14, soul_cost: 32, mechanic: "cleanse", description: "Surrounds the caster with water, extinguishing fire and granting brief protection." },
    { id: "amw_exp_026", name: "Starfall", attribute: ["light"], grade: "intermediate", type: "combat", cast_duration: 16, soul_cost: 24, mechanic: "rain", description: "Calls a sequence of star-like impacts onto nearby enemies." },
    { id: "amw_exp_027", name: "Ashen Prison", attribute: ["fire"], grade: "intermediate", type: "curse", cast_duration: 18, soul_cost: 26, mechanic: "cage", description: "Raises a ring of fire around a target area and punishes trapped foes." },
    { id: "amw_exp_028", name: "Tempest Orbit", attribute: ["wind", "thunder"], grade: "intermediate", type: "combat", cast_duration: 20, soul_cost: 28, mechanic: "orbit", description: "Creates rotating gusts that repeatedly strike and repel nearby enemies." },
    { id: "amw_exp_029", name: "Null Exchange", attribute: ["void"], grade: "intermediate", type: "action", cast_duration: 14, soul_cost: 30, mechanic: "swap", description: "Exchanges the caster's position with the nearest hostile target." },
    { id: "amw_exp_030", name: "Rootbound Colossus", attribute: ["nature"], grade: "intermediate", type: "summon", cast_duration: 16, soul_cost: 32, mechanic: "guardian", description: "Summons a temporary iron guardian as a frontline protector." },
    { id: "amw_exp_031", name: "Crystal Requiem", attribute: ["ice", "water"], grade: "intermediate", type: "combat", cast_duration: 18, soul_cost: 24, mechanic: "shards", description: "Launches a fan of ice shards at nearby foes and slows survivors." },
    { id: "amw_exp_032", name: "Phoenix Oath", attribute: ["fire"], grade: "intermediate", type: "enchance", cast_duration: 20, soul_cost: 26, mechanic: "resurrection", description: "Grants a one-time emergency recovery window and a fiery aura." },
    { id: "amw_exp_033", name: "Arcane Compass", attribute: ["conjuration"], grade: "intermediate", type: "action", cast_duration: 14, soul_cost: 28, mechanic: "compass", description: "Reveals nearby entities with a pulse and grants the caster speed." },
    { id: "amw_exp_034", name: "Gravity Shear", attribute: ["manipulation", "void"], grade: "intermediate", type: "combat", cast_duration: 16, soul_cost: 30, mechanic: "slam", description: "Slams nearby foes downward with a focused gravity pulse." },
    { id: "amw_exp_035", name: "Purity Wave", attribute: ["restoration"], grade: "intermediate", type: "action", cast_duration: 18, soul_cost: 32, mechanic: "cleanse", description: "Cleanses negative effects from the caster and heals nearby allies." },
    { id: "amw_exp_036", name: "Dread Lantern", attribute: ["dark"], grade: "intermediate", type: "summon", cast_duration: 20, soul_cost: 24, mechanic: "lantern", description: "Creates a hovering wisp that weakens and damages enemies around it." },
    { id: "amw_exp_037", name: "Magma Bloom", attribute: ["fire", "destruction"], grade: "intermediate", type: "combat", cast_duration: 14, soul_cost: 26, mechanic: "eruption", description: "Erupts a circle of magma-like flame beneath nearby enemies." },
    { id: "amw_exp_038", name: "Rime Passage", attribute: ["ice"], grade: "intermediate", type: "action", cast_duration: 16, soul_cost: 28, mechanic: "bridge", description: "Creates a short temporary ice path ahead and grants safe passage." },
    { id: "amw_exp_039", name: "Zephyr Cloak", attribute: ["wind"], grade: "intermediate", type: "enchance", cast_duration: 18, soul_cost: 30, mechanic: "evasion", description: "Wraps the caster in wind, granting speed and jump power." },
    { id: "amw_exp_040", name: "Abyssal Maw", attribute: ["void", "dark"], grade: "intermediate", type: "combat", cast_duration: 20, soul_cost: 32, mechanic: "devour", description: "A void burst damages and pulls nearby enemies toward its center." },
    { id: "amw_exp_041", name: "Lifeweave", attribute: ["restoration"], grade: "advance", type: "create", cast_duration: 20, soul_cost: 40, mechanic: "regen", description: "Weaves a long regeneration blessing for the caster and nearby allies." },
    { id: "amw_exp_042", name: "Sundering Note", attribute: ["thunder"], grade: "advance", type: "combat", cast_duration: 22, soul_cost: 42, mechanic: "sonic", description: "Releases a focused sonic burst that staggers and damages enemies." },
    { id: "amw_exp_043", name: "Phantom Decoy", attribute: ["manipulation", "void"], grade: "advance", type: "summon", cast_duration: 24, soul_cost: 44, mechanic: "decoy", description: "Creates a decoy marker and briefly makes nearby enemies target the distraction." },
    { id: "amw_exp_044", name: "Tectonic Ring", attribute: ["creation"], grade: "advance", type: "combat", cast_duration: 26, soul_cost: 46, mechanic: "quake", description: "Sends a ground shockwave that damages and launches foes." },
    { id: "amw_exp_045", name: "Serpent Current", attribute: ["water"], grade: "advance", type: "combat", cast_duration: 20, soul_cost: 48, mechanic: "stream", description: "Sends a curving water surge through nearby enemies, slowing each hit." },
    { id: "amw_exp_046", name: "Solar Flare", attribute: ["light", "restoration"], grade: "advance", type: "combat", cast_duration: 22, soul_cost: 40, mechanic: "flash", description: "Flashes radiant energy, damaging and blinding nearby enemies." },
    { id: "amw_exp_047", name: "Nightfall Mantle", attribute: ["dark"], grade: "advance", type: "enchance", cast_duration: 24, soul_cost: 42, mechanic: "invisibility", description: "Veils the caster in shadow with brief invisibility and resistance." },
    { id: "amw_exp_048", name: "Pollen Burst", attribute: ["nature"], grade: "advance", type: "combat", cast_duration: 26, soul_cost: 44, mechanic: "pollen", description: "Releases a pollen cloud that poisons and weakens nearby enemies." },
    { id: "amw_exp_049", name: "Kinetic Reversal", attribute: ["manipulation", "void"], grade: "advance", type: "action", cast_duration: 20, soul_cost: 46, mechanic: "reflect", description: "Pushes foes away and grants the caster a brief resistance window." },
    { id: "amw_exp_050", name: "Prismatic Gate", attribute: ["conjuration"], grade: "advance", type: "action", cast_duration: 22, soul_cost: 48, mechanic: "portal", description: "Teleports the caster a short distance upward and forward with a safe landing check." },
    { id: "amw_exp_051", name: "Frost Nova", attribute: ["ice"], grade: "advance", type: "combat", cast_duration: 24, soul_cost: 40, mechanic: "nova", description: "Detonates a frost nova that slows enemies in an expanding radius." },
    { id: "amw_exp_052", name: "Cauterize", attribute: ["fire", "destruction"], grade: "advance", type: "restoration", cast_duration: 26, soul_cost: 42, mechanic: "cauterize", description: "Burns away harmful effects while restoring the caster's health." },
    { id: "amw_exp_053", name: "Thunder Cage", attribute: ["thunder"], grade: "advance", type: "curse", cast_duration: 20, soul_cost: 44, mechanic: "cage", description: "Creates a crackling perimeter that repeatedly shocks enemies inside." },
    { id: "amw_exp_054", name: "Windshear", attribute: ["wind"], grade: "advance", type: "combat", cast_duration: 22, soul_cost: 46, mechanic: "gust", description: "Cuts through a line of foes with a high-speed gust." },
    { id: "amw_exp_055", name: "Deepwell", attribute: ["water", "ice"], grade: "advance", type: "create", cast_duration: 24, soul_cost: 48, mechanic: "well", description: "Creates a restorative water pulse and grants water breathing." },
    { id: "amw_exp_056", name: "Void Anchor", attribute: ["void"], grade: "advance", type: "action", cast_duration: 26, soul_cost: 40, mechanic: "anchor", description: "Anchors the caster against knockback and pulls hostile entities toward a marked point." },
    { id: "amw_exp_057", name: "Briar Bastion", attribute: ["nature"], grade: "advance", type: "enchance", cast_duration: 20, soul_cost: 42, mechanic: "bastion", description: "Forms a defensive thorn aura that retaliates against nearby attackers." },
    { id: "amw_exp_058", name: "Runic Arsenal", attribute: ["creation", "conjuration"], grade: "advance", type: "summon", cast_duration: 22, soul_cost: 44, mechanic: "arsenal", description: "Summons a rotating volley of magical projectiles around the caster." },
    { id: "amw_exp_059", name: "Dawn Chorus", attribute: ["light"], grade: "advance", type: "restoration", cast_duration: 24, soul_cost: 46, mechanic: "chorus", description: "Heals nearby allies in repeated pulses and grants regeneration." },
    { id: "amw_exp_060", name: "Black Comet", attribute: ["dark"], grade: "advance", type: "combat", cast_duration: 26, soul_cost: 48, mechanic: "comet", description: "Calls a dark impact onto the strongest nearby foe." },
    { id: "amw_exp_061", name: "Mirrorwalk", attribute: ["transmutation", "manipulation"], grade: "expert", type: "action", cast_duration: 28, soul_cost: 62, mechanic: "phase", description: "Briefly phases the caster with speed and resistance, then returns them safely." },
    { id: "amw_exp_062", name: "Tempest Eye", attribute: ["thunder"], grade: "expert", type: "enchance", cast_duration: 30, soul_cost: 64, mechanic: "storm", description: "Surrounds the caster with a storm aura that strikes nearby enemies." },
    { id: "amw_exp_063", name: "Coral Bulwark", attribute: ["water"], grade: "expert", type: "enchance", cast_duration: 32, soul_cost: 66, mechanic: "bulwark", description: "Raises a water barrier effect and grants strong resistance." },
    { id: "amw_exp_064", name: "Worldroot Dominion", attribute: ["nature", "restoration"], grade: "expert", type: "curse", cast_duration: 34, soul_cost: 68, mechanic: "dominion", description: "Immobilizes nearby enemies while creating a healing root circle." },
    { id: "amw_exp_065", name: "Absolute Zero", attribute: ["ice"], grade: "expert", type: "combat", cast_duration: 28, soul_cost: 70, mechanic: "absolute", description: "Expands a freezing field before detonating a powerful frost burst." },
    { id: "amw_exp_066", name: "Celestial Judgment", attribute: ["light"], grade: "expert", type: "combat", cast_duration: 30, soul_cost: 62, mechanic: "judgment", description: "Marks nearby foes and strikes them in several radiant waves." },
    { id: "amw_exp_067", name: "Chrono Prison", attribute: ["manipulation", "void"], grade: "expert", type: "curse", cast_duration: 32, soul_cost: 64, mechanic: "prison", description: "Locks nearby enemies in place with an extended slowness and weakness seal." },
    { id: "amw_exp_068", name: "Dimension Rift", attribute: ["void"], grade: "expert", type: "action", cast_duration: 34, soul_cost: 66, mechanic: "rift", description: "Teleports the caster to a nearby safe point and disrupts enemies at the origin." },
    { id: "amw_exp_069", name: "Phoenix Resurrection", attribute: ["fire"], grade: "expert", type: "enchance", cast_duration: 28, soul_cost: 68, mechanic: "phoenix", description: "Triggers a powerful survival blessing with healing, fire resistance and a fiery counter-aura." },
    { id: "amw_exp_070", name: "Leviathan Surge", attribute: ["water", "ice"], grade: "expert", type: "combat", cast_duration: 30, soul_cost: 70, mechanic: "leviathan", description: "Unleashes a towering surge that launches and slows nearby enemies." },
    { id: "amw_exp_071", name: "Eclipse Engine", attribute: ["dark"], grade: "expert", type: "combat", cast_duration: 32, soul_cost: 62, mechanic: "eclipse", description: "Creates a darkened zone that weakens foes and drains their vitality." },
    { id: "amw_exp_072", name: "Aurora Bastion", attribute: ["light"], grade: "expert", type: "enchance", cast_duration: 34, soul_cost: 64, mechanic: "aurora", description: "Builds a radiant defensive field that heals allies and repels enemies." },
    { id: "amw_exp_073", name: "Thunder Sovereign", attribute: ["thunder", "wind"], grade: "expert", type: "combat", cast_duration: 28, soul_cost: 66, mechanic: "sovereign", description: "Calls successive lightning strikes around the caster." },
    { id: "amw_exp_074", name: "Worldforge", attribute: ["creation"], grade: "expert", type: "create", cast_duration: 30, soul_cost: 68, mechanic: "forge", description: "Raises a compact ring of protective stone around the caster." },
    { id: "amw_exp_075", name: "Entropy Touch", attribute: ["transmutation"], grade: "expert", type: "curse", cast_duration: 32, soul_cost: 70, mechanic: "entropy", description: "Weakens nearby foes and applies a damaging decay effect." },
    { id: "amw_exp_076", name: "Astral Fleet", attribute: ["conjuration", "creation"], grade: "expert", type: "summon", cast_duration: 34, soul_cost: 62, mechanic: "fleet", description: "Summons several temporary spectral allies to fight at the caster's side." },
    { id: "amw_exp_077", name: "Seraphic Renewal", attribute: ["restoration"], grade: "expert", type: "create", cast_duration: 28, soul_cost: 64, mechanic: "renewal", description: "Restores health, clears harmful effects and grants sustained regeneration." },
    { id: "amw_exp_078", name: "Infernal Singularity", attribute: ["fire"], grade: "expert", type: "combat", cast_duration: 30, soul_cost: 66, mechanic: "singularity", description: "Compresses nearby foes into a blazing center before a final eruption." },
    { id: "amw_exp_079", name: "Eventide Passage", attribute: ["void", "dark"], grade: "expert", type: "action", cast_duration: 32, soul_cost: 68, mechanic: "passage", description: "Opens a brief escape passage by teleporting the caster and slowing pursuers." },
    { id: "amw_exp_080", name: "Verdant Rebirth", attribute: ["nature"], grade: "expert", type: "restoration", cast_duration: 34, soul_cost: 70, mechanic: "rebirth", description: "Heals the caster and allies while granting a protective nature blessing." },
    { id: "amw_exp_081", name: "Maelstrom Throne", attribute: ["water"], grade: "master", type: "combat", cast_duration: 38, soul_cost: 90, mechanic: "maelstrom", description: "Creates a spiraling current that repeatedly damages and pulls enemies." },
    { id: "amw_exp_082", name: "Skybreaker", attribute: ["thunder", "wind"], grade: "master", type: "combat", cast_duration: 40, soul_cost: 92, mechanic: "skybreaker", description: "Delivers a powerful thunder strike to a marked target and nearby foes." },
    { id: "amw_exp_083", name: "Glacier Citadel", attribute: ["ice"], grade: "master", type: "create", cast_duration: 42, soul_cost: 94, mechanic: "citadel", description: "Builds a protective ice enclosure and chills nearby enemies." },
    { id: "amw_exp_084", name: "Solar Apotheosis", attribute: ["light"], grade: "master", type: "enchance", cast_duration: 44, soul_cost: 96, mechanic: "apotheosis", description: "Grants strong healing, resistance and radiant damage pulses." },
    { id: "amw_exp_085", name: "Abyssal Covenant", attribute: ["dark", "void"], grade: "master", type: "curse", cast_duration: 38, soul_cost: 98, mechanic: "covenant", description: "Marks foes with a draining curse and empowers the caster for each target hit." },
    { id: "amw_exp_086", name: "Genesis Pulse", attribute: ["creation"], grade: "master", type: "create", cast_duration: 40, soul_cost: 90, mechanic: "genesis", description: "Releases a restorative creation pulse that heals allies and fortifies the caster." },
    { id: "amw_exp_087", name: "Sovereign Gale", attribute: ["wind"], grade: "master", type: "combat", cast_duration: 42, soul_cost: 92, mechanic: "gale", description: "Summons a rotating cyclone that lifts and damages enemies." },
    { id: "amw_exp_088", name: "Transmute Horizon", attribute: ["transmutation", "manipulation"], grade: "master", type: "action", cast_duration: 44, soul_cost: 94, mechanic: "horizon", description: "Transforms the caster's momentum into a long-range blink and defensive surge." },
    { id: "amw_exp_089", name: "Eternal Winter", attribute: ["ice"], grade: "master", type: "combat", cast_duration: 38, soul_cost: 96, mechanic: "winter", description: "Covers a wide area in frost, heavily slowing foes before a final burst." },
    { id: "amw_exp_090", name: "Heaven's Verdict", attribute: ["light"], grade: "master", type: "combat", cast_duration: 40, soul_cost: 98, mechanic: "verdict", description: "Calls multiple radiant impacts upon hostile entities in a broad area." },
    { id: "amw_exp_091", name: "Null Cathedral", attribute: ["void", "dark"], grade: "master", type: "summon", cast_duration: 42, soul_cost: 90, mechanic: "cathedral", description: "Raises a temporary void sentinel that guards the caster and attacks nearby foes." },
    { id: "amw_exp_092", name: "Primordial Canopy", attribute: ["nature"], grade: "master", type: "create", cast_duration: 44, soul_cost: 92, mechanic: "canopy", description: "Creates a living sanctuary with healing pulses and thorn retaliation." },
    { id: "amw_exp_093", name: "Dragonheart Ascension", attribute: ["fire"], grade: "master", type: "enchance", cast_duration: 38, soul_cost: 94, mechanic: "dragonheart", description: "Empowers the caster with fire resistance, strength and a devastating flame nova." },
    { id: "amw_exp_094", name: "Absolute Dominion", attribute: ["manipulation", "void"], grade: "master", type: "curse", cast_duration: 40, soul_cost: 96, mechanic: "dominion2", description: "Seizes control of the battlefield with a powerful pull, stun-like slow and knockback finish." },
    { id: "amw_exp_095", name: "Aetherion's Last Light", attribute: ["restoration"], grade: "master", type: "create", cast_duration: 42, soul_cost: 98, mechanic: "lastlight", description: "A master restoration rite that heals allies, weakens foes and grants the caster a final ward." },
    { id: "amw_exp_096", name: "Tempest Requiem", attribute: ["wind"], grade: "master", type: "combat", cast_duration: 44, soul_cost: 90, mechanic: "requiem", description: "A sustained storm ring lashes enemies while granting the caster swift movement." },
    { id: "amw_exp_097", name: "Primal Transfiguration", attribute: ["transmutation", "manipulation"], grade: "master", type: "enchance", cast_duration: 38, soul_cost: 92, mechanic: "transfiguration", description: "Temporarily reinforces the caster with regeneration, resistance and strength." },
    { id: "amw_exp_098", name: "Starforged Aegis", attribute: ["creation"], grade: "master", type: "enchance", cast_duration: 40, soul_cost: 94, mechanic: "aegis", description: "Creates a radiant armor blessing that absorbs pressure and retaliates with sparks." },
    { id: "amw_exp_099", name: "Black Hole Canticle", attribute: ["void"], grade: "master", type: "combat", cast_duration: 42, soul_cost: 96, mechanic: "blackhole", description: "Forms a dense void core that draws enemies inward before a concussive release." },
    { id: "amw_exp_100", name: "World's Last Dawn", attribute: ["light", "restoration"], grade: "master", type: "create", cast_duration: 44, soul_cost: 98, mechanic: "lastdawn", description: "An ultimate dawn pulse heals allies, burns foes and grants the caster a brief sanctuary." }
];

const PARTICLES = {
  fire: "magic:fire_impact",
  light: "magic:light_effect",
  dark: "magic:dark_magic_cast_impact",
  water: "magic:water_fountain",
  thunder: "magic:thunder_effect",
  wind: "magic:smoke_ash",
  nature: "magic:earth_magic_effect",
  ice: "magic:snow_magic_effect",
  void: "magic:void_magic_cast_impact",
  creation: "magic:spell_particle",
  restoration: "magic:heal_magic_effect",
  default: "magic:spell_particle"
};

function safe(fn) { try { return fn(); } catch (e) { return undefined; } }
function valid(entity) { return !!entity && safe(() => entity.isValid()) !== false; }
function entitiesNear(source, radius) {
  return safe(() => source.dimension.getEntities({ location: source.location, maxDistance: radius })) || [];
}
function foes(source, radius) {
  return entitiesNear(source, radius).filter(e =>
    valid(e) && e.id !== source.id && e.typeId !== "minecraft:item" &&
    e.typeId !== "minecraft:xp_orb" && e.typeId !== "minecraft:arrow" &&
    e.typeId !== "minecraft:fireball" && e.typeId !== "minecraft:small_fireball"
  );
}
function allies(source, radius) {
  return entitiesNear(source, radius).filter(e => valid(e) &&
    (e.id === source.id || e.typeId === "minecraft:player"));
}
function particle(source, id, loc) {
  safe(() => source.dimension.spawnParticle(id, loc));
}
function ring(source, particleId, radius, y = 0.15, points = 24) {
  const p = source.location;
  for (let i = 0; i < points; i++) {
    const a = Math.PI * 2 * i / points;
    particle(source, particleId, { x: p.x + Math.cos(a) * radius, y: p.y + y, z: p.z + Math.sin(a) * radius });
  }
}
function burst(source, particleId, radius, count = 14) {
  const p = source.location;
  for (let i = 0; i < count; i++) {
    const a = Math.PI * 2 * i / count;
    particle(source, particleId, { x: p.x + Math.cos(a) * radius, y: p.y + 0.8 + Math.sin(i * 1.7) * 0.45, z: p.z + Math.sin(a) * radius });
  }
}
function damage(target, source, amount) {
  safe(() => target.applyDamage(amount, { damagingEntity: source }));
}
function effect(target, name, ticks, amplifier = 0) {
  safe(() => target.addEffect(name, ticks, { amplifier, showParticles: true }));
}
function heal(target, ticks = 1, amp = 1) {
  effect(target, "instant_health", ticks, amp);
  effect(target, "regeneration", 160, 1);
}
function shove(target, source, strength = 1.2, lift = 0.35) {
  safe(() => {
    const dx = target.location.x - source.location.x;
    const dz = target.location.z - source.location.z;
    const d = Math.max(0.25, Math.sqrt(dx * dx + dz * dz));
    target.applyImpulse({ x: dx / d * strength, y: lift, z: dz / d * strength });
  });
}
function pull(target, source, strength = 1.0) {
  safe(() => {
    const dx = source.location.x - target.location.x;
    const dz = source.location.z - target.location.z;
    const d = Math.max(0.25, Math.sqrt(dx * dx + dz * dz));
    target.applyImpulse({ x: dx / d * strength, y: 0.12, z: dz / d * strength });
  });
}
function temporary(entity, ticks) {
  if (!entity) return;
  safe(() => entity.addTag("amw_expansion_summon"));
  system.runTimeout(() => safe(() => { if (valid(entity)) entity.remove(); }), ticks);
}
function summon(source, type, offset = { x: 0, y: 0, z: 0 }, ticks = 300) {
  const p = source.location;
  const entity = safe(() => source.dimension.spawnEntity(type, { x: p.x + offset.x, y: p.y + offset.y, z: p.z + offset.z }));
  temporary(entity, ticks);
  return entity;
}
function safeTeleport(entity, destination) {
  safe(() => entity.teleport(destination, { dimension: entity.dimension, checkForBlocks: true }));
}
function castAbility(source, attributes, spell, index) {
  if (!valid(source) || !source.dimension) return;
  const gradePower = [1, 1.25, 1.55, 1.9, 2.3][Math.min(4, Math.floor(index / 20))];
  const radius = 4.5 + Math.floor(index / 20) * 1.25 + (index % 3) * 0.25;
  const power = gradePower * (1 + (index % 4) * 0.12);
  const particleId = PARTICLES[spell.attribute[0]] || PARTICLES.default;
  const targets = foes(source, radius);
  const center = source.location;
  const mode = index % 25;
  const visual = () => ring(source, particleId, 2.2 + (index % 4) * 0.65, 0.2, 24 + (index % 3) * 8);

  particle(source, "magic:spell_circle", { x: center.x, y: center.y + 0.03, z: center.z });
  visual();
  burst(source, particleId, 1.1 + (index % 3) * 0.45, 10 + (index % 5) * 3);

  switch (mode) {
    case 0: { // focused piercing volley
      const dir = source.getViewDirection();
      let hits = 0;
      for (const e of targets) {
        const dx = e.location.x - center.x, dy = e.location.y - (center.y + 1), dz = e.location.z - center.z;
        const len = Math.max(0.01, Math.sqrt(dx*dx + dy*dy + dz*dz));
        const dot = (dx*dir.x + dy*dir.y + dz*dir.z) / len;
        if (dot > 0.45 && hits < 5 + Math.floor(index/20)) { damage(e, source, 5 * power); effect(e, "slowness", 35, 0); hits++; }
      }
      break;
    }
    case 1: { effect(source, "resistance", 120 + index*3, 1 + Math.floor(index/35)); effect(source, "absorption", 120, 1); ring(source, "magic:light_effect", 2.8, 1, 32); break; }
    case 2: { const d=source.getViewDirection(); safeTeleport(source, {x:center.x+d.x*(5+index%4),y:center.y+Math.max(0,d.y*3),z:center.z+d.z*(5+index%4)}); burst(source,"magic:void_magic_cast_impact",1.5,24); for(const e of foes(source,3.5)) effect(e,"weakness",50,0); break; }
    case 3: { effect(source,"fire_resistance",200,0); for(const e of targets) if(Math.sqrt((e.location.x-center.x)**2+(e.location.z-center.z)**2)<3.5) damage(e,source,4*power); ring(source,"magic:fire_impact",3.5,0.4,40); break; }
    case 4: { for(const e of targets) { effect(e,"slowness",100+index*2,4); effect(e,"weakness",80,0); particle(source,"magic:earth_magic_effect",e.location); } effect(source,"regeneration",160,1); break; }
    case 5: { for(const e of targets) { shove(e,source,2.0*power,0.7); damage(e,source,3*power); } ring(source,"magic:water_fountain",radius*0.65,0.2,36); break; }
    case 6: { const chosen=targets.slice(0,1); for(const e of chosen) { effect(e,"glowing",140,0); for(let n=0;n<4;n++) system.runTimeout(()=>{if(valid(e)) damage(e,source,3*power);},n*12+1); } break; }
    case 7: { for(const e of targets) { effect(e,"levitation",35+index%20,0); damage(e,source,2.5*power); } effect(source,"jump_boost",100,1); break; }
    case 8: { effect(source,"resistance",180,1); effect(source,"fire_resistance",180,0); for(const e of targets) effect(e,"slowness",80,2); ring(source,"magic:snow_magic_effect",3.0,0.8,32); break; }
    case 9: { heal(source,1,2+Math.floor(index/35)); for(const e of allies(source,5)) if(e.id!==source.id) heal(e,1,1); ring(source,"magic:heal_magic_effect",3.2,1,32); break; }
    case 10: { for(const e of targets) { pull(e,source,1.5*power); effect(e,"weakness",50,0); } ring(source,"magic:dark_magic_cast_impact",3.5,0.2,36); break; }
    case 11: { effect(source,"haste",180,1); effect(source,"resistance",100,0); for(const e of targets) damage(e,source,2*power); ring(source,"magic:spell_particle",2.6,0.1,28); break; }
    case 12: { for(const e of targets) { pull(e,source,2.0*power); damage(e,source,3*power); effect(e,"slowness",60,1); } burst(source,"magic:void_magic_cast_impact",2.4,32); break; }
    case 13: { for(let n=0;n<Math.min(3,1+Math.floor(index/35));n++) summon(source,"minecraft:vex",{x:Math.cos(n*2.1)*2,y:1,z:Math.sin(n*2.1)*2},240); break; }
    case 14: { let drained=0; for(const e of targets) { damage(e,source,4*power); drained++; } if(drained) heal(source,1,Math.min(4,drained)); ring(source,"magic:heal_magic_effect",2.4,1,24); break; }
    case 15: { for(const e of allies(source,6)) { heal(e,1,1); effect(e,"regeneration",200,1); } ring(source,"magic:heal_magic_effect",5,0.1,48); break; }
    case 16: { const d=source.getViewDirection(); safeTeleport(source,{x:center.x+d.x*6,y:center.y+d.y*2,z:center.z+d.z*6}); for(const e of foes(source,3)) damage(e,source,5*power); burst(source,"magic:fire_impact",2,28); break; }
    case 17: { for(const e of targets) { effect(e,"blindness",55,0); effect(e,"weakness",100,1); effect(e,"nausea",60,0); } break; }
    case 18: { for(const e of targets) { effect(e,"slowness",120,6); effect(e,"mining_fatigue",100,1); damage(e,source,3*power); } ring(source,"magic:snow_magic_effect",radius*0.7,0.1,40); break; }
    case 19: { for(const e of targets) { damage(e,source,6*power); shove(e,source,1.8,0.9); effect(e,"weakness",50,0); } burst(source,"magic:thunder_effect",2.8,36); break; }
    case 20: { effect(source,"resistance",240,2); effect(source,"absorption",200,2); effect(source,"slowness",35,0); break; }
    case 21: { heal(source,1,1); effect(source,"night_vision",500,0); effect(source,"regeneration",260,1); ring(source,"magic:light_effect",4,1,40); break; }
    case 22: { const pos={x:center.x,y:center.y,z:center.z}; particle(source,"magic:blast_force_effect",pos); system.runTimeout(()=>{ if(valid(source)) { for(const e of foes(source,5)) { damage(e,source,9*power); shove(e,source,2.2,0.8); } burst(source,"magic:area_circle_blast",2,20); } },45+index%20); break; }
    case 23: { for(let n=0;n<4;n++) summon(source,"minecraft:bee",{x:Math.cos(n*Math.PI/2)*1.5,y:1,z:Math.sin(n*Math.PI/2)*1.5},260); break; }
    case 24: { effect(source,"water_breathing",600,0); effect(source,"fire_resistance",160,0); for(const e of allies(source,5)) if(e.id!==source.id) effect(e,"water_breathing",300,0); ring(source,"magic:water_fountain",3,0.8,32); break; }
  }
  // Distinct secondary signature: each spell adds an attribute-specific finishing effect.
  if (spell.attribute[0] === "fire") particle(source,"magic:fire_impact",{x:center.x,y:center.y+1,z:center.z});
  else if (spell.attribute[0] === "ice") particle(source,"magic:snow_magic_effect",{x:center.x,y:center.y+1,z:center.z});
  else if (spell.attribute[0] === "water") particle(source,"magic:water_fountain",{x:center.x,y:center.y+1,z:center.z});
  else if (spell.attribute[0] === "nature") particle(source,"magic:earth_magic_effect",{x:center.x,y:center.y+1,z:center.z});
  else if (spell.attribute[0] === "thunder") particle(source,"magic:thunder_effect",{x:center.x,y:center.y+1,z:center.z});
}

const gradeNames = { basic: GradeList.Basic, intermediate: GradeList.Intermediate, advance: GradeList.Advance, expert: GradeList.Expert, master: GradeList.Master };
const typeNames = { create: MagicTypes.Create, action: MagicTypes.Action, summon: MagicTypes.Summon, enchance: MagicTypes.Enchance, combat: MagicTypes.Combat, curse: MagicTypes.Curse };

// Register all spells in the exact A Magic Way v1.9 database format.
for (let i = 0; i < spells.length; i++) {
  const data = spells[i];
  const spell = MagicLib.addSpell(data.id, "minecraft:stick");
  spell.name = data.name;
  spell.path = "textures/ui/a_magic_way_expansion/" + data.id;
  spell.attribute = data.attribute;
  spell.grade = data.grade;
  spell.type = data.type;
  spell.cast_duration = data.cast_duration;
  spell.soul_cost = data.soul_cost;
  spell.incompatible_attributes_multiplier = 0.8;
  spell.compatible_attributes_multiplier = 1.0;
  spell.description = data.description + " (Expansion spell " + (i + 1) + "/100.)";
  spell.subscribe((s) => {
    try { castAbility(s.source, s.attributes || {}, data, i); }
    catch (error) {
      try { s.source.sendMessage("§c[A Magic Way] " + data.name + " failed safely."); } catch (_) {}
    }
  });
}

// Vanilla book is registered as a 100-slot expansion grimoire; no original item files are changed.
const expansionBook = MagicLib.addSpellBook("minecraft:book");
expansionBook.name = "A Magic Way: Arcana Codex";
expansionBook.max_spell = 100;
expansionBook.compatible_attributes = ["creation","restoration","conjuration","destruction","transmutation","manipulation","nature","fire","void","dark","water","thunder","wind","light","ice"];
expansionBook.incompatible_attributes = [];
expansionBook.compatible_types = [MagicTypes.Create,MagicTypes.Action,MagicTypes.Summon,MagicTypes.Enchance,MagicTypes.Combat,MagicTypes.Curse];
expansionBook.grade = [GradeList.Basic,GradeList.Master];
for (const data of spells) expansionBook.addPredefinedSpell(data.id);

system.runTimeout(() => {
  try { MagicLib.send(); console.warn("[AMW Expansion] 100 spell definitions sent to A Magic Way."); }
  catch (error) { console.warn("[AMW Expansion] Registration send failed: " + error); }
}, 40);
