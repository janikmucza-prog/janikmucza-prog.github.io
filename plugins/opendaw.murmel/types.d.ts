// @generated from the schema.json of opendaw.murmel 1.0.0, do not edit.
import type {Option} from "@opendaw/lib-std"
import type {BooleanField, Field, Float32Field, InstrumentDeviceSchemaBox, Int32Field, PointerTypes} from "@opendaw/lib-box"

export interface MurmelDeviceBoxFields {
    /** Volume in dB (-36 to 6) */
    readonly volume: Float32Field<PointerTypes>
    /** 0 string, 1 star, 2 cloud, 3 robot, 4 console, 5 bottle */
    readonly machine: Int32Field<PointerTypes>
    /** Knob 1 of the sound machine (0.0 to 1.0) */
    readonly soundA: Float32Field<PointerTypes>
    /** Knob 2 of the sound machine (0.0 to 1.0) */
    readonly soundB: Float32Field<PointerTypes>
    /** Knob 3 of the sound machine (0.0 to 1.0) */
    readonly soundC: Float32Field<PointerTypes>
    /** Knob 4 of the sound machine (0.0 to 1.0) */
    readonly soundD: Float32Field<PointerTypes>
    /** Attack in seconds (0.001 to 10) */
    readonly attack: Float32Field<PointerTypes>
    /** Decay in seconds (0.001 to 10) */
    readonly decay: Float32Field<PointerTypes>
    /** Sustain level (0.0 to 1.0) */
    readonly sustain: Float32Field<PointerTypes>
    /** Release in seconds (0.001 to 10) */
    readonly release: Float32Field<PointerTypes>
    /** Speed of the wobble in Hz (0.05 to 20) */
    readonly wobbleRate: Float32Field<PointerTypes>
    /** How far the wobble moves its target (0.0 to 1.0) */
    readonly wobbleAmount: Float32Field<PointerTypes>
    /** 0 sine, 1 triangle, 2 saw, 3 square, 4 random */
    readonly wobbleShape: Int32Field<PointerTypes>
    /** Seconds until the wobble is at its full (0 to 5) */
    readonly wobbleDelay: Float32Field<PointerTypes>
    /** 0 to 3 the knobs of the sound machine, 4 pitch, 5 level */
    readonly wobbleTarget: Int32Field<PointerTypes>
    /** 0 off, 1 cave, 2 ping pong, 3 carousel, 4 worn tape, 5 stutter */
    readonly effect: Int32Field<PointerTypes>
    /** Knob 1 of the effect (0.0 to 1.0) */
    readonly effectA: Float32Field<PointerTypes>
    /** Knob 2 of the effect (0.0 to 1.0) */
    readonly effectB: Float32Field<PointerTypes>
    /** Knob 3 of the effect (0.0 to 1.0) */
    readonly effectC: Float32Field<PointerTypes>
    /** Knob 4 of the effect (0.0 to 1.0) */
    readonly effectD: Float32Field<PointerTypes>
    /** 0 off, 1 marble drum, 2 bouncing ball, 3 caterpillar, 4 rain */
    readonly game: Int32Field<PointerTypes>
    /** Knob 1 of the game (0.0 to 1.0) */
    readonly gameA: Float32Field<PointerTypes>
    /** Knob 2 of the game (0.0 to 1.0) */
    readonly gameB: Float32Field<PointerTypes>
    /** Knob 3 of the game (0.0 to 1.0) */
    readonly gameC: Float32Field<PointerTypes>
    /** Knob 4 of the game (0.0 to 1.0) */
    readonly gameD: Float32Field<PointerTypes>
    /** Notes stay in the game until they are played again */
    readonly hold: BooleanField<PointerTypes>
}

/** A playful synthesizer: six small sound machines, four marbles as knobs, an effect, and games that turn held notes into tunes */
export interface MurmelDeviceBox extends InstrumentDeviceSchemaBox {
    field<K extends keyof MurmelDeviceBoxFields>(name: K): Option<MurmelDeviceBoxFields[K]>
    field(name: string): Option<Field>
}
