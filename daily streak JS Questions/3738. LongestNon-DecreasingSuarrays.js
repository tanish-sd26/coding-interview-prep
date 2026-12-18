/**
 * @param {number[]} nums
 * @return {number}
 */

var longestSubarray = function(nums) {

    let n = nums.length;

    let left = new Array(n).fill(1);
    let right = new Array(n).fill(1);

    // Calculate left array
    for (let i = 1; i < n; i++) {

        if (nums[i] >= nums[i - 1]) {
            left[i] = left[i - 1] + 1;
        }
    }

    // Calculate right array
    for (let i = n - 2; i >= 0; i--) {

        if (nums[i] <= nums[i + 1]) {
            right[i] = right[i + 1] + 1;
        }
    }

    let ans = 1;

    // Check replacing each element
    for (let i = 0; i < n; i++) {

        let l = i > 0 ? left[i - 1] : 0;
        let r = i < n - 1 ? right[i + 1] : 0;

        // Replace current element and extend left
        ans = Math.max(ans, l + 1);

        // Replace current element and extend right
        ans = Math.max(ans, r + 1);

        // Join left and right portions
        if (i > 0 && i < n - 1 &&
            nums[i - 1] <= nums[i + 1]) {

            ans = Math.max(ans, l + 1 + r);
        }
    }

    return ans;
};
