// @generated from the schema.json of opendaw.klangkreis 1.0.0, do not edit.
import type {Option} from "@opendaw/lib-std"
import type {Field, Float32Field, InstrumentDeviceSchemaBox, PointerTypes} from "@opendaw/lib-box"

export interface KlangkreisDeviceBoxFields {
    /** Volume in dB (-36 to 6) */
    readonly volume: Float32Field<PointerTypes>
    /** Transposes everything in semitones (-12 to 12) */
    readonly pitch: Float32Field<PointerTypes>
    /** How fast the tones beat (0.0 to 1.0) */
    readonly beating: Float32Field<PointerTypes>
    /** How long everything rings (0.0 to 1.0) */
    readonly decay: Float32Field<PointerTypes>
    /** From a soft felt to a hard wooden mallet (0.0 to 1.0) */
    readonly mallet: Float32Field<PointerTypes>
    /** Level of the room (0.0 to 1.0) */
    readonly reverb: Float32Field<PointerTypes>
    /** How strongly a strike travels over the water to the others (0.0 to 1.0) */
    readonly waves: Float32Field<PointerTypes>
    /** Tuning of Large in semitones (-12 to 12) */
    readonly tuneLarge: Float32Field<PointerTypes>
    /** Tuning of Medium in semitones (-12 to 12) */
    readonly tuneMedium: Float32Field<PointerTypes>
    /** Tuning of Small A in semitones (-12 to 12) */
    readonly tuneSmallA: Float32Field<PointerTypes>
    /** Tuning of Small B in semitones (-12 to 12) */
    readonly tuneSmallB: Float32Field<PointerTypes>
    /** Tuning of Small C in semitones (-12 to 12) */
    readonly tuneSmallC: Float32Field<PointerTypes>
    /** Tuning of Small D in semitones (-12 to 12) */
    readonly tuneSmallD: Float32Field<PointerTypes>
    /** Tuning of Gong in semitones (-12 to 12) */
    readonly tuneGong: Float32Field<PointerTypes>
    /** Tuning of Cymbals in semitones (-12 to 12) */
    readonly tuneCymbals: Float32Field<PointerTypes>
    /** Level of Large (0.0 to 1.0) */
    readonly levelLarge: Float32Field<PointerTypes>
    /** Level of Medium (0.0 to 1.0) */
    readonly levelMedium: Float32Field<PointerTypes>
    /** Level of Small A (0.0 to 1.0) */
    readonly levelSmallA: Float32Field<PointerTypes>
    /** Level of Small B (0.0 to 1.0) */
    readonly levelSmallB: Float32Field<PointerTypes>
    /** Level of Small C (0.0 to 1.0) */
    readonly levelSmallC: Float32Field<PointerTypes>
    /** Level of Small D (0.0 to 1.0) */
    readonly levelSmallD: Float32Field<PointerTypes>
    /** Level of Gong (0.0 to 1.0) */
    readonly levelGong: Float32Field<PointerTypes>
    /** Level of Cymbals (0.0 to 1.0) */
    readonly levelCymbals: Float32Field<PointerTypes>
    /** How slowly a rubbed voice grows (0.0 to 1.0) */
    readonly swell: Float32Field<PointerTypes>
    /** How deep the singing voices rise and fall by themselves (0.0 to 1.0) */
    readonly breath: Float32Field<PointerTypes>
    /** Seconds of one breath (4 to 60) */
    readonly breathTime: Float32Field<PointerTypes>
    /** root: any Hz, default 0 */
    readonly root: Float32Field<PointerTypes>
    /** How strongly Large is rubbed all the time (0.0 to 1.0) */
    readonly singLarge: Float32Field<PointerTypes>
    /** How strongly Medium is rubbed all the time (0.0 to 1.0) */
    readonly singMedium: Float32Field<PointerTypes>
    /** How strongly Small A is rubbed all the time (0.0 to 1.0) */
    readonly singSmallA: Float32Field<PointerTypes>
    /** How strongly Small B is rubbed all the time (0.0 to 1.0) */
    readonly singSmallB: Float32Field<PointerTypes>
    /** How strongly Small C is rubbed all the time (0.0 to 1.0) */
    readonly singSmallC: Float32Field<PointerTypes>
    /** How strongly Small D is rubbed all the time (0.0 to 1.0) */
    readonly singSmallD: Float32Field<PointerTypes>
    /** How strongly Gong is rubbed all the time (0.0 to 1.0) */
    readonly singGong: Float32Field<PointerTypes>
    /** How strongly Cymbals is rubbed all the time (0.0 to 1.0) */
    readonly singCymbals: Float32Field<PointerTypes>
    /** Tuning of Monochord in semitones (-12 to 12) */
    readonly tuneMonochord: Float32Field<PointerTypes>
    /** Tuning of Crystal in semitones (-12 to 12) */
    readonly tuneCrystal: Float32Field<PointerTypes>
    /** Tuning of Rain in semitones (-12 to 12) */
    readonly tuneRain: Float32Field<PointerTypes>
    /** Tuning of Ocean in semitones (-12 to 12) */
    readonly tuneOcean: Float32Field<PointerTypes>
    /** Tuning of Chimes in semitones (-12 to 12) */
    readonly tuneChimes: Float32Field<PointerTypes>
    /** Tuning of Drum in semitones (-12 to 12) */
    readonly tuneDrum: Float32Field<PointerTypes>
    /** Level of Monochord (0.0 to 1.0) */
    readonly levelMonochord: Float32Field<PointerTypes>
    /** Level of Crystal (0.0 to 1.0) */
    readonly levelCrystal: Float32Field<PointerTypes>
    /** Level of Rain (0.0 to 1.0) */
    readonly levelRain: Float32Field<PointerTypes>
    /** Level of Ocean (0.0 to 1.0) */
    readonly levelOcean: Float32Field<PointerTypes>
    /** Level of Chimes (0.0 to 1.0) */
    readonly levelChimes: Float32Field<PointerTypes>
    /** Level of Drum (0.0 to 1.0) */
    readonly levelDrum: Float32Field<PointerTypes>
    /** How strongly Monochord is rubbed all the time (0.0 to 1.0) */
    readonly singMonochord: Float32Field<PointerTypes>
    /** How strongly Crystal is rubbed all the time (0.0 to 1.0) */
    readonly singCrystal: Float32Field<PointerTypes>
    /** How strongly Rain is rubbed all the time (0.0 to 1.0) */
    readonly singRain: Float32Field<PointerTypes>
    /** How strongly Ocean is rubbed all the time (0.0 to 1.0) */
    readonly singOcean: Float32Field<PointerTypes>
    /** How strongly Chimes is rubbed all the time (0.0 to 1.0) */
    readonly singChimes: Float32Field<PointerTypes>
    /** How strongly Drum is rubbed all the time (0.0 to 1.0) */
    readonly singDrum: Float32Field<PointerTypes>
}

/** Singing bowls, a gong, a monochord, a rain stick and more to strike and to rub, for long tones that swell and breathe */
export interface KlangkreisDeviceBox extends InstrumentDeviceSchemaBox {
    field<K extends keyof KlangkreisDeviceBoxFields>(name: K): Option<KlangkreisDeviceBoxFields[K]>
    field(name: string): Option<Field>
}
