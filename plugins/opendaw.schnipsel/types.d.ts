// @generated from the schema.json of opendaw.schnipsel 1.0.0, do not edit.
import type {Option} from "@opendaw/lib-std"
import type {ArrayField, BooleanField, Field, Float32Field, InstrumentDeviceSchemaBox, Int32Field, PointerField, PointerTypes, SchemaObjectField} from "@opendaw/lib-box"

export interface SchnipselDeviceBoxFields {
    /** Volume in dB (-36 to 6) */
    readonly volume: Float32Field<PointerTypes>
    /** Active sequence (0 to 15) */
    readonly patternIndex: Int32Field<PointerTypes>
    /** How far every second step moves, in steps (-0.75 to 0.75) */
    readonly swing: Float32Field<PointerTypes>
    /** How many sequences play one after the other (1 to 16) */
    readonly chain: Int32Field<PointerTypes>
    /** Level of the low range in dB, -36 is off */
    readonly bass: Float32Field<PointerTypes>
    /** Level of the high range in dB, -36 is off */
    readonly treble: Float32Field<PointerTypes>
    /** From dry to only the reverb, for the parts with reverb (0.0 to 1.0) */
    readonly reverbMix: Float32Field<PointerTypes>
    /** Plays the recorded knob movements */
    readonly motion: BooleanField<PointerTypes>
    /** part: 0 to 9, default 0 */
    readonly part: Int32Field<PointerTypes>
    /** 16 sequences of steps, their recorded knob movements and the knobs they were saved with */
    readonly patterns: ArrayField<SchnipselDeviceBoxUndefined>
    /** The own sample of part 1 (null = none) */
    readonly part1File: PointerField<PointerTypes>
    /** The own sample (0) or one of the built in sounds (1 to 150), ten of a kind */
    readonly part1Sample: Int32Field<PointerTypes>
    /** Where the sample starts (0.0 to 0.9) */
    readonly part1Start: Float32Field<PointerTypes>
    /** How much of the sample plays (0.01 to 1.0) */
    readonly part1Length: Float32Field<PointerTypes>
    /** Darker to the left, open at 1.0 */
    readonly part1HiCut: Float32Field<PointerTypes>
    /** Playback speed in semitones (-24 to 24) */
    readonly part1Speed: Float32Field<PointerTypes>
    /** How far the pitch envelope bends (-1.0 to 1.0) */
    readonly part1PitchInt: Float32Field<PointerTypes>
    /** Attack of the pitch envelope */
    readonly part1PitchAttack: Float32Field<PointerTypes>
    /** Decay of the pitch envelope, 1.0 is off */
    readonly part1PitchDecay: Float32Field<PointerTypes>
    /** Volume of the part */
    readonly part1Level: Float32Field<PointerTypes>
    /** Position between left and right (-1.0 to 1.0) */
    readonly part1Pan: Float32Field<PointerTypes>
    /** Attack of the volume */
    readonly part1Attack: Float32Field<PointerTypes>
    /** Decay of the volume, 1.0 is off */
    readonly part1Decay: Float32Field<PointerTypes>
    /** How late the sample starts, up to half a second */
    readonly part1Delay: Float32Field<PointerTypes>
    /** Plays the sample backwards */
    readonly part1Reverse: BooleanField<PointerTypes>
    /** Repeats the sample */
    readonly part1Loop: BooleanField<PointerTypes>
    /** Sends the part through the reverb */
    readonly part1Reverb: BooleanField<PointerTypes>
    /** Mutes the part */
    readonly part1Mute: BooleanField<PointerTypes>
    /** The own sample of part 2 (null = none) */
    readonly part2File: PointerField<PointerTypes>
    /** The own sample (0) or one of the built in sounds (1 to 150), ten of a kind */
    readonly part2Sample: Int32Field<PointerTypes>
    /** Where the sample starts (0.0 to 0.9) */
    readonly part2Start: Float32Field<PointerTypes>
    /** How much of the sample plays (0.01 to 1.0) */
    readonly part2Length: Float32Field<PointerTypes>
    /** Darker to the left, open at 1.0 */
    readonly part2HiCut: Float32Field<PointerTypes>
    /** Playback speed in semitones (-24 to 24) */
    readonly part2Speed: Float32Field<PointerTypes>
    /** How far the pitch envelope bends (-1.0 to 1.0) */
    readonly part2PitchInt: Float32Field<PointerTypes>
    /** Attack of the pitch envelope */
    readonly part2PitchAttack: Float32Field<PointerTypes>
    /** Decay of the pitch envelope, 1.0 is off */
    readonly part2PitchDecay: Float32Field<PointerTypes>
    /** Volume of the part */
    readonly part2Level: Float32Field<PointerTypes>
    /** Position between left and right (-1.0 to 1.0) */
    readonly part2Pan: Float32Field<PointerTypes>
    /** Attack of the volume */
    readonly part2Attack: Float32Field<PointerTypes>
    /** Decay of the volume, 1.0 is off */
    readonly part2Decay: Float32Field<PointerTypes>
    /** How late the sample starts, up to half a second */
    readonly part2Delay: Float32Field<PointerTypes>
    /** Plays the sample backwards */
    readonly part2Reverse: BooleanField<PointerTypes>
    /** Repeats the sample */
    readonly part2Loop: BooleanField<PointerTypes>
    /** Sends the part through the reverb */
    readonly part2Reverb: BooleanField<PointerTypes>
    /** Mutes the part */
    readonly part2Mute: BooleanField<PointerTypes>
    /** The own sample of part 3 (null = none) */
    readonly part3File: PointerField<PointerTypes>
    /** The own sample (0) or one of the built in sounds (1 to 150), ten of a kind */
    readonly part3Sample: Int32Field<PointerTypes>
    /** Where the sample starts (0.0 to 0.9) */
    readonly part3Start: Float32Field<PointerTypes>
    /** How much of the sample plays (0.01 to 1.0) */
    readonly part3Length: Float32Field<PointerTypes>
    /** Darker to the left, open at 1.0 */
    readonly part3HiCut: Float32Field<PointerTypes>
    /** Playback speed in semitones (-24 to 24) */
    readonly part3Speed: Float32Field<PointerTypes>
    /** How far the pitch envelope bends (-1.0 to 1.0) */
    readonly part3PitchInt: Float32Field<PointerTypes>
    /** Attack of the pitch envelope */
    readonly part3PitchAttack: Float32Field<PointerTypes>
    /** Decay of the pitch envelope, 1.0 is off */
    readonly part3PitchDecay: Float32Field<PointerTypes>
    /** Volume of the part */
    readonly part3Level: Float32Field<PointerTypes>
    /** Position between left and right (-1.0 to 1.0) */
    readonly part3Pan: Float32Field<PointerTypes>
    /** Attack of the volume */
    readonly part3Attack: Float32Field<PointerTypes>
    /** Decay of the volume, 1.0 is off */
    readonly part3Decay: Float32Field<PointerTypes>
    /** How late the sample starts, up to half a second */
    readonly part3Delay: Float32Field<PointerTypes>
    /** Plays the sample backwards */
    readonly part3Reverse: BooleanField<PointerTypes>
    /** Repeats the sample */
    readonly part3Loop: BooleanField<PointerTypes>
    /** Sends the part through the reverb */
    readonly part3Reverb: BooleanField<PointerTypes>
    /** Mutes the part */
    readonly part3Mute: BooleanField<PointerTypes>
    /** The own sample of part 4 (null = none) */
    readonly part4File: PointerField<PointerTypes>
    /** The own sample (0) or one of the built in sounds (1 to 150), ten of a kind */
    readonly part4Sample: Int32Field<PointerTypes>
    /** Where the sample starts (0.0 to 0.9) */
    readonly part4Start: Float32Field<PointerTypes>
    /** How much of the sample plays (0.01 to 1.0) */
    readonly part4Length: Float32Field<PointerTypes>
    /** Darker to the left, open at 1.0 */
    readonly part4HiCut: Float32Field<PointerTypes>
    /** Playback speed in semitones (-24 to 24) */
    readonly part4Speed: Float32Field<PointerTypes>
    /** How far the pitch envelope bends (-1.0 to 1.0) */
    readonly part4PitchInt: Float32Field<PointerTypes>
    /** Attack of the pitch envelope */
    readonly part4PitchAttack: Float32Field<PointerTypes>
    /** Decay of the pitch envelope, 1.0 is off */
    readonly part4PitchDecay: Float32Field<PointerTypes>
    /** Volume of the part */
    readonly part4Level: Float32Field<PointerTypes>
    /** Position between left and right (-1.0 to 1.0) */
    readonly part4Pan: Float32Field<PointerTypes>
    /** Attack of the volume */
    readonly part4Attack: Float32Field<PointerTypes>
    /** Decay of the volume, 1.0 is off */
    readonly part4Decay: Float32Field<PointerTypes>
    /** How late the sample starts, up to half a second */
    readonly part4Delay: Float32Field<PointerTypes>
    /** Plays the sample backwards */
    readonly part4Reverse: BooleanField<PointerTypes>
    /** Repeats the sample */
    readonly part4Loop: BooleanField<PointerTypes>
    /** Sends the part through the reverb */
    readonly part4Reverb: BooleanField<PointerTypes>
    /** Mutes the part */
    readonly part4Mute: BooleanField<PointerTypes>
    /** The own sample of part 5 (null = none) */
    readonly part5File: PointerField<PointerTypes>
    /** The own sample (0) or one of the built in sounds (1 to 150), ten of a kind */
    readonly part5Sample: Int32Field<PointerTypes>
    /** Where the sample starts (0.0 to 0.9) */
    readonly part5Start: Float32Field<PointerTypes>
    /** How much of the sample plays (0.01 to 1.0) */
    readonly part5Length: Float32Field<PointerTypes>
    /** Darker to the left, open at 1.0 */
    readonly part5HiCut: Float32Field<PointerTypes>
    /** Playback speed in semitones (-24 to 24) */
    readonly part5Speed: Float32Field<PointerTypes>
    /** How far the pitch envelope bends (-1.0 to 1.0) */
    readonly part5PitchInt: Float32Field<PointerTypes>
    /** Attack of the pitch envelope */
    readonly part5PitchAttack: Float32Field<PointerTypes>
    /** Decay of the pitch envelope, 1.0 is off */
    readonly part5PitchDecay: Float32Field<PointerTypes>
    /** Volume of the part */
    readonly part5Level: Float32Field<PointerTypes>
    /** Position between left and right (-1.0 to 1.0) */
    readonly part5Pan: Float32Field<PointerTypes>
    /** Attack of the volume */
    readonly part5Attack: Float32Field<PointerTypes>
    /** Decay of the volume, 1.0 is off */
    readonly part5Decay: Float32Field<PointerTypes>
    /** How late the sample starts, up to half a second */
    readonly part5Delay: Float32Field<PointerTypes>
    /** Plays the sample backwards */
    readonly part5Reverse: BooleanField<PointerTypes>
    /** Repeats the sample */
    readonly part5Loop: BooleanField<PointerTypes>
    /** Sends the part through the reverb */
    readonly part5Reverb: BooleanField<PointerTypes>
    /** Mutes the part */
    readonly part5Mute: BooleanField<PointerTypes>
    /** The own sample of part 6 (null = none) */
    readonly part6File: PointerField<PointerTypes>
    /** The own sample (0) or one of the built in sounds (1 to 150), ten of a kind */
    readonly part6Sample: Int32Field<PointerTypes>
    /** Where the sample starts (0.0 to 0.9) */
    readonly part6Start: Float32Field<PointerTypes>
    /** How much of the sample plays (0.01 to 1.0) */
    readonly part6Length: Float32Field<PointerTypes>
    /** Darker to the left, open at 1.0 */
    readonly part6HiCut: Float32Field<PointerTypes>
    /** Playback speed in semitones (-24 to 24) */
    readonly part6Speed: Float32Field<PointerTypes>
    /** How far the pitch envelope bends (-1.0 to 1.0) */
    readonly part6PitchInt: Float32Field<PointerTypes>
    /** Attack of the pitch envelope */
    readonly part6PitchAttack: Float32Field<PointerTypes>
    /** Decay of the pitch envelope, 1.0 is off */
    readonly part6PitchDecay: Float32Field<PointerTypes>
    /** Volume of the part */
    readonly part6Level: Float32Field<PointerTypes>
    /** Position between left and right (-1.0 to 1.0) */
    readonly part6Pan: Float32Field<PointerTypes>
    /** Attack of the volume */
    readonly part6Attack: Float32Field<PointerTypes>
    /** Decay of the volume, 1.0 is off */
    readonly part6Decay: Float32Field<PointerTypes>
    /** How late the sample starts, up to half a second */
    readonly part6Delay: Float32Field<PointerTypes>
    /** Plays the sample backwards */
    readonly part6Reverse: BooleanField<PointerTypes>
    /** Repeats the sample */
    readonly part6Loop: BooleanField<PointerTypes>
    /** Sends the part through the reverb */
    readonly part6Reverb: BooleanField<PointerTypes>
    /** Mutes the part */
    readonly part6Mute: BooleanField<PointerTypes>
    /** The own sample of part 7 (null = none) */
    readonly part7File: PointerField<PointerTypes>
    /** The own sample (0) or one of the built in sounds (1 to 150), ten of a kind */
    readonly part7Sample: Int32Field<PointerTypes>
    /** Where the sample starts (0.0 to 0.9) */
    readonly part7Start: Float32Field<PointerTypes>
    /** How much of the sample plays (0.01 to 1.0) */
    readonly part7Length: Float32Field<PointerTypes>
    /** Darker to the left, open at 1.0 */
    readonly part7HiCut: Float32Field<PointerTypes>
    /** Playback speed in semitones (-24 to 24) */
    readonly part7Speed: Float32Field<PointerTypes>
    /** How far the pitch envelope bends (-1.0 to 1.0) */
    readonly part7PitchInt: Float32Field<PointerTypes>
    /** Attack of the pitch envelope */
    readonly part7PitchAttack: Float32Field<PointerTypes>
    /** Decay of the pitch envelope, 1.0 is off */
    readonly part7PitchDecay: Float32Field<PointerTypes>
    /** Volume of the part */
    readonly part7Level: Float32Field<PointerTypes>
    /** Position between left and right (-1.0 to 1.0) */
    readonly part7Pan: Float32Field<PointerTypes>
    /** Attack of the volume */
    readonly part7Attack: Float32Field<PointerTypes>
    /** Decay of the volume, 1.0 is off */
    readonly part7Decay: Float32Field<PointerTypes>
    /** How late the sample starts, up to half a second */
    readonly part7Delay: Float32Field<PointerTypes>
    /** Plays the sample backwards */
    readonly part7Reverse: BooleanField<PointerTypes>
    /** Repeats the sample */
    readonly part7Loop: BooleanField<PointerTypes>
    /** Sends the part through the reverb */
    readonly part7Reverb: BooleanField<PointerTypes>
    /** Mutes the part */
    readonly part7Mute: BooleanField<PointerTypes>
    /** The own sample of part 8 (null = none) */
    readonly part8File: PointerField<PointerTypes>
    /** The own sample (0) or one of the built in sounds (1 to 150), ten of a kind */
    readonly part8Sample: Int32Field<PointerTypes>
    /** Where the sample starts (0.0 to 0.9) */
    readonly part8Start: Float32Field<PointerTypes>
    /** How much of the sample plays (0.01 to 1.0) */
    readonly part8Length: Float32Field<PointerTypes>
    /** Darker to the left, open at 1.0 */
    readonly part8HiCut: Float32Field<PointerTypes>
    /** Playback speed in semitones (-24 to 24) */
    readonly part8Speed: Float32Field<PointerTypes>
    /** How far the pitch envelope bends (-1.0 to 1.0) */
    readonly part8PitchInt: Float32Field<PointerTypes>
    /** Attack of the pitch envelope */
    readonly part8PitchAttack: Float32Field<PointerTypes>
    /** Decay of the pitch envelope, 1.0 is off */
    readonly part8PitchDecay: Float32Field<PointerTypes>
    /** Volume of the part */
    readonly part8Level: Float32Field<PointerTypes>
    /** Position between left and right (-1.0 to 1.0) */
    readonly part8Pan: Float32Field<PointerTypes>
    /** Attack of the volume */
    readonly part8Attack: Float32Field<PointerTypes>
    /** Decay of the volume, 1.0 is off */
    readonly part8Decay: Float32Field<PointerTypes>
    /** How late the sample starts, up to half a second */
    readonly part8Delay: Float32Field<PointerTypes>
    /** Plays the sample backwards */
    readonly part8Reverse: BooleanField<PointerTypes>
    /** Repeats the sample */
    readonly part8Loop: BooleanField<PointerTypes>
    /** Sends the part through the reverb */
    readonly part8Reverb: BooleanField<PointerTypes>
    /** Mutes the part */
    readonly part8Mute: BooleanField<PointerTypes>
    /** The own sample of part 9 (null = none) */
    readonly part9File: PointerField<PointerTypes>
    /** The own sample (0) or one of the built in sounds (1 to 150), ten of a kind */
    readonly part9Sample: Int32Field<PointerTypes>
    /** Where the sample starts (0.0 to 0.9) */
    readonly part9Start: Float32Field<PointerTypes>
    /** How much of the sample plays (0.01 to 1.0) */
    readonly part9Length: Float32Field<PointerTypes>
    /** Darker to the left, open at 1.0 */
    readonly part9HiCut: Float32Field<PointerTypes>
    /** Playback speed in semitones (-24 to 24) */
    readonly part9Speed: Float32Field<PointerTypes>
    /** How far the pitch envelope bends (-1.0 to 1.0) */
    readonly part9PitchInt: Float32Field<PointerTypes>
    /** Attack of the pitch envelope */
    readonly part9PitchAttack: Float32Field<PointerTypes>
    /** Decay of the pitch envelope, 1.0 is off */
    readonly part9PitchDecay: Float32Field<PointerTypes>
    /** Volume of the part */
    readonly part9Level: Float32Field<PointerTypes>
    /** Position between left and right (-1.0 to 1.0) */
    readonly part9Pan: Float32Field<PointerTypes>
    /** Attack of the volume */
    readonly part9Attack: Float32Field<PointerTypes>
    /** Decay of the volume, 1.0 is off */
    readonly part9Decay: Float32Field<PointerTypes>
    /** How late the sample starts, up to half a second */
    readonly part9Delay: Float32Field<PointerTypes>
    /** Plays the sample backwards */
    readonly part9Reverse: BooleanField<PointerTypes>
    /** Repeats the sample */
    readonly part9Loop: BooleanField<PointerTypes>
    /** Sends the part through the reverb */
    readonly part9Reverb: BooleanField<PointerTypes>
    /** Mutes the part */
    readonly part9Mute: BooleanField<PointerTypes>
    /** The own sample of part 10 (null = none) */
    readonly part10File: PointerField<PointerTypes>
    /** The own sample (0) or one of the built in sounds (1 to 150), ten of a kind */
    readonly part10Sample: Int32Field<PointerTypes>
    /** Where the sample starts (0.0 to 0.9) */
    readonly part10Start: Float32Field<PointerTypes>
    /** How much of the sample plays (0.01 to 1.0) */
    readonly part10Length: Float32Field<PointerTypes>
    /** Darker to the left, open at 1.0 */
    readonly part10HiCut: Float32Field<PointerTypes>
    /** Playback speed in semitones (-24 to 24) */
    readonly part10Speed: Float32Field<PointerTypes>
    /** How far the pitch envelope bends (-1.0 to 1.0) */
    readonly part10PitchInt: Float32Field<PointerTypes>
    /** Attack of the pitch envelope */
    readonly part10PitchAttack: Float32Field<PointerTypes>
    /** Decay of the pitch envelope, 1.0 is off */
    readonly part10PitchDecay: Float32Field<PointerTypes>
    /** Volume of the part */
    readonly part10Level: Float32Field<PointerTypes>
    /** Position between left and right (-1.0 to 1.0) */
    readonly part10Pan: Float32Field<PointerTypes>
    /** Attack of the volume */
    readonly part10Attack: Float32Field<PointerTypes>
    /** Decay of the volume, 1.0 is off */
    readonly part10Decay: Float32Field<PointerTypes>
    /** How late the sample starts, up to half a second */
    readonly part10Delay: Float32Field<PointerTypes>
    /** Plays the sample backwards */
    readonly part10Reverse: BooleanField<PointerTypes>
    /** Repeats the sample */
    readonly part10Loop: BooleanField<PointerTypes>
    /** Sends the part through the reverb */
    readonly part10Reverb: BooleanField<PointerTypes>
    /** Mutes the part */
    readonly part10Mute: BooleanField<PointerTypes>
}

/** A sample machine with ten parts, own samples, step and motion sequences, chains and a reverb */
export interface SchnipselDeviceBox extends InstrumentDeviceSchemaBox {
    field<K extends keyof SchnipselDeviceBoxFields>(name: K): Option<SchnipselDeviceBoxFields[K]>
    field(name: string): Option<Field>
}

export interface SchnipselDeviceBoxUndefinedFields {
    /** steps */
    readonly steps: ArrayField<Int32Field<PointerTypes>>
    /** skipped: any, default 0 */
    readonly skipped: Int32Field<PointerTypes>
    /** motion */
    readonly motion: ArrayField<Int32Field<PointerTypes>>
    /** sound */
    readonly sound: ArrayField<Int32Field<PointerTypes>>
    /** sources */
    readonly sources: ArrayField<Int32Field<PointerTypes>>
}

export interface SchnipselDeviceBoxUndefined extends SchemaObjectField {
    field<K extends keyof SchnipselDeviceBoxUndefinedFields>(name: K): Option<SchnipselDeviceBoxUndefinedFields[K]>
    field(name: string): Option<Field>
}
