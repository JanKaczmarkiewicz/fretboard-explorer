import { getNotes, NOTES_h, SCALES } from "./music"
import { arr, random } from "./utils";

// the goal it to memorize fretboard
// is it nessesery to learn static mapping eg F# major => F# A# C# ?
// Memorization of fretboard is useful for finding chords so I can quicly find shapes in which to improvize
// Order of chords in key is important for mapping E (I IV V VI) to E (E major, A major, B major, C# minor)
// Its useful to know which sequence of sounds I play for impovisation on a given chord (say 1 3 5 1 3 1 3 1 3 4)

// Lets focus on simple things first:
// C -> G -> D -> A -> E (maj scales)
// for every scale learn member sounds and fast improvization over chords: C (I IV V VI)
// so order and naming of chords seems to be very important, then (1, 5, 3 etc) chord relative

// ask LLM the approach

let pickNRandom = (n: number, vals: any[]) =>
    arr(n).map(() => {
        let v = random(vals)
        vals.splice(vals.indexOf(v), 1)
        return v
    })


const Quiz1 = () => {
    // This is flawed since C minor will give wrong sounds
    const soundIndex = NOTES_h.indexOf("C") // CGDAE

    const { name, scale, nrs, chordSuffix } = window.location.pathname.endsWith("minor") ?
        { name: "minor", scale: SCALES.minor, nrs: ["i", "ii*", "III", "iv", "v", "VI", "VII"], chordSuffix: ["min", "dim", "maj", "min", "min", "maj", "maj"] } :
        { name: "major", scale: SCALES.major, nrs: ["I", "ii", "iii", "IV", "V", "vi", "vii*"], chordSuffix: ["maj", "min", "min", "maj", "maj", "min", "dim"] }

    const chords = [
        0,
        ...pickNRandom(3, [1, 2, 3, 4, 5, 6,])
    ]

    const notes = getNotes(soundIndex, name as any)


    const c = chords.map((chordMod) => [
        notes[(soundIndex + scale[chordMod]) % notes.length] + " " + chordSuffix[chordMod],
        nrs[chordMod],
        random("caged"),
        [0, 2, 4].map(soundMod => notes[(soundIndex + scale[(chordMod + soundMod) % scale.length]) % notes.length]).join(" ")
    ])

    const label = `${notes[soundIndex]} ${name} scale`

    return <div className="hack">
        {label}
        <audio autoPlay loop src={`/drone/${NOTES_h[soundIndex]}.mp3`}></audio>

        <div style={{ display: "flex", flexDirection: "row", gap: "20px" }} >
            {c.map(([b, a, c, d]) => <div className="hack_cell" style={{ width: "200px" }}>
                <div >
                    {a} <span style={{ fontSize: "36px" }}>{c}</span>
                </div>
                <div className="hack_show">
                    {b} {'\n'}
                    <div style={{ fontSize: "36px" }}>
                        {d}
                    </div>
                </div>
            </div>)}
        </div>
    </div>

}
export default Quiz1