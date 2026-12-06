/**
 * @param {number[]} nums
 */
var NumArray = function (nums) {
    this.prefix = [];
    let acc = 0;

    for (let idx = 0; idx < nums.length; idx += 1) {
        acc += nums[idx];
        this.prefix.push(acc);
    }
};

/**
 * @param {number} left
 * @param {number} right
 * @return {number}
 */
NumArray.prototype.sumRange = function (left, right) {
    if (left === 0) {
        return this.prefix[right];
    }
    return this.prefix[right] - this.prefix[left - 1];
};