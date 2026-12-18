/**
 * @param {number[][]} land
 * @return {number[][]}
 */

var findFarmland = function(land) {
    let m = land.length;
    let n = land[0].length;

    let ans = [];

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {

            if (land[i][j] === 1) {

                let r2 = i;
                let c2 = j;

                // Find bottom row
                while (r2 < m && land[r2][j] === 1) {
                    r2++;
                }

                // Find right column
                while (c2 < n && land[i][c2] === 1) {
                    c2++;
                }

                // Get last valid indices
                r2--;
                c2--;

                // Store coordinates
                ans.push([i, j, r2, c2]);

                // Mark visited cells
                for (let r = i; r <= r2; r++) {
                    for (let c = j; c <= c2; c++) {
                        land[r][c] = 0;
                    }
                }
            }
        }
    }

    return ans;
};
