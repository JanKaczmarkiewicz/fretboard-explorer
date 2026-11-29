import { useState } from "react";
import { SCALES, getNotes, SOLMISATION, colors, TUNING, RELATION, NOTES_h } from "./music";
import { arr, random } from "./utils";

const CAGED = "CAGED".split("")
const BARS = arr(16);

enum NoteDisplay {
    Solmisation,
    Number,
    Note,
}

enum MeshDisplay {
    None,
    MeshHalf,
    MeshFull,
}

const NOTE_WIDTH = 40;
const NOTE_HEIGHT = 24;
const NOTE_GAP_HORIZONTAL = 16;
const NOTE_GAP_VERTICAL = 10;

const formatChord = (i: number, scale: number[], note: string) => {
    const getScale = (n: number) => scale[n] ?? scale[n % scale.length] + NOTES_h.length

    let d1 = getScale(i + 2) - getScale(i);
    let d2 = getScale(i + 4) - getScale(i + 2);
    if (d1 === 4 && d2 === 3) {
        return note + " maj"
    } else if (d1 === 3 && d2 === 4) {
        return note + " min"
    } else if (d1 === 3 && d2 === 3) {
        return note + " dim"
    } else {
        console.error("Unexpected chord", { d1, d2 }, scale, i)
        return note
    }
}

