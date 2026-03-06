export const NOTES_h = ["A", "A#", "B", "C", "C#", "D", "D#", "E", "F", "F#", "G", "G#"]
export const NOTES_b = ["A", "Bb", "B", "C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab"]
export const MAJOR = [0, 2, 4, 5, 7, 9, 11]

const subranges = Array(5).fill(null).map((_, i, a) => (a.length - 1 - i) / a.length)
const intToHex = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "a", "b", "c", "d", "e", "f"]


const getColor = (note: number) => {
    const noteOnRange = note / NOTES_b.length;
    const subrange = subranges.findIndex(r => r <= noteOnRange);

    const subRangePart = Math.round((noteOnRange - subranges[subrange]) * 16 * 16 * 5); // 0..1/5 => 0..256

    const f = Math.round(subRangePart / 16);
    const s = subRangePart % 16;

    return "#" + [
        `ff${intToHex[f]}${intToHex[s]}00`,
        `ff${intToHex[16 - f]}${intToHex[16 - s]}00`,
        `00ff${intToHex[f]}${intToHex[s]}`,
        `00${intToHex[f]}${intToHex[s]}ff`,
        `${intToHex[f]}${intToHex[s]}00ff`]
    [4 - subrange] + "90"

}
export const color = MAJOR.map(getColor)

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
