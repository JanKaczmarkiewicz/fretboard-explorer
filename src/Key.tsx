import { useState } from "react";
import { SCALES, getNotes, STRINGS, SOLMISATION, colors } from "./music";
import { arr } from "./utils";

const BARS = arr(16);

enum NoteDisplay {
    Solmisation,
    Number,
    Note
}

const Key = ({ rootNote }: { rootNote: number }) => {
    const [selectedChordIndex, setSelectedChordIndex] = useState<number | undefined>();
    const [noteDisplay, setNoteDisplay] = useState(NoteDisplay.Note)
    const [scaleName, setScaleName] = useState<keyof typeof SCALES>("major")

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

    return <>
        <audio autoPlay loop src={`/drone/${notes[rootNote]}.mp3`}></audio>
        <div style={{ display: "flex", gap: "20px", alignItems: "center", height: 44 }}>
            <h3>{notes[rootNote]}</h3>

            <select id="scale" onChange={e => { setScaleName(e.target.value as unknown as typeof scaleName) }}>
                {Object.keys(SCALES).map(key => <option key={key} value={key}>{key}</option>)}
            </select>

            <select id="note-display" onChange={e => { setNoteDisplay(e.target.value as unknown as NoteDisplay) }}>
                <option value={NoteDisplay.Note}>A</option>
                <option value={NoteDisplay.Number}>1</option>
                <option value={NoteDisplay.Solmisation}>do</option>
            </select>

        </div>
        <div style={{ display: "flex", gap: "20px", alignItems: "center", height: 44 }}>
            {SCALES[scaleName].map((m, index) => <div onClick={() => { setSelectedChordIndex(index) }} style={{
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
            )}

            <button style={{ background: "none", color: "inherit", border: "none", cursor: "pointer" }} onClick={() => { setSelectedChordIndex(undefined) }}>Clear</button>

        </div >
        <div style={{ display: "flex", gap: "10px", flexDirection: "column" }}>
            {barsIndications}

            {STRINGS.map((s) => <div style={{
                display: "flex", gap: "16px", alignItems: "center", justifyContent: "center",
            }}>
                {BARS.map((index) => {
                    const noteIndex = (s + index) % notes.length;
                    const i = (notes.length + noteIndex - rootNote) % notes.length;
                    const scale_index = SCALES[scaleName].indexOf(i);

                    const label = {
                        [NoteDisplay.Solmisation]: SOLMISATION[i],
                        [NoteDisplay.Number]: scale_index + 1,
                        [NoteDisplay.Note]: notes[noteIndex]
                    }[noteDisplay]

                    return <div style={{
                        width: 40,
                        height: 24,
                        opacity: chordIndexes?.includes(scale_index) || !chordIndexes ? "100%" : "40%",
                        backgroundColor: colors[SCALES[scaleName][scale_index]],
                        alignItems: "center",
                        justifyContent: "center",
                        display: "flex"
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