const PentatonicBox = ({ kind, x: xIndex, y: yIndex, tilted = false
}: { kind: 1 | 2 | 3 | 4 | 5, x: number, y: number, tilted?: boolean }) => {
    const { x, y } = {
        x: xIndex * (NOTE_WIDTH + NOTE_GAP_HORIZONTAL),
        y: yIndex * (NOTE_HEIGHT + NOTE_GAP_VERTICAL)
    }

    const style = {
        stroke: "#deb887", fill: "none", strokeWidth: "0.5"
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
                <text x={Math.min(up.x1, down.x1) + (Math.max(up.x2, down.x2) - Math.min(up.x1, down.x1)) / 2 + 15} y={y + NOTE_HEIGHT + NOTE_GAP_VERTICAL} fill="white">{kind}'</text>

                <line {...up} {...style} />
                <line {...down} {...style} />
                <line x1={up.x1} y1={up.y1} x2={down.x1} y2={down.y1} {...style} />
                <line x1={up.x2} y1={up.y2} x2={down.x2} y2={down.y2} {...style} />
            </>
        } else if (kind === 2) {
            let up = { x1: x + NOTE_WIDTH / 2, y1: y + NOTE_HEIGHT / 2, x2: x + NOTE_WIDTH / 2 + width4, y2: y + NOTE_HEIGHT / 2 }
            let down = { x1: x + NOTE_WIDTH / 2, y1: y + NOTE_HEIGHT / 2 + height2, x2: x + NOTE_WIDTH / 2 + width3, y2: y + NOTE_HEIGHT / 2 + height2 }

            return <>
                <text x={Math.min(up.x1, down.x1) + (Math.max(up.x2, down.x2) - Math.min(up.x1, down.x1)) / 2 - 15} y={y + NOTE_HEIGHT + NOTE_GAP_VERTICAL} fill="white">{kind}'</text>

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
                <text x={Math.min(up.x1, down.x1) + (Math.max(up.x2, down.x2) - Math.min(up.x1, down.x1)) / 2} y={y + NOTE_HEIGHT + NOTE_GAP_VERTICAL} fill="white">{kind}'</text>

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
                <text x={Math.min(up.x1, down.x1) + (Math.max(up.x2, down.x2) - Math.min(up.x1, down.x1)) / 2} y={y + NOTE_HEIGHT + NOTE_GAP_VERTICAL} fill="white">{kind}'</text>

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


const getMeshBoxes = (rootNote: number, tuning: keyof typeof TUNING, scale: keyof typeof SCALES) => {
    const minorPentatonicBoxes = [4, 5, 1, 2, 3] as const;
    const majorPentatonicBoxes = [5, 1, 2, 3, 4] as const;

    const [pentatonicScale, boxesKind] = ({
        "major pentatonic": [SCALES["major pentatonic"], majorPentatonicBoxes] as const,
        "minor pentatonic": [SCALES["minor pentatonic"], minorPentatonicBoxes] as const,
        minor: [SCALES["minor pentatonic"], minorPentatonicBoxes] as const,
        major: [SCALES["major pentatonic"], majorPentatonicBoxes] as const,
    })[scale];

    const SHIFT_BEFORE_START = 2;
    return TUNING[tuning].slice(0, -1).flatMap((s, y) => BARS.concat(arr(SHIFT_BEFORE_START)).map((_, index) => {
        const noteIndex = (s - SHIFT_BEFORE_START + index) % NOTES_h.length;
        const i = (NOTES_h.length + noteIndex - rootNote) % NOTES_h.length;
        const scale_index = pentatonicScale.indexOf(i);
        return { x: index - SHIFT_BEFORE_START, y, kind: boxesKind[scale_index], tilted: y === 1 }
    })).filter(({ kind }) => typeof kind === "number")
}


const Key = ({ rootNote }: { rootNote: number }) => {
    const [selectedChordIndex, setSelectedChordIndex] = useState<number | undefined>();
    const [noteDisplay, setNoteDisplay] = useState(NoteDisplay.Note)
    const [meshDisplay, setMeshDisplay] = useState(MeshDisplay.MeshHalf)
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

    const boxes =
        MeshDisplay.MeshFull === meshDisplay ? getMeshBoxes(rootNote, tuning, scaleName) :
            MeshDisplay.MeshHalf === meshDisplay ? getMeshBoxes(rootNote, tuning, scaleName).filter(({ y }) => [0, 2, 4].includes(y))
                : [];

    return <>
        <audio autoPlay loop src={`/drone/${notes[rootNote]}.mp3`}></audio>

        <div style={{ display: "flex", gap: "20px", alignItems: "center", height: 44 }}>
            <h3>{notes[rootNote]}</h3>

            <select id="scale" value={scaleName} onChange={e => { setScaleName(e.target.value as typeof scaleName) }}>
                {Object.keys(SCALES).map(key => <option key={key} value={key}>{key}</option>)}
            </select>

            <select id="tuning" value={tuning} onChange={e => { setTuning(e.target.value as typeof tuning) }}>
                {Object.keys(TUNING).map(key => <option key={key} value={key}>{key}</option>)}
            </select>

            <select id="note-display" value={noteDisplay} onChange={e => { setNoteDisplay(Number.parseInt(e.target.value) as NoteDisplay) }}>
                <option value={NoteDisplay.Note}>A</option>
                <option value={NoteDisplay.Number}>1</option>
                <option value={NoteDisplay.Solmisation}>do</option>
            </select>

            <select id="mesh-display" value={meshDisplay} onChange={e => { setMeshDisplay(Number.parseInt(e.target.value) as MeshDisplay) }}>
                <option value={MeshDisplay.None}>No mesh</option>
                <option value={MeshDisplay.MeshHalf}>Half mesh</option>
                <option value={MeshDisplay.MeshFull}>Full mesh</option>
            </select>
        </div>

        <div style={{ display: "flex", gap: "16px", alignItems: "center", height: 44 }}>
            {SCALES[scaleName].map((m, index) => <div key={m} style={{ display: "flex", gap: "5px", alignItems: "center", flexDirection: "column" }}>
                <div onClick={() =>
                    setSelectedChordIndex(selectedChordIndex === index ? undefined : index)
                } style={{
                    width: 56,
                    height: 36,
                    cursor: "pointer",
                    [selectedChordIndex === index ? "backgroundColor" : "color"]: colors[m],
                    border: `0.5px solid ${colors[m]}`,
                    borderRadius: "16px",
                    alignItems: "center",
                    justifyContent: "center",
                    display: "flex"
                }}>
                    {formatChord(index, SCALES[scaleName], notes[(rootNote + m) % notes.length])}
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

            <div style={{ position: "relative", display: "flex", overflow: "hidden", gap: `${NOTE_GAP_VERTICAL}px`, flexDirection: "column", }}>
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

                <svg style={{ width: "100%", zIndex: -1, height: "100%", position: "absolute", top: 0, left: 0 }} role="img" >
                    <line
                        x1={NOTE_WIDTH + NOTE_GAP_HORIZONTAL / 2}
                        y1={0}
                        x2={NOTE_WIDTH + NOTE_GAP_HORIZONTAL / 2}
                        y2={"100%"}
                        stroke="#deb887"
                        fill="none"
                        strokeWidth="2"
                    />

                    {boxes.map((props, i) => <PentatonicBox key={i} {...props} />)}
                </svg>
            </div>

            {barsIndications}
        </div >
    </>
}
export default Key;