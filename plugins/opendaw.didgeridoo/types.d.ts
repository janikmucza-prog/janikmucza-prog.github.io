// @generated from the schema.json of opendaw.didgeridoo 1.0.0, do not edit.
import type {Option} from "@opendaw/lib-std"
import type {BooleanField, Field, Float32Field, InstrumentDeviceSchemaBox, Int32Field, PointerTypes} from "@opendaw/lib-box"

export interface DidgeridooDeviceBoxFields {
    /** Volume in dB (-36 to 6) */
    readonly volume: Float32Field<PointerTypes>
    /** Semitones from a low D (-12 to 12) */
    readonly pitch: Float32Field<PointerTypes>
    /** It plays by itself, without notes */
    readonly drone: BooleanField<PointerTypes>
    /** The vowel in the mouth, dark u to bright i */
    readonly tongue: Float32Field<PointerTypes>
    /** From shut lips to a wide open mouth */
    readonly open: Float32Field<PointerTypes>
    /** A voice humming along, both together growl */
    readonly voice: Float32Field<PointerTypes>
    /** How much breath is heard */
    readonly air: Float32Field<PointerTypes>
    /** 0 none, 1 waves, 2 threes, 3 gallop, 4 heart beat, 5 dream time */
    readonly rhythm: Int32Field<PointerTypes>
    /** A cycle lasts 0: 16, 1: 8, 2: 4, 3: 2, 4: 1 beats */
    readonly speed: Int32Field<PointerTypes>
    /** How strong the rhythm is */
    readonly depth: Float32Field<PointerTypes>
    /** How slowly the tone grows */
    readonly swell: Float32Field<PointerTypes>
    /** How slowly the tone fades */
    readonly decay: Float32Field<PointerTypes>
    /** How much it swells with the breath of the player */
    readonly breath: Float32Field<PointerTypes>
    /** Seconds of one breath (3 to 40) */
    readonly breathTime: Float32Field<PointerTypes>
    /** The room around it */
    readonly reverb: Float32Field<PointerTypes>
}

/** A wooden tube that hums without end, with a mouth to shape, a voice to growl and animals to call */
export interface DidgeridooDeviceBox extends InstrumentDeviceSchemaBox {
    field<K extends keyof DidgeridooDeviceBoxFields>(name: K): Option<DidgeridooDeviceBoxFields[K]>
    field(name: string): Option<Field>
}
