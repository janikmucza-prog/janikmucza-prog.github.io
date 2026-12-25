const n=`type seconds = number;

type bipolar = number;

type int = number;

type Nullable<T> = T | null;

type float = number;

type unitValue = number;

type ppqn = number;

type Interpolation = {
    type: "none";
} | {
    type: "linear";
} | {
    type: "curve";
    slope: unitValue;
};

declare const Interpolation: {
    readonly None: {
        readonly type: "none";
    };
    readonly Linear: {
        readonly type: "linear";
    };
    readonly Curve: (slope: unitValue) => {
        readonly type: "linear";
    } | {
        readonly type: "curve";
        readonly slope: number;
    };
};

declare enum TransientPlayMode {
    Once = 0,
    Repeat = 1,
    Pingpong = 2
}

type AudioData = AudioInfo & {
    frames: ReadonlyArray<Float32Array<SharedArrayBuffer>>;
};

declare namespace AudioData {
    const count: () => number;
    const create: (sampleRate: number, numberOfFrames: number, numberOfChannels: number) => AudioData;
    const zeroNonFinite: (audio: AudioData) => AudioData;
}

type AudioInfo = {
    sampleRate: number;
    numberOfFrames: number;
    numberOfChannels: number;
};

declare namespace AudioInfo {
    const of: ({ sampleRate, numberOfFrames, numberOfChannels }: AudioInfo) => AudioInfo;
}

declare namespace Chord {
    const Major: ReadonlyArray<int>;
    const Minor: ReadonlyArray<int>;
    const Minor7: ReadonlyArray<int>;
    const Minor9: ReadonlyArray<int>;
    const Dominant7: ReadonlyArray<int>;
    const NoteLabels: string[];
    const compile: (scale: ReadonlyArray<int>, root: int, variation: int, n: int) => ReadonlyArray<int>;
    const toString: (midiNote: int) => string;
}

declare class FFT {
    #private;
    static reverse(i: int): number;
    constructor(n: int);
    process(real: Float32Array, imag: Float32Array): void;
    inverse(real: Float32Array, imag: Float32Array): void;
}

declare enum Mixing {
    Linear = 0,
    EqualPower = 1
}

type samples = number;

type bpm = number;

declare const PPQN: {
    readonly Bar: number;
    readonly Quarter: 960;
    readonly SemiQuaver: number;
    readonly fromSignature: (nominator: int, denominator: int) => number;
    readonly toParts: (ppqn: ppqn, nominator?: int, denominator?: int) => {
        readonly bars: number;
        readonly beats: number;
        readonly semiquavers: number;
        readonly ticks: number;
    };
    readonly secondsToPulses: (seconds: seconds, bpm: bpm) => ppqn;
    readonly pulsesToSeconds: (pulses: ppqn, bpm: bpm) => seconds;
    readonly secondsToBpm: (seconds: seconds, pulses: ppqn) => bpm;
    readonly samplesToPulses: (samples: samples, bpm: bpm, sampleRate: number) => ppqn;
    readonly pulsesToSamples: (pulses: ppqn, bpm: bpm, sampleRate: number) => number;
    readonly toString: (pulses: ppqn, nominator?: int, denominator?: int) => string;
};

declare const midiToHz: (note?: number, baseFrequency?: number) => number;

declare const dbToGain: (db: number) => number;

declare const gainToDb: (gain: number) => number;

declare namespace WavFile {
    export const decodeFloats: (buffer: ArrayBuffer) => AudioData;
    export const isSixteenBit: (head: Uint8Array) => boolean;
    export const decodePcm: (buffer: ArrayBuffer) => PcmData;
    export const encodePcm: (pcm: PcmData) => ArrayBuffer;
    type AudioBufferLike = {
        readonly sampleRate: number;
        readonly length: number;
        readonly numberOfChannels: number;
        getChannelData(channel: number): Float32Array;
    };
    /**
     * Encode the audio as a 16-bit PCM WAV file. Float samples are clamped
     * to [-1, 1] and scaled to int16. Same input shape as \`encodeFloats\`
     * (\`AudioData\` or \`AudioBufferLike\`); output is a complete RIFF/WAVE
     * ArrayBuffer ready to drop into a Blob or pass to importers expecting
     * standard 16-bit WAV.
     */
    export const encodeInts16: (audio: AudioData | AudioBufferLike, maxLength?: int) => ArrayBuffer;
    export const encodeInts24: (audio: AudioData | AudioBufferLike, maxLength?: int) => ArrayBuffer;
    export const encodeFloats: (audio: AudioData | AudioBufferLike, maxLength?: int) => ArrayBuffer;
    export {};
}

declare enum ClassicWaveform {
    sine = 0,
    triangle = 1,
    saw = 2,
    square = 3
}

declare enum AudioSendRouting {
    Pre = 0,
    Post = 1
}

declare enum VoicingMode {
    Monophonic = 0,
    Polyphonic = 1
}

/**
 * A sample known to the studio. Obtain one via {@link Api.addSample} or {@link Api.listSamples}.
 */
interface Sample {
    /** Unique id of the sample (uuid string) */
    readonly uuid: string;
    /** Display name */
    readonly name: string;
    /** Length in seconds */
    readonly duration: seconds;
    /** Detected or assigned tempo (0 = unknown, plays in seconds when placed on the timeline) */
    readonly bpm: number;
    /** Sample rate in Hz */
    readonly sample_rate: number;
    /** Where the sample came from, a recording keeps its exact length when placed */
    readonly origin?: "openDAW" | "community" | "recording" | "import";
}

/**
 * Reference to a soundfont (.sf2) file known to the studio
 */
interface SoundfontFile {
    /** Unique id of the file (uuid string) */
    readonly uuid: string;
    /** Display name */
    readonly name: string;
}

/**
 * Recursive partial used for construction props. Functions and read-only references are ignored.
 * @internal
 */
type DeepPartial<T> = {
    [K in keyof T]?: T[K] extends (...args: never[]) => unknown ? never : T[K] extends ReadonlyArray<infer E> ? ReadonlyArray<DeepPartial<E>> : T[K] extends object ? DeepPartial<T[K]> : T[K];
};

/** @internal building block of {@link ParameterPath} */
type Primitive = number | boolean;

/** @internal building block of {@link ParameterPath} */
type Reference = {
    readonly uuid: string;
};

/** @internal building block of {@link ParameterPath} */
type Shallower = [
    never,
    0,
    1,
    2
];

/**
 * All automatable parameter paths of an object, e.g. \`"cutoff"\`, \`"lfo.rate"\`, \`"oscillators.0.volume"\`.
 * Used by {@link AudioUnit.addValueTrack} and {@link Modulator.assign}. The editor completes valid paths.
 * @internal
 */
type ParameterPath<T> = ParameterPathAt<T, 3>;

/** @internal building block of {@link ParameterPath} */
type ParameterPathAt<T, D extends number> = D extends 0 ? never : {
    [K in keyof T & string]: T[K] extends (...args: never[]) => unknown ? never : T[K] extends Reference ? never : T[K] extends Primitive ? K : T[K] extends ReadonlyArray<infer E> ? E extends Primitive ? \`\${K}.\${number}\` : E extends Reference ? never : \`\${K}.\${number}.\${ParameterPathAt<E, Shallower[D]>}\` : T[K] extends object ? \`\${K}.\${ParameterPathAt<T[K], Shallower[D]>}\` : never;
}[keyof T & string];

// ---------------------------------------------------------------------------------------------------------
// Sends
// ---------------------------------------------------------------------------------------------------------
/**
 * A send tap from a unit's channel strip to an aux or group bus
 */
interface Send {
    /** Unique id */
    readonly uuid: string;
    /** The unit this send originates from */
    readonly audioUnit: AnyAudioUnit;
    /** The bus receiving the signal */
    readonly target: AuxAudioUnit | GroupAudioUnit;
    /** Send amount in dB (-inf to 0) */
    amount: number;
    /** Pan position (-1.0 = left, 0.0 = center, 1.0 = right) */
    pan: bipolar;
    /** Pre-fader or post-fader tap */
    mode: "pre" | "post";
    /** Order in the send list */
    readonly index: int;
    /** Remove this send */
    remove(): void;
}

/**
 * Units that can send their signal to buses
 */
interface Sendable {
    /** All sends of this unit ordered by index */
    readonly sends: ReadonlyArray<Send>;
    /**
     * Add a send to an auxiliary or group unit
     * @param target - The destination unit
     * @param props - Send configuration ({@link Send})
     * @example
     * \`\`\`ts
     * const reverb = project.addAuxUnit({label: "Reverb"})
     * reverb.addAudioEffect("Reverb", {decay: 0.7})
     * synth.addSend(reverb, {amount: -12})
     * \`\`\`
     */
    addSend(target: AuxAudioUnit | GroupAudioUnit, props?: Partial<Pick<Send, "amount" | "pan" | "mode">>): Send;
}

// ---------------------------------------------------------------------------------------------------------
// Devices
// ---------------------------------------------------------------------------------------------------------
/**
 * Common surface of instruments and effects
 */
interface Device {
    /** Unique id */
    readonly uuid: string;
    /** Custom label */
    label: string;
    /** Enable or bypass the device */
    enabled: boolean;
    /** Collapse the device editor in the studio */
    minimized: boolean;
    /** Remove this device from its host */
    remove(): void;
}

/**
 * A MIDI or audio effect sitting in a chain
 */
interface Effect extends Device {
    /** Position in the effect chain (0 = first) */
    readonly index: int;
    /** Move this effect to another position in its chain */
    move(index: int): void;
}

/**
 * Effect processing notes before they reach the instrument
 */
interface MIDIEffect extends Effect {
    /** Effect type identifier */
    readonly key: keyof MIDIEffects;
    /** The audio unit this effect belongs to */
    readonly audioUnit: AnyAudioUnit;
}

/**
 * Effect processing the audio signal after the instrument
 */
interface AudioEffect extends Effect {
    /** Effect type identifier */
    readonly key: keyof AudioEffects;
    /** The audio unit this effect belongs to */
    readonly audioUnit: AnyAudioUnit;
}

/**
 * Anything the studio can tap as a sidechain source: a unit's channel strip, an instrument, an effect, a Playfield slot or a composite layer
 */
type SideChainSource = AnyAudioUnit | AnyInstrument | AnyAudioEffect | PlayfieldSlot | InstrumentCompositeLayer | AudioEffectCompositeEntry;

/**
 * Effects that can listen to an external detection source
 */
interface SideChainable {
    /** External detection source (null = the effect listens to its own input) */
    sideChain: Nullable<SideChainSource>;
}

// ---- MIDI effects
/**
 * Scriptable MIDI effect. See {@link ScriptDevice}
 */
interface SpielwerkEffect extends MIDIEffect, ScriptDevice {
    /** Always "Spielwerk" */
    readonly key: "Spielwerk";
}

/**
 * MIDI effect types by key. Use the keys with {@link MIDIEffectHost.addMIDIEffect}
 */
interface MIDIEffects extends PluginMIDIEffects {
    /** {@link SpielwerkEffect} */
    "Spielwerk": SpielwerkEffect;
    /** {@link MIDIFxBundlerEffect} */
    "FxBundler": MIDIFxBundlerEffect;
}

/**
 * Any MIDI effect
 */
/**
 * A MIDI effect scripts reach but cannot edit yet: a WebCLAP plugin or a placeholder for an unknown device.
 * Label, enabled, minimized, move and remove work, its parameters are not exposed
 */
interface UnsupportedMIDIEffect extends Effect {
    /** "WebCLAP" or "Unknown" */
    readonly key: "WebCLAP" | "Unknown";
    /** The audio unit this effect belongs to */
    readonly audioUnit: AnyAudioUnit;
}

type AnyMIDIEffect = MIDIEffects[keyof MIDIEffects] | UnsupportedMIDIEffect;

// ---- Audio effects
/**
 * Routes the signal at its chain position into a group or auxiliary bus (a 1:1 cable, unity into the bus).
 * \`pass\` is the level the chain continues at: -inf (default) means the unit sounds only through the bus,
 * 0 dB keeps a full copy on the chain. No target, or a disabled sink, sends nothing.
 */
interface SinkEffect extends AudioEffect {
    /** Always "Sink" */
    readonly key: "Sink";
    /** The bus receiving the signal, null = nothing is sent */
    target: Nullable<GroupAudioUnit | AuxAudioUnit>;
    /** Level the signal continues down the chain at, in dB (-inf to 0, default -inf) */
    pass: float;
}

/**
 * Scriptable audio effect. See {@link ScriptDevice}
 */
interface WerkstattEffect extends AudioEffect, ScriptDevice {
    /** Always "Werkstatt" */
    readonly key: "Werkstatt";
}

/**
 * One entry (layer) of a parallel effect composite hosting its own effect chain
 */
interface AudioEffectCompositeEntry extends AudioEffectHost {
    /** Unique id */
    readonly uuid: string;
    /** The composite this entry belongs to */
    readonly composite: AudioEffectCompositeEffect | StereoSplitEffect | MidSideSplitEffect | FrequencySplitEffect;
    /** Position in the composite */
    readonly index: int;
    /** Entry gain in dB (default 0) */
    gain: float;
    /** Mute the entry */
    mute: boolean;
    /** Solo the entry */
    solo: boolean;
    /** Send audio into the entry, its output stays on (default true, only honoured by {@link AudioEffectCompositeEffect}) */
    send: boolean;
    /** Pan (-1.0 to 1.0, default 0.0) */
    pan: bipolar;
    /** Remove the entry (only possible on {@link AudioEffectCompositeEffect}) */
    remove(): void;
}

/**
 * Runs several effect chains in parallel and mixes them back
 */
interface AudioEffectCompositeEffect extends AudioEffect {
    /** Always "Composite" */
    readonly key: "Composite";
    /** Dry level in dB (default -inf) */
    dry: float;
    /** Wet level in dB (default 0) */
    wet: float;
    /** All entries ordered by index */
    readonly entries: ReadonlyArray<AudioEffectCompositeEntry>;
    /** Add a parallel entry */
    addEntry(props?: Partial<Pick<AudioEffectCompositeEntry, "gain" | "mute" | "solo" | "send" | "pan">>): AudioEffectCompositeEntry;
}

/**
 * Processes left and right channels through their own chains (entries are fixed: 0 = left, 1 = right)
 */
interface StereoSplitEffect extends AudioEffect {
    /** Always "StereoSplit" */
    readonly key: "StereoSplit";
    /** Dry level in dB (default -inf) */
    dry: float;
    /** Wet level in dB (default 0) */
    wet: float;
    /** Fixed entries: [left, right] */
    readonly entries: ReadonlyArray<AudioEffectCompositeEntry>;
}

/**
 * Processes the mid and the side through their own chains (entries are fixed: 0 = mid, 1 = side)
 */
interface MidSideSplitEffect extends AudioEffect {
    /** Always "MidSideSplit" */
    readonly key: "MidSideSplit";
    /** Dry level in dB (default -inf) */
    dry: float;
    /** Wet level in dB (default 0) */
    wet: float;
    /** Fixed entries: [mid, side] */
    readonly entries: ReadonlyArray<AudioEffectCompositeEntry>;
}

/**
 * Splits the signal into four frequency bands, each with its own chain (Low, Low Mid, High Mid, High)
 */
interface FrequencySplitEffect extends AudioEffect {
    /** Always "FrequencySplit" */
    readonly key: "FrequencySplit";
    /** Dry level in dB (default -inf) */
    dry: float;
    /** Wet level in dB (default 0) */
    wet: float;
    /** Crossover Low / Low Mid in Hz (20 to 20000, default 200) */
    crossover1: float;
    /** Crossover Low Mid / High Mid in Hz (20 to 20000, default 1000) */
    crossover2: float;
    /** Crossover High Mid / High in Hz (20 to 20000, default 5000) */
    crossover3: float;
    /** Fixed entries: [Low, Low Mid, High Mid, High] */
    readonly entries: ReadonlyArray<AudioEffectCompositeEntry>;
}

/**
 * One mapping of an {@link FxBundlerMacro}: the parameter moves by \`min + (max - min) * macro value\`, in its normalized
 * range (-1 to 1), from where its own knob stands. A min above max reverses the direction.
 */
interface FxBundlerMapping {
    /** Offset at macro value 0 (-1 to 1, default 0) */
    min: bipolar;
    /** Offset at macro value 1 (-1 to 1, default 0.5) */
    max: bipolar;
    /** Remove the mapping */
    remove(): void;
}

/**
 * A macro of an FX Bundler: one value that moves every mapped parameter inside the bundler
 */
interface FxBundlerMacro {
    /** Name shown in the bundler */
    label: string;
    /** Macro value (0 to 1, default 0) */
    value: unitValue;
    /** The parameters this macro moves */
    readonly mappings: ReadonlyArray<FxBundlerMapping>;
    /**
     * Map a parameter of a device inside the bundler
     * @param target - A device in the bundler's chain, or an inner bundler or its macro, never a device inside that inner bundler
     * @param parameter - Parameter path, e.g. \`"feedback"\`
     * @param range - Offsets at macro 0 and 1 (default 0 and 0.5)
     * @example
     * \`\`\`ts
     * const bundler = synth.addAudioEffect("FxBundler")
     * const delay = bundler.addAudioEffect("Delay")
     * bundler.addMacro({label: "Space"}).map(delay, "feedback", {min: 0, max: 0.4})
     * \`\`\`
     */
    map<T extends Automatable>(target: T, parameter: ParameterPath<T>, range?: Partial<Pick<FxBundlerMapping, "min" | "max">>): FxBundlerMapping;
    /** Remove the macro and its mappings */
    remove(): void;
}

/**
 * The macros of an FX Bundler
 */
interface FxBundlerMacros {
    /** Macros ordered by index */
    readonly macros: ReadonlyArray<FxBundlerMacro>;
    /** Add a macro */
    addMacro(props?: Partial<Pick<FxBundlerMacro, "label" | "value">>): FxBundlerMacro;
}

/**
 * Holds a chain of audio effects as one device, blended with the dry input, with macros
 */
interface AudioFxBundlerEffect extends AudioEffect, AudioEffectHost, FxBundlerMacros {
    /** Always "FxBundler" */
    readonly key: "FxBundler";
    /** Level of the input in dB (default -inf) */
    dry: float;
    /** Level of the chain in dB (default 0) */
    wet: float;
}

/**
 * Holds a chain of MIDI effects as one device, with macros
 */
interface MIDIFxBundlerEffect extends MIDIEffect, MIDIEffectHost, FxBundlerMacros {
    /** Always "FxBundler" */
    readonly key: "FxBundler";
}

/**
 * Audio effect types by key. Use the keys with {@link AudioEffectHost.addAudioEffect}
 */
interface AudioEffects extends PluginAudioEffects {
    /** {@link WerkstattEffect} */
    "Werkstatt": WerkstattEffect;
    /** {@link SinkEffect} */
    "Sink": SinkEffect;
    /** {@link AudioEffectCompositeEffect} */
    "Composite": AudioEffectCompositeEffect;
    /** {@link StereoSplitEffect} */
    "StereoSplit": StereoSplitEffect;
    /** {@link MidSideSplitEffect} */
    "MidSideSplit": MidSideSplitEffect;
    /** {@link FrequencySplitEffect} */
    "FrequencySplit": FrequencySplitEffect;
    /** {@link AudioFxBundlerEffect} */
    "FxBundler": AudioFxBundlerEffect;
}

/**
 * Any audio effect
 */
/**
 * An audio effect scripts reach but cannot edit yet: a WebCLAP plugin, Modular or a placeholder for an unknown device.
 * Label, enabled, minimized, move and remove work, its parameters are not exposed
 */
interface UnsupportedAudioEffect extends Effect {
    /** "WebCLAP", "Modular" or "Unknown" */
    readonly key: "WebCLAP" | "Modular" | "Unknown";
    /** The audio unit this effect belongs to */
    readonly audioUnit: AnyAudioUnit;
}

type AnyAudioEffect = AudioEffects[keyof AudioEffects] | UnsupportedAudioEffect;

// ---- Effect hosts
/**
 * Anything with a MIDI effect chain (units, Playfield slots, instrument composite layers)
 */
interface MIDIEffectHost {
    /** MIDI effects ordered by index */
    readonly midiEffects: ReadonlyArray<AnyMIDIEffect>;
    /**
     * Add a MIDI effect
     * @param key - Effect type
     * @param props - Initial parameter values
     * @param index - Insert position (default: end of chain)
     * @example
     * \`\`\`ts
     * synth.addMIDIEffect("Arpeggio", {rate: 9, octaves: 2})
     * \`\`\`
     */
    addMIDIEffect<K extends keyof MIDIEffects>(key: K, props?: DeepPartial<MIDIEffects[K]>, index?: int): MIDIEffects[K];
}

/**
 * Anything with an audio effect chain (units, Playfield slots, instrument composite layers, composite entries)
 */
interface AudioEffectHost {
    /** Audio effects ordered by index */
    readonly audioEffects: ReadonlyArray<AnyAudioEffect>;
    /**
     * Add an audio effect
     * @param key - Effect type
     * @param props - Initial parameter values
     * @param index - Insert position (default: end of chain)
     * @example
     * \`\`\`ts
     * synth.addAudioEffect("Delay", {delay: 13, feedback: 0.4, wet: -9})
     * const composite = synth.addAudioEffect("Composite")
     * composite.addEntry({label: "Crushed"}).addAudioEffect("Crusher", {bits: 8})
     * \`\`\`
     */
    addAudioEffect<K extends keyof AudioEffects>(key: K, props?: DeepPartial<AudioEffects[K]>, index?: int): AudioEffects[K];
}

// ---- Script devices (Werkstatt, Apparat, Spielwerk)
/**
 * A \`// @param\` declared by a script
 */
interface ScriptParameter {
    /** Parameter name as declared in the script */
    readonly label: string;
    /** Declaration order */
    readonly index: int;
    /** Current value (in the declared range) */
    value: float;
    /** Default value from the declaration */
    readonly defaultValue: float;
}

/**
 * A \`// @sample\` declared by a script
 */
interface ScriptSample {
    /** Sample slot name as declared in the script */
    readonly label: string;
    /** Declaration order */
    readonly index: int;
    /** Assigned sample (null = none) */
    sample: Nullable<Sample>;
}

/**
 * Common surface of the scriptable devices Werkstatt, Apparat and Spielwerk
 */
interface ScriptDevice {
    /** The script source. Setting it re-declares the parameters and samples from its \`// @param\` / \`// @sample\` lines */
    code: string;
    /** Declared parameters */
    readonly parameters: ReadonlyArray<ScriptParameter>;
    /** Declared sample slots */
    readonly samples: ReadonlyArray<ScriptSample>;
    /** Find a parameter by its declared name */
    parameter(label: string): ScriptParameter;
    /** Find a sample slot by its declared name */
    sample(label: string): ScriptSample;
}

// ---- Instruments
/**
 * The sound source of an instrument unit
 */
interface Instrument extends Device {
    /** Instrument type identifier */
    readonly key: keyof Instruments;
    /** The audio unit this instrument belongs to */
    readonly audioUnit: InstrumentAudioUnit;
    /** Icon name (see IconSymbol) */
    icon: string;
    /**
     * Removes the whole audio unit. Use {@link InstrumentAudioUnit.setInstrument} to swap the instrument.
     * An instrument inside an {@link InstrumentCompositeLayer} removes that layer instead
     */
    remove(): void;
}

/**
 * One slot (pad) of the Playfield drum machine
 */
interface PlayfieldSlot extends MIDIEffectHost, AudioEffectHost {
    /** Unique id */
    readonly uuid: string;
    /** The Playfield this slot belongs to */
    readonly playfield: Playfield;
    /** The sample played by this slot */
    readonly sample: Sample;
    /** MIDI note triggering this slot (0 to 127) */
    note: int;
    /** The note the slot's instrument plays when triggered (0 to 127, default 60) */
    key: int;
    /** Icon name */
    icon: string;
    /** Enable the slot */
    enabled: boolean;
    /** Collapse the slot editor */
    minimized: boolean;
    /** Mute the slot */
    mute: boolean;
    /** Solo the slot */
    solo: boolean;
    /** Exclusive: a new hit stops any other exclusive slot (hi-hat choke) */
    exclude: boolean;
    /** Polyphonic playback (overlapping hits) */
    polyphone: boolean;
    /** Gate mode: 0 = Off (play to end), 1 = On (stop on note-off), 2 = Loop */
    gate: 0 | 1 | 2;
    /** Pitch in cents (-1200 to 1200, default 0) */
    pitch: float;
    /** Sample start (0.0 to 1.0, default 0.0) */
    sampleStart: unitValue;
    /** Sample end (0.0 to 1.0, default 1.0) */
    sampleEnd: unitValue;
    /** Attack in seconds (0.001 to 5.0, default 0.001) */
    attack: float;
    /** Release in seconds (0.001 to 5.0, default 0.02) */
    release: float;
    /** Volume in dB (default 0) */
    volume: float;
    /** Pan (-1.0 to 1.0, default 0.0) */
    panning: bipolar;
    /** Remove the slot */
    remove(): void;
}

/**
 * Drum machine playing one sample per note
 */
interface Playfield extends Instrument {
    /** Always "Playfield" */
    readonly key: "Playfield";
    /** All slots ordered by note */
    readonly slots: ReadonlyArray<PlayfieldSlot>;
    /** Slot at the given note (null = empty) */
    slot(note: int): Nullable<PlayfieldSlot>;
    /**
     * Assign a sample to a note. Replaces an existing slot at that note.
     * @param sample - The sample to play
     * @param props - Slot settings (\`note\` defaults to the next free note starting at 60)
     * @example
     * \`\`\`ts
     * const samples = await openDAW.listSamples()
     * const drums = project.addInstrumentUnit("Playfield", {label: "Drums"})
     * drums.instrument.addSample(samples[0], {note: 36})
     * \`\`\`
     */
    addSample(sample: Sample, props?: Partial<Omit<PlayfieldSlot, "uuid" | "playfield" | "sample" | "midiEffects" | "audioEffects" | "addMIDIEffect" | "addAudioEffect" | "remove">>): PlayfieldSlot;
    /** Pads playing an instrument, ordered by note (pads playing a sample are {@link slots}) */
    readonly pads: ReadonlyArray<PlayfieldPad>;
    /**
     * Put an instrument on a note. Replaces an existing pad or slot at that note.
     * @param key - Instrument type, see {@link PadInstruments}
     * @param props - Instrument settings
     * @param pad - Pad settings (\`note\` defaults to the next free note starting at 60)
     * @example
     * \`\`\`ts
     * const drums = project.addInstrumentUnit("Playfield", {label: "Drums"}).instrument
     * drums.addPad("OpenDrumKick", {decay: 0.7}, {note: 36})
     * drums.addPad("OpenDrumHat", {decay: 0.13}, {note: 42, exclude: true})
     * \`\`\`
     */
    addPad<K extends keyof PadInstruments>(key: K, props?: DeepPartial<PadInstruments[K]>, pad?: Partial<Pick<PlayfieldPad, "note" | "key" | "gain" | "pan" | "mute" | "solo" | "exclude" | "minimized">>): PlayfieldPad & {
        /** The instrument this pad plays, typed by the given key */
        readonly instrument: PadInstruments[K];
    };
}

/**
 * Instruments that can play on a {@link PlayfieldPad}: every layer instrument except Playfield, Instrument Composite and
 * Nano (a sample goes on a pad with {@link Playfield.addSample})
 */
type PadInstruments = Omit<LayerInstruments, "Playfield" | "InstrumentComposite" | "Nano">;

/**
 * One pad of the Playfield playing an instrument, with its own MIDI and audio effect chains and its own strip
 */
interface PlayfieldPad extends MIDIEffectHost, AudioEffectHost {
    /** Unique id */
    readonly uuid: string;
    /** The Playfield this pad belongs to */
    readonly playfield: Playfield;
    /** The instrument this pad plays */
    readonly instrument: PadInstruments[keyof PadInstruments];
    /** MIDI note triggering this pad (0 to 127) */
    note: int;
    /** The note the pad's instrument plays when triggered (0 to 127, default 60) */
    key: int;
    /** Pad gain in dB (default 0) */
    gain: float;
    /** Pan (-1.0 to 1.0, default 0.0) */
    pan: bipolar;
    /** Mute the pad */
    mute: boolean;
    /** Solo the pad */
    solo: boolean;
    /** Exclusive: a new hit stops any other exclusive pad (hi-hat choke) */
    exclude: boolean;
    /** Collapse the pad editor */
    minimized: boolean;
    /** Remove the pad with its instrument and effects */
    remove(): void;
}

/**
 * Instruments that can live in a layer of an {@link InstrumentComposite}: everything that plays notes inside the unit
 */
type LayerInstruments = Omit<Instruments, "Tape">;

/**
 * One layer of an {@link InstrumentComposite}: an instrument with its own MIDI and audio effect chains and its own strip
 */
interface InstrumentCompositeLayer extends MIDIEffectHost, AudioEffectHost {
    /** Unique id */
    readonly uuid: string;
    /** The composite this layer belongs to */
    readonly composite: InstrumentComposite;
    /** Position in the composite */
    readonly index: int;
    /** The instrument this layer plays */
    readonly instrument: LayerInstruments[keyof LayerInstruments];
    /** Layer gain in dB (default 0) */
    gain: float;
    /** Pan (-1.0 to 1.0, default 0.0) */
    pan: bipolar;
    /** Mute the layer (it keeps running, unmuting is instant) */
    mute: boolean;
    /** Solo the layer */
    solo: boolean;
    /** Collapse the layer editor */
    minimized: boolean;
    /**
     * Replace the layer's instrument. The layer keeps its strip and its effect chains
     * @param key - Instrument type
     * @param props - Instrument settings
     */
    setInstrument<K extends keyof LayerInstruments>(key: K, props?: DeepPartial<LayerInstruments[K]>): LayerInstruments[K];
    /** Remove the layer with its instrument and effects */
    remove(): void;
}

/**
 * Plays several instruments at once from the same notes, each in its own layer
 */
interface InstrumentComposite extends Instrument {
    /** Always "InstrumentComposite" */
    readonly key: "InstrumentComposite";
    /** All layers ordered by index */
    readonly layers: ReadonlyArray<InstrumentCompositeLayer>;
    /**
     * Add a layer playing the given instrument
     * @param key - Instrument type (everything except Tape)
     * @param props - Instrument settings
     * @param layer - Layer settings
     * @example
     * \`\`\`ts
     * const stack = project.addInstrumentUnit("InstrumentComposite", {label: "Stack"}).instrument
     * stack.addLayer("Vaporisateur", {label: "Pad"}).addAudioEffect("Reverb")
     * stack.addLayer("Nano", undefined, {gain: -6, pan: -0.5})
     * \`\`\`
     */
    addLayer<K extends keyof LayerInstruments>(key: K, props?: DeepPartial<LayerInstruments[K]>, layer?: Partial<Pick<InstrumentCompositeLayer, "gain" | "pan" | "mute" | "solo" | "minimized">>): InstrumentCompositeLayer & {
        /** The instrument this layer plays, typed by the given key */
        readonly instrument: LayerInstruments[K];
    };
}

/**
 * A MIDI CC parameter of the MIDI output device
 */
interface MIDIOutputParameter {
    /** Unique id */
    readonly uuid: string;
    /** Custom label */
    label: string;
    /** MIDI controller number (0 to 127, default 64) */
    controller: int;
    /** Value (0.0 to 1.0) */
    value: unitValue;
    /** Remove the parameter */
    remove(): void;
}

/**
 * Sends notes to an external MIDI device
 */
interface MIDIOutput extends Instrument {
    /** Always "MIDIOutput" */
    readonly key: "MIDIOutput";
    /** MIDI channel (0 to 15) */
    channel: int;
    /** Automatable CC parameters */
    readonly parameters: ReadonlyArray<MIDIOutputParameter>;
    /** Add a CC parameter */
    addParameter(props?: Partial<Pick<MIDIOutputParameter, "label" | "controller" | "value">>): MIDIOutputParameter;
}

/**
 * Tape audio player (hosts audio tracks)
 */
interface Tape extends Instrument {
    /** Always "Tape" */
    readonly key: "Tape";
    /** Flutter (0.0 to 1.0, default 0.2) */
    flutter: unitValue;
    /** Wow (0.0 to 1.0, default 0.05) */
    wow: unitValue;
    /** Noise (0.0 to 1.0, default 0.02) */
    noise: unitValue;
    /** Saturation (0.0 to 1.0, default 0.5) */
    saturation: unitValue;
}

/**
 * Scriptable instrument. See {@link ScriptDevice}
 */
interface Apparat extends Instrument, ScriptDevice {
    /** Always "Apparat" */
    readonly key: "Apparat";
}

/**
 * Instrument types by key. Use the keys with {@link Project.addInstrumentUnit}
 */
interface Instruments extends PluginInstruments {
    /** {@link Playfield} */
    "Playfield": Playfield;
    /** {@link MIDIOutput} */
    "MIDIOutput": MIDIOutput;
    /** {@link Tape} */
    "Tape": Tape;
    /** {@link Apparat} */
    "Apparat": Apparat;
    /** {@link InstrumentComposite} */
    "InstrumentComposite": InstrumentComposite;
}

/**
 * Any instrument
 */
/**
 * An instrument scripts reach but cannot edit yet: a WebCLAP plugin or a placeholder ("Noop").
 * Label, icon, enabled, minimized and remove work, its parameters are not exposed.
 * {@link InstrumentAudioUnit.setInstrument} replaces it with a supported instrument
 */
interface UnsupportedInstrument extends Device {
    /** "WebCLAP" or "Noop" */
    readonly key: "WebCLAP" | "Noop";
    /** The audio unit this instrument belongs to */
    readonly audioUnit: InstrumentAudioUnit;
    /** Icon name (see IconSymbol) */
    icon: string;
    /** Removes the whole audio unit */
    remove(): void;
}

type AnyInstrument = Instruments[keyof Instruments] | UnsupportedInstrument;

/**
 * Any instrument or effect
 */
type AnyDevice = AnyInstrument | AnyMIDIEffect | AnyAudioEffect;

/**
 * Anything with automatable parameters
 */
type Automatable = AnyDevice | AnyAudioUnit | Send | PlayfieldSlot | InstrumentCompositeLayer | AudioEffectCompositeEntry | ScriptParameter | MIDIOutputParameter | GrooveShuffle | AnyModulator | Modulation | FxBundlerMacro;

// ---------------------------------------------------------------------------------------------------------
// Audio units
// ---------------------------------------------------------------------------------------------------------
/**
 * The four unit kinds
 */
type AudioUnitKind = "instrument" | "auxiliary" | "group" | "output";

/**
 * A channel in the mixer: devices, tracks, volume, pan and routing
 */
interface AudioUnit extends MIDIEffectHost, AudioEffectHost {
    /** Unique id */
    readonly uuid: string;
    /** Unit type identifier */
    readonly kind: AudioUnitKind;
    /** Custom label */
    label: string;
    /** Output routing (null = unplugged). Defaults to the primary output */
    output: Nullable<OutputAudioUnit | GroupAudioUnit | AuxAudioUnit>;
    /** Volume in dB (-96 to 6, default 0) */
    volume: float;
    /** Pan (-1.0 = left, 0.0 = center, 1.0 = right) */
    panning: bipolar;
    /** Mute */
    mute: boolean;
    /** Solo */
    solo: boolean;
    /** Position in the project (instruments first, then aux, groups, output) */
    readonly index: int;
    /** All tracks ordered by index */
    readonly tracks: ReadonlyArray<AnyTrack>;
    /** Note tracks */
    readonly noteTracks: ReadonlyArray<NoteTrack>;
    /** Audio tracks */
    readonly audioTracks: ReadonlyArray<AudioTrack>;
    /** Automation tracks */
    readonly valueTracks: ReadonlyArray<ValueTrack>;
    /** Add a note track (only meaningful for note instruments) */
    addNoteTrack(props?: Partial<Pick<Track, "enabled">>, index?: int): NoteTrack;
    /** Add an audio track (only meaningful for audio instruments like Tape) */
    addAudioTrack(props?: Partial<Pick<Track, "enabled">>, index?: int): AudioTrack;
    /**
     * Add an automation track for a parameter
     * @param target - Any automatable object (this unit, a device, a send, ...)
     * @param parameter - Parameter path, e.g. \`"cutoff"\` or \`"lfo.rate"\`
     * @example
     * \`\`\`ts
     * const lane = synth.addValueTrack(synth.instrument, "cutoff")
     * lane.addRegion({duration: PPQN.Bar * 4}).addEvents([
     *     {position: 0, value: 0.2},
     *     {position: PPQN.Bar * 4, value: 0.9}
     * ])
     * \`\`\`
     */
    addValueTrack<T extends Automatable>(target: T, parameter: ParameterPath<T>, props?: Partial<Pick<Track, "enabled">>, index?: int): ValueTrack;
    /** The automation track controlling a parameter, if any */
    valueTrack<T extends Automatable>(target: T, parameter: ParameterPath<T>): Nullable<ValueTrack>;
    /** Remove this unit including all its tracks and devices (the output cannot be removed) */
    remove(): void;
}

/**
 * Unit hosting an instrument, created with {@link Project.addInstrumentUnit}
 */
interface InstrumentAudioUnit<K extends keyof Instruments = keyof Instruments> extends AudioUnit, Sendable {
    /** Always "instrument" */
    readonly kind: "instrument";
    /** The instrument, an {@link UnsupportedInstrument} for instruments scripts cannot edit yet */
    readonly instrument: [
        keyof Instruments
    ] extends [
        K
    ] ? AnyInstrument : Instruments[K];
    /**
     * Replace the instrument with another type (keeps effects and automation, and keeps note or audio tracks
     * unless the new instrument takes the other input, which replaces them with one empty track)
     * @example
     * \`\`\`ts
     * const nano = synth.setInstrument("Nano", {release: 0.5})
     * \`\`\`
     */
    setInstrument<N extends keyof Instruments>(key: N, props?: DeepPartial<Instruments[N]>): Instruments[N];
    /**
     * Encode the unit as an openDAW preset file (.odp), like Save as Preset in the studio. Without options it holds the
     * instrument only, \`effects: true\` keeps the effects (a rack preset), \`timeline: true\` the tracks and regions
     * @example
     * \`\`\`ts
     * await openDAW.saveFile(synth.encodePreset(), "preset.odp")
     * \`\`\`
     */
    encodePreset(options?: PresetOptions): ArrayBuffer;
}

/**
 * Options for {@link InstrumentAudioUnit.encodePreset}
 */
interface PresetOptions {
    /** Keep the audio and MIDI effects (default false) */
    effects?: boolean;
    /** Keep the tracks and regions (default false) */
    timeline?: boolean;
}

/**
 * Common surface of aux, group and output units
 */
interface BusAudioUnit extends AudioUnit {
    /** Icon name (see IconSymbol) */
    icon: string;
    /** CSS color of the bus */
    color: string;
}

/**
 * Send effect bus, fed by {@link Sendable.addSend}
 */
interface AuxAudioUnit extends BusAudioUnit, Sendable {
    /** Always "auxiliary" */
    readonly kind: "auxiliary";
}

/**
 * Group bus, fed by routing a unit's {@link AudioUnit.output} to it or by sends
 */
interface GroupAudioUnit extends BusAudioUnit, Sendable {
    /** Always "group" */
    readonly kind: "group";
}

/**
 * The primary output. Exactly one per project, cannot be removed
 */
interface OutputAudioUnit extends BusAudioUnit {
    /** Always "output" */
    readonly kind: "output";
}

/**
 * Any unit
 */
type AnyAudioUnit = InstrumentAudioUnit | AuxAudioUnit | GroupAudioUnit | OutputAudioUnit;

/**
 * Settings accepted when creating a unit
 */
type AudioUnitProps = Partial<Pick<AudioUnit, "label" | "volume" | "panning" | "mute" | "solo" | "output">>;

/**
 * Settings accepted when creating a bus unit
 */
type BusAudioUnitProps = AudioUnitProps & Partial<Pick<BusAudioUnit, "icon" | "color">>;

// ---------------------------------------------------------------------------------------------------------
// Timeline
// ---------------------------------------------------------------------------------------------------------
/**
 * The three track types
 */
type TrackType = "notes" | "audio" | "value";

/**
 * Lane of a unit holding regions (arrangement) and clips (launcher)
 */
interface Track {
    /** Unique id */
    readonly uuid: string;
    /** Track type */
    readonly type: TrackType;
    /** The audio unit or modulator this track belongs to */
    readonly owner: AnyAudioUnit | AnyModulator;
    /** The audio unit this track belongs to (null for modulator automation lanes) */
    readonly audioUnit: Nullable<AnyAudioUnit>;
    /** Enable or disable the track */
    enabled: boolean;
    /** Keep the track out of piano mode */
    excludePianoMode: boolean;
    /** Position within the owner */
    readonly index: int;
    /** Remove this track including its regions and clips */
    remove(): void;
}

/**
 * Content placed on the arrangement timeline
 */
interface Region {
    /** Unique id */
    readonly uuid: string;
    /** Start position in PPQN */
    position: ppqn;
    /** Length in PPQN (seconds for non-synced audio regions) */
    duration: number;
    /** End position (position + duration) */
    readonly complete: number;
    /** Mute the region */
    mute: boolean;
    /** Custom label */
    label: string;
    /** Color hue (0 to 360) */
    hue: int;
    /** Remove the region */
    remove(): void;
}

/**
 * Region repeating its content every \`loopDuration\`
 */
interface LoopableRegion extends Region {
    /** Loop cycle length in PPQN (seconds for non-synced audio regions) */
    loopDuration: number;
    /** Loop start offset in PPQN (seconds for non-synced audio regions) */
    loopOffset: number;
}

/**
 * Clip launch settings
 */
interface ClipPlayback {
    /** Loop the clip (default true) */
    loop: boolean;
    /** Play backwards */
    reverse: boolean;
    /** Speed index */
    speed: int;
    /** Launch quantisation index */
    quantise: int;
    /** Trigger mode index */
    trigger: int;
}

/**
 * Content in the clip launcher
 */
interface Clip {
    /** Unique id */
    readonly uuid: string;
    /** Slot index in the clip launcher */
    index: int;
    /** Length in PPQN (seconds for non-synced audio clips) */
    duration: number;
    /** Mute the clip */
    mute: boolean;
    /** Custom label */
    label: string;
    /** Color hue (0 to 360) */
    hue: int;
    /** Launch settings */
    readonly launch: ClipPlayback;
    /** Remove the clip */
    remove(): void;
}

/**
 * A single note
 */
interface NoteEvent {
    /** Unique id */
    readonly uuid: string;
    /** Start position in PPQN relative to the region or clip */
    position: ppqn;
    /** Length in PPQN (at least 1) */
    duration: ppqn;
    /** MIDI pitch (0 to 127, 60 = middle C) */
    pitch: int;
    /** Velocity (0.0 to 1.0) */
    velocity: unitValue;
    /** Fine-tuning in cents (-50 to 50) */
    cents: float;
    /** Repeat count (1 to 128) */
    playCount: int;
    /** Repeat timing curve (-1.0 to 1.0) */
    playCurve: bipolar;
    /** Length of each repeat (0.0 to 1.0, 1.0 = the full repeat), only with a play count above 1 */
    repeatLength: unitValue;
    /** Velocity ramp over the repeats (-1.0 fades out, 1.0 fades in, 0.0 = none), only with a play count above 1 */
    velocityFade: bipolar;
    /** Probability in percent (0 to 100). For a grouped note this is the chance of its group */
    chance: int;
    /** The chance group of the note, or null */
    readonly group: Nullable<NoteGroup>;
    /** Take the note out of its group, it plays with chance 100 again */
    leaveGroup(): void;
    /** Remove the note */
    remove(): void;
}

/**
 * How a {@link NoteGroup} plays: every note or none, or exactly one of them
 */
type NoteGroupMode = "play-all" | "play-one";

/**
 * Notes deciding their chance together, created with {@link NoteEventOwner.groupEvents}
 */
interface NoteGroup {
    /** Unique id */
    readonly uuid: string;
    /** Probability in percent (0 to 100) that the group plays in a pass */
    chance: int;
    /** Play every note or exactly one of them */
    mode: NoteGroupMode;
    /** The notes of the group */
    readonly events: ReadonlyArray<NoteEvent>;
    /** Dissolve the group, its notes play with chance 100 again */
    ungroup(): void;
}

/**
 * Settings accepted by {@link NoteEventOwner.addEvent}
 */
type NoteEventProps = Partial<Pick<NoteEvent, "position" | "duration" | "pitch" | "velocity" | "cents" | "playCount" | "playCurve" | "repeatLength" | "velocityFade" | "chance">>;

/**
 * Common surface of note regions and clips
 */
interface NoteEventOwner {
    /** All notes sorted by position */
    readonly events: ReadonlyArray<NoteEvent>;
    /** Add a note (defaults: position 0, duration 1/16, pitch 60, velocity 100/127) */
    addEvent(props?: NoteEventProps): NoteEvent;
    /**
     * Add many notes at once
     * @example
     * \`\`\`ts
     * region.addEvents([60, 64, 67].map((pitch, index) => ({position: index * PPQN.Quarter, duration: PPQN.Quarter, pitch})))
     * \`\`\`
     */
    addEvents(events: ReadonlyArray<NoteEventProps>): ReadonlyArray<NoteEvent>;
    /**
     * Group notes of this region or clip, so they decide their chance together. Notes leave their previous group
     * @example
     * \`\`\`ts
     * const chord = region.addEvents([60, 64, 67].map(pitch => ({pitch, duration: PPQN.Quarter})))
     * region.groupEvents(chord, "play-all").chance = 50
     * \`\`\`
     */
    groupEvents(events: ReadonlyArray<NoteEvent>, mode?: NoteGroupMode): NoteGroup;
    /** Remove all notes */
    clearEvents(): void;
}

/**
 * Region holding notes
 */
interface NoteRegion extends LoopableRegion, NoteEventOwner {
    /** The note track this region belongs to */
    readonly track: NoteTrack;
    /** The groove its notes play through, running on from where its loop starts, null for none. Set a groove of the project or null. */
    groove: Nullable<AnyGroove>;
}

/**
 * Clip holding notes
 */
interface NoteClip extends Clip, NoteEventOwner {
    /** The note track this clip belongs to */
    readonly track: NoteTrack;
    /** The groove its notes play through, running on the timeline grid the clip repeats on, null for none. Set a groove of the project or null. */
    groove: Nullable<AnyGroove>;
}

/**
 * Region props. Pass \`mirror\` to share the notes of another region (a linked copy).
 */
type NoteRegionProps = Partial<Pick<NoteRegion, "position" | "duration" | "loopDuration" | "loopOffset" | "mute" | "label" | "hue">> & {
    /** Share the notes of another region or clip (linked copy) */
    mirror?: NoteRegion | NoteClip;
};

/**
 * Clip props. Pass \`mirror\` to share the notes of another region or clip (a linked copy)
 */
type NoteClipProps = Partial<Pick<NoteClip, "index" | "duration" | "mute" | "label" | "hue">> & {
    /** Launch settings */
    launch?: Partial<ClipPlayback>;
    /** Share the notes of another region or clip (linked copy) */
    mirror?: NoteRegion | NoteClip;
};

/**
 * Track holding note regions and clips
 */
interface NoteTrack extends Track {
    /** Always "notes" */
    readonly type: "notes";
    /** All regions sorted by position */
    readonly regions: ReadonlyArray<NoteRegion>;
    /** All clips sorted by slot index */
    readonly clips: ReadonlyArray<NoteClip>;
    /**
     * Add a region (default duration one bar). Throws if it overlaps an existing region
     * @example
     * \`\`\`ts
     * const region = synth.noteTracks[0].addRegion({duration: PPQN.Bar * 2, loopDuration: PPQN.Bar})
     * region.addEvent({position: 0, duration: PPQN.Quarter, pitch: 60})
     * \`\`\`
     */
    addRegion(props?: NoteRegionProps): NoteRegion;
    /** Add a clip (default: next free slot, one bar) */
    addClip(props?: NoteClipProps): NoteClip;
}

/**
 * One automation point
 */
interface ValueEvent {
    /** Unique id */
    readonly uuid: string;
    /** Position in PPQN relative to the region or clip, at most two events share a position */
    position: ppqn;
    /** Normalized parameter value (0.0 to 1.0) */
    value: unitValue;
    /** Interpolation towards the next event */
    interpolation: Interpolation;
    /** Remove the event */
    remove(): void;
}

/**
 * Settings accepted by {@link ValueEventOwner.addEvent}
 */
type ValueEventProps = Partial<Pick<ValueEvent, "position" | "value" | "interpolation">>;

/**
 * Common surface of automation regions and clips
 */
interface ValueEventOwner {
    /** All events sorted by position */
    readonly events: ReadonlyArray<ValueEvent>;
    /** Add an automation point (defaults: position 0, value 0, linear). Two points at the same position form a step */
    addEvent(props?: ValueEventProps): ValueEvent;
    /** Add many points at once */
    addEvents(events: ReadonlyArray<ValueEventProps>): ReadonlyArray<ValueEvent>;
    /** Remove all points */
    clearEvents(): void;
}

/**
 * Region holding automation points
 */
interface ValueRegion extends LoopableRegion, ValueEventOwner {
    /** The automation track this region belongs to */
    readonly track: ValueTrack;
    /** The groove its curve plays through, running on from where its loop starts, null for none. Set a groove of the project or null. */
    groove: Nullable<AnyGroove>;
}

/**
 * Clip holding automation points
 */
interface ValueClip extends Clip, ValueEventOwner {
    /** The automation track this clip belongs to */
    readonly track: ValueTrack;
    /** The groove its curve plays through, running on the timeline grid the clip repeats on, null for none. Set a groove of the project or null. */
    groove: Nullable<AnyGroove>;
}

/**
 * Region props. Pass \`mirror\` to share the points of another region or clip (a linked copy)
 */
type ValueRegionProps = Partial<Pick<ValueRegion, "position" | "duration" | "loopDuration" | "loopOffset" | "mute" | "label" | "hue">> & {
    /** Share the points of another region or clip (linked copy) */
    mirror?: ValueRegion | ValueClip;
};

/**
 * Clip props. Pass \`mirror\` to share the points of another region or clip (a linked copy)
 */
type ValueClipProps = Partial<Pick<ValueClip, "index" | "duration" | "mute" | "label" | "hue">> & {
    /** Launch settings */
    launch?: Partial<ClipPlayback>;
    /** Share the points of another region or clip (linked copy) */
    mirror?: ValueRegion | ValueClip;
};

/**
 * Automation track bound to one parameter, created with {@link AudioUnit.addValueTrack}
 */
interface ValueTrack extends Track {
    /** Always "value" */
    readonly type: "value";
    /** The object owning the automated parameter */
    readonly target: Automatable;
    /** The automated parameter path */
    readonly parameter: string;
    /** Snaps the automation to equal steps: 0 is continuous, 2 is on and off, N gives N steps */
    steps: int;
    /** All regions sorted by position */
    readonly regions: ReadonlyArray<ValueRegion>;
    /** All clips sorted by slot index */
    readonly clips: ReadonlyArray<ValueClip>;
    /** Add a region (default duration one bar). Throws if it overlaps an existing region */
    addRegion(props?: ValueRegionProps): ValueRegion;
    /** Add a clip (default: next free slot, one bar) */
    addClip(props?: ValueClipProps): ValueClip;
}

/**
 * How audio follows the tempo:
 * - \`"no-sync"\`: plays at its original speed, durations are in seconds
 * - \`"pitch"\`: repitches to fit the tempo (classic sampler stretch)
 * - \`"timestretch"\`: transient based time-stretch keeping the pitch
 * - \`"signalsmith"\`: spectral time-stretch with independent transpose
 */
type AudioPlayback = "no-sync" | "pitch" | "timestretch" | "signalsmith";

/**
 * Fade in/out of an audio region
 */
interface AudioFading {
    /** Fade-in length in PPQN */
    in: number;
    /** Fade-out length in PPQN */
    out: number;
    /** Fade-in curve (0.0 to 1.0, default 0.75) */
    inSlope: unitValue;
    /** Fade-out curve (0.0 to 1.0, default 0.25) */
    outSlope: unitValue;
}

/**
 * Common surface of audio regions and clips
 */
interface AudioContent {
    /** The sample */
    readonly sample: Sample;
    /** Tempo following mode (fixed at creation) */
    readonly playback: AudioPlayback;
    /** Gain in dB applied to the whole content including its fades, up to +24 (default 0) */
    gain: float;
    /** Waveform display offset in seconds */
    waveformOffset: seconds;
    /** Time-stretch transient mode (only \`"timestretch"\`) */
    transientPlayMode: TransientPlayMode;
    /** Playback rate (only \`"timestretch"\`, default 1.0) */
    playbackRate: float;
    /** Transpose in semitones (only \`"signalsmith"\`, -24 to 24) */
    transpose: float;
}

/**
 * Region playing a sample
 */
interface AudioRegion extends LoopableRegion, AudioContent {
    /** The audio track this region belongs to */
    readonly track: AudioTrack;
    /** Fade in and out */
    readonly fading: AudioFading;
}

/**
 * Clip playing a sample
 */
interface AudioClip extends Clip, AudioContent {
    /** The audio track this clip belongs to */
    readonly track: AudioTrack;
}

/**
 * Settings accepted by {@link AudioTrack.addRegion}
 */
type AudioRegionProps = Partial<Pick<AudioRegion, "position" | "duration" | "loopDuration" | "loopOffset" | "mute" | "label" | "hue" | "gain" | "waveformOffset" | "playback" | "transientPlayMode" | "playbackRate" | "transpose">> & {
    /** Fade in and out */
    fading?: Partial<AudioFading>;
};

/**
 * Settings accepted by {@link AudioTrack.addClip}
 */
type AudioClipProps = Partial<Pick<AudioClip, "index" | "duration" | "mute" | "label" | "hue" | "gain" | "waveformOffset" | "playback" | "transientPlayMode" | "playbackRate" | "transpose">> & {
    /** Launch settings */
    launch?: Partial<ClipPlayback>;
};

/**
 * Track holding audio regions and clips (Tape units)
 */
interface AudioTrack extends Track {
    /** Always "audio" */
    readonly type: "audio";
    /** All regions sorted by position */
    readonly regions: ReadonlyArray<AudioRegion>;
    /** All clips sorted by slot index */
    readonly clips: ReadonlyArray<AudioClip>;
    /**
     * Add an audio region. Default playback is \`"pitch"\` when the sample has a tempo, otherwise \`"no-sync"\`.
     * Default duration is the sample length. Throws if it overlaps an existing region
     * @example
     * \`\`\`ts
     * const tape = project.addInstrumentUnit("Tape", {label: "Loop"})
     * tape.audioTracks[0].addRegion(sample, {position: PPQN.Bar, playback: "timestretch"})
     * \`\`\`
     */
    addRegion(sample: Sample, props?: AudioRegionProps): AudioRegion;
    /** Add an audio clip (default: next free slot) */
    addClip(sample: Sample, props?: AudioClipProps): AudioClip;
}

/**
 * Any track
 */
type AnyTrack = NoteTrack | AudioTrack | ValueTrack;

/**
 * Any region
 */
type AnyRegion = NoteRegion | AudioRegion | ValueRegion;

/**
 * Any clip
 */
type AnyClip = NoteClip | AudioClip | ValueClip;

// ---- Global timeline
/**
 * Arrangement marker
 */
interface Marker {
    /** Unique id */
    readonly uuid: string;
    /** Position in PPQN */
    position: ppqn;
    /** Label */
    label: string;
    /** Color hue (0 to 360) */
    hue: int;
    /** Play count before continuing (0 = infinite, 1 = normal) */
    plays: int;
    /** Remove the marker */
    remove(): void;
}

/**
 * Settings accepted by {@link Project.addMarker}
 */
type MarkerProps = Partial<Pick<Marker, "position" | "label" | "hue" | "plays">>;

/**
 * A tempo change
 */
interface TempoEvent {
    /** Unique id */
    readonly uuid: string;
    /** Position in PPQN, one tempo event per position */
    position: ppqn;
    /** Tempo in bpm (30 to 1000) */
    bpm: number;
    /** Interpolation towards the next event */
    interpolation: Interpolation;
    /** Remove the event */
    remove(): void;
}

/**
 * Settings accepted by {@link TempoTrack.addEvent}
 */
type TempoEventProps = Partial<Pick<TempoEvent, "position" | "bpm" | "interpolation">>;

/**
 * Tempo automation of the project
 */
interface TempoTrack {
    /** Enable tempo automation */
    enabled: boolean;
    /** Lower display bound in bpm */
    minBpm: int;
    /** Upper display bound in bpm */
    maxBpm: int;
    /** All events sorted by position */
    readonly events: ReadonlyArray<TempoEvent>;
    /** Add a tempo change */
    addEvent(props?: TempoEventProps): TempoEvent;
    /** Remove all events */
    clearEvents(): void;
}

/**
 * A time signature change
 */
interface SignatureEvent {
    /** Unique id */
    readonly uuid: string;
    /** Absolute position in PPQN (derived from the bars since the previous change) */
    readonly position: ppqn;
    /** Bars since the previous signature change (at least 1) */
    relativePosition: int;
    /** Beats per bar (1 to 31) */
    numerator: int;
    /** Beat unit (power of two, 1 to 32) */
    denominator: int;
    /** Order */
    readonly index: int;
    /** Remove the event */
    remove(): void;
}

/**
 * Time signature changes of the project
 */
interface SignatureTrack {
    /** Enable signature changes */
    enabled: boolean;
    /** All events in order */
    readonly events: ReadonlyArray<SignatureEvent>;
    /** Add a signature change at the bar closest to the position */
    addEvent(position: ppqn, numerator: int, denominator: int): SignatureEvent;
    /** Remove all events */
    clearEvents(): void;
}

/**
 * A key change on the key track
 */
interface KeyEvent {
    /** Unique id */
    readonly uuid: string;
    /** Position in PPQN, the key applies from here to the next key change */
    position: ppqn;
    /** Root pitch class (0 to 11, 0 = C) */
    root: int;
    /** Scale as a 12-bit mask, bit i set when the note i semitones above the root is in the scale (Major = 0b101010110101) */
    scale: int;
    /** Remove the event */
    remove(): void;
}

/**
 * Settings accepted by {@link KeyTrack.addEvent}
 */
type KeyEventProps = Partial<Pick<KeyEvent, "position" | "root" | "scale">>;

/**
 * A key, as returned by {@link KeyTrack.keyAt}
 */
type Key = Readonly<{
    /** Root pitch class (0 to 11, 0 = C) */
    root: int;
    /** Scale as a 12-bit mask, see {@link KeyEvent.scale} */
    scale: int;
}>;

/**
 * The key of the song: a project key plus key changes along the timeline
 */
interface KeyTrack {
    /** Enable the key changes. Without them the project key applies everywhere */
    enabled: boolean;
    /** Root pitch class of the project key (0 to 11), applies before the first key change */
    root: int;
    /** Scale mask of the project key, applies before the first key change */
    scale: int;
    /** All key changes sorted by position */
    readonly events: ReadonlyArray<KeyEvent>;
    /** Add a key change. Root and scale default to the key that applies at the position */
    addEvent(props?: KeyEventProps): KeyEvent;
    /** The key at a position */
    keyAt(position: ppqn): Key;
    /** Remove all key changes */
    clearEvents(): void;
}

/**
 * A chord on the chord track, a step of the key at its position
 */
interface ChordEvent {
    /** Unique id */
    readonly uuid: string;
    /** Position in PPQN */
    position: ppqn;
    /** Duration in PPQN */
    duration: ppqn;
    /** Step of the key (1 to 7) */
    degree: int;
    /** Lowers (-1) or raises (1) the root by a semitone (default 0) */
    shift: int;
    /** Fixed chord type as a 12-bit mask above the root, 0 stacks the notes from the scale (default 0) */
    shape: int;
    /** Notes stacked from the scale: 3 triad, 4 7th, 5 9th, 6 11th, 7 13th (default 3) */
    notes: int;
    /** How many of the lowest notes move an octave up (0 to notes - 1, default 0) */
    inversion: int;
    /** Remove the event */
    remove(): void;
}

/**
 * Settings accepted by {@link ChordTrack.addEvent}
 */
type ChordEventProps = Partial<Pick<ChordEvent, "position" | "duration" | "degree" | "shift" | "shape" | "notes" | "inversion">>;

/**
 * A resolved chord, as returned by {@link ChordTrack.chordAt}
 */
type ResolvedChord = Readonly<{
    /** Root pitch class (0 to 11) */
    root: int;
    /** Semitones above the root as voiced, inversion included. Play a note as 60 + root + note */
    notes: ReadonlyArray<int>;
    /** Display name, for example "Am7" or "C/E" */
    name: string;
}>;

/**
 * The chord progression of the song, as steps of the key
 */
interface ChordTrack {
    /** Enable the chords */
    enabled: boolean;
    /** All chords sorted by position */
    readonly events: ReadonlyArray<ChordEvent>;
    /** Add a chord (one bar on step 1 by default). Chords it covers are shortened or removed */
    addEvent(props?: ChordEventProps): ChordEvent;
    /** The chord sounding at a position in the key that applies there, null where no chord sits */
    chordAt(position: ppqn): Nullable<ResolvedChord>;
    /** Remove all chords */
    clearEvents(): void;
}

/**
 * Transport loop range
 */
interface LoopArea {
    /** Loop enabled */
    enabled: boolean;
    /** Loop start in PPQN */
    from: ppqn;
    /** Loop end in PPQN */
    to: ppqn;
}

/**
 * Beats per bar and beat unit
 */
interface TimeSignature {
    /** Beats per bar (1 to 31) */
    numerator: int;
    /** Beat unit (power of two, 1 to 32) */
    denominator: int;
}

/**
 * Groove types
 */
type GrooveKind = "Shuffle" | "Power" | "S-Curve" | "Random" | "Offset" | "Stack";

/**
 * Common surface of all grooves
 */
interface Groove {
    /** The groove type */
    readonly kind: GrooveKind;
    /** Custom label */
    label: string;
}

/**
 * Shuffle / swing groove
 */
interface GrooveShuffle extends Groove {
    /** Always "Shuffle" */
    readonly kind: "Shuffle";
    /** Shuffle amount (0.0 to 1.0, default 0.6) */
    amount: unitValue;
    /** Shuffle grid in PPQN, one of 160 (1/24), 240 (1/16), 320 (1/12), 480 (1/8), 640 (1/6), 720 (3/16), 960 (1/4), 1280 (1/3), 1440 (3/8), 1920 (1/2), 2880 (3/4), 3840 (1 bar), 7680, 11520, 15360, 23040, 30720, 46080, 61440 (16 bars) (default 480 = 1/8) */
    duration: ppqn;
}

/**
 * Power or S-curve groove
 */
interface GrooveFunction extends Groove {
    /** "Power" or "S-Curve" */
    readonly kind: "Power" | "S-Curve";
    /** Amount (0.0 to 1.0, default 0.75): 0.5 is straight, below bends the inverse curve */
    amount: unitValue;
    /** Cell duration in PPQN, one of 160 (1/24), 240 (1/16), 320 (1/12), 480 (1/8), 640 (1/6), 720 (3/16), 960 (1/4), 1280 (1/3), 1440 (3/8), 1920 (1/2), 2880 (3/4), 3840 (1 bar), 7680, 11520, 15360, 23040, 30720, 46080, 61440 (16 bars) (default 960 = 1/4) */
    duration: ppqn;
}

/**
 * Random groove
 */
interface GrooveRandom extends Groove {
    /** Always "Random" */
    readonly kind: "Random";
    /** Amount (0.0 to 1.0, default 0.75): 0.5 is straight, below bends the inverse curve */
    amount: unitValue;
    /** Cell duration in PPQN, one of 160 (1/24), 240 (1/16), 320 (1/12), 480 (1/8), 640 (1/6), 720 (3/16), 960 (1/4), 1280 (1/3), 1440 (3/8), 1920 (1/2), 2880 (3/4), 3840 (1 bar), 7680, 11520, 15360, 23040, 30720, 46080, 61440 (16 bars) (default 3840 = 1 bar) */
    duration: ppqn;
    /** Random seed (0 to 999999, default 1) */
    seed: int;
    /** Roughness (0.0 to 1.0, default 1.0) */
    roughness: unitValue;
    /** Steps per cell (2 to 64, default 64) */
    steps: int;
}

/**
 * Moves every position by a fixed number of ticks
 */
interface GrooveOffset extends Groove {
    /** Always "Offset" */
    readonly kind: "Offset";
    /** Ticks (-480 to 480, an eighth note either way, default 0): negative plays earlier */
    offset: int;
}

/**
 * A groove chaining its members in order
 */
interface GrooveStack extends Groove {
    /** Always "Stack" */
    readonly kind: "Stack";
    /** The members in the order they apply */
    readonly members: ReadonlyArray<AnyGroove>;
}

/**
 * Any groove
 */
type AnyGroove = GrooveShuffle | GrooveFunction | GrooveRandom | GrooveOffset | GrooveStack;

/**
 * Descriptive project metadata
 */
interface ProjectMeta {
    /** Artist */
    artist: string;
    /** Description */
    description: string;
    /** Tags */
    tags: ReadonlyArray<string>;
    /** Free text notes */
    notepad: string;
}

// ---------------------------------------------------------------------------------------------------------
// Modulators
// ---------------------------------------------------------------------------------------------------------
/**
 * An assignment of a modulator to a parameter
 */
interface Modulation {
    /** Unique id */
    readonly uuid: string;
    /** The modulator driving this assignment */
    readonly source: AnyModulator;
    /** The object owning the modulated parameter */
    readonly target: Automatable;
    /** The modulated parameter path */
    readonly parameter: string;
    /** Modulation depth (-1.0 to 1.0) */
    depth: bipolar;
    /** Enable the assignment */
    enabled: boolean;
    /** Remove the assignment */
    remove(): void;
}

/**
 * Common surface of all modulators, created with {@link Project.addModulator}
 */
interface Modulator {
    /** Unique id */
    readonly uuid: string;
    /** Modulator type identifier */
    readonly kind: keyof Modulators;
    /** Custom label */
    label: string;
    /** Enable the modulator */
    enabled: boolean;
    /** Order in the modulator list */
    readonly index: int;
    /** Bipolar output (-1 to 1) instead of unipolar (0 to 1) (default true) */
    bipolar: boolean;
    /** Output amount (0.0 to 1.0, default 1.0) */
    amount: unitValue;
    /** All assignments */
    readonly modulations: ReadonlyArray<Modulation>;
    /** Automation lanes of this modulator's own parameters and assignment depths */
    readonly valueTracks: ReadonlyArray<ValueTrack>;
    /**
     * Add an automation lane for one of this modulator's parameters or an assignment depth
     * @param target - This modulator or one of its modulations
     * @param parameter - Parameter path, e.g. \`"rateAbsolute"\` or \`"depth"\`
     */
    addValueTrack<T extends AnyModulator | Modulation>(target: T, parameter: ParameterPath<T>, props?: Partial<Pick<Track, "enabled">>): ValueTrack;
    /**
     * Assign this modulator to a parameter
     * @param target - Any modulatable object (a device, a unit, ...)
     * @param parameter - Parameter path, e.g. \`"cutoff"\`
     * @param depth - Modulation depth (-1.0 to 1.0, default 0.25)
     * @example
     * \`\`\`ts
     * const lfo = project.addModulator("LFO", {rateSync: 6})
     * lfo.assign(synth.instrument, "cutoff", 0.5)
     * \`\`\`
     */
    assign<T extends Automatable>(target: T, parameter: ParameterPath<T>, depth?: bipolar): Modulation;
    /** Remove this modulator including its assignments */
    remove(): void;
}

/**
 * Low frequency oscillator
 */
interface LfoModulator extends Modulator {
    /** Always "LFO" */
    readonly kind: "LFO";
    /** Shape (0-4): Sine, Triangle, Saw up, Saw down, Square */
    shape: 0 | 1 | 2 | 3 | 4;
    /** Synced rate index (0 = free running, 1-12): 8 bars, 4 bars, 2 bars, 1 bar, 1/2, 1/4, 1/6, 1/8, 1/12, 1/16, 1/24, 1/32 (default 4) */
    rateSync: int;
    /** Free running rate in Hz (0 to 10, used when rateSync is 0) */
    rateAbsolute: float;
    /** Phase offset (0.0 to 1.0) */
    phase: unitValue;
    /** Curve exponent (-1.0 to 1.0) */
    exponent: bipolar;
}

/**
 * Step sequencer
 */
interface StepsModulator extends Modulator {
    /** Always "Steps" */
    readonly kind: "Steps";
    /** Number of steps (1 to 64, default 16) */
    count: int;
    /** Synced step rate index (see {@link LfoModulator.rateSync}, default 10 = 1/16) */
    rateSync: int;
    /** Free running rate in Hz (0 to 10, used when rateSync is 0) */
    rateAbsolute: float;
    /** Phase offset (0.0 to 1.0) */
    phase: unitValue;
    /** Smoothing between steps (0.0 to 1.0) */
    smooth: unitValue;
    /** Direction (0-4): Forward, Backward, Ping-Pong, Alternate, Random */
    direction: 0 | 1 | 2 | 3 | 4;
    /** 64 step values (0.0 to 1.0) */
    readonly steps: ReadonlyArray<unitValue>;
    /** Replace the steps from the beginning and set the count */
    setSteps(values: ReadonlyArray<unitValue>): void;
}

/**
 * Manual macro control
 */
interface MacroModulator extends Modulator {
    /** Always "Macro" */
    readonly kind: "Macro";
    /** Value (0.0 to 1.0, default 0.5) */
    value: unitValue;
}

/**
 * Random generator
 */
interface RandomModulator extends Modulator {
    /** Always "Random" */
    readonly kind: "Random";
    /** Repeat after n values (0 = never, 1 to 64) */
    loop: int;
    /** Synced rate index (see {@link LfoModulator.rateSync}, default 10 = 1/16) */
    rateSync: int;
    /** Free running rate in Hz (0 to 10, used when rateSync is 0) */
    rateAbsolute: float;
    /** Phase offset (0.0 to 1.0) */
    phase: unitValue;
    /** Smoothing (0.0 to 1.0) */
    smooth: unitValue;
    /** Random seed (0 to 999999) */
    seed: int;
    /** Quantise to n levels (0 = continuous, 1 to 32) */
    levels: int;
    /** The value the draws lean towards (-1.0 to 1.0) */
    bias: bipolar;
    /** How strongly the draws gather around the bias (0.0 = evenly spread, 1.0 = always the bias) */
    focus: unitValue;
}

/**
 * Modulator types by kind. Use the kinds with {@link Project.addModulator}
 */
interface Modulators {
    /** {@link LfoModulator} */
    "LFO": LfoModulator;
    /** {@link StepsModulator} */
    "Steps": StepsModulator;
    /** {@link MacroModulator} */
    "Macro": MacroModulator;
    /** {@link RandomModulator} */
    "Random": RandomModulator;
}

/**
 * Any modulator
 */
type AnyModulator = Modulators[keyof Modulators];

// ---------------------------------------------------------------------------------------------------------
// Project
// ---------------------------------------------------------------------------------------------------------
/**
 * A project under construction or the one open in the studio. Hand it back with {@link Project.openInStudio}
 */
interface Project {
    /** Project name */
    name: string;
    /** Tempo in bpm (30 to 1000) */
    bpm: number;
    /** Time signature. Assign an object or set its fields */
    timeSignature: TimeSignature;
    /** Tuning reference in Hz (400 to 480, default 440) */
    baseFrequency: float;
    /** Seed of every note chance decision (0 to 999999, default 0). Another seed gives another variation */
    seed: int;
    /** Project length in PPQN */
    duration: ppqn;
    /** Loop range */
    readonly loop: LoopArea;
    /** Project metadata */
    readonly meta: ProjectMeta;
    /** The global groove, a shuffle unless its type was changed */
    readonly groove: AnyGroove;
    /** The project's groove list, the global groove included */
    readonly grooves: ReadonlyArray<AnyGroove>;
    /** Primary output unit */
    readonly output: OutputAudioUnit;
    /** All units ordered by index */
    readonly audioUnits: ReadonlyArray<AnyAudioUnit>;
    /** Instrument units */
    readonly instrumentUnits: ReadonlyArray<InstrumentAudioUnit>;
    /** Auxiliary (send effect) units */
    readonly auxUnits: ReadonlyArray<AuxAudioUnit>;
    /** Group (bus) units */
    readonly groupUnits: ReadonlyArray<GroupAudioUnit>;
    /** Find a unit by its label */
    findAudioUnit(label: string): Nullable<AnyAudioUnit>;
    /** Find any object (unit, device, track, region, note, ...) by its \`uuid\`, null if there is none */
    findByUuid(uuid: string): Nullable<object>;
    /**
     * Add an instrument unit. It comes with one default track matching the instrument.
     * @param key - Instrument type
     * @param props - Unit settings
     * @param instrument - Initial instrument parameters
     * @example
     * \`\`\`ts
     * const synth = project.addInstrumentUnit("Vaporisateur", {label: "Lead", volume: -6}, {cutoff: 2400, resonance: 0.4})
     * \`\`\`
     */
    addInstrumentUnit<K extends keyof Instruments>(key: K, props?: AudioUnitProps, instrument?: DeepPartial<Instruments[K]>): InstrumentAudioUnit<K>;
    /** Add an auxiliary (send effect) unit */
    addAuxUnit(props?: BusAudioUnitProps): AuxAudioUnit;
    /** Add a group (bus) unit */
    addGroupUnit(props?: BusAudioUnitProps): GroupAudioUnit;
    /** Timeline markers sorted by position */
    readonly markers: ReadonlyArray<Marker>;
    /** Add a marker */
    addMarker(props?: MarkerProps): Marker;
    /** Tempo automation */
    readonly tempoTrack: TempoTrack;
    /** Time signature changes */
    readonly signatureTrack: SignatureTrack;
    /** The key of the song and its key changes */
    readonly keyTrack: KeyTrack;
    /** The chord progression */
    readonly chordTrack: ChordTrack;
    /** All modulators ordered by index */
    readonly modulators: ReadonlyArray<AnyModulator>;
    /**
     * Add a modulator
     * @example
     * \`\`\`ts
     * const steps = project.addModulator("Steps", {count: 8, rateSync: 10})
     * steps.setSteps([1, 0, 0.5, 0, 1, 0, 0.5, 0.25])
     * \`\`\`
     */
    addModulator<K extends keyof Modulators>(kind: K, props?: DeepPartial<Modulators[K]>): Modulators[K];
    /** Open the project in the studio (replaces the current project). Throws if the project is invalid */
    openInStudio(): void;
    /**
     * Render this project (including unapplied edits) to audio. Does not require {@link openInStudio}. Throws if the project is invalid
     * @example
     * \`\`\`ts
     * const audio = await project.mixdown()
     * await openDAW.saveFile(WavFile.encodeFloats(audio), \`\${project.name}.wav\`, "audio/wav")
     * \`\`\`
     */
    mixdown(options?: MixdownOptions): Promise<AudioData>;
}

/**
 * Options for {@link Project.mixdown}
 */
interface MixdownOptions {
    /** Render sample rate in Hz (default 48000) */
    sampleRate?: int;
}

/**
 * One choice of a dropdown in {@link Api.showDialog}
 */
interface DialogOption<V extends string | number = string | number> {
    /** Text shown in the list */
    label: string;
    /** Value returned when chosen */
    value: V;
}

/**
 * A group title spanning the dialog. Returns no value
 */
interface DialogSection {
    /** Always "section" */
    type: "section";
    /** The title */
    label: string;
}

/**
 * A single line of text
 */
interface DialogText {
    /** Always "text" */
    type: "text";
    /** Text in front of the control */
    label: string;
    /** Initial text */
    value: string;
}

/**
 * A number typed in by the user
 */
interface DialogNumber {
    /** Always "number" */
    type: "number";
    /** Text in front of the control */
    label: string;
    /** Initial value */
    value: number;
    /** Lowest value (default unbounded) */
    min?: number;
    /** Highest value (default unbounded) */
    max?: number;
    /** The value snaps to multiples of it. Without it the value is free and the arrow keys change it by 1 */
    step?: number;
    /** Shown behind the value */
    unit?: string;
}

/**
 * A number chosen on a slider
 */
interface DialogSlider {
    /** Always "slider" */
    type: "slider";
    /** Text in front of the control */
    label: string;
    /** Initial value */
    value: number;
    /** Lowest value */
    min: number;
    /** Highest value */
    max: number;
    /** The value snaps to multiples of it */
    step?: number;
    /** How the slider travels between min and max: "linear" (default), "exp" (needs min > 0) or "int" (whole numbers) */
    mapping?: "linear" | "exp" | "int";
    /** Shown behind the value */
    unit?: string;
}

/**
 * An on/off switch
 */
interface DialogCheckbox {
    /** Always "checkbox" */
    type: "checkbox";
    /** Text in front of the control */
    label: string;
    /** Initial state */
    value: boolean;
}

/**
 * A list of choices
 */
interface DialogDropdown<V extends string | number = string | number> {
    /** Always "dropdown" */
    type: "dropdown";
    /** Text in front of the control */
    label: string;
    /** Initial choice, must be the value of one option */
    value: V;
    /** The choices, at least one */
    options: ReadonlyArray<DialogOption<V>>;
}

/**
 * A row of {@link Api.showDialog}
 */
type DialogField = DialogSection | DialogText | DialogNumber | DialogSlider | DialogCheckbox | DialogDropdown;

/**
 * The dialog {@link Api.showDialog} opens
 */
interface DialogSpec<F extends Record<string, DialogField> = Record<string, DialogField>> {
    /** Title of the dialog */
    headline: string;
    /** Text of the confirm button (default "Ok") */
    okText?: string;
    /** The rows by name, shown in this order. Avoid names that are whole numbers, they move to the front */
    fields: F;
}

/**
 * What {@link Api.showDialog} returns: one value under the name of every field, sections left out
 */
type DialogValues<F extends Record<string, DialogField>> = {
    [K in keyof F as F[K] extends DialogSection ? never : K]: F[K] extends DialogText ? string : F[K] extends DialogCheckbox ? boolean : F[K] extends DialogDropdown<infer V> ? V : number;
};

/**
 * The global \`openDAW\` object, entry point of every script
 */
interface Api {
    /**
     * Create a new empty project
     * @example
     * \`\`\`ts
     * const project = openDAW.newProject("Hello")
     * project.bpm = 120
     * project.openInStudio()
     * \`\`\`
     */
    newProject(name?: string): Project;
    /** Whether a project is open in the studio */
    hasProject(): Promise<boolean>;
    /**
     * Load the project currently open in the studio for modification. Call {@link Project.openInStudio} to apply. Throws if none is open
     * @example
     * \`\`\`ts
     * const project = await openDAW.getProject()
     * project.audioUnits.forEach(unit => unit.mute = false)
     * project.openInStudio()
     * \`\`\`
     */
    getProject(): Promise<Project>;
    /** Show an info dialog in the studio and wait until it is closed */
    showInfo(headline: string, message: string): Promise<void>;
    /**
     * Ask the user for values in a dialog. Resolves with the values, or with null when the dialog was cancelled
     * @example
     * \`\`\`ts
     * const values = await openDAW.showDialog({
     *     headline: "New Pad",
     *     okText: "Create",
     *     fields: {
     *         name: {type: "text", label: "Name", value: "Pad"},
     *         voices: {type: "number", label: "Voices", value: 32, min: 1, max: 64, step: 1},
     *         sound: {type: "section", label: "Sound"},
     *         bandwidth: {type: "slider", label: "Bandwidth", value: 45, min: 1, max: 200, mapping: "exp", unit: "ct"},
     *         zone: {type: "dropdown", label: "Semitones per zone", value: 3,
     *             options: [{label: "One", value: 1}, {label: "Three", value: 3}, {label: "Six", value: 6}]},
     *         randomStart: {type: "checkbox", label: "Random start", value: true}
     *     }
     * })
     * if (values === null) {return}
     * const project = openDAW.newProject(values.name)
     * \`\`\`
     */
    showDialog<const F extends Record<string, DialogField>>(dialog: DialogSpec<F>): Promise<Nullable<DialogValues<F>>>;
    /**
     * Create a sample in the studio from raw audio data
     * @example
     * \`\`\`ts
     * const audio = AudioData.create(sampleRate, sampleRate, 1)
     * audio.frames[0].forEach((_, index) => audio.frames[0][index] = Math.sin(index * 440 / sampleRate * Math.PI * 2) * 0.5)
     * const sample = await openDAW.addSample(audio, "Sine")
     * \`\`\`
     */
    addSample(data: AudioData, name: string): Promise<Sample>;
    /** All samples available in the studio (stock and user samples) */
    listSamples(): Promise<ReadonlyArray<Sample>>;
    /**
     * Offer a file for download. The studio asks for confirmation, then shows the save dialog
     * @param data - File content
     * @param fileName - Suggested name including extension
     * @param mimeType - Content type (default "application/octet-stream")
     * @example
     * \`\`\`ts
     * const audio = await project.mixdown()
     * await openDAW.saveFile(WavFile.encodeFloats(audio), "mixdown.wav", "audio/wav")
     * \`\`\`
     */
    saveFile(data: ArrayBuffer | ArrayBufferView, fileName: string, mimeType?: string): Promise<void>;
}

/**
 * One step of the Arpeggio sequencer
 */
interface ArpeggioStep {
    /** 0 = note, 1 = rest, 2 = tie (extends the previous note), 3 = chord (plays every held note) (default 0) */
    kind: int;
    /** Velocity in percent (0 to 100, default 100) */
    velocity: int;
    /** Gate in percent, multiplies the device gate (0 to 200, default 100) */
    gate: int;
    /** Semitones (-12 to 12, default 0) */
    transpose: int;
    /** Octaves (-2 to 2, default 0) */
    octave: int;
    /** Chance to play in percent (0 to 100, default 100) */
    chance: int;
    /** Equal hits within the step (1 to 7, default 1) */
    ratchet: int;
}

/**
 * Generates rhythmic note sequences from held chords
 */
interface ArpeggioEffect extends MIDIEffect {
    /** Always "Arpeggio" */
    readonly key: "Arpeggio";
    /**
     * Walk through the held notes (default 0): 0 Up, 1 Down, 2 UpDown, 3 DownUp, 4 Up & Down, 5 Down & Up,
     * 6 Converge, 7 Diverge, 8 Con & Diverge, 9 Pinky Up, 10 Pinky UpDown, 11 Thumb Up, 12 Thumb UpDown,
     * 13 Random, 14 Random Other, 15 Shuffle, 16 Random Once, 17 Walk
     */
    mode: int;
    /** Octave range (1 to 5, default 1) */
    octaves: int;
    /** Step rate index (0-16): 1/1, 1/2, 1/3, 1/4, 3/16, 1/6, 1/8, 3/32, 1/12, 1/16, 3/64, 1/24, 1/32, 1/48, 1/64, 1/96, 1/128 (default 9 = 1/16) */
    rate: int;
    /** Note length relative to the step (0.0 to 2.0, default 1.0) */
    gate: float;
    /** Repeats per step (1 to 16, default 1) */
    repeat: int;
    /** Velocity change per repeat (-1.0 to 1.0, default 0.0) */
    velocity: bipolar;
    /** Note order: 0 = as played, 1 = by pitch (default 0) */
    order: int;
    /** Keep playing the last notes after they are released (default false) */
    hold: boolean;
    /** Restart the pattern: 0 = never, 1 = on the first note, 2 = every bar, 3 = every beat (default 0) */
    retrigger: int;
    /** Steps the walk starts later (0 to 15, default 0) */
    offset: int;
    /** While playing, a chord on the project's chord track replaces the held notes (default false) */
    followChords: boolean;
    /** Seed of the random walks and the step chance (0 to 999999, default 0) */
    seed: int;
    /** Number of steps the sequencer plays (1 to 64, default 16) */
    patternLength: int;
    /** The 64 sequencer steps */
    readonly steps: ReadonlyArray<ArpeggioStep>;
}

/**
 * Shifts the signal towards the nearest note of a key and scale
 */
interface AutotuneEffect extends AudioEffect {
    /** Always "Autotune" */
    readonly key: "Autotune";
    /** Key (0-11): C, C#, D, D#, E, F, F#, G, G#, A, A#, B (default 0) */
    scaleKey: int;
    /** Scale (0-7): Chromatic, Major, Minor, Major Pentatonic, Minor Pentatonic, Blues, Dorian, Mixolydian (default 1) */
    scale: int;
    /** Correction amount (0.0 to 1.0, default 1.0) */
    amount: unitValue;
    /** Retune speed (0.0 to 1.0, default 0.5) */
    retune: unitValue;
    /** Pitch shift in semitones (-12 to 12, default 0) */
    shift: float;
    /** Smoothing (0.0 to 1.0, default 0.6) */
    smooth: unitValue;
    /** Uses the key of the project's key track instead of scaleKey and scale (default false) */
    follow: boolean;
}

/**
 * A warm polyphonic synthesizer with three kinds of oscillators, four kinds of filters, analog drift, ensemble, echo and hall
 */
interface Bernstein extends Instrument {
    /** Always "Bernstein" */
    readonly key: "Bernstein";
    /** Volume in dB (-36 to 6) */
    volume: float;
    /** 0 three oscillators, 1 saw and pulse with a sub, 2 a swarm of saws */
    oscillatorModel: int;
    /** 0 ladder, 1 cascade, 2 bite, 3 wave */
    filterModel: int;
    /** 0 mono with legato, 1 poly */
    voicingMode: int;
    /** Voices a note (1 to 4) */
    unison: int;
    /** Unison detune in cents (0 to 60) */
    detune: float;
    /** Stereo width of the voices (0.0 to 1.0) */
    width: unitValue;
    /** Glide time, up to three seconds (0.0 to 1.0) */
    glide: unitValue;
    /** How much the voices differ, as old circuits do (0.0 to 1.0) */
    drift: unitValue;
    /** Octave of oscillator A (-2 to 2) */
    octaveA: int;
    /** Octave of oscillator B (-2 to 2) */
    octaveB: int;
    /** Octave of oscillator C (-2 to 2) */
    octaveC: int;
    /** Tuning of oscillator A in semitones (-12 to 12) */
    tuneA: float;
    /** Tuning of oscillator B in semitones (-12 to 12) */
    tuneB: float;
    /** Tuning of oscillator C in semitones (-12 to 12) */
    tuneC: float;
    /** Shape of oscillator A: triangle, saw, square, narrow pulse (0.0 to 1.0) */
    shapeA: unitValue;
    /** Shape of oscillator B: triangle, saw, square, narrow pulse (0.0 to 1.0) */
    shapeB: unitValue;
    /** Shape of oscillator C: triangle, saw, square, narrow pulse (0.0 to 1.0) */
    shapeC: unitValue;
    /** Level of oscillator A (0.0 to 1.0) */
    levelA: unitValue;
    /** Level of oscillator B (0.0 to 1.0) */
    levelB: unitValue;
    /** Level of oscillator C (0.0 to 1.0) */
    levelC: unitValue;
    /** Level of the noise (0.0 to 1.0) */
    noise: unitValue;
    /** Oscillator B restarts with A */
    sync: boolean;
    /** How far the filter envelope raises oscillator B, up to three octaves (0.0 to 1.0) */
    sweep: unitValue;
    /** How far oscillator A bends the pitch of B and C (0.0 to 1.0) */
    cross: unitValue;
    /** Level of oscillator A times B (0.0 to 1.0) */
    ring: unitValue;
    /** Cutoff of the high pass in Hz (10 to 2000) */
    highPass: float;
    /** Cutoff of the filter in Hz (20 to 20000) */
    cutoff: float;
    /** Resonance */
    resonance: unitValue;
    /** How hard the filter is driven (0.0 to 1.0) */
    drive: unitValue;
    /** Ladder and cascade: slope from steep to flat, bite: low to high pass, wave: low pass, notch, high pass (0.0 to 1.0) */
    character: unitValue;
    /** How far the filter envelope moves the cutoff (-1.0 to 1.0) */
    filterEnvelope: float;
    /** How much the cutoff follows the key (0.0 to 1.0) */
    filterKeys: unitValue;
    /** How much the velocity opens the filter (0.0 to 1.0) */
    filterVelocity: unitValue;
    /** How much of the filter's output goes in again (0.0 to 1.0) */
    feedback: unitValue;
    /** Amp Attack */
    attack: float;
    /** Amp Decay */
    decay: float;
    /** Amp Sustain */
    sustain: unitValue;
    /** Amp Release */
    release: float;
    /** How much the velocity sets the level (0.0 to 1.0) */
    velocity: unitValue;
    /** Filter Attack */
    filterAttack: float;
    /** Filter Decay */
    filterDecay: float;
    /** Filter Sustain */
    filterSustain: unitValue;
    /** Filter Release */
    filterRelease: float;
    /** 0 sine, 1 triangle, 2 falling saw, 3 square, 4 random */
    lfoAShape: int;
    /** LFO A Rate */
    lfoARate: float;
    /** Seconds until it is all there (0 to 5) */
    lfoADelay: float;
    /** Vibrato (0.0 to 1.0) */
    lfoAPitch: unitValue;
    /** Moves the shapes of the oscillators (0.0 to 1.0) */
    lfoAShapes: unitValue;
    /** 0 sine, 1 triangle, 2 falling saw, 3 square, 4 random */
    lfoBShape: int;
    /** LFO B Rate */
    lfoBRate: float;
    /** Moves the cutoff (0.0 to 1.0) */
    lfoBFilter: unitValue;
    /** Tremolo (0.0 to 1.0) */
    lfoBVolume: unitValue;
    /** 0 as its rate says, 1 to 7: one turn in four bars, two bars, a bar, 1/2, 1/4, 1/8, 1/16 */
    lfoBSync: int;
    /** Amount of the ensemble (0.0 to 1.0) */
    chorus: unitValue;
    /** Chorus Rate */
    chorusRate: float;
    /** Amount of the echo (0.0 to 1.0) */
    echo: unitValue;
    /** 0 to 7: 1/16, 1/8 triplet, 1/8, 1/4 triplet, dotted 1/8, 1/4, dotted 1/4, 1/2 */
    echoTime: int;
    /** Echo Feedback */
    echoFeedback: unitValue;
    /** Amount of the hall (0.0 to 1.0) */
    hall: unitValue;
    /** Hall Size */
    hallSize: unitValue;
    /** Amount of the phaser (0.0 to 1.0) */
    phaser: unitValue;
    /** Speed of the phaser in Hz (0.02 to 8) */
    phaserRate: float;
    /** 0 off, 1 up, 2 down, 3 up and down, 4 random, 5 as played */
    arpeggio: int;
    /** 0 to 7: 1/16, 1/8 triplet, 1/8, 1/4 triplet, dotted 1/8, 1/4, dotted 1/4, 1/2 */
    arpeggioTime: int;
    /** How many octaves it climbs (1 to 4) */
    arpeggioOctaves: int;
    /** How long its notes last (0.0 to 1.0) */
    arpeggioLength: unitValue;
}

/**
 * Plays the chords of a key from single keys
 */
interface ChordKeysEffect extends MIDIEffect {
    /** Always "ChordKeys" */
    readonly key: "ChordKeys";
    /** Root pitch class (0 to 11, 0 = C, default 0) */
    root: int;
    /** Scale (0 to 14, default 0): Major, Natural Minor, Harmonic Minor, Melodic Minor, Dorian, Phrygian, Lydian, Mixolydian, Locrian, Pentatonic Major, Pentatonic Minor, Blues, Whole Tone, Diminished, Augmented */
    scale: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14;
    /** Uses the key of the project's key track at the note's position instead of root and scale (default true) */
    follow: boolean;
    /** Plays each chord in the inversion closest to the previous one (default false) */
    voiceLeading: boolean;
}

/**
 * Reduces the dynamic range by attenuating signals above a threshold
 */
interface CompressorEffect extends AudioEffect {
    /** Always "Compressor" */
    readonly key: "Compressor";
    /** Look ahead detection (default false) */
    lookahead: boolean;
    /** Automatic makeup gain (default true) */
    automakeup: boolean;
    /** Program dependent attack (default false) */
    autoattack: boolean;
    /** Program dependent release (default false) */
    autorelease: boolean;
    /** Input gain in dB (-30 to 30, default 0) */
    inputGain: float;
    /** Threshold in dB (-60 to 0, default -10) */
    threshold: float;
    /** Ratio (1 to 24, default 2) */
    ratio: float;
    /** Knee in dB (0 to 24, default 0) */
    knee: float;
    /** Attack in ms (0 to 100, default 0) */
    attack: float;
    /** Release in ms (5 to 1500, default 25) */
    release: float;
    /** Makeup gain in dB (-40 to 40, default 0) */
    makeup: float;
    /** Dry/wet mix (0.0 to 1.0, default 1.0) */
    mix: unitValue;
    /** External detection source (null = the effect listens to its own input) */
    sideChain: Nullable<SideChainSource>;
}

/**
 * Convolution effect: convolves the signal with an impulse-response sample (spaces, springs, cabinets)
 */
interface ConvolverEffect extends AudioEffect {
    /** Always "Convolver" */
    readonly key: "Convolver";
    /** Impulse response sample (null = none) */
    impulse: Nullable<Sample>;
    /** Wet level in dB (default -3) */
    wet: float;
    /** Dry level in dB (default 0) */
    dry: float;
    /** Pre-delay in seconds (0.0 to 0.5, default 0.0) */
    preDelay: float;
    /** Normalize the impulse response (default true) */
    normalize: boolean;
    /** Play the impulse response reversed (default false) */
    reverse: boolean;
}

/**
 * Erodes the signal by modulating a short delay with filtered noise or a sine
 */
interface CorrodeEffect extends AudioEffect {
    /** Always "Corrode" */
    readonly key: "Corrode";
    /** 0 = Noise, 1 = Wide Noise (independent noise per channel), 2 = Sine (default 0) */
    mode: int;
    /** Sine frequency or noise band centre in Hz (50 to 18000, default 948.7, the centre of the range) */
    frequency: float;
    /** Noise bandwidth in octaves (0.08 to 10, default 1), no effect in Sine mode */
    width: float;
    /** Modulation depth (0 to 100, default 50) */
    amount: float;
}

/**
 * Degrades the audio signal by reducing its sample rate and bit depth
 */
interface CrusherEffect extends AudioEffect {
    /** Always "Crusher" */
    readonly key: "Crusher";
    /** Sample rate reduction (0.0 to 1.0, default 0.0) */
    crush: unitValue;
    /** Bit depth (1 to 16, default 16) */
    bits: int;
    /** Boost in dB (0 to 24, default 0) */
    boost: float;
    /** Dry/wet mix (0.0 to 1.0, default 1.0) */
    mix: unitValue;
}

/**
 * One step of a Cubed pattern
 */
interface CubedStep {
    /** MIDI note (0 to 127) */
    note: int;
    /** Step plays */
    active: boolean;
    /** Slide into the next step */
    slide: boolean;
    /** Accent */
    accent: boolean;
}

/**
 * One of the 16 Cubed patterns
 */
interface CubedPattern {
    /** Number of steps played (1 to 64) */
    length: int;
    /** 64 steps */
    readonly steps: ReadonlyArray<CubedStep>;
    /** Replace the steps from the beginning and set the length */
    setSteps(steps: ReadonlyArray<Partial<CubedStep>>): void;
}

/**
 * 303-style acid bassline synthesizer with a built-in sequencer
 */
interface Cubed extends Instrument {
    /** Always "Cubed" */
    readonly key: "Cubed";
    /** Tuning in cents (-1200 to 1200, default 0) */
    tuning: float;
    /** Cutoff (0.0 to 1.0, default 0.0) */
    cutoff: unitValue;
    /** Resonance (0.0 to 1.0, default 1.0) */
    resonance: unitValue;
    /** Envelope modulation (0.0 to 1.0, default 1.0) */
    envMod: unitValue;
    /** Decay (0.0 to 1.0, default 0.5) */
    decay: unitValue;
    /** Accent (0.0 to 1.0, default 1.0) */
    accent: unitValue;
    /** Volume in dB (default -12) */
    volume: float;
    /** Waveform: 0 = saw, 1 = square */
    waveform: 0 | 1;
    /** Active pattern (0 to 15) */
    patternIndex: int;
    /** 16 patterns */
    readonly patterns: ReadonlyArray<CubedPattern>;
    /** The groove its pattern plays through, null for none. Set a groove of the project or null. */
    groove: Nullable<AnyGroove>;
}

/**
 * Dense algorithmic reverb based on Dattorro's design, capable of infinite decay
 */
interface DattorroReverbEffect extends AudioEffect {
    /** Always "DattorroReverb" */
    readonly key: "DattorroReverb";
    /** Pre-delay in ms (0 to 1000, default 0) */
    preDelay: float;
    /** Input bandwidth (0.0 to 1.0, default 0.9999) */
    bandwidth: unitValue;
    /** Input diffusion 1 (0.0 to 1.0, default 0.75) */
    inputDiffusion1: unitValue;
    /** Input diffusion 2 (0.0 to 1.0, default 0.625) */
    inputDiffusion2: unitValue;
    /** Decay (0.0 to 1.0, default 0.75) */
    decay: unitValue;
    /** Decay diffusion 1 (0.0 to 1.0, default 0.7) */
    decayDiffusion1: unitValue;
    /** Decay diffusion 2 (0.0 to 1.0, default 0.5) */
    decayDiffusion2: unitValue;
    /** High frequency damping (0.0 to 1.0, default 0.005) */
    damping: unitValue;
    /** Modulation rate (0.0 to 1.0, default 0.5) */
    excursionRate: unitValue;
    /** Modulation depth (0.0 to 1.0, default 0.7) */
    excursionDepth: unitValue;
    /** Wet level in dB (default -6) */
    wet: float;
    /** Dry level in dB (default 0) */
    dry: float;
}

/**
 * Echoes the input signal with time-based repeats
 */
interface DelayEffect extends AudioEffect {
    /** Always "Delay" */
    readonly key: "Delay";
    /** Delay time index (0-20): Off, 1/128, 1/96, 1/64, 1/48, 1/32, 1/24, 3/64, 1/16, 1/12, 3/32, 1/8, 1/6, 3/16, 1/4, 5/16, 1/3, 3/8, 7/16, 1/2, 1/1 (default 13 = 3/16) */
    delay: float;
    /** Feedback (0.0 to 1.0, default 0.5) */
    feedback: unitValue;
    /** Cross-channel feedback (0.0 to 1.0, default 1.0) */
    cross: unitValue;
    /** Feedback filter (-1.0 = lowpass, 0.0 = off, 1.0 = highpass, default 0.0) */
    filter: bipolar;
    /** Wet level in dB (default -6) */
    wet: float;
    /** Dry level in dB (default 0) */
    dry: float;
    /** Pre-delay left, same index table as delay (default 8 = 1/16) */
    preSyncTimeLeft: float;
    /** Pre-delay left in ms (0 to 1000, default 0) */
    preMillisTimeLeft: float;
    /** Pre-delay right, same index table as delay (default 0 = Off) */
    preSyncTimeRight: float;
    /** Pre-delay right in ms (0 to 1000, default 0) */
    preMillisTimeRight: float;
    /** Additional delay time in ms (0 to 1000, default 0) */
    delayMillis: float;
    /** LFO speed in Hz (0.1 to 5, default 0.1) */
    lfoSpeed: float;
    /** LFO depth in ms (0 to 50, default 0) */
    lfoDepth: float;
}

/**
 * A wooden tube that hums without end, with a mouth to shape, a voice to growl and animals to call
 */
interface Didgeridoo extends Instrument {
    /** Always "Didgeridoo" */
    readonly key: "Didgeridoo";
    /** Volume in dB (-36 to 6) */
    volume: float;
    /** Semitones from a low D (-12 to 12) */
    pitch: float;
    /** It plays by itself, without notes */
    drone: boolean;
    /** The vowel in the mouth, dark u to bright i */
    tongue: unitValue;
    /** From shut lips to a wide open mouth */
    open: unitValue;
    /** A voice humming along, both together growl */
    voice: unitValue;
    /** How much breath is heard */
    air: unitValue;
    /** 0 none, 1 waves, 2 threes, 3 gallop, 4 heart beat, 5 dream time */
    rhythm: int;
    /** A cycle lasts 0: 16, 1: 8, 2: 4, 3: 2, 4: 1 beats */
    speed: int;
    /** How strong the rhythm is */
    depth: unitValue;
    /** How slowly the tone grows */
    swell: unitValue;
    /** How slowly the tone fades */
    decay: unitValue;
    /** How much it swells with the breath of the player */
    breath: unitValue;
    /** Seconds of one breath (3 to 40) */
    breathTime: float;
    /** The room around it */
    reverb: unitValue;
}

/**
 * The rhythm of a Euclid lane in one pattern
 */
interface EuclidRhythm {
    /** Steps of the cycle (1 to 32, default 16) */
    steps: int;
    /** Hits spread over the steps (0 to 32, the engine uses at most the steps, default 4) */
    pulses: int;
    /** Shifts the hits to the right (0 to 31, default 0) */
    rotate: int;
    /** Note value of a step (0 to 11): 1/4, 1/4T, 1/4., 1/8, 1/8T, 1/8., 1/16, 1/16T, 1/16., 1/32, 1/32T, 1/32. (default 6, 1/16) */
    rate: int;
    /** Accented hits spread over the hits, they play at full velocity (0 to 32, default 0) */
    accents: int;
    /** Shifts the accents over the hits (0 to 31, default 0) */
    accentRotate: int;
    /** Hits played as bursts, spread over the hits (0 to 32, default 0) */
    bursts: int;
    /** Shifts the bursts over the hits (0 to 31, default 0) */
    burstRotate: int;
    /** Evenly spaced triggers of a burst within its step (2 to 8, default 3) */
    repeats: int;
    /** How the triggers of a burst fall in level (-1.0 to 1.0, below 0 they rise, default 0) */
    fade: bipolar;
    /** Silence the lane in this pattern */
    mute: boolean;
    /** Play only the soloed lanes of this pattern */
    solo: boolean;
}

/**
 * One lane of Euclid: the note it plays and its rhythm, mute and solo in each of the eight patterns
 */
interface EuclidLane {
    /** Unique id */
    readonly uuid: string;
    /** MIDI note the lane plays (0 to 127, default 60) */
    note: int;
    /** Velocity of a hit without accent (0.0 to 1.0, default 0.5) */
    velocity: unitValue;
    /** Probability that a hit plays (0.0 to 1.0, default 1.0) */
    chance: unitValue;
    /** Note length: 0 = one step, 1 = until the lane's next hit (default 0) */
    gate: 0 | 1;
    /** The rhythm, mute and solo in each pattern, index 0 to 7 */
    readonly rhythms: ReadonlyArray<EuclidRhythm>;
    /** Remove the lane */
    remove(): void;
}

/**
 * Plays notes on Euclidean rhythms, one lane per note, made for the Playfield. Incoming notes pass through.
 */
interface EuclidEffect extends MIDIEffect {
    /** Always "Euclid" */
    readonly key: "Euclid";
    /** The playing pattern (-1 = off, 0 to 7, default 0), a change takes over at the next bar */
    pattern: int;
    /** Every lane restarts after this many steps of 1/16 at the global rate (0 = never, up to 128, default 0) */
    length: int;
    /** Global rate (0 to 4): ÷4, ÷2, ×1, ×2, ×4 (default 2) */
    rate: 0 | 1 | 2 | 3 | 4;
    /** All lanes in list order */
    readonly lanes: ReadonlyArray<EuclidLane>;
    /**
     * Add a lane (at most 127)
     * @example
     * \`\`\`ts
     * const euclid = unit.addMIDIEffect("Euclid")
     * euclid.addLane({note: 38, rhythms: [{steps: 16, pulses: 2, rotate: 4}]})
     * \`\`\`
     */
    addLane(props?: DeepPartial<Omit<EuclidLane, "uuid" | "remove">>): EuclidLane;
}

/**
 * Folds the signal back into audio-range
 */
interface FoldEffect extends AudioEffect {
    /** Always "Fold" */
    readonly key: "Fold";
    /** Drive in dB (0 to 30, default 0) */
    drive: float;
    /** Oversampling (0 = 2x, 1 = 4x, 2 = 8x, default 0) */
    overSampling: 0 | 1 | 2;
    /** Output volume in dB (-18 to 0, default 0) */
    volume: float;
}

/**
 * Attenuates signals below a threshold to reduce noise
 */
interface GateEffect extends AudioEffect {
    /** Always "Gate" */
    readonly key: "Gate";
    /** Threshold in dB (-80 to 0, default -6) */
    threshold: float;
    /** Hysteresis in dB (0 to 24, default 0) */
    return: float;
    /** Attack in ms (0 to 1000, default 1) */
    attack: float;
    /** Hold in ms (0 to 500, default 50) */
    hold: float;
    /** Release in ms (1 to 2000, default 100) */
    release: float;
    /** Closed gain in dB (-72 to 0, default -72) */
    floor: float;
    /** Invert (opens below threshold, default false) */
    inverse: boolean;
    /** External detection source (null = the effect listens to its own input) */
    sideChain: Nullable<SideChainSource>;
}

/**
 * What a Guitar step plays: strums cross the step's strings (down from the low E, up from the high e), "mute" is
 * a palm muted down strum, "chuck" a muted percussive hit, "bass" and "alternate" the lowest and second lowest
 * sounding string, "pick" plucks the step's strings together, "stop" silences the strings, "chop" strums the
 * step's strings and damps them right away, "rest" plays nothing
 */
type GuitarStroke = "rest" | "down" | "up" | "mute" | "chuck" | "bass" | "alternate" | "pick" | "stop" | "chop";

/**
 * One step of the Guitar pattern
 */
interface GuitarStep {
    /** What the step plays. Like the editor, a new pick starts without strings and a strum after a stroke that ignored them takes all six */
    stroke: GuitarStroke;
    /** The strings the stroke plays as a mask, bit 0 is the low E, bit 5 the high e (0 to 63, default 63). A strum crosses them, a pick plucks them together */
    strings: int;
    /** Velocity in percent, the velocity variation scales all strings of the step alike (0 to 100, default 80) */
    velocity: int;
    /** How long the stroke takes to cross the strings in percent, higher is slower, 50 strums at the device Speed (0 to 100, default 50) */
    speed: int;
    /** How far each string bends up and back within the step, low E first: 0 = none, 1 = ¼, 2 = ½, 3 = 1, 4 = 2 semitones (default all 0) */
    bends: ReadonlyArray<int>;
}

/**
 * One of the 16 Guitar pattern slots
 */
interface GuitarSlot {
    /** Number of steps played (1 to 64, default 16) */
    length: int;
    /** 64 steps */
    readonly steps: ReadonlyArray<GuitarStep>;
    /** Set the given fields of the steps from the beginning and set the length. Fields left out keep their value, except that a stroke of another kind resets strings and bends like the editor */
    setSteps(steps: ReadonlyArray<Partial<GuitarStep>>): void;
    /** Load a built in pattern by name into this slot, see {@link Guitar.patternNames} */
    load(name: string): void;
}

/**
 * Six string Karplus-Strong guitar. In mode 0 the pattern of the playing slot strums a chord while the transport
 * runs: the chord of the chord track, or one of 16 custom shapes chosen with \`chord\`. A custom shape plays its exact
 * frets, ignores the chord track and is heard by no other device. Automate \`chord\` and \`slot\` to play an own
 * progression and change the rhythm. Played notes sound on the strings in both modes.
 * @example
 * \`\`\`ts
 * const guitar = project.addInstrumentUnit("Guitar").instrument
 * guitar.setShape(0, [-1, 3, 2, 0, 1, 0])
 * guitar.setShape(1, [12, 0, 0, 0, 12, 0])
 * guitar.chord = 1
 * guitar.patterns[3].load("Travis")
 * guitar.patterns[4].setSteps([{stroke: "bass"}, {stroke: "rest"}, {stroke: "pick", strings: 0b110000}, {stroke: "rest"}])
 * guitar.slot = 4
 * \`\`\`
 */
interface Guitar extends Instrument {
    /** Always "Guitar" */
    readonly key: "Guitar";
    /** 0 = strum the chord track with the pattern, 1 = play notes only (default 0) */
    mode: 0 | 1;
    /** Pattern speed: 0 = eighths, 1 = sixteenths, 2 = thirty-seconds (default 1) */
    rate: 0 | 1 | 2;
    /** How long a strum takes to cross the strings, higher is slower (0.0 to 1.0, default 0.3) */
    speed: unitValue;
    /** Strum timing variation (0.0 to 1.0, default 0.2) */
    speedVariation: unitValue;
    /** Velocity (0.0 to 1.0, default 0.8) */
    velocity: unitValue;
    /** Velocity variation per stroke, the same for all its strings (0.0 to 1.0, default 0.75) */
    velocityVariation: unitValue;
    /** Strum level across the strings: above 0 the treble strings are louder, below 0 the bass strings (-1.0 to 1.0, default 0.0) */
    tilt: bipolar;
    /** Neck position: 0 = Open, 1 = 3rd, 2 = 5th, 3 = 7th, 4 = 9th, 5 = 12th fret (default 0) */
    position: int;
    /** Tuning: 0 = Standard, 1 = Drop D, 2 = Open G, 3 = DADGAD, 4 = Bass, 5 = Custom, which plays {@link Guitar.notes} (default 0) */
    tuning: int;
    /** Body: 0 = Off, 1 = Dreadnought, 2 = Classical, 3 = Parlor, 4 = Jumbo, 5 = Archtop, 6 = Electric Neck, 7 = Electric Bridge, 8 = Acoustic Bass, 9 = Electric Bass (default 1) */
    body: int;
    /** String damping, higher rings shorter and darker (0.0 to 1.0, default 0.33) */
    damping: unitValue;
    /** Damping variation per pluck (0.0 to 1.0, default 0.5) */
    dampingVariation: unitValue;
    /** Pick brightness (0.0 to 1.0, default 0.5) */
    pluck: unitValue;
    /** Pick brightness variation per pluck (0.0 to 1.0, default 0.5) */
    pluckVariation: unitValue;
    /** Shortens the ringing strings up to two octaves higher, every pick still sounds like the full string (0.0 to 1.0, default 0.0) */
    tension: unitValue;
    /** Where the pick hits the string, from the bridge to the middle (0.0 to 1.0, default 0.2) */
    spot: unitValue;
    /** What plucks the strings: 0 = Finger, 1 = Thumb, 2 = Nail, 3 = Plectrum (default 3) */
    pick: int;
    /** Stereo spread of the strings (0.0 to 1.0, default 0.6) */
    spread: unitValue;
    /** Volume in dB (default -6) */
    volume: float;
    /** The slot that plays (0 to 15, default 0), a change takes over at once */
    slot: int;
    /** 0 strums the chord track, 1 to 16 the custom shape of that number (default 0). An empty shape strums the chord track */
    chord: int;
    /** The 16 custom shapes, each six frets from the low E: -1 mutes a string, 0 is open, up to 24 */
    readonly shapes: ReadonlyArray<ReadonlyArray<int>>;
    /** Sets a custom shape (0 to 15) from six frets, low E first: -1 mutes a string, 0 is open, up to 24, out of range frets are clamped */
    setShape(index: int, frets: ReadonlyArray<int>): void;
    /** The six open notes of the Custom tuning, low string first: a MIDI note from 24 to 88 or -1 for a string that is off. All off plays Standard */
    readonly notes: ReadonlyArray<int>;
    /** Sets the six open notes of the Custom tuning, low string first: a MIDI note from 24 to 88 or -1 for a string that is off, out of range notes are clamped */
    setNotes(notes: ReadonlyArray<int>): void;
    /** The groove the pattern plays through, null for none. Set a groove of the project or null. */
    groove: Nullable<AnyGroove>;
    /** The 16 pattern slots, a new Guitar fills them with built in patterns */
    readonly patterns: ReadonlyArray<GuitarSlot>;
    /** The names of the built in patterns */
    readonly patternNames: ReadonlyArray<string>;
}

/**
 * Tuned steel to touch, a handpan or a tongue drum whose tones always fit together, for calm melodies over long tones
 */
interface Handpan extends Instrument {
    /** Always "Handpan" */
    readonly key: "Handpan";
    /** Volume in dB (-36 to 6) */
    volume: float;
    /** Semitones from the D below middle C (-12 to 12) */
    pitch: float;
    /** It plays by itself, without notes */
    drone: boolean;
    /** 0 handpan, 1 tongue drum */
    kind: int;
    /** 0 Kurd, 1 Celtic, 2 Pygmy, 3 pentatonic, 4 major, 5 Hijaz */
    scale: int;
    /** From a soft finger tip to a hard mallet */
    touch: unitValue;
    /** How long the tones ring */
    ring: unitValue;
    /** How much the tones beat */
    shimmer: unitValue;
    /** The air inside and how much the other fields answer */
    body: unitValue;
    /** How lively it plays by itself */
    pace: unitValue;
    /** The room around it */
    reverb: unitValue;
}

/**
 * An analog style drum machine with eleven voices, accent and a 16 step sequencer
 */
interface Kessel extends Instrument {
    /** Always "Kessel" */
    readonly key: "Kessel";
    /** How much louder accented steps play (0.0 to 1.0) */
    accent: unitValue;
    /** Volume in dB (-36 to 6) */
    volume: float;
    /** Active pattern (0 to 15) */
    patternIndex: int;
    /** Bass drum level (0.0 to 1.0) */
    kickLevel: unitValue;
    /** Bass drum tuning in semitones (-12 to 12) */
    kickTune: float;
    /** Bass drum click (0.0 to 1.0) */
    kickTone: unitValue;
    /** Bass drum decay (0.0 to 1.0) */
    kickDecay: unitValue;
    /** Snare drum level (0.0 to 1.0) */
    snareLevel: unitValue;
    /** Snare drum tone (0.0 to 1.0) */
    snareTone: unitValue;
    /** Snare drum noise (0.0 to 1.0) */
    snareSnappy: unitValue;
    /** Low tom level (0.0 to 1.0) */
    lowLevel: unitValue;
    /** Low tom tuning in semitones (-7 to 7) */
    lowTune: float;
    /** Sound: 0 = Tom, 1 = Conga */
    lowSound: 0 | 1;
    /** Mid tom level (0.0 to 1.0) */
    midLevel: unitValue;
    /** Mid tom tuning in semitones (-7 to 7) */
    midTune: float;
    /** Sound: 0 = Tom, 1 = Conga */
    midSound: 0 | 1;
    /** High tom level (0.0 to 1.0) */
    highLevel: unitValue;
    /** High tom tuning in semitones (-7 to 7) */
    highTune: float;
    /** Sound: 0 = Tom, 1 = Conga */
    highSound: 0 | 1;
    /** Rim shot level (0.0 to 1.0) */
    rimLevel: unitValue;
    /** Sound: 0 = Rim, 1 = Clave */
    rimSound: 0 | 1;
    /** Clap level (0.0 to 1.0) */
    clapLevel: unitValue;
    /** Sound: 0 = Clap, 1 = Maracas */
    clapSound: 0 | 1;
    /** Cowbell level (0.0 to 1.0) */
    bellLevel: unitValue;
    /** Cymbal level (0.0 to 1.0) */
    cymbalLevel: unitValue;
    /** Cymbal tone (0.0 to 1.0) */
    cymbalTone: unitValue;
    /** Cymbal decay (0.0 to 1.0) */
    cymbalDecay: unitValue;
    /** Open hi-hat level (0.0 to 1.0) */
    openLevel: unitValue;
    /** Open hi-hat decay (0.0 to 1.0) */
    openDecay: unitValue;
    /** Closed hi-hat level (0.0 to 1.0) */
    closedLevel: unitValue;
    /** The groove its pattern plays through, null for none. Set a groove of the project or null. */
    readonly groove: Nullable<AnyGroove>;
}

/**
 * Singing bowls, a gong, a monochord, a rain stick and more to strike and to rub, for long tones that swell and breathe
 */
interface Klangkreis extends Instrument {
    /** Always "Klangkreis" */
    readonly key: "Klangkreis";
    /** Volume in dB (-36 to 6) */
    volume: float;
    /** Transposes everything in semitones (-12 to 12) */
    pitch: float;
    /** How fast the tones beat (0.0 to 1.0) */
    beating: unitValue;
    /** How long everything rings (0.0 to 1.0) */
    decay: unitValue;
    /** From a soft felt to a hard wooden mallet (0.0 to 1.0) */
    mallet: unitValue;
    /** Level of the room (0.0 to 1.0) */
    reverb: unitValue;
    /** How strongly a strike travels over the water to the others (0.0 to 1.0) */
    waves: unitValue;
    /** Tuning of Large in semitones (-12 to 12) */
    tuneLarge: float;
    /** Tuning of Medium in semitones (-12 to 12) */
    tuneMedium: float;
    /** Tuning of Small A in semitones (-12 to 12) */
    tuneSmallA: float;
    /** Tuning of Small B in semitones (-12 to 12) */
    tuneSmallB: float;
    /** Tuning of Small C in semitones (-12 to 12) */
    tuneSmallC: float;
    /** Tuning of Small D in semitones (-12 to 12) */
    tuneSmallD: float;
    /** Tuning of Gong in semitones (-12 to 12) */
    tuneGong: float;
    /** Tuning of Cymbals in semitones (-12 to 12) */
    tuneCymbals: float;
    /** Level of Large (0.0 to 1.0) */
    levelLarge: unitValue;
    /** Level of Medium (0.0 to 1.0) */
    levelMedium: unitValue;
    /** Level of Small A (0.0 to 1.0) */
    levelSmallA: unitValue;
    /** Level of Small B (0.0 to 1.0) */
    levelSmallB: unitValue;
    /** Level of Small C (0.0 to 1.0) */
    levelSmallC: unitValue;
    /** Level of Small D (0.0 to 1.0) */
    levelSmallD: unitValue;
    /** Level of Gong (0.0 to 1.0) */
    levelGong: unitValue;
    /** Level of Cymbals (0.0 to 1.0) */
    levelCymbals: unitValue;
    /** How slowly a rubbed voice grows (0.0 to 1.0) */
    swell: unitValue;
    /** How deep the singing voices rise and fall by themselves (0.0 to 1.0) */
    breath: unitValue;
    /** Seconds of one breath (4 to 60) */
    breathTime: float;
    /** How strongly Large is rubbed all the time (0.0 to 1.0) */
    singLarge: unitValue;
    /** How strongly Medium is rubbed all the time (0.0 to 1.0) */
    singMedium: unitValue;
    /** How strongly Small A is rubbed all the time (0.0 to 1.0) */
    singSmallA: unitValue;
    /** How strongly Small B is rubbed all the time (0.0 to 1.0) */
    singSmallB: unitValue;
    /** How strongly Small C is rubbed all the time (0.0 to 1.0) */
    singSmallC: unitValue;
    /** How strongly Small D is rubbed all the time (0.0 to 1.0) */
    singSmallD: unitValue;
    /** How strongly Gong is rubbed all the time (0.0 to 1.0) */
    singGong: unitValue;
    /** How strongly Cymbals is rubbed all the time (0.0 to 1.0) */
    singCymbals: unitValue;
    /** Tuning of Monochord in semitones (-12 to 12) */
    tuneMonochord: float;
    /** Tuning of Crystal in semitones (-12 to 12) */
    tuneCrystal: float;
    /** Tuning of Rain in semitones (-12 to 12) */
    tuneRain: float;
    /** Tuning of Ocean in semitones (-12 to 12) */
    tuneOcean: float;
    /** Tuning of Chimes in semitones (-12 to 12) */
    tuneChimes: float;
    /** Tuning of Drum in semitones (-12 to 12) */
    tuneDrum: float;
    /** Level of Monochord (0.0 to 1.0) */
    levelMonochord: unitValue;
    /** Level of Crystal (0.0 to 1.0) */
    levelCrystal: unitValue;
    /** Level of Rain (0.0 to 1.0) */
    levelRain: unitValue;
    /** Level of Ocean (0.0 to 1.0) */
    levelOcean: unitValue;
    /** Level of Chimes (0.0 to 1.0) */
    levelChimes: unitValue;
    /** Level of Drum (0.0 to 1.0) */
    levelDrum: unitValue;
    /** How strongly Monochord is rubbed all the time (0.0 to 1.0) */
    singMonochord: unitValue;
    /** How strongly Crystal is rubbed all the time (0.0 to 1.0) */
    singCrystal: unitValue;
    /** How strongly Rain is rubbed all the time (0.0 to 1.0) */
    singRain: unitValue;
    /** How strongly Ocean is rubbed all the time (0.0 to 1.0) */
    singOcean: unitValue;
    /** How strongly Chimes is rubbed all the time (0.0 to 1.0) */
    singChimes: unitValue;
    /** How strongly Drum is rubbed all the time (0.0 to 1.0) */
    singDrum: unitValue;
}

/**
 * A bass machine with three oscillators, a sequence for each of them, one filter, envelope and LFO
 */
interface Knarz extends Instrument {
    /** Always "Knarz" */
    readonly key: "Knarz";
    /** Volume in dB (-36 to 6) */
    volume: float;
    /** Active sequence (0 to 7) */
    patternIndex: int;
    /** Octave of the notes the keys play (0 to 5) */
    octave: int;
    /** Emphasis at the cutoff (0.0 to 1.0) */
    peak: unitValue;
    /** Brightness (0.0 to 1.0) */
    cutoff: unitValue;
    /** How slowly a note rises (0.0 to 1.0) */
    attack: unitValue;
    /** How long a note falls (0.0 to 1.0) */
    decay: unitValue;
    /** How far the envelope opens the cutoff (0.0 to 1.0) */
    egInt: unitValue;
    /** Speed of the LFO (0.0 to 1.0) */
    lfoRate: unitValue;
    /** Depth of the LFO (0.0 to 1.0) */
    lfoInt: unitValue;
    /** Pitch of oscillator 1 in semitones (-12 to 12) */
    pitch1: float;
    /** Pitch of oscillator 2 in semitones (-12 to 12) */
    pitch2: float;
    /** Pitch of oscillator 3 in semitones (-12 to 12) */
    pitch3: float;
    /** Wave of oscillator 1: 0 = Saw, 1 = Square */
    wave1: 0 | 1;
    /** Wave of oscillator 2: 0 = Saw, 1 = Square */
    wave2: 0 | 1;
    /** Wave of oscillator 3: 0 = Saw, 1 = Square */
    wave3: 0 | 1;
    /** Mutes oscillator 1 */
    mute1: boolean;
    /** Mutes oscillator 2 */
    mute2: boolean;
    /** Mutes oscillator 3 */
    mute3: boolean;
    /** Oscillators sharing a sequence: 0 = none, 1 = 1 and 2, 2 = all */
    group: 0 | 1 | 2;
    /** The LFO moves the volume */
    lfoAmp: boolean;
    /** The LFO moves the pitch */
    lfoPitch: boolean;
    /** The LFO moves the cutoff */
    lfoCutoff: boolean;
    /** Wave of the LFO: 0 = Triangle, 1 = Square */
    lfoWave: 0 | 1;
    /** Holds a note until it ends */
    sustain: boolean;
    /** The envelope moves the volume */
    ampEg: boolean;
}

/**
 * Struck, plucked, blown and bowed physical models
 */
interface Korpus extends Instrument {
    /** Always "Korpus" */
    readonly key: "Korpus";
    /** exciter */
    exciter: int;
    /** intensity */
    intensity: unitValue;
    /** position */
    position: unitValue;
    /** vibrato */
    vibrato: unitValue;
    /** object-a */
    objectA: int;
    /** damping-a */
    dampingA: unitValue;
    /** tune-a */
    tuneA: int;
    /** width-a */
    widthA: unitValue;
    /** object-b */
    objectB: int;
    /** damping-b */
    dampingB: unitValue;
    /** width-b */
    widthB: unitValue;
    /** level-b */
    levelB: unitValue;
    /** routing */
    routing: int;
    /** couple */
    couple: unitValue;
    /** volume */
    volume: float;
    /** air */
    air: unitValue;
    /** tune-b */
    tuneB: float;
    /** level-a */
    levelA: unitValue;
    /** stroke */
    stroke: unitValue;
}

/**
 * Brickwall limiter with automatic makeup gain
 */
interface MaximizerEffect extends AudioEffect {
    /** Always "Maximizer" */
    readonly key: "Maximizer";
    /** Look ahead (default true) */
    lookahead: boolean;
    /** Threshold in dB (-24 to 0, default 0) */
    threshold: float;
}

/**
 * A playful synthesizer: six small sound machines, four marbles as knobs, an effect, and games that turn held notes into tunes
 */
interface Murmel extends Instrument {
    /** Always "Murmel" */
    readonly key: "Murmel";
    /** Volume in dB (-36 to 6) */
    volume: float;
    /** 0 string, 1 star, 2 cloud, 3 robot, 4 console, 5 bottle */
    machine: int;
    /** Knob 1 of the sound machine (0.0 to 1.0) */
    soundA: unitValue;
    /** Knob 2 of the sound machine (0.0 to 1.0) */
    soundB: unitValue;
    /** Knob 3 of the sound machine (0.0 to 1.0) */
    soundC: unitValue;
    /** Knob 4 of the sound machine (0.0 to 1.0) */
    soundD: unitValue;
    /** Attack in seconds (0.001 to 10) */
    attack: float;
    /** Decay in seconds (0.001 to 10) */
    decay: float;
    /** Sustain level (0.0 to 1.0) */
    sustain: unitValue;
    /** Release in seconds (0.001 to 10) */
    release: float;
    /** Speed of the wobble in Hz (0.05 to 20) */
    wobbleRate: float;
    /** How far the wobble moves its target (0.0 to 1.0) */
    wobbleAmount: unitValue;
    /** 0 sine, 1 triangle, 2 saw, 3 square, 4 random */
    wobbleShape: int;
    /** Seconds until the wobble is at its full (0 to 5) */
    wobbleDelay: float;
    /** 0 to 3 the knobs of the sound machine, 4 pitch, 5 level */
    wobbleTarget: int;
    /** 0 off, 1 cave, 2 ping pong, 3 carousel, 4 worn tape, 5 stutter */
    effect: int;
    /** Knob 1 of the effect (0.0 to 1.0) */
    effectA: unitValue;
    /** Knob 2 of the effect (0.0 to 1.0) */
    effectB: unitValue;
    /** Knob 3 of the effect (0.0 to 1.0) */
    effectC: unitValue;
    /** Knob 4 of the effect (0.0 to 1.0) */
    effectD: unitValue;
    /** 0 off, 1 marble drum, 2 bouncing ball, 3 caterpillar, 4 rain */
    game: int;
    /** Knob 1 of the game (0.0 to 1.0) */
    gameA: unitValue;
    /** Knob 2 of the game (0.0 to 1.0) */
    gameB: unitValue;
    /** Knob 3 of the game (0.0 to 1.0) */
    gameC: unitValue;
    /** Knob 4 of the game (0.0 to 1.0) */
    gameD: unitValue;
    /** Notes stay in the game until they are played again */
    hold: boolean;
}

/**
 * Polyphonic sampler with root key, region, crossfade loop and envelope
 */
interface Nano extends Instrument {
    /** Always "Nano" */
    readonly key: "Nano";
    /** Volume in dB (default -3) */
    volume: float;
    /** Octave shift (-3 to 3, default 0) */
    octave: int;
    /** Fine tune in cents (-1200 to 1200, default 0) */
    tune: float;
    /** The MIDI note that plays the sample at its native rate (0 to 127, default 60) */
    rootKey: int;
    /** The sample (null = none) */
    sample: Nullable<Sample>;
    /** Release in seconds (0.001 to 8, default 0.1) */
    release: float;
    /** Attack in seconds (0.001 to 5, default 0.003) */
    attack: float;
    /** Region start as a fraction of the sample (default 0). A start past the end plays backwards. */
    sampleStart: unitValue;
    /** Region end as a fraction of the sample (default 1) */
    sampleEnd: unitValue;
    /** Cycle the loop range while a note holds (default false) */
    loop: boolean;
    /** Loop crossfade in seconds (0.001 to 1, default 0.05) */
    loopFade: float;
    /** Loop start as a fraction of the sample, clamped inside the region (default 0) */
    loopStart: unitValue;
    /** Loop end as a fraction of the sample, clamped inside the region (default 1) */
    loopEnd: unitValue;
    /** Pan (-1.0 to 1.0, default 0.0) */
    panning: bipolar;
    /** Several notes at once (default true). Mono fades the sounding note out in 5 ms on each new note. */
    polyphone: boolean;
    /** Ignore the note-off and play to the region end (default false). A loop still ends on the note-off. */
    oneShot: boolean;
    /** Every note plays at the root key, ignoring the played key (default false). */
    fixedPitch: boolean;
    /** The region end releases a one-shot, which plays on into the sample, and fades a held note out over 5 ms (default false). */
    tail: boolean;
}

/**
 * Neon vibrato
 */
interface NeonVibrato {
    /** Waveform: 0 = Triangle, 1 = Saw Up, 2 = Saw Down, 3 = Square */
    wave: 0 | 1 | 2 | 3;
    /** Delay (0 to 99) */
    delay: float;
    /** Rate (0 to 99) */
    rate: float;
    /** Depth (0 to 99) */
    depth: float;
}

/**
 * One of the two Neon oscillator lines
 */
interface NeonLine {
    /** First waveform (0-7): Saw, Square, Pulse, Double Sine, Saw-Pulse, Resonance Saw, Resonance Triangle, Resonance Trapezoid */
    wave1: int;
    /** Second waveform (0 = off, 1-8 = the waves above) */
    wave2: int;
    /** DCW key follow (0 to 9) */
    dcwKeyFollow: float;
    /** DCA key follow (0 to 9) */
    dcaKeyFollow: float;
}

/**
 * One 8-stage Neon envelope (rates and levels in the CZ 0-99 domain)
 */
interface NeonEnvelope {
    /** Rate of stage 1 (0 to 99) */
    rate1: float;
    /** Rate of stage 2 (0 to 99) */
    rate2: float;
    /** Rate of stage 3 (0 to 99) */
    rate3: float;
    /** Rate of stage 4 (0 to 99) */
    rate4: float;
    /** Rate of stage 5 (0 to 99) */
    rate5: float;
    /** Rate of stage 6 (0 to 99) */
    rate6: float;
    /** Rate of stage 7 (0 to 99) */
    rate7: float;
    /** Rate of stage 8 (0 to 99) */
    rate8: float;
    /** Level of stage 1 (0 to 99) */
    level1: float;
    /** Level of stage 2 (0 to 99) */
    level2: float;
    /** Level of stage 3 (0 to 99) */
    level3: float;
    /** Level of stage 4 (0 to 99) */
    level4: float;
    /** Level of stage 5 (0 to 99) */
    level5: float;
    /** Level of stage 6 (0 to 99) */
    level6: float;
    /** Level of stage 7 (0 to 99) */
    level7: float;
    /** Level of stage 8 (0 to 99) */
    level8: float;
    /** Sustain stage (1 to 8, 0 = none) */
    sustain: int;
    /** End stage (1 to 8) */
    end: int;
}

/**
 * CZ-style phase distortion synthesizer
 */
interface Neon extends Instrument {
    /** Always "Neon" */
    readonly key: "Neon";
    /** Line select (0-3): 1, 2, 1+1', 1+2' */
    lineSelect: 0 | 1 | 2 | 3;
    /** Modulation (0-2): Off, Ring, Noise */
    modulation: 0 | 1 | 2;
    /** Octave (-3 to 3) */
    octave: int;
    /** Detune of the primed line in cents (-4800 to 4800) */
    detune: float;
    /** Glide time (0.0 to 1.0) */
    glideTime: unitValue;
    /** Master tune in cents (-1200 to 1200) */
    tune: float;
    /** Monophonic or polyphonic */
    voicingMode: VoicingMode;
    /** The vibrato */
    readonly vibrato: NeonVibrato;
    /** Two lines */
    readonly lines: ReadonlyArray<NeonLine>;
    /** Six envelopes in fixed order: line1 pitch, line1 DCW, line1 DCA, line2 pitch, line2 DCW, line2 DCA */
    readonly envelopes: ReadonlyArray<NeonEnvelope>;
}

/**
 * Access thousands of amps, pedals, and cabs captured with Neural Amp Modeler
 */
interface NeuralAmpEffect extends AudioEffect {
    /** Always "NeuralAmp" */
    readonly key: "NeuralAmp";
    /** Input gain in dB (default 0) */
    inputGain: float;
    /** Output gain in dB (default 0) */
    outputGain: float;
    /** Sum to mono before the model (default true) */
    mono: boolean;
    /** Dry/wet mix (0.0 to 1.0, default 1.0) */
    mix: float;
}

/**
 * Passes a key range and transposes or sets the keys
 */
interface NoteFilterEffect extends MIDIEffect {
    /** Always "NoteFilter" */
    readonly key: "NoteFilter";
    /** Lowest passing key, included (0 to 127, default 0) */
    min: int;
    /** Highest passing key, included (0 to 127, default 127) */
    max: int;
    /** false adds {@link transpose}, true plays every passing note as {@link targetKey} (default false) */
    set: boolean;
    /** Semitones added when {@link set} is false, a result outside 0 to 127 is ignored (-127 to 127, default 0) */
    transpose: int;
    /** Key every passing note plays as when {@link set} is true (0 to 127, default 60) */
    targetKey: int;
}

/**
 * Singers on one deep tone who whistle a second one out of it, with vowels, aum and a choir
 */
interface Obertongesang extends Instrument {
    /** Always "Obertongesang" */
    readonly key: "Obertongesang";
    /** Volume in dB (-36 to 6) */
    volume: float;
    /** Semitones from the C below middle C (-12 to 12) */
    pitch: float;
    /** It sings by itself, without notes */
    drone: boolean;
    /** u, o, a, e, i */
    vowel: unitValue;
    /** From a hum to a wide open mouth */
    open: unitValue;
    /** Which harmonic is whistled (4 to 16) */
    overtone: float;
    /** How clearly the overtone stands out */
    focus: unitValue;
    /** The overtone moves by itself, further up is faster */
    wander: unitValue;
    /** Every breath sings aum */
    chant: unitValue;
    /** From one singer to four */
    size: unitValue;
    /** Adds the octave below */
    throat: unitValue;
    /** How much breath is heard */
    air: unitValue;
    /** From a relaxed voice to a tight, buzzing throat */
    press: unitValue;
    /** The tongue makes the overtone hop */
    trill: unitValue;
    /** How slowly the tone grows */
    swell: unitValue;
    /** How slowly the tone fades */
    decay: unitValue;
    /** How much the singers fade when they breathe in */
    breath: unitValue;
    /** Seconds of one breath (4 to 40) */
    breathTime: float;
    /** The room around it */
    reverb: unitValue;
}

/**
 * Cowbells, agogos and tuned bells from two pulse tones through a band-pass
 */
interface OpenDrumBell extends Instrument {
    /** Always "OpenDrumBell" */
    readonly key: "OpenDrumBell";
    /** Tune in Hz (50 to 4000) */
    tune: float;
    /** Ratio (1 to 4) */
    ratio: float;
    /** Balance (0.0 to 1.0) */
    balance: unitValue;
    /** Color in Hz (100 to 16000) */
    color: float;
    /** Strike (0.0 to 1.0) */
    strike: unitValue;
    /** Decay in seconds (0.01 to 4) */
    decay: float;
    /** Volume in dB (-36 to 6) */
    volume: float;
    /** Velocity (0.0 to 1.0) */
    velocity: unitValue;
    /** Mode (0-2): Mono, Poly, Gate */
    play: 0 | 1 | 2;
    /** Pan (-1.0 to 1.0, default 0.0) */
    panning: bipolar;
}

/**
 * A synthesized hand clap, a burst of hands and the room after it
 */
interface OpenDrumClap extends Instrument {
    /** Always "OpenDrumClap" */
    readonly key: "OpenDrumClap";
    /** Hands (1 to 8) */
    hands: int;
    /** Gap in seconds (0 to 0.04) */
    gap: float;
    /** Last (0.3 to 1.5) */
    last: float;
    /** Spread (0.0 to 1.0) */
    spread: unitValue;
    /** Attack in seconds (0 to 0.005) */
    attack: float;
    /** Decay in seconds (0.002 to 0.2) */
    decay: float;
    /** Snap (0.0 to 1.0) */
    snap: unitValue;
    /** Drive in dB (0 to 36) */
    drive: float;
    /** Tone in Hz (300 to 8000) */
    tone: float;
    /** Reso (0.0 to 1.0) */
    resonance: unitValue;
    /** Room level in dB (-48 to 0) */
    room: float;
    /** Room decay in seconds (0.02 to 2) */
    roomDecay: float;
    /** Tail (0.0 to 1.0) */
    tail: unitValue;
    /** Volume in dB (-36 to 6) */
    volume: float;
    /** Velocity (0.0 to 1.0) */
    velocity: unitValue;
    /** Mode (0-2): Mono, Poly, Gate */
    play: 0 | 1 | 2;
    /** Pan (-1.0 to 1.0, default 0.0) */
    panning: bipolar;
}

/**
 * Cymbals from six square oscillators in three bands that fade on their own
 */
interface OpenDrumCymbal extends Instrument {
    /** Always "OpenDrumCymbal" */
    readonly key: "OpenDrumCymbal";
    /** Tune (0.25 to 4) */
    tune: float;
    /** Tone (0.0 to 1.0) */
    tone: unitValue;
    /** Attack in seconds (0 to 2) */
    attack: float;
    /** Decay in seconds (0.05 to 8) */
    decay: float;
    /** Volume in dB (-36 to 6) */
    volume: float;
    /** Velocity (0.0 to 1.0) */
    velocity: unitValue;
    /** Mode (0-2): Mono, Poly, Gate */
    play: 0 | 1 | 2;
    /** Pan (-1.0 to 1.0, default 0.0) */
    panning: bipolar;
}

/**
 * Closed and open hi-hats from six square oscillators, a new hit chokes the ringing one
 */
interface OpenDrumHat extends Instrument {
    /** Always "OpenDrumHat" */
    readonly key: "OpenDrumHat";
    /** Tune (0.25 to 4) */
    tune: float;
    /** Color in Hz (200 to 16000) */
    color: float;
    /** Hold in seconds (0 to 0.5) */
    hold: float;
    /** Decay in seconds (0.005 to 4) */
    decay: float;
    /** Spread (-1.0 to 1.0) */
    spread: bipolar;
    /** Ring (0.0 to 1.0) */
    ring: unitValue;
    /** Reso (0.0 to 1.0) */
    reso: unitValue;
    /** Curve (-1.0 to 1.0) */
    curve: bipolar;
    /** Volume in dB (-36 to 6) */
    volume: float;
    /** Velocity (0.0 to 1.0) */
    velocity: unitValue;
    /** Mode (0-2): Mono, Poly, Gate */
    play: 0 | 1 | 2;
    /** Pan (-1.0 to 1.0, default 0.0) */
    panning: bipolar;
}

/**
 * A synthesized kick drum, from deep booming to short and punchy, with a rumble tail it ducks
 */
interface OpenDrumKick extends Instrument {
    /** Always "OpenDrumKick" */
    readonly key: "OpenDrumKick";
    /** Tune in Hz (30 to 120) */
    tune: float;
    /** Pitch in semitones (0 to 48) */
    pitch: float;
    /** Sweep in seconds (0.001 to 0.2) */
    sweep: float;
    /** Drift in semitones (0 to 12) */
    drift: float;
    /** Decay in seconds (0.02 to 6) */
    decay: float;
    /** Punch (-1.0 to 1.0) */
    punch: bipolar;
    /** Shape (0.0 to 1.0) */
    shape: unitValue;
    /** Skin (0.0 to 1.0) */
    skin: unitValue;
    /** Click (0.0 to 1.0) */
    click: unitValue;
    /** Tone in Hz (200 to 16000) */
    tone: float;
    /** Noise (0.0 to 1.0) */
    noise: unitValue;
    /** Drive in dB (0 to 36) */
    drive: float;
    /** Rumble level (0.0 to 1.0) */
    rumble: unitValue;
    /** Rumble length (0-4): 1/16, 1/8, 1/4, 1/2, 1/1 */
    length: 0 | 1 | 2 | 3 | 4;
    /** Rumble duck (0.0 to 1.0) */
    duck: unitValue;
    /** Rumble brightness (0.0 to 1.0) */
    bright: unitValue;
    /** Volume in dB (-36 to 6) */
    volume: float;
    /** Velocity (0.0 to 1.0) */
    velocity: unitValue;
    /** Mode (0-2): Mono, Poly, Gate */
    play: 0 | 1 | 2;
    /** Pan (-1.0 to 1.0, default 0.0) */
    panning: bipolar;
}

/**
 * Zaps, lasers, blips and metallic hits from a sine pair whose FM depth and pitch fall
 */
interface OpenDrumPerc extends Instrument {
    /** Always "OpenDrumPerc" */
    readonly key: "OpenDrumPerc";
    /** Tune in Hz (20 to 8000) */
    tune: float;
    /** Ratio (0.25 to 16) */
    ratio: float;
    /** Index (0.0 to 1.0) */
    index: unitValue;
    /** Bite in seconds (0.001 to 2) */
    bite: float;
    /** Pitch in semitones (-48 to 48) */
    pitch: float;
    /** Sweep in seconds (0.0005 to 2) */
    sweep: float;
    /** Decay in seconds (0.005 to 4) */
    decay: float;
    /** Curve (-1.0 to 1.0) */
    curve: bipolar;
    /** Noise (0.0 to 1.0) */
    noise: unitValue;
    /** Drive in dB (0 to 36) */
    drive: float;
    /** Volume in dB (-36 to 6) */
    volume: float;
    /** Velocity (0.0 to 1.0) */
    velocity: unitValue;
    /** Mode (0-2): Mono, Poly, Gate */
    play: 0 | 1 | 2;
    /** Pan (-1.0 to 1.0, default 0.0) */
    panning: bipolar;
}

/**
 * Rimshots, claves and woodblocks from short ringing tones, a click and drive
 */
interface OpenDrumRim extends Instrument {
    /** Always "OpenDrumRim" */
    readonly key: "OpenDrumRim";
    /** Tune in Hz (100 to 4000) */
    tune: float;
    /** Ratio (1 to 5) */
    ratio: float;
    /** Balance (0.0 to 1.0) */
    balance: unitValue;
    /** High level (0.0 to 1.0) */
    high: unitValue;
    /** High ratio (1 to 12) */
    highRatio: float;
    /** Ring in seconds (0.005 to 1) */
    ring: float;
    /** High ring in seconds (0.005 to 1) */
    ringHigh: float;
    /** Decay in seconds (0.002 to 0.5) */
    decay: float;
    /** Punch (-1.0 to 1.0) */
    punch: bipolar;
    /** Drive in dB (0 to 36) */
    drive: float;
    /** Hard (0.0 to 1.0) */
    hard: unitValue;
    /** Click (0.0 to 1.0) */
    click: unitValue;
    /** Swell (0 to 8) */
    swell: float;
    /** Cut in Hz (20 to 4000) */
    cut: float;
    /** Restart (0-1): Off, On */
    restart: 0 | 1;
    /** Volume in dB (-36 to 6) */
    volume: float;
    /** Velocity (0.0 to 1.0) */
    velocity: unitValue;
    /** Mode (0-2): Mono, Poly, Gate */
    play: 0 | 1 | 2;
    /** Pan (-1.0 to 1.0, default 0.0) */
    panning: bipolar;
}

/**
 * Maracas, shakers and cabasas from filtered noise that swells in and fades
 */
interface OpenDrumShaker extends Instrument {
    /** Always "OpenDrumShaker" */
    readonly key: "OpenDrumShaker";
    /** Color in Hz (200 to 16000) */
    color: float;
    /** Attack in seconds (0 to 0.2) */
    attack: float;
    /** Decay in seconds (0.002 to 2) */
    decay: float;
    /** Curve (-1.0 to 1.0) */
    curve: bipolar;
    /** Volume in dB (-36 to 6) */
    volume: float;
    /** Velocity (0.0 to 1.0) */
    velocity: unitValue;
    /** Mode (0-2): Mono, Poly, Gate */
    play: 0 | 1 | 2;
    /** Pan (-1.0 to 1.0, default 0.0) */
    panning: bipolar;
}

/**
 * A synthesized snare drum, two tuned bodies and a band of noise for the wires
 */
interface OpenDrumSnare extends Instrument {
    /** Always "OpenDrumSnare" */
    readonly key: "OpenDrumSnare";
    /** Tune in Hz (80 to 600) */
    tune: float;
    /** Ratio (1 to 3) */
    ratio: float;
    /** Balance (0.0 to 1.0) */
    balance: unitValue;
    /** Pitch in semitones (0 to 24) */
    pitch: float;
    /** Sweep in seconds (0.001 to 0.1) */
    sweep: float;
    /** Decay in seconds (0.02 to 2) */
    decay: float;
    /** Punch (-1.0 to 1.0) */
    punch: bipolar;
    /** Shape (0.0 to 1.0) */
    shape: unitValue;
    /** Level in dB (-48 to -3) */
    level: float;
    /** Noise decay in seconds (0.02 to 2) */
    wireDecay: float;
    /** Width (0.0 to 1.0) */
    width: unitValue;
    /** Curve (-1.0 to 1.0) */
    curve: bipolar;
    /** Click (0.0 to 1.0) */
    click: unitValue;
    /** Tone in Hz (200 to 16000) */
    tone: float;
    /** Skin (0.0 to 1.0) */
    skin: unitValue;
    /** Drive in dB (0 to 36) */
    drive: float;
    /** Volume in dB (-36 to 6) */
    volume: float;
    /** Velocity (0.0 to 1.0) */
    velocity: unitValue;
    /** Mode (0-2): Mono, Poly, Gate */
    play: 0 | 1 | 2;
    /** Pan (-1.0 to 1.0, default 0.0) */
    panning: bipolar;
}

/**
 * Synthesized toms, congas and bongos: a tuned body with layers above and below and a band of noise
 */
interface OpenDrumTom extends Instrument {
    /** Always "OpenDrumTom" */
    readonly key: "OpenDrumTom";
    /** Tune in Hz (40 to 800) */
    tune: float;
    /** Pitch in semitones (0 to 24) */
    pitch: float;
    /** Sweep in seconds (0.001 to 0.2) */
    sweep: float;
    /** Drift in semitones (0 to 12) */
    drift: float;
    /** Decay in seconds (0.02 to 3) */
    decay: float;
    /** Punch (-1.0 to 1.0) */
    punch: bipolar;
    /** Shape (0.0 to 1.0) */
    shape: unitValue;
    /** Sub (0.0 to 1.0) */
    sub: unitValue;
    /** Ratio (0.5 to 1) */
    ratio: float;
    /** Top (0.0 to 1.0) */
    top: unitValue;
    /** Length in seconds (0.02 to 1) */
    length: float;
    /** Drive in dB (0 to 36) */
    drive: float;
    /** Noise level in dB (-48 to 0) */
    noise: float;
    /** Noise decay in seconds (0.02 to 3) */
    noiseDecay: float;
    /** Color (0.0 to 1.0) */
    color: unitValue;
    /** Air (0.0 to 1.0) */
    air: unitValue;
    /** Volume in dB (-36 to 6) */
    volume: float;
    /** Velocity (0.0 to 1.0) */
    velocity: unitValue;
    /** Mode (0-2): Mono, Poly, Gate */
    play: 0 | 1 | 2;
    /** Pan (-1.0 to 1.0, default 0.0) */
    panning: bipolar;
}

/**
 * Shifts the pitch of incoming notes
 */
interface PitchEffect extends MIDIEffect {
    /** Always "Pitch" */
    readonly key: "Pitch";
    /** Semitone shift (-36 to 36, default 0) */
    semiTones: int;
    /** Cent shift (-50 to 50, default 0) */
    cents: float;
    /** Octave shift (-7 to 7, default 0) */
    octaves: int;
}

/**
 * High/low-pass band of the Revamp equalizer
 */
interface RevampPass {
    /** Enable the band */
    enabled: boolean;
    /** Frequency in Hz (20 to 20000) */
    frequency: float;
    /** Filter order (0 to 3 = 6, 12, 18, 24 dB/oct) */
    order: 0 | 1 | 2 | 3;
    /** Resonance (0.01 to 10) */
    q: float;
}

/**
 * Shelf band of the Revamp equalizer
 */
interface RevampShelf {
    /** Enable the band */
    enabled: boolean;
    /** Frequency in Hz (20 to 20000) */
    frequency: float;
    /** Gain in dB (-24 to 24) */
    gain: float;
}

/**
 * Bell band of the Revamp equalizer
 */
interface RevampBell {
    /** Enable the band */
    enabled: boolean;
    /** Frequency in Hz (20 to 20000) */
    frequency: float;
    /** Gain in dB (-24 to 24) */
    gain: float;
    /** Resonance (0.01 to 10) */
    q: float;
}

/**
 * Graphical equalizer with seven bands
 */
interface RevampEffect extends AudioEffect {
    /** Always "Revamp" */
    readonly key: "Revamp";
    /** High-pass band */
    readonly highPass: RevampPass;
    /** Low shelf band */
    readonly lowShelf: RevampShelf;
    /** Low bell band */
    readonly lowBell: RevampBell;
    /** Mid bell band */
    readonly midBell: RevampBell;
    /** High bell band */
    readonly highBell: RevampBell;
    /** High shelf band */
    readonly highShelf: RevampShelf;
    /** Low-pass band */
    readonly lowPass: RevampPass;
}

/**
 * Simulates space and depth with reflections
 */
interface ReverbEffect extends AudioEffect {
    /** Always "Reverb" */
    readonly key: "Reverb";
    /** Decay (0.0 to 1.0, default 0.5) */
    decay: unitValue;
    /** Pre-delay in seconds (0.001 to 0.5, default 0.001) */
    preDelay: float;
    /** Damping (0.0 to 1.0, default 0.5) */
    damp: unitValue;
    /** Filter (-1.0 = lowpass, 0.0 = off, 1.0 = highpass, default 0.0) */
    filter: bipolar;
    /** Wet level in dB (default -3) */
    wet: float;
    /** Dry level in dB (default 0) */
    dry: float;
}

/**
 * Sampler envelope (delay, attack, hold, decay, sustain, release)
 */
interface SamplerEnvelope {
    /** Delay in seconds (0 to 5, default 0) */
    delay: float;
    /** Attack in seconds (0.001 to 8, default 0.001) */
    attack: float;
    /** Hold in seconds (0 to 5, default 0) */
    hold: float;
    /** Decay in seconds (0.001 to 8, default 0.5) */
    decay: float;
    /** Sustain level (0.0 to 1.0, default 1.0 for the amp envelope, 0.0 for the mod envelope) */
    sustain: unitValue;
    /** Release in seconds (0.001 to 8, default 0.25) */
    release: float;
}

/**
 * Sampler LFO
 */
interface SamplerLFO {
    /** Shape: 0 = sine, 1 = triangle, 2 = saw, 3 = square (default 0) */
    shape: 0 | 1 | 2 | 3;
    /** Rate in Hz (0.01 to 30, default 5 for the first, 0.5 for the second). With sync on it snaps to the nearest note length */
    rate: float;
    /** Delay in seconds (0 to 5, default 0) */
    delay: float;
    /** Fade in seconds (0 to 5, default 0) */
    fade: float;
    /** Follow the project tempo (default false) */
    sync: boolean;
    /** Restart with every note (default true) */
    restart: boolean;
}

/**
 * Sampler filter
 */
interface SamplerFilter {
    /** Type: 0 = off, 1 = low-pass 12 dB, 2 = low-pass 24 dB, 3 = high-pass 12 dB (default 0) */
    type: 0 | 1 | 2 | 3;
    /** Cutoff in Hz (20 to 20000, default 20000) */
    cutoff: float;
    /** Resonance (0.0 to 1.0, default 0.0) */
    resonance: unitValue;
}

/**
 * A group of Sampler zones. Zones of one group share round robin, choke and trigger
 */
interface SamplerGroup {
    /** Unique id */
    readonly uuid: string;
    /** Custom label */
    label: string;
    /** Round robin: 0 = off, 1 = cycle, 2 = random (default 0) */
    roundRobin: 0 | 1 | 2;
    /** Choke group (1 to 127), 0 is off (default 0). A note silences the other groups with the same number */
    choke: int;
    /** Trigger: 0 = note on, 1 = note release (default 0) */
    trigger: 0 | 1;
    /** The zones of this group */
    readonly zones: ReadonlyArray<SamplerZone>;
    /** Remove the group with its zones. Throws for the last group of a Sampler */
    remove(): void;
}

/**
 * One sample of a Sampler with the keys and velocities it plays on. Positions are sample frames
 */
interface SamplerZone {
    /** Unique id */
    readonly uuid: string;
    /** The sample */
    sample: Sample;
    /** The group the zone belongs to */
    group: SamplerGroup;
    /** Off keeps the sample but takes the zone off the map (default true) */
    enabled: boolean;
    /** Lowest key (0 to 127, default 0) */
    keyLow: int;
    /** Highest key (0 to 127, default 127) */
    keyHigh: int;
    /** Crossfade into neighbouring zones in semitones (0 to 127, default 0) */
    keyFade: int;
    /** The key that plays the sample at its native rate (0 to 127, default 60) */
    rootKey: int;
    /** Lowest velocity (1 to 127, default 1) */
    velocityLow: int;
    /** Highest velocity (1 to 127, default 127) */
    velocityHigh: int;
    /** Velocity crossfade (0 to 127, default 0) */
    velocityFade: int;
    /** Transpose in semitones (-24 to 24, default 0) */
    transpose: int;
    /** Fine tune in cents (-100 to 100, default 0) */
    tune: float;
    /** How far the pitch follows the key (0.0 to 1.0, default 1.0) */
    keyTrack: unitValue;
    /** Gain in dB (default 0) */
    gain: float;
    /** Pan (-1.0 to 1.0, default 0.0) */
    panning: bipolar;
    /** Turn in the round robin of its group (1 to 128, default 1) */
    sequence: int;
    /** Play backwards (default false) */
    reverse: boolean;
    /** Ignore the note-off and play to the end (default false) */
    oneShot: boolean;
    /** First frame (default 0) */
    sampleStart: int;
    /** Frame the sample ends at (default 2147483647, the end of the sample) */
    sampleEnd: int;
    /** Loop: 0 = off, 1 = while the note is held, 2 = always, also through the release (default 0) */
    loopMode: 0 | 1 | 2;
    /** First frame of the loop (default 0) */
    loopStart: int;
    /** Frame the loop ends at (default 2147483647, the end of the sample) */
    loopEnd: int;
    /** Loop crossfade in seconds (0 to 1, default 0) */
    loopFade: float;
    /** Play the loop forwards and backwards in turns (default false) */
    loopAlternate: boolean;
    /** Remove the zone */
    remove(): void;
}

/**
 * One modulation of a Sampler: a source, a target and how far it reaches
 */
interface SamplerModulation {
    /** Unique id */
    readonly uuid: string;
    /** Source: 0 = amp envelope, 1 = mod envelope, 2 = LFO 1, 3 = LFO 2, 4 = velocity, 5 = key, 6 = random */
    source: 0 | 1 | 2 | 3 | 4 | 5 | 6;
    /** Target: 0 = pitch, 1 = cutoff, 2 = resonance, 3 = gain, 4 = pan, 5 = sample start, 6 = loop start, 7 = LFO 1 rate, 8 = LFO 2 rate, 9 = envelope depth */
    target: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
    /** Amount (-1.0 to 1.0, default 0.0). A full amount is 48 semitones for pitch, 4 octaves for the LFO rates, the full range otherwise */
    amount: bipolar;
    /** Remove the modulation */
    remove(): void;
}

/**
 * Multi-sample instrument: many samples mapped by key and velocity
 */
interface Sampler extends Instrument {
    /** Always "Sampler" */
    readonly key: "Sampler";
    /** Notes that sound at once (1 to 64, default 16) */
    voices: int;
    /** Glide in seconds (0 to 5, default 0) */
    glide: float;
    /** One voice that keeps its envelopes over tied notes (default false) */
    legato: boolean;
    /** Octave shift (-3 to 3, default 0) */
    octave: int;
    /** Transpose in semitones (-12 to 12, default 0) */
    transpose: int;
    /** Fine tune in cents (-100 to 100, default 0) */
    tune: float;
    /** Volume in dB (default -3) */
    volume: float;
    /** Pan (-1.0 to 1.0, default 0.0) */
    panning: bipolar;
    /** Mono amount (0.0 to 1.0, default 0.0) */
    mono: unitValue;
    /** The filter */
    readonly filter: SamplerFilter;
    /** The amp envelope */
    readonly ampEnvelope: SamplerEnvelope;
    /** The mod envelope, a modulation source */
    readonly modEnvelope: SamplerEnvelope;
    /** The two LFOs, modulation sources */
    readonly lfos: ReadonlyArray<SamplerLFO>;
    /** All groups in order. A new Sampler has one */
    readonly groups: ReadonlyArray<SamplerGroup>;
    /** All zones */
    readonly zones: ReadonlyArray<SamplerZone>;
    /** All modulations in order. A new Sampler has velocity to gain at full amount */
    readonly modulations: ReadonlyArray<SamplerModulation>;
    /** Add a group */
    addGroup(props?: Partial<Pick<SamplerGroup, "label" | "roundRobin" | "choke" | "trigger">>): SamplerGroup;
    /**
     * Add a zone playing the sample. Without a group it joins the first one
     * @example
     * \`\`\`ts
     * const sampler = project.addInstrumentUnit("Sampler").instrument
     * sampler.addZone(low, {keyLow: 0, keyHigh: 59, rootKey: 48})
     * sampler.addZone(high, {keyLow: 60, keyHigh: 127, rootKey: 72, loopMode: 1})
     * \`\`\`
     */
    addZone(sample: Sample, props?: Partial<Omit<SamplerZone, "uuid" | "sample" | "remove">>): SamplerZone;
    /**
     * Add a modulation
     * @example
     * \`\`\`ts
     * sampler.addModulation(2, 0, 0.01) // LFO 1 to pitch
     * \`\`\`
     */
    addModulation(source: SamplerModulation["source"], target: SamplerModulation["target"], amount: bipolar): SamplerModulation;
}

/**
 * Moves every note onto the nearest key of a scale (ties go down), or through a custom grid
 */
interface ScaleMatrixEffect extends MIDIEffect {
    /** Always "ScaleMatrix" */
    readonly key: "ScaleMatrix";
    /** Root pitch class (0 to 11, 0 = C, default 0) */
    root: int;
    /**
     * Scale (0 to 15, default 0): Major, Natural Minor, Harmonic Minor, Melodic Minor, Dorian, Phrygian, Lydian,
     * Mixolydian, Locrian, Pentatonic Major, Pentatonic Minor, Blues, Whole Tone, Diminished, Augmented, 15 Custom
     */
    scale: int;
    /** Uses the key of the project's key track at the note's position instead of root and scale (default false) */
    follow: boolean;
    /** The custom grid, used when scale is 15: per note above the root its offset in semitones (-6 to 11), 12 mutes it */
    readonly custom: ReadonlyArray<int>;
    /** Replace the custom grid, up to 12 offsets starting at the root */
    setCustom(offsets: ReadonlyArray<int>): void;
}

/**
 * A sample machine with ten parts, own samples, step and motion sequences, chains and a reverb
 */
interface Schnipsel extends Instrument {
    /** Always "Schnipsel" */
    readonly key: "Schnipsel";
    /** Volume in dB (-36 to 6) */
    volume: float;
    /** Active sequence (0 to 15) */
    patternIndex: int;
    /** How far every second step moves, in steps (-0.75 to 0.75) */
    swing: float;
    /** How many sequences play one after the other (1 to 16) */
    chain: int;
    /** Level of the low range in dB, -36 is off */
    bass: float;
    /** Level of the high range in dB, -36 is off */
    treble: float;
    /** From dry to only the reverb, for the parts with reverb (0.0 to 1.0) */
    reverbMix: unitValue;
    /** Plays the recorded knob movements */
    motion: boolean;
    /** part */
    part: int;
    /** The own sample of part 1 (null = none) */
    part1OwnSample: Nullable<Sample>;
    /** The own sample (0) or one of the built in sounds (1 to 150), ten of a kind */
    part1Sample: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 32 | 33 | 34 | 35 | 36 | 37 | 38 | 39 | 40 | 41 | 42 | 43 | 44 | 45 | 46 | 47 | 48 | 49 | 50 | 51 | 52 | 53 | 54 | 55 | 56 | 57 | 58 | 59 | 60 | 61 | 62 | 63 | 64 | 65 | 66 | 67 | 68 | 69 | 70 | 71 | 72 | 73 | 74 | 75 | 76 | 77 | 78 | 79 | 80 | 81 | 82 | 83 | 84 | 85 | 86 | 87 | 88 | 89 | 90 | 91 | 92 | 93 | 94 | 95 | 96 | 97 | 98 | 99 | 100 | 101 | 102 | 103 | 104 | 105 | 106 | 107 | 108 | 109 | 110 | 111 | 112 | 113 | 114 | 115 | 116 | 117 | 118 | 119 | 120 | 121 | 122 | 123 | 124 | 125 | 126 | 127 | 128 | 129 | 130 | 131 | 132 | 133 | 134 | 135 | 136 | 137 | 138 | 139 | 140 | 141 | 142 | 143 | 144 | 145 | 146 | 147 | 148 | 149 | 150;
    /** Where the sample starts (0.0 to 0.9) */
    part1Start: float;
    /** How much of the sample plays (0.01 to 1.0) */
    part1Length: float;
    /** Darker to the left, open at 1.0 */
    part1HiCut: unitValue;
    /** Playback speed in semitones (-24 to 24) */
    part1Speed: float;
    /** How far the pitch envelope bends (-1.0 to 1.0) */
    part1PitchInt: bipolar;
    /** Attack of the pitch envelope */
    part1PitchAttack: unitValue;
    /** Decay of the pitch envelope, 1.0 is off */
    part1PitchDecay: unitValue;
    /** Volume of the part */
    part1Level: unitValue;
    /** Position between left and right (-1.0 to 1.0) */
    part1Pan: bipolar;
    /** Attack of the volume */
    part1Attack: unitValue;
    /** Decay of the volume, 1.0 is off */
    part1Decay: unitValue;
    /** How late the sample starts, up to half a second */
    part1Delay: unitValue;
    /** Plays the sample backwards */
    part1Reverse: boolean;
    /** Repeats the sample */
    part1Loop: boolean;
    /** Sends the part through the reverb */
    part1Reverb: boolean;
    /** Mutes the part */
    part1Mute: boolean;
    /** The own sample of part 2 (null = none) */
    part2OwnSample: Nullable<Sample>;
    /** The own sample (0) or one of the built in sounds (1 to 150), ten of a kind */
    part2Sample: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 32 | 33 | 34 | 35 | 36 | 37 | 38 | 39 | 40 | 41 | 42 | 43 | 44 | 45 | 46 | 47 | 48 | 49 | 50 | 51 | 52 | 53 | 54 | 55 | 56 | 57 | 58 | 59 | 60 | 61 | 62 | 63 | 64 | 65 | 66 | 67 | 68 | 69 | 70 | 71 | 72 | 73 | 74 | 75 | 76 | 77 | 78 | 79 | 80 | 81 | 82 | 83 | 84 | 85 | 86 | 87 | 88 | 89 | 90 | 91 | 92 | 93 | 94 | 95 | 96 | 97 | 98 | 99 | 100 | 101 | 102 | 103 | 104 | 105 | 106 | 107 | 108 | 109 | 110 | 111 | 112 | 113 | 114 | 115 | 116 | 117 | 118 | 119 | 120 | 121 | 122 | 123 | 124 | 125 | 126 | 127 | 128 | 129 | 130 | 131 | 132 | 133 | 134 | 135 | 136 | 137 | 138 | 139 | 140 | 141 | 142 | 143 | 144 | 145 | 146 | 147 | 148 | 149 | 150;
    /** Where the sample starts (0.0 to 0.9) */
    part2Start: float;
    /** How much of the sample plays (0.01 to 1.0) */
    part2Length: float;
    /** Darker to the left, open at 1.0 */
    part2HiCut: unitValue;
    /** Playback speed in semitones (-24 to 24) */
    part2Speed: float;
    /** How far the pitch envelope bends (-1.0 to 1.0) */
    part2PitchInt: bipolar;
    /** Attack of the pitch envelope */
    part2PitchAttack: unitValue;
    /** Decay of the pitch envelope, 1.0 is off */
    part2PitchDecay: unitValue;
    /** Volume of the part */
    part2Level: unitValue;
    /** Position between left and right (-1.0 to 1.0) */
    part2Pan: bipolar;
    /** Attack of the volume */
    part2Attack: unitValue;
    /** Decay of the volume, 1.0 is off */
    part2Decay: unitValue;
    /** How late the sample starts, up to half a second */
    part2Delay: unitValue;
    /** Plays the sample backwards */
    part2Reverse: boolean;
    /** Repeats the sample */
    part2Loop: boolean;
    /** Sends the part through the reverb */
    part2Reverb: boolean;
    /** Mutes the part */
    part2Mute: boolean;
    /** The own sample of part 3 (null = none) */
    part3OwnSample: Nullable<Sample>;
    /** The own sample (0) or one of the built in sounds (1 to 150), ten of a kind */
    part3Sample: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 32 | 33 | 34 | 35 | 36 | 37 | 38 | 39 | 40 | 41 | 42 | 43 | 44 | 45 | 46 | 47 | 48 | 49 | 50 | 51 | 52 | 53 | 54 | 55 | 56 | 57 | 58 | 59 | 60 | 61 | 62 | 63 | 64 | 65 | 66 | 67 | 68 | 69 | 70 | 71 | 72 | 73 | 74 | 75 | 76 | 77 | 78 | 79 | 80 | 81 | 82 | 83 | 84 | 85 | 86 | 87 | 88 | 89 | 90 | 91 | 92 | 93 | 94 | 95 | 96 | 97 | 98 | 99 | 100 | 101 | 102 | 103 | 104 | 105 | 106 | 107 | 108 | 109 | 110 | 111 | 112 | 113 | 114 | 115 | 116 | 117 | 118 | 119 | 120 | 121 | 122 | 123 | 124 | 125 | 126 | 127 | 128 | 129 | 130 | 131 | 132 | 133 | 134 | 135 | 136 | 137 | 138 | 139 | 140 | 141 | 142 | 143 | 144 | 145 | 146 | 147 | 148 | 149 | 150;
    /** Where the sample starts (0.0 to 0.9) */
    part3Start: float;
    /** How much of the sample plays (0.01 to 1.0) */
    part3Length: float;
    /** Darker to the left, open at 1.0 */
    part3HiCut: unitValue;
    /** Playback speed in semitones (-24 to 24) */
    part3Speed: float;
    /** How far the pitch envelope bends (-1.0 to 1.0) */
    part3PitchInt: bipolar;
    /** Attack of the pitch envelope */
    part3PitchAttack: unitValue;
    /** Decay of the pitch envelope, 1.0 is off */
    part3PitchDecay: unitValue;
    /** Volume of the part */
    part3Level: unitValue;
    /** Position between left and right (-1.0 to 1.0) */
    part3Pan: bipolar;
    /** Attack of the volume */
    part3Attack: unitValue;
    /** Decay of the volume, 1.0 is off */
    part3Decay: unitValue;
    /** How late the sample starts, up to half a second */
    part3Delay: unitValue;
    /** Plays the sample backwards */
    part3Reverse: boolean;
    /** Repeats the sample */
    part3Loop: boolean;
    /** Sends the part through the reverb */
    part3Reverb: boolean;
    /** Mutes the part */
    part3Mute: boolean;
    /** The own sample of part 4 (null = none) */
    part4OwnSample: Nullable<Sample>;
    /** The own sample (0) or one of the built in sounds (1 to 150), ten of a kind */
    part4Sample: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 32 | 33 | 34 | 35 | 36 | 37 | 38 | 39 | 40 | 41 | 42 | 43 | 44 | 45 | 46 | 47 | 48 | 49 | 50 | 51 | 52 | 53 | 54 | 55 | 56 | 57 | 58 | 59 | 60 | 61 | 62 | 63 | 64 | 65 | 66 | 67 | 68 | 69 | 70 | 71 | 72 | 73 | 74 | 75 | 76 | 77 | 78 | 79 | 80 | 81 | 82 | 83 | 84 | 85 | 86 | 87 | 88 | 89 | 90 | 91 | 92 | 93 | 94 | 95 | 96 | 97 | 98 | 99 | 100 | 101 | 102 | 103 | 104 | 105 | 106 | 107 | 108 | 109 | 110 | 111 | 112 | 113 | 114 | 115 | 116 | 117 | 118 | 119 | 120 | 121 | 122 | 123 | 124 | 125 | 126 | 127 | 128 | 129 | 130 | 131 | 132 | 133 | 134 | 135 | 136 | 137 | 138 | 139 | 140 | 141 | 142 | 143 | 144 | 145 | 146 | 147 | 148 | 149 | 150;
    /** Where the sample starts (0.0 to 0.9) */
    part4Start: float;
    /** How much of the sample plays (0.01 to 1.0) */
    part4Length: float;
    /** Darker to the left, open at 1.0 */
    part4HiCut: unitValue;
    /** Playback speed in semitones (-24 to 24) */
    part4Speed: float;
    /** How far the pitch envelope bends (-1.0 to 1.0) */
    part4PitchInt: bipolar;
    /** Attack of the pitch envelope */
    part4PitchAttack: unitValue;
    /** Decay of the pitch envelope, 1.0 is off */
    part4PitchDecay: unitValue;
    /** Volume of the part */
    part4Level: unitValue;
    /** Position between left and right (-1.0 to 1.0) */
    part4Pan: bipolar;
    /** Attack of the volume */
    part4Attack: unitValue;
    /** Decay of the volume, 1.0 is off */
    part4Decay: unitValue;
    /** How late the sample starts, up to half a second */
    part4Delay: unitValue;
    /** Plays the sample backwards */
    part4Reverse: boolean;
    /** Repeats the sample */
    part4Loop: boolean;
    /** Sends the part through the reverb */
    part4Reverb: boolean;
    /** Mutes the part */
    part4Mute: boolean;
    /** The own sample of part 5 (null = none) */
    part5OwnSample: Nullable<Sample>;
    /** The own sample (0) or one of the built in sounds (1 to 150), ten of a kind */
    part5Sample: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 32 | 33 | 34 | 35 | 36 | 37 | 38 | 39 | 40 | 41 | 42 | 43 | 44 | 45 | 46 | 47 | 48 | 49 | 50 | 51 | 52 | 53 | 54 | 55 | 56 | 57 | 58 | 59 | 60 | 61 | 62 | 63 | 64 | 65 | 66 | 67 | 68 | 69 | 70 | 71 | 72 | 73 | 74 | 75 | 76 | 77 | 78 | 79 | 80 | 81 | 82 | 83 | 84 | 85 | 86 | 87 | 88 | 89 | 90 | 91 | 92 | 93 | 94 | 95 | 96 | 97 | 98 | 99 | 100 | 101 | 102 | 103 | 104 | 105 | 106 | 107 | 108 | 109 | 110 | 111 | 112 | 113 | 114 | 115 | 116 | 117 | 118 | 119 | 120 | 121 | 122 | 123 | 124 | 125 | 126 | 127 | 128 | 129 | 130 | 131 | 132 | 133 | 134 | 135 | 136 | 137 | 138 | 139 | 140 | 141 | 142 | 143 | 144 | 145 | 146 | 147 | 148 | 149 | 150;
    /** Where the sample starts (0.0 to 0.9) */
    part5Start: float;
    /** How much of the sample plays (0.01 to 1.0) */
    part5Length: float;
    /** Darker to the left, open at 1.0 */
    part5HiCut: unitValue;
    /** Playback speed in semitones (-24 to 24) */
    part5Speed: float;
    /** How far the pitch envelope bends (-1.0 to 1.0) */
    part5PitchInt: bipolar;
    /** Attack of the pitch envelope */
    part5PitchAttack: unitValue;
    /** Decay of the pitch envelope, 1.0 is off */
    part5PitchDecay: unitValue;
    /** Volume of the part */
    part5Level: unitValue;
    /** Position between left and right (-1.0 to 1.0) */
    part5Pan: bipolar;
    /** Attack of the volume */
    part5Attack: unitValue;
    /** Decay of the volume, 1.0 is off */
    part5Decay: unitValue;
    /** How late the sample starts, up to half a second */
    part5Delay: unitValue;
    /** Plays the sample backwards */
    part5Reverse: boolean;
    /** Repeats the sample */
    part5Loop: boolean;
    /** Sends the part through the reverb */
    part5Reverb: boolean;
    /** Mutes the part */
    part5Mute: boolean;
    /** The own sample of part 6 (null = none) */
    part6OwnSample: Nullable<Sample>;
    /** The own sample (0) or one of the built in sounds (1 to 150), ten of a kind */
    part6Sample: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 32 | 33 | 34 | 35 | 36 | 37 | 38 | 39 | 40 | 41 | 42 | 43 | 44 | 45 | 46 | 47 | 48 | 49 | 50 | 51 | 52 | 53 | 54 | 55 | 56 | 57 | 58 | 59 | 60 | 61 | 62 | 63 | 64 | 65 | 66 | 67 | 68 | 69 | 70 | 71 | 72 | 73 | 74 | 75 | 76 | 77 | 78 | 79 | 80 | 81 | 82 | 83 | 84 | 85 | 86 | 87 | 88 | 89 | 90 | 91 | 92 | 93 | 94 | 95 | 96 | 97 | 98 | 99 | 100 | 101 | 102 | 103 | 104 | 105 | 106 | 107 | 108 | 109 | 110 | 111 | 112 | 113 | 114 | 115 | 116 | 117 | 118 | 119 | 120 | 121 | 122 | 123 | 124 | 125 | 126 | 127 | 128 | 129 | 130 | 131 | 132 | 133 | 134 | 135 | 136 | 137 | 138 | 139 | 140 | 141 | 142 | 143 | 144 | 145 | 146 | 147 | 148 | 149 | 150;
    /** Where the sample starts (0.0 to 0.9) */
    part6Start: float;
    /** How much of the sample plays (0.01 to 1.0) */
    part6Length: float;
    /** Darker to the left, open at 1.0 */
    part6HiCut: unitValue;
    /** Playback speed in semitones (-24 to 24) */
    part6Speed: float;
    /** How far the pitch envelope bends (-1.0 to 1.0) */
    part6PitchInt: bipolar;
    /** Attack of the pitch envelope */
    part6PitchAttack: unitValue;
    /** Decay of the pitch envelope, 1.0 is off */
    part6PitchDecay: unitValue;
    /** Volume of the part */
    part6Level: unitValue;
    /** Position between left and right (-1.0 to 1.0) */
    part6Pan: bipolar;
    /** Attack of the volume */
    part6Attack: unitValue;
    /** Decay of the volume, 1.0 is off */
    part6Decay: unitValue;
    /** How late the sample starts, up to half a second */
    part6Delay: unitValue;
    /** Plays the sample backwards */
    part6Reverse: boolean;
    /** Repeats the sample */
    part6Loop: boolean;
    /** Sends the part through the reverb */
    part6Reverb: boolean;
    /** Mutes the part */
    part6Mute: boolean;
    /** The own sample of part 7 (null = none) */
    part7OwnSample: Nullable<Sample>;
    /** The own sample (0) or one of the built in sounds (1 to 150), ten of a kind */
    part7Sample: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 32 | 33 | 34 | 35 | 36 | 37 | 38 | 39 | 40 | 41 | 42 | 43 | 44 | 45 | 46 | 47 | 48 | 49 | 50 | 51 | 52 | 53 | 54 | 55 | 56 | 57 | 58 | 59 | 60 | 61 | 62 | 63 | 64 | 65 | 66 | 67 | 68 | 69 | 70 | 71 | 72 | 73 | 74 | 75 | 76 | 77 | 78 | 79 | 80 | 81 | 82 | 83 | 84 | 85 | 86 | 87 | 88 | 89 | 90 | 91 | 92 | 93 | 94 | 95 | 96 | 97 | 98 | 99 | 100 | 101 | 102 | 103 | 104 | 105 | 106 | 107 | 108 | 109 | 110 | 111 | 112 | 113 | 114 | 115 | 116 | 117 | 118 | 119 | 120 | 121 | 122 | 123 | 124 | 125 | 126 | 127 | 128 | 129 | 130 | 131 | 132 | 133 | 134 | 135 | 136 | 137 | 138 | 139 | 140 | 141 | 142 | 143 | 144 | 145 | 146 | 147 | 148 | 149 | 150;
    /** Where the sample starts (0.0 to 0.9) */
    part7Start: float;
    /** How much of the sample plays (0.01 to 1.0) */
    part7Length: float;
    /** Darker to the left, open at 1.0 */
    part7HiCut: unitValue;
    /** Playback speed in semitones (-24 to 24) */
    part7Speed: float;
    /** How far the pitch envelope bends (-1.0 to 1.0) */
    part7PitchInt: bipolar;
    /** Attack of the pitch envelope */
    part7PitchAttack: unitValue;
    /** Decay of the pitch envelope, 1.0 is off */
    part7PitchDecay: unitValue;
    /** Volume of the part */
    part7Level: unitValue;
    /** Position between left and right (-1.0 to 1.0) */
    part7Pan: bipolar;
    /** Attack of the volume */
    part7Attack: unitValue;
    /** Decay of the volume, 1.0 is off */
    part7Decay: unitValue;
    /** How late the sample starts, up to half a second */
    part7Delay: unitValue;
    /** Plays the sample backwards */
    part7Reverse: boolean;
    /** Repeats the sample */
    part7Loop: boolean;
    /** Sends the part through the reverb */
    part7Reverb: boolean;
    /** Mutes the part */
    part7Mute: boolean;
    /** The own sample of part 8 (null = none) */
    part8OwnSample: Nullable<Sample>;
    /** The own sample (0) or one of the built in sounds (1 to 150), ten of a kind */
    part8Sample: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 32 | 33 | 34 | 35 | 36 | 37 | 38 | 39 | 40 | 41 | 42 | 43 | 44 | 45 | 46 | 47 | 48 | 49 | 50 | 51 | 52 | 53 | 54 | 55 | 56 | 57 | 58 | 59 | 60 | 61 | 62 | 63 | 64 | 65 | 66 | 67 | 68 | 69 | 70 | 71 | 72 | 73 | 74 | 75 | 76 | 77 | 78 | 79 | 80 | 81 | 82 | 83 | 84 | 85 | 86 | 87 | 88 | 89 | 90 | 91 | 92 | 93 | 94 | 95 | 96 | 97 | 98 | 99 | 100 | 101 | 102 | 103 | 104 | 105 | 106 | 107 | 108 | 109 | 110 | 111 | 112 | 113 | 114 | 115 | 116 | 117 | 118 | 119 | 120 | 121 | 122 | 123 | 124 | 125 | 126 | 127 | 128 | 129 | 130 | 131 | 132 | 133 | 134 | 135 | 136 | 137 | 138 | 139 | 140 | 141 | 142 | 143 | 144 | 145 | 146 | 147 | 148 | 149 | 150;
    /** Where the sample starts (0.0 to 0.9) */
    part8Start: float;
    /** How much of the sample plays (0.01 to 1.0) */
    part8Length: float;
    /** Darker to the left, open at 1.0 */
    part8HiCut: unitValue;
    /** Playback speed in semitones (-24 to 24) */
    part8Speed: float;
    /** How far the pitch envelope bends (-1.0 to 1.0) */
    part8PitchInt: bipolar;
    /** Attack of the pitch envelope */
    part8PitchAttack: unitValue;
    /** Decay of the pitch envelope, 1.0 is off */
    part8PitchDecay: unitValue;
    /** Volume of the part */
    part8Level: unitValue;
    /** Position between left and right (-1.0 to 1.0) */
    part8Pan: bipolar;
    /** Attack of the volume */
    part8Attack: unitValue;
    /** Decay of the volume, 1.0 is off */
    part8Decay: unitValue;
    /** How late the sample starts, up to half a second */
    part8Delay: unitValue;
    /** Plays the sample backwards */
    part8Reverse: boolean;
    /** Repeats the sample */
    part8Loop: boolean;
    /** Sends the part through the reverb */
    part8Reverb: boolean;
    /** Mutes the part */
    part8Mute: boolean;
    /** The own sample of part 9 (null = none) */
    part9OwnSample: Nullable<Sample>;
    /** The own sample (0) or one of the built in sounds (1 to 150), ten of a kind */
    part9Sample: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 32 | 33 | 34 | 35 | 36 | 37 | 38 | 39 | 40 | 41 | 42 | 43 | 44 | 45 | 46 | 47 | 48 | 49 | 50 | 51 | 52 | 53 | 54 | 55 | 56 | 57 | 58 | 59 | 60 | 61 | 62 | 63 | 64 | 65 | 66 | 67 | 68 | 69 | 70 | 71 | 72 | 73 | 74 | 75 | 76 | 77 | 78 | 79 | 80 | 81 | 82 | 83 | 84 | 85 | 86 | 87 | 88 | 89 | 90 | 91 | 92 | 93 | 94 | 95 | 96 | 97 | 98 | 99 | 100 | 101 | 102 | 103 | 104 | 105 | 106 | 107 | 108 | 109 | 110 | 111 | 112 | 113 | 114 | 115 | 116 | 117 | 118 | 119 | 120 | 121 | 122 | 123 | 124 | 125 | 126 | 127 | 128 | 129 | 130 | 131 | 132 | 133 | 134 | 135 | 136 | 137 | 138 | 139 | 140 | 141 | 142 | 143 | 144 | 145 | 146 | 147 | 148 | 149 | 150;
    /** Where the sample starts (0.0 to 0.9) */
    part9Start: float;
    /** How much of the sample plays (0.01 to 1.0) */
    part9Length: float;
    /** Darker to the left, open at 1.0 */
    part9HiCut: unitValue;
    /** Playback speed in semitones (-24 to 24) */
    part9Speed: float;
    /** How far the pitch envelope bends (-1.0 to 1.0) */
    part9PitchInt: bipolar;
    /** Attack of the pitch envelope */
    part9PitchAttack: unitValue;
    /** Decay of the pitch envelope, 1.0 is off */
    part9PitchDecay: unitValue;
    /** Volume of the part */
    part9Level: unitValue;
    /** Position between left and right (-1.0 to 1.0) */
    part9Pan: bipolar;
    /** Attack of the volume */
    part9Attack: unitValue;
    /** Decay of the volume, 1.0 is off */
    part9Decay: unitValue;
    /** How late the sample starts, up to half a second */
    part9Delay: unitValue;
    /** Plays the sample backwards */
    part9Reverse: boolean;
    /** Repeats the sample */
    part9Loop: boolean;
    /** Sends the part through the reverb */
    part9Reverb: boolean;
    /** Mutes the part */
    part9Mute: boolean;
    /** The own sample of part 10 (null = none) */
    part10OwnSample: Nullable<Sample>;
    /** The own sample (0) or one of the built in sounds (1 to 150), ten of a kind */
    part10Sample: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 32 | 33 | 34 | 35 | 36 | 37 | 38 | 39 | 40 | 41 | 42 | 43 | 44 | 45 | 46 | 47 | 48 | 49 | 50 | 51 | 52 | 53 | 54 | 55 | 56 | 57 | 58 | 59 | 60 | 61 | 62 | 63 | 64 | 65 | 66 | 67 | 68 | 69 | 70 | 71 | 72 | 73 | 74 | 75 | 76 | 77 | 78 | 79 | 80 | 81 | 82 | 83 | 84 | 85 | 86 | 87 | 88 | 89 | 90 | 91 | 92 | 93 | 94 | 95 | 96 | 97 | 98 | 99 | 100 | 101 | 102 | 103 | 104 | 105 | 106 | 107 | 108 | 109 | 110 | 111 | 112 | 113 | 114 | 115 | 116 | 117 | 118 | 119 | 120 | 121 | 122 | 123 | 124 | 125 | 126 | 127 | 128 | 129 | 130 | 131 | 132 | 133 | 134 | 135 | 136 | 137 | 138 | 139 | 140 | 141 | 142 | 143 | 144 | 145 | 146 | 147 | 148 | 149 | 150;
    /** Where the sample starts (0.0 to 0.9) */
    part10Start: float;
    /** How much of the sample plays (0.01 to 1.0) */
    part10Length: float;
    /** Darker to the left, open at 1.0 */
    part10HiCut: unitValue;
    /** Playback speed in semitones (-24 to 24) */
    part10Speed: float;
    /** How far the pitch envelope bends (-1.0 to 1.0) */
    part10PitchInt: bipolar;
    /** Attack of the pitch envelope */
    part10PitchAttack: unitValue;
    /** Decay of the pitch envelope, 1.0 is off */
    part10PitchDecay: unitValue;
    /** Volume of the part */
    part10Level: unitValue;
    /** Position between left and right (-1.0 to 1.0) */
    part10Pan: bipolar;
    /** Attack of the volume */
    part10Attack: unitValue;
    /** Decay of the volume, 1.0 is off */
    part10Decay: unitValue;
    /** How late the sample starts, up to half a second */
    part10Delay: unitValue;
    /** Plays the sample backwards */
    part10Reverse: boolean;
    /** Repeats the sample */
    part10Loop: boolean;
    /** Sends the part through the reverb */
    part10Reverb: boolean;
    /** Mutes the part */
    part10Mute: boolean;
}

/**
 * Plays the instruments of a SoundFont file, General MIDI sets included
 */
interface Soundfont extends Instrument {
    /** Always "Soundfont" */
    readonly key: "Soundfont";
    /** The soundfont file (null = none) */
    file: Nullable<SoundfontFile>;
    /** Preset index within the soundfont (0 to 65535) */
    presetIndex: int;
}

/**
 * Computes a stereo transformation matrix with volume, panning, phase inversion and stereo width
 */
interface StereoToolEffect extends AudioEffect {
    /** Always "StereoTool" */
    readonly key: "StereoTool";
    /** Volume in dB (-72 to 12, default 0) */
    volume: float;
    /** Pan (-1.0 to 1.0, default 0.0) */
    panning: bipolar;
    /** Stereo width (-1.0 = mono, 0.0 = unchanged, 1.0 = wide, default 0.0) */
    stereo: bipolar;
    /** Invert left channel phase (default false) */
    invertL: boolean;
    /** Invert right channel phase (default false) */
    invertR: boolean;
    /** Swap channels (default false) */
    swap: boolean;
    /** Panning law */
    panningMixing: 0 | 1;
}

/**
 * The values of one Surgeon pattern: the rate, the pitch loop, the four lanes, the sound and its lane amounts
 */
interface SurgeonValues {
    /** Step length: 0 = eighth, 1 = sixteenth, 2 = thirty-second */
    rate: int;
    /** Length of the pitch loop (1 to 32) */
    steps: int;
    /** Seed of the pitch loop (0 to 99999), the same seed gives the same loop */
    seed: int;
    /** Chance per step and pass that a pitch step is replaced (0.0 to 1.0) */
    mutate: unitValue;
    /** Pitch spread around the tune, in semitones (0 to 36) */
    range: float;
    /** Share of steps that sound (0.0 to 1.0) */
    density: unitValue;
    /** Share of notes that run into the next note (0.0 to 1.0) */
    tie: unitValue;
    /** Chance that the pitch glides from the previous pitch over one step (0.0 to 1.0) */
    slide: unitValue;
    /** Velocity spread (0.0 to 1.0) */
    accent: unitValue;
    /** The pitch loop and the lanes start again every that many steps (1 to 256), 0 never */
    restart: int;
    /** Moves the steps the loops read, in steps (-128 to 128) */
    offset: int;
    /** Length of lane A (1 to 32) */
    laneASteps: int;
    /** Seed of lane A (0 to 99999) */
    laneASeed: int;
    /** Chance per step and pass that a step of lane A is replaced (0.0 to 1.0) */
    laneAMutate: unitValue;
    /** Length of lane B (1 to 32) */
    laneBSteps: int;
    /** Seed of lane B (0 to 99999) */
    laneBSeed: int;
    /** Chance per step and pass that a step of lane B is replaced (0.0 to 1.0) */
    laneBMutate: unitValue;
    /** Length of lane C (1 to 32) */
    laneCSteps: int;
    /** Seed of lane C (0 to 99999) */
    laneCSeed: int;
    /** Chance per step and pass that a step of lane C is replaced (0.0 to 1.0) */
    laneCMutate: unitValue;
    /** Length of lane D (1 to 32) */
    laneDSteps: int;
    /** Seed of lane D (0 to 99999) */
    laneDSeed: int;
    /** Chance per step and pass that a step of lane D is replaced (0.0 to 1.0) */
    laneDMutate: unitValue;
    /** Frequency of the first modulator against the note (0.25 to 8) */
    firstRatio: float;
    /** Feedback of the first modulator, clean to noisy (0.0 to 1.0) */
    feedback: unitValue;
    /** Frequency of the second modulator against the note (0.25 to 16) */
    secondRatio: float;
    /** Depth of the second modulator, 0 is off (0 to 1.5) */
    secondDepth: float;
    /** Oscillator wave: 0 = sine, 1 = half, 2 = rectified, 3 = burst */
    wave: int;
    /** Resting modulation depth (0 to 4) */
    depth: float;
    /** Extra modulation depth at the start of a note (0 to 8) */
    strike: float;
    /** How fast the strike falls back, in seconds (0.02 to 1) */
    strikeDecay: float;
    /** Wave folder amount (0.0 to 1.0) */
    fold: unitValue;
    /** Place of the folder: 0 = before the gate, 1 = after the gate */
    foldPlace: int;
    /** Note length, from a short hit to a long decay (0.0 to 1.0) */
    length: unitValue;
    /** Share of the longest notes that hold their whole step (0.0 to 1.0) */
    held: unitValue;
    /** Level of the plain sine under the sound (0 to 1.5) */
    sineGain: float;
    /** Pitch of the plain sine: 0 = an octave below, 1 = at the pitch */
    sinePitch: int;
    /** How fast a tied note reaches its pitch, in seconds (0 to 0.3) */
    glide: float;
    /** How much the velocity of a note changes its strike (0.0 to 1.0) */
    velocity: unitValue;
    /** How much lane A adds to firstRatio, as a share of its range (-1.0 to 1.0) */
    firstRatioA: float;
    /** How much lane B adds to firstRatio, as a share of its range (-1.0 to 1.0) */
    firstRatioB: float;
    /** How much lane C adds to firstRatio, as a share of its range (-1.0 to 1.0) */
    firstRatioC: float;
    /** How much lane D adds to firstRatio, as a share of its range (-1.0 to 1.0) */
    firstRatioD: float;
    /** How much lane A adds to feedback, as a share of its range (-1.0 to 1.0) */
    feedbackA: float;
    /** How much lane B adds to feedback, as a share of its range (-1.0 to 1.0) */
    feedbackB: float;
    /** How much lane C adds to feedback, as a share of its range (-1.0 to 1.0) */
    feedbackC: float;
    /** How much lane D adds to feedback, as a share of its range (-1.0 to 1.0) */
    feedbackD: float;
    /** How much lane A adds to secondRatio, as a share of its range (-1.0 to 1.0) */
    secondRatioA: float;
    /** How much lane B adds to secondRatio, as a share of its range (-1.0 to 1.0) */
    secondRatioB: float;
    /** How much lane C adds to secondRatio, as a share of its range (-1.0 to 1.0) */
    secondRatioC: float;
    /** How much lane D adds to secondRatio, as a share of its range (-1.0 to 1.0) */
    secondRatioD: float;
    /** How much lane A adds to secondDepth, as a share of its range (-1.0 to 1.0) */
    secondDepthA: float;
    /** How much lane B adds to secondDepth, as a share of its range (-1.0 to 1.0) */
    secondDepthB: float;
    /** How much lane C adds to secondDepth, as a share of its range (-1.0 to 1.0) */
    secondDepthC: float;
    /** How much lane D adds to secondDepth, as a share of its range (-1.0 to 1.0) */
    secondDepthD: float;
    /** How much lane A adds to wave, as a share of its range (-1.0 to 1.0) */
    waveA: float;
    /** How much lane B adds to wave, as a share of its range (-1.0 to 1.0) */
    waveB: float;
    /** How much lane C adds to wave, as a share of its range (-1.0 to 1.0) */
    waveC: float;
    /** How much lane D adds to wave, as a share of its range (-1.0 to 1.0) */
    waveD: float;
    /** How much lane A adds to depth, as a share of its range (-1.0 to 1.0) */
    depthA: float;
    /** How much lane B adds to depth, as a share of its range (-1.0 to 1.0) */
    depthB: float;
    /** How much lane C adds to depth, as a share of its range (-1.0 to 1.0) */
    depthC: float;
    /** How much lane D adds to depth, as a share of its range (-1.0 to 1.0) */
    depthD: float;
    /** How much lane A adds to strike, as a share of its range (-1.0 to 1.0) */
    strikeA: float;
    /** How much lane B adds to strike, as a share of its range (-1.0 to 1.0) */
    strikeB: float;
    /** How much lane C adds to strike, as a share of its range (-1.0 to 1.0) */
    strikeC: float;
    /** How much lane D adds to strike, as a share of its range (-1.0 to 1.0) */
    strikeD: float;
    /** How much lane A adds to strikeDecay, as a share of its range (-1.0 to 1.0) */
    strikeDecayA: float;
    /** How much lane B adds to strikeDecay, as a share of its range (-1.0 to 1.0) */
    strikeDecayB: float;
    /** How much lane C adds to strikeDecay, as a share of its range (-1.0 to 1.0) */
    strikeDecayC: float;
    /** How much lane D adds to strikeDecay, as a share of its range (-1.0 to 1.0) */
    strikeDecayD: float;
    /** How much lane A adds to fold, as a share of its range (-1.0 to 1.0) */
    foldA: float;
    /** How much lane B adds to fold, as a share of its range (-1.0 to 1.0) */
    foldB: float;
    /** How much lane C adds to fold, as a share of its range (-1.0 to 1.0) */
    foldC: float;
    /** How much lane D adds to fold, as a share of its range (-1.0 to 1.0) */
    foldD: float;
    /** How much lane A adds to foldPlace, as a share of its range (-1.0 to 1.0) */
    foldPlaceA: float;
    /** How much lane B adds to foldPlace, as a share of its range (-1.0 to 1.0) */
    foldPlaceB: float;
    /** How much lane C adds to foldPlace, as a share of its range (-1.0 to 1.0) */
    foldPlaceC: float;
    /** How much lane D adds to foldPlace, as a share of its range (-1.0 to 1.0) */
    foldPlaceD: float;
    /** How much lane A adds to length, as a share of its range (-1.0 to 1.0) */
    lengthA: float;
    /** How much lane B adds to length, as a share of its range (-1.0 to 1.0) */
    lengthB: float;
    /** How much lane C adds to length, as a share of its range (-1.0 to 1.0) */
    lengthC: float;
    /** How much lane D adds to length, as a share of its range (-1.0 to 1.0) */
    lengthD: float;
    /** How much lane A adds to held, as a share of its range (-1.0 to 1.0) */
    heldA: float;
    /** How much lane B adds to held, as a share of its range (-1.0 to 1.0) */
    heldB: float;
    /** How much lane C adds to held, as a share of its range (-1.0 to 1.0) */
    heldC: float;
    /** How much lane D adds to held, as a share of its range (-1.0 to 1.0) */
    heldD: float;
    /** How much lane A adds to sineGain, as a share of its range (-1.0 to 1.0) */
    sineGainA: float;
    /** How much lane B adds to sineGain, as a share of its range (-1.0 to 1.0) */
    sineGainB: float;
    /** How much lane C adds to sineGain, as a share of its range (-1.0 to 1.0) */
    sineGainC: float;
    /** How much lane D adds to sineGain, as a share of its range (-1.0 to 1.0) */
    sineGainD: float;
    /** How much lane A adds to sinePitch, as a share of its range (-1.0 to 1.0) */
    sinePitchA: float;
    /** How much lane B adds to sinePitch, as a share of its range (-1.0 to 1.0) */
    sinePitchB: float;
    /** How much lane C adds to sinePitch, as a share of its range (-1.0 to 1.0) */
    sinePitchC: float;
    /** How much lane D adds to sinePitch, as a share of its range (-1.0 to 1.0) */
    sinePitchD: float;
    /** How much lane A adds to glide, as a share of its range (-1.0 to 1.0) */
    glideA: float;
    /** How much lane B adds to glide, as a share of its range (-1.0 to 1.0) */
    glideB: float;
    /** How much lane C adds to glide, as a share of its range (-1.0 to 1.0) */
    glideC: float;
    /** How much lane D adds to glide, as a share of its range (-1.0 to 1.0) */
    glideD: float;
    /** How much lane A adds to velocity, as a share of its range (-1.0 to 1.0) */
    velocityA: float;
    /** How much lane B adds to velocity, as a share of its range (-1.0 to 1.0) */
    velocityB: float;
    /** How much lane C adds to velocity, as a share of its range (-1.0 to 1.0) */
    velocityC: float;
    /** How much lane D adds to velocity, as a share of its range (-1.0 to 1.0) */
    velocityD: float;
}

/**
 * Plays metallic FM themes for raw techno by itself, from loops that mutate and patterns fired on the bar.
 * \`live\` holds the editor's controls, they are the selected pattern. An automated live value replaces that value
 * in every pattern.
 */
interface Surgeon extends Instrument {
    /** Always "Surgeon" */
    readonly key: "Surgeon";
    /** Centre pitch in Hz (20 to 2000) */
    tune: float;
    /** Volume in dB (up to 0) */
    volume: float;
    /** The pattern that plays (0 to 7), -1 is off. A change takes over at the next bar */
    slot: int;
    /** The selected pattern (0 to 7), the one the live values are. Change it with \`select\` */
    readonly pattern: int;
    /** The editor's controls, the values of the selected pattern */
    readonly live: SurgeonValues;
    /** The eight patterns */
    readonly patterns: ReadonlyArray<SurgeonValues>;
    /** The groove a pattern (0 to 7) plays through, null for none */
    grooveOf(pattern: int): Nullable<AnyGroove>;
    /** Sets the groove a pattern (0 to 7) plays through: a groove of the project, or null for none */
    setGroove(pattern: int, groove: Nullable<AnyGroove>): void;
    /** Selects a pattern (0 to 7): it plays from the next bar and the live values become its values */
    select(pattern: int): void;
}

/**
 * Shape rhythm and space through volume and pan.
 */
interface TidalEffect extends AudioEffect {
    /** Always "Tidal" */
    readonly key: "Tidal";
    /** Waveform slope (-1.0 to 1.0, default -0.25) */
    slope: bipolar;
    /** Waveform symmetry (0.0 to 1.0, default 0.5) */
    symmetry: unitValue;
    /** Rate step index (0-16), the length of one cycle: 1/1, 1/2, 1/3, 1/4, 3/16, 1/6, 1/8, 3/32, 1/12, 1/16, 3/64, 1/24, 1/32, 1/48, 1/64, 1/96, 1/128 (default 3 = 1/4) */
    rate: int;
    /** Depth (0.0 to 1.0, default 0.75) */
    depth: unitValue;
    /** Phase offset in degrees (-180 to 180, default 0) */
    offset: float;
    /** Phase offset between channels in degrees (-180 to 180, default 0; 180 = auto-pan) */
    channelOffset: float;
}

/**
 * One Tubular operator (DX7 panel values, hardware ranges)
 */
interface TubularOperator {
    /** Envelope rate 1 (0 to 99) */
    rate1: int;
    /** Envelope rate 2 (0 to 99) */
    rate2: int;
    /** Envelope rate 3 (0 to 99) */
    rate3: int;
    /** Envelope rate 4 (0 to 99) */
    rate4: int;
    /** Envelope level 1 (0 to 99) */
    level1: int;
    /** Envelope level 2 (0 to 99) */
    level2: int;
    /** Envelope level 3 (0 to 99) */
    level3: int;
    /** Envelope level 4 (0 to 99) */
    level4: int;
    /** Keyboard level scaling break point (0 to 99, 0 = A-1) */
    breakPoint: int;
    /** Level scaling depth left of the break point (0 to 99) */
    leftDepth: int;
    /** Level scaling depth right of the break point (0 to 99) */
    rightDepth: int;
    /** Left curve: 0 = -LIN, 1 = -EXP, 2 = +EXP, 3 = +LIN */
    leftCurve: 0 | 1 | 2 | 3;
    /** Right curve: 0 = -LIN, 1 = -EXP, 2 = +EXP, 3 = +LIN */
    rightCurve: 0 | 1 | 2 | 3;
    /** Keyboard rate scaling (0 to 7) */
    rateScaling: int;
    /** Amplitude modulation sensitivity (0 to 3) */
    ampModSens: int;
    /** Key velocity sensitivity (0 to 7) */
    velocitySens: int;
    /** Output level (0 to 99) */
    outputLevel: int;
    /** Oscillator mode: 0 = ratio, 1 = fixed */
    mode: 0 | 1;
    /** Frequency coarse (0 to 31) */
    coarse: int;
    /** Frequency fine (0 to 99) */
    fine: int;
    /** Detune (0 to 14, 7 = centre) */
    detune: int;
    /** Operator switch: 0 = off, 1 = on */
    enabled: 0 | 1;
}

/**
 * The Tubular LFO
 */
interface TubularLfo {
    /** Speed (0 to 99) */
    speed: int;
    /** Delay (0 to 99) */
    delay: int;
    /** Pitch modulation depth (0 to 99) */
    pmDepth: int;
    /** Amplitude modulation depth (0 to 99) */
    amDepth: int;
    /** Key sync: 0 = off, 1 = on */
    sync: 0 | 1;
    /** Waveform: 0 = triangle, 1 = saw down, 2 = saw up, 3 = square, 4 = sine, 5 = sample & hold */
    wave: 0 | 1 | 2 | 3 | 4 | 5;
}

/**
 * The Tubular pitch envelope
 */
interface TubularPitchEnvelope {
    /** Rate 1 (0 to 99) */
    rate1: int;
    /** Rate 2 (0 to 99) */
    rate2: int;
    /** Rate 3 (0 to 99) */
    rate3: int;
    /** Rate 4 (0 to 99) */
    rate4: int;
    /** Level 1 (0 to 99, 50 = no shift) */
    level1: int;
    /** Level 2 (0 to 99, 50 = no shift) */
    level2: int;
    /** Level 3 (0 to 99, 50 = no shift) */
    level3: int;
    /** Level 4 (0 to 99, 50 = no shift) */
    level4: int;
}

/**
 * Six-operator FM synthesizer, DX7 compatible
 */
interface Tubular extends Instrument {
    /** Always "Tubular" */
    readonly key: "Tubular";
    /** Low-pass cutoff (0.0 to 1.0, 1.0 = bypassed) */
    cutoff: unitValue;
    /** Low-pass resonance (0.0 to 1.0) */
    resonance: unitValue;
    /** Volume (0.0 to 1.0) */
    volume: unitValue;
    /** Monophonic or polyphonic */
    voicingMode: VoicingMode;
    /** Master tune in cents (-100 to 100) */
    tune: float;
    /** Algorithm (0 to 31, the panel shows 1 to 32) */
    algorithm: int;
    /** Feedback (0 to 7) */
    feedback: int;
    /** Oscillator key sync: 0 = off, 1 = on */
    oscKeySync: 0 | 1;
    /** The LFO */
    readonly lfo: TubularLfo;
    /** Pitch modulation sensitivity (0 to 7) */
    pitchModSens: int;
    /** Transpose (0 to 48, 24 = C3) */
    transpose: int;
    /** The pitch envelope */
    readonly pitchEnvelope: TubularPitchEnvelope;
    /** Six operators in panel order OP1..OP6 */
    readonly operators: ReadonlyArray<TubularOperator>;
}

/**
 * Tune monophonic instruments with target, strobe and pitch-history views
 */
interface TunerEffect extends AudioEffect {
    /** Always "Tuner" */
    readonly key: "Tuner";
    /** reference */
    reference: float;
    /** view */
    view: int;
    /** showFrequency */
    showFrequency: boolean;
    /** autoFollow */
    autoFollow: boolean;
    /** historyCenter */
    historyCenter: float;
    /** historySpan */
    historySpan: float;
    /** strobe */
    strobe: boolean;
}

/**
 * Vaporisateur oscillator
 */
interface VaporisateurOscillator {
    /** Waveform */
    waveform: ClassicWaveform;
    /** Volume in dB (osc 1 default -6, osc 2 default -inf) */
    volume: float;
    /** Octave offset (-3 to 3, default 0) */
    octave: int;
    /** Fine-tuning in cents (-1200 to 1200, default 0) */
    tune: float;
}

/**
 * Vaporisateur LFO
 */
interface VaporisateurLFO {
    /** Waveform */
    waveform: ClassicWaveform;
    /** Rate in Hz (0.0001 to 30, default 1.0) */
    rate: float;
    /** Sync the rate to the tempo (default false) */
    sync: boolean;
    /** Modulation amount to pitch (-1.0 to 1.0, default 0.0) */
    targetTune: bipolar;
    /** Modulation amount to filter cutoff (-1.0 to 1.0, default 0.0) */
    targetCutoff: bipolar;
    /** Modulation amount to volume (-1.0 to 1.0, default 0.0) */
    targetVolume: bipolar;
}

/**
 * Vaporisateur noise generator
 */
interface VaporisateurNoise {
    /** Attack in seconds (0.001 to 5.0) */
    attack: float;
    /** Hold in seconds (0.001 to 5.0) */
    hold: float;
    /** Release in seconds (0.001 to 5.0) */
    release: float;
    /** Volume in dB (default -inf) */
    volume: float;
}

/**
 * Classic subtractive synthesizer
 */
interface Vaporisateur extends Instrument {
    /** Always "Vaporisateur" */
    readonly key: "Vaporisateur";
    /** Filter cutoff in Hz (20 to 20000, default 8000) */
    cutoff: float;
    /** Filter resonance (0.01 to 10, default 0.1) */
    resonance: float;
    /** Filter order (1 to 4 poles, default 1) */
    filterOrder: 1 | 2 | 3 | 4;
    /** Filter envelope amount (-1.0 to 1.0, default 0.0) */
    filterEnvelope: bipolar;
    /** Filter keyboard tracking (-1.0 to 1.0, default 0.0) */
    filterKeyboard: bipolar;
    /** Envelope attack in seconds (0.001 to 5.0, default 0.005) */
    attack: float;
    /** Envelope decay in seconds (0.001 to 5.0, default 0.1) */
    decay: float;
    /** Envelope sustain level (0.0 to 1.0, default 0.5) */
    sustain: unitValue;
    /** Envelope release in seconds (0.001 to 5.0, default 0.5) */
    release: float;
    /** Monophonic or polyphonic */
    voicingMode: VoicingMode;
    /** Glide time (0.0 to 1.0, default 0.0) */
    glideTime: unitValue;
    /** Unison voices (1, 3 or 5, default 1) */
    unisonCount: 1 | 3 | 5;
    /** Unison detune in cents (1 to 1200, default 30) */
    unisonDetune: float;
    /** Unison stereo spread (0.0 to 1.0, default 1.0) */
    unisonStereo: unitValue;
    /** The LFO */
    readonly lfo: VaporisateurLFO;
    /** Two oscillators */
    readonly oscillators: ReadonlyArray<VaporisateurOscillator>;
    /** The noise generator */
    readonly noise: VaporisateurNoise;
}

/**
 * Manipulates the velocity of incoming notes
 */
interface VelocityEffect extends MIDIEffect {
    /** Always "Velocity" */
    readonly key: "Velocity";
    /** Velocity all notes are pulled towards (0.0 to 1.0, default 0.5) */
    magnetPosition: unitValue;
    /** Pull strength (0.0 to 1.0, default 0.0) */
    magnetStrength: unitValue;
    /** Random seed (default 2048) */
    randomSeed: int;
    /** Random amount (0.0 to 1.0, default 0.0) */
    randomAmount: unitValue;
    /** Constant offset (-1.0 to 1.0, default 0.0) */
    offset: bipolar;
    /** Dry/wet mix (0.0 to 1.0, default 1.0) */
    mix: unitValue;
}

/**
 * Classic analysis/synthesis vocoder with independent carrier and modulator ranges
 */
interface VocoderEffect extends AudioEffect {
    /** Always "Vocoder" */
    readonly key: "Vocoder";
    /** Lowest carrier band in Hz (20 to 20000, default 100) */
    carrierMinFreq: float;
    /** Highest carrier band in Hz (20 to 20000, default 12000) */
    carrierMaxFreq: float;
    /** Lowest modulator band in Hz (20 to 20000, default 100) */
    modulatorMinFreq: float;
    /** Highest modulator band in Hz (20 to 20000, default 12000) */
    modulatorMaxFreq: float;
    /** Filter Q at the highest band (1 to 60, default 2) */
    qEnd: float;
    /** Filter Q at the lowest band (1 to 60, default 20) */
    qStart: float;
    /** Envelope release in ms (1 to 1000, default 30) */
    envRelease: float;
    /** Dry/wet mix (0.0 to 1.0, default 1.0) */
    mix: unitValue;
    /** Number of bands (8, 12 or 16, default 16) */
    bandCount: 8 | 12 | 16;
    /** Modulator source when no sidechain is set (default "noise-pink") */
    modulatorSource: "noise-pink" | "noise-white" | "input";
    /** Envelope attack in ms (0.1 to 100, default 5) */
    envAttack: float;
    /** Output gain in dB (-20 to 20, default 0) */
    gain: float;
    /** External detection source (null = the effect listens to its own input) */
    sideChain: Nullable<SideChainSource>;
}

/**
 * Applies nonlinear waveshaping distortion
 */
interface WaveshaperEffect extends AudioEffect {
    /** Always "Waveshaper" */
    readonly key: "Waveshaper";
    /** Transfer function (default "hardclip") */
    equation: "hardclip" | "cubicSoft" | "tanh" | "sigmoid" | "arctan" | "asymmetric";
    /** Input gain in dB (0 to 40, default 0) */
    inputGain: float;
    /** Output gain in dB (-24 to 24, default 0) */
    outputGain: float;
    /** Dry/wet mix (0.0 to 1.0, default 1.0) */
    mix: unitValue;
}

/**
 * A kick and bass drum machine with a resonator, motion sequence and touch effects
 */
interface Wumms extends Instrument {
    /** Always "Wumms" */
    readonly key: "Wumms";
    /** How much louder accented steps play (0.0 to 1.0) */
    accent: unitValue;
    /** Volume in dB (-36 to 6) */
    volume: float;
    /** Active sequence (0 to 15) */
    patternIndex: int;
    /** How far every second step moves, in steps (-0.75 to 0.75) */
    swing: float;
    /** How many sequences play one after the other (1 to 16) */
    chain: int;
    /** Resonator pitch in semitones above A0 (0 to 60) */
    pitch: float;
    /** How far the pitch falls into the note (0.0 to 1.0) */
    bend: unitValue;
    /** How long the pitch takes to fall (0.0 to 1.0) */
    time: unitValue;
    /** Brightness of the pulse (0.0 to 1.0) */
    pulseColour: unitValue;
    /** Volume of the pulse (0.0 to 1.0) */
    pulseLevel: unitValue;
    /** How slowly the volume rises (0.0 to 1.0) */
    attack: unitValue;
    /** How long the hit rings (0.0 to 1.0) */
    decay: unitValue;
    /** Amount of distortion (0.0 to 1.0) */
    drive: unitValue;
    /** Brightness of the whole sound (0.0 to 1.0) */
    tone: unitValue;
    /** Roll: 0 = Off, 1 to 6 = 1/4, 1/2, 1/1, 4/3, 2/1, 3/1 hits a step */
    roll: 0 | 1 | 2 | 3 | 4 | 5 | 6;
    /** Octaves up (0 to 2) */
    octave: int;
    /** Holds the volume until the step ends */
    sustain: boolean;
    /** Plays the recorded knob movements */
    motion: boolean;
}

/**
 * A small groove machine: four drums and four instruments, magic on every step, and tricks to press while it plays
 */
interface Zappel extends Instrument {
    /** Always "Zappel" */
    readonly key: "Zappel";
    /** Volume in dB (-36 to 6) */
    volume: float;
    /** Active idea (0 to 7) */
    patternIndex: int;
    /** How many ideas play in turn, a bar each (1 to 8) */
    chain: int;
    /** How late every second step is (0.0 to 1.0) */
    swing: unitValue;
    /** How far the first drum turns the instruments down (0.0 to 1.0) */
    pump: unitValue;
    /** Size of the reverb (0.0 to 1.0) */
    room: unitValue;
    /** Time between the echoes, 0 a sixteenth to 1 a half (0.0 to 1.0) */
    echo: unitValue;
    /** Key, 0 is C (0 to 11) */
    root: int;
    /** 0 major, 1 minor, 2 dorian, 3 pentatonic, 4 phrygian dominant, 5 lydian */
    scale: int;
    /** track */
    track: int;
    /** Sound of the track (0 to 7) */
    track1Sound: int;
    /** Knob 1 of the sound (0.0 to 1.0) */
    track1ToneA: unitValue;
    /** Knob 2 of the sound (0.0 to 1.0) */
    track1ToneB: unitValue;
    /** Knob 3 of the sound (0.0 to 1.0) */
    track1ToneC: unitValue;
    /** Knob 4 of the sound (0.0 to 1.0) */
    track1ToneD: unitValue;
    /** How slowly a note begins (0.0 to 1.0) */
    track1Attack: unitValue;
    /** How long a note sounds (0.0 to 1.0) */
    track1Decay: unitValue;
    /** Takes the highs away (0.0 to 1.0) */
    track1Dark: unitValue;
    /** Overdrives the track (0.0 to 1.0) */
    track1Dirt: unitValue;
    /** Steps until the track begins again (1 to 16) */
    track1Length: int;
    /** 0 quarter, 1 half, 2 normal, 3 one and a half, 4 double */
    track1Speed: int;
    /** Octaves up or down (-2 to 2) */
    track1Octave: int;
    /** How freely it plays (0.0 to 1.0) */
    track1Loose: unitValue;
    /** How much goes to the reverb (0.0 to 1.0) */
    track1Hall: unitValue;
    /** How much goes to the echo (0.0 to 1.0) */
    track1Echo: unitValue;
    /** Position between left and right (-1.0 to 1.0) */
    track1Pan: bipolar;
    /** Volume of the track (0.0 to 1.0) */
    track1Level: unitValue;
    /** Mutes the track */
    track1Mute: boolean;
    /** Sound of the track (0 to 7) */
    track2Sound: int;
    /** Knob 1 of the sound (0.0 to 1.0) */
    track2ToneA: unitValue;
    /** Knob 2 of the sound (0.0 to 1.0) */
    track2ToneB: unitValue;
    /** Knob 3 of the sound (0.0 to 1.0) */
    track2ToneC: unitValue;
    /** Knob 4 of the sound (0.0 to 1.0) */
    track2ToneD: unitValue;
    /** How slowly a note begins (0.0 to 1.0) */
    track2Attack: unitValue;
    /** How long a note sounds (0.0 to 1.0) */
    track2Decay: unitValue;
    /** Takes the highs away (0.0 to 1.0) */
    track2Dark: unitValue;
    /** Overdrives the track (0.0 to 1.0) */
    track2Dirt: unitValue;
    /** Steps until the track begins again (1 to 16) */
    track2Length: int;
    /** 0 quarter, 1 half, 2 normal, 3 one and a half, 4 double */
    track2Speed: int;
    /** Octaves up or down (-2 to 2) */
    track2Octave: int;
    /** How freely it plays (0.0 to 1.0) */
    track2Loose: unitValue;
    /** How much goes to the reverb (0.0 to 1.0) */
    track2Hall: unitValue;
    /** How much goes to the echo (0.0 to 1.0) */
    track2Echo: unitValue;
    /** Position between left and right (-1.0 to 1.0) */
    track2Pan: bipolar;
    /** Volume of the track (0.0 to 1.0) */
    track2Level: unitValue;
    /** Mutes the track */
    track2Mute: boolean;
    /** Sound of the track (0 to 7) */
    track3Sound: int;
    /** Knob 1 of the sound (0.0 to 1.0) */
    track3ToneA: unitValue;
    /** Knob 2 of the sound (0.0 to 1.0) */
    track3ToneB: unitValue;
    /** Knob 3 of the sound (0.0 to 1.0) */
    track3ToneC: unitValue;
    /** Knob 4 of the sound (0.0 to 1.0) */
    track3ToneD: unitValue;
    /** How slowly a note begins (0.0 to 1.0) */
    track3Attack: unitValue;
    /** How long a note sounds (0.0 to 1.0) */
    track3Decay: unitValue;
    /** Takes the highs away (0.0 to 1.0) */
    track3Dark: unitValue;
    /** Overdrives the track (0.0 to 1.0) */
    track3Dirt: unitValue;
    /** Steps until the track begins again (1 to 16) */
    track3Length: int;
    /** 0 quarter, 1 half, 2 normal, 3 one and a half, 4 double */
    track3Speed: int;
    /** Octaves up or down (-2 to 2) */
    track3Octave: int;
    /** How freely it plays (0.0 to 1.0) */
    track3Loose: unitValue;
    /** How much goes to the reverb (0.0 to 1.0) */
    track3Hall: unitValue;
    /** How much goes to the echo (0.0 to 1.0) */
    track3Echo: unitValue;
    /** Position between left and right (-1.0 to 1.0) */
    track3Pan: bipolar;
    /** Volume of the track (0.0 to 1.0) */
    track3Level: unitValue;
    /** Mutes the track */
    track3Mute: boolean;
    /** Sound of the track (0 to 7) */
    track4Sound: int;
    /** Knob 1 of the sound (0.0 to 1.0) */
    track4ToneA: unitValue;
    /** Knob 2 of the sound (0.0 to 1.0) */
    track4ToneB: unitValue;
    /** Knob 3 of the sound (0.0 to 1.0) */
    track4ToneC: unitValue;
    /** Knob 4 of the sound (0.0 to 1.0) */
    track4ToneD: unitValue;
    /** How slowly a note begins (0.0 to 1.0) */
    track4Attack: unitValue;
    /** How long a note sounds (0.0 to 1.0) */
    track4Decay: unitValue;
    /** Takes the highs away (0.0 to 1.0) */
    track4Dark: unitValue;
    /** Overdrives the track (0.0 to 1.0) */
    track4Dirt: unitValue;
    /** Steps until the track begins again (1 to 16) */
    track4Length: int;
    /** 0 quarter, 1 half, 2 normal, 3 one and a half, 4 double */
    track4Speed: int;
    /** Octaves up or down (-2 to 2) */
    track4Octave: int;
    /** How freely it plays (0.0 to 1.0) */
    track4Loose: unitValue;
    /** How much goes to the reverb (0.0 to 1.0) */
    track4Hall: unitValue;
    /** How much goes to the echo (0.0 to 1.0) */
    track4Echo: unitValue;
    /** Position between left and right (-1.0 to 1.0) */
    track4Pan: bipolar;
    /** Volume of the track (0.0 to 1.0) */
    track4Level: unitValue;
    /** Mutes the track */
    track4Mute: boolean;
    /** Sound of the track, 0 string, 1 star, 2 cloud, 3 robot, 4 console, 5 bottle, 6 saw */
    track5Sound: int;
    /** Knob 1 of the sound (0.0 to 1.0) */
    track5ToneA: unitValue;
    /** Knob 2 of the sound (0.0 to 1.0) */
    track5ToneB: unitValue;
    /** Knob 3 of the sound (0.0 to 1.0) */
    track5ToneC: unitValue;
    /** Knob 4 of the sound (0.0 to 1.0) */
    track5ToneD: unitValue;
    /** How slowly a note begins (0.0 to 1.0) */
    track5Attack: unitValue;
    /** How long a note sounds (0.0 to 1.0) */
    track5Decay: unitValue;
    /** Takes the highs away (0.0 to 1.0) */
    track5Dark: unitValue;
    /** Overdrives the track (0.0 to 1.0) */
    track5Dirt: unitValue;
    /** Steps until the track begins again (1 to 16) */
    track5Length: int;
    /** 0 quarter, 1 half, 2 normal, 3 one and a half, 4 double */
    track5Speed: int;
    /** Octaves up or down (-2 to 2) */
    track5Octave: int;
    /** How freely it plays (0.0 to 1.0) */
    track5Loose: unitValue;
    /** How much goes to the reverb (0.0 to 1.0) */
    track5Hall: unitValue;
    /** How much goes to the echo (0.0 to 1.0) */
    track5Echo: unitValue;
    /** Position between left and right (-1.0 to 1.0) */
    track5Pan: bipolar;
    /** Volume of the track (0.0 to 1.0) */
    track5Level: unitValue;
    /** Mutes the track */
    track5Mute: boolean;
    /** Sound of the track, 0 string, 1 star, 2 cloud, 3 robot, 4 console, 5 bottle, 6 saw */
    track6Sound: int;
    /** Knob 1 of the sound (0.0 to 1.0) */
    track6ToneA: unitValue;
    /** Knob 2 of the sound (0.0 to 1.0) */
    track6ToneB: unitValue;
    /** Knob 3 of the sound (0.0 to 1.0) */
    track6ToneC: unitValue;
    /** Knob 4 of the sound (0.0 to 1.0) */
    track6ToneD: unitValue;
    /** How slowly a note begins (0.0 to 1.0) */
    track6Attack: unitValue;
    /** How long a note sounds (0.0 to 1.0) */
    track6Decay: unitValue;
    /** Takes the highs away (0.0 to 1.0) */
    track6Dark: unitValue;
    /** Overdrives the track (0.0 to 1.0) */
    track6Dirt: unitValue;
    /** Steps until the track begins again (1 to 16) */
    track6Length: int;
    /** 0 quarter, 1 half, 2 normal, 3 one and a half, 4 double */
    track6Speed: int;
    /** Octaves up or down (-2 to 2) */
    track6Octave: int;
    /** How freely it plays (0.0 to 1.0) */
    track6Loose: unitValue;
    /** How much goes to the reverb (0.0 to 1.0) */
    track6Hall: unitValue;
    /** How much goes to the echo (0.0 to 1.0) */
    track6Echo: unitValue;
    /** Position between left and right (-1.0 to 1.0) */
    track6Pan: bipolar;
    /** Volume of the track (0.0 to 1.0) */
    track6Level: unitValue;
    /** Mutes the track */
    track6Mute: boolean;
    /** Sound of the track, 0 string, 1 star, 2 cloud, 3 robot, 4 console, 5 bottle, 6 saw */
    track7Sound: int;
    /** Knob 1 of the sound (0.0 to 1.0) */
    track7ToneA: unitValue;
    /** Knob 2 of the sound (0.0 to 1.0) */
    track7ToneB: unitValue;
    /** Knob 3 of the sound (0.0 to 1.0) */
    track7ToneC: unitValue;
    /** Knob 4 of the sound (0.0 to 1.0) */
    track7ToneD: unitValue;
    /** How slowly a note begins (0.0 to 1.0) */
    track7Attack: unitValue;
    /** How long a note sounds (0.0 to 1.0) */
    track7Decay: unitValue;
    /** Takes the highs away (0.0 to 1.0) */
    track7Dark: unitValue;
    /** Overdrives the track (0.0 to 1.0) */
    track7Dirt: unitValue;
    /** Steps until the track begins again (1 to 16) */
    track7Length: int;
    /** 0 quarter, 1 half, 2 normal, 3 one and a half, 4 double */
    track7Speed: int;
    /** Octaves up or down (-2 to 2) */
    track7Octave: int;
    /** How freely it plays (0.0 to 1.0) */
    track7Loose: unitValue;
    /** How much goes to the reverb (0.0 to 1.0) */
    track7Hall: unitValue;
    /** How much goes to the echo (0.0 to 1.0) */
    track7Echo: unitValue;
    /** Position between left and right (-1.0 to 1.0) */
    track7Pan: bipolar;
    /** Volume of the track (0.0 to 1.0) */
    track7Level: unitValue;
    /** Mutes the track */
    track7Mute: boolean;
    /** Sound of the track, 0 string, 1 star, 2 cloud, 3 robot, 4 console, 5 bottle, 6 saw */
    track8Sound: int;
    /** Knob 1 of the sound (0.0 to 1.0) */
    track8ToneA: unitValue;
    /** Knob 2 of the sound (0.0 to 1.0) */
    track8ToneB: unitValue;
    /** Knob 3 of the sound (0.0 to 1.0) */
    track8ToneC: unitValue;
    /** Knob 4 of the sound (0.0 to 1.0) */
    track8ToneD: unitValue;
    /** How slowly a note begins (0.0 to 1.0) */
    track8Attack: unitValue;
    /** How long a note sounds (0.0 to 1.0) */
    track8Decay: unitValue;
    /** Takes the highs away (0.0 to 1.0) */
    track8Dark: unitValue;
    /** Overdrives the track (0.0 to 1.0) */
    track8Dirt: unitValue;
    /** Steps until the track begins again (1 to 16) */
    track8Length: int;
    /** 0 quarter, 1 half, 2 normal, 3 one and a half, 4 double */
    track8Speed: int;
    /** Octaves up or down (-2 to 2) */
    track8Octave: int;
    /** How freely it plays (0.0 to 1.0) */
    track8Loose: unitValue;
    /** How much goes to the reverb (0.0 to 1.0) */
    track8Hall: unitValue;
    /** How much goes to the echo (0.0 to 1.0) */
    track8Echo: unitValue;
    /** Position between left and right (-1.0 to 1.0) */
    track8Pan: bipolar;
    /** Volume of the track (0.0 to 1.0) */
    track8Level: unitValue;
    /** Mutes the track */
    track8Mute: boolean;
}

/**
 * Distorts space and time
 */
interface ZeitgeistEffect extends MIDIEffect {
    /** Always "Zeitgeist" */
    readonly key: "Zeitgeist";
    /** The groove driving this effect, null when set to none */
    readonly groove: Nullable<AnyGroove>;
}

/**
 * The audio effects of the stock plugins by key, part of {@link AudioEffects}
 */
interface PluginAudioEffects {
    /** {@link AutotuneEffect} */
    "Autotune": AutotuneEffect;
    /** {@link CompressorEffect} */
    "Compressor": CompressorEffect;
    /** {@link ConvolverEffect} */
    "Convolver": ConvolverEffect;
    /** {@link CorrodeEffect} */
    "Corrode": CorrodeEffect;
    /** {@link CrusherEffect} */
    "Crusher": CrusherEffect;
    /** {@link DattorroReverbEffect} */
    "DattorroReverb": DattorroReverbEffect;
    /** {@link DelayEffect} */
    "Delay": DelayEffect;
    /** {@link FoldEffect} */
    "Fold": FoldEffect;
    /** {@link GateEffect} */
    "Gate": GateEffect;
    /** {@link MaximizerEffect} */
    "Maximizer": MaximizerEffect;
    /** {@link NeuralAmpEffect} */
    "NeuralAmp": NeuralAmpEffect;
    /** {@link RevampEffect} */
    "Revamp": RevampEffect;
    /** {@link ReverbEffect} */
    "Reverb": ReverbEffect;
    /** {@link StereoToolEffect} */
    "StereoTool": StereoToolEffect;
    /** {@link TidalEffect} */
    "Tidal": TidalEffect;
    /** {@link TunerEffect} */
    "Tuner": TunerEffect;
    /** {@link VocoderEffect} */
    "Vocoder": VocoderEffect;
    /** {@link WaveshaperEffect} */
    "Waveshaper": WaveshaperEffect;
}

/**
 * The MIDI effects of the stock plugins by key, part of {@link MIDIEffects}
 */
interface PluginMIDIEffects {
    /** {@link ArpeggioEffect} */
    "Arpeggio": ArpeggioEffect;
    /** {@link ChordKeysEffect} */
    "ChordKeys": ChordKeysEffect;
    /** {@link EuclidEffect} */
    "Euclid": EuclidEffect;
    /** {@link NoteFilterEffect} */
    "NoteFilter": NoteFilterEffect;
    /** {@link PitchEffect} */
    "Pitch": PitchEffect;
    /** {@link ScaleMatrixEffect} */
    "ScaleMatrix": ScaleMatrixEffect;
    /** {@link VelocityEffect} */
    "Velocity": VelocityEffect;
    /** {@link ZeitgeistEffect} */
    "Zeitgeist": ZeitgeistEffect;
}

/**
 * The instruments of the stock plugins by key, part of {@link Instruments}
 */
interface PluginInstruments {
    /** {@link Bernstein} */
    "Bernstein": Bernstein;
    /** {@link Cubed} */
    "Cubed": Cubed;
    /** {@link Didgeridoo} */
    "Didgeridoo": Didgeridoo;
    /** {@link Guitar} */
    "Guitar": Guitar;
    /** {@link Handpan} */
    "Handpan": Handpan;
    /** {@link Kessel} */
    "Kessel": Kessel;
    /** {@link Klangkreis} */
    "Klangkreis": Klangkreis;
    /** {@link Knarz} */
    "Knarz": Knarz;
    /** {@link Korpus} */
    "Korpus": Korpus;
    /** {@link Murmel} */
    "Murmel": Murmel;
    /** {@link Nano} */
    "Nano": Nano;
    /** {@link Neon} */
    "Neon": Neon;
    /** {@link Obertongesang} */
    "Obertongesang": Obertongesang;
    /** {@link OpenDrumBell} */
    "OpenDrumBell": OpenDrumBell;
    /** {@link OpenDrumClap} */
    "OpenDrumClap": OpenDrumClap;
    /** {@link OpenDrumCymbal} */
    "OpenDrumCymbal": OpenDrumCymbal;
    /** {@link OpenDrumHat} */
    "OpenDrumHat": OpenDrumHat;
    /** {@link OpenDrumKick} */
    "OpenDrumKick": OpenDrumKick;
    /** {@link OpenDrumPerc} */
    "OpenDrumPerc": OpenDrumPerc;
    /** {@link OpenDrumRim} */
    "OpenDrumRim": OpenDrumRim;
    /** {@link OpenDrumShaker} */
    "OpenDrumShaker": OpenDrumShaker;
    /** {@link OpenDrumSnare} */
    "OpenDrumSnare": OpenDrumSnare;
    /** {@link OpenDrumTom} */
    "OpenDrumTom": OpenDrumTom;
    /** {@link Sampler} */
    "Sampler": Sampler;
    /** {@link Schnipsel} */
    "Schnipsel": Schnipsel;
    /** {@link Soundfont} */
    "Soundfont": Soundfont;
    /** {@link Surgeon} */
    "Surgeon": Surgeon;
    /** {@link Tubular} */
    "Tubular": Tubular;
    /** {@link Vaporisateur} */
    "Vaporisateur": Vaporisateur;
    /** {@link Wumms} */
    "Wumms": Wumms;
    /** {@link Zappel} */
    "Zappel": Zappel;
}

declare const openDAW: Api

declare const sampleRate: number

declare const baseFrequency: number`;export{n as default};
//# sourceMappingURL=api.declaration.d.91412518-2ecf-4ef0-b4c6-90a0493d00ed.js.map
