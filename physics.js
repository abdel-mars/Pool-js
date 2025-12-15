function getAcceleration(obj) {
    if (obj.f != undefined && obj.m != undefined 
        && obj.f != 0 && obj.m != 0) {
            return obj.f/obj.m;
    } else if (obj.Δv != undefined && obj.Δt != undefined
        && obj.Δv != 0 && obj.Δt != 0) {
            return obj.Δv/obj.Δt;
    } else if (obj.d != undefined && obj.t != undefined
        && obj.d != 0 && obj.t != 0) {
            return obj.d*2/obj.t**2
    } else {
        return "impossible"
    }
}