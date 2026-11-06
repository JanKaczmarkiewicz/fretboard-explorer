export const arr = (length: number) => Array(length).fill(null).map((_, i) => i)

export const random = <T extends unknown[] | string>(a: T): T[number] => a[Math.floor(Math.random() * a.length)]
