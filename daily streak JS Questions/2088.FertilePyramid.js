/**
 * @param {number[][]} grid
 * @return {number}
 */

var countPyramids = function(grid) {
    const m = grid.length;
    const n = grid[0].length;

    let dp = Array.from({ length: m }, () => Array(n).fill(0));
    let count = 0;

    // Normal pyramids
    for (let i = m - 1; i >= 0; i--) {
        for (let j = 0; j < n; j++) {

            if (grid[i][j] === 1) {
                dp[i][j] = 1;

                if (i + 1 < m && j - 1 >= 0 && j + 1 < n) {
                    dp[i][j] += Math.min(
                        dp[i + 1][j - 1],
                        dp[i + 1][j],
                        dp[i + 1][j + 1]
                    );
                }

                count += dp[i][j] - 1;
            }
        }
    }

    // Inverse pyramids
    dp = Array.from({ length: m }, () => Array(n).fill(0));

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {

            if (grid[i][j] === 1) {
                dp[i][j] = 1;

                if (i - 1 >= 0 && j - 1 >= 0 && j + 1 < n) {
                    dp[i][j] += Math.min(
                        dp[i - 1][j - 1],
                        dp[i - 1][j],
                        dp[i - 1][j + 1]
                    );
                }

                count += dp[i][j] - 1;
            }
        }
    }

    return count;
};
