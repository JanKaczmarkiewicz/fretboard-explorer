import { useState } from "react";
import { SCALES, getNotes, SOLMISATION, colors, TUNING, RELATION } from "./music";
import { arr, random } from "./utils";

const CAGED = "CAGED".split("")
const BARS = arr(16);

enum NoteDisplay {
    Solmisation,
    Number,
    Note,
}

const NOTE_WIDTH = 40;
const NOTE_HEIGHT = 24;
const NOTE_GAP_HORIZONTAL = 16;
const NOTE_GAP_VERTICAL = 10;

const PentatonicBox = ({ kind, x: xIndex, y: yIndex, tilted = false
}: { kind: 1 | 2 | 3 | 4 | 5, x: number, y: number, tilted?: boolean }) => {
    const { x, y } = {
        x: xIndex * (NOTE_WIDTH + NOTE_GAP_HORIZONTAL),
        y: yIndex * (NOTE_HEIGHT + NOTE_GAP_VERTICAL)
    }

    const style = {
        stroke: "#deb887", fill: "none", strokeWidth: "1", strokeDasharray: "5,5"
    }

    const height2 = NOTE_HEIGHT * 2 + NOTE_GAP_VERTICAL - NOTE_HEIGHT;
    const width2 = NOTE_WIDTH * 2 + NOTE_GAP_HORIZONTAL * 1 - NOTE_WIDTH;
    const width3 = NOTE_WIDTH * 3 + NOTE_GAP_HORIZONTAL * 2 - NOTE_WIDTH;
    const width4 = NOTE_WIDTH * 4 + NOTE_GAP_HORIZONTAL * 3 - NOTE_WIDTH;

    if (tilted) {
        if (kind === 1) {
            let up = { x1: x + NOTE_WIDTH / 2, y1: y + NOTE_HEIGHT / 2, x2: x + NOTE_WIDTH / 2 + width3, y2: y + NOTE_HEIGHT / 2 }
            let down = { x1: x + NOTE_WIDTH / 2 - (NOTE_WIDTH + NOTE_GAP_HORIZONTAL), y1: y + NOTE_HEIGHT / 2 + height2, x2: x + NOTE_WIDTH / 2 + width3, y2: y + NOTE_HEIGHT / 2 + height2 }

            return <>
                <text x={Math.min(up.x1, down.x1) + (Math.max(up.x2, down.x2) - Math.min(up.x1, down.x1)) / 2 + 15} y={y + NOTE_HEIGHT + NOTE_GAP_VERTICAL} fill="white">{kind}</text>

                <line {...up} {...style} />
                <line {...down} {...style} />
                <line x1={up.x1} y1={up.y1} x2={down.x1} y2={down.y1} {...style} />
                <line x1={up.x2} y1={up.y2} x2={down.x2} y2={down.y2} {...style} />
            </>
        } else if (kind === 2) {
            let up = { x1: x + NOTE_WIDTH / 2, y1: y + NOTE_HEIGHT / 2, x2: x + NOTE_WIDTH / 2 + width4, y2: y + NOTE_HEIGHT / 2 }
            let down = { x1: x + NOTE_WIDTH / 2, y1: y + NOTE_HEIGHT / 2 + height2, x2: x + NOTE_WIDTH / 2 + width3, y2: y + NOTE_HEIGHT / 2 + height2 }

            return <>
                <text x={Math.min(up.x1, down.x1) + (Math.max(up.x2, down.x2) - Math.min(up.x1, down.x1)) / 2 - 15} y={y + NOTE_HEIGHT + NOTE_GAP_VERTICAL} fill="white">{kind}</text>

                <line {...up} {...style} />
                <line {...down} {...style} />
                <line x1={up.x1} y1={up.y1} x2={down.x1} y2={down.y1} {...style} />
                <line x1={up.x2} y1={up.y2} x2={down.x2} y2={down.y2} {...style} />
            </>
        }
        else if (kind === 3 || kind === 5) {
            let up = { x1: x + NOTE_WIDTH / 2, y1: y + NOTE_HEIGHT / 2, x2: x + NOTE_WIDTH / 2 + width3, y2: y + NOTE_HEIGHT / 2 }
            let down = { x1: x + NOTE_WIDTH / 2 - (NOTE_WIDTH + NOTE_GAP_HORIZONTAL), y1: y + NOTE_HEIGHT / 2 + height2, x2: x + NOTE_WIDTH / 2 + width2, y2: y + NOTE_HEIGHT / 2 + height2 }

            return <>
                <text x={Math.min(up.x1, down.x1) + (Math.max(up.x2, down.x2) - Math.min(up.x1, down.x1)) / 2} y={y + NOTE_HEIGHT + NOTE_GAP_VERTICAL} fill="white">{kind}</text>

                <line {...up} {...style} />
                <line {...down} {...style} />
                <line x1={up.x1} y1={up.y1} x2={down.x1} y2={down.y1} {...style} />
                <line x1={up.x2} y1={up.y2} x2={down.x2} y2={down.y2} {...style} />
            </>
        }
        else if (kind === 4) {
            let up = { x1: x + NOTE_WIDTH / 2, y1: y + NOTE_HEIGHT / 2, x2: x + NOTE_WIDTH / 2 + width4, y2: y + NOTE_HEIGHT / 2 }
            let down = { x1: x + NOTE_WIDTH / 2 - (NOTE_WIDTH + NOTE_GAP_HORIZONTAL), y1: y + NOTE_HEIGHT / 2 + height2, x2: x + NOTE_WIDTH / 2 + width3, y2: y + NOTE_HEIGHT / 2 + height2 }

            return <>

                <text x={Math.min(up.x1, down.x1) + (Math.max(up.x2, down.x2) - Math.min(up.x1, down.x1)) / 2} y={y + NOTE_HEIGHT + NOTE_GAP_VERTICAL} fill="white">{kind}</text>

                <line {...up} {...style} />
                <line {...down} {...style} />
                <line x1={up.x1} y1={up.y1} x2={down.x1} y2={down.y1} {...style} />
                <line x1={up.x2} y1={up.y2} x2={down.x2} y2={down.y2} {...style} />
            </>
        }


    } else {
        if (kind === 1) {
            let up = { x1: x + NOTE_WIDTH / 2, y1: y + NOTE_HEIGHT / 2, x2: x + NOTE_WIDTH / 2 + width3, y2: y + NOTE_HEIGHT / 2 }
            let down = { x1: x + NOTE_WIDTH / 2, y1: y + NOTE_HEIGHT / 2 + height2, x2: x + NOTE_WIDTH / 2 + width4, y2: y + NOTE_HEIGHT / 2 + height2 }

            return <>
                <text x={Math.min(up.x1, down.x1) + (Math.max(up.x2, down.x2) - Math.min(up.x1, down.x1)) / 2 - 15} y={y + NOTE_HEIGHT + NOTE_GAP_VERTICAL} fill="white">{kind}</text>

                <line {...up} {...style} />
                <line {...down} {...style} />
                <line x1={up.x1} y1={up.y1} x2={down.x1} y2={down.y1} {...style} />
                <line x1={up.x2} y1={up.y2} x2={down.x2} y2={down.y2} {...style} />
            </>
        } else if (kind === 2) {
            let up = { x1: x + NOTE_WIDTH / 2, y1: y + NOTE_HEIGHT / 2, x2: x + NOTE_WIDTH / 2 + width4, y2: y + NOTE_HEIGHT / 2 }
            let down = { x1: x + NOTE_WIDTH / 2 + (NOTE_WIDTH + NOTE_GAP_HORIZONTAL), y1: y + NOTE_HEIGHT / 2 + height2, x2: x + NOTE_WIDTH / 2 + width4, y2: y + NOTE_HEIGHT / 2 + height2 }

            return <>
                <text x={Math.min(up.x1, down.x1) + (Math.max(up.x2, down.x2) - Math.min(up.x1, down.x1)) / 2 + 15} y={y + NOTE_HEIGHT + NOTE_GAP_VERTICAL} fill="white">{kind}</text>

                <line {...up} {...style} />
                <line {...down} {...style} />
                <line x1={up.x1} y1={up.y1} x2={down.x1} y2={down.y1} {...style} />
                <line x1={up.x2} y1={up.y2} x2={down.x2} y2={down.y2} {...style} />
            </>
        }
        else if (kind === 3 || kind === 5) {
            return <>
                <text x={x + NOTE_WIDTH / 2 + width3 / 2} y={y + NOTE_HEIGHT + NOTE_GAP_VERTICAL} fill="white">{kind}</text>
                <rect x={x + NOTE_WIDTH / 2} y={y + NOTE_HEIGHT / 2} width={width3} height={height2} {...style} />
            </>
        }
        else if (kind === 4) {
            return <>
                <text x={x + NOTE_WIDTH / 2 + width4 / 2} y={y + NOTE_HEIGHT + NOTE_GAP_VERTICAL} fill="white">{kind}</text>
                <rect x={x + NOTE_WIDTH / 2} y={y + NOTE_HEIGHT / 2} width={width4} height={height2} {...style} />
            </>
        }

    }

    return <></>
}

