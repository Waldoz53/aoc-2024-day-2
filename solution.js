function isSafe(report) {
  const numbers = report.split(" ").map(Number);

  let direction = null; // 1 = increasing, -1 = decreasing

  for (let i = 1; i < numbers.length; i++) {
    const diff = numbers[i] - numbers[i - 1];
    const absDiff = Math.abs(diff);

    // step must be between 1 and 3
    if (absDiff < 1 || absDiff > 3) {
      return false;
    }

    const stepDirection = Math.sign(diff);

    // determine direction on first step
    if (direction === null) {
      direction = stepDirection;
    }

    // direction cannot change
    if (stepDirection !== direction) {
      return false;
    }
  }

  return true;
}

function countSafeReports(input) {
  const lines = input.trim().split("\n");
  let safeCount = 0;

  for (const line of lines) {
    if (isSafe(line)) {
      safeCount++;
    }
  }

  return safeCount;
}

function isSafeWithDampener(report) {
  if (isSafe(report)) {
    return true;
  }

  const numbers = report.split(" ").map(Number);

  for (let i = 0; i < numbers.length; i++) {
    const modified = numbers
      .filter((_, index) => index !== i)
      .join(" ");

    if (isSafe(modified)) {
      return true;
    }
  }

  return false;
}

function countSafeReportsWithDampener(input) {
  const lines = input.trim().split("\n");

  let safeCount = 0;

  for (const line of lines) {
    if (isSafeWithDampener(line)) {
      safeCount++;
    }
  }

  return safeCount;
}

module.exports = { isSafe, countSafeReports, isSafeWithDampener, countSafeReportsWithDampener };