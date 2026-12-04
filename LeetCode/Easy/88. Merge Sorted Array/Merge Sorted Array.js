/**
 * @param {number[]} nums1
 * @param {number} m
 * @param {number[]} nums2
 * @param {number} n
 * @return {void} Do not return anything, modify nums1 in-place instead.
 */
var merge = function (nums1, m, nums2, n) {
    let firstIndex = m - 1;
    let secondIndex = n - 1;
    let writeIndex = m + n - 1;

    while (secondIndex >= 0) {
        if (firstIndex >= 0 && nums1[firstIndex] > nums2[secondIndex]) {
            nums1[writeIndex] = nums1[firstIndex];
            firstIndex -= 1;
        } else {
            nums1[writeIndex] = nums2[secondIndex];
            secondIndex -= 1;
        }
        writeIndex -= 1;
    }
};