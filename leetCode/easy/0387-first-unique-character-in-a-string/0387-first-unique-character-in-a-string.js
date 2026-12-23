/**
 * @param {string} s
 * @return {number}
 */
var firstUniqChar = function (s) {
    const counts = new Int32Array(26);

    for (let i = 0; i < s.length; i++) {
        counts[s.charCodeAt(i) - 97] += 1;
    }

    for (let i = 0; i < s.length; i++) {
        if (counts[s.charCodeAt(i) - 97] === 1) {
            return i;
        }
    }

    return -1;
};