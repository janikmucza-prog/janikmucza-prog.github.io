import{bP as ze,bQ as Ke,aB as ne,a5 as T,bR as Be,bS as Ie,bu as Ce,aX as I,bv as Se,bT as Te,bU as Le,bV as we,bW as ee,bX as xe,bY as De,bZ as We,bz as qe,b_ as Re,$ as Ae,b$ as He,c0 as Z,c1 as Me,c2 as Xe,bg as Ue,c3 as Ye,aA as Ge,aZ as _e,c4 as Ze,c5 as Je,bq as Qe,c6 as et,c7 as tt,c8 as nt,a0 as Oe,c9 as ue,l as rt,ca as ot,bt as at,bD as st,cb as it,cc as lt}from"./main.ef5859a6-b865-4177-87ac-8b8626b5d4bc.js";import{ap as l,am as $e,d as ae,ao as ct,i as m,T as re,E as Ee,J as oe,ak as Ne,z as A,O as dt}from"./VideoOverlay.ef5859a6-b865-4177-87ac-8b8626b5d4bc.js";const Et=`## Custom views (optional)

A script can draw its own editor element next to the knobs, store custom data and show live telemetry. The
script stays ONE file: the directive header, \`class Processor\` and one or more view classes.

The whole script runs twice: the Processor on the audio thread, every view class in its own sandboxed iframe
on the main thread. They share NO variables. Talk only through params, data and streams. A script that
declares a view must keep its top level free of state: only \`class\`, \`function\` and \`const NAME = ...\` are
allowed there (no \`let\`, no \`var\`, no top-level statements, no private static fields). Every top-level value
is frozen. Create mutable things (typed arrays, Maps) in the constructor.

### Declarations

// @view [Class] <column> <row> <columns> <rows>
    Places the class (default View) into the device panel grid. Cells are 3.5em squares in 3 rows, 1-based.
    The knobs fill the remaining free cells. Example: 3 params fill column 1, so start the view at column 2.
// @window [Class] <width> <height>
    A resizable floating window in CSS pixels, opened from the device header or host.openWindow(name).
// @collection <name> [count]
// @field <name>.<field> [default] [min max type [unit]]   (the @param grammar)
// @record <name> field=value ...                          (seed one record per line, instead of a count)
    Persistent, undoable records the view edits and the processor reads.
// @buffer <name> <length>
    Persistent floats (a wavetable, a curve) the view writes and the processor reads.
// @stream <name> <length> [value|ring|fft]
    Processor to view telemetry (current step, scope, spectrum). Never saved, never rendered.
// @param <name> ... [omit-default-ui]
    The parameter gets no knob, the view is its only control. It stays automatable, modulatable and MIDI
    learnable. Give its control host.attachParameter(element, name) so a right click opens the parameter menu.

### Processor side

- this.data.<name>: a frozen array of frozen records ({field: value}) per @collection, a Float32Array per
  @buffer. Read only. Replaced on every change, read it where you need it.
- dataChanged(name): called once after construction and after every change, between blocks. Rebuild derived
  state here (a wavetable from partials), never allocate in process().
- this.streams.<name>: value streams are a Float32Array you overwrite, ring and fft streams take
  write(channel, s0, s1). \`.active\` is true while a view listens, skip the work otherwise.
- message(data): called with every host.send(data) before the next process() call. Transient.

### View side

class View {
    constructor(host) { ... }   // build everything inside host.root
    terminate() { }             // optional, the iframe is thrown away anyway, nothing needs cleaning up
}

host.root, host.mode ("inline" | "window")
host.params.<name>: label, value, set(value), subscribe(observer),
    sources, subscribeSources(observer)   (value includes automation and modulation, sources lists
    "automated", "modulated", "midi", "external")
host.attachParameter(element, name, options?) -> {terminate()}   (right click on element opens the parameter menu,
    {enterValue: true} adds a double click to type a value, for knobs and sliders, not for checkboxes)
host.data.<collection>: length, get(index), toArray(), set(index, {field: value}), insert(index, values?),
    remove(index), subscribe(observer)
host.data.<buffer>: length, get(index), toArray(), set(values, offset?), subscribe(observer)
host.streams.<name>.subscribe(observer)   (fft streams arrive as magnitudes)
host.edit(procedure)                      (all writes inside become ONE undo step)
host.gesture() -> {edit(procedure), end()} (a drag: live edits, ONE undo step at the end)
host.preview.noteOn(pitch, velocity?), host.preview.noteOff(pitch)
host.send(data), host.openWindow(name?), host.closeWindow(name?)
host.color(name, opacity?)

A write outside edit or gesture is its own undo step, like a knob click. Use a gesture for every drag.

### Design guide (match the stock devices)

The view must look like it was always part of openDAW. Derived from the stock device displays:

1. Frame: the studio adds no frame, the view draws its own like the stock displays. On host.root set
   box-sizing border-box, padding 4px, a 0.5px border in host.color("displayGrid", 0.12) and an 8px radius.
   Keep the frame 1px inside the page (margin 1px, width and height calc(100% - 2px)): at a fractional
   browser zoom the outermost pixel of a view can be cut off. Round the canvas 4px. Background transparent,
   the device panel shows through.
2. Colours: draw data with host.color("displayStroke", opacity), never with arbitrary colours.
   - main curve: opacity 0.75 to 1.0
   - secondary curves and handles: 0.4 to 0.5
   - reference lines (zero, threshold): 0.25, dashed setLineDash([2, 2])
   - area under a curve: a vertical gradient from displayStroke at 0.2 to 0.3 down to transparent
   - grid lines: host.color("displayGrid", 0.12)
   - selection or a playing step: a faint fill, displayStroke at 0.03 to 0.1
   Studio accent colours (blue, orange, green, purple) only for small state marks, never for large areas.
3. Lines: 1 CSS pixel. Scale the context by devicePixelRatio once, then use lineWidth = 1.
4. Text: inherit the font (Rubik, 11px). Scale labels 8 to 9px in white at 0.2 opacity. No new fonts, no bold.
5. Canvas size: let CSS size the canvas (width and height 100%, min-height 0, grid rows minmax(0, 1fr)), then
   in a ResizeObserver set canvas.width/height = clientWidth/Height × devicePixelRatio and redraw. Never let the
   drawing size feed back into the layout.
6. Redraw on change only: from subscribe callbacks and the ResizeObserver. No free-running animation loop
   unless a stream is drawn, then draw in the stream callback.
7. Interaction: pointer events with setPointerCapture, touch-action none, a clear cursor (ew-resize, crosshair).
   Keep the hit areas generous. Every drag is a host.gesture(), every click a single write.
8. Compact: the panel is 3 rows of 3.5em. Show what the sound does (a curve, a pattern, a spectrum), leave
   numbers to the knobs. Keep the view narrow, 4 to 6 columns: small devices are easier to read and to handle
   in the device chain. Put large editing into a @window instead of widening the view.

### Pitfalls (mistakes that already happened, avoid them)

1. Empty data as "use the default": if a script treats an all-zero @buffer (or an empty @collection) as "use a
   built-in default", the FIRST partial edit must store the whole default first (in the same edit), then the
   change. Otherwise everything outside the edited range becomes silence.
2. Write only what changed: during a drag call \`host.data.<buffer>.set(values, offset)\` with just the touched
   range, never the whole buffer per pointer move. Every write is kept in the undo history and sent to the
   engine.
3. Parameters jump once per block: a param that selects or morphs between shapes (table position, waveform,
   morph) must be smoothed per sample (a few milliseconds), or fast moves and automation click.
4. Interpolate properly: read tables with 4-point Hermite (or better) and crossfade between neighbouring frames,
   linear lookups sound grainy when scanning.
5. Guard degenerate values: \`Math.round\` on an int param can give 0, a division by a count can become a
   division by zero. Clamp every value you divide by or index with (at least 1, inside the table). A single NaN
   silences the device.
6. Deterministic processor: never use Math.random() in the Processor for anything audible that must render the
   same offline (an export) as live. Random generators belong in the view, their result stored as data.
7. Canvas feedback: never size the layout from the canvas you draw (grid rows minmax(0, 1fr), min-height 0),
   or the view grows with every redraw.
8. Stacked or 3D drawings: draw lines with opacity fading by depth, never fill the area under each line to hide
   the ones behind. Overlapping fills create dark patches that look broken.
9. Buttons must say what they change: group buttons by their target ("Fill all frames", "Selected frames"),
   explain the hovered button in a hint line, confirm what happened. A button that silently replaces all data
   is a surprise. Make selections (a frame, a range) explicit and visible.
10. Discoverable windows: a @window needs a visible button in the inline view (not only a double-click) and
    a short hint how to open it.
11. Fresh data: host.data.<buffer>.toArray() returns a copy. Re-read it in the subscribe callback instead of
    keeping an old array, or a reopened view or another view's edit shows stale data.
12. Keys reach the view first: the view is its own iframe document, with keyboard focus it receives every key
    before the studio, the studio shortcuts included (Space plays and stops). The studio cannot stop a key
    before the view sees it. Call blur() on a button after its click and ignore Space and other studio
    shortcuts in key listeners, or the view reacts to them as well.
`,ut=":root{color-scheme:dark;--color: var(--color-gray);--track-min-height: 3rem;--timeline-header-width: 18rem}component{display:flex;flex-direction:row;align-items:stretch;align-content:start;column-gap:.5em;min-width:10.5em;padding:.5em .25em;height:192px;width:min-content}component>.controls,component>.group>.controls{display:grid;grid-template-rows:repeat(3,3.5em);grid-template-columns:repeat(1,3.5em);grid-auto-columns:3.5em;grid-auto-flow:column;row-gap:.25em;border-radius:0 2px 2px 0}component>.controls:empty,component>.controls.empty,component>.group>.controls:empty,component>.group>.controls.empty{grid-template-columns:repeat(3,3.5em);border-radius:3px;outline:1px solid rgba(255,255,255,.04);background-image:linear-gradient(45deg,var(--color-panel-background-dark) 25%,var(--color-panel-background) 25%,var(--color-panel-background) 50%,var(--color-panel-background-dark) 50%,var(--color-panel-background-dark) 75%,var(--color-panel-background) 75%,var(--color-panel-background) 100%);background-size:5.66px 5.66px;background-color:var(--color-panel-background-dark);background-attachment:fixed}component>.controls>.hint,component>.group>.controls>.hint{grid-column:1/-1;grid-row:1/-1;display:flex;align-items:center;justify-content:center;column-gap:.5em;font-size:10px;color:#fff6;pointer-events:none}component>.controls>.hint>svg,component>.group>.controls>.hint>svg{--color: currentColor;width:11px;height:11px;opacity:.66}component>.group{display:flex;flex-direction:row;align-items:stretch}component>.group>.group-header{width:14px;display:flex;align-items:center;justify-content:center;border-radius:2px 0 0 2px}component>.group>.group-header>span{writing-mode:vertical-rl;transform:rotate(180deg);font-size:.6em;font-weight:600;text-transform:uppercase;letter-spacing:.05em;white-space:nowrap;color:#ffffff80}component .script-view{width:100%;height:100%;min-width:0;border:none;background-color:transparent}component .script-view.overflow{outline:1px solid var(--color-red)}component .view-overlap{z-index:1;pointer-events:none;border-radius:2px;outline:2px solid var(--color-red);background-color:color-mix(in srgb,var(--color-red) 20%,transparent)}component .sample-drop{margin-top:1px;scale:.8;border-radius:50%;color:var(--color-shadow);display:flex;align-items:center;justify-content:center;outline:1px dashed rgba(255,255,255,.1);aspect-ratio:1;cursor:pointer;pointer-events:all}component .sample-drop>svg{width:1.5em;height:1.5em;pointer-events:none}component .sample-drop[sample]{color:var(--color-blue);outline-color:var(--color-blue)}component .sample-drop.accept{color:var(--color-black);background-color:var(--color-blue)}component .sample-name{width:100%;font-size:.5em;text-align:center;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;color:var(--color-gray)}",pt="component{display:contents}component button{margin-top:1px;scale:.8;border-radius:50%;color:var(--color-orange);outline:1px dashed rgba(255,255,255,.1);aspect-ratio:1}component button>svg{width:1.5em;height:1.5em}component button.active{color:var(--color-orange);outline:1px solid var(--color-orange)}component button.has-source{color:var(--color-background);background-color:var(--color-orange);outline:1px solid var(--color-orange)}component .source{width:100%;font-size:.5em;text-align:center;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;color:var(--color-orange)}",mt=$e.adoptStyleSheet(pt,"SidechainSelector"),ht=({lifecycle:u,editing:o,rootBoxAdapter:a,sideChain:b,deviceHost:f,label:g})=>{const p=l("span",{className:"source"}),w=ze.root().setRuntimeChildrenProcedure(i=>Ke(i,{editing:o,rootBoxAdapter:a,sideChain:b,deviceHost:f})),d=l(Be,{root:w,appearance:{tooltip:"Select sidechain source"}},l(ne,{symbol:T.Add}));return u.own(b.catchupAndSubscribe(i=>{const v=Ie(i,a,f);d.classList.toggle("has-source",i.nonEmpty()),p.textContent=v,d.title=v.length>0?v:"Select sidechain source"})),l("div",{className:mt},l(Ce,{ems:Se,color:I.cream},l("h5",null,g),d,p))},ft=`// Runs inside the sandboxed view iframe (opaque origin, no eval, no network). Talks to the studio over ONE
// MessagePort and builds the \`host\` object a script's View class receives.
(() => {
    "use strict"
    const config = globalThis.__openDAWConfig
    globalThis.sampleRate = config.sampleRate
    let port = null
    let classes = null
    let instance = null
    let ops = null
    const queued = []
    const post = message => port === null ? queued.push(message) : port.postMessage(message)
    const frames = new Set()
    const nativeRequestFrame = globalThis.requestAnimationFrame.bind(globalThis)
    const nativeCancelFrame = globalThis.cancelAnimationFrame.bind(globalThis)
    let halted = false
    globalThis.requestAnimationFrame = callback => {
        if (halted) {return 0}
        const id = nativeRequestFrame(time => {
            frames.delete(id)
            callback(time)
        })
        frames.add(id)
        return id
    }
    globalThis.cancelAnimationFrame = id => {
        frames.delete(id)
        nativeCancelFrame(id)
    }
    // the first script error stops the view: no more frames, no more callbacks, one report
    const reportError = (error, fatal = true) => {
        if (halted) {return}
        if (fatal) {
            halted = true
            frames.forEach(nativeCancelFrame)
            frames.clear()
            observers.clear()
        }
        post({type: "error", message: error instanceof Error ? \`\${error.name}: \${error.message}\` : String(error)})
    }
    globalThis.addEventListener("error", event => reportError(event.error ?? event.message))
    globalThis.addEventListener("unhandledrejection", event => reportError(event.reason))
    globalThis.__openDAWViews = registry => {classes = registry}
    const observers = new Map()
    const subscribe = (key, observer) => {
        if (typeof observer !== "function") {throw new TypeError("subscribe expects a function")}
        const set = observers.get(key) ?? new Set()
        observers.set(key, set)
        set.add(observer)
        return Object.freeze({terminate: () => set.delete(observer)})
    }
    const notify = (key, value) => {
        if (halted) {return}
        const set = observers.get(key)
        if (set === undefined) {return}
        for (const observer of [...set]) {
            try {observer(value)} catch (error) {reportError(error)}
        }
    }
    const write = op => {
        if (ops !== null) {
            ops.push(op)
        } else {
            post({type: "edit", ops: [op]})
        }
    }
    const collect = procedure => {
        if (ops !== null) {
            procedure()
            return null
        }
        ops = []
        try {
            procedure()
        } catch (error) {
            ops = null
            throw error
        }
        const collected = ops
        ops = null
        return collected
    }
    const paramValues = new Map(config.params.map(({name, value}) => [name, value]))
    const paramSources = new Map(config.params.map(({name, sources}) => [name, Object.freeze([...sources])]))
    const params = Object.create(null)
    for (const {name, label} of config.params) {
        params[name] = Object.freeze({
            label,
            get value() {return paramValues.get(name)},
            get sources() {return paramSources.get(name)},
            subscribeSources: observer => subscribe(\`sources:\${name}\`, observer),
            set(value) {
                if (typeof value !== "number" || !Number.isFinite(value)) {throw new TypeError(\`'\${name}' expects a finite number\`)}
                paramValues.set(name, value)
                write({type: "param", name, value})
            },
            subscribe: observer => subscribe(\`param:\${name}\`, observer)
        })
    }
    const freezeRecords = records => Object.freeze(records.map(record => Object.freeze({...record})))
    const dataValues = new Map(config.collections.map(({name}) => [name, freezeRecords(config.data[name] ?? [])]))
    const checkValues = values => {
        if (typeof values !== "object" || values === null) {throw new TypeError("expects an object of field values")}
        for (const [field, value] of Object.entries(values)) {
            if (typeof value !== "number" || !Number.isFinite(value)) {throw new TypeError(\`'\${field}' expects a finite number\`)}
        }
        return {...values}
    }
    const checkIndex = (name, index, length) => {
        if (!Number.isInteger(index) || index < 0 || index >= length) {throw new RangeError(\`'\${name}' has no record \${index}\`)}
    }
    const data = Object.create(null)
    for (const {name, length} of config.buffers) {
        dataValues.set(name, Float32Array.from(config.data[name] ?? new Float32Array(length)))
        data[name] = Object.freeze({
            length,
            get(index) {return dataValues.get(name)[index]},
            toArray() {return dataValues.get(name).slice()},
            set(values, offset = 0) {
                if (!Number.isInteger(offset)) {throw new TypeError(\`'\${name}' expects an integer offset\`)}
                const numbers = Array.from(values, value => {
                    if (typeof value !== "number" || !Number.isFinite(value)) {throw new TypeError(\`'\${name}' expects finite numbers\`)}
                    return value
                })
                const current = dataValues.get(name)
                numbers.forEach((value, index) => {
                    const position = offset + index
                    if (position >= 0 && position < length) {current[position] = value}
                })
                write({type: "buffer-set", buffer: name, offset, values: numbers})
            },
            subscribe: observer => subscribe(\`data:\${name}\`, observer)
        })
    }
    for (const {name, fields} of config.collections) {
        const defaults = Object.fromEntries(fields.map(({label, defaultValue}) => [label, defaultValue]))
        const replace = records => dataValues.set(name, freezeRecords(records))
        data[name] = Object.freeze({
            get length() {return dataValues.get(name).length},
            get(index) {return dataValues.get(name)[index]},
            toArray() {return dataValues.get(name)},
            set(index, values) {
                const records = dataValues.get(name)
                checkIndex(name, index, records.length)
                const checked = checkValues(values)
                replace(records.map((record, position) => position === index ? {...record, ...checked} : record))
                write({type: "record-set", collection: name, index, values: checked})
            },
            insert(index, values = {}) {
                const records = dataValues.get(name)
                const position = Math.max(0, Math.min(records.length, Math.round(index)))
                const checked = checkValues(values)
                replace([...records.slice(0, position), {...defaults, ...checked}, ...records.slice(position)])
                write({type: "record-insert", collection: name, index: position, values: checked})
            },
            remove(index) {
                const records = dataValues.get(name)
                checkIndex(name, index, records.length)
                replace(records.filter((record, position) => position !== index))
                write({type: "record-remove", collection: name, index})
            },
            subscribe: observer => subscribe(\`data:\${name}\`, observer)
        })
    }
    const fft = (real, imag) => {
        const size = real.length
        for (let index = 1, swap = 0; index < size; index++) {
            let bit = size >> 1
            for (; swap & bit; bit >>= 1) {swap ^= bit}
            swap ^= bit
            if (index < swap) {
                [real[index], real[swap]] = [real[swap], real[index]];
                [imag[index], imag[swap]] = [imag[swap], imag[index]]
            }
        }
        for (let length = 2; length <= size; length <<= 1) {
            const angle = -2 * Math.PI / length
            for (let start = 0; start < size; start += length) {
                for (let offset = 0; offset < length >> 1; offset++) {
                    const cos = Math.cos(angle * offset), sin = Math.sin(angle * offset)
                    const even = start + offset, odd = even + (length >> 1)
                    const re = real[odd] * cos - imag[odd] * sin
                    const im = real[odd] * sin + imag[odd] * cos
                    real[odd] = real[even] - re
                    imag[odd] = imag[even] - im
                    real[even] += re
                    imag[even] += im
                }
            }
        }
    }
    const spectrumOf = (state, samples) => {
        const {real, imag, magnitudes} = state
        const size = real.length
        for (let index = 0; index < size; index++) {
            real[index] = (samples[index] ?? 0) * (0.5 - 0.5 * Math.cos(2 * Math.PI * index / (size - 1)))
            imag[index] = 0
        }
        fft(real, imag)
        for (let bin = 0; bin < magnitudes.length; bin++) {magnitudes[bin] = Math.hypot(real[bin], imag[bin]) * 4 / size}
        return magnitudes
    }
    const streamStates = new Map()
    const streams = Object.create(null)
    for (const {name, length, kind} of config.streams) {
        const key = \`stream:\${name}\`
        const isPowerOfTwo = length > 0 && (length & (length - 1)) === 0
        if (kind === "fft" && !isPowerOfTwo) {reportError(new Error(\`@stream \${name}: fft needs a power of two, got \${length}\`))}
        streamStates.set(name, kind === "fft"
            ? {kind, real: new Float32Array(length * 2), imag: new Float32Array(length * 2), magnitudes: new Float32Array(length)}
            : {kind})
        streams[name] = Object.freeze({
            length, kind,
            subscribe(observer) {
                const subscription = subscribe(key, observer)
                if (observers.get(key).size === 1) {post({type: "stream", action: "subscribe", name})}
                return Object.freeze({
                    terminate() {
                        subscription.terminate()
                        if (observers.get(key).size === 0) {post({type: "stream", action: "unsubscribe", name})}
                    }
                })
            }
        })
    }
    const attachedParams = new WeakMap()
    const enterValueElements = new WeakSet()
    const preview = Object.freeze({
        noteOn(pitch, velocity = 0.8) {post({type: "preview", on: true, pitch, velocity})},
        noteOff(pitch) {post({type: "preview", on: false, pitch})}
    })
    const host = Object.freeze({
        root: document.body,
        mode: config.mode,
        params: Object.freeze(params),
        data: Object.freeze(data),
        streams: Object.freeze(streams),
        preview,
        edit(procedure) {
            const collected = collect(procedure)
            if (collected !== null && collected.length > 0) {post({type: "edit", ops: collected})}
        },
        gesture() {
            let ended = false
            post({type: "gesture", phase: "begin"})
            return Object.freeze({
                edit(procedure) {
                    if (ended) {throw new Error("gesture has ended")}
                    const collected = collect(procedure)
                    if (collected !== null && collected.length > 0) {post({type: "gesture", phase: "edit", ops: collected})}
                },
                end() {
                    if (ended) {return}
                    ended = true
                    post({type: "gesture", phase: "end"})
                }
            })
        },
        send(message) {post({type: "send", message})},
        openWindow(name) {post({type: "window", action: "open", name: name ?? "View"})},
        closeWindow(name) {post({type: "window", action: "close", name: name ?? "View"})},
        attachParameter(element, name, options = {}) {
            if (!(element instanceof Element)) {throw new TypeError("attachParameter expects an element")}
            if (!paramValues.has(name)) {throw new Error(\`attachParameter: no @param '\${name}'\`)}
            attachedParams.set(element, name)
            if (options?.enterValue === true) {enterValueElements.add(element)} else {enterValueElements.delete(element)}
            return Object.freeze({
                terminate: () => {
                    if (attachedParams.get(element) === name) {
                        attachedParams.delete(element)
                        enterValueElements.delete(element)
                    }
                }
            })
        },
        color(name, opacity = 1) {
            const color = config.colors[name] ?? ""
            return opacity >= 1 ? color : color.replace(/^hsl\\((.*)\\)$/, (match, inner) => \`hsla(\${inner}, \${Math.max(0, opacity)})\`)
        }
    })
    globalThis.addEventListener("contextmenu", event => {
        event.preventDefault()
        event.stopImmediatePropagation()
        const target = event.composedPath().find(node => attachedParams.has(node))
        if (target !== undefined) {post({type: "param-menu", name: attachedParams.get(target), x: event.clientX, y: event.clientY})}
    }, {capture: true})
    // on macOS a Control+Click is the secondary click, it arrives as the primary button
    const isMacOS = navigator.userAgent.includes("Mac OS X")
    for (const kind of ["pointerdown", "pointerup", "mousedown", "mouseup", "click", "auxclick", "dblclick"]) {
        globalThis.addEventListener(kind, event => {
            if (event.button === 2 || (isMacOS && event.button === 0 && event.ctrlKey)) {event.stopImmediatePropagation()}
        }, {capture: true})
    }
    // a double press on an element attached with {enterValue: true} enters its value like on a knob, the script never sees the second press
    const press = {element: null, time: 0, swallowClick: false}
    globalThis.addEventListener("click", event => {
        if (!press.swallowClick) {return}
        press.swallowClick = false
        event.stopImmediatePropagation()
    }, {capture: true})
    globalThis.addEventListener("pointerdown", event => {
        if (event.button !== 0) {return}
        const target = event.composedPath().find(node => enterValueElements.has(node)) ?? null
        const now = performance.now()
        press.swallowClick = false
        if (target !== null && target === press.element && now - press.time < 200) {
            event.preventDefault()
            event.stopImmediatePropagation()
            press.element = null
            press.swallowClick = true
            const rect = target.getBoundingClientRect()
            post({type: "param-enter", name: attachedParams.get(target), x: rect.left, y: rect.top + rect.height / 2})
            return
        }
        press.element = target
        press.time = now
    }, {capture: true})
    for (const kind of ["keydown", "keyup"]) {
        globalThis.addEventListener(kind, event => {
            const tag = typeof event.target?.tagName === "string" ? event.target.tagName : ""
            if (!event.isTrusted || event.defaultPrevented || tag === "INPUT" || tag === "TEXTAREA" || event.target?.isContentEditable === true) {return}
            if (event.metaKey || event.ctrlKey) {event.preventDefault()}
            post({
                type: "key", kind, init: {
                    key: event.key, code: event.code, metaKey: event.metaKey, ctrlKey: event.ctrlKey,
                    shiftKey: event.shiftKey, altKey: event.altKey, repeat: event.repeat
                }
            })
        })
    }
    globalThis.addEventListener("wheel", event => {
        if (!event.isTrusted || event.defaultPrevented) {return}
        post({
            type: "wheel", init: {
                deltaX: event.deltaX, deltaY: event.deltaY, deltaMode: event.deltaMode, clientX: event.clientX, clientY: event.clientY,
                metaKey: event.metaKey, ctrlKey: event.ctrlKey, shiftKey: event.shiftKey, altKey: event.altKey
            }
        })
    })
    const receive = message => {
        if (message.type === "param") {
            paramValues.set(message.name, message.value)
            notify(\`param:\${message.name}\`, message.value)
        } else if (message.type === "param-sources") {
            if (!paramSources.has(message.name)) {return}
            paramSources.set(message.name, Object.freeze([...message.sources]))
            notify(\`sources:\${message.name}\`, paramSources.get(message.name))
        } else if (message.type === "data") {
            for (const [name, values] of Object.entries(message.data)) {
                if (!dataValues.has(name)) {continue}
                dataValues.set(name, values instanceof Float32Array ? values : freezeRecords(values))
                notify(\`data:\${name}\`, dataValues.get(name))
            }
        } else if (message.type === "stream") {
            const state = streamStates.get(message.name)
            if (state === undefined) {return}
            notify(\`stream:\${message.name}\`, state.kind === "fft" ? spectrumOf(state, message.values) : message.values)
        } else if (message.type === "terminate") {
            try {instance?.terminate?.()} catch (error) {reportError(error)}
        }
    }
    const start = async ({fonts}) => {
        for (const {weight, bytes} of fonts) {
            const face = new FontFace("Rubik", bytes, {weight: String(weight)})
            try {document.fonts.add(await face.load())} catch (error) {reportError(error, false)}
        }
        const ViewClass = classes?.[config.className]
        if (typeof ViewClass !== "function") {
            reportError(new Error(\`No class '\${config.className}' for its @\${config.mode === "window" ? "window" : "view"} line\`))
            return
        }
        try {instance = new ViewClass(host)} catch (error) {reportError(error)}
        requestAnimationFrame(() => requestAnimationFrame(() => post({type: "ready"})))
    }
    globalThis.addEventListener("message", event => {
        if (port !== null || event.source !== parent || event.ports.length !== 1) {return}
        port = event.ports[0]
        port.onmessage = ({data}) => receive(data)
        queued.splice(0).forEach(message => port.postMessage(message))
        start(event.data).catch(reportError)
    })
})()
`,bt=4096,gt="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:",te=u=>typeof u=="object"&&u!==null,je=()=>({...Object.fromEntries(Object.entries(I).map(([u,o])=>[u,String(o)])),displayStroke:xe.strokeStyle(1),displayFill:xe.fillStyle(),displayGrid:xe.gridStyle(1)}),vt=()=>Object.entries(je()).map(([u,o])=>`--color-${u.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`)}: ${o};`).join(" "),Pe=u=>u.replace(/<\/(script)/gi,"<\\/$1"),yt=(u,o)=>`<!doctype html>
<html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${gt}">
<style>:root { color-scheme: dark; ${vt()} }
html, body { margin: 0; width: 100%; height: 100%; overflow: hidden; background: transparent }
body { font-family: Rubik, sans-serif; font-size: 11px; color: var(--color-gray) }</style></head>
<body><script>globalThis.__openDAWConfig = ${JSON.stringify(u).replace(/</g,"\\u003c")}<\/script>
<script>${Pe(ft)}<\/script>
<script>${Pe(o)}<\/script></body></html>`,wt=({lifecycle:u,editing:o,userCode:a,className:b,mode:f,sampleRate:g,params:p,records:w,collections:d,buffers:i,bufferDeclarations:v,streams:O,receiver:x,address:C,onPreview:S,onSend:E,onError:D,onWindow:W,parameterMenu:R})=>{const F=new Map(O.map(e=>[e.name,e])),q=new Map(p.map(({name:e,parameter:t})=>[e,t])),P={port:null,gesture:!1},V=e=>P.port?.postMessage(e),se=new Map,H=e=>Array.from(se.get(e)?.keys()??[]);u.ownAll(...p.map(({name:e,parameter:t})=>{const n=new Map;se.set(e,n);const s=(c,h)=>{const k=(n.get(c)??0)+h;k>0?n.set(c,k):n.delete(c),V({type:"param-sources",name:e,sources:H(e)})};return t.catchupAndSubscribeControlSources({onControlSourceAdd:c=>s(c,1),onControlSourceRemove:c=>s(c,-1)})}));const ie=new Map(d.map(e=>[e.name,e])),z=new Map(v.map(e=>[e.name,e])),$=()=>({...m(w)?Object.fromEntries(d.map(e=>[e.name,ee.read(w,e)])):{},...m(i)?Object.fromEntries(v.map(e=>[e.name,we.read(i,e)])):{}}),le={className:b,mode:f,sampleRate:g,colors:je(),params:p.map(({name:e,parameter:t})=>({name:e,label:t.name,value:t.getControlledValue(),sources:H(e)})),collections:d.map(({name:e,fields:t})=>({name:e,fields:t.map(({label:n,defaultValue:s})=>({label:n,defaultValue:s}))})),streams:O.map(({name:e,length:t,kind:n})=>({name:e,length:t,kind:n})),buffers:v.map(({name:e,length:t})=>({name:e,length:t})),data:Object.fromEntries(Object.entries($()).map(([e,t])=>[e,t instanceof Float32Array?Array.from(t):t]))},y=l("iframe",{className:"script-view",sandbox:"allow-scripts"}),Y=yt(le,Te.wrapView(a)),X={expected:!0};y.srcdoc=Y;const J=u.own(new ae),G={parameter:void 0},he=(e,t,n)=>{const s=We.get(y).flyout,c=y.getBoundingClientRect(),h=s.getBoundingClientRect(),k=e.getPrintValue(),M=Promise.withResolvers();M.promise.then(ve=>{o.modify(()=>e.setPrintValue(ve)),o.mark()},Ee),s.appendChild(l(qe,{position:{x:c.left-h.left+t,y:c.top-h.top+n},value:k.value,unit:k.unit,numeric:!0,resolvers:M}))},N=new Map,U=new Set,fe=()=>{U.forEach(e=>S(!1,e,0)),U.clear()},be=()=>{N.forEach(e=>e.terminate()),N.clear()},ce=e=>te(e)?Object.fromEntries(Object.entries(e).filter(t=>typeof t[1]=="number")):{},ge=e=>{if(e.type==="param"&&typeof e.name=="string"){const s=q.get(e.name);if(!m(s)||typeof e.value!="number"||!Number.isFinite(e.value))return;s.setUnitValue(s.valueMapping.x(e.value));return}if(e.type==="buffer-set"&&m(i)&&typeof e.buffer=="string"&&Array.isArray(e.values)&&typeof e.offset=="number"&&Number.isInteger(e.offset)){const s=z.get(e.buffer);m(s)&&we.write(i,s,e.offset,e.values.map(c=>typeof c=="number"?c:0));return}if(!m(w)||typeof e.collection!="string")return;const t=ie.get(e.collection),n=e.index;!m(t)||typeof n!="number"||!Number.isInteger(n)||(e.type==="record-set"?ee.set(w,t,n,ce(e.values)):e.type==="record-insert"?ee.insert(w,t,n,ce(e.values)):e.type==="record-remove"&&ee.remove(w,t,n))},de=e=>{for(const t of e)te(t)&&ge(t)},K=()=>{P.gesture&&(P.gesture=!1,o.mark())},B=e=>{if(te(e)){if(e.type==="edit"&&Array.isArray(e.ops)){const t=e.ops;o.modify(()=>de(t))}else if(e.type==="gesture")if(e.phase==="begin")K(),o.mark(),P.gesture=!0;else if(e.phase==="edit"&&P.gesture&&Array.isArray(e.ops)){const t=e.ops;o.modify(()=>de(t),!1)}else e.phase==="end"&&K();else if(e.type==="key"&&(e.kind==="keydown"||e.kind==="keyup")&&te(e.init)&&y.ownerDocument.activeElement===y){const{key:t,code:n,metaKey:s,ctrlKey:c,shiftKey:h,altKey:k,repeat:M}=e.init;globalThis.dispatchEvent(new KeyboardEvent(e.kind,{key:String(t),code:String(n),metaKey:s===!0,ctrlKey:c===!0,shiftKey:h===!0,altKey:k===!0,repeat:M===!0}))}else if(e.type==="wheel"&&te(e.init)){const{deltaX:t,deltaY:n,deltaMode:s,clientX:c,clientY:h,metaKey:k,ctrlKey:M,shiftKey:ve,altKey:Fe}=e.init,Q=ye=>typeof ye=="number"&&Number.isFinite(ye)?ye:0,Ve=y.getBoundingClientRect();y.dispatchEvent(new WheelEvent("wheel",{bubbles:!0,cancelable:!0,deltaX:Q(t),deltaY:Q(n),deltaMode:Q(s),clientX:Ve.left+Q(c),clientY:Ve.top+Q(h),metaKey:k===!0,ctrlKey:M===!0,shiftKey:ve===!0,altKey:Fe===!0}))}else if(e.type==="error"&&typeof e.message=="string")D(e.message.slice(0,4096));else if(e.type==="stream"&&typeof e.name=="string"){const t=F.get(e.name),n=e.name;if(!m(t))return;e.action==="subscribe"&&!N.has(n)?N.set(n,x.subscribeFloats(C.append(bt+t.index),s=>V({type:"stream",name:n,values:s.slice()}))):e.action==="unsubscribe"&&(N.get(n)?.terminate(),N.delete(n))}else if(e.type==="ready")y.dataset.ready="true";else if(e.type==="send")E(e.message);else if(e.type==="preview"&&typeof e.pitch=="number"&&Number.isInteger(e.pitch)&&e.pitch>=0&&e.pitch<=127)if(e.on===!0){const t=typeof e.velocity=="number"&&Number.isFinite(e.velocity)?Math.min(1,Math.max(0,e.velocity)):.8;U.has(e.pitch)&&S(!1,e.pitch,0),U.add(e.pitch),S(!0,e.pitch,t)}else U.delete(e.pitch)&&S(!1,e.pitch,0);else if(e.type==="window"&&(e.action==="open"||e.action==="close")&&typeof e.name=="string")W(e.action,e.name);else if(e.type==="param-enter"&&typeof e.name=="string"&&typeof e.x=="number"&&typeof e.y=="number"){const t=q.get(e.name);m(t)&&he(t,e.x,e.y)}else if(e.type==="param-menu"&&typeof e.name=="string"&&typeof e.x=="number"&&typeof e.y=="number"){if(G.parameter=q.get(e.name),!m(G.parameter))return;const t=y.getBoundingClientRect();y.dispatchEvent(new MouseEvent("contextmenu",{bubbles:!0,cancelable:!0,clientX:t.left+e.x,clientY:t.top+e.y}))}}},j=()=>{J.terminate(),K();const e=y.contentWindow;if(!m(e))return;delete y.dataset.ready;const t=new MessageChannel;P.port=t.port1,t.port1.onmessage=n=>B(n.data),J.ownAll(...p.map(({name:n,parameter:s})=>s.subscribe(()=>V({type:"param",name:n,value:s.getControlledValue()}))),m(w)&&d.length>0?ee.observe(w,()=>V({type:"data",data:$()})):re.Empty,m(i)&&v.length>0?we.observe(i,()=>V({type:"data",data:$()})):re.Empty,re.create(()=>{V({type:"terminate"}),t.port1.close(),P.port=null,be(),fe()})),p.forEach(({name:n,parameter:s})=>{V({type:"param",name:n,value:s.getControlledValue()}),V({type:"param-sources",name:n,sources:H(n)})}),(d.length>0||v.length>0)&&V({type:"data",data:$()}),De.load().then(n=>e.postMessage({fonts:n},"*",[t.port2])).catch(()=>e.postMessage({fonts:[]},"*",[t.port2]))},r=()=>{if(!X.expected){J.terminate(),K(),X.expected=!0,y.srcdoc=Y;return}X.expected=!1,j()};return u.ownAll(ct.subscribe(y,"load",r),Le.subscribe(y,e=>{const t=G.parameter;G.parameter=void 0,m(t)&&e.addItems(...R(t))}),re.create(K)),y},pe=u=>{const o=Ne(u);return o.status==="success"?o.value:[]};var me;(u=>{u.createFrame=({lifecycle:o,service:a,adapter:b,userCode:f,className:g,mode:p,onError:w})=>{const{project:d}=a,{box:i}=b,v=i.code.getValue(),O=i.parameters.pointerHub.incoming().flatMap(({box:x})=>{const C=oe(x,Re),S=b.parameters.parameters().find(E=>E.address.equals(C.value.address));return m(S)?[{name:C.label.getValue(),parameter:S}]:[]});return wt({lifecycle:o,editing:d.editing,userCode:f(),className:g,mode:p,sampleRate:a.audioContext.sampleRate,params:O,records:i.records,collections:pe(()=>Z.parseCollections(v)),buffers:i.buffers,bufferDeclarations:pe(()=>Z.parseBuffers(v)),streams:pe(()=>Z.parseStreams(v)),receiver:d.liveStreamReceiver,address:b.address,onPreview:(x,C,S)=>{const E=b.deviceHost().audioUnitBoxAdapter().box.address.uuid;d.engine.noteSignal(x?Me.on(E,C,S):Me.off(E,C))},onSend:x=>d.engine.scriptMessage(i.address.uuid,x),onError:w,onWindow:(x,C)=>x==="open"?L.open(a,b,f,C):L.close(b,C),parameterMenu:x=>Xe(d.editing,d.midiLearning,b.deviceHost().audioUnitBoxAdapter().tracks,x)})}})(me||(me={}));var L;(u=>{const o=new Map,a=new Map,b=(g,p)=>`${A.toString(g.uuid)}:${p}`,f=(g,p)=>pe(()=>Z.parseWindows(g.box.code.getValue())).find(w=>w.className===p);u.isOpen=(g,p)=>o.has(b(g,p)),u.close=(g,p)=>o.get(b(g,p))?.close(),u.open=(g,p,w,d)=>{const i=b(p,d),v=o.get(i);if(m(v)){v.toFront();return}const O=f(p,d);if(!m(O)){Ae.notify({message:`No '// @window ${d}' declared`,icon:"Warning"});return}const x=new ae,C=x.own(new ae),S=l("div",{style:{width:"100%",height:"100%"}}),E=()=>{C.terminate();const F=me.createFrame({lifecycle:C,service:g,adapter:p,userCode:w,className:d,mode:"window",onError:q=>Ae.notify({message:`${d}: ${q}`,icon:"Warning"})});F.style.cssText="border: none; width: 100%; height: 100%; display: block",S.replaceChildren(F)},D={pending:!1},W=a.get(i)??{width:O.width,height:O.height},R=He({title:`${p.labelField.getValue()} ${d}`,icon:T.Code,width:W.width,height:W.height,resizable:!0,onClose:()=>x.terminate()},S);x.ownAll(R.size.subscribe(F=>a.set(i,F.getValue())),p.box.code.subscribe(()=>{D.pending||(D.pending=!0,queueMicrotask(()=>{D.pending=!1,o.has(i)&&(m(f(p,d))?E():R.close())}))}),p.box.subscribeDeletion(()=>R.close()),g.projectProfileService.subscribe(()=>R.close()),{terminate:()=>o.delete(i)}),o.set(i,R),E()}})(L||(L={}));const xt=$e.adoptStyleSheet(ut,"ScriptDeviceEditor"),kt=(u,o)=>new class{getValue(){return o.getControlledValue()>=.5}setValue(a){u.modify(()=>o.setValue(a?1:0))}subscribe(a){return o.subscribe(()=>a(this))}catchupAndSubscribe(a){return o.catchupAndSubscribe(()=>a(this))}},_={replaced:new Set,opening:new Set},ke=new Set,Vt=({lifecycle:u,service:o,adapter:a,deviceHost:b,config:f})=>{const{project:g}=o,{editing:p,midiLearning:w}=g,d=Te.create(f.compiler),i=a.box,v=i.code.getValue(),O=v.length>0?d.stripHeader(v):f.defaultCode,x=async r=>{const e=await Oe.tryCatch(d.compile(o.audioContext,p,i,r));if(e.status==="rejected")throw z.classList.remove("hidden"),z.title=String(e.error),e.error},C=async r=>{const e=A.generate(),t=A.toString(a.uuid),n=A.toString(e);_.replaced.add(t),_.opening.add(n);const s=await Oe.tryCatch(d.replace(o.audioContext,p,i,r,()=>f.renew(i,e)));if(s.status==="rejected")throw _.replaced.delete(t),_.opening.delete(n),s.error};if(v.length>0)d.load(o.audioContext,i).finally(Ee);else if(!ke.has(A.toString(a.uuid))){const r=A.toString(a.uuid);ke.add(r),d.compile(o.audioContext,p,i,O,!0).finally(()=>ke.delete(r))}const S=()=>o.activeCodeEditor.map(r=>r.type==="script"&&A.equals(r.handler.uuid,a.uuid)).unwrapOrElse(!1),E=()=>o.visibleCodeEditor.map(r=>r.type==="script"&&A.equals(r.handler.uuid,a.uuid)).unwrapOrElse(!1),D=()=>{o.visibleCodeEditor.map(e=>e.type==="composite").unwrapOrElse(!1)&&b.asCompositeCell().ifSome(e=>g.userEditingManager.audioUnit.edit(e.box))},W=()=>{D(),o.openCodeEditor({type:"script",returnTo:dt.None,handler:{uuid:a.uuid,name:a.labelField,compile:x,loadExample:C,subscribeErrors:r=>o.engine.subscribeDeviceMessage(A.toString(a.uuid),r),subscribeCode:r=>i.code.subscribe(e=>r(d.stripHeader(e.getValue())))},initialCode:d.stripHeader(i.code.getValue())||f.defaultCode,previousScreen:o.layout.screen.getValue(),communityTarget:f.communityTarget,starterPrompt:f.starterPrompt,entryPoints:f.entryPoints})},R=()=>{E()?o.closeCodeEditor():W()},F=r=>{const e=I[r];return m(e)?e:I.dark},q=(r,e)=>{if(!m(r)||r.label.length===0)return e;const t=r.label;if(e.length<=t.length||e.substring(0,t.length).toLowerCase()!==t.toLowerCase())return e;const n=e.substring(t.length);return n.charAt(0)!==n.charAt(0).toUpperCase()?e:n},P=new Ue(T.Code),V=()=>P.setValue(E()?T.CodeClose:T.Code),se=l(Qe,{lifecycle:u,onClick:R,appearance:{tooltip:"Toggle Code Editor",cursor:"pointer"},style:{fontSize:"14px"}},l(Je,{lifecycle:u,symbol:P}));let H="";const ie=r=>{H=r,z.classList.remove("hidden"),z.title=r},z=l("div",{className:"error hidden",onclick:()=>Ye.info({headline:"Script Error",message:H,buttons:[{text:"Copy to Clipboard",onClick:r=>Ge.writeText(H).then(()=>_e.get(z).toast("Error message copied to clipboard",T.Copy)).finally(()=>r.close())}]})},l(ne,{symbol:T.Bug})),$=l("div",{className:xt}),le=u.own(new ae),y=new Map,Y=new Map,X=new Map,J=(r,e,t)=>{const n=y.get(e.label);if(!m(n))return l("div",null);const s=a.parameters.parameters().find(k=>k.address.equals(n.value.address));if(!m(s))return l("div",null);const c=a.deviceHost().audioUnitBoxAdapter().tracks,h=q(t,e.label);return e.mapping==="bool"?l(st,{lifecycle:r,editing:p,midiLearning:w,tracks:c,parameter:s},l(Ce,{ems:Se,color:I.cream},l("h5",null,h),l(at,{lifecycle:r,model:kt(p,s),style:{marginTop:"0.25em"},appearance:{color:I.cream,activeColor:I.blue,framed:!0,cursor:"pointer"}},l(ne,{symbol:T.Checkbox})))):it.createKnob({lifecycle:r,editing:p,midiLearning:w,adapter:a,parameter:s,label:h})},G=(r,e)=>{const t=Y.get(e.label);if(!m(t))return l("div",null);const n=l("span",{className:"sample-name"}),s=l("div",{className:"sample-drop"},l(ne,{symbol:T.Waveform})),c=new ot(o,{isAttached:()=>t.isAttached(),hasSample:()=>t.file.nonEmpty(),replace:h=>h.match({none:()=>t.file.targetVertex.ifSome(({box:k})=>{const M=k.pointerHub.size()===1;t.file.defer(),M&&k.delete()}),some:()=>lt.changePointer(t.file,h)})});return r.ownAll(t.file.catchupAndSubscribe(h=>h.targetVertex.match({none:()=>{s.removeAttribute("sample"),n.textContent=""},some:({box:k})=>{const M=oe(k,rt).fileName.getValue();s.setAttribute("sample",M),n.textContent=M}})),c.configureBrowseClick(s),c.configureContextMenu(s),c.configureDrop(s)),l(Ce,{ems:Se,color:I.cream},l("h5",null,e.label),s,n)},he=(r,e)=>{const t=X.get(e.label);return m(t)?l(ht,{lifecycle:r,editing:p,rootBoxAdapter:g.rootBoxAdapter,sideChain:t.source,deviceHost:b,label:e.label}):l("div",null)},N=(r,{column:e,row:t,columns:n,rows:s})=>(r.style.gridColumn=`${e} / span ${n}`,r.style.gridRow=`${t} / span ${s}`,r),U=(r,e)=>{const t=ue.visibleArea(e);if(!m(t))return null;const n=me.createFrame({lifecycle:r,service:o,adapter:a,userCode:()=>d.stripHeader(i.code.getValue()),className:e.className,mode:"inline",onError:ie});return n.classList.toggle("overflow",ue.overflows(e)),N(n,t)},fe=(r,e,t)=>{const n=l("div",{className:"controls"}),s=[];for(const c of e.items)switch(c.type){case"param":c.declaration.omitDefaultUi!==!0&&n.appendChild(J(r,c.declaration,e.group));break;case"sample":n.appendChild(G(r,c.declaration));break;case"sidechain":n.appendChild(he(r,c.declaration));break;case"view":{const h=U(r,c.declaration);m(h)&&n.appendChild(h),s.push(c.declaration);break}}for(const{area:c}of ue.overlaps(s)){const h=ue.visibleArea(c);m(h)&&n.appendChild(N(l("div",{className:"view-overlap"}),h))}if(m(e.group)){const c=F(e.group.color);n.style.backgroundColor=c.opacity(.03).toString();const h=l("div",{className:"group"},l("div",{className:"group-header",style:{backgroundColor:c.opacity(.33).toString()}},l("span",null,e.group.label)),n);t.appendChild(h)}else t.appendChild(n)},be=()=>{le.terminate(),$.replaceChildren();const r=Z.parseGroups(i.code.getValue()),e=new ae;r.length===0&&$.appendChild(l("div",{className:"controls empty"},l("div",{className:"hint"},"Click ",l(ne,{symbol:T.Code,style:{color:nt(a.type).toString()}})," to edit the script")));for(const t of r)fe(e,t,$);le.own(e)},ce=()=>{y.clear();for(const r of i.parameters.pointerHub.incoming()){const e=oe(r.box,Re);y.set(e.label.getValue(),e)}},ge=()=>{Y.clear();for(const r of i.samples.pointerHub.incoming()){const e=oe(r.box,et);Y.set(e.label.getValue(),e)}},de=()=>{X.clear();for(const r of a.sideChains?.pointerHub.incoming()??[]){const e=oe(r.box,tt);X.set(e.label.getValue(),e)}},K=()=>{ce(),ge(),de(),be()},B={pending:!1,alive:!0},j=()=>{B.pending||(B.pending=!0,queueMicrotask(()=>{B.pending=!1,B.alive&&K()}))};return u.ownAll(o.engine.subscribeDeviceMessage(A.toString(a.uuid),ie),re.create(()=>B.alive=!1),{terminate:()=>{const r=_.replaced.delete(A.toString(a.uuid));S()&&!r&&o.closeCodeEditor()}},a.codeChanged.subscribe(()=>{d.load(o.audioContext,i).finally(Ee)}),o.activeCodeEditor.catchupAndSubscribe(V),o.layout.screen.subscribe(V),i.parameters.pointerHub.subscribe({onAdded:j,onRemoved:j}),i.samples.pointerHub.subscribe({onAdded:j,onRemoved:j}),i.code.subscribe(j),i.code.subscribe(()=>{z.classList.add("hidden"),z.title=""})),m(a.sideChains)&&u.own(a.sideChains.pointerHub.subscribe({onAdded:j,onRemoved:j})),K(),_.opening.delete(A.toString(a.uuid))&&queueMicrotask(()=>{B.alive&&!S()&&W()}),l(Ze,{lifecycle:u,service:o,adapter:a,populateMenu:r=>{f.populateMenu(r,o,b,a);const e=Ne(()=>Z.parseWindows(i.code.getValue()));e.status!=="failure"&&e.value.forEach(({className:t},n)=>r.addMenuItem(ze.default({label:`${t} Window`,checked:L.isOpen(a,t),separatorBefore:n===0}).setTriggerProcedure(()=>L.isOpen(a,t)?L.close(a,t):L.open(o,a,()=>d.stripHeader(i.code.getValue()),t))))},populateControls:()=>$,populateHeader:()=>[z,se],populateMeter:()=>f.populateMeter({lifecycle:u,service:o,adapter:a}),icon:f.icon})};export{Vt as S,Et as v};
//# sourceMappingURL=ScriptDeviceEditor.ef5859a6-b865-4177-87ac-8b8626b5d4bc.js.map
