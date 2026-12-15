PROJECT: A MAGIC WAY — ARCANA UNBOUND EXPANSION

Create a complete Minecraft Bedrock Edition Android-compatible addon expansion for A Magic Way v1.9.

Use these uploaded addons as references:

1. A Magic Way v1.9 — the original spell library, mechanics, armor, models, textures, and registration system.
2. Hand of God — use its Void skill as inspiration, especially its shadow transformation concept.
3. Dice N Cards — use its gambling and dice mechanics as inspiration.

1. Compatibility and project rules

- Inspect the actual A Magic Way v1.9 files before writing code.
- Follow its real "MagicLibrary.js" APIs and registration patterns.
- Use compatible Minecraft Bedrock Script API versions.
- Make this a separate expansion. Never overwrite or modify the original addon.
- Ensure compatibility with Android Minecraft Bedrock.
- Avoid fake, placeholder, or nonfunctional spell registrations.
- Include all required behavior-pack and resource-pack files.

2. Spell catalogue

Create:

- 100 original general magic spells.
- 50 Nether-themed spells.
- 5 extremely powerful Godlike spells.
- Additional signature spells inspired by Hand of God and Dice N Cards.

Every spell must have:

- Unique name and description.
- Magic type and grade.
- Mana or resource cost.
- Casting duration and cooldown.
- Actual functional ability.
- Visual and sound effects.
- Appropriate animation and model.
- Balanced damage, range, duration, and limitations.

Do not count recolors or renamed copies as original spells.

3. Special Void ability — SHADOW SENTINEL

Create a powerful Void spell that works as follows:

The spell erases the target's original body and leaves behind only its shadow.

Transformation sequence:

1. The target is surrounded by black and purple Void energy.
2. Its original body disappears completely.
3. A shadow-only version of that same creature appears.
4. The shadow has a dark silhouette, glowing purple eyes, and a Void aura.
5. The Shadow Sentry becomes loyal to the caster.
6. It follows the caster and attacks the caster's enemies.
7. Preserve the original creature's recognizable shape and, where possible, its abilities.

Important:

- This is not ordinary dark coloring or shadow armor.
- The original creature must be replaced by a shadow creature.
- Add a transformation animation, Void particles, and sound effects.
- Include a limit on controlled Shadow Sentries and a duration or summoning cost for balance.
- Handle unsupported targets safely without corrupting the world or trapping entities.

4. Gambling magic

Create a gambling-themed spell collection inspired by Dice N Cards:

- Floating dice that visibly roll before the result.
- Randomized spell outcomes.
- Risk-and-reward mechanics.
- Lucky and unlucky effects.
- Card-based magic attacks.
- Animated dice, cards, and magical symbols.

The dice must visibly float and roll in the world, not merely display a random result in text.

5. Broom flight

Create a magical broom spell/item:

- Allows the player to fly while riding the broom.
- Includes a proper broom model.
- Has riding and flying animations.
- Includes particles and flight sounds.
- Has configurable speed and mana consumption.
- Must work on Android Bedrock.

6. Magic armor

Create additional magical armor sets using A Magic Way's original files as references.

Include:

- Unique armor models and textures.
- Special set bonuses.
- Elemental and magical effects.
- Custom visual effects.
- Balanced defensive and offensive abilities.

Each set must have a distinct theme and useful gameplay effect.

7. New weapons and magical equipment

Add:

- Multiple wands.
- Multiple staffs.
- Spellblades.
- Unique magical weapons.
- Special casting animations.
- Custom item models and textures.
- Individual abilities and effects.

Weapons should have meaningful differences rather than being simple stat variations.

8. 3D models and animations

Every new spell that requires a visible entity or object must have an appropriate 3D model and animation.

Create actual assets:

- Geometry files.
- Textures.
- Animation controllers.
- Animation files.
- Render controllers where necessary.
- Particle effects.
- Sound definitions and sound assets where appropriate.

Examples include:

- Shadow Sentries.
- Floating and rolling dice.
- Magical cards.
- Brooms.
- Summoned creatures.
- Spell projectiles.
- Magical weapons and armor.

Do not claim a model or animation exists unless its corresponding asset is included and correctly referenced.

9. Technical implementation

- Use the actual APIs discovered in A Magic Way v1.9.
- Register spells through the supported library system.
- Implement real spell callbacks and effects.
- Use stable entity identifiers and safe entity handling.
- Avoid duplicate registrations and conflicting identifiers.
- Organize scripts into maintainable modules.
- Include error handling and compatibility checks.

10. Testing and quality assurance

Check:

- Manifest UUIDs and dependencies.
- Behavior/resource pack linkage.
- Script syntax.
- Entity identifiers.
- Item identifiers.
- Model and texture references.
- Animation references.
- Spell registration.
- Android compatibility.
- Multiplayer behavior where supported.
- Safe handling of invalid targets and unsupported entities.

Do not claim Minecraft testing was performed unless the addon was actually installed and tested in Minecraft.

11. Deliverables

Provide:

1. Complete behavior pack.
2. Complete resource pack.
3. Combined ".mcaddon" installer.
4. Separate ".mcpack" files if useful.
5. Full spell catalogue with descriptions and stats.
6. Installation instructions for Android.
7. Compatibility notes.
8. Known limitations and test results.

FINAL REQUIREMENT

Build a genuinely functional expansion, not just a design document or a collection of spell names.

Prioritize working gameplay, compatibility, unique abilities, proper 3D assets, and polished animations. Preserve the original A Magic Way addon and make the expansion installable alongside it.