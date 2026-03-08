import { arr } from "./utils";

export const NOTES_h = ["A", "A#", "B", "C", "C#", "D", "D#", "E", "F", "F#", "G", "G#"]
export const NOTES_b = ["A", "Bb", "B", "C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab"]

export const SOLMISATION = ["do", "re", "mi", "fa", "sol", "la", "ti"]
export const SCALES = {
    major: [0, 2, 4, 5, 7, 9, 11], //2 2 1 2 2 2 1
    minor: [0, 2, 3, 5, 7, 8, 11], //2 1 2 2 1 2 2
    pentatonic: [0, 2, 4, 7, 9],
    chromatic: arr(NOTES_b.length),
};

export const colors = arr(NOTES_b.length).map((i) => `hsl(${(i / NOTES_b.length * 360)}, 75%, 65%)`)
export const STRINGS = [7, 2, 10, 5, 0, 7]
// A A# B C C# D D# E F F# G G#
// A Bb B C Db D Eb E F Gb G Ab

// 2 2 1 2 2 2 1
// 0  A B C# D E F# G#
// 2  B C# D# E F# G# A#
// 3  C D E F G A B
// 5  D E F# G A B C#
// 7  E F# G# A B C# D#
// 8  F G A Bb C D E
// 10 G A B C D E F#
