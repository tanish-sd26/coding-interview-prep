/**
 * @param {number} n
 * @param {number[][]} restrictions
 * @param {number[][]} requests
 * @return {boolean[]}
 */
var friendRequests = function(n, restrictions, requests) {
    const parent = Array.from({ length: n }, (_, i) => i);
    const rank = new Array(n).fill(0);

    const find = (x) => {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    };

    const union = (x, y) => {
        let rootX = find(x);
        let rootY = find(y);

        if (rootX === rootY) return;

        if (rank[rootX] < rank[rootY]) {
            parent[rootX] = rootY;
        } else if (rank[rootX] > rank[rootY]) {
            parent[rootY] = rootX;
        } else {
            parent[rootY] = rootX;
            rank[rootX]++;
        }
    };

    const result = [];

    for (const [u, v] of requests) {
        const rootU = find(u);
        const rootV = find(v);

        // Already in the same group
        if (rootU === rootV) {
            result.push(true);
            continue;
        }

        let valid = true;

        // Check all restrictions before merging
        for (const [x, y] of restrictions) {
            const rootX = find(x);
            const rootY = find(y);

            if (
                (rootX === rootU && rootY === rootV) ||
                (rootX === rootV && rootY === rootU)
            ) {
                valid = false;
                break;
            }
        }

        if (valid) {
            union(rootU, rootV);
        }

        result.push(valid);
    }

    return result;
};