const minorPentatonicBoxes = [4, 5, 1, 2, 3] as const;
const majorPentatonicBoxes = [5, 1, 2, 3, 4] as const;

const getBoxesKind = (scale: keyof typeof SCALES) => ({
    "major pentatonic": [SCALES["major pentatonic"], majorPentatonicBoxes] as const,
    "minor pentatonic": [SCALES["minor pentatonic"], minorPentatonicBoxes] as const,
    minor: [SCALES["minor pentatonic"], minorPentatonicBoxes] as const,
    major: [SCALES["major pentatonic"], majorPentatonicBoxes] as const,
})[scale]


const Key = ({ rootNote }: { rootNote: number }) => {
    const [selectedChordIndex, setSelectedChordIndex] = useState<number | undefined>();
    const [noteDisplay, setNoteDisplay] = useState(NoteDisplay.Note)
    const [scaleName, setScaleName] = useState<keyof typeof SCALES>("major")
    const [tuning, setTuning] = useState<keyof typeof TUNING>("standard E")

    const chordIndexes = typeof selectedChordIndex === "number" ? [0, 2, 4].map((mod) =>
        (selectedChordIndex + mod) % SCALES[scaleName].length
    )
        : undefined;

    const barsIndications = <div className='barNumContainer' style={{ display: "flex", gap: "16px" }}>
        {BARS.map((key) => <div key={key} style={{
            width: 40,
            height: 40,
            alignItems: "center", justifyContent: "center", display: "flex"
        }}>
        </div>)}
    </div>

    const notes = getNotes(rootNote, scaleName);
    const [caged, setCaged] = useState<undefined | string[]>()

    const [pentatonicScale, boxesKind] = getBoxesKind(scaleName);

    const boxes = boxesKind && TUNING[tuning].slice(0, -1).flatMap((s, y) => BARS.map((index, x) => {
        const noteIndex = (s + index) % notes.length;
        const i = (notes.length + noteIndex - rootNote) % notes.length;
        const scale_index = pentatonicScale.indexOf(i);
        return { x, y, kind: boxesKind[scale_index], tilted: y === 1 }
    }))

    return <>
        <audio autoPlay loop src={`/drone/${notes[rootNote]}.mp3`}></audio>

        <div style={{ display: "flex", gap: "20px", alignItems: "center", height: 44 }}>
            <h3>{notes[rootNote]}</h3>

            <select id="scale" onChange={e => { setScaleName(e.target.value as unknown as typeof scaleName) }}>
                {Object.keys(SCALES).map(key => <option key={key} value={key}>{key}</option>)}
            </select>

            <select id="tuning" onChange={e => { setTuning(e.target.value as unknown as typeof tuning) }}>
                {Object.keys(TUNING).map(key => <option key={key} value={key}>{key}</option>)}
            </select>

            <select id="note-display" onChange={e => { setNoteDisplay(e.target.value as unknown as NoteDisplay) }}>
                <option value={NoteDisplay.Note}>A</option>
                <option value={NoteDisplay.Number}>1</option>
                <option value={NoteDisplay.Solmisation}>do</option>
            </select>
        </div>

        <div style={{ display: "flex", gap: "20px", alignItems: "center", height: 44 }}>
            {SCALES[scaleName].map((m, index) => <div key={m} style={{ display: "flex", gap: "5px", alignItems: "center", flexDirection: "column" }}>
                <div onClick={() =>
                    setSelectedChordIndex(selectedChordIndex === index ? undefined : index)
                } style={{
                    width: 40,
                    height: 40,
                    cursor: "pointer",
                    backgroundColor: colors[m],
                    border: selectedChordIndex === index ? "2px solid green" : "none",
                    borderRadius: "100%",
                    alignItems: "center",
                    justifyContent: "center",
                    display: "flex"
                }}>
                    {notes[(rootNote + m) % notes.length]}
                </div>
                {<span style={{ fontSize: "16px", lineHeight: "16px" }}>{caged ? caged[index] : `\b`}</span>}
            </div>
            )}

            <button onClick={() =>
                setCaged(SCALES[scaleName].map(() => random(CAGED)))
            } style={{
                background: "none", color: "inherit", border: "none", cursor: "pointer",
            }}>caged 🔀
            </button>

        </div >

        <div style={{ display: "flex", gap: "10px", flexDirection: "column", }}>
            {barsIndications}

            <div style={{ position: "relative", display: "flex", gap: `${NOTE_GAP_VERTICAL}px`, flexDirection: "column", }}>
                <svg style={{ width: "100%", height: "100%", position: "absolute", top: 0, left: 0 }} role="img" >

                    {boxes?.map((props, i) => <PentatonicBox key={i} {...props} />)}
                </svg>

                {TUNING[tuning].map((s, i) => <div key={i} style={{
                    display: "flex", gap: `${NOTE_GAP_HORIZONTAL}px`, alignItems: "center", justifyContent: "center",
                }}>
                    {BARS.map((index) => {
                        const noteIndex = (s + index) % notes.length;
                        const i = (notes.length + noteIndex - rootNote) % notes.length;
                        const scale_index = SCALES[scaleName].indexOf(i);

                        const label = {
                            [NoteDisplay.Solmisation]: SOLMISATION[i],
                            [NoteDisplay.Number]: RELATION[i],
                            [NoteDisplay.Note]: notes[noteIndex]
                        }[noteDisplay]

                        return <div key={index} style={{
                            width: `${NOTE_WIDTH}px`,
                            height: `${NOTE_HEIGHT}px`,
                            opacity: chordIndexes?.includes(scale_index) || !chordIndexes ? "100%" : "20%",
                            backgroundColor: colors[SCALES[scaleName][scale_index]],
                            alignItems: "center",
                            justifyContent: "center",
                            display: "flex",
                            borderRadius: 16
                        }}>
                            {scale_index !== -1 ? label : ""}
                        </div>
                    })}
                </div>)}
            </div>


            {barsIndications}
        </div>
    </>
}
export default Key;