import { arr } from "./utils";

export const NOTES_h = ["A", "A#", "B", "C", "C#", "D", "D#", "E", "F", "F#", "G", "G#"]
export const NOTES_b = ["A", "Bb", "B", "C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab"]

export const SOLMISATION = ["do", "di", "re", "mu", "mi", "fa", "fi", "sol", "lu", "la", "tu", "ti"]
export const RELATION = ["1", "b2", "2", "b3", "3", "4", "b5", "5", "b6", "6", "b7", "7"]
export const SCALES = {
    major: [0, 2, 4, 5, 7, 9, 11], //2 2 1 2 2 2 1
    minor: [0, 2, 3, 5, 7, 8, 10], //2 1 2 2 1 2 2
    "major pentatonic": [0, 2, 4, 7, 9],
    "minor pentatonic": [0, 3, 5, 7, 10],
    chromatic: arr(NOTES_b.length),
};

export const getNotes = (note: number, scale: keyof typeof SCALES) => {
    if (NOTES_b[note][1] === "b") {
        return NOTES_b;
    }

    if (NOTES_b[note][1] === "#") {
        return NOTES_h;
    }

    if (scale === "major" || scale === "major pentatonic") {
        return NOTES_b.indexOf("F") === note ? NOTES_b : NOTES_h
    }

    if (scale === "minor" || scale === "minor pentatonic") {
        return ["A", "B", "E"]
            .map((note) => NOTES_h.indexOf(note))
            .includes(note) ? NOTES_h : NOTES_b
    }

    return NOTES_h
}



export const colors = arr(NOTES_b.length).map((i) => `hsl(${(i / NOTES_b.length * (360))}, 55%, 40%)`)

export const TUNING = {
    "standard E": [7, 2, 10, 5, 0, 7],
    "standard D#": [6, 1, 9, 4, 11, 6],
    "drop D": [7, 2, 10, 5, 0, 5],
    "drop C#": [6, 1, 9, 4, 11, 4],
}