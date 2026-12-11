/**
 * @param {Function} fn
 * @return {Object}
 */
Array.prototype.groupBy = function (fn) {
    const result = {};

    for (let i = 0; i < this.length; i++) {
        const item = this[i];
        const key = fn(item);

        if (!Object.prototype.hasOwnProperty.call(result, key)) {
            result[key] = [];
        }

        result[key].push(item);
    }
    return result;
};