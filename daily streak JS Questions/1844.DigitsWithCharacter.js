/**
 * @param {string} s
 * @return {string}
 */

var replaceDigits = function(s) {
    let result = s.split('');

    for (let i = 1; i < result.length; i += 2) {
        let shift = Number(result[i]);
        result[i] = String.fromCharCode(
            result[i - 1].charCodeAt(0) + shift
        );
    }

    return result.join('');
};
