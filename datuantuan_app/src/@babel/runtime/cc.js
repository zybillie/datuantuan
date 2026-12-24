var _typeof = require('./ag');
var toPrimitive = require('./cb');
function _toPropertyKey(r) {
    var t = toPrimitive(r, 'string');
    return 'symbol' === _typeof(t) ? t : String(t);
}
module.exports = _toPropertyKey;
