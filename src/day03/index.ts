import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split("\n");

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const sum = input.reduce((acc, row) => {
    const digits = row.split("").map((c) => parseInt(c, 10));
    if (digits.length < 2) return acc;

    // suffixMax[i] = max digit among positions i..end
    const suffixMax: number[] = Array(digits.length).fill(0);
    suffixMax[digits.length - 1] = digits[digits.length - 1];
    for (let i = digits.length - 2; i >= 0; i--) {
      suffixMax[i] = Math.max(digits[i], suffixMax[i + 1]);
    }

    // choose the best two-digit value with i < j
    let best = -1;
    for (let i = 0; i < digits.length - 1; i++) {
      const tens = digits[i];
      const ones = suffixMax[i + 1]; // best possible trailing digit
      const candidate = tens * 10 + ones;
      if (candidate > best) best = candidate;
    }

    return acc + (best >= 0 ? best : 0);
  }, 0);

  return String(sum);
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  return input;
};

run({
  part1: {
    tests: [
      {
        input: `987654321111111
811111111111119
234234234234278
818181911112111`,
        expected: "357",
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