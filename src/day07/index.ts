import run from "aocrunner";

const parseInput = (rawInput: string) =>
  rawInput
    .split("\n");

const part1 = (rawInput: string) => {
  const grid = parseInput(rawInput);
  const numRows = grid.length;
  const numCols = grid[0].length;

  const findStartPosition = (grid: string[]): [number, number] => {
    for (let row = 0; row < grid.length; row++) {
      const col = grid[row].indexOf("S");
      if (col) {
        return [row, col];
      }
    }
  };

  const [startRow, startCol] = findStartPosition(grid);

  let activeBeams = new Set<number>([startCol]);
  let totalSplits = 0;

  for (let currentRow = startRow ; currentRow < numRows; currentRow++) {
    const newBeams = new Set<number>();

    for (const beamPosition of activeBeams) {

      const cell = grid[currentRow][beamPosition];

      if (cell === "^") {
        // Beam splits into two
        totalSplits++;
        newBeams.add(beamPosition - 1); // Beam goes left
        newBeams.add(beamPosition + 1); // Beam goes right
      } else {
        // Beam continues straight
        newBeams.add(beamPosition);
      }
    }

    activeBeams = newBeams;
  }

  return totalSplits;
};

const part2 = (rawInput: string) => {
  // (left unimplemented for now)
  return;
};

run({
  part1: {
    tests: [
      {
        input: `
.......S.......
...............
.......^.......
...............
......^.^......
...............
.....^.^.^.....
...............
....^.^...^....
...............
...^.^...^.^...
...............
..^...^.....^..
...............
.^.^.^.^.^...^.
...............`,
        expected: 21,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [],
    solution: part2,
  },
});