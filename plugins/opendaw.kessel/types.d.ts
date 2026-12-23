// @generated from the schema.json of opendaw.kessel 1.0.0, do not edit.
import type {Option} from "@opendaw/lib-std"
import type {ArrayField, Field, Float32Field, InstrumentDeviceSchemaBox, Int32Field, PointerField, PointerTypes, SchemaObjectField} from "@opendaw/lib-box"

export interface KesselDeviceBoxFields {
    /** How much louder accented steps play (0.0 to 1.0) */
    readonly accent: Float32Field<PointerTypes>
    /** Volume in dB (-36 to 6) */
    readonly volume: Float32Field<PointerTypes>
    /** Active pattern (0 to 15) */
    readonly patternIndex: Int32Field<PointerTypes>
    /** Bass drum level (0.0 to 1.0) */
    readonly kickLevel: Float32Field<PointerTypes>
    /** Bass drum tuning in semitones (-12 to 12) */
    readonly kickTune: Float32Field<PointerTypes>
    /** Bass drum click (0.0 to 1.0) */
    readonly kickTone: Float32Field<PointerTypes>
    /** Bass drum decay (0.0 to 1.0) */
    readonly kickDecay: Float32Field<PointerTypes>
    /** Snare drum level (0.0 to 1.0) */
    readonly snareLevel: Float32Field<PointerTypes>
    /** Snare drum tone (0.0 to 1.0) */
    readonly snareTone: Float32Field<PointerTypes>
    /** Snare drum noise (0.0 to 1.0) */
    readonly snareSnappy: Float32Field<PointerTypes>
    /** Low tom level (0.0 to 1.0) */
    readonly lowLevel: Float32Field<PointerTypes>
    /** Low tom tuning in semitones (-7 to 7) */
    readonly lowTune: Float32Field<PointerTypes>
    /** Sound: 0 = Tom, 1 = Conga */
    readonly lowSound: Int32Field<PointerTypes>
    /** Mid tom level (0.0 to 1.0) */
    readonly midLevel: Float32Field<PointerTypes>
    /** Mid tom tuning in semitones (-7 to 7) */
    readonly midTune: Float32Field<PointerTypes>
    /** Sound: 0 = Tom, 1 = Conga */
    readonly midSound: Int32Field<PointerTypes>
    /** High tom level (0.0 to 1.0) */
    readonly highLevel: Float32Field<PointerTypes>
    /** High tom tuning in semitones (-7 to 7) */
    readonly highTune: Float32Field<PointerTypes>
    /** Sound: 0 = Tom, 1 = Conga */
    readonly highSound: Int32Field<PointerTypes>
    /** Rim shot level (0.0 to 1.0) */
    readonly rimLevel: Float32Field<PointerTypes>
    /** Sound: 0 = Rim, 1 = Clave */
    readonly rimSound: Int32Field<PointerTypes>
    /** Clap level (0.0 to 1.0) */
    readonly clapLevel: Float32Field<PointerTypes>
    /** Sound: 0 = Clap, 1 = Maracas */
    readonly clapSound: Int32Field<PointerTypes>
    /** Cowbell level (0.0 to 1.0) */
    readonly bellLevel: Float32Field<PointerTypes>
    /** Cymbal level (0.0 to 1.0) */
    readonly cymbalLevel: Float32Field<PointerTypes>
    /** Cymbal tone (0.0 to 1.0) */
    readonly cymbalTone: Float32Field<PointerTypes>
    /** Cymbal decay (0.0 to 1.0) */
    readonly cymbalDecay: Float32Field<PointerTypes>
    /** Open hi-hat level (0.0 to 1.0) */
    readonly openLevel: Float32Field<PointerTypes>
    /** Open hi-hat decay (0.0 to 1.0) */
    readonly openDecay: Float32Field<PointerTypes>
    /** Closed hi-hat level (0.0 to 1.0) */
    readonly closedLevel: Float32Field<PointerTypes>
    /** 16 patterns, a step holds one bit a voice and bit 11 for the accent */
    readonly patterns: ArrayField<KesselDeviceBoxUndefined>
    /** The groove its pattern plays through, null for none. Set a groove of the project or null. */
    readonly groove: PointerField<PointerTypes>
}

/** An analog style drum machine with eleven voices, accent and a 16 step sequencer */
export interface KesselDeviceBox extends InstrumentDeviceSchemaBox {
    field<K extends keyof KesselDeviceBoxFields>(name: K): Option<KesselDeviceBoxFields[K]>
    field(name: string): Option<Field>
}

export interface KesselDeviceBoxUndefinedFields {
    /** length: 1 to 32, default 16 */
    readonly length: Int32Field<PointerTypes>
    /** steps */
    readonly steps: ArrayField<Int32Field<PointerTypes>>
}

export interface KesselDeviceBoxUndefined extends SchemaObjectField {
    field<K extends keyof KesselDeviceBoxUndefinedFields>(name: K): Option<KesselDeviceBoxUndefinedFields[K]>
    field(name: string): Option<Field>
}
