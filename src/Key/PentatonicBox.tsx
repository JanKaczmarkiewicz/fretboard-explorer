import { NOTE_GAP_HORIZONTAL, NOTE_GAP_VERTICAL, NOTE_HEIGHT, NOTE_WIDTH } from "./layout";

const PentatonicBox = ({ kind, x: xIndex, y: yIndex, tilted = false
}: { kind: 1 | 2 | 3 | 4 | 5, x: number, y: number, tilted?: boolean }) => {
    const { x, y } = {
        x: xIndex * (NOTE_WIDTH + NOTE_GAP_HORIZONTAL),
        y: yIndex * (NOTE_HEIGHT + NOTE_GAP_VERTICAL)
    }

    const color = { 1: "blue", 2: "red", 3: "lightgreen", 4: "lightblue", 5: "orange" }[kind];

    const lineStyle = {
        fill: "none", strokeWidth: "4", stroke: color
    }

    const textStyle = {
        fill: color
    }

    const height2 = NOTE_HEIGHT * 2 + NOTE_GAP_VERTICAL - NOTE_HEIGHT;
    const width2 = NOTE_WIDTH * 2 + NOTE_GAP_HORIZONTAL * 1 - NOTE_WIDTH;
    const width3 = NOTE_WIDTH * 3 + NOTE_GAP_HORIZONTAL * 2 - NOTE_WIDTH;
    const width4 = NOTE_WIDTH * 4 + NOTE_GAP_HORIZONTAL * 3 - NOTE_WIDTH;

    const PADDING = 2


    if (tilted) {
        if (kind === 1) {
            let up = {
                x1: x + NOTE_WIDTH / 2 + 2 * PADDING,
                y1: y + NOTE_HEIGHT / 2 + PADDING,
                x2: x + NOTE_WIDTH / 2 + width3 - PADDING,
                y2: y + NOTE_HEIGHT / 2 + PADDING
            }
            let down = {
                x1: x + NOTE_WIDTH / 2 - (NOTE_WIDTH + NOTE_GAP_HORIZONTAL) + 2 * PADDING,
                y1: y + NOTE_HEIGHT / 2 + height2 - PADDING,
                x2: x + NOTE_WIDTH / 2 + width3 - PADDING,
                y2: y + NOTE_HEIGHT / 2 + height2 - PADDING
            }

            return <>
                <text x={Math.min(up.x1, down.x1) + (Math.max(up.x2, down.x2) - Math.min(up.x1, down.x1)) / 2 + 15} y={y + NOTE_HEIGHT + NOTE_GAP_VERTICAL} {...textStyle}>{kind}'</text>

                <line {...up} {...lineStyle} />
                <line {...down} {...lineStyle} />
                <line x1={up.x1} y1={up.y1} x2={down.x1} y2={down.y1} {...lineStyle} />
                <line x1={up.x2} y1={up.y2} x2={down.x2} y2={down.y2} {...lineStyle} />
            </>
        } else if (kind === 2) {
            let up = {
                x1: x + NOTE_WIDTH / 2 + PADDING,
                y1: y + NOTE_HEIGHT / 2 + PADDING,
                x2: x + NOTE_WIDTH / 2 + width4 - 2 * PADDING,
                y2: y + NOTE_HEIGHT / 2 + PADDING
            }
            let down = {
                x1: x + NOTE_WIDTH / 2 + PADDING,
                y1: y + NOTE_HEIGHT / 2 + height2 - PADDING,
                x2: x + NOTE_WIDTH / 2 + width3 - 2 * PADDING,
                y2: y + NOTE_HEIGHT / 2 + height2 - PADDING
            }

            return <>
                <text x={Math.min(up.x1, down.x1) + (Math.max(up.x2, down.x2) - Math.min(up.x1, down.x1)) / 2 - 15} y={y + NOTE_HEIGHT + NOTE_GAP_VERTICAL} {...textStyle}>{kind}'</text>

                <line {...up} {...lineStyle} />
                <line {...down} {...lineStyle} />
                <line x1={up.x1} y1={up.y1} x2={down.x1} y2={down.y1} {...lineStyle} />
                <line x1={up.x2} y1={up.y2} x2={down.x2} y2={down.y2} {...lineStyle} />
            </>
        }
        else if (kind === 3 || kind === 5) {
            let up = {
                x1: x + NOTE_WIDTH / 2 + 2 * PADDING,
                y1: y + NOTE_HEIGHT / 2 + PADDING,
                x2: x + NOTE_WIDTH / 2 + width3 - 2 * PADDING,
                y2: y + NOTE_HEIGHT / 2 + PADDING
            }
            let down = {
                x1: x + NOTE_WIDTH / 2 - (NOTE_WIDTH + NOTE_GAP_HORIZONTAL) + 2 * PADDING,
                y1: y + NOTE_HEIGHT / 2 + height2 - PADDING,
                x2: x + NOTE_WIDTH / 2 + width2 - 2 * PADDING,
                y2: y + NOTE_HEIGHT / 2 + height2 - PADDING
            }

            return <>
                <text x={Math.min(up.x1, down.x1) + (Math.max(up.x2, down.x2) - Math.min(up.x1, down.x1)) / 2} y={y + NOTE_HEIGHT + NOTE_GAP_VERTICAL} {...textStyle}>{kind}'</text>

                <line {...up} {...lineStyle} />
                <line {...down} {...lineStyle} />
                <line x1={up.x1} y1={up.y1} x2={down.x1} y2={down.y1} {...lineStyle} />
                <line x1={up.x2} y1={up.y2} x2={down.x2} y2={down.y2} {...lineStyle} />
            </>
        }
        else if (kind === 4) {
            let up = {
                x1: x + NOTE_WIDTH / 2 + 2 * PADDING,
                y1: y + NOTE_HEIGHT / 2 + PADDING,
                x2: x + NOTE_WIDTH / 2 + width4 - 2 * PADDING,
                y2: y + NOTE_HEIGHT / 2 + PADDING
            }
            let down = {
                x1: x + NOTE_WIDTH / 2 - (NOTE_WIDTH + NOTE_GAP_HORIZONTAL) + 2 * PADDING,
                y1: y + NOTE_HEIGHT / 2 + height2 - PADDING,
                x2: x + NOTE_WIDTH / 2 + width3 - 2 * PADDING,
                y2: y + NOTE_HEIGHT / 2 + height2 - PADDING
            }

            return <>
                <text x={Math.min(up.x1, down.x1) + (Math.max(up.x2, down.x2) - Math.min(up.x1, down.x1)) / 2} y={y + NOTE_HEIGHT + NOTE_GAP_VERTICAL} {...textStyle}>{kind}'</text>

                <line {...up} {...lineStyle} />
                <line {...down} {...lineStyle} />
                <line x1={up.x1} y1={up.y1} x2={down.x1} y2={down.y1} {...lineStyle} />
                <line x1={up.x2} y1={up.y2} x2={down.x2} y2={down.y2} {...lineStyle} />
            </>
        }

    } else {
        if (kind === 1) {
            let up = {
                x1: x + NOTE_WIDTH / 2 + PADDING,
                y1: y + NOTE_HEIGHT / 2 + PADDING,
                x2: x + NOTE_WIDTH / 2 + width3 - 2 * PADDING,
                y2: y + NOTE_HEIGHT / 2 + PADDING
            }
            let down = {
                x1: x + NOTE_WIDTH / 2 + PADDING,
                y1: y + NOTE_HEIGHT / 2 + height2 - PADDING,
                x2: x + NOTE_WIDTH / 2 + width4 - 2 * PADDING,
                y2: y + NOTE_HEIGHT / 2 + height2 - PADDING
            }

            return <>
                <text x={Math.min(up.x1, down.x1) + (Math.max(up.x2, down.x2) - Math.min(up.x1, down.x1)) / 2 - 15} y={y + NOTE_HEIGHT + NOTE_GAP_VERTICAL} {...textStyle}>{kind}</text>

                <line {...up} {...lineStyle} />
                <line {...down} {...lineStyle} />
                <line x1={up.x1} y1={up.y1} x2={down.x1} y2={down.y1} {...lineStyle} />
                <line x1={up.x2} y1={up.y2} x2={down.x2} y2={down.y2} {...lineStyle} />
            </>
        } else if (kind === 2) {
            let up = {
                x1: x + NOTE_WIDTH / 2 + 2 * PADDING,
                y1: y + NOTE_HEIGHT / 2 + PADDING,
                x2: x + NOTE_WIDTH / 2 + width4 - PADDING,
                y2: y + NOTE_HEIGHT / 2 + PADDING
            }
            let down = {
                x1: x + NOTE_WIDTH / 2 + (NOTE_WIDTH + NOTE_GAP_HORIZONTAL) + 2 * PADDING,
                y1: y + NOTE_HEIGHT / 2 + height2 - PADDING,
                x2: x + NOTE_WIDTH / 2 + width4 - PADDING,
                y2: y + NOTE_HEIGHT / 2 + height2 - PADDING
            }

            return <>
                <text x={Math.min(up.x1, down.x1) + (Math.max(up.x2, down.x2) - Math.min(up.x1, down.x1)) / 2 + 15} y={y + NOTE_HEIGHT + NOTE_GAP_VERTICAL} {...textStyle}>{kind}</text>

                <line {...up} {...lineStyle} />
                <line {...down} {...lineStyle} />
                <line x1={up.x1} y1={up.y1} x2={down.x1} y2={down.y1} {...lineStyle} />
                <line x1={up.x2} y1={up.y2} x2={down.x2} y2={down.y2} {...lineStyle} />
            </>
        }
        else if (kind === 3 || kind === 5) {
            return <>
                <text x={x + NOTE_WIDTH / 2 + width3 / 2} y={y + NOTE_HEIGHT + NOTE_GAP_VERTICAL} {...textStyle}>{kind}</text>
                <rect x={x + NOTE_WIDTH / 2 + PADDING} y={y + NOTE_HEIGHT / 2 + PADDING} width={width3 - PADDING * 2} height={height2 - PADDING * 2} {...lineStyle} />
            </>
        }
        else if (kind === 4) {
            return <>
                <text x={x + NOTE_WIDTH / 2 + width4 / 2} y={y + NOTE_HEIGHT + NOTE_GAP_VERTICAL} {...textStyle}>{kind}</text>
                <rect x={x + NOTE_WIDTH / 2 + PADDING} y={y + NOTE_HEIGHT / 2 + PADDING} width={width4 - PADDING * 2} height={height2 - PADDING * 2} {...lineStyle} />
            </>
        }
    }

    return <></>
}

export default PentatonicBox