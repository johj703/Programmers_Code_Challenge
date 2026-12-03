/**
 * @param {string} a
 * @param {string} b
 * @return {string}
 */
var addBinary = function (a, b) {
    let i = a.length - 1;
    let j = b.length - 1;
    let carry = 0;
    const digits = [];

    while (i >= 0 || j >= 0 || carry > 0) {
        let sum = carry;
        if (i >= 0) {
            sum += Number(a[i]);
            i -= 1;
        }
        if (j >= 0) {
            sum += Number(b[j]);
            j -= 1;
        }
        digits.push(String(sum % 2));
        carry = Math.floor(sum / 2);
    }

    return digits.reverse().join('');
};