/**
 * @param {number} num
 * @return {number}
 */
var findComplement = function (num) {
    let mask = 0;
    let current = num;

    while (current > 0) {
        mask = (mask << 1) | 1;
        current >>>= 1;
    }

    return num ^ mask;
};