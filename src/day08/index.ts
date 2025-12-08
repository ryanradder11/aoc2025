import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput
  .split("\n")
  .map(line => line
  .split(",")
  .map(Number))
  .map(([x, y, z]) => ({x, y, z}));

class DSU {
  parent: number[];
  size: number[];
  constructor(n: number) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.size = Array.from({ length: n }, () => 1);
  }
  find(a: number): number {
    // Check if the current node is its own parent
    if (this.parent[a] !== a) {
      const root = this.find(this.parent[a]);
      this.parent[a] = root;
    }
    // Return the root parent of the current node
    return this.parent[a];
  }
  union(a: number, b: number): boolean {
    let ra = this.find(a);
    let rb = this.find(b);
    if (ra === rb) return false;
    if (this.size[ra] < this.size[rb]) [ra, rb] = [rb, ra];
    this.parent[rb] = ra;
    this.size[ra] += this.size[rb];
    return true;
  }
}

const dist2 = (a: P, b: P) => {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const dz = a.z - b.z;
  return dx * dx + dy * dy + dz * dz;
};

const solve = (points: P[], hunderOrThousand: number) => {
  const n = points.length;
  const dsu = new DSU(n);

  const pairs: { i: number; j: number; d: number }[] = [];
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      pairs.push({ i, j, d: dist2(points[i], points[j]) });
    }
  }

  pairs.sort((a, b) => a.d - b.d);

  const K = Math.min(hunderOrThousand, pairs.length);
  for (let idx = 0; idx < K; idx++) {
    const { i, j } = pairs[idx];
    dsu.union(i, j);
  }

  // Compute component sizes
  const componentMap = new Map<number, number>();
  for (let i = 0; i < n; i++) {
    const r = dsu.find(i);
    componentMap.set(r, (componentMap.get(r) ?? 0) + 1);
  }
  const orderedSizes = [...componentMap.values()].sort((a, b) => b - a);
  while (orderedSizes.length < 3) orderedSizes.push(1); // pad if fewer than 3 components
  return orderedSizes[0] * orderedSizes[1] * orderedSizes[2];
};

const part1 = (rawInput: string) => {
  const points = parseInput(rawInput);
  const k = points.length === 20 ? 10 : 1000;
  return solve(points, k);
};

const part2 = (rawInput: string) => {
  const points = parseInput(rawInput);
  const n = points.length;
  const dsu = new DSU(n);

  const pairs: { i: number; j: number; d: number }[] = [];
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      pairs.push({ i, j, d: dist2(points[i], points[j]) });
    }
  }

  pairs.sort((a, b) => a.d - b.d);

  let lastConnection: { i: number; j: number } | null = null;
  for (const { i, j } of pairs) {
    if (dsu.union(i, j)) {
      lastConnection = { i, j };
      if (dsu.size[dsu.find(i)] === n) break; // All points connected
    }
  }

  if (!lastConnection) return 0; // No connection made

  // Multiply the X coordinates of the last connected pair
  const { i, j } = lastConnection;
  return points[i].x * points[j].x;
};

run({
  part1: {
    tests: [
      {
        input: `162,817,812
57,618,57
906,360,560
592,479,940
352,342,300
466,668,158
542,29,236
431,825,988
739,650,466
52,470,668
216,146,977
819,987,18
117,168,530
805,96,715
346,949,466
970,615,88
941,993,340
862,61,35
984,92,344
425,690,689`,
        expected: 40,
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
