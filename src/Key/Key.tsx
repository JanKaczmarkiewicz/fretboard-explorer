import { useState } from "react";
import { SCALES, getNotes, SOLMISATION, colors, TUNING, RELATION, NOTES_h } from "../music";
import { arr } from "../utils";
import { NOTE_GAP_VERTICAL, NOTE_GAP_HORIZONTAL, NOTE_WIDTH, NOTE_HEIGHT } from "./layout";
import PentatonicBox from "./PentatonicBox";

const NUMERATION = [" ", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV"]

enum NoteDisplay {
    Solmisation,
    Number,
    Note,
    None
}

enum MeshDisplay {
    None,
    MeshHalf,
    MeshFull,
}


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
    return TUNING[tuning].slice(0, -1).flatMap((s, y) => NUMERATION.map(() => 0).concat(arr(SHIFT_BEFORE_START)).map((_, index) => {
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
    const [fullScreen, setFullScreen] = useState(false)
    const [tuning, setTuning] = useState<keyof typeof TUNING>("standard E")

    const chordIndexes = typeof selectedChordIndex === "number" ? [0, 2, 4].map((mod) =>
        (selectedChordIndex + mod) % SCALES[scaleName].length
    )
        : undefined;

    const notes = getNotes(rootNote, scaleName);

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

        <div style={{ display: "flex", gap: 16, alignItems: "center", height: 44 }}>
            {SCALES[scaleName].map((m, index) => <div key={m} style={{ display: "flex", gap: 5, alignItems: "center" }}>
                <div onClick={() =>
                    setSelectedChordIndex(selectedChordIndex === index ? undefined : index)
                } style={{
                    width: 56,
                    height: 36,
                    cursor: "pointer",
                    [selectedChordIndex === index ? "backgroundColor" : "color"]: colors[m],
                    border: `0.5px solid ${colors[m]}`,
                    borderRadius: 16,
                    alignItems: "center",
                    justifyContent: "center",
                    display: "flex"
                }}>
                    {formatChord(index, SCALES[scaleName], notes[(rootNote + m) % notes.length])}
                </div>
            </div>
            )}
        </div>

        <div style={fullScreen ? { height: "100vh", width: "100vw", display: "flex", justifyContent: "center", alignItems: "center", position: "fixed", backgroundColor: "white" } : {}}>
            <div style={{ display: "flex", gap: 10, flexDirection: "column", }}>
                <div className='barNumContainer' style={{ display: "flex", gap: 16 }}>
                    {NUMERATION.map((_, i) => <div key={i} style={{
                        width: 40,
                        height: 40,
                        alignItems: "center", justifyContent: "center", display: "flex"
                    }}>
                    </div>)}
                </div>

                <div style={{ position: "relative", display: "flex", overflow: "hidden", gap: NOTE_GAP_VERTICAL, flexDirection: "column", }}>
                    {TUNING[tuning].map((s, i) => <div key={i} style={{
                        display: "flex", gap: NOTE_GAP_HORIZONTAL, alignItems: "center", justifyContent: "center",
                    }}>
                        {NUMERATION.map((_, index) => {
                            const noteIndex = (s + index) % notes.length;
                            const i = (notes.length + noteIndex - rootNote) % notes.length;
                            const scale_index = SCALES[scaleName].indexOf(i);

                            const label = {
                                [NoteDisplay.Solmisation]: SOLMISATION[i],
                                [NoteDisplay.Number]: RELATION[i],
                                [NoteDisplay.Note]: notes[noteIndex],
                                [NoteDisplay.None]: "",
                            }[noteDisplay]

                            return <div key={index} style={{
                                width: NOTE_WIDTH,
                                height: NOTE_HEIGHT,
                                opacity: chordIndexes?.includes(scale_index) || !chordIndexes ? "100%" : "20%",
                                alignItems: "center",
                                justifyContent: "center",
                                display: "flex",
                                borderRadius: 16
                            }}>
                                {scale_index !== -1 &&
                                    <div style={{
                                        border: scale_index === 0 ? "1px solid black" : "none",
                                        borderRadius: "100%",
                                        padding: 2
                                    }}>
                                        <div style={{
                                            backgroundColor: meshDisplay === MeshDisplay.None ? colors[SCALES[scaleName][scale_index]] : "black",
                                            color: "white",
                                            height: "12px", aspectRatio: "1 / 1", borderRadius: "100%", fontSize: "8px", display: "flex", justifyContent: "center", alignItems: "center"
                                        }}>
                                            {label}
                                        </div>
                                    </div>
                                }
                            </div>
                        })}
                    </div>)}

                    <svg style={{ width: "100%", zIndex: -1, height: "100%", position: "absolute", top: 0, left: 0 }} role="img" >
                        {NUMERATION.map((_, i) => <line
                            x1={(i + 2) * (NOTE_WIDTH) + (i + 1) * NOTE_GAP_HORIZONTAL + NOTE_GAP_HORIZONTAL / 2}
                            y1={NOTE_HEIGHT / 2}
                            x2={(i + 2) * (NOTE_WIDTH) + (i + 1) * NOTE_GAP_HORIZONTAL + NOTE_GAP_HORIZONTAL / 2}
                            y2={"100%"}
                            stroke="#deb887"
                            fill="none"
                            strokeWidth="1"
                        />)}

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

                        {TUNING[tuning].map((_, i) => <line
                            x1={0}
                            y1={i * (NOTE_HEIGHT + NOTE_GAP_VERTICAL) + NOTE_HEIGHT / 2}
                            x2="100%"
                            y2={i * (NOTE_HEIGHT + NOTE_GAP_VERTICAL) + NOTE_HEIGHT / 2}
                            stroke="#deb887"
                            fill="none"
                            strokeWidth={(i + 1) * 0.6}
                        />)}
                    </svg>
                </div>

                <div style={{ display: "flex", gap: 16 }}>
                    {NUMERATION.map((key, index) => <span key={key} style={{
                        width: 40,
                        height: 40,
                        alignItems: "center", justifyContent: "center", display: "flex"
                    }}>
                        {(index === 0) ? <button onClick={() => setFullScreen((prev) => !prev)}>⎚</button> : key}
                    </span>)}
                </div>
            </div >
        </div>


    </>
}
export default Key;