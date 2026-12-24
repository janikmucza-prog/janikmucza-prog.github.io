// @generated from the schema.json of opendaw.zappel 1.0.0, do not edit.
import type {Option} from "@opendaw/lib-std"
import type {ArrayField, BooleanField, Field, Float32Field, InstrumentDeviceSchemaBox, Int32Field, PointerTypes, SchemaObjectField} from "@opendaw/lib-box"

export interface ZappelDeviceBoxFields {
    /** Volume in dB (-36 to 6) */
    readonly volume: Float32Field<PointerTypes>
    /** Active idea (0 to 7) */
    readonly patternIndex: Int32Field<PointerTypes>
    /** How many ideas play in turn, a bar each (1 to 8) */
    readonly chain: Int32Field<PointerTypes>
    /** How late every second step is (0.0 to 1.0) */
    readonly swing: Float32Field<PointerTypes>
    /** How far the first drum turns the instruments down (0.0 to 1.0) */
    readonly pump: Float32Field<PointerTypes>
    /** Size of the reverb (0.0 to 1.0) */
    readonly room: Float32Field<PointerTypes>
    /** Time between the echoes, 0 a sixteenth to 1 a half (0.0 to 1.0) */
    readonly echo: Float32Field<PointerTypes>
    /** Key, 0 is C (0 to 11) */
    readonly root: Int32Field<PointerTypes>
    /** 0 major, 1 minor, 2 dorian, 3 pentatonic, 4 phrygian dominant, 5 lydian */
    readonly scale: Int32Field<PointerTypes>
    /** track: 0 to 7, default 0 */
    readonly track: Int32Field<PointerTypes>
    /** 8 ideas, sixteen steps for each of the eight tracks and then for the tricks */
    readonly patterns: ArrayField<ZappelDeviceBoxUndefined>
    /** Sound of the track (0 to 7) */
    readonly track1Sound: Int32Field<PointerTypes>
    /** Knob 1 of the sound (0.0 to 1.0) */
    readonly track1ToneA: Float32Field<PointerTypes>
    /** Knob 2 of the sound (0.0 to 1.0) */
    readonly track1ToneB: Float32Field<PointerTypes>
    /** Knob 3 of the sound (0.0 to 1.0) */
    readonly track1ToneC: Float32Field<PointerTypes>
    /** Knob 4 of the sound (0.0 to 1.0) */
    readonly track1ToneD: Float32Field<PointerTypes>
    /** How slowly a note begins (0.0 to 1.0) */
    readonly track1Attack: Float32Field<PointerTypes>
    /** How long a note sounds (0.0 to 1.0) */
    readonly track1Decay: Float32Field<PointerTypes>
    /** Takes the highs away (0.0 to 1.0) */
    readonly track1Dark: Float32Field<PointerTypes>
    /** Overdrives the track (0.0 to 1.0) */
    readonly track1Dirt: Float32Field<PointerTypes>
    /** Steps until the track begins again (1 to 16) */
    readonly track1Length: Int32Field<PointerTypes>
    /** 0 quarter, 1 half, 2 normal, 3 one and a half, 4 double */
    readonly track1Speed: Int32Field<PointerTypes>
    /** Octaves up or down (-2 to 2) */
    readonly track1Octave: Int32Field<PointerTypes>
    /** How freely it plays (0.0 to 1.0) */
    readonly track1Loose: Float32Field<PointerTypes>
    /** How much goes to the reverb (0.0 to 1.0) */
    readonly track1Hall: Float32Field<PointerTypes>
    /** How much goes to the echo (0.0 to 1.0) */
    readonly track1Echo: Float32Field<PointerTypes>
    /** Position between left and right (-1.0 to 1.0) */
    readonly track1Pan: Float32Field<PointerTypes>
    /** Volume of the track (0.0 to 1.0) */
    readonly track1Level: Float32Field<PointerTypes>
    /** Mutes the track */
    readonly track1Mute: BooleanField<PointerTypes>
    /** Sound of the track (0 to 7) */
    readonly track2Sound: Int32Field<PointerTypes>
    /** Knob 1 of the sound (0.0 to 1.0) */
    readonly track2ToneA: Float32Field<PointerTypes>
    /** Knob 2 of the sound (0.0 to 1.0) */
    readonly track2ToneB: Float32Field<PointerTypes>
    /** Knob 3 of the sound (0.0 to 1.0) */
    readonly track2ToneC: Float32Field<PointerTypes>
    /** Knob 4 of the sound (0.0 to 1.0) */
    readonly track2ToneD: Float32Field<PointerTypes>
    /** How slowly a note begins (0.0 to 1.0) */
    readonly track2Attack: Float32Field<PointerTypes>
    /** How long a note sounds (0.0 to 1.0) */
    readonly track2Decay: Float32Field<PointerTypes>
    /** Takes the highs away (0.0 to 1.0) */
    readonly track2Dark: Float32Field<PointerTypes>
    /** Overdrives the track (0.0 to 1.0) */
    readonly track2Dirt: Float32Field<PointerTypes>
    /** Steps until the track begins again (1 to 16) */
    readonly track2Length: Int32Field<PointerTypes>
    /** 0 quarter, 1 half, 2 normal, 3 one and a half, 4 double */
    readonly track2Speed: Int32Field<PointerTypes>
    /** Octaves up or down (-2 to 2) */
    readonly track2Octave: Int32Field<PointerTypes>
    /** How freely it plays (0.0 to 1.0) */
    readonly track2Loose: Float32Field<PointerTypes>
    /** How much goes to the reverb (0.0 to 1.0) */
    readonly track2Hall: Float32Field<PointerTypes>
    /** How much goes to the echo (0.0 to 1.0) */
    readonly track2Echo: Float32Field<PointerTypes>
    /** Position between left and right (-1.0 to 1.0) */
    readonly track2Pan: Float32Field<PointerTypes>
    /** Volume of the track (0.0 to 1.0) */
    readonly track2Level: Float32Field<PointerTypes>
    /** Mutes the track */
    readonly track2Mute: BooleanField<PointerTypes>
    /** Sound of the track (0 to 7) */
    readonly track3Sound: Int32Field<PointerTypes>
    /** Knob 1 of the sound (0.0 to 1.0) */
    readonly track3ToneA: Float32Field<PointerTypes>
    /** Knob 2 of the sound (0.0 to 1.0) */
    readonly track3ToneB: Float32Field<PointerTypes>
    /** Knob 3 of the sound (0.0 to 1.0) */
    readonly track3ToneC: Float32Field<PointerTypes>
    /** Knob 4 of the sound (0.0 to 1.0) */
    readonly track3ToneD: Float32Field<PointerTypes>
    /** How slowly a note begins (0.0 to 1.0) */
    readonly track3Attack: Float32Field<PointerTypes>
    /** How long a note sounds (0.0 to 1.0) */
    readonly track3Decay: Float32Field<PointerTypes>
    /** Takes the highs away (0.0 to 1.0) */
    readonly track3Dark: Float32Field<PointerTypes>
    /** Overdrives the track (0.0 to 1.0) */
    readonly track3Dirt: Float32Field<PointerTypes>
    /** Steps until the track begins again (1 to 16) */
    readonly track3Length: Int32Field<PointerTypes>
    /** 0 quarter, 1 half, 2 normal, 3 one and a half, 4 double */
    readonly track3Speed: Int32Field<PointerTypes>
    /** Octaves up or down (-2 to 2) */
    readonly track3Octave: Int32Field<PointerTypes>
    /** How freely it plays (0.0 to 1.0) */
    readonly track3Loose: Float32Field<PointerTypes>
    /** How much goes to the reverb (0.0 to 1.0) */
    readonly track3Hall: Float32Field<PointerTypes>
    /** How much goes to the echo (0.0 to 1.0) */
    readonly track3Echo: Float32Field<PointerTypes>
    /** Position between left and right (-1.0 to 1.0) */
    readonly track3Pan: Float32Field<PointerTypes>
    /** Volume of the track (0.0 to 1.0) */
    readonly track3Level: Float32Field<PointerTypes>
    /** Mutes the track */
    readonly track3Mute: BooleanField<PointerTypes>
    /** Sound of the track (0 to 7) */
    readonly track4Sound: Int32Field<PointerTypes>
    /** Knob 1 of the sound (0.0 to 1.0) */
    readonly track4ToneA: Float32Field<PointerTypes>
    /** Knob 2 of the sound (0.0 to 1.0) */
    readonly track4ToneB: Float32Field<PointerTypes>
    /** Knob 3 of the sound (0.0 to 1.0) */
    readonly track4ToneC: Float32Field<PointerTypes>
    /** Knob 4 of the sound (0.0 to 1.0) */
    readonly track4ToneD: Float32Field<PointerTypes>
    /** How slowly a note begins (0.0 to 1.0) */
    readonly track4Attack: Float32Field<PointerTypes>
    /** How long a note sounds (0.0 to 1.0) */
    readonly track4Decay: Float32Field<PointerTypes>
    /** Takes the highs away (0.0 to 1.0) */
    readonly track4Dark: Float32Field<PointerTypes>
    /** Overdrives the track (0.0 to 1.0) */
    readonly track4Dirt: Float32Field<PointerTypes>
    /** Steps until the track begins again (1 to 16) */
    readonly track4Length: Int32Field<PointerTypes>
    /** 0 quarter, 1 half, 2 normal, 3 one and a half, 4 double */
    readonly track4Speed: Int32Field<PointerTypes>
    /** Octaves up or down (-2 to 2) */
    readonly track4Octave: Int32Field<PointerTypes>
    /** How freely it plays (0.0 to 1.0) */
    readonly track4Loose: Float32Field<PointerTypes>
    /** How much goes to the reverb (0.0 to 1.0) */
    readonly track4Hall: Float32Field<PointerTypes>
    /** How much goes to the echo (0.0 to 1.0) */
    readonly track4Echo: Float32Field<PointerTypes>
    /** Position between left and right (-1.0 to 1.0) */
    readonly track4Pan: Float32Field<PointerTypes>
    /** Volume of the track (0.0 to 1.0) */
    readonly track4Level: Float32Field<PointerTypes>
    /** Mutes the track */
    readonly track4Mute: BooleanField<PointerTypes>
    /** Sound of the track, 0 string, 1 star, 2 cloud, 3 robot, 4 console, 5 bottle, 6 saw */
    readonly track5Sound: Int32Field<PointerTypes>
    /** Knob 1 of the sound (0.0 to 1.0) */
    readonly track5ToneA: Float32Field<PointerTypes>
    /** Knob 2 of the sound (0.0 to 1.0) */
    readonly track5ToneB: Float32Field<PointerTypes>
    /** Knob 3 of the sound (0.0 to 1.0) */
    readonly track5ToneC: Float32Field<PointerTypes>
    /** Knob 4 of the sound (0.0 to 1.0) */
    readonly track5ToneD: Float32Field<PointerTypes>
    /** How slowly a note begins (0.0 to 1.0) */
    readonly track5Attack: Float32Field<PointerTypes>
    /** How long a note sounds (0.0 to 1.0) */
    readonly track5Decay: Float32Field<PointerTypes>
    /** Takes the highs away (0.0 to 1.0) */
    readonly track5Dark: Float32Field<PointerTypes>
    /** Overdrives the track (0.0 to 1.0) */
    readonly track5Dirt: Float32Field<PointerTypes>
    /** Steps until the track begins again (1 to 16) */
    readonly track5Length: Int32Field<PointerTypes>
    /** 0 quarter, 1 half, 2 normal, 3 one and a half, 4 double */
    readonly track5Speed: Int32Field<PointerTypes>
    /** Octaves up or down (-2 to 2) */
    readonly track5Octave: Int32Field<PointerTypes>
    /** How freely it plays (0.0 to 1.0) */
    readonly track5Loose: Float32Field<PointerTypes>
    /** How much goes to the reverb (0.0 to 1.0) */
    readonly track5Hall: Float32Field<PointerTypes>
    /** How much goes to the echo (0.0 to 1.0) */
    readonly track5Echo: Float32Field<PointerTypes>
    /** Position between left and right (-1.0 to 1.0) */
    readonly track5Pan: Float32Field<PointerTypes>
    /** Volume of the track (0.0 to 1.0) */
    readonly track5Level: Float32Field<PointerTypes>
    /** Mutes the track */
    readonly track5Mute: BooleanField<PointerTypes>
    /** Sound of the track, 0 string, 1 star, 2 cloud, 3 robot, 4 console, 5 bottle, 6 saw */
    readonly track6Sound: Int32Field<PointerTypes>
    /** Knob 1 of the sound (0.0 to 1.0) */
    readonly track6ToneA: Float32Field<PointerTypes>
    /** Knob 2 of the sound (0.0 to 1.0) */
    readonly track6ToneB: Float32Field<PointerTypes>
    /** Knob 3 of the sound (0.0 to 1.0) */
    readonly track6ToneC: Float32Field<PointerTypes>
    /** Knob 4 of the sound (0.0 to 1.0) */
    readonly track6ToneD: Float32Field<PointerTypes>
    /** How slowly a note begins (0.0 to 1.0) */
    readonly track6Attack: Float32Field<PointerTypes>
    /** How long a note sounds (0.0 to 1.0) */
    readonly track6Decay: Float32Field<PointerTypes>
    /** Takes the highs away (0.0 to 1.0) */
    readonly track6Dark: Float32Field<PointerTypes>
    /** Overdrives the track (0.0 to 1.0) */
    readonly track6Dirt: Float32Field<PointerTypes>
    /** Steps until the track begins again (1 to 16) */
    readonly track6Length: Int32Field<PointerTypes>
    /** 0 quarter, 1 half, 2 normal, 3 one and a half, 4 double */
    readonly track6Speed: Int32Field<PointerTypes>
    /** Octaves up or down (-2 to 2) */
    readonly track6Octave: Int32Field<PointerTypes>
    /** How freely it plays (0.0 to 1.0) */
    readonly track6Loose: Float32Field<PointerTypes>
    /** How much goes to the reverb (0.0 to 1.0) */
    readonly track6Hall: Float32Field<PointerTypes>
    /** How much goes to the echo (0.0 to 1.0) */
    readonly track6Echo: Float32Field<PointerTypes>
    /** Position between left and right (-1.0 to 1.0) */
    readonly track6Pan: Float32Field<PointerTypes>
    /** Volume of the track (0.0 to 1.0) */
    readonly track6Level: Float32Field<PointerTypes>
    /** Mutes the track */
    readonly track6Mute: BooleanField<PointerTypes>
    /** Sound of the track, 0 string, 1 star, 2 cloud, 3 robot, 4 console, 5 bottle, 6 saw */
    readonly track7Sound: Int32Field<PointerTypes>
    /** Knob 1 of the sound (0.0 to 1.0) */
    readonly track7ToneA: Float32Field<PointerTypes>
    /** Knob 2 of the sound (0.0 to 1.0) */
    readonly track7ToneB: Float32Field<PointerTypes>
    /** Knob 3 of the sound (0.0 to 1.0) */
    readonly track7ToneC: Float32Field<PointerTypes>
    /** Knob 4 of the sound (0.0 to 1.0) */
    readonly track7ToneD: Float32Field<PointerTypes>
    /** How slowly a note begins (0.0 to 1.0) */
    readonly track7Attack: Float32Field<PointerTypes>
    /** How long a note sounds (0.0 to 1.0) */
    readonly track7Decay: Float32Field<PointerTypes>
    /** Takes the highs away (0.0 to 1.0) */
    readonly track7Dark: Float32Field<PointerTypes>
    /** Overdrives the track (0.0 to 1.0) */
    readonly track7Dirt: Float32Field<PointerTypes>
    /** Steps until the track begins again (1 to 16) */
    readonly track7Length: Int32Field<PointerTypes>
    /** 0 quarter, 1 half, 2 normal, 3 one and a half, 4 double */
    readonly track7Speed: Int32Field<PointerTypes>
    /** Octaves up or down (-2 to 2) */
    readonly track7Octave: Int32Field<PointerTypes>
    /** How freely it plays (0.0 to 1.0) */
    readonly track7Loose: Float32Field<PointerTypes>
    /** How much goes to the reverb (0.0 to 1.0) */
    readonly track7Hall: Float32Field<PointerTypes>
    /** How much goes to the echo (0.0 to 1.0) */
    readonly track7Echo: Float32Field<PointerTypes>
    /** Position between left and right (-1.0 to 1.0) */
    readonly track7Pan: Float32Field<PointerTypes>
    /** Volume of the track (0.0 to 1.0) */
    readonly track7Level: Float32Field<PointerTypes>
    /** Mutes the track */
    readonly track7Mute: BooleanField<PointerTypes>
    /** Sound of the track, 0 string, 1 star, 2 cloud, 3 robot, 4 console, 5 bottle, 6 saw */
    readonly track8Sound: Int32Field<PointerTypes>
    /** Knob 1 of the sound (0.0 to 1.0) */
    readonly track8ToneA: Float32Field<PointerTypes>
    /** Knob 2 of the sound (0.0 to 1.0) */
    readonly track8ToneB: Float32Field<PointerTypes>
    /** Knob 3 of the sound (0.0 to 1.0) */
    readonly track8ToneC: Float32Field<PointerTypes>
    /** Knob 4 of the sound (0.0 to 1.0) */
    readonly track8ToneD: Float32Field<PointerTypes>
    /** How slowly a note begins (0.0 to 1.0) */
    readonly track8Attack: Float32Field<PointerTypes>
    /** How long a note sounds (0.0 to 1.0) */
    readonly track8Decay: Float32Field<PointerTypes>
    /** Takes the highs away (0.0 to 1.0) */
    readonly track8Dark: Float32Field<PointerTypes>
    /** Overdrives the track (0.0 to 1.0) */
    readonly track8Dirt: Float32Field<PointerTypes>
    /** Steps until the track begins again (1 to 16) */
    readonly track8Length: Int32Field<PointerTypes>
    /** 0 quarter, 1 half, 2 normal, 3 one and a half, 4 double */
    readonly track8Speed: Int32Field<PointerTypes>
    /** Octaves up or down (-2 to 2) */
    readonly track8Octave: Int32Field<PointerTypes>
    /** How freely it plays (0.0 to 1.0) */
    readonly track8Loose: Float32Field<PointerTypes>
    /** How much goes to the reverb (0.0 to 1.0) */
    readonly track8Hall: Float32Field<PointerTypes>
    /** How much goes to the echo (0.0 to 1.0) */
    readonly track8Echo: Float32Field<PointerTypes>
    /** Position between left and right (-1.0 to 1.0) */
    readonly track8Pan: Float32Field<PointerTypes>
    /** Volume of the track (0.0 to 1.0) */
    readonly track8Level: Float32Field<PointerTypes>
    /** Mutes the track */
    readonly track8Mute: BooleanField<PointerTypes>
}

/** A small groove machine: four drums and four instruments, magic on every step, and tricks to press while it plays */
export interface ZappelDeviceBox extends InstrumentDeviceSchemaBox {
    field<K extends keyof ZappelDeviceBoxFields>(name: K): Option<ZappelDeviceBoxFields[K]>
    field(name: string): Option<Field>
}

export interface ZappelDeviceBoxUndefinedFields {
    /** steps */
    readonly steps: ArrayField<Int32Field<PointerTypes>>
}

export interface ZappelDeviceBoxUndefined extends SchemaObjectField {
    field<K extends keyof ZappelDeviceBoxUndefinedFields>(name: K): Option<ZappelDeviceBoxUndefinedFields[K]>
    field(name: string): Option<Field>
}
