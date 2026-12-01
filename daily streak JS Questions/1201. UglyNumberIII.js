/**
 * @param {number} n
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
var nthUglyNumber = function(n, a, b, c) {
    const LIMIT = 2000000000;
    const CAP = LIMIT + 1;

    const gcd = (x, y) => {
        while (y !== 0) {
            [x, y] = [y, x % y];
        }
        return x;
    };

    const lcm = (x, y) => {
        if (x >= CAP || y >= CAP) return CAP;

        const divided = x / gcd(x, y);

        if (divided > LIMIT / y) return CAP;

        return divided * y;
    };

    const ab = lcm(a, b);
    const ac = lcm(a, c);
    const bc = lcm(b, c);
    const abc = lcm(ab, c);

    const count = (x) => {
        return Math.floor(x / a) +
               Math.floor(x / b) +
               Math.floor(x / c) -
               Math.floor(x / ab) -
               Math.floor(x / ac) -
               Math.floor(x / bc) +
               Math.floor(x / abc);
    };

    let left = 1;
    let right = LIMIT;

    while (left < right) {
        const mid = left + Math.floor((right - left) / 2);

        if (count(mid) >= n) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }

    return left;
};