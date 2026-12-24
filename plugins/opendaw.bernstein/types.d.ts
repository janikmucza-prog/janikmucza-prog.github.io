// @generated from the schema.json of opendaw.bernstein 1.0.0, do not edit.
import type {Option} from "@opendaw/lib-std"
import type {BooleanField, Field, Float32Field, InstrumentDeviceSchemaBox, Int32Field, PointerTypes} from "@opendaw/lib-box"

export interface BernsteinDeviceBoxFields {
    /** Volume in dB (-36 to 6) */
    readonly volume: Float32Field<PointerTypes>
    /** 0 three oscillators, 1 saw and pulse with a sub, 2 a swarm of saws */
    readonly oscillatorModel: Int32Field<PointerTypes>
    /** 0 ladder, 1 cascade, 2 bite, 3 wave */
    readonly filterModel: Int32Field<PointerTypes>
    /** 0 mono with legato, 1 poly */
    readonly voicingMode: Int32Field<PointerTypes>
    /** Voices a note (1 to 4) */
    readonly unison: Int32Field<PointerTypes>
    /** Unison detune in cents (0 to 60) */
    readonly detune: Float32Field<PointerTypes>
    /** Stereo width of the voices (0.0 to 1.0) */
    readonly width: Float32Field<PointerTypes>
    /** Glide time, up to three seconds (0.0 to 1.0) */
    readonly glide: Float32Field<PointerTypes>
    /** How much the voices differ, as old circuits do (0.0 to 1.0) */
    readonly drift: Float32Field<PointerTypes>
    /** Octave of oscillator A (-2 to 2) */
    readonly octaveA: Int32Field<PointerTypes>
    /** Octave of oscillator B (-2 to 2) */
    readonly octaveB: Int32Field<PointerTypes>
    /** Octave of oscillator C (-2 to 2) */
    readonly octaveC: Int32Field<PointerTypes>
    /** Tuning of oscillator A in semitones (-12 to 12) */
    readonly tuneA: Float32Field<PointerTypes>
    /** Tuning of oscillator B in semitones (-12 to 12) */
    readonly tuneB: Float32Field<PointerTypes>
    /** Tuning of oscillator C in semitones (-12 to 12) */
    readonly tuneC: Float32Field<PointerTypes>
    /** Shape of oscillator A: triangle, saw, square, narrow pulse (0.0 to 1.0) */
    readonly shapeA: Float32Field<PointerTypes>
    /** Shape of oscillator B: triangle, saw, square, narrow pulse (0.0 to 1.0) */
    readonly shapeB: Float32Field<PointerTypes>
    /** Shape of oscillator C: triangle, saw, square, narrow pulse (0.0 to 1.0) */
    readonly shapeC: Float32Field<PointerTypes>
    /** Level of oscillator A (0.0 to 1.0) */
    readonly levelA: Float32Field<PointerTypes>
    /** Level of oscillator B (0.0 to 1.0) */
    readonly levelB: Float32Field<PointerTypes>
    /** Level of oscillator C (0.0 to 1.0) */
    readonly levelC: Float32Field<PointerTypes>
    /** Level of the noise (0.0 to 1.0) */
    readonly noise: Float32Field<PointerTypes>
    /** Oscillator B restarts with A */
    readonly sync: BooleanField<PointerTypes>
    /** How far the filter envelope raises oscillator B, up to three octaves (0.0 to 1.0) */
    readonly sweep: Float32Field<PointerTypes>
    /** How far oscillator A bends the pitch of B and C (0.0 to 1.0) */
    readonly cross: Float32Field<PointerTypes>
    /** Level of oscillator A times B (0.0 to 1.0) */
    readonly ring: Float32Field<PointerTypes>
    /** Cutoff of the high pass in Hz (10 to 2000) */
    readonly highPass: Float32Field<PointerTypes>
    /** Cutoff of the filter in Hz (20 to 20000) */
    readonly cutoff: Float32Field<PointerTypes>
    /** Resonance */
    readonly resonance: Float32Field<PointerTypes>
    /** How hard the filter is driven (0.0 to 1.0) */
    readonly drive: Float32Field<PointerTypes>
    /** Ladder and cascade: slope from steep to flat, bite: low to high pass, wave: low pass, notch, high pass (0.0 to 1.0) */
    readonly character: Float32Field<PointerTypes>
    /** How far the filter envelope moves the cutoff (-1.0 to 1.0) */
    readonly filterEnvelope: Float32Field<PointerTypes>
    /** How much the cutoff follows the key (0.0 to 1.0) */
    readonly filterKeys: Float32Field<PointerTypes>
    /** How much the velocity opens the filter (0.0 to 1.0) */
    readonly filterVelocity: Float32Field<PointerTypes>
    /** How much of the filter's output goes in again (0.0 to 1.0) */
    readonly feedback: Float32Field<PointerTypes>
    /** Amp Attack */
    readonly attack: Float32Field<PointerTypes>
    /** Amp Decay */
    readonly decay: Float32Field<PointerTypes>
    /** Amp Sustain */
    readonly sustain: Float32Field<PointerTypes>
    /** Amp Release */
    readonly release: Float32Field<PointerTypes>
    /** How much the velocity sets the level (0.0 to 1.0) */
    readonly velocity: Float32Field<PointerTypes>
    /** Filter Attack */
    readonly filterAttack: Float32Field<PointerTypes>
    /** Filter Decay */
    readonly filterDecay: Float32Field<PointerTypes>
    /** Filter Sustain */
    readonly filterSustain: Float32Field<PointerTypes>
    /** Filter Release */
    readonly filterRelease: Float32Field<PointerTypes>
    /** 0 sine, 1 triangle, 2 falling saw, 3 square, 4 random */
    readonly lfoAShape: Int32Field<PointerTypes>
    /** LFO A Rate */
    readonly lfoARate: Float32Field<PointerTypes>
    /** Seconds until it is all there (0 to 5) */
    readonly lfoADelay: Float32Field<PointerTypes>
    /** Vibrato (0.0 to 1.0) */
    readonly lfoAPitch: Float32Field<PointerTypes>
    /** Moves the shapes of the oscillators (0.0 to 1.0) */
    readonly lfoAShapes: Float32Field<PointerTypes>
    /** 0 sine, 1 triangle, 2 falling saw, 3 square, 4 random */
    readonly lfoBShape: Int32Field<PointerTypes>
    /** LFO B Rate */
    readonly lfoBRate: Float32Field<PointerTypes>
    /** Moves the cutoff (0.0 to 1.0) */
    readonly lfoBFilter: Float32Field<PointerTypes>
    /** Tremolo (0.0 to 1.0) */
    readonly lfoBVolume: Float32Field<PointerTypes>
    /** 0 as its rate says, 1 to 7: one turn in four bars, two bars, a bar, 1/2, 1/4, 1/8, 1/16 */
    readonly lfoBSync: Int32Field<PointerTypes>
    /** Amount of the ensemble (0.0 to 1.0) */
    readonly chorus: Float32Field<PointerTypes>
    /** Chorus Rate */
    readonly chorusRate: Float32Field<PointerTypes>
    /** Amount of the echo (0.0 to 1.0) */
    readonly echo: Float32Field<PointerTypes>
    /** 0 to 7: 1/16, 1/8 triplet, 1/8, 1/4 triplet, dotted 1/8, 1/4, dotted 1/4, 1/2 */
    readonly echoTime: Int32Field<PointerTypes>
    /** Echo Feedback */
    readonly echoFeedback: Float32Field<PointerTypes>
    /** Amount of the hall (0.0 to 1.0) */
    readonly hall: Float32Field<PointerTypes>
    /** Hall Size */
    readonly hallSize: Float32Field<PointerTypes>
    /** Amount of the phaser (0.0 to 1.0) */
    readonly phaser: Float32Field<PointerTypes>
    /** Speed of the phaser in Hz (0.02 to 8) */
    readonly phaserRate: Float32Field<PointerTypes>
    /** 0 off, 1 up, 2 down, 3 up and down, 4 random, 5 as played */
    readonly arpeggio: Int32Field<PointerTypes>
    /** 0 to 7: 1/16, 1/8 triplet, 1/8, 1/4 triplet, dotted 1/8, 1/4, dotted 1/4, 1/2 */
    readonly arpeggioTime: Int32Field<PointerTypes>
    /** How many octaves it climbs (1 to 4) */
    readonly arpeggioOctaves: Int32Field<PointerTypes>
    /** How long its notes last (0.0 to 1.0) */
    readonly arpeggioLength: Float32Field<PointerTypes>
}

/** A warm polyphonic synthesizer with three kinds of oscillators, four kinds of filters, analog drift, ensemble, echo and hall */
export interface BernsteinDeviceBox extends InstrumentDeviceSchemaBox {
    field<K extends keyof BernsteinDeviceBoxFields>(name: K): Option<BernsteinDeviceBoxFields[K]>
    field(name: string): Option<Field>
}
