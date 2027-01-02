/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortedSquares = function (nums) {
    const n = nums.length;
    let r = nums.findIndex((x) => x >= 0);
    if (r === -1) r = n;
    let l = r - 1;
    const res = [];

    while (l >= 0 && r < n) {
        const lSq = nums[l] * nums[l];
        const rSq = nums[r] * nums[r];
        if (lSq < rSq) {
            res.push(lSq);
            l--;
        } else {
            res.push(rSq);
            r++;
        }
    }

    while (l >= 0) {
        res.push(nums[l] * nums[l]);
        l--;
    }

    while (r < n) {
        res.push(nums[r] * nums[r]);
        r++;
    }

    return res;
};