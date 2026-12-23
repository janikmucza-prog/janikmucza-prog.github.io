// @generated from the schema.json of opendaw.wumms 1.0.0, do not edit.
import type {Option} from "@opendaw/lib-std"
import type {ArrayField, BooleanField, Field, Float32Field, InstrumentDeviceSchemaBox, Int32Field, PointerTypes, SchemaObjectField} from "@opendaw/lib-box"

export interface WummsDeviceBoxFields {
    /** How much louder accented steps play (0.0 to 1.0) */
    readonly accent: Float32Field<PointerTypes>
    /** Volume in dB (-36 to 6) */
    readonly volume: Float32Field<PointerTypes>
    /** Active sequence (0 to 15) */
    readonly patternIndex: Int32Field<PointerTypes>
    /** How far every second step moves, in steps (-0.75 to 0.75) */
    readonly swing: Float32Field<PointerTypes>
    /** How many sequences play one after the other (1 to 16) */
    readonly chain: Int32Field<PointerTypes>
    /** Resonator pitch in semitones above A0 (0 to 60) */
    readonly pitch: Float32Field<PointerTypes>
    /** How far the pitch falls into the note (0.0 to 1.0) */
    readonly bend: Float32Field<PointerTypes>
    /** How long the pitch takes to fall (0.0 to 1.0) */
    readonly time: Float32Field<PointerTypes>
    /** Brightness of the pulse (0.0 to 1.0) */
    readonly pulseColour: Float32Field<PointerTypes>
    /** Volume of the pulse (0.0 to 1.0) */
    readonly pulseLevel: Float32Field<PointerTypes>
    /** How slowly the volume rises (0.0 to 1.0) */
    readonly attack: Float32Field<PointerTypes>
    /** How long the hit rings (0.0 to 1.0) */
    readonly decay: Float32Field<PointerTypes>
    /** Amount of distortion (0.0 to 1.0) */
    readonly drive: Float32Field<PointerTypes>
    /** Brightness of the whole sound (0.0 to 1.0) */
    readonly tone: Float32Field<PointerTypes>
    /** Roll: 0 = Off, 1 to 6 = 1/4, 1/2, 1/1, 4/3, 2/1, 3/1 hits a step */
    readonly roll: Int32Field<PointerTypes>
    /** Octaves up (0 to 2) */
    readonly octave: Int32Field<PointerTypes>
    /** Holds the volume until the step ends */
    readonly sustain: BooleanField<PointerTypes>
    /** Plays the recorded knob movements */
    readonly motion: BooleanField<PointerTypes>
    /** 16 sequences of steps, their recorded knob movements and the knobs they were saved with */
    readonly patterns: ArrayField<WummsDeviceBoxUndefined>
}

/** A kick and bass drum machine with a resonator, motion sequence and touch effects */
export interface WummsDeviceBox extends InstrumentDeviceSchemaBox {
    field<K extends keyof WummsDeviceBoxFields>(name: K): Option<WummsDeviceBoxFields[K]>
    field(name: string): Option<Field>
}

export interface WummsDeviceBoxUndefinedFields {
    /** steps */
    readonly steps: ArrayField<Int32Field<PointerTypes>>
    /** motion */
    readonly motion: ArrayField<Int32Field<PointerTypes>>
    /** sound */
    readonly sound: ArrayField<Int32Field<PointerTypes>>
}

export interface WummsDeviceBoxUndefined extends SchemaObjectField {
    field<K extends keyof WummsDeviceBoxUndefinedFields>(name: K): Option<WummsDeviceBoxUndefinedFields[K]>
    field(name: string): Option<Field>
}
