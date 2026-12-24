var objectWithoutPropertiesLoose = require('./z');
function _objectWithoutProperties(e, t) {
    if (null == e) {
        return {};
    }
    var o;
    var r;
    var i = objectWithoutPropertiesLoose(e, t);
    if (Object.getOwnPropertySymbols) {
        var p = Object.getOwnPropertySymbols(e);
        for (r = 0; r < p.length; r++) {
            o = p[r];
            t.indexOf(o) >= 0 || (Object.prototype.propertyIsEnumerable.call(e, o) && (i[o] = e[o]));
        }
    }
    return i;
}
module.exports = _objectWithoutProperties;
