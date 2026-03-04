import { useState } from "react";
import { color, MAJOR, NOTES_b, NOTES_h, STRINGS } from "./music";

const BARS = 16;

const Key = ({ rootNote }: { rootNote: number }) => {
    const [selectedChordIndex, setSelectedChordIndex] = useState<number | undefined>();

    const chordIndexes = typeof selectedChordIndex === "number" ? [0, 2, 4].map((mod) =>
        (selectedChordIndex + mod) % MAJOR.length
    )
        : undefined;

    const barsIndications = <div className='barNumContainer' style={{ display: "flex", gap: "16px" }}>
        {Array(BARS).fill(null).map((_, index) => <div style={{
            width: 40,
            height: 40,
            alignItems: "center", justifyContent: "center", display: "flex"
        }}>
        </div>)}
    </div>

    const notes = NOTES_b[rootNote][1] === "b" ? NOTES_b :
        NOTES_b[rootNote][1] === "#" ? NOTES_h :
            rootNote === 8 ? NOTES_b :
                NOTES_h;

    return <>
        <audio autoPlay loop src={`/drone/${NOTES_b[rootNote]}.mp3`}></audio>
        <h3>{NOTES_b[rootNote]} major</h3>
        <div style={{ display: "flex", gap: "20px", alignItems: "center", height: 44 }}>
            {MAJOR.map((m, index) => {
                return <div onClick={() => { setSelectedChordIndex(index) }} style={{
                    width: 40,
                    height: 40,
                    cursor: "pointer",
                    backgroundColor: color[index],
                    border: selectedChordIndex === index ? "2px solid green" : "none",
                    borderRadius: "100%",
                    alignItems: "center",
                    justifyContent: "center",
                    display: "flex"
                }}>
                    {notes[(rootNote + m) % notes.length]}
                </div>
            })}

            <button style={{ background: "none", color: "inherit", border: "none", cursor: "pointer" }} onClick={() => { setSelectedChordIndex(undefined) }}>Clear</button>
        </div >
        <div style={{ display: "flex", gap: "10px", flexDirection: "column" }}>
            {barsIndications}

            {STRINGS.map((s) => <div style={{
                display: "flex", gap: "16px", alignItems: "center", justifyContent: "center",
            }}>
                {Array(BARS).fill(null).map((_, index) => {
                    let major_index = MAJOR.indexOf((notes.length + s + index - rootNote) % notes.length);
                    return <div style={{
                        width: 40,
                        height: 24,
                        opacity: chordIndexes?.includes(major_index) || !chordIndexes ? "100%" : "40%",
                        backgroundColor: color[major_index], alignItems: "center", justifyContent: "center", display: "flex"
                    }}>
                        {major_index !== -1 ? notes[(s + index) % notes.length] : ""}
                    </div>
                })}
            </div>)}

            {barsIndications}
        </div>
    </>
}
export default Key;