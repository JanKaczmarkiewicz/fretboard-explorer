import { useCallback, useEffect, useRef, useState } from "react";
import { NOTES_b, NOTES_h, TUNING } from "./music";
import { arr, random } from "./utils";

const BARS = arr(16);

const tuning = TUNING["standard E"]

const allNotes: Record<string, number> = {};
for (const notes of [NOTES_b, NOTES_h]) {
    notes.forEach((note, index) => {
        allNotes[note] = index
    })
}


const Timer = ({ endTime, onTimeEnd }: { endTime: number, onTimeEnd: () => void }) => {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let el = ref.current as HTMLDivElement;
        el.style.setProperty(`--hue`, "0deg")
        el.style["width"] = "100%"
    }, [])

    // TODO its likely something thats only fires at the start of page. True, what can be done about it?
    return <div ref={ref} onTransitionEnd={onTimeEnd} style={{
        height: "10px",
        width: "0%",
        transition: `linear width ${endTime}ms, linear --hue ${endTime}ms`,
        backgroundColor: `hsl(var(--hue), 100%, 70%)`,
        [`--hue`]: "120deg"
    } as React.CSSProperties}></div>
}

const NR_OF_STAGES = 20;

type Summary = (readonly [number, number, boolean])[];

const computeScore = (summary: Summary) =>
    summary.filter(([_, _1, result]) => result).length / summary.length

const formatPercents = (nr: number) => {
    if (nr > 1 || nr < 0) {
        throw new Error("nr must be in between 0 and 1 (" + nr + " given)")
    }
    const numRounded = nr.toFixed(2);
    return numRounded[0] === "1" ? "100%" : Number(numRounded.split(".")[1]) + "%"
}


const Quiz = () => {
    const [note, setNote] = useState<string>();
    const [selectedNotes, setSelectedNotes] = useState<([number, number])[]>([])
    const [summary, setSummary] = useState<Summary>();
    const [stage, setStage] = useState(1);
    const [score, setScore] = useState(0);

    const onContinue = useCallback(() => {
        setStage((s) => s + 1)
        setSelectedNotes([])
        setSummary(undefined)
        setNote(random(Object.keys(allNotes)))
    }, [])

    const onSubmit = useCallback(() => {
        if (!note) {
            return
        }

        const valid = tuning
            .flatMap((s, stringIndex) => BARS
                .filter((b) => ((s + b) % NOTES_b.length) === allNotes[note])
                .map(b => [stringIndex, b, false] as const)
            )

        const newSummary = selectedNotes.map(([stringIndex, index]) => {
            const validIndex = valid.findIndex(([nStringIndex, nIndex]) => nStringIndex === stringIndex && nIndex === index)
            if (validIndex >= 0) { valid.splice(validIndex, 1) }
            return [stringIndex, index, validIndex !== -1] as const
        })
        newSummary.push(...valid)
        setSummary(newSummary)
        setScore((s) => (s * (stage - 1) + computeScore(newSummary)) / stage)
    }, [note, selectedNotes, stage]);

    useEffect(() => {
        setNote(random(Object.keys(allNotes)))
    }, [])

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === "Enter") {
                // TODO: stale closure
                summary ? onContinue() : onSubmit()
            }
        };
        document.addEventListener("keypress", handler);
        return () => document.removeEventListener("keypress", handler)
    }, [summary, onContinue, onSubmit])


    const barsIndications = <div className='barNumContainer' style={{ display: "flex", gap: "16px" }}>
        {BARS.map((key) => <div key={key} style={{
            width: 40,
            height: 40,
            alignItems: "center", justifyContent: "center", display: "flex"
        }}>
        </div>)}
    </div>


    const notes = note?.[1] === "b" ? NOTES_b : NOTES_h;



    return <>
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <h3>
                Find all {note}
            </h3>
            <span>{stage} / {NR_OF_STAGES}</span>

            <span>({formatPercents(score * stage / NR_OF_STAGES)})</span>
        </div>

        <div style={{
            width: "600px",
            borderRadius: "4px",
            border: "0.1px solid black",
            overflow: "hidden"
        }}>
            <Timer key={stage} onTimeEnd={onSubmit} endTime={5000} />
        </div>

        <div style={{ display: "flex", gap: "10px", flexDirection: "column" }}>
            {barsIndications}

            {tuning.map((s, stringIndex) => <div key={stringIndex} style={{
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