export const arr = (length: number) => Array(length).fill(null).map((_, i) => i)

export const random = <T,>(a: T[]): T => a[Math.round(Math.random() * a.length)]
