import run from "aocrunner";

const parseInput = (rawInput: string) => {
  return rawInput.split(",").map((range) => {
    const [start, end] = range.split("-").map(Number);
    return { start, end };
  });
};

const isInvalid = (number: number): boolean => {
  const str = number.toString();
  const len = str.length;
  if (len % 2 === 0) {
    const half = len / 2;
    return str.slice(0, half) === str.slice(half);
  }
  return false;
};

const isInvalid_pt2 = (number: number): boolean => {
  const str = number.toString();
  const len = str.length;

  for (let i = 1; i <= len / 2; i++) {
    if (len % i === 0) {
      const pattern = str.slice(0, i);
      if (pattern.repeat(len / i) === str) {
        return true;
      }
    }
  }

  return false;
};

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);
  return input.reduce((acc, { start, end }) => {
    for (let num = start; num <= end; num++) {
      if (isInvalid(num)) {
        acc += num;
      }
    }
    return acc;
  }, 0);
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);
  return input.reduce((acc, { start, end }) => {
    for (let num = start; num <= end; num++) {
      if (isInvalid_pt2(num)) {
        acc += num;
      }
    }
    return acc;
  }, 0);
};

run({
  part1: {
    tests: [
      {
        input: `11-22,95-115,998-1012,1188511880-1188511890,222220-222224,
1698522-1698528,446443-446449,38593856-38593862,565653-565659,
824824821-824824827,2121212118-2121212124`,
        expected: "1227775554",
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      // {
      //   input: ``,
      //   expected: "",
      // },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
