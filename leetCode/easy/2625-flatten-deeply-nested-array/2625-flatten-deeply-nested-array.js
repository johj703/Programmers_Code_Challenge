/**
 * @param {Array} arr
 * @param {number} depth
 * @return {Array}
 */
var flat = function (arr, n) {
    const result = [];

    function dfs(currentArr, currentDepth) {
        for (let i = 0; i < currentArr.length; i += 1) {
            const item = currentArr[i];
            if (Array.isArray(item) && currentDepth < n) {
                dfs(item, currentDepth + 1);
            } else {
                result.push(item);
            }
        }
    }

    dfs(arr, 0);
    return result;
};