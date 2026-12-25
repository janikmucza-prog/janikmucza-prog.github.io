// @generated from the schema.json of opendaw.obertongesang 1.0.0, do not edit.
import type {Option} from "@opendaw/lib-std"
import type {BooleanField, Field, Float32Field, InstrumentDeviceSchemaBox, PointerTypes} from "@opendaw/lib-box"

export interface ObertongesangDeviceBoxFields {
    /** Volume in dB (-36 to 6) */
    readonly volume: Float32Field<PointerTypes>
    /** Semitones from the C below middle C (-12 to 12) */
    readonly pitch: Float32Field<PointerTypes>
    /** It sings by itself, without notes */
    readonly drone: BooleanField<PointerTypes>
    /** u, o, a, e, i */
    readonly vowel: Float32Field<PointerTypes>
    /** From a hum to a wide open mouth */
    readonly open: Float32Field<PointerTypes>
    /** Which harmonic is whistled (4 to 16) */
    readonly overtone: Float32Field<PointerTypes>
    /** How clearly the overtone stands out */
    readonly focus: Float32Field<PointerTypes>
    /** The overtone moves by itself, further up is faster */
    readonly wander: Float32Field<PointerTypes>
    /** Every breath sings aum */
    readonly chant: Float32Field<PointerTypes>
    /** From one singer to four */
    readonly size: Float32Field<PointerTypes>
    /** Adds the octave below */
    readonly throat: Float32Field<PointerTypes>
    /** How much breath is heard */
    readonly air: Float32Field<PointerTypes>
    /** From a relaxed voice to a tight, buzzing throat */
    readonly press: Float32Field<PointerTypes>
    /** The tongue makes the overtone hop */
    readonly trill: Float32Field<PointerTypes>
    /** How slowly the tone grows */
    readonly swell: Float32Field<PointerTypes>
    /** How slowly the tone fades */
    readonly decay: Float32Field<PointerTypes>
    /** How much the singers fade when they breathe in */
    readonly breath: Float32Field<PointerTypes>
    /** Seconds of one breath (4 to 40) */
    readonly breathTime: Float32Field<PointerTypes>
    /** The room around it */
    readonly reverb: Float32Field<PointerTypes>
}

/** Singers on one deep tone who whistle a second one out of it, with vowels, aum and a choir */
export interface ObertongesangDeviceBox extends InstrumentDeviceSchemaBox {
    field<K extends keyof ObertongesangDeviceBoxFields>(name: K): Option<ObertongesangDeviceBoxFields[K]>
    field(name: string): Option<Field>
}
