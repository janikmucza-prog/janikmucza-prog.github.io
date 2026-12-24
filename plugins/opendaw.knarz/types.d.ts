// @generated from the schema.json of opendaw.knarz 1.0.0, do not edit.
import type {Option} from "@opendaw/lib-std"
import type {ArrayField, BooleanField, Field, Float32Field, InstrumentDeviceSchemaBox, Int32Field, PointerTypes, SchemaObjectField} from "@opendaw/lib-box"

export interface KnarzDeviceBoxFields {
    /** Volume in dB (-36 to 6) */
    readonly volume: Float32Field<PointerTypes>
    /** Active sequence (0 to 7) */
    readonly patternIndex: Int32Field<PointerTypes>
    /** Octave of the notes the keys play (0 to 5) */
    readonly octave: Int32Field<PointerTypes>
    /** Emphasis at the cutoff (0.0 to 1.0) */
    readonly peak: Float32Field<PointerTypes>
    /** Brightness (0.0 to 1.0) */
    readonly cutoff: Float32Field<PointerTypes>
    /** How slowly a note rises (0.0 to 1.0) */
    readonly attack: Float32Field<PointerTypes>
    /** How long a note falls (0.0 to 1.0) */
    readonly decay: Float32Field<PointerTypes>
    /** How far the envelope opens the cutoff (0.0 to 1.0) */
    readonly egInt: Float32Field<PointerTypes>
    /** Speed of the LFO (0.0 to 1.0) */
    readonly lfoRate: Float32Field<PointerTypes>
    /** Depth of the LFO (0.0 to 1.0) */
    readonly lfoInt: Float32Field<PointerTypes>
    /** Pitch of oscillator 1 in semitones (-12 to 12) */
    readonly pitch1: Float32Field<PointerTypes>
    /** Pitch of oscillator 2 in semitones (-12 to 12) */
    readonly pitch2: Float32Field<PointerTypes>
    /** Pitch of oscillator 3 in semitones (-12 to 12) */
    readonly pitch3: Float32Field<PointerTypes>
    /** Wave of oscillator 1: 0 = Saw, 1 = Square */
    readonly wave1: Int32Field<PointerTypes>
    /** Wave of oscillator 2: 0 = Saw, 1 = Square */
    readonly wave2: Int32Field<PointerTypes>
    /** Wave of oscillator 3: 0 = Saw, 1 = Square */
    readonly wave3: Int32Field<PointerTypes>
    /** Mutes oscillator 1 */
    readonly mute1: BooleanField<PointerTypes>
    /** Mutes oscillator 2 */
    readonly mute2: BooleanField<PointerTypes>
    /** Mutes oscillator 3 */
    readonly mute3: BooleanField<PointerTypes>
    /** Oscillators sharing a sequence: 0 = none, 1 = 1 and 2, 2 = all */
    readonly group: Int32Field<PointerTypes>
    /** The LFO moves the volume */
    readonly lfoAmp: BooleanField<PointerTypes>
    /** The LFO moves the pitch */
    readonly lfoPitch: BooleanField<PointerTypes>
    /** The LFO moves the cutoff */
    readonly lfoCutoff: BooleanField<PointerTypes>
    /** Wave of the LFO: 0 = Triangle, 1 = Square */
    readonly lfoWave: Int32Field<PointerTypes>
    /** Holds a note until it ends */
    readonly sustain: BooleanField<PointerTypes>
    /** The envelope moves the volume */
    readonly ampEg: BooleanField<PointerTypes>
    /** 8 sequences, sixteen steps for each of the three oscillators in turn */
    readonly patterns: ArrayField<KnarzDeviceBoxUndefined>
}

/** A bass machine with three oscillators, a sequence for each of them, one filter, envelope and LFO */
export interface KnarzDeviceBox extends InstrumentDeviceSchemaBox {
    field<K extends keyof KnarzDeviceBoxFields>(name: K): Option<KnarzDeviceBoxFields[K]>
    field(name: string): Option<Field>
}

export interface KnarzDeviceBoxUndefinedFields {
    /** steps */
    readonly steps: ArrayField<Int32Field<PointerTypes>>
}

export interface KnarzDeviceBoxUndefined extends SchemaObjectField {
    field<K extends keyof KnarzDeviceBoxUndefinedFields>(name: K): Option<KnarzDeviceBoxUndefinedFields[K]>
    field(name: string): Option<Field>
}
