// @generated from the schema.json of opendaw.klangkreis 1.0.0, do not edit.
import type {Option} from "@opendaw/lib-std"
import type {ArrayField, Field, Float32Field, InstrumentDeviceSchemaBox, Int32Field, PointerTypes, SchemaObjectField} from "@opendaw/lib-box"

export interface KlangkreisDeviceBoxFields {
    /** Volume in dB (-36 to 6) */
    readonly volume: Float32Field<PointerTypes>
    /** Active sequence (0 to 15) */
    readonly patternIndex: Int32Field<PointerTypes>
    /** Length of a step: 0 = 1/16, 1 = 1/8, 2 = 1/4, 3 = 1/2 */
    readonly pace: Int32Field<PointerTypes>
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
    /** How loosely the sequence plays (0.0 to 1.0) */
    readonly human: Float32Field<PointerTypes>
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
    /** 16 sequences of steps */
    readonly patterns: ArrayField<KlangkreisDeviceBoxUndefined>
}

/** Singing bowls, a gong and small cymbals to strike and to rub, with a sequence */
export interface KlangkreisDeviceBox extends InstrumentDeviceSchemaBox {
    field<K extends keyof KlangkreisDeviceBoxFields>(name: K): Option<KlangkreisDeviceBoxFields[K]>
    field(name: string): Option<Field>
}

export interface KlangkreisDeviceBoxUndefinedFields {
    /** steps */
    readonly steps: ArrayField<Int32Field<PointerTypes>>
}

export interface KlangkreisDeviceBoxUndefined extends SchemaObjectField {
    field<K extends keyof KlangkreisDeviceBoxUndefinedFields>(name: K): Option<KlangkreisDeviceBoxUndefinedFields[K]>
    field(name: string): Option<Field>
}
