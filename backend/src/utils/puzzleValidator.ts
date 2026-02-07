// Basic server-side validator to ensure submitted solution matches stored solution
export function validateSolution(submitted: number[][], solution: number[][]): boolean {
  if (submitted.length !== 9 || solution.length !== 9) return false;
  for (let r = 0; r < 9; r++) {
    if (submitted[r].length !== 9 || solution[r].length !== 9) return false;
    for (let c = 0; c < 9; c++) {
      if (submitted[r][c] !== solution[r][c]) return false;
    }
  }
  return true;
}
