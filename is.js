is.num = function num(nb) {
    return typeof(nb) === "number";
}

is.nan = function nan(nan) {
    return typeof(nan) === "number" && isNaN(nan);
}

is.str = function str(s) {
    return typeof(s) === "string";
}

is.bool = function bool(b) {
    return typeof(b) === "boolean";
}

is.undef = function undef(u) {
    return typeof(u) === "undefined";
}

is.def = function def(d) {
    return d !== undefined;
}

is.arr = function arr(ar) {
    return Array.isArray(ar);
}

is.obj = function obj(o) {
    return o !== null && typeof(o) === "object" && !Array.isArray(o);
}

is.fun = function fun(func) {
    return typeof(func) === "function";
}

is.truthy = function truthy(t) {
    return !!t;
}

is.falsy = function falsy(f) {
    return !f;
}