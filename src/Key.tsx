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
        <div style={{ display: "flex", gap: "10px", flexDirection: "column" }}>
            {barsIndications}

            {TUNING[tuning].map((s, i) => <div key={i} style={{
                display: "flex", gap: "16px", alignItems: "center", justifyContent: "center",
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
                        width: 40,
                        height: 24,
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

            {barsIndications}
        </div>
    </>
}
export default Key;