import { useState } from 'react';
import './App.css';
import { NOTES_b } from './music';
import Key from './Key/Key';
import Quiz from './Quiz';
import Quiz1 from './Quiz1';

const indexC = NOTES_b.indexOf("C");

const NotesCircle = () => {
    const [selectedNote, setSelectedNote] = useState<number | undefined>();
    return <>
        <div style={{ position: "relative", width: 200, height: 200 }}>
            {Array(NOTES_b.length).fill(null).map((_, i) => {
                const noteIndex = (indexC + i * 7) % NOTES_b.length;
                return <div
                    key={i}
                    onClick={() => { setSelectedNote(noteIndex) }}
                    style={{
                        position: "absolute",
                        cursor: "pointer",
                        border: selectedNote === noteIndex ? "2px solid green" : "none",
                        borderRadius: "100%",
                        alignItems: "center",
                        justifyContent: "center",
                        display: "flex",
                        top: `calc(45% - ${75 * Math.cos(2 * i * Math.PI / NOTES_b.length)}px)`,
                        right: `calc(45% - ${75 * Math.sin(2 * i * Math.PI / NOTES_b.length)}px)`,
                        width: 40,
                        height: 40,
                    }}>{NOTES_b[noteIndex]}</div>
            })}
        </div >
        {typeof selectedNote == "number" && <Key rootNote={selectedNote} />}
    </>
}


function App() {

    return (
        <div style={{ width: "100%", minHeight: "100vh", display: "flex", gap: "20px", flexDirection: "column", alignItems: "center" }}>
            {window.location.pathname === "/quiz" && <Quiz />}
            {window.location.pathname.includes("/quiz1") && <Quiz1 />}
            {window.location.pathname === "/" && <NotesCircle />}
        </div>
    );
}

export default App;
