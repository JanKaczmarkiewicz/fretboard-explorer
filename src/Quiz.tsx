import { useEffect, useState } from "react";
import { NOTES_b, NOTES_h, STRINGS } from "./music";
import { arr, random } from "./utils";

const BARS = arr(16);

const allNotes: Record<string, number> = {};
for (const notes of [NOTES_b, NOTES_h]) {
    notes.forEach((note, index) => {
        allNotes[note] = index
    })
}


const Quiz = () => {
    const [note, setNote] = useState<string>();
    const [selectedNotes, setSelectedNotes] = useState<([number, number])[]>([])
    const [summary, setSummary] = useState<[number, number, boolean][]>();

    const barsIndications = <div className='barNumContainer' style={{ display: "flex", gap: "16px" }}>
        {BARS.map((key) => <div key={key} style={{
            width: 40,
            height: 40,
            alignItems: "center", justifyContent: "center", display: "flex"
        }}>
        </div>)}
    </div>

    useEffect(() => {
        setNote(random(Object.keys(allNotes)))
    }, [])

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === "Enter") {
                summary ? onContinue() : onSubmit()
            }
        };
        document.addEventListener("keypress", handler);
        return () => document.removeEventListener("keypress", handler)
    }, [summary])

    const onContinue = () => {
        setSelectedNotes([])
        setSummary(undefined)
        setNote(random(Object.keys(allNotes)))
    }



    const onSubmit = () => {
        if (!note) {
            return
        }

        const valid = STRINGS
            .flatMap((s, stringIndex) => BARS
                .filter((b) => ((s + b) % NOTES_b.length) === allNotes[note])
                .map(b => [stringIndex, b, false] as [number, number, boolean])
            )

        const newSummary = selectedNotes.map(([stringIndex, index]) => {
            const validIndex = valid.findIndex(([nStringIndex, nIndex]) => nStringIndex === stringIndex && nIndex === index)
            if (validIndex >= 0) { valid.splice(validIndex, 1) }
            return [stringIndex, index, validIndex !== -1] as [number, number, boolean]
        })
        newSummary.push(...valid)
        setSummary(newSummary)
    };


    const notes = note?.[1] === "b" ? NOTES_b : NOTES_h;

    return <>
        <h3>
            Find all {note}
        </h3>

        <div style={{ display: "flex", gap: "10px", flexDirection: "column" }}>
            {barsIndications}

            {STRINGS.map((s, stringIndex) => <div key={stringIndex} style={{
                display: "flex", gap: "16px", alignItems: "center", justifyContent: "center",
            }}>
                {BARS.map((index) => {
                    const foundNote = (selectedNotes.findIndex(([nStringIndex, nIndex]) => nStringIndex === stringIndex && nIndex === index))
                    const summaryNote = summary?.find(([nStringIndex, nIndex]) => nStringIndex === stringIndex && nIndex === index)?.[2];
                    const isSelectedNote = foundNote !== -1;

                    let boxShadow = "inset 0px 0px 0px ";
                    if (summaryNote === undefined) {
                        boxShadow += (isSelectedNote ? "2px black" : "0.5px black")
                    } else if (summaryNote === true) {
                        boxShadow += "4px green"
                    } else if (summaryNote === false) {
                        boxShadow += isSelectedNote ? "2px black, inset 0px 0px 0px 4px red" : "4px red"
                    }

                    return <button
                        key={index}
                        disabled={!!summary}
                        onClick={() => {
                            setSelectedNotes(
                                isSelectedNote
                                    ? (selectedNotes as any).toSpliced(foundNote, 1)
                                    : [...selectedNotes, [stringIndex, index] as [number, number]]
                            )
                        }} style={{
                            border: "none",
                            backgroundColor: "white",
                            cursor: !!summary ? "initial" : "pointer",
                            width: 40,
                            height: 24,
                            boxShadow,
                            color: "black",
                            alignItems: "center",
                            justifyContent: "center",
                            display: "flex"
                        }}>
                        {summaryNote !== undefined ? notes[(s + index) % notes.length] : ""}
                    </button>
                })}
            </div>)}

            {barsIndications}
        </div >

        <span>
            {summary ? <button onClick={onContinue}>Go to the next one</button> : <button onClick={onSubmit}>Check solution</button>}
            {" "}or press enter
        </span >
    </>
};

export default Quiz;