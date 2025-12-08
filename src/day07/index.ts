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
  const grid = parseInput(rawInput);
  const numRows = grid.length;

  const findStartPosition = (grid: string[]): [number, number] => {
    for (let row = 0; row < grid.length; row++) {
      const col = grid[row].indexOf("S");
      if (col !== -1) {
        return [row, col];
      }
    }
    throw new Error("No starting position 'S' found");
  };

  const [startRow, startCol] = findStartPosition(grid);

  let activeTimelines = new Map<number, number>();
  activeTimelines.set(startCol, 1); // Start with one timeline at the starting position

  for (let currentRow = startRow + 1; currentRow < numRows; currentRow++) {
    const newTimelines = new Map<number, number>();

    for (const [col, count] of activeTimelines) {
      const cell = grid[currentRow][col];

      if (cell === "^") {
        // Beam splits into two new timelines
        newTimelines.set(col - 1, (newTimelines.get(col - 1) || 0) + count);
        newTimelines.set(col + 1, (newTimelines.get(col + 1) || 0) + count);
      } else {
        // Beam continues straight
        newTimelines.set(col, (newTimelines.get(col) || 0) + count);
      }
    }

    activeTimelines = newTimelines;
  }

  // Sum up all active timelines at the end
  return Array.from(activeTimelines.values()).reduce((sum, count) => sum + count, 0);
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
        expected: 40,
      },
    ],
    solution: part2,
  },
});