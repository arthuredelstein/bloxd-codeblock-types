
/**
 * Bloxd Code Block / Code Board API types, adapted from
 * documentation at https://github.com/Bloxdy/code-api
 * Unofficial; not affiliated with bloxd.
 */

// Make this file a module so declare global works
export {}

declare global {
type PNull<T> = T | null

type AngleDir = any
type AnyMetadataItem = any
type BlockId = number | string
type BlockMetadataItem = any
type BlockName = string
type BlockRaycastResult = any
type CosmeticName = string
type CosmeticType = string
type EntityId = number | string
type EntityNamedNode = any
type EntityType = string
type ExplosionType = string
type GameChunk = any
type InbuiltEffectInfo = any
type InvenItem = any
type ItemMetaInfo = any
type ItemName = string
type LifeformId = number | string
type LoadedChunk = number | string
type LobbyType = string
type MeshEntityOpts = any
type MeshType = string
type MobDbId = number | string
type MobHerdId = number | string
type MobId = number | string
type MobType = string
type MultiBlockInfo = any
type NonBlockMetadataItem = any
type PlayerBodyPart = string
type PlayerDbId = number | string
type PlayerId = number | string
type PlayerPhysicsStateData = any
type PlayerPose = string
type ThrowableItem = string

type IngameIconName =
  | "Damage"
  | "Damage Reduction"
  | "Speed"
  | "VoidJump"
  | "Fist"
  | "Frozen"
  | "Hydrated"
  | "Invisible"
  | "Jump Boost"
  | "Poisoned"
  | "Slowness"
  | "Weakness"
  | "Health Regen"
  | "Haste"
  | "Double Jump"
  | "Heat Resistance"
  | "Gliding"
  | "Boating"
  | "Obsidian Boating"
  | "Riding"
  | "Bunny Hop"
  | "FallDamage"
  | "Feather Falling"
  | "Thief"
  | "X-Ray Vision"
  | "Mining Yield"
  | "Brain Rot"
  | "Rested Damage"
  | "Rested Haste"
  | "Rested Speed"
  | "Rested Farming Yield"
  | "Rested Aura"
  | "Blindness"
  | "Pickpocketer"
  | "Lifesteal"
  | "Bounciness"
  | "Air Walk"
  | "Wall Climbing"
  | "Thorns"
  | "Draugr Knight Head"
  | "Damage Enchantment"
  | "Critical Damage Enchantment"
  | "Attack Speed Enchantment"
  | "Protection Enchantment"
  | "Health Enchantment"
  | "Health Regen Enchantment"
  | "Stomp Damage Enchantment"
  | "Knockback Resist Enchantment"
  | "Arrow Speed Enchantment"
  | "Arrow Damage Enchantment"
  | "Quick Charge Enchantment"
  | "Break Speed Enchantment"
  | "Momentum Enchantment"
  | "Mining Yield Enchantment"
  | "Farming Yield Enchantment"
  | "Mining Aura Enchantment"
  | "Digging Aura Enchantment"
  | "Lumber Aura Enchantment"
  | "Farming Aura Enchantment"
  | "Vertical Knockback Enchantment"
  | "Horizontal Knockback Enchantment"
  | "Self Yield"
  | "Friends"
  | "Riding Speed"
  | "Feed Aura"
  | "Double Poop"
  | "Mob Slayer"
  | "Rainbow Wool"
  | "Pack Leader"
  | "Max Health"
  | "Poison Claws"
  | "Mob Yield"
  | "Antlers Bonus"
  | "Health"
  | "HealthShield"
  | "Cross"
  | "Friendship"
  | "Dotted Friendship"
  | "Hunger"
  | "Empty Hunger"
  | "Pixelated Heart"
  | "Question Mark"

enum ParticleSystemBlendMode {
  // Source color is added to the destination color without alpha affecting the result
  OneOne = 0,
  // Blend current color and particle color using particle's alpha
  Standard = 1,
  // Add current color and particle color multiplied by particle's alpha
  Add,
  // Multiply current color with particle color
  Multiply,
  // Multiply current color with particle color then add current color and particle color multiplied by particle's alpha
  MultiplyAdd,
}

type RecipesForItem =
  {
    requires: { items: ItemName[]; amt: number }[]
    produces: number
    station?: string | string[]
    onCraftedAura?: number
    isStarterRecipe?: boolean
  }[]

type StyledIcon = {
  icon: string
  style?: {
    color?: string
    colour?: string
    fontSize?: string
    opacity?: number
  }
}

type StyledText = {
  str: string | EntityName | TranslatedText
  style?: {
    color?: string
    colour?: string
    fontWeight?: string
    fontSize?: string
    fontStyle?: string
    opacity?: number
  }
  clickableUrl?: string
}

/**
 * https://github.com/Bloxdy/code-api/blob/main/PARTICLES.md
 */
type ParticleTexture =
  | "bubble"
  | "critical_hit"
  | "drift"
  | "effect_5"
  | "generic_2"
  | "glint"
  | "soul_0"
  | "square_particle"

/**
 * Sound names that can be used in sound-related functions.
 * https://github.com/Bloxdy/code-api/blob/main/SOUND_NAMES.md
 * If a sound isn't working then there might be an error in your console explaining why.
 */
type SoundName =
  | "beep"
  | "bow"
  | "bucketEmpty"
  | "bucketEmpty1"
  | "bucketEmpty2"
  | "bucketEmpty3"
  | "bucketFill"
  | "bucketFill1"
  | "bucketFill2"
  | "bucketFill3"
  | "bullet_shell_bounce_general_07"
  | "bullet_shell_bounce_general_08"
  | "burp"
  | "cannonFire"
  | "cannonFire1"
  | "cannonFire2"
  | "cannonFire3"
  | "cashRegister"
  | "caveGolem"
  | "caveGolem1"
  | "caveGolem2"
  | "caveGolem3"
  | "caveGolem4"
  | "chestClose"
  | "chestOpen"
  | "cloth"
  | "cloth1"
  | "cloth2"
  | "cloth3"
  | "cloth4"
  | "cowMoo"
  | "cowMoo1"
  | "cowMoo2"
  | "cowMoo3"
  | "doorClose"
  | "doorClose2"
  | "doorOpen-bloxd"
  | "doorOpen-bloxd1"
  | "doorOpen-bloxd2"
  | "drink"
  | "eat1"
  | "equip_leather1"
  | "exp_collect"
  | "exp_levelup"
  | "fallsmall"
  | "glass"
  | "glass1"
  | "glass2"
  | "glass3"
  | "grass"
  | "grass1"
  | "grass2"
  | "grass3"
  | "grass4"
  | "gravel"
  | "gravel1"
  | "gravel2"
  | "gravel3"
  | "gravel4"
  | "headshot_04"
  | "headshot_06"
  | "headshot_08"
  | "headshot_11"
  | "hit"
  | "hit1"
  | "hit2"
  | "hit3"
  | "hoeTill"
  | "hoeTill1"
  | "hoeTill2"
  | "hoeTill3"
  | "hoeTill4"
  | "pickUp"
  | "pigOink"
  | "pigOink1"
  | "pigOink2"
  | "pigOink3"
  | "pigOink4"
  | "pigOink5"
  | "pistol_cock"
  | "pistol_cock_01"
  | "pistol_cock_02"
  | "pistol_cock_03"
  | "pistol_cock_06"
  | "pistol_magazine_load"
  | "pistol_magazine_load_01"
  | "pistol_magazine_load_02"
  | "pistol_magazine_load_03"
  | "pistol_magazine_unload"
  | "pistol_magazine_unload_01"
  | "pistol_magazine_unload_02"
  | "pistol_magazine_unload_03"
  | "pistol_shot"
  | "pistol_shot_01"
  | "pistol_shot_02"
  | "pistol_shot_03"
  | "pistol_shot_04"
  | "pistol_shot_05"
  | "rifle_cock"
  | "rifle_cock_01"
  | "rifle_cock_02"
  | "rifle_magazine_load"
  | "rifle_magazine_load_01"
  | "rifle_magazine_load_02"
  | "rifle_magazine_load_03"
  | "rifle_magazine_unload"
  | "rifle_magazine_unload_01"
  | "rifle_magazine_unload_02"
  | "rifle_magazine_unload_04"
  | "rifle_shot"
  | "rifle_shot_01"
  | "rifle_shot_02"
  | "rifle_shot_03"
  | "rifle_shot_04"
  | "sand"
  | "sand1"
  | "sand2"
  | "sand3"
  | "sand4"
  | "semiAuto_cock"
  | "semiAuto_cock_01"
  | "semiAuto_cock_02"
  | "semiAuto_cock_03"
  | "semiAuto_cock_04"
  | "semiAuto_cock_05"
  | "semiAuto_first_shot_01"
  | "semiAuto_magazine_load"
  | "semiAuto_magazine_load_01"
  | "semiAuto_magazine_load_02"
  | "semiAuto_magazine_load_03"
  | "semiAuto_magazine_load_04"
  | "semiAuto_magazine_load_05"
  | "semiAuto_magazine_unload"
  | "semiAuto_magazine_unload_01"
  | "semiAuto_magazine_unload_02"
  | "semiAuto_magazine_unload_03"
  | "semiAuto_magazine_unload_04"
  | "semiAuto_shot"
  | "semiAuto_shot_01"
  | "semiAuto_shot_02"
  | "semiAuto_shot_03"
  | "semiAuto_shot_04"
  | "semiAuto_shot_05"
  | "semiAuto_shot_06"
  | "semiAuto_shot_07"
  | "semiAuto_shot_08"
  | "semiAuto_tail_only_shot_01"
  | "sheepBaa"
  | "sheepBaa1"
  | "sheepBaa2"
  | "sheepBaa3"
  | "sheepBaa4"
  | "shotgun_cock"
  | "shotgun_cock_01"
  | "shotgun_cock_02"
  | "shotgun_cock_03"
  | "shotgun_cock_04"
  | "shotgun_cock_05"
  | "shotgun_load_bullet"
  | "shotgun_load_bullet_01"
  | "shotgun_load_bullet_02"
  | "shotgun_load_bullet_03"
  | "shotgun_load_bullet_04"
  | "shotgun_load_bullet_05"
  | "shotgun_load_bullet_06"
  | "shotgun_load_bullet_07"
  | "shotgun_load_bullet_08"
  | "shotgun_shot"
  | "shotgun_shot_01"
  | "shotgun_shot_02"
  | "shotgun_shot_03"
  | "shotgun_shot_04"
  | "snow"
  | "snow1"
  | "snow2"
  | "snow3"
  | "snow4"
  | "splash1"
  | "step_cloth"
  | "step_cloth1"
  | "step_cloth2"
  | "step_cloth3"
  | "step_cloth4"
  | "step_grass"
  | "step_grass1"
  | "step_grass2"
  | "step_grass3"
  | "step_grass4"
  | "step_grass5"
  | "step_gravel"
  | "step_gravel1"
  | "step_gravel2"
  | "step_gravel3"
  | "step_gravel4"
  | "step_sand"
  | "step_sand2"
  | "step_sand3"
  | "step_sand4"
  | "step_sand5"
  | "step_snow"
  | "step_snow1"
  | "step_snow2"
  | "step_snow3"
  | "step_snow4"
  | "step_stone"
  | "step_stone1"
  | "step_stone2"
  | "step_stone3"
  | "step_stone4"
  | "step_stone5"
  | "step_stone6"
  | "step_wood"
  | "step_wood1"
  | "step_wood2"
  | "step_wood3"
  | "step_wood4"
  | "step_wood5"
  | "step_wood6"
  | "stone"
  | "stone1"
  | "stone2"
  | "stone3"
  | "stone4"
  | "submachine_cock"
  | "submachine_cock_01"
  | "submachine_cock_02"
  | "submachine_cock_03"
  | "submachine_cock_04"
  | "submachine_first_shot_01"
  | "submachine_magazine_load"
  | "submachine_magazine_load_01"
  | "submachine_magazine_load_02"
  | "submachine_magazine_load_03"
  | "submachine_magazine_load_04"
  | "submachine_magazine_unload"
  | "submachine_magazine_unload_01"
  | "submachine_magazine_unload_02"
  | "submachine_magazine_unload_03"
  | "submachine_shot"
  | "submachine_shot_01"
  | "submachine_shot_02"
  | "submachine_shot_03"
  | "submachine_shot_04"
  | "submachine_shot_05"
  | "submachine_shot_06"
  | "submachine_shot_07"
  | "submachine_shot_08"
  | "submachine_shot_09"
  | "submachine_tail_only_shot_01"
  | "successfulBowHit"
  | "sweep6"
  | "trapdoorOpen"
  | "wood"
  | "wood1"
  | "wood2"
  | "wood3"
  | "wood4"
  | "ZombieGrunt"
  | "ZombieGrunt1"
  | "ZombieGrunt2"
  | "ZombieGrunt3"
  | "ZombieHurt"
  | "ZombieHurt1"
  | "ZombieHurt2"
  | "ZombieHurt3"
  | "ZombieHurt4"
  | "bass"
  | "bassattack"
  | "bd"
  | "harp_pling"
  | "hat"
  | "levelup"
  | "snare"

/**
 * Temp particle system options: https://github.com/Bloxdy/code-api/blob/main/PARTICLES.md
 */
type TempParticleSystemOpts = {
  texture: ParticleTexture
  minLifeTime: number
  maxLifeTime: number
  minEmitPower: number
  maxEmitPower: number
  minSize: number
  maxSize: number
  gravity: number[]
  velocityGradients: {
    timeFraction: number
    factor: number
    factor2: number
  }[]
  colorGradients: {
    timeFraction: number
    minColor: [number, number, number, number]
    maxColor?: [number, number, number, number]
  }[] | {
    color: [number, number, number]
  }[]
  blendMode: ParticleSystemBlendMode
  dir1: number[]
  dir2: number[]
  pos1: number[]
  pos2: number[]
  manualEmitCount: number
  hideDist: number
}

type TranslatedText = {
  translationKey: string
  params?: Record<string, string | number | boolean | EntityName>
}

type ItemAttributes = { customDisplayName?: string; customDescription?: string; customAttributes?: Record<string, any> }

enum WalkThroughType {
  CANT_WALK_THROUGH = 0,
  CAN_WALK_THROUGH = 1,
  DEFAULT_WALK_THROUGH = 2,
}

type WorldBlockChangedInfo = {
  cause: PNull<"Paintball" | "FloorCreator" | "Sapling" | "StemFruit" | "MeltingIce" | "Explosion">
}

type EarthSkyBox = {
  type: "earth"
  inclination?: number
  turbidity?: number
  infiniteDistance?: boolean
  luminance?: number
  yCameraOffset?: number
  azimuth?: number
  // Not part of sky model by default; heavily tint to a vertex color
  vertexTint?: [number, number, number]
}

type CustomTextStyling = (string | EntityName | TranslatedText | StyledIcon | StyledText)[]

type EntityMeshScalingMap = { [key in "TorsoNode" | "HeadMesh" | "ArmRightMesh" | "ArmLeftMesh" | "LegLeftMesh" | "LegRightMesh"]?: number[] }

type EntityName = {
  entityName: string
  style?: {
    color?: string
    colour?: string
  }
}

type NameTagInfo = {
  backgroundColor?: string
  content?: StyledText[]
  subtitle?: StyledText[]
  subtitleBackgroundColor?: string
}

type LobbyLeaderboardValues = Record<string, any>

/**
 * Other entity settings: https://github.com/Bloxdy/code-api/blob/main/OTHER_ENTITY_SETTINGS.md
 */
type OtherEntitySettings = {
  /**
   * Opacity of the entity
   * Fractional values will use dithering
   * 0 opacity will hide the entity but not its name tag
   */
  opacity: number

  /**
   * Rendering order of the entity, higher zIndex renders on top of lower ones.
   */
  zIndex: 0 | 1

  /**
   * Applies a colour tint to the entity when set, like the red tint when an entity gets hurt.
   */
  overlayColour: string | null

  /**
   * Whether the entity can attack other entities, ignored if the targeted entity is invincible
   */
  canAttack: boolean

  /**
   * Whether the entity can be seen by the relevant player
   */
  canSee: boolean

  /**
   * Whether you can see damage amounts when shooting the entity
   */
  showDamageAmounts: boolean

  /**
   * The colour of kills in the killfeed. Defaults to blue for themselves and red for everyone else.
   */
  killfeedColour: string

  /**
   * Scaling of mesh nodes, see api.scalePlayerMeshNodes
   */
  meshScaling: EntityMeshScalingMap

  /**
   * The colour of the player in the lobby leaderboard.
   */
  colorInLobbyLeaderboard: string

  /**
   * The values of the leaderboard.
   */
  lobbyLeaderboardValues: LobbyLeaderboardValues

  /**
   * The name tag info of the player
   */
  nameTagInfo: NameTagInfo | null

  /**
   * Whether the player has a priority name tag
   */
  hasPriorityNametag: boolean

  /**
   * The colour of the player's name.
   */
  nameColour: string
}

type LobbyLeaderboardInfo = Record<string, {
  displayName: string
  sortPriority: number
}>

type Song = string

/**
 * Client options: https://github.com/Bloxdy/code-api/blob/main/CLIENT_OPTIONS.md
 */
type ClientOptions = {
  /**
   * Whether the player can change blocks
   */
  canChange: boolean

  /**
   * Speed multiplier for the player.
   * Players are used to the default bloxd movement behaviour and speed,
   * and may be put off from your game if different muscle memory is required.
   * We suggest applying speed or slowness effects instead, using api.applyEffect.
   */
  speedMultiplier: number

  /**
   * Speed multiplier for the player when crouching.
   * Players are used to the default bloxd movement behaviour and speed,
   * and may be put off from your game if different muscle memory is required.
   * We suggest applying speed or slowness effects instead, using api.applyEffect.
   */
  crouchingSpeed: number

  /**
   * Amount of jump power the player has
   */
  jumpAmount: number

  /**
   * Amount of air jumps the player has
   */
  airJumpCount: number

  /**
   * Maximum multiplier for jump height when bunnyhopping
   */
  bunnyhopMaxMultiplier: number

  /**
   * The music track to play in the background
   */
  music: Song | null

  /**
   * Volume level for the music
   */
  musicVolumeLevel: number

  /**
   * Not recommended to use anything other than "default" as client FPS can drop while loading the skybox
   */
  skyBox: string | EarthSkyBox

  /**
   * Whether to show the player in unloaded chunks
   */
  showPlayersInUnloadedChunks: boolean

  /**
   * Whether to allow the player to use the inventory
   * Disabling this will also disable the hotbar
   */
  useInventory: boolean

  /**
   * For now just enables the UI of the full inventory
   */
  useFullInventory: boolean

  /**
   * Whether to allow the player to craft items
   * useFullInventory must be true for this to work
   */
  canCraft: boolean

  /**
   * Whether to allow the player to pick up items
   */
  canPickUpItems: boolean

  /**
   * Default camera zoom level for the player
   */
  playerZoom: number

  /**
   * Distance to zoom the camera out to
   */
  zoomOutDistance: number

  /**
   * Maximum camera zoom level for the player
   */
  maxPlayerZoom: number

  /**
   * Columns of the lobby leaderboard
   */
  lobbyLeaderboardInfo: LobbyLeaderboardInfo

  /**
   * Whether the player can customise their character
   */
  canCustomiseChar: boolean

  /**
   * The default block the player can change blocks to, used if canChange is true but useInventory is false
   */
  defaultBlock: string

  /**
   * Error message for when the player fails to change a block
   */
  cantChangeError: string | CustomTextStyling

  /**
   * Error message for when the player fails to break a block
   */
  cantBreakError: string | CustomTextStyling | null

  /**
   * Error message for when the player fails to place a block
   */
  cantBuildError: string | CustomTextStyling | null

  /**
   * The contents of the action button. Supports custom text styling. onTouchscreenActionButton will be called when button pressed.
   */
  touchscreenActionButton: string | CustomTextStyling | null

  /**
   * Whether a player can place fluid when canChange is false
   */
  strictFluidBuckets: boolean

  /**
   * Whether the player can use the zoom key
   */
  canUseZoomKey: boolean

  /**
   * Whether the player can use the alt action key (right click on PC)
   */
  canAltAction: boolean

  /**
   * Whether the player can see name tags through walls
   */
  canSeeNametagsThroughWalls: boolean

  /**
   * Whether to show basic movement controls
   */
  showBasicMovementControls: boolean

  /**
   * Large text to display in the middle of the screen
   */
  middleTextUpper: string | CustomTextStyling

  /**
   * Small text to display in the middle of the screen
   */
  middleTextLower: string | CustomTextStyling

  /**
   * Text to display by the crosshair
   */
  crosshairText: string | CustomTextStyling

  /**
   * Text to display in the right info box
   */
  RightInfoText: string | CustomTextStyling

  /**
   * If set, clients will only be able to see the closest x players (good for client perf in games with many players)
   */
  numClosestPlayersVisible: number | null

  /**
   * Whether to show the progress bar
   */
  showProgressBar: boolean

  /**
   * Whether to show the killfeed
   */
  showKillfeed: boolean

  /**
   * Allows player to select a channel that is passed as argument to onPlayerChat. See SharedTypes.ts for expected format
   */
  chatChannels: Array<{
    channelName: string
    elementContent: string | CustomTextStyling
    elementBgColor: string
  }> | null

  /**
   * Whether the player is in creative mode
   */
  creative: boolean

  /**
   * Multiplier for the flying speed in creative mode
   */
  flySpeedMultiplier: number

  /**
   * Whether the player can pick blocks (middle mouse click on PC), ignored if creative is false
   */
  canPickBlocks: boolean

  /**
   * The target the compass will point towards
   */
  compassTarget: string | number | number[]

  /**
   * Multiplier for the time to break any block
   */
  ttbMultiplier: number

  /**
   * Whether the player can move items in their inventory, only applicable if useInventory is true
   */
  inventoryItemsMoveable: boolean

  /**
   * Whether the player is invincible
   */
  invincible: boolean

  /**
   * Maximum shield the player can have
   */
  maxShield: number

  /**
   * Shield upon joining or respawning
   */
  initialShield: number

  /**
   * Maximum health the player can have
   */
  maxHealth: number

  /**
   * Health upon joining or respawning. Can be null for the player to not have health
   */
  initialHealth: number | null

  /**
   * Fraction of max health that regens each regen tick
   */
  healthRegenAmount: number

  /**
   * How often health regen is ticked
   */
  healthRegenInterval: number

  /**
   * How long after a player receives damage to start regen again
   */
  healthRegenStartAfter: number

  /**
   * Duration of the +damage effect from plum
   */
  effectDamageDuration: number

  /**
   * Duration of +speed effect from cracked coconut
   */
  effectSpeedDuration: number

  /**
   * Duration of +damage reduction effect from pear
   */
  effectDamageReductionDuration: number

  /**
   * Duration of +health regen effect from cherry
   */
  effectHealthRegenDuration: number

  /**
   * Duration of potion effects
   */
  potionEffectDuration: number

  /**
   * Duration of splash potion effects
   */
  splashPotionEffectDuration: number

  /**
   * Duration of arrow potion effects
   */
  arrowPotionEffectDuration: number

  /**
   * RGBA array [r, g, b, a] for camera screen tint effect. Values fall between 0 and 1.
   */
  cameraTint: [number, number, number, number] | null

  /**
   * After dying the player can respawn after this many seconds
   */
  secsToRespawn: number

  /**
   * When player is dead, also show a play again button to matchmake player into a new lobby. Mostly useful for sessionBased games
   */
  usePlayAgainButton: boolean

  /**
   * If true, player will respawn automatically after secsToRespawn seconds
   */
  autoRespawn: boolean

  /**
   * Text to show on respawn button. (E.g. "Spectate")
   */
  respawnButtonText: string

  /**
   * Duration before a killstreak expires. (defaults to never expiring)
   */
  killstreakDuration: number

  /**
   * Damage multiplier for all types of damage
   */
  dealingDamageMultiplier: number

  /**
   * Damage multiplier for when the player hits a head. Only applies to guns
   */
  dealingDamageHeadMultiplier: number

  /**
   * Damage multiplier for when the player hits a leg. Only applies to guns
   */
  dealingDamageLegMultiplier: number

  /**
   * Mult for when the player hits neither a leg or a head. Only applies to guns
   */
  dealingDamageDefaultMultiplier: number

  /**
   * Damage multiplier for all types of incoming damage
   */
  receivingDamageMultiplier: number

  /**
   * Scale factor to use for dropped item meshes
   */
  droppedItemScale: number

  /**
   * Amount that player camera is affected by movement based fov
   */
  movementBasedFovScale: number

  /**
   * Amount of friction to apply to airborne players.
   * Only change if absolutely necessary i.e. Rocket Obby uses 0.
   * Players are used to the default bloxd movement behaviour and speed,
   * and may be put off from your game if different muscle memory is required.
   * We suggest applying speed or slowness effects instead, using api.applyEffect.
   */
  airFrictionScale: number

  /**
   * Amount of friction to apply to grounded players.
   * Only change if absolutely necessary i.e. Rocket Obby uses 3.
   * Players are used to the default bloxd movement behaviour and speed,
   * and may be put off from your game if different muscle memory is required.
   * We suggest applying speed or slowness effects instead, using api.applyEffect.
   */
  groundFrictionScale: number

  /**
   * Amount of acceleration to apply to airborne players.
   * Only change if absolutely necessary i.e. Rocket Obby uses 0.25.
   * Players are used to the default bloxd movement behaviour and speed,
   * and may be put off from your game if different muscle memory is required.
   * We suggest applying speed or slowness effects instead, using api.applyEffect.
   */
  airAccScale: number

  /**
   * Whether to allow the player to strafe and conserve momentum while airborne.
   * Only change if absolutely necessary i.e. only Rocket Obby uses true.
   * Players are used to the default bloxd movement behaviour and speed,
   * and may be put off from your game if different muscle memory is required.
   * We suggest applying speed or slowness effects instead, using api.applyEffect.
   */
  airMomentumConservation: boolean

  /**
   * Whether to deal damage to the player when they fall
   */
  fallDamage: boolean

  /**
   * Normally only the world owner can edit code blocks and lobby code, and you can use this option to override that.
   * Remember as owner of the world you are responsible for any code anyone writes that could break Bloxd rules.
   */
  canEditCode: boolean

  /**
   * How much Aura XP is required per level.
   */
  auraPerLevel: number

  /**
   * The maximum Aura Level attainable - Set to 0 to disable Aura XP
   */
  maxAuraLevel: number

  /**
   * Fog distance which overrides graphic settings. Uses graphic settings if null.
   */
  fogChunkDistanceOverride: number | null

  /**
   * RGB string for fog colour override. e.g. #ffffff
   */
  fogColourOverride: string | null

  /**
   * Multiplier for horizontal knockback when dealing damage
   */
  horizontalKnockbackMultiplier: number

  /**
   * Multiplier for vertical knockback when dealing damage
   */
  verticalKnockbackMultiplier: number

  /**
   * Mult for the damage done by "stomping" on a lifeform, i.e.: falling on them wearing Spiked Boots.
   */
  stompDamageMultiplier: number

  /**
   * Radius around the player that will be affected by the stomp damage.
   */
  stompDamageRadius: number

  /**
   * Mult for the radius within which mobs can detect the player when crouching.
   * If a player's mult is 2, then mobs will think they are twice as far away.
   */
  crouchMobDetectionRadiusMultiplier: number

  /**
   * How much the player bounces off of solid blocks.
   * A value of 1 is equivalent to every block acting as a mushroom.
   */
  bounciness: number

  /**
   * Whether the player can climb walls
   */
  canClimbWalls: boolean
}

type ClientOption = keyof ClientOptions

type MobTameInfo = {
  tameItemName: string[]
  probabilityOfTame: number
  isSaddleable: boolean
  supportsFriendship: boolean
  likedFoods: string[]
  neutralFoods: string[]
  dislikedFoods: string[]
  foodItemsWithEffects: Array<{
    itemName: string
    effects: Array<{
      name: string
      duration: number
      level: number
    }>
  }>
  guaranteedDrop: string
  commonDrops: string[]
  levelUpBonuses: Record<number, string>
}

type MobPetInfo = {
  friendshipPoints: number
  lastFedAt: number | null
  highestFriendshipLevelReached: number
  superlikedFood: string | null
  superlikedFoodKnown: boolean
  bonusesGained: string[]
}

type MobVariationMap = {
  "Pig": "default"
  "Cow": "default" | "cream"
  "Sheep": "default" | "black" | "red" | "orange" | "pink" | "purple" | "yellow" | "blue" | "brown" | "cyan" | "gray" | "green" | "lightBlue" | "lightGray" | "lime" | "magenta"
  "Horse": "default" | "black" | "brown" | "cream"
  "Cave Golem": "default" | "iron"
  "Draugr Zombie": "default" | "longHairChestplate" | "longHairClothed" | "shortHairClothed"
  "Draugr Skeleton": "default"
  "Frost Golem": "default"
  "Frost Zombie": "default" | "longHairChestplate" | "shortHairClothed"
  "Frost Skeleton": "default"
  "Draugr Knight": "default"
  "Wolf": "default" | "white" | "brown" | "grey" | "spectral"
  "Bear": "default"
  "Deer": "default"
  "Stag": "default"
  "Gold Watermelon Stag": "default"
  "Gorilla": "default"
  "Wildcat": "default" | "tabby" | "grey" | "black" | "calico" | "siamese" | "leopard"
  "Magma Golem": "default"
  "Draugr Huntress": "default" | "chainmail"
  "Spirit Golem": "default"
  "Spirit Wolf": "default"
  "Spirit Bear": "default"
  "Spirit Stag": "default"
  "Spirit Gorilla": "default"
}

type MobVariation<TMobType extends MobType> = TMobType extends keyof MobVariationMap ? MobVariationMap[TMobType] : "default" | string

/**
 * Mob settings: https://github.com/Bloxdy/code-api/blob/main/MOB_SETTINGS.md
 */
type MobSettings<TMobType extends MobType = MobType> = {
  /**
   * Mob variation
   */
  variation: MobVariation<TMobType>

  /**
   * Mob name
   */
  name: string

  /**
   * Maximum health
   */
  maxHealth: number

  /**
   * Initial health
   */
  initialHealth: number

  /**
   * Idle sound name
   */
  idleSound: SoundName

  /**
   * Attack sound name
   */
  attackSound: SoundName | null

  /**
   * Secondary attack sound name
   */
  secondaryAttackSound: SoundName | null

  /**
   * Hurt sound name
   */
  hurtSound: SoundName

  /**
   * Item drops on death
   */
  onDeathItemDrops: Array<{
    itemName: string
    probabilityOfDrop: number
    dropMinAmount: number
    dropMaxAmount: number
    applyBurstImpulseToDrop?: boolean
  }>

  /**
   * Particle texture on death
   */
  onDeathParticleTexture: ParticleTexture

  /**
   * Aura given on death
   */
  onDeathAura: number

  /**
   * Base walking speed
   */
  baseWalkingSpeed: number

  /**
   * Base running speed
   */
  baseRunningSpeed: number

  /**
   * Walking speed multiplier
   */
  walkingSpeedMultiplier: number

  /**
   * Running speed multiplier
   */
  runningSpeedMultiplier: number

  /**
   * Number of jumps allowed
   */
  jumpCount: number

  /**
   * Base jump impulse on XZ plane
   */
  baseJumpImpulseXZ: number

  /**
   * Base jump impulse on Y axis
   */
  baseJumpImpulseY: number

  /**
   * Jump multiplier
   */
  jumpMultiplier: number

  /**
   * Radius to run away from target
   */
  runAwayRadius: number

  /**
   * Radius to chase target
   */
  chaseRadius: number

  /**
   * Territory radius
   */
  territoryRadius: number

  /**
   * Hostility radius
   */
  hostilityRadius: number

  /**
   * Stopping radius
   */
  stoppingRadius: number

  /**
   * Attack interval in milliseconds
   */
  attackInterval: number

  /**
   * Attack radius
   */
  attackRadius: number

  /**
   * Secondary attack radius
   */
  secondaryAttackRadius: number

  /**
   * Attack damage
   */
  attackDamage: number

  /**
   * Secondary attack damage
   */
  secondaryAttackDamage: number

  /**
   * Attack impulse
   */
  attackImpulse: number

  /**
   * Secondary attack impulse
   */
  secondaryAttackImpulse: number

  /**
   * Held item name
   */
  heldItemName: string | null

  /**
   * Attack item name
   */
  attackItemName: string | null

  /**
   * Secondary attack item name
   */
  secondaryAttackItemName: string | null

  /**
   * Attack effect name
   */
  attackEffectName: string | null

  /**
   * Attack effect duration
   */
  attackEffectDuration: number

  /**
   * Tame information
   */
  tameInfo: MobTameInfo

  /**
   * Health multiplier when tamed
   */
  onTamedHealthMultiplier: number

  /**
   * Owner database ID
   */
  ownerDbId: string | null

  /**
   * Minimum following radius
   */
  minFollowingRadius: number

  /**
   * Maximum following radius
   */
  maxFollowingRadius: number

  /**
   * Whether the mob is rideable
   */
  isRideable: boolean

  /**
   * Health regeneration settings
   */
  healthRegen: { amount: number; interval: number; startAfter: number } | null

  /**
   * Riding speed multiplier
   */
  ridingSpeedMult: number

  /**
   * Meta information
   */
  metaInfo: string

  /**
   * Pet information
   */
  petInfo: MobPetInfo
}

type TMobSetting = keyof MobSettings<MobType>

// ============================================================================
// API Object
// ============================================================================

var api: {
  /**
   * Get position of a player / entity.
   *
   * @param entityId - The entity ID
   * @returns The position as [x, y, z]
   */
  getPosition(entityId: EntityId): [number, number, number]

  /**
   * Set position of a player / entity.
   *
   * @param entityId - The entity ID
   * @param x - Can also be an array, in which case y and z shouldn't be passed
   * @param y - Optional Y coordinate
   * @param z - Optional Z coordinate
   */
  setPosition(entityId: EntityId, x: number | number[], y?: number, z?: number): void

  /**
   * Get all the player ids.
   *
   * @returns Array of player IDs
   */
  getPlayerIds(): PlayerId[]

  /**
   * Whether a player is currently in the game
   *
   * @param playerId - The player ID
   * @returns Whether the player is in game
   */
  playerIsInGame(playerId: PlayerId): boolean

  /**
   * @param playerId - The player ID
   * @returns Whether the player is logged in
   */
  playerIsLoggedIn(playerId: PlayerId): boolean

  /**
   * Returns the party that the player was in when they joined the game. The returned object contains the playerDbIds, as well
   * as the playerIds if available, of the party leader and members.
   *
   * @param playerId - The player ID
   * @returns The party information or null
   */
  getPlayerPartyWhenJoined(playerId: PlayerId): PNull<{ playerDbIds: PlayerDbId[] }>

  /**
   * Get the number of players in the room
   *
   * @returns The number of players
   */
  getNumPlayers(): number

  /**
   * Get the co-ordinates of the blocks the player is standing on as a list. For example, if the center of the player is at 0,0,0
   * this function will return [[0, -1, 0], [-1, -1, 0], [0, -1, -1], [-1, -1, -1]]
   * If the player is just standing on one block, the function would return e.g. [[0, 0, 0]]
   * If the player is middair then returns an empty list [].
   *
   * @param playerId - The player ID
   * @returns Array of block coordinates
   */
  getBlockCoordinatesPlayerStandingOn(playerId: PlayerId): number[][]

  /**
   * Get the types of block the player is standing on
   * For example, if a player is standing on 4 dirt blocks, this will return ["Dirt", "Dirt", "Dirt", "Dirt"]
   *
   * @param playerId - The player ID
   * @returns Array of block types
   */
  getBlockTypesPlayerStandingOn(playerId: PlayerId): any[]

  /**
   * Get the up to 12 unit co-ordinates the lifeform is located within
   * (A lifeform is modelled as having four corners and can be in up to 3 blocks vertically)
   *
   * @param lifeformId - The lifeform ID
   * @returns List of x, y, z positions e.g. [[-1, 0, 0], [-1, 1, 0], [-1, 2, 0]]
   */
  getUnitCoordinatesLifeformWithin(lifeformId: LifeformId): number[][]

  /**
   * Show the shop tutorial for a player. Will not be shown if they have ever seen the shop tutorial in your game before.
   *
   * @param playerId - The player ID
   */
  showShopTutorial(playerId: PlayerId): void

  /**
   * Get the current shield of an entity.
   *
   * @param entityId - The entity ID
   * @returns The shield amount
   */
  getShieldAmount(entityId: EntityId): number

  /**
   * Set the current shield of a lifeform.
   *
   * @param lifeformId - The lifeform ID
   * @param newShieldAmount - The new shield amount
   */
  setShieldAmount(lifeformId: LifeformId, newShieldAmount: number): void

  /**
   * Get the current health of an entity.
   *
   * @param entityId - The entity ID
   * @returns The health amount
   */
  getHealth(entityId: EntityId): number

  /**
   * @param lifeformId - The lifeform ID
   * @param changeAmount - Must be an integer. A positive amount will increase the entity's health. A negative amount will decrease the entity's shield first, then their health.
   * @param whoDidDamage - Optional - If damage done by another player
   * @param broadcastLifeformHurt - Optional - Whether to broadcast the hurt event
   * @returns Whether the entity was killed
   */
  applyHealthChange(lifeformId: LifeformId, changeAmount: number, whoDidDamage?: LifeformId | { lifeformId: LifeformId; withItem: string }, broadcastLifeformHurt?: boolean): boolean

  /**
   * Set the current health of an entity.
   * If you want to set their health to more than their current max health, the optional increaseMaxHealthIfNeeded must be true.
   *
   * @param entityId - The entity ID
   * @param newHealth - Can be null to make the player not have health
   * @param whoDidDamage - Optional
   * @param increaseMaxHealthIfNeeded - Optional
   * @returns Whether this change in health killed the player
   */
  setHealth(entityId: EntityId, newHealth: PNull<number>, whoDidDamage?: LifeformId | { lifeformId: LifeformId; withItem: string }, increaseMaxHealthIfNeeded?: boolean): boolean

  /**
   * Make it as if hittingEId hit hitEId
   *
   * @param hittingEId - The entity doing the hitting
   * @param hitEId - The entity being hit
   * @param dirFacing - Direction facing
   * @param bodyPartHit - Optional body part hit
   * @param overrides - Optional overrides
   * @returns Whether the hit was successful
   */
  applyMeleeHit(hittingEId: LifeformId, hitEId: LifeformId, dirFacing: number[], bodyPartHit?: PNull<PlayerBodyPart>, overrides?: {
    damage?: PNull<number>
    heldItemName?: PNull<string>
    horizontalKbMultiplier?: number
    verticalKbMultiplier?: number
  }): boolean

  /**
   * Apply damage to a lifeform.
   * eId is the player initiating the damage, hitEId is the lifeform being hit.
   *
   * It is recommended to self-inflict damage when the game code wants to apply damage to a lifeform.
   *
   * @param opts - Options for the damage attempt
   * @returns whether the attack damaged the lifeform
   */
  attemptApplyDamage(opts: {
    eId: LifeformId
    hitEId: LifeformId
    attemptedDmgAmt: number
    withItem: string
    bodyPartHit?: PNull<PlayerBodyPart>
    attackDir?: PNull<number[]>
    showCritParticles?: boolean
    reduceVerticalKbVelocity?: boolean
    horizontalKbMultiplier?: number
    verticalKbMultiplier?: number
    broadcastEntityHurt?: boolean
    attackCooldownSettings?: PNull<any>
    hittingSoundOverride?: PNull<string>
    ignoreOtherEntitySettingCanAttack?: boolean
    isTrueDamage?: boolean
    damagerDbId?: PNull<PlayerDbId>
  }): boolean

  /**
   * Force respawn a player
   *
   * @param playerId - The player ID
   * @param respawnPos - Optional respawn position
   */
  forceRespawn(playerId: PlayerId, respawnPos?: number[]): void

  /**
   * Kill a lifeform.
   *
   * @param lifeformId - The lifeform ID
   * @param whoKilled - Optional - Who killed the lifeform
   */
  killLifeform(lifeformId: LifeformId, whoKilled?: LifeformId | { lifeformId: LifeformId; withItem: string }): void

  /**
   * Gets the player's current killstreak
   *
   * @param playerId - The player ID
   * @returns The current killstreak
   */
  getCurrentKillstreak(playerId: PlayerId): number

  /**
   * Clears the player's current killstreak
   *
   * @param playerId - The player ID
   */
  clearKillstreak(playerId: PlayerId): void

  /**
   * Whether a lifeform is alive or dead (or on the respawn screen, in a player's case).
   *
   * @param lifeformId - The lifeform ID
   * @returns Whether the lifeform is alive
   */
  isAlive(lifeformId: LifeformId): boolean

  /**
   * Send a message to everyone
   *
   * @param message - The text contained within the message. Can use `Custom Text Styling`.
   * @param style - An optional style argument. Can contain values for fontWeight and color of the message.
   * style is ignored if message uses custom text styling (i.e. is not a string).
   */
  broadcastMessage(message: string | CustomTextStyling, style?: { fontWeight?: number | string; color?: string }): void

  /**
   * Send a message to a specific player
   *
   * @param playerId - Id of the player
   * @param message - The text contained within the message. Can use `Custom Text Styling`.
   * @param style - An optional style argument. Can contain values for fontWeight and color of the message.
   * style is ignored if message uses custom text styling (i.e. is not a string).
   */
  sendMessage(playerId: PlayerId, message: string | CustomTextStyling, style?: { fontWeight?: number | string; color?: string }): void

  /**
   * Send a flying middle message to a specific player
   *
   * @param playerId - Id of the player
   * @param message - The text contained within the message. Can use `Custom Text Styling`.
   * @param distanceFromAction - The distance from the action that has caused this message to be displayed,
   * this value will be used to determine how the message flies across the screen.
   */
  sendFlyingMiddleMessage(playerId: PlayerId, message: CustomTextStyling, distanceFromAction: number): void

  /**
   * Modify a client option at runtime and send to the client if it changed
   *
   * @param playerId - The player ID
   * @param option - The name of the option
   * @param value - The new value of the option
   */
  setClientOption<PassedOption extends keyof ClientOptions>(playerId: PlayerId, option: PassedOption, value: ClientOptions[PassedOption]): void

  /**
   * Returns the current value of a client option
   *
   * @param playerId - The player ID
   * @param option - The option name
   * @returns The current value of the option
   */
  getClientOption<PassedOption extends keyof ClientOptions>(playerId: PlayerId, option: PassedOption): ClientOptions[PassedOption]

  /**
   * Modify client options at runtime
   *
   * @param playerId - The player ID
   * @param optionsObj - An object which contains key value pairs of new settings. E.g {canChange: true, speedMultiplier: false}
   */
  setClientOptions(playerId: PlayerId, optionsObj: Partial<ClientOptions>): void

  /**
   * Sets a client option to its default value. This will be the value stored in your game's defaultClientOptions, otherwise Bloxd's default.
   *
   * @param playerId - The player ID
   * @param option - The option name
   */
  setClientOptionToDefault(playerId: PlayerId, option: ClientOption): void

  /**
   * Set every player's other-entity setting to a specific value for a particular player.
   * includeNewJoiners=true means that new players joining the game will also have this other player setting applied.
   *
   * @param targetedPlayerId - The targeted player ID
   * @param settingName - The setting name
   * @param settingValue - The setting value
   * @param includeNewJoiners - Optional - Whether to include new joiners
   */
  setTargetedPlayerSettingForEveryone<Setting extends keyof OtherEntitySettings>(targetedPlayerId: PlayerId, settingName: Setting, settingValue: OtherEntitySettings[Setting], includeNewJoiners?: boolean): void

  /**
   * Set a player's other-entity setting for every lifeform in the game.
   * includeNewJoiners=true means that the player will have the setting applied to new joiners.
   *
   * @param playerId - The player ID
   * @param settingName - The setting name
   * @param settingValue - The setting value
   * @param includeNewJoiners - Optional - Whether to include new joiners
   */
  setEveryoneSettingForPlayer<Setting extends keyof OtherEntitySettings>(playerId: PlayerId, settingName: Setting, settingValue: OtherEntitySettings[Setting], includeNewJoiners?: boolean): void

  /**
   * Set a player's other-entity setting for a specific entity.
   *
   * @param relevantPlayerId - The relevant player ID
   * @param targetedEntityId - The targeted entity ID
   * @param settingName - The setting name
   * @param settingValue - The setting value
   */
  setOtherEntitySetting<Setting extends keyof OtherEntitySettings>(relevantPlayerId: PlayerId, targetedEntityId: EntityId, settingName: Setting, settingValue: OtherEntitySettings[Setting]): void

  /**
   * Set many of a player's other-entity settings for a specific entity.
   *
   * @param relevantPlayerId - The relevant player ID
   * @param targetedEntityId - The targeted entity ID
   * @param settingsObject - The settings object
   */
  setOtherEntitySettings(relevantPlayerId: PlayerId, targetedEntityId: EntityId, settingsObject: Partial<OtherEntitySettings>): void

  /**
   * Get the value of a player's other-entity setting for a specific entity.
   *
   * @param relevantPlayerId - The relevant player ID
   * @param targetedEntityId - The targeted entity ID
   * @param settingName - The setting name
   * @returns The setting value
   */
  getOtherEntitySetting<Setting extends keyof OtherEntitySettings>(relevantPlayerId: PlayerId, targetedEntityId: EntityId, settingName: Setting): OtherEntitySettings[Setting]

  /**
   * Play particle effect on all clients, or only on some clients if clientPredictedBy is specified
   *
   * @param opts - Particle system options
   * @param clientPredictedBy - Play only on clients where client with playerId clientPredictedBy
   * is not invisible, transparent, or themselves
   */
  playParticleEffect(opts: TempParticleSystemOpts, clientPredictedBy?: PlayerId): void

  /**
   * Get the in game name of an entity.
   *
   * @param entityId - The entity ID
   * @returns The entity name
   */
  getEntityName(entityId: EntityId): string

  /**
   * Given the name of a player, get their id
   *
   * @param playerName - The player name
   * @returns The player ID or null
   */
  getPlayerId(playerName: string): PNull<PlayerId>

  /**
   * Given a player, get their permanent identifier that doesn't change when leaving and re-entering
   *
   * @param playerId - The player ID
   * @returns The player database ID
   */
  getPlayerDbId(playerId: PlayerId): PlayerDbId

  /**
   * Returns null if player not in lobby
   *
   * @param dbId - The database ID
   * @returns The player ID or null
   */
  getPlayerIdFromDbId(dbId: PlayerDbId): PNull<PlayerId>

  /**
   * @param playerId - The player ID
   * @param reason - The kick reason
   */
  kickPlayer(playerId: PlayerId, reason: string): void

  /**
   * Check if the block at a specific position is in a loaded chunk.
   *
   * @param x - X coordinate
   * @param y - Y coordinate
   * @param z - Z coordinate
   * @returns boolean
   */
  isBlockInLoadedChunk(x: number, y: number, z: number): boolean

  /**
   * Get the name of a block.
   *
   * @param x - could be an array [x, y, z]. If so, the other params shouldn't be passed.
   * @param y - Optional Y coordinate
   * @param z - Optional Z coordinate
   * @returns blockName - will be a name contained in blockMetadata.ts or 'Air'
   */
  getBlock(x: number | number[], y?: number, z?: number): BlockName

  /**
   * Used to get the block id at a specific position.
   * Intended only for use in hot code paths - default to getBlock for most use cases
   *
   * @param x - X coordinate
   * @param y - Y coordinate
   * @param z - Z coordinate
   * @returns The block ID
   */
  getBlockId(x: number, y: number, z: number): BlockId

  /**
   * Set a block. Valid names are those either contained in blockMetadata.ts or are 'Air'
   *
   * This function is optimised for setting broad swathes of blocks. For example, if you have a 50x50x50 area you need to turn to air, it will run performantly if you call this in double nested loops.
   *
   * @param x - Can be an array
   * @param y - Should be blockname if first param is array
   * @param z - Optional Z coordinate
   * @param blockName - Optional block name
   */
  setBlock(x: number | number[], y: number | BlockName, z?: number, blockName?: BlockName): void

  /**
   * Initiate a block change "by the world".
   * This ends up calling the onWorldChangeBlock and only makes the change if not prevented by game/plugins.
   * initiatorDbId is null if the change was initiated by the game code.
   *
   * @param initiatorDbId - The initiator database ID
   * @param x - X coordinate
   * @param y - Y coordinate
   * @param z - Z coordinate
   * @param blockName - The block name
   * @param extraInfo - Optional extra info
   * @returns "preventChange" if the change was prevented, "preventDrop" if the change was allowed but without dropping any items, and undefined if the change was allowed with an item drop
   */
  attemptWorldChangeBlock(initiatorDbId: PNull<PlayerDbId>, x: number, y: number, z: number, blockName: BlockName, extraInfo?: WorldBlockChangedInfo): "preventChange" | "preventDrop" | void

  /**
   * Returns whether a block is solid or not.
   * E.g. Grass block is solid, while water, ladder and water are not.
   * Will be true if the block is unloaded.
   *
   * @param x - X coordinate or array
   * @param y - Optional Y coordinate
   * @param z - Optional Z coordinate
   * @returns Whether the block is solid
   */
  getBlockSolidity(x: number | number[], y?: number, z?: number): boolean

  /**
   * Helper function that sets all blocks in a rectangle to a specific block.
   *
   * @param pos1 - array [x, y, z]
   * @param pos2 - array [x, y, z]
   * @param blockName - The block name
   */
  setBlockRect(pos1: number[], pos2: number[], blockName: BlockName): void

  /**
   * Create walls by providing two opposite corners of the cuboid
   *
   * @param pos1 - array [x, y, z]
   * @param pos2 - array [x, y, z]
   * @param blockName - The block name
   * @param hasFloor - Optional - Whether to include floor
   * @param hasCeiling - Optional - Whether to include ceiling
   */
  setBlockWalls(pos1: number[], pos2: number[], blockName: BlockName, hasFloor?: boolean, hasCeiling?: boolean): void

  /**
   * Only use this instead of getBlock if you REALLY need the performance (i.e. you are iterating over tens of thousands of blocks)
   * ReturnedObject.blockData is a 32x32x32 ndarray of block ids
   * (see https://www.npmjs.com/package/ndarray)
   * Each block id is a 16-bit number
   * The ndarray should only be read from, writing to it will result in desync between the server and client
   *
   * @param pos - The returned chunk contains pos
   * @returns null if the chunk is not loaded in a persisted world. ReturnedObject.blockData is an ndarray that can be accessed
   */
  getChunk(pos: number[]): PNull<GameChunk>

  /**
   * Only use chunk helpers if you REALLY need the performance (i.e. you are iterating over tens of thousands of blocks)
   * ReturnedObject.blockData is a 32x32x32 ndarray of air.
   * (see https://www.npmjs.com/package/ndarray)
   * Each block id is a 16-bit number
   *
   * @returns An empty chunk
   */
  getEmptyChunk(): GameChunk

  /**
   * Splits the block name by '|'. If no meta info, metaInfo is ''
   *
   * @param blockName - The block name
   * @returns The meta info
   */
  getMetaInfo(blockName: BlockName | null | undefined): ItemMetaInfo

  /**
   * Get the numeric id of a block used in the ndarrays returned from getChunk
   * I.e. chunk.blockData.set(x, y, z, api.blockNameToBlockId("Dirt"))
   * or chunk.blockData.get(x, y, z) === api.blockNameToBlockId("Dirt")
   *
   * @param blockName - The block name
   * @param allowInvalidBlock - Don't throw an error if the block name is invalid.
   * Defaults false. If true and name is invalid, returns null.
   * @returns The block ID or null
   */
  blockNameToBlockId(blockName: BlockName, allowInvalidBlock?: boolean): PNull<number>

  /**
   * Goes from block id to block name. The reverse of blockNameToBlockId
   *
   * @param blockId - The block ID
   * @returns The block name
   */
  blockIdToBlockName(blockId: BlockId): BlockName

  /**
   * Get the unique id of the chunk containing pos in the current map
   *
   * @param pos - The position
   * @returns The chunk ID
   */
  blockCoordToChunkId(pos: number[]): string

  /**
   * Get the co-ordinates of the block in the chunk with the lowest x, y, and z co-ordinates
   *
   * @param chunkId - The chunk ID
   * @returns The bottom-left coordinates
   */
  chunkIdToBotLeftCoord(chunkId: string): [number, number, number]

  /**
   * @deprecated - prefer using other UI elements
   * (this UI element hasn't been properly thought through in combination with other elements like killfeed, uirequests, etc)
   *
   * Send a player an icon in the top right corner
   *
   * @param playerId - The player ID
   * @param icon - Can be any icon from font-awesome.
   * @param text - The text to send.
   * @param opts - Can include keys duration, width, height, color, iconSizeMult.
   */
  sendTopRightHelper(playerId: PlayerId, icon: string, text: string, opts?: {
    duration?: number
    width?: number
    height?: number
    color?: string
    iconSizeMult?: number
    textAndIconColor?: string
    fontSize?: string
  }): void

  /**
   * Whether the player is on a mobile device or a computer.
   *
   * @param playerId - The player ID
   * @returns Whether the player is on mobile
   */
  isMobile(playerId: PlayerId): boolean

  /**
   * Create a dropped item.
   *
   * @param x - X coordinate
   * @param y - Y coordinate
   * @param z - Z coordinate
   * @param itemName - Name of the item. Valid names can be found in blockMetadata.ts and itemMetadata.ts
   * @param amount - The amount of the item to include in the drop - so when the player picks up the item drop, they get this many of the item.
   * @param mergeItems - Whether to merge the item into an nearby item of same type, if one exists. Defaults to false.
   * @param attributes - Attributes of the item being dropped
   * @param timeTillDespawn - Time till the item automatically despawns in milliseconds. Max of 5 mins.
   * @returns the id you can pass to setCantPickUpItem, or null if the item drop limit was reached
   */
  createItemDrop(x: number, y: number, z: number, itemName: string, amount?: PNull<number>, mergeItems?: boolean, attributes?: ItemAttributes, timeTillDespawn?: number): PNull<EntityId>

  /**
   * Prevent a player from picking up an item. itemId returned by createItemDrop
   *
   * @param playerId - The player ID
   * @param itemId - The item entity ID
   */
  setCantPickUpItem(playerId: PlayerId, itemId: EntityId): void

  /**
   * Delete an item drop by item drop entity ID
   *
   * @param itemId - The item entity ID
   */
  deleteItemDrop(itemId: EntityId): void

  /**
   * Get the metadata about a block or item before stats have been modified by any client options
   * (i.e. its entry in either blockMetadata.ts or nonBlockMetadata in itemMetadata.ts)
   *
   * @param itemName - The item name
   * @returns The initial item metadata
   */
  getInitialItemMetadata(itemName: string): Partial<BlockMetadataItem & NonBlockMetadataItem>

  /**
   * Get stat info about a block or item
   * Either based on a client option for a player: (e.g. `DirtTtb`)
   * or its entry in blockMetadata.ts or nonBlockMetadata in itemMetadata.ts if no client option is set.
   *
   * If null is passed for lifeformId, this is simply its entry in blockMetadata etc.
   *
   * @param lifeformId - The lifeform ID or null
   * @param itemName - The item name
   * @param stat - The stat name
   * @returns The stat value
   */
  getItemStat<K extends keyof AnyMetadataItem>(lifeformId: PNull<LifeformId>, itemName: string, stat: K): AnyMetadataItem[K]

  /**
   * Set the direction the player is looking.
   *
   * @param playerId - The player ID
   * @param direction - a vector of the direction to look, format [x, y, z]
   */
  setCameraDirection(playerId: PlayerId, direction: number[]): void

  /**
   * Set a player's opacity
   * A simple helper that calls setTargetedPlayerSettingForEveryone
   *
   * @param playerId - The player ID
   * @param opacity - The opacity value
   */
  setPlayerOpacity(playerId: PlayerId, opacity: number): void

  /**
   * Set the level of viewable opacity by one player on another player
   * A simple helper that calls setOtherEntitySetting
   *
   * @param playerIdWhoViewsOpacityPlayer - The player who sees that with opacity
   * @param playerIdOfOpacityPlayer - The player/player model who is given opacity
   * @param opacity - The opacity value
   */
  setPlayerOpacityForOnePlayer(playerIdWhoViewsOpacityPlayer: PlayerId, playerIdOfOpacityPlayer: PlayerId, opacity: number): void

  /**
   * Obtain Date.now() value saved at start of current game tick.
   * You can use Date.now() instead of api.now() if you prefer, both return the time in milliseconds.
   *
   * @returns The current time in milliseconds
   */
  now(): number

  /**
   * Check your game (and, optionally, a entity) is still valid and executing.
   * Useful if you're using async functions and await within your game.
   * If you use await/async or promises and do not check this, your game could have closed and then the rest of your
   * async code executes.
   *
   * @param entityId - Optional entity ID
   * @returns Whether the game/entity is still valid
   */
  checkValid(entityId?: PNull<EntityId>): boolean

  /**
   * Let a player change a block at a specific co-ordinate. Useful when client option canChange is false.
   * Overrides blockRect and blockType settings, so also useful when you have disallowed changing of a block type with setCantChangeBlockType.
   * Using this on 1000s of blocks will cause lag - if that is needed, find a way to use setCanChangeBlockType.
   *
   * @param playerId - The player ID
   * @param x - X coordinate
   * @param y - Y coordinate
   * @param z - Z coordinate
   */
  setCanChangeBlock(playerId: PlayerId, x: number, y: number, z: number): void

  /**
   * Prevents a player from changing a block at a specific co-ordinate. Useful when client option canChange is true.
   * Overrides blockRect and blockType settings, so also useful when you have allowed changing of a block type with setCantChangeBlockType.
   * Using this on 1000s of blocks will cause lag - if that is needed, find a way to use setCantChangeBlockType.
   *
   * @param playerId - The player ID
   * @param x - X coordinate
   * @param y - Y coordinate
   * @param z - Z coordinate
   */
  setCantChangeBlock(playerId: PlayerId, x: number, y: number, z: number): void

  /**
   * Lets a player Change a block type. Valid names are those contained within blockMetadata.ts and 'Air'
   * Less priority than cant change block pos/can change block rect
   *
   * @param playerId - The player ID
   * @param blockName - The block name
   */
  setCanChangeBlockType(playerId: PlayerId, blockName: BlockName): void

  /**
   * Stops a player from Changeing a block type. Valid names are those contained within blockMetadata.ts and 'Air'
   * Less priority than can change block pos/can change block rect
   *
   * @param playerId - The player ID
   * @param blockName - The block name
   */
  setCantChangeBlockType(playerId: PlayerId, blockName: BlockName): void

  /**
   * Remove any previous can/cant change block type settings for a player
   *
   * @param playerId - The player ID
   * @param blockName - The block name
   */
  resetCanChangeBlockType(playerId: PlayerId, blockName: BlockName): void

  /**
   * Make it so a player can Change blocks within two points. Coordinates are inclusive. E.g. if [0, 0, 0] is pos1
   * and [1, 1, 1] is pos2 then the 8 blocks contained within low and high will be able to be broken.
   * Overrides setCantChangeBlockType
   *
   * @param playerId - The player ID
   * @param pos1 - Arg as [x, y, z]
   * @param pos2 - Arg as [x, y, z]
   */
  setCanChangeBlockRect(playerId: PlayerId, pos1: number[], pos2: number[]): void

  /**
   * Make it so a player cant Change blocks within two points. Coordinates are inclusive. E.g. if [0, 0, 0] is pos1
   * and [1, 1, 1] is pos2 then the 8 blocks contained within pos1 and pos2 won't be able to be broken.
   * Overrides setCantChangeBlockType
   *
   * @param playerId - The player ID
   * @param pos1 - Arg as [x, y, z]
   * @param pos2 - Arg as [x, y, z]
   */
  setCantChangeBlockRect(playerId: PlayerId, pos1: number[], pos2: number[]): void

  /**
   * Remove any previous can/cant change block rect settings for a player
   *
   * @param playerId - The player ID
   * @param pos1 - Position 1
   * @param pos2 - Position 2
   */
  resetCanChangeBlockRect(playerId: PlayerId, pos1: number[], pos2: number[]): void

  /**
   * Allow a player to walk through a type of block. For blocks that are normally solid and not seethrough, the player will experience slight visual glitches while inside the block.
   *
   * @param playerId - The player ID
   * @param blockName - The block name
   * @param disable - If you've enabled a player to walk through a block and want to make the block solid for them again, pass this with true. Otherwise you only need to pass playerId and blockName
   */
  setWalkThroughType(playerId: PlayerId, blockName: BlockName, disable?: boolean): void

  /**
   * Allow a player to walk through (or not walk through) voxels that are located within a given rectangle.
   * For blocks that are normally solid and not seethrough, the player will experience slight visual glitches while inside the block.
   *
   * You could set both pos1 and pos2 to [0, 0, 0] to make only 0, 0, 0 walkthrough, for example.
   *
   * @param playerId - The player ID
   * @param pos1 - The one corner of the cuboid. Format [x, y, z]
   * @param pos2 - The top right corner of the cuboid. Format [x, y, z]
   * @param updateType - The type of update. Whether to make a rect solid, or able to be walked through.
   * Pass DEFAULT_WALK_THROUGH with a previously passed rect to disable any walkthrough setting for that rect.
   */
  setWalkThroughRect(playerId: PlayerId, pos1: number[], pos2: number[], updateType: WalkThroughType): void

  /**
   * Give a player an item and a certain amount of that item.
   * Returns the amount of item added to the users inventory.
   *
   * @param playerId - The player ID
   * @param itemName - The item name
   * @param itemAmount - Optional item amount
   * @param attributes - An optional object for certain types of item. For guns this can contain the shotsLeft field which is the amount of ammo the gun currently has.
   * @returns The amount of item added
   */
  giveItem(playerId: PlayerId, itemName: string, itemAmount?: number, attributes?: ItemAttributes): number

  /**
   * Whether the player has space in their inventory to get new blocks
   *
   * @param playerId - The player ID
   * @returns Whether inventory is full
   */
  inventoryIsFull(playerId: PlayerId): boolean

  /**
   * Put an item in a specific index. Default hotbar is indexes 0-9
   *
   * @param playerId - The player ID
   * @param itemSlotIndex - 0-indexed
   * @param itemName - Can be 'Air', in which case itemAmount will be ignored and the slot will be cleared.
   * @param itemAmount - -1 for infinity. Should not be set, or null, for items that are not stackable.
   * @param attributes - An optional object for certain types of item. For guns this can contain the shotsLeft field which is the amount of ammo the gun currently has.
   * @param tellClient - whether to tell client about it - results in desync between client and server if client doesnt locally perform the same action
   */
  setItemSlot(playerId: PlayerId, itemSlotIndex: number, itemName: string, itemAmount?: PNull<number>, attributes?: ItemAttributes, tellClient?: boolean): void

  /**
   * Remove an amount of item from a player's inventory
   *
   * @param playerId - The player ID
   * @param itemName - The item name
   * @param amount - The amount to remove
   */
  removeItemName(playerId: PlayerId, itemName: string, amount: number): void

  /**
   * Get the item at a specific index
   * Returns null if there is no item at that index
   * If there is an item, return an object of the format { name: string; amount: PNull<number>; attributes: ItemAttributes; }
   *
   * @param playerId - The player ID
   * @param itemSlotIndex - The slot index
   * @returns The item or null
   */
  getItemSlot(playerId: PlayerId, itemSlotIndex: number): PNull<InvenItem>

  /**
   * Whether a player has an item
   *
   * @param playerId - The player ID
   * @param itemName - The item name
   * @returns bool
   */
  hasItem(playerId: PlayerId, itemName: string): boolean

  /**
   * The amount of an itemName a player has.
   * Returns 0 if the player has none, and a negative number if infinite.
   *
   * @param playerId - The player ID
   * @param itemName - The item name
   * @returns number
   */
  getInventoryItemAmount(playerId: PlayerId, itemName: string): number

  /**
   * Clear the players inventory
   *
   * @param playerId - The player ID
   */
  clearInventory(playerId: PlayerId): void

  /**
   * Force the player to have the ith inventory slot selected. E.g. newI 0 makes the player have the 0th inventory slot selected
   *
   * @param playerId - The player ID
   * @param newI - integer from 0-9
   */
  setSelectedInventorySlotI(playerId: PlayerId, newI: number): void

  /**
   * Get a player's currently selected inventory slot
   *
   * @param playerId - The player ID
   * @returns The selected slot index
   */
  getSelectedInventorySlotI(playerId: PlayerId): number

  /**
   * Get the currently held item of a player
   * Returns null if no item is being held
   * If an item is held, return an object of the format {name: itemName, amount: amountOfItem}
   *
   * @param playerId - The player ID
   * @returns The held item or null
   */
  getHeldItem(playerId: PlayerId): PNull<InvenItem>

  /**
   * Get the amount of free slots in a player's inventory.
   *
   * @param playerId - The player ID
   * @returns number
   */
  getInventoryFreeSlotCount(playerId: PlayerId): number

  /**
   * Checks if a player is able to open a chest at a given location,
   * as per the rules laid out by the "onPlayerAttemptOpenChest" game callback.
   * Returns true if the player can open the chest, false if they cannot, and void if the chest does not exist.
   *
   * @param playerId - The player ID
   * @param chestX - Chest X coordinate
   * @param chestY - Chest Y coordinate
   * @param chestZ - Chest Z coordinate
   * @returns Whether the chest can be opened or null
   */
  canOpenStandardChest(playerId: PlayerId, chestX: number, chestY: number, chestZ: number): PNull<boolean>

  /**
   * Give a standard chest an item and a certain amount of that item.
   * Returns the amount of item added to the chest.
   *
   * @param chestPos - The chest position
   * @param itemName - The item name
   * @param itemAmount - Optional item amount
   * @param playerId - The player who is interacting with the chest.
   * @param attributes - An optional object for certain types of item. For guns this can contain the shotsLeft field which is the amount of ammo the gun currently has.
   * @returns The amount of item added
   */
  giveStandardChestItem(chestPos: number[], itemName: string, itemAmount?: number, playerId?: PlayerId, attributes?: ItemAttributes): number

  /**
   * Get the amount of free slots in a standard chest
   * Returns null for non-chests
   *
   * @param chestPos - The chest position
   * @returns number
   */
  getStandardChestFreeSlotCount(chestPos: number[]): PNull<number>

  /**
   * The amount of an itemName a standard chest has.
   * Returns 0 if the standard chest has none, and a negative number if infinite.
   *
   * @param chestPos - The chest position
   * @param itemName - The item name
   * @returns number
   */
  getStandardChestItemAmount(chestPos: number[], itemName: string): number

  /**
   * Get the item at a chest slot. Null if empty otherwise format {name: itemName, amount: amountOfItem}
   *
   * @param chestPos - The chest position
   * @param idx - The slot index
   * @returns The item or null
   */
  getStandardChestItemSlot(chestPos: number[], idx: number): PNull<InvenItem>

  /**
   * Get all the items from a standard chest in order. Use this instead of repetitive calls to getStandardChestItemSlot
   *
   * @param chestPos - The chest position
   * @returns Array of items
   */
  getStandardChestItems(chestPos: number[]): PNull<InvenItem>[]

  /**
   * @param chestPos - The chest position
   * @param idx - 0-indexed
   * @param itemName - Can be 'Air', in which case itemAmount will be ignored and the slot will be cleared.
   * @param itemAmount - -1 for infinity. Should not be set, or null, for items that are not stackable.
   * @param playerId - The player who is interacting with the chest.
   * @param attributes - An optional object for certain types of item. For guns this can contain the shotsLeft field which is the amount of ammo the gun currently has.
   */
  setStandardChestItemSlot(chestPos: number[], idx: number, itemName: string, itemAmount?: number, playerId?: PlayerId, attributes?: ItemAttributes): void

  /**
   * Get the item in a player's moonstone chest slot. Null if empty
   *
   * Moonstone chests are a type of chest where a player accesses the same contents no matter the location of the moonstone chest
   *
   * @param playerId - The player ID
   * @param idx - The slot index
   * @returns The item or null
   */
  getMoonstoneChestItemSlot(playerId: PlayerId, idx: number): PNull<InvenItem>

  /**
   * Get all the items from a moonstone chest in order. Use this instead of repetitive calls to getMoonstoneChestItemSlot
   *
   * Moonstone chests are a type of chest where a player accesses the same contents no matter the location of the moonstone chest
   *
   * @param playerId - The player ID
   * @returns Array of items
   */
  getMoonstoneChestItems(playerId: PlayerId): PNull<InvenItem>[]

  /**
   * Moonstone chests are a type of chest where a player accesses the same contents no matter the location of the moonstone chest
   *
   * @param playerId - The player ID
   * @param idx - 0-indexed
   * @param itemName - Can be 'Air', in which case itemAmount will be ignored and the slot will be cleared.
   * @param itemAmount - -1 for infinity. Should not be set, or null, for items that are not stackable.
   * @param metadata - An optional object for certain types of item. For guns this can contain the shotsLeft field which is the amount of ammo the gun currently has.
   */
  setMoonstoneChestItemSlot(playerId: PlayerId, idx: number, itemName: string, itemAmount?: number, metadata?: ItemAttributes): void

  /**
   * Store data about a block in a performant manner. Data is cleared when block changes.
   * E.g. chest
   * Works well with blocks marked tickable (e.g. wheat)
   *
   * @param x - X coordinate
   * @param y - Y coordinate
   * @param z - Z coordinate
   * @param data - The data object
   */
  setBlockData(x: number, y: number, z: number, data: object): void

  /**
   * Get stored data about a block in a performant manner. Data is cleared when block changes.
   * E.g. chest
   * Works well with blocks marked tickable (e.g. wheat)
   *
   * @param x - X coordinate
   * @param y - Y coordinate
   * @param z - Z coordinate
   * @returns The block data
   */
  getBlockData(x: number, y: number, z: number): any

  /**
   * Get the name of the lobby this game is running in.
   *
   * @returns The lobby name or null
   */
  getLobbyName(): PNull<string>

  /**
   * Integer lobby names are public
   *
   * @returns boolean
   */
  isPublicLobby(): boolean

  /**
   * Returns if the current lobby the game is running in is special - e.g. a discord guild or dm, or simply a standard lobby
   *
   * @returns The lobby type
   */
  getLobbyType(): LobbyType

  /**
   * Update the progress bar in the bottom right corner.
   * Can be queued.
   *
   * @param playerId - The player ID
   * @param toFraction - The fraction of the progress bar you want to be filled up.
   * @param toDuration - The time it takes for the bar to reach the given toFraction in ms.
   * If this is too low and you queue multiple updates, this toFraction could be skipped. Treat 200ms as a minimum.
   */
  progressBarUpdate(playerId: PlayerId, toFraction: number, toDuration?: number): void

  /**
   * This will initiate the MiddleScreenBar, starting at empty and filling up to full over the given duration.
   * Good to represent cooldowns (eg gun reload) or charged items (eg crossbow)
   *
   * @param playerId - The player ID
   * @param duration - ms over which the MiddleScreenBar fills up
   * @param chargeExpiresAutomatically - Defaults to true. If true, the bar will disappear upon reaching full. If false, the bar will remain at full until hidden with removeMiddleScreenBar
   * @param horizontalBarRemOffset - Offset the bar left or right (in css unit - rem)
   */
  initiateMiddleScreenBar(playerId: PlayerId, duration: number, chargeExpiresAutomatically?: boolean, horizontalBarRemOffset?: number): void

  /**
   * If there is any current middle screen bar running, this will hide it
   *
   * @param playerId - The player ID
   */
  removeMiddleScreenBar(playerId: PlayerId): void

  /**
   * Edit the crafting recipes for a player
   *
   * @param playerId - The player ID
   * @param itemName - The item name
   * @param recipesForItem - The recipes
   */
  editItemCraftingRecipes(playerId: PlayerId, itemName: ItemName, recipesForItem: RecipesForItem): void

  /**
   * Reset the crafting recipes for a given back to its original bloxd state
   *
   * @param playerId - The player ID
   * @param itemName - Resets all crafting recipes for the given player if null, otherwise resets the crafting recipes for the given item.
   */
  resetItemCraftingRecipes(playerId: PlayerId, itemName: PNull<string>): void

  /**
   * Removes crafting recipes
   *
   * @param playerId - The player ID
   * @param itemName - Removes all crafting recipes for the given player if null, otherwise removes the crafting recipes for the given item.
   */
  removeItemCraftingRecipes(playerId: PlayerId, itemName: PNull<string>): void

  /**
   * Check if a position is within a cubic rectangle
   *
   * @param coordsToCheck - Coordinates to check
   * @param pos1 - position of one corner
   * @param pos2 - position of opposite corner
   * @param addOneToMax - Optional flag
   * @returns Whether the position is inside the rectangle
   */
  isInsideRect(coordsToCheck: number[], pos1: number[], pos2: number[], addOneToMax?: boolean): boolean

  /**
   * Get the entities in the rect between [minX, minY, minZ] and [maxX, maxY, maxZ]
   *
   * @param minCoords - Minimum coordinates
   * @param maxCoords - Maximum coordinates
   * @returns Array of entity IDs
   */
  getEntitiesInRect(minCoords: number[], maxCoords: number[]): EntityId[]

  /**
   * @param entityId - The entity ID
   * @returns The entity type
   */
  getEntityType(entityId: EntityId): EntityType

  /**
   * Create a mob herd. A mob herd represents a collection of mobs that move together.
   *
   * @returns The mob herd ID
   */
  createMobHerd(): MobHerdId

  /**
   * Try to spawn a mob into the world at a given position. Returns null on failure.
   * WARNING: Either the "onPlayerAttemptSpawnMob" or the "onWorldAttemptSpawnMob" game callback will be called
   * depending on whether "spawnerId" is provided. Calling this function inside those callbacks risks infinite recursion.
   *
   * @param mobType - The mob type
   * @param x - X coordinate
   * @param y - Y coordinate
   * @param z - Z coordinate
   * @param opts - Optional spawn options
   * @returns null if the mob could not be spawned.
   * This can happen when there are too many mobs in the world for the current number
   * of players in the lobby, or if the area is protected e.g. by spawn area protection.
   */
  attemptSpawnMob<TMobType extends MobType>(mobType: TMobType, x: number, y: number, z: number, opts?: Partial<{
    mobHerdId: MobHerdId
    spawnerId: PlayerId
    mobDbId: MobDbId
    name: string
    playSoundOnSpawn: boolean
    variation: MobVariation<TMobType>
    physicsOpts: Partial<{
      width: number
      height: number
    }>
  }>): PNull<MobId>

  /**
   * Dispose of a mob's state and remove them from the world without triggering "on death" flows.
   * Always succeeds.
   *
   * @param mobId - The mob ID
   */
  despawnMob(mobId: MobId): void

  /**
   * Returns the current default value for a mob setting.
   *
   * @param mobType - The mob type
   * @param setting - The setting name
   * @returns The default setting value
   */
  getDefaultMobSetting<TMobType extends MobType, TMobSetting extends keyof MobSettings<TMobType>>(mobType: TMobType, setting: TMobSetting): MobSettings<TMobType>[TMobSetting]

  /**
   * Set the default value for a mob setting.
   *
   * @param mobType - The mob type
   * @param setting - The setting name
   * @param value - The setting value
   */
  setDefaultMobSetting<TMobType extends MobType, TMobSetting extends keyof MobSettings<TMobType>>(mobType: TMobType, setting: TMobSetting, value: MobSettings<TMobType>[TMobSetting]): void

  /**
   * Get the current value of a mob setting for a specific mob.
   *
   * @param mobId - The mob ID
   * @param setting - The setting name
   * @param returnDefaultIfNotOverriden - If true, return the default setting if not overridden.
   * @returns The setting value
   */
  getMobSetting<TMobSetting extends keyof MobSettings<MobType>>(mobId: MobId, setting: TMobSetting, returnDefaultIfNotOverriden?: boolean): MobSettings<MobType>[TMobSetting]

  /**
   * Set the current value of a mob setting for a specific mob.
   *
   * @param mobId - The mob ID
   * @param setting - The setting name
   * @param value - The setting value
   */
  setMobSetting<TMobSetting extends keyof MobSettings<MobType>>(mobId: MobId, setting: TMobSetting, value: MobSettings<MobType>[TMobSetting]): void

  /**
   * Get the number of mobs in the world.
   *
   * @returns The number of mobs
   */
  getNumMobs(): number

  /**
   * Get the mob IDs of all mobs in the world.
   *
   * @returns Array of mob IDs
   */
  getMobIds(): MobId[]

  /**
   * Apply an impulse to an entity
   *
   * @param eId - The entity ID
   * @param xImpulse - X impulse
   * @param yImpulse - Y impulse
   * @param zImpulse - Z impulse
   */
  applyImpulse(eId: EntityId, xImpulse: number, yImpulse: number, zImpulse: number): void

  /**
   * Get the velocity of an entity
   * Will return [0, 0, 0] if the entity doesn't have a physics body
   *
   * @param eId - The entity ID
   * @returns The velocity as [x, y, z]
   */
  getVelocity(eId: EntityId): [number, number, number]

  /**
   * Set the velocity of an entity
   *
   * @param eId - The entity ID
   * @param x - X velocity
   * @param y - Y velocity
   * @param z - Z velocity
   */
  setVelocity(eId: EntityId, x: number, y: number, z: number): void

  /**
   * Set the heading for a server-auth entity.
   *
   * @param entityId - The entity ID
   * @param newHeading - The new heading
   */
  setEntityHeading(entityId: EntityId, newHeading: number): void

  /**
   * Set the amount of an item in an item entity
   *
   * @param itemId - The item entity ID
   * @param newAmount - The new amount
   */
  setItemAmount(itemId: EntityId, newAmount: number): void

  /**
   * Update the max players and soft max players matchmaking will use
   *
   * softMaxPlayers is the number of players that matchmaking will route to using "Quick Play".
   * Once the softMaxPlayers limit is reached, this lobby can only be joined by requesting the lobby name or joining a friend.
   *
   * maxPlayers is the absolute maximum: a lobby will not have more players than this.
   * Tip: softMaxPlayers should be around 90% of maxPlayers
   *
   * WARNING: This change is not immediate, as it takes a while for matchmaking to find out.
   * Also, this will not kick players out of the lobby if set to a lower value than the current player count.
   *
   * @param softMaxPlayers - Soft maximum players
   * @param maxPlayers - Maximum players
   */
  setMaxPlayers(softMaxPlayers: number, maxPlayers: number): void

  /**
   * Show a message over the shop in the same place that a shop item's onBoughtMessage is shown.
   * Displays for a couple seconds before disappearing
   * Use case is to show a dynamic message when player buys an item
   *
   * @param playerId - The player ID
   * @param info - The info message
   */
  sendOverShopInfo(playerId: PlayerId, info: string | CustomTextStyling): void

  /**
   * Open the shop UI for a player
   *
   * @param playerId - The player ID
   * @param toggle - Whether to close the shop if it's already open
   * @param forceCategory - If set, will change the shop to this category
   */
  openShop(playerId: PlayerId, toggle?: boolean, forceCategory?: string): void

  /**
   * Apply an effect to a lifeform.
   * Can be an inbuilt effect E.g. "Speed" (speed boost), "Damage" (damage boost).
   * For inbuilt just pass the name of the effect and the functionality is handled in-engine.
   * For custom effect, you pass customEffectInfo. The icon can be an icon from "IngameIcons.ts" or a bloxd item name.
   * The custom effect onEndCb is an optional helper within which you can undo the effect you applied.
   * Note that onEndCb will not work for press to code boards, code blocks or world code.
   *
   * @param lifeformId - The lifeform ID
   * @param effectName - The effect name
   * @param duration - The duration or null
   * @param customEffectInfo - Custom effect info
   */
  applyEffect(lifeformId: LifeformId, effectName: string, duration: number | null, customEffectInfo?: { icon?: IngameIconName | ItemName; onEndCb?: () => void; displayName?: string | TranslatedText } & Partial<InbuiltEffectInfo>): void

  /**
   * Get all the effects currently applied to a lifeform.
   *
   * @param lifeformId - The lifeform ID
   * @returns Array of effect names
   */
  getEffects(lifeformId: LifeformId): string[]

  /**
   * Remove an effect from a lifeform.
   *
   * @param lifeformId - The lifeform ID
   * @param name - The effect name
   */
  removeEffect(lifeformId: LifeformId, name: string): void

  /**
   * Change a part of a player's skin
   *
   * @param playerId - Player to change
   * @param cosmeticType - Type of cosmetic
   * @param cosmeticName - Chosen cosmetic, will be made lowercase automatically
   */
  changePlayerIntoSkin(playerId: PlayerId, cosmeticType: CosmeticType, cosmeticName: CosmeticName): void

  /**
   * Remove gamemode-applied skin from a player
   *
   * @param playerId - The player ID
   */
  removeAppliedSkin(playerId: PlayerId): void

  /**
   * Scale node of a player's mesh by 3d vector.
   * State from prior calls to this api is lost so if you want to have multiple nodes scaled, pass in all the scales at once.
   *
   * @param playerId - The player ID
   * @param nodeScales - The node scales map
   */
  scalePlayerMeshNodes(playerId: PlayerId, nodeScales: EntityMeshScalingMap): void

  /**
   * Attach/detach mesh instances to/from an entity
   *
   * @param eId - The entity ID
   * @param node - node to attach to
   * @param type - if null, detaches mesh from this node
   * @param opts - Optional mesh options
   * @param offset - Optional offset
   * @param rotation - Optional rotation
   */
  updateEntityNodeMeshAttachment<MeshType extends keyof MeshEntityOpts>(eId: EntityId, node: EntityNamedNode, type: PNull<MeshType>, opts?: MeshEntityOpts[MeshType], offset?: [number, number, number], rotation?: [number, number, number]): void

  /**
   * Set the pose of the player
   *
   * @param playerId - The player ID
   * @param pose - The pose
   * @param poseOffset - Optional pose offset
   */
  setPlayerPose(playerId: PlayerId, pose: PlayerPose, poseOffset?: [number, number, number]): void

  /**
   * Set physics state of player (vehicle type and tier)
   *
   * @param playerId - The player ID
   * @param physicsState - The physics state data
   */
  setPlayerPhysicsState(playerId: PlayerId, physicsState: PlayerPhysicsStateData): void

  /**
   * Get physics state for player
   *
   * @param playerId - The player ID
   * @returns The physics state data
   */
  getPlayerPhysicsState(playerId: PlayerId): PlayerPhysicsStateData

  /**
   * Add following entity to player
   *
   * @param playerId - The player ID
   * @param eId - The entity ID
   * @param offset - Optional offset
   */
  addFollowingEntityToPlayer(playerId: PlayerId, eId: EntityId, offset?: number[]): void

  /**
   * Remove following entity from player
   *
   * @param playerId - The player ID
   * @param entityEId - The entity ID
   */
  removeFollowingEntityFromPlayer(playerId: PlayerId, entityEId: EntityId): void

  /**
   * Set camera zoom for a player
   *
   * @param playerId - The player ID
   * @param zoom - The zoom level
   */
  setCameraZoom(playerId: PlayerId, zoom: number): void

  /**
   * @param playerId - hears the sound
   * @param soundName - Can also be a prefix. If so, a random sound with that prefix will be played
   * @param volume - 0-1. If it's too quiet and volume is 1, normalise your sound in audacity
   * @param rate - The speed of playback. Also affects pitch. 0.5-4. Lower playback = lower pitch
   * Good for varying the sound. E.g. item pickup sound has a random rate between 1 and 1.5.
   * @param posSettings - Optional position settings
   */
  playSound(playerId: PlayerId, soundName: SoundName, volume: number, rate: number, posSettings?: {
    playerIdOrPos: PlayerId | number[]
    maxHearDist?: number
    refDistance?: number
  }): void

  /**
   * See documentation for api.playSound
   *
   * @param soundName - The sound name
   * @param volume - The volume
   * @param rate - The rate
   * @param posSettings - Optional position settings
   * @param exceptPlayerId - Optional player ID to exclude
   */
  broadcastSound(soundName: SoundName, volume: number, rate: number, posSettings?: {
    playerIdOrPos: PlayerId | number[]
    maxHearDist?: number
    refDistance?: number
  }, exceptPlayerId?: PlayerId): void

  /**
   * See documentation for api.playSound
   *
   * @param soundName - The sound name
   * @param volume - The volume
   * @param rate - The rate
   * @param posSettings - Optional position settings
   * @param predictedBy - Optional player ID
   */
  playClientPredictedSound(soundName: SoundName, volume: number, rate: number, posSettings?: {
    playerIdOrPos: PlayerId | number[]
    maxHearDist?: number
    refDistance?: number
  }, predictedBy?: PlayerId): void

  /**
   * @param eId - The entity ID
   * @param explosionType - The explosion type
   * @param knockbackFactor - The knockback factor
   * @param explosionRadius - The explosion radius
   * @param explosionPos - The explosion position
   * @param ignoreProjectiles - Whether to ignore projectiles
   * @returns The explosion force result
   */
  calcExplosionForce(eId: EntityId, explosionType: ExplosionType, knockbackFactor: number, explosionRadius: number, explosionPos: number[], ignoreProjectiles: boolean): { force: [number, number, number]; forceFrac: number; }

  /**
   * Get the position of a player's target block and the block adjacent to it (e.g. where a block would be placed)
   *
   * Note: This position is a tick ahead of the client's block target info (noa.targetedBlock),
   * since the client updates the blocktarget before the entities tick (and since it uses the renderposition of the camera)
   *
   * This normally doesn't matter but if you are client predicting something based on noa.targetedBlock
   * (currently only applicable to in-engine code), you should not verify using this
   *
   * @param playerId - The player ID
   * @returns The target info
   */
  getPlayerTargetInfo(playerId: PlayerId): { position: [number, number, number]; normal: [number, number, number]; adjacent: [number, number, number] }

  /**
   * Get the position of a player's camera and the direction (both in Euclidean and spherical coordinates) they are attempting to use an item.
   * The camPos has the same limitations described in getPlayerTargetInfo
   *
   * @param playerId - The player ID
   * @returns The facing info
   */
  getPlayerFacingInfo(playerId: PlayerId): { camPos: [number, number, number]; dir: [number, number, number]; angleDir: AngleDir; moveHeading: number }

  /**
   * Raycast for a block in the world.
   * Given a position and a direction, find the first block that the "ray" hits.
   *
   * @param fromPos - The starting position
   * @param dirVec - The direction vector
   * @returns The raycast result
   */
  raycastForBlock(fromPos: number[], dirVec: number[]): BlockRaycastResult

  /**
   * Check whether a player is crouching
   *
   * @param playerId - The player ID
   * @returns Whether the player is crouching
   */
  isPlayerCrouching(playerId: PlayerId): boolean

  /**
   * Get the aura info for a player
   *
   * @param playerId - The player ID
   * @returns The aura info
   */
  getAuraInfo(playerId: PlayerId): { level: number; totalAura: number; auraPerLevel: number }

  /**
   * Sets the total aura for a player. Will not go over max level or under 0
   *
   * @param playerId - The player ID
   * @param totalAura - The total aura
   */
  setTotalAura(playerId: PlayerId, totalAura: number): void

  /**
   * Set the aura level for a player - shortcut for setTotalAura(level * auraPerLevel)
   *
   * @param playerId - The player ID
   * @param level - The aura level
   */
  setAuraLevel(playerId: PlayerId, level: number): void

  /**
   * Add (or remove if negative) aura to a player. Will not go over max level or under 0
   *
   * @param playerId - The player ID
   * @param auraDiff - The aura difference
   * @returns The actual change in aura
   */
  applyAuraChange(playerId: PlayerId, auraDiff: number): number

  /**
   * Print and debug messages. Does the same thing as console.log.
   *
   * @param args - Any number of arguments to log
   */
  log(...args: any[]): void

  /**
   * Set a default value to be returned by your callback code if it throws an error.
   *
   * @param callbackName - The callback name
   * @param defaultValue - The default value
   */
  setCallbackValueFallback(callbackName: string, defaultValue: any): void
}

// ============================================================================
// Global Callbacks
// ============================================================================
// Documentation: https://github.com/Bloxdy/code-api/blob/main/CALLBACKS.md
// ============================================================================

/**
 * Called every tick, 20 times per second
 */
var tick: (ms: number) => void

/**
 * Called when the lobby is shutting down
 */
var onClose: (serverIsShuttingDown: boolean) => void

/**
 * Called when a player joins the lobby
 */
var onPlayerJoin: (playerId: PlayerId, fromGameReset: boolean) => void

/**
 * Called when a player leaves the lobby
 */
var onPlayerLeave: (playerId: PlayerId, serverIsShuttingDown: boolean) => void

/**
 * Called when a player jumps
 */
var onPlayerJump: (playerId: PlayerId) => void

/**
 * Called when a player requests to respawn.
 * Optionally return the respawn location. Defaults to [0, 0, 0].
 * Return true to handle yourself (good for async,
 * but be careful that the player isn't at the place they died,
 * as they could pick up their old items or hit the player they were fighting).
 */
var onRespawnRequest: (playerId: PlayerId) => number[] | true | void

/**
 * Called when a player sends a command
 */
var playerCommand: (playerId: PlayerId, command: string) => boolean

/**
 * Called when a player sends a chat message
 * Return false or null to prevent the broadcast of the message.
 * Return a string or CustomTextStyling to add a prefix to message.
 * Return for most flexibility: an object where keys are playerIds -
 * the value for a playerId being false means that player won't receive the message.
 * Otherwise playerId values should be an object with (optional) keys
 * prefixContent and chatContent to modify the prefix and the chat.
 */
var onPlayerChat: (playerId: PlayerId, chatMessage: string, channelName?: string) => boolean | null | string | CustomTextStyling | Record<PlayerId, false | { prefixContent?: string | CustomTextStyling; chatContent?: string | CustomTextStyling }>

/**
 * Called when a player changes a block
 * Return "preventChange" to prevent the change.
 * If player places block, fromBlock will be Air (and toBlock the block).
 * If a player breaks a block, toBlock will be Air.
 * Return "preventDrop" to prevent a block item from dropping.
 * Return an array to set the dropped item position.
 */
var onPlayerChangeBlock: (playerId: PlayerId, x: number, y: number, z: number, fromBlock: BlockName, toBlock: BlockName, droppedItem: BlockName | null, fromBlockInfo: MultiBlockInfo, toBlockInfo: MultiBlockInfo) => "preventChange" | "preventDrop" | number[] | void

/**
 * Called when a player drops an item
 * Return "preventDrop" to prevent the player from dropping the item at all.
 * Return "allowButNoDroppedItemCreated" to allow discarding items without dropping them.
 */
var onPlayerDropItem: (playerId: PlayerId, x: number, y: number, z: number, itemName: ItemName, itemAmount: number, fromIdx: number) => "preventDrop" | "allowButNoDroppedItemCreated" | void

/**
 * Called when a player picks up an item
 */
var onPlayerPickedUpItem: (playerId: PlayerId, itemName: string, itemAmount: number) => void

/**
 * Called when a player selects a different inventory slot.
 * This will be called eventually when you have already set the slot using
 * api.setSelectedInventorySlotI so be careful not to cause an infinite loop doing this.
 */
var onPlayerSelectInventorySlot: (playerId: PlayerId, slotIndex: number) => void

/**
 * Called when a player stands on a block
 */
var onBlockStand: (playerId: PlayerId, x: number, y: number, z: number, blockName: BlockName) => void

/**
 * Called when a player attempts to craft an item
 * Return "preventCraft" to prevent a craft from happening
 */
var onPlayerAttemptCraft: (playerId: PlayerId, itemName: string, craftingIdx: number, craftTimes: number) => "preventCraft" | void

/**
 * Called when a player crafts an item
 */
var onPlayerCraft: (playerId: PlayerId, itemName: string, craftingIdx: number, recipe: RecipesForItem[number], craftTimes: number) => void

/**
 * Called when a player attempts to open a chest
 * Return "preventOpen" to prevent the player from opening the chest
 */
var onPlayerAttemptOpenChest: (playerId: PlayerId, x: number, y: number, z: number, isMoonstoneChest: boolean, isIronChest: boolean) => "preventOpen" | void

/**
 * Called when a player opens a chest
 */
var onPlayerOpenedChest: (playerId: PlayerId, x: number, y: number, z: number, isMoonstoneChest: boolean, isIronChest: boolean) => void

/**
 * Called when a player moves an item out of their inventory
 * Return "preventChange" to prevent the movement
 */
var onPlayerMoveItemOutOfInventory: (playerId: PlayerId, itemName: string, itemAmount: number, fromIdx: number, movementType: string) => "preventChange" | void

/**
 * Called for all types of inventory item movement.
 * Certain methods of moving item can result in splitting a stack
 * into multiple slots. (e.g. shift-click).
 * toStartIdx and toEndIdx provide the min and max idxs moved into.
 * Return "preventChange" to prevent item movement.
 */
var onPlayerMoveInvenItem: (playerId: PlayerId, fromIdx: number, toStartIdx: number, toEndIdx: number, amt: number) => "preventChange" | void

/**
 * Called when a player moves an item into an index within a range of inventory slots
 * Return "preventChange" to prevent the movement
 */
var onPlayerMoveItemIntoIdxs: (playerId: PlayerId, start: number, end: number, moveIdx: number, itemAmount: number) => "preventChange" | void

/**
 * Return "preventChange" to prevent the swap
 */
var onPlayerSwapInvenSlots: (playerId: PlayerId, i: number, j: number) => "preventChange" | void

/**
 * Return "preventChange" to prevent the movement
 */
var onPlayerMoveInvenItemWithAmt: (playerId: PlayerId, i: number, j: number, amt: number) => "preventChange" | void

/**
 * Called when player alt actions (right click on pc).
 * The co-ordinates will be undefined if there is no targeted block (and block will be "Air")
 * Some actions can be prevented by returning "preventAction",
 * but this may not work as well for certain actions which the game client predicts to succeed -
 * test it to see if it works for your use case, feel free to report any broken ones.
 */
var onPlayerAttemptAltAction: (playerId: PlayerId, x: number | undefined, y: number | undefined, z: number | undefined, block: BlockName, targetEId: EntityId | null) => "preventAction" | void

/**
 * Called when player completes an alt action (right click on pc).
 * The co-ordinates will be undefined if there is no targeted block (and block will be "Air")
 */
var onPlayerAltAction: (playerId: PlayerId, x: number | undefined, y: number | undefined, z: number | undefined, block: BlockName, targetEId: EntityId | null) => void

/**
 * Called when a player clicks
 * Don't have important functionality depending on wasAltClick,
 * as it'll always be false for touchscreen players.
 */
var onPlayerClick: (playerId: PlayerId, wasAltClick: boolean) => void

/**
 * Called when a client option is updated
 */
var onClientOptionUpdated: (playerId: PlayerId, option: ClientOption, value: any) => void

/**
 * Called when a mob setting is updated
 */
var onMobSettingUpdated: (mobId: MobId, setting: TMobSetting, value: any) => void

/**
 * Called when a player's inventory is updated
 */
var onInventoryUpdated: (playerId: PlayerId) => void

/**
 * Called when a chest is updated by a player
 * x, y, z, will be null if isMoonstoneChest is true
 */
var onChestUpdated: (initiatorEId: PlayerId, isMoonstoneChest: boolean, x: number | null, y: number | null, z: number | null) => void

/**
 * Called when a block is changed in the world
 * initiatorDbId is null if updated by game code e.g. when a sapling grows
 * Return "preventChange" to prevent change
 * Return "preventDrop" to prevent a block item from dropping
 */
var onWorldChangeBlock: (x: number, y: number, z: number, fromBlock: BlockName, toBlock: BlockName, initiatorDbId: string | null, extraInfo: WorldBlockChangedInfo) => "preventChange" | "preventDrop" | void

/**
 * Called when a mesh entity is created
 */
var onCreateBloxdMeshEntity: (eId: EntityId, type: string) => void

/**
 * Called when a entity collides with another entity
 */
var onEntityCollision: (eId: EntityId, otherEId: EntityId) => void

/**
 * Called when a player attempts to spawn a mob, e.g. using a spawn orb.
 * Return "preventSpawn" to prevent the mob from spawning.
 */
var onPlayerAttemptSpawnMob: (playerId: PlayerId, mobType: MobType, x: number, y: number, z: number) => "preventSpawn" | void

/**
 * Called when the world attempts to spawn a mob.
 * Return "preventSpawn" to prevent the mob from spawning.
 */
var onWorldAttemptSpawnMob: (mobType: MobType, x: number, y: number, z: number) => "preventSpawn" | void

/**
 * Called when a mob is spawned by a player
 */
var onPlayerSpawnMob: (playerId: PlayerId, mobId: MobId, mobType: MobType, x: number, y: number, z: number, mobHerdId: MobHerdId, playSoundOnSpawn: boolean) => void

/**
 * Called when a mob is spawned by the world
 */
var onWorldSpawnMob: (mobId: MobId, mobType: MobType, x: number, y: number, z: number, mobHerdId: MobHerdId, playSoundOnSpawn: boolean) => void

/**
 * Called when a mob is despawned by the world.
 * Return "preventDespawn" to prevent the mob from despawning.
 */
var onWorldAttemptDespawnMob: (mobId: MobId) => "preventDespawn" | void

/**
 * Called when a mob is despawned
 */
var onMobDespawned: (mobId: MobId) => void

/**
 * Called when a player attacks another player
 */
var onPlayerAttack: (playerId: PlayerId) => void

/**
 * Called when a player is damaging another player
 * Return "preventDamage" to prevent damage
 * Return number to change damage dealt to that amount
 * Sometimes the damager will have left the game (e.g. spikes placer);
 * in this case, attackingPlayer will be the damagedPlayer,
 * but we pass damagerDbId for use cases where it's important.
 */
var onPlayerDamagingOtherPlayer: (attackingPlayer: PlayerId, damagedPlayer: PlayerId, damageDealt: number, withItem: string, bodyPartHit: PlayerBodyPart, damagerDbId: PlayerDbId) => "preventDamage" | number | void

/**
 * Called when a player is damaging a mob
 * Return "preventDamage" to prevent damage
 * Return number to change damage dealt to that amount
 */
var onPlayerDamagingMob: (playerId: PlayerId, mobId: MobId, damageDealt: number, withItem: string) => "preventDamage" | number | void

/**
 * Called when a mob is damaging a player
 * Return "preventDamage" to prevent damage
 * Return number to change damage dealt to that amount
 */
var onMobDamagingPlayer: (attackingMob: MobId, damagedPlayer: PlayerId, damageDealt: number, withItem: string) => "preventDamage" | number | void

/**
 * Called when a mob is damaging another mob
 * Return "preventDamage" to prevent damage
 * Return number to change damage dealt to that amount
 */
var onMobDamagingOtherMob: (attackingMob: MobId, damagedMob: MobId, damageDealt: number, withItem: string) => "preventDamage" | number | void

/**
 * Called when a player is about to be killed
 * Return "preventDeath" to prevent the player from being killed
 */
var onAttemptKillPlayer: (killedPlayer: PlayerId, attackingLifeform?: LifeformId) => "preventDeath" | void

/**
 * Called when a player kills another player
 * Return "keepInventory" to not drop the player's inventory
 */
var onPlayerKilledOtherPlayer: (attackingPlayer: PlayerId, killedPlayer: PlayerId, damageDealt: number, withItem: string) => "keepInventory" | void

/**
 * Called when a mob kills a player
 * Return "keepInventory" to not drop the player's inventory
 */
var onMobKilledPlayer: (attackingMob: MobId, killedPlayer: PlayerId, damageDealt: number, withItem: string) => "keepInventory" | void

/**
 * Called when a player kills a mob
 * Return "preventDrop" to prevent the mob from dropping items
 */
var onPlayerKilledMob: (playerId: PlayerId, mobId: MobId, damageDealt: number, withItem: string) => "preventDrop" | void

/**
 * Called when a mob kills another mob
 * Return "preventDrop" to prevent the mob from dropping items
 */
var onMobKilledOtherMob: (attackingMob: MobId, killedMob: MobId, damageDealt: number, withItem: string) => "preventDrop" | void

/**
 * Called when a player is affected by a new potion effect
 */
var onPlayerPotionEffect: (initiatorId: PlayerId, targetId: PlayerId, effectName: string) => void

/**
 * Called when a player is damaging a mesh entity
 */
var onPlayerDamagingMeshEntity: (playerId: PlayerId, damagedId: EntityId, damageDealt: number, withItem: string) => void

/**
 * Called when a player breaks a mesh entity
 */
var onPlayerBreakMeshEntity: (playerId: PlayerId, entityId: EntityId) => void

/**
 * Called when a player uses a throwable item
 */
var onPlayerUsedThrowable: (playerId: PlayerId, throwableName: ThrowableItem, thrownEntityId: EntityId) => void

/**
 * Called when a player's thrown projectile hits the terrain
 */
var onPlayerThrowableHitTerrain: (playerId: PlayerId, throwableName: ThrowableItem, thrownEntityId: EntityId) => void

/**
 * Set client option `touchscreenActionButton` to take effect
 * Called when a player presses the touchscreen action button
 * Called for both touchDown and touchUp
 */
var onTouchscreenActionButton: (playerId: PlayerId, touchDown: boolean) => void

/**
 * Called when a player claims a task
 */
var onTaskClaimed: (playerId: PlayerId, taskId: string, isPromoTask: boolean, claimedRewards: any) => void

/**
 * Called when a chunk is first loaded
 * API Methods that modify the chunk like setBlock cannot be used here to make
 * persisted changes, and will introduce client-server desync most cases,
 * but might have some creative uses if you know what you're doing.
 * For most use cases, consider using another callback e.g. tick.
 */
var onChunkLoaded: (chunkId: string, chunk: LoadedChunk, wasPersistedChunk: boolean) => void

/**
 * Called when a player requests a chunk
 */
var onPlayerRequestChunk: (playerId: PlayerId, chunkX: number, chunkY: number, chunkZ: number, chunkId: string) => void

/**
 * Called when an item drop is created
 */
var onItemDropCreated: (itemEId: EntityId, itemName: string, itemAmount: number, x: number, y: number, z: number) => void

/**
 * Called when a player starts charging an item
 */
var onPlayerStartChargingItem: (playerId: PlayerId, itemName: string) => void

/**
 * Called when a player finishes charging an item
 */
var onPlayerFinishChargingItem: (playerId: PlayerId, used: boolean, itemName: string, duration: number) => void

/**
 * Called every so often.
 * You should save custom db values/s3 objects here.
 * Persisted items ARE saved on graceful shutdown (e.g. uncaught error, update, etc),
 * but this helps prevent large data-loss on non-graceful shutdowns.
 */
var doPeriodicSave: () => void

} // declare global
