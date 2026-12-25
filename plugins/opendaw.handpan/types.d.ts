// @generated from the schema.json of opendaw.handpan 1.0.0, do not edit.
import type {Option} from "@opendaw/lib-std"
import type {BooleanField, Field, Float32Field, InstrumentDeviceSchemaBox, Int32Field, PointerTypes} from "@opendaw/lib-box"

export interface HandpanDeviceBoxFields {
    /** Volume in dB (-36 to 6) */
    readonly volume: Float32Field<PointerTypes>
    /** Semitones from the D below middle C (-12 to 12) */
    readonly pitch: Float32Field<PointerTypes>
    /** It plays by itself, without notes */
    readonly drone: BooleanField<PointerTypes>
    /** 0 handpan, 1 tongue drum */
    readonly kind: Int32Field<PointerTypes>
    /** 0 Kurd, 1 Celtic, 2 Pygmy, 3 pentatonic, 4 major, 5 Hijaz */
    readonly scale: Int32Field<PointerTypes>
    /** From a soft finger tip to a hard mallet */
    readonly touch: Float32Field<PointerTypes>
    /** How long the tones ring */
    readonly ring: Float32Field<PointerTypes>
    /** How much the tones beat */
    readonly shimmer: Float32Field<PointerTypes>
    /** The air inside and how much the other fields answer */
    readonly body: Float32Field<PointerTypes>
    /** How lively it plays by itself */
    readonly pace: Float32Field<PointerTypes>
    /** The room around it */
    readonly reverb: Float32Field<PointerTypes>
}

/** Tuned steel to touch, a handpan or a tongue drum whose tones always fit together, for calm melodies over long tones */
export interface HandpanDeviceBox extends InstrumentDeviceSchemaBox {
    field<K extends keyof HandpanDeviceBoxFields>(name: K): Option<HandpanDeviceBoxFields[K]>
    field(name: string): Option<Field>
}
