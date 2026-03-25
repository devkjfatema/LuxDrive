var gv = Object.defineProperty;
var Kc = e => {
    throw TypeError(e)
}
;
var vv = (e, t, n) => t in e ? gv(e, t, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: n
}) : e[t] = n;
var $t = (e, t, n) => vv(e, typeof t != "symbol" ? t + "" : t, n)
  , Tl = (e, t, n) => t.has(e) || Kc("Cannot " + n);
var T = (e, t, n) => (Tl(e, t, "read from private field"),
n ? n.call(e) : t.get(e))
  , Z = (e, t, n) => t.has(e) ? Kc("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n)
  , U = (e, t, n, r) => (Tl(e, t, "write to private field"),
r ? r.call(e, n) : t.set(e, n),
n)
  , ke = (e, t, n) => (Tl(e, t, "access private method"),
n);
var Ti = (e, t, n, r) => ({
    set _(o) {
        U(e, t, o, n)
    },
    get _() {
        return T(e, t, r)
    }
});
function yv(e, t) {
    for (var n = 0; n < t.length; n++) {
        const r = t[n];
        if (typeof r != "string" && !Array.isArray(r)) {
            for (const o in r)
                if (o !== "default" && !(o in e)) {
                    const i = Object.getOwnPropertyDescriptor(r, o);
                    i && Object.defineProperty(e, o, i.get ? i : {
                        enumerable: !0,
                        get: () => r[o]
                    })
                }
        }
    }
    return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, {
        value: "Module"
    }))
}
(function() {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload"))
        return;
    for (const o of document.querySelectorAll('link[rel="modulepreload"]'))
        r(o);
    new MutationObserver(o => {
        for (const i of o)
            if (i.type === "childList")
                for (const s of i.addedNodes)
                    s.tagName === "LINK" && s.rel === "modulepreload" && r(s)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function n(o) {
        const i = {};
        return o.integrity && (i.integrity = o.integrity),
        o.referrerPolicy && (i.referrerPolicy = o.referrerPolicy),
        o.crossOrigin === "use-credentials" ? i.credentials = "include" : o.crossOrigin === "anonymous" ? i.credentials = "omit" : i.credentials = "same-origin",
        i
    }
    function r(o) {
        if (o.ep)
            return;
        o.ep = !0;
        const i = n(o);
        fetch(o.href, i)
    }
}
)();
function hi(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
var op = {
    exports: {}
}
  , Qs = {}
  , ip = {
    exports: {}
}
  , Y = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var mi = Symbol.for("react.element")
  , xv = Symbol.for("react.portal")
  , wv = Symbol.for("react.fragment")
  , Sv = Symbol.for("react.strict_mode")
  , Ev = Symbol.for("react.profiler")
  , Cv = Symbol.for("react.provider")
  , bv = Symbol.for("react.context")
  , kv = Symbol.for("react.forward_ref")
  , Tv = Symbol.for("react.suspense")
  , Pv = Symbol.for("react.memo")
  , Nv = Symbol.for("react.lazy")
  , Yc = Symbol.iterator;
function Rv(e) {
    return e === null || typeof e != "object" ? null : (e = Yc && e[Yc] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var sp = {
    isMounted: function() {
        return !1
    },
    enqueueForceUpdate: function() {},
    enqueueReplaceState: function() {},
    enqueueSetState: function() {}
}
  , lp = Object.assign
  , ap = {};
function co(e, t, n) {
    this.props = e,
    this.context = t,
    this.refs = ap,
    this.updater = n || sp
}
co.prototype.isReactComponent = {};
co.prototype.setState = function(e, t) {
    if (typeof e != "object" && typeof e != "function" && e != null)
        throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e, t, "setState")
}
;
co.prototype.forceUpdate = function(e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate")
}
;
function up() {}
up.prototype = co.prototype;
function Tu(e, t, n) {
    this.props = e,
    this.context = t,
    this.refs = ap,
    this.updater = n || sp
}
var Pu = Tu.prototype = new up;
Pu.constructor = Tu;
lp(Pu, co.prototype);
Pu.isPureReactComponent = !0;
var Gc = Array.isArray
  , cp = Object.prototype.hasOwnProperty
  , Nu = {
    current: null
}
  , dp = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function fp(e, t, n) {
    var r, o = {}, i = null, s = null;
    if (t != null)
        for (r in t.ref !== void 0 && (s = t.ref),
        t.key !== void 0 && (i = "" + t.key),
        t)
            cp.call(t, r) && !dp.hasOwnProperty(r) && (o[r] = t[r]);
    var l = arguments.length - 2;
    if (l === 1)
        o.children = n;
    else if (1 < l) {
        for (var a = Array(l), u = 0; u < l; u++)
            a[u] = arguments[u + 2];
        o.children = a
    }
    if (e && e.defaultProps)
        for (r in l = e.defaultProps,
        l)
            o[r] === void 0 && (o[r] = l[r]);
    return {
        $$typeof: mi,
        type: e,
        key: i,
        ref: s,
        props: o,
        _owner: Nu.current
    }
}
function jv(e, t) {
    return {
        $$typeof: mi,
        type: e.type,
        key: t,
        ref: e.ref,
        props: e.props,
        _owner: e._owner
    }
}
function Ru(e) {
    return typeof e == "object" && e !== null && e.$$typeof === mi
}
function Av(e) {
    var t = {
        "=": "=0",
        ":": "=2"
    };
    return "$" + e.replace(/[=:]/g, function(n) {
        return t[n]
    })
}
var qc = /\/+/g;
function Pl(e, t) {
    return typeof e == "object" && e !== null && e.key != null ? Av("" + e.key) : t.toString(36)
}
function qi(e, t, n, r, o) {
    var i = typeof e;
    (i === "undefined" || i === "boolean") && (e = null);
    var s = !1;
    if (e === null)
        s = !0;
    else
        switch (i) {
        case "string":
        case "number":
            s = !0;
            break;
        case "object":
            switch (e.$$typeof) {
            case mi:
            case xv:
                s = !0
            }
        }
    if (s)
        return s = e,
        o = o(s),
        e = r === "" ? "." + Pl(s, 0) : r,
        Gc(o) ? (n = "",
        e != null && (n = e.replace(qc, "$&/") + "/"),
        qi(o, t, n, "", function(u) {
            return u
        })) : o != null && (Ru(o) && (o = jv(o, n + (!o.key || s && s.key === o.key ? "" : ("" + o.key).replace(qc, "$&/") + "/") + e)),
        t.push(o)),
        1;
    if (s = 0,
    r = r === "" ? "." : r + ":",
    Gc(e))
        for (var l = 0; l < e.length; l++) {
            i = e[l];
            var a = r + Pl(i, l);
            s += qi(i, t, n, a, o)
        }
    else if (a = Rv(e),
    typeof a == "function")
        for (e = a.call(e),
        l = 0; !(i = e.next()).done; )
            i = i.value,
            a = r + Pl(i, l++),
            s += qi(i, t, n, a, o);
    else if (i === "object")
        throw t = String(e),
        Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
    return s
}
function Pi(e, t, n) {
    if (e == null)
        return e;
    var r = []
      , o = 0;
    return qi(e, r, "", "", function(i) {
        return t.call(n, i, o++)
    }),
    r
}
function Ov(e) {
    if (e._status === -1) {
        var t = e._result;
        t = t(),
        t.then(function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 1,
            e._result = n)
        }, function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 2,
            e._result = n)
        }),
        e._status === -1 && (e._status = 0,
        e._result = t)
    }
    if (e._status === 1)
        return e._result.default;
    throw e._result
}
var De = {
    current: null
}
  , Xi = {
    transition: null
}
  , _v = {
    ReactCurrentDispatcher: De,
    ReactCurrentBatchConfig: Xi,
    ReactCurrentOwner: Nu
};
function pp() {
    throw Error("act(...) is not supported in production builds of React.")
}
Y.Children = {
    map: Pi,
    forEach: function(e, t, n) {
        Pi(e, function() {
            t.apply(this, arguments)
        }, n)
    },
    count: function(e) {
        var t = 0;
        return Pi(e, function() {
            t++
        }),
        t
    },
    toArray: function(e) {
        return Pi(e, function(t) {
            return t
        }) || []
    },
    only: function(e) {
        if (!Ru(e))
            throw Error("React.Children.only expected to receive a single React element child.");
        return e
    }
};
Y.Component = co;
Y.Fragment = wv;
Y.Profiler = Ev;
Y.PureComponent = Tu;
Y.StrictMode = Sv;
Y.Suspense = Tv;
Y.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = _v;
Y.act = pp;
Y.cloneElement = function(e, t, n) {
    if (e == null)
        throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
    var r = lp({}, e.props)
      , o = e.key
      , i = e.ref
      , s = e._owner;
    if (t != null) {
        if (t.ref !== void 0 && (i = t.ref,
        s = Nu.current),
        t.key !== void 0 && (o = "" + t.key),
        e.type && e.type.defaultProps)
            var l = e.type.defaultProps;
        for (a in t)
            cp.call(t, a) && !dp.hasOwnProperty(a) && (r[a] = t[a] === void 0 && l !== void 0 ? l[a] : t[a])
    }
    var a = arguments.length - 2;
    if (a === 1)
        r.children = n;
    else if (1 < a) {
        l = Array(a);
        for (var u = 0; u < a; u++)
            l[u] = arguments[u + 2];
        r.children = l
    }
    return {
        $$typeof: mi,
        type: e.type,
        key: o,
        ref: i,
        props: r,
        _owner: s
    }
}
;
Y.createContext = function(e) {
    return e = {
        $$typeof: bv,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
        _defaultValue: null,
        _globalName: null
    },
    e.Provider = {
        $$typeof: Cv,
        _context: e
    },
    e.Consumer = e
}
;
Y.createElement = fp;
Y.createFactory = function(e) {
    var t = fp.bind(null, e);
    return t.type = e,
    t
}
;
Y.createRef = function() {
    return {
        current: null
    }
}
;
Y.forwardRef = function(e) {
    return {
        $$typeof: kv,
        render: e
    }
}
;
Y.isValidElement = Ru;
Y.lazy = function(e) {
    return {
        $$typeof: Nv,
        _payload: {
            _status: -1,
            _result: e
        },
        _init: Ov
    }
}
;
Y.memo = function(e, t) {
    return {
        $$typeof: Pv,
        type: e,
        compare: t === void 0 ? null : t
    }
}
;
Y.startTransition = function(e) {
    var t = Xi.transition;
    Xi.transition = {};
    try {
        e()
    } finally {
        Xi.transition = t
    }
}
;
Y.unstable_act = pp;
Y.useCallback = function(e, t) {
    return De.current.useCallback(e, t)
}
;
Y.useContext = function(e) {
    return De.current.useContext(e)
}
;
Y.useDebugValue = function() {}
;
Y.useDeferredValue = function(e) {
    return De.current.useDeferredValue(e)
}
;
Y.useEffect = function(e, t) {
    return De.current.useEffect(e, t)
}
;
Y.useId = function() {
    return De.current.useId()
}
;
Y.useImperativeHandle = function(e, t, n) {
    return De.current.useImperativeHandle(e, t, n)
}
;
Y.useInsertionEffect = function(e, t) {
    return De.current.useInsertionEffect(e, t)
}
;
Y.useLayoutEffect = function(e, t) {
    return De.current.useLayoutEffect(e, t)
}
;
Y.useMemo = function(e, t) {
    return De.current.useMemo(e, t)
}
;
Y.useReducer = function(e, t, n) {
    return De.current.useReducer(e, t, n)
}
;
Y.useRef = function(e) {
    return De.current.useRef(e)
}
;
Y.useState = function(e) {
    return De.current.useState(e)
}
;
Y.useSyncExternalStore = function(e, t, n) {
    return De.current.useSyncExternalStore(e, t, n)
}
;
Y.useTransition = function() {
    return De.current.useTransition()
}
;
Y.version = "18.3.1";
ip.exports = Y;
var S = ip.exports;
const N = hi(S)
  , hp = yv({
    __proto__: null,
    default: N
}, [S]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Mv = S
  , Lv = Symbol.for("react.element")
  , Dv = Symbol.for("react.fragment")
  , Iv = Object.prototype.hasOwnProperty
  , Fv = Mv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner
  , zv = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function mp(e, t, n) {
    var r, o = {}, i = null, s = null;
    n !== void 0 && (i = "" + n),
    t.key !== void 0 && (i = "" + t.key),
    t.ref !== void 0 && (s = t.ref);
    for (r in t)
        Iv.call(t, r) && !zv.hasOwnProperty(r) && (o[r] = t[r]);
    if (e && e.defaultProps)
        for (r in t = e.defaultProps,
        t)
            o[r] === void 0 && (o[r] = t[r]);
    return {
        $$typeof: Lv,
        type: e,
        key: i,
        ref: s,
        props: o,
        _owner: Fv.current
    }
}
Qs.Fragment = Dv;
Qs.jsx = mp;
Qs.jsxs = mp;
op.exports = Qs;
var m = op.exports
  , gp = {
    exports: {}
}
  , Ze = {}
  , vp = {
    exports: {}
}
  , yp = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
    function t(P, R) {
        var L = P.length;
        P.push(R);
        e: for (; 0 < L; ) {
            var V = L - 1 >>> 1
              , F = P[V];
            if (0 < o(F, R))
                P[V] = R,
                P[L] = F,
                L = V;
            else
                break e
        }
    }
    function n(P) {
        return P.length === 0 ? null : P[0]
    }
    function r(P) {
        if (P.length === 0)
            return null;
        var R = P[0]
          , L = P.pop();
        if (L !== R) {
            P[0] = L;
            e: for (var V = 0, F = P.length, K = F >>> 1; V < K; ) {
                var q = 2 * (V + 1) - 1
                  , he = P[q]
                  , be = q + 1
                  , J = P[be];
                if (0 > o(he, L))
                    be < F && 0 > o(J, he) ? (P[V] = J,
                    P[be] = L,
                    V = be) : (P[V] = he,
                    P[q] = L,
                    V = q);
                else if (be < F && 0 > o(J, L))
                    P[V] = J,
                    P[be] = L,
                    V = be;
                else
                    break e
            }
        }
        return R
    }
    function o(P, R) {
        var L = P.sortIndex - R.sortIndex;
        return L !== 0 ? L : P.id - R.id
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
        var i = performance;
        e.unstable_now = function() {
            return i.now()
        }
    } else {
        var s = Date
          , l = s.now();
        e.unstable_now = function() {
            return s.now() - l
        }
    }
    var a = []
      , u = []
      , c = 1
      , f = null
      , h = 3
      , d = !1
      , w = !1
      , y = !1
      , x = typeof setTimeout == "function" ? setTimeout : null
      , g = typeof clearTimeout == "function" ? clearTimeout : null
      , p = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function v(P) {
        for (var R = n(u); R !== null; ) {
            if (R.callback === null)
                r(u);
            else if (R.startTime <= P)
                r(u),
                R.sortIndex = R.expirationTime,
                t(a, R);
            else
                break;
            R = n(u)
        }
    }
    function E(P) {
        if (y = !1,
        v(P),
        !w)
            if (n(a) !== null)
                w = !0,
                $(C);
            else {
                var R = n(u);
                R !== null && H(E, R.startTime - P)
            }
    }
    function C(P, R) {
        w = !1,
        y && (y = !1,
        g(j),
        j = -1),
        d = !0;
        var L = h;
        try {
            for (v(R),
            f = n(a); f !== null && (!(f.expirationTime > R) || P && !z()); ) {
                var V = f.callback;
                if (typeof V == "function") {
                    f.callback = null,
                    h = f.priorityLevel;
                    var F = V(f.expirationTime <= R);
                    R = e.unstable_now(),
                    typeof F == "function" ? f.callback = F : f === n(a) && r(a),
                    v(R)
                } else
                    r(a);
                f = n(a)
            }
            if (f !== null)
                var K = !0;
            else {
                var q = n(u);
                q !== null && H(E, q.startTime - R),
                K = !1
            }
            return K
        } finally {
            f = null,
            h = L,
            d = !1
        }
    }
    var b = !1
      , k = null
      , j = -1
      , _ = 5
      , O = -1;
    function z() {
        return !(e.unstable_now() - O < _)
    }
    function I() {
        if (k !== null) {
            var P = e.unstable_now();
            O = P;
            var R = !0;
            try {
                R = k(!0, P)
            } finally {
                R ? Q() : (b = !1,
                k = null)
            }
        } else
            b = !1
    }
    var Q;
    if (typeof p == "function")
        Q = function() {
            p(I)
        }
        ;
    else if (typeof MessageChannel < "u") {
        var M = new MessageChannel
          , G = M.port2;
        M.port1.onmessage = I,
        Q = function() {
            G.postMessage(null)
        }
    } else
        Q = function() {
            x(I, 0)
        }
        ;
    function $(P) {
        k = P,
        b || (b = !0,
        Q())
    }
    function H(P, R) {
        j = x(function() {
            P(e.unstable_now())
        }, R)
    }
    e.unstable_IdlePriority = 5,
    e.unstable_ImmediatePriority = 1,
    e.unstable_LowPriority = 4,
    e.unstable_NormalPriority = 3,
    e.unstable_Profiling = null,
    e.unstable_UserBlockingPriority = 2,
    e.unstable_cancelCallback = function(P) {
        P.callback = null
    }
    ,
    e.unstable_continueExecution = function() {
        w || d || (w = !0,
        $(C))
    }
    ,
    e.unstable_forceFrameRate = function(P) {
        0 > P || 125 < P ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : _ = 0 < P ? Math.floor(1e3 / P) : 5
    }
    ,
    e.unstable_getCurrentPriorityLevel = function() {
        return h
    }
    ,
    e.unstable_getFirstCallbackNode = function() {
        return n(a)
    }
    ,
    e.unstable_next = function(P) {
        switch (h) {
        case 1:
        case 2:
        case 3:
            var R = 3;
            break;
        default:
            R = h
        }
        var L = h;
        h = R;
        try {
            return P()
        } finally {
            h = L
        }
    }
    ,
    e.unstable_pauseExecution = function() {}
    ,
    e.unstable_requestPaint = function() {}
    ,
    e.unstable_runWithPriority = function(P, R) {
        switch (P) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
            break;
        default:
            P = 3
        }
        var L = h;
        h = P;
        try {
            return R()
        } finally {
            h = L
        }
    }
    ,
    e.unstable_scheduleCallback = function(P, R, L) {
        var V = e.unstable_now();
        switch (typeof L == "object" && L !== null ? (L = L.delay,
        L = typeof L == "number" && 0 < L ? V + L : V) : L = V,
        P) {
        case 1:
            var F = -1;
            break;
        case 2:
            F = 250;
            break;
        case 5:
            F = 1073741823;
            break;
        case 4:
            F = 1e4;
            break;
        default:
            F = 5e3
        }
        return F = L + F,
        P = {
            id: c++,
            callback: R,
            priorityLevel: P,
            startTime: L,
            expirationTime: F,
            sortIndex: -1
        },
        L > V ? (P.sortIndex = L,
        t(u, P),
        n(a) === null && P === n(u) && (y ? (g(j),
        j = -1) : y = !0,
        H(E, L - V))) : (P.sortIndex = F,
        t(a, P),
        w || d || (w = !0,
        $(C))),
        P
    }
    ,
    e.unstable_shouldYield = z,
    e.unstable_wrapCallback = function(P) {
        var R = h;
        return function() {
            var L = h;
            h = R;
            try {
                return P.apply(this, arguments)
            } finally {
                h = L
            }
        }
    }
}
)(yp);
vp.exports = yp;
var $v = vp.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Bv = S
  , Xe = $v;
function A(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
}
var xp = new Set
  , Wo = {};
function hr(e, t) {
    to(e, t),
    to(e + "Capture", t)
}
function to(e, t) {
    for (Wo[e] = t,
    e = 0; e < t.length; e++)
        xp.add(t[e])
}
var qt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
  , da = Object.prototype.hasOwnProperty
  , Uv = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/
  , Xc = {}
  , Zc = {};
function Hv(e) {
    return da.call(Zc, e) ? !0 : da.call(Xc, e) ? !1 : Uv.test(e) ? Zc[e] = !0 : (Xc[e] = !0,
    !1)
}
function Vv(e, t, n, r) {
    if (n !== null && n.type === 0)
        return !1;
    switch (typeof t) {
    case "function":
    case "symbol":
        return !0;
    case "boolean":
        return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5),
        e !== "data-" && e !== "aria-");
    default:
        return !1
    }
}
function Wv(e, t, n, r) {
    if (t === null || typeof t > "u" || Vv(e, t, n, r))
        return !0;
    if (r)
        return !1;
    if (n !== null)
        switch (n.type) {
        case 3:
            return !t;
        case 4:
            return t === !1;
        case 5:
            return isNaN(t);
        case 6:
            return isNaN(t) || 1 > t
        }
    return !1
}
function Ie(e, t, n, r, o, i, s) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4,
    this.attributeName = r,
    this.attributeNamespace = o,
    this.mustUseProperty = n,
    this.propertyName = e,
    this.type = t,
    this.sanitizeURL = i,
    this.removeEmptyString = s
}
var Ce = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    Ce[e] = new Ie(e,0,!1,e,null,!1,!1)
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    Ce[t] = new Ie(t,1,!1,e[1],null,!1,!1)
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    Ce[e] = new Ie(e,2,!1,e.toLowerCase(),null,!1,!1)
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    Ce[e] = new Ie(e,2,!1,e,null,!1,!1)
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    Ce[e] = new Ie(e,3,!1,e.toLowerCase(),null,!1,!1)
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
    Ce[e] = new Ie(e,3,!0,e,null,!1,!1)
});
["capture", "download"].forEach(function(e) {
    Ce[e] = new Ie(e,4,!1,e,null,!1,!1)
});
["cols", "rows", "size", "span"].forEach(function(e) {
    Ce[e] = new Ie(e,6,!1,e,null,!1,!1)
});
["rowSpan", "start"].forEach(function(e) {
    Ce[e] = new Ie(e,5,!1,e.toLowerCase(),null,!1,!1)
});
var ju = /[\-:]([a-z])/g;
function Au(e) {
    return e[1].toUpperCase()
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(ju, Au);
    Ce[t] = new Ie(t,1,!1,e,null,!1,!1)
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(ju, Au);
    Ce[t] = new Ie(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(ju, Au);
    Ce[t] = new Ie(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)
});
["tabIndex", "crossOrigin"].forEach(function(e) {
    Ce[e] = new Ie(e,1,!1,e.toLowerCase(),null,!1,!1)
});
Ce.xlinkHref = new Ie("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);
["src", "href", "action", "formAction"].forEach(function(e) {
    Ce[e] = new Ie(e,1,!1,e.toLowerCase(),null,!0,!0)
});
function Ou(e, t, n, r) {
    var o = Ce.hasOwnProperty(t) ? Ce[t] : null;
    (o !== null ? o.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (Wv(t, n, o, r) && (n = null),
    r || o === null ? Hv(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : o.mustUseProperty ? e[o.propertyName] = n === null ? o.type === 3 ? !1 : "" : n : (t = o.attributeName,
    r = o.attributeNamespace,
    n === null ? e.removeAttribute(t) : (o = o.type,
    n = o === 3 || o === 4 && n === !0 ? "" : "" + n,
    r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
}
var nn = Bv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
  , Ni = Symbol.for("react.element")
  , br = Symbol.for("react.portal")
  , kr = Symbol.for("react.fragment")
  , _u = Symbol.for("react.strict_mode")
  , fa = Symbol.for("react.profiler")
  , wp = Symbol.for("react.provider")
  , Sp = Symbol.for("react.context")
  , Mu = Symbol.for("react.forward_ref")
  , pa = Symbol.for("react.suspense")
  , ha = Symbol.for("react.suspense_list")
  , Lu = Symbol.for("react.memo")
  , mn = Symbol.for("react.lazy")
  , Ep = Symbol.for("react.offscreen")
  , Jc = Symbol.iterator;
function xo(e) {
    return e === null || typeof e != "object" ? null : (e = Jc && e[Jc] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var ce = Object.assign, Nl;
function Ao(e) {
    if (Nl === void 0)
        try {
            throw Error()
        } catch (n) {
            var t = n.stack.trim().match(/\n( *(at )?)/);
            Nl = t && t[1] || ""
        }
    return `
` + Nl + e
}
var Rl = !1;
function jl(e, t) {
    if (!e || Rl)
        return "";
    Rl = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
        if (t)
            if (t = function() {
                throw Error()
            }
            ,
            Object.defineProperty(t.prototype, "props", {
                set: function() {
                    throw Error()
                }
            }),
            typeof Reflect == "object" && Reflect.construct) {
                try {
                    Reflect.construct(t, [])
                } catch (u) {
                    var r = u
                }
                Reflect.construct(e, [], t)
            } else {
                try {
                    t.call()
                } catch (u) {
                    r = u
                }
                e.call(t.prototype)
            }
        else {
            try {
                throw Error()
            } catch (u) {
                r = u
            }
            e()
        }
    } catch (u) {
        if (u && r && typeof u.stack == "string") {
            for (var o = u.stack.split(`
`), i = r.stack.split(`
`), s = o.length - 1, l = i.length - 1; 1 <= s && 0 <= l && o[s] !== i[l]; )
                l--;
            for (; 1 <= s && 0 <= l; s--,
            l--)
                if (o[s] !== i[l]) {
                    if (s !== 1 || l !== 1)
                        do
                            if (s--,
                            l--,
                            0 > l || o[s] !== i[l]) {
                                var a = `
` + o[s].replace(" at new ", " at ");
                                return e.displayName && a.includes("<anonymous>") && (a = a.replace("<anonymous>", e.displayName)),
                                a
                            }
                        while (1 <= s && 0 <= l);
                    break
                }
        }
    } finally {
        Rl = !1,
        Error.prepareStackTrace = n
    }
    return (e = e ? e.displayName || e.name : "") ? Ao(e) : ""
}
function Qv(e) {
    switch (e.tag) {
    case 5:
        return Ao(e.type);
    case 16:
        return Ao("Lazy");
    case 13:
        return Ao("Suspense");
    case 19:
        return Ao("SuspenseList");
    case 0:
    case 2:
    case 15:
        return e = jl(e.type, !1),
        e;
    case 11:
        return e = jl(e.type.render, !1),
        e;
    case 1:
        return e = jl(e.type, !0),
        e;
    default:
        return ""
    }
}
function ma(e) {
    if (e == null)
        return null;
    if (typeof e == "function")
        return e.displayName || e.name || null;
    if (typeof e == "string")
        return e;
    switch (e) {
    case kr:
        return "Fragment";
    case br:
        return "Portal";
    case fa:
        return "Profiler";
    case _u:
        return "StrictMode";
    case pa:
        return "Suspense";
    case ha:
        return "SuspenseList"
    }
    if (typeof e == "object")
        switch (e.$$typeof) {
        case Sp:
            return (e.displayName || "Context") + ".Consumer";
        case wp:
            return (e._context.displayName || "Context") + ".Provider";
        case Mu:
            var t = e.render;
            return e = e.displayName,
            e || (e = t.displayName || t.name || "",
            e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"),
            e;
        case Lu:
            return t = e.displayName || null,
            t !== null ? t : ma(e.type) || "Memo";
        case mn:
            t = e._payload,
            e = e._init;
            try {
                return ma(e(t))
            } catch {}
        }
    return null
}
function Kv(e) {
    var t = e.type;
    switch (e.tag) {
    case 24:
        return "Cache";
    case 9:
        return (t.displayName || "Context") + ".Consumer";
    case 10:
        return (t._context.displayName || "Context") + ".Provider";
    case 18:
        return "DehydratedFragment";
    case 11:
        return e = t.render,
        e = e.displayName || e.name || "",
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
    case 7:
        return "Fragment";
    case 5:
        return t;
    case 4:
        return "Portal";
    case 3:
        return "Root";
    case 6:
        return "Text";
    case 16:
        return ma(t);
    case 8:
        return t === _u ? "StrictMode" : "Mode";
    case 22:
        return "Offscreen";
    case 12:
        return "Profiler";
    case 21:
        return "Scope";
    case 13:
        return "Suspense";
    case 19:
        return "SuspenseList";
    case 25:
        return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
        if (typeof t == "function")
            return t.displayName || t.name || null;
        if (typeof t == "string")
            return t
    }
    return null
}
function Ln(e) {
    switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
        return e;
    case "object":
        return e;
    default:
        return ""
    }
}
function Cp(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
}
function Yv(e) {
    var t = Cp(e) ? "checked" : "value"
      , n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t)
      , r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
        var o = n.get
          , i = n.set;
        return Object.defineProperty(e, t, {
            configurable: !0,
            get: function() {
                return o.call(this)
            },
            set: function(s) {
                r = "" + s,
                i.call(this, s)
            }
        }),
        Object.defineProperty(e, t, {
            enumerable: n.enumerable
        }),
        {
            getValue: function() {
                return r
            },
            setValue: function(s) {
                r = "" + s
            },
            stopTracking: function() {
                e._valueTracker = null,
                delete e[t]
            }
        }
    }
}
function Ri(e) {
    e._valueTracker || (e._valueTracker = Yv(e))
}
function bp(e) {
    if (!e)
        return !1;
    var t = e._valueTracker;
    if (!t)
        return !0;
    var n = t.getValue()
      , r = "";
    return e && (r = Cp(e) ? e.checked ? "true" : "false" : e.value),
    e = r,
    e !== n ? (t.setValue(e),
    !0) : !1
}
function hs(e) {
    if (e = e || (typeof document < "u" ? document : void 0),
    typeof e > "u")
        return null;
    try {
        return e.activeElement || e.body
    } catch {
        return e.body
    }
}
function ga(e, t) {
    var n = t.checked;
    return ce({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: n ?? e._wrapperState.initialChecked
    })
}
function ed(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue
      , r = t.checked != null ? t.checked : t.defaultChecked;
    n = Ln(t.value != null ? t.value : n),
    e._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
    }
}
function kp(e, t) {
    t = t.checked,
    t != null && Ou(e, "checked", t, !1)
}
function va(e, t) {
    kp(e, t);
    var n = Ln(t.value)
      , r = t.type;
    if (n != null)
        r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
        e.removeAttribute("value");
        return
    }
    t.hasOwnProperty("value") ? ya(e, t.type, n) : t.hasOwnProperty("defaultValue") && ya(e, t.type, Ln(t.defaultValue)),
    t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
}
function td(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
        var r = t.type;
        if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null))
            return;
        t = "" + e._wrapperState.initialValue,
        n || t === e.value || (e.value = t),
        e.defaultValue = t
    }
    n = e.name,
    n !== "" && (e.name = ""),
    e.defaultChecked = !!e._wrapperState.initialChecked,
    n !== "" && (e.name = n)
}
function ya(e, t, n) {
    (t !== "number" || hs(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n))
}
var Oo = Array.isArray;
function Dr(e, t, n, r) {
    if (e = e.options,
    t) {
        t = {};
        for (var o = 0; o < n.length; o++)
            t["$" + n[o]] = !0;
        for (n = 0; n < e.length; n++)
            o = t.hasOwnProperty("$" + e[n].value),
            e[n].selected !== o && (e[n].selected = o),
            o && r && (e[n].defaultSelected = !0)
    } else {
        for (n = "" + Ln(n),
        t = null,
        o = 0; o < e.length; o++) {
            if (e[o].value === n) {
                e[o].selected = !0,
                r && (e[o].defaultSelected = !0);
                return
            }
            t !== null || e[o].disabled || (t = e[o])
        }
        t !== null && (t.selected = !0)
    }
}
function xa(e, t) {
    if (t.dangerouslySetInnerHTML != null)
        throw Error(A(91));
    return ce({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: "" + e._wrapperState.initialValue
    })
}
function nd(e, t) {
    var n = t.value;
    if (n == null) {
        if (n = t.children,
        t = t.defaultValue,
        n != null) {
            if (t != null)
                throw Error(A(92));
            if (Oo(n)) {
                if (1 < n.length)
                    throw Error(A(93));
                n = n[0]
            }
            t = n
        }
        t == null && (t = ""),
        n = t
    }
    e._wrapperState = {
        initialValue: Ln(n)
    }
}
function Tp(e, t) {
    var n = Ln(t.value)
      , r = Ln(t.defaultValue);
    n != null && (n = "" + n,
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r)
}
function rd(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
}
function Pp(e) {
    switch (e) {
    case "svg":
        return "http://www.w3.org/2000/svg";
    case "math":
        return "http://www.w3.org/1998/Math/MathML";
    default:
        return "http://www.w3.org/1999/xhtml"
    }
}
function wa(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Pp(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
}
var ji, Np = function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, o) {
        MSApp.execUnsafeLocalFunction(function() {
            return e(t, n, r, o)
        })
    }
    : e
}(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML"in e)
        e.innerHTML = t;
    else {
        for (ji = ji || document.createElement("div"),
        ji.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
        t = ji.firstChild; e.firstChild; )
            e.removeChild(e.firstChild);
        for (; t.firstChild; )
            e.appendChild(t.firstChild)
    }
});
function Qo(e, t) {
    if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
            n.nodeValue = t;
            return
        }
    }
    e.textContent = t
}
var Lo = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
}
  , Gv = ["Webkit", "ms", "Moz", "O"];
Object.keys(Lo).forEach(function(e) {
    Gv.forEach(function(t) {
        t = t + e.charAt(0).toUpperCase() + e.substring(1),
        Lo[t] = Lo[e]
    })
});
function Rp(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Lo.hasOwnProperty(e) && Lo[e] ? ("" + t).trim() : t + "px"
}
function jp(e, t) {
    e = e.style;
    for (var n in t)
        if (t.hasOwnProperty(n)) {
            var r = n.indexOf("--") === 0
              , o = Rp(n, t[n], r);
            n === "float" && (n = "cssFloat"),
            r ? e.setProperty(n, o) : e[n] = o
        }
}
var qv = ce({
    menuitem: !0
}, {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0
});
function Sa(e, t) {
    if (t) {
        if (qv[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
            throw Error(A(137, e));
        if (t.dangerouslySetInnerHTML != null) {
            if (t.children != null)
                throw Error(A(60));
            if (typeof t.dangerouslySetInnerHTML != "object" || !("__html"in t.dangerouslySetInnerHTML))
                throw Error(A(61))
        }
        if (t.style != null && typeof t.style != "object")
            throw Error(A(62))
    }
}
function Ea(e, t) {
    if (e.indexOf("-") === -1)
        return typeof t.is == "string";
    switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
        return !1;
    default:
        return !0
    }
}
var Ca = null;
function Du(e) {
    return e = e.target || e.srcElement || window,
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
}
var ba = null
  , Ir = null
  , Fr = null;
function od(e) {
    if (e = yi(e)) {
        if (typeof ba != "function")
            throw Error(A(280));
        var t = e.stateNode;
        t && (t = Xs(t),
        ba(e.stateNode, e.type, t))
    }
}
function Ap(e) {
    Ir ? Fr ? Fr.push(e) : Fr = [e] : Ir = e
}
function Op() {
    if (Ir) {
        var e = Ir
          , t = Fr;
        if (Fr = Ir = null,
        od(e),
        t)
            for (e = 0; e < t.length; e++)
                od(t[e])
    }
}
function _p(e, t) {
    return e(t)
}
function Mp() {}
var Al = !1;
function Lp(e, t, n) {
    if (Al)
        return e(t, n);
    Al = !0;
    try {
        return _p(e, t, n)
    } finally {
        Al = !1,
        (Ir !== null || Fr !== null) && (Mp(),
        Op())
    }
}
function Ko(e, t) {
    var n = e.stateNode;
    if (n === null)
        return null;
    var r = Xs(n);
    if (r === null)
        return null;
    n = r[t];
    e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
        (r = !r.disabled) || (e = e.type,
        r = !(e === "button" || e === "input" || e === "select" || e === "textarea")),
        e = !r;
        break e;
    default:
        e = !1
    }
    if (e)
        return null;
    if (n && typeof n != "function")
        throw Error(A(231, t, typeof n));
    return n
}
var ka = !1;
if (qt)
    try {
        var wo = {};
        Object.defineProperty(wo, "passive", {
            get: function() {
                ka = !0
            }
        }),
        window.addEventListener("test", wo, wo),
        window.removeEventListener("test", wo, wo)
    } catch {
        ka = !1
    }
function Xv(e, t, n, r, o, i, s, l, a) {
    var u = Array.prototype.slice.call(arguments, 3);
    try {
        t.apply(n, u)
    } catch (c) {
        this.onError(c)
    }
}
var Do = !1
  , ms = null
  , gs = !1
  , Ta = null
  , Zv = {
    onError: function(e) {
        Do = !0,
        ms = e
    }
};
function Jv(e, t, n, r, o, i, s, l, a) {
    Do = !1,
    ms = null,
    Xv.apply(Zv, arguments)
}
function ey(e, t, n, r, o, i, s, l, a) {
    if (Jv.apply(this, arguments),
    Do) {
        if (Do) {
            var u = ms;
            Do = !1,
            ms = null
        } else
            throw Error(A(198));
        gs || (gs = !0,
        Ta = u)
    }
}
function mr(e) {
    var t = e
      , n = e;
    if (e.alternate)
        for (; t.return; )
            t = t.return;
    else {
        e = t;
        do
            t = e,
            t.flags & 4098 && (n = t.return),
            e = t.return;
        while (e)
    }
    return t.tag === 3 ? n : null
}
function Dp(e) {
    if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate,
        e !== null && (t = e.memoizedState)),
        t !== null)
            return t.dehydrated
    }
    return null
}
function id(e) {
    if (mr(e) !== e)
        throw Error(A(188))
}
function ty(e) {
    var t = e.alternate;
    if (!t) {
        if (t = mr(e),
        t === null)
            throw Error(A(188));
        return t !== e ? null : e
    }
    for (var n = e, r = t; ; ) {
        var o = n.return;
        if (o === null)
            break;
        var i = o.alternate;
        if (i === null) {
            if (r = o.return,
            r !== null) {
                n = r;
                continue
            }
            break
        }
        if (o.child === i.child) {
            for (i = o.child; i; ) {
                if (i === n)
                    return id(o),
                    e;
                if (i === r)
                    return id(o),
                    t;
                i = i.sibling
            }
            throw Error(A(188))
        }
        if (n.return !== r.return)
            n = o,
            r = i;
        else {
            for (var s = !1, l = o.child; l; ) {
                if (l === n) {
                    s = !0,
                    n = o,
                    r = i;
                    break
                }
                if (l === r) {
                    s = !0,
                    r = o,
                    n = i;
                    break
                }
                l = l.sibling
            }
            if (!s) {
                for (l = i.child; l; ) {
                    if (l === n) {
                        s = !0,
                        n = i,
                        r = o;
                        break
                    }
                    if (l === r) {
                        s = !0,
                        r = i,
                        n = o;
                        break
                    }
                    l = l.sibling
                }
                if (!s)
                    throw Error(A(189))
            }
        }
        if (n.alternate !== r)
            throw Error(A(190))
    }
    if (n.tag !== 3)
        throw Error(A(188));
    return n.stateNode.current === n ? e : t
}
function Ip(e) {
    return e = ty(e),
    e !== null ? Fp(e) : null
}
function Fp(e) {
    if (e.tag === 5 || e.tag === 6)
        return e;
    for (e = e.child; e !== null; ) {
        var t = Fp(e);
        if (t !== null)
            return t;
        e = e.sibling
    }
    return null
}
var zp = Xe.unstable_scheduleCallback
  , sd = Xe.unstable_cancelCallback
  , ny = Xe.unstable_shouldYield
  , ry = Xe.unstable_requestPaint
  , pe = Xe.unstable_now
  , oy = Xe.unstable_getCurrentPriorityLevel
  , Iu = Xe.unstable_ImmediatePriority
  , $p = Xe.unstable_UserBlockingPriority
  , vs = Xe.unstable_NormalPriority
  , iy = Xe.unstable_LowPriority
  , Bp = Xe.unstable_IdlePriority
  , Ks = null
  , Mt = null;
function sy(e) {
    if (Mt && typeof Mt.onCommitFiberRoot == "function")
        try {
            Mt.onCommitFiberRoot(Ks, e, void 0, (e.current.flags & 128) === 128)
        } catch {}
}
var St = Math.clz32 ? Math.clz32 : uy
  , ly = Math.log
  , ay = Math.LN2;
function uy(e) {
    return e >>>= 0,
    e === 0 ? 32 : 31 - (ly(e) / ay | 0) | 0
}
var Ai = 64
  , Oi = 4194304;
function _o(e) {
    switch (e & -e) {
    case 1:
        return 1;
    case 2:
        return 2;
    case 4:
        return 4;
    case 8:
        return 8;
    case 16:
        return 16;
    case 32:
        return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
        return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
        return e & 130023424;
    case 134217728:
        return 134217728;
    case 268435456:
        return 268435456;
    case 536870912:
        return 536870912;
    case 1073741824:
        return 1073741824;
    default:
        return e
    }
}
function ys(e, t) {
    var n = e.pendingLanes;
    if (n === 0)
        return 0;
    var r = 0
      , o = e.suspendedLanes
      , i = e.pingedLanes
      , s = n & 268435455;
    if (s !== 0) {
        var l = s & ~o;
        l !== 0 ? r = _o(l) : (i &= s,
        i !== 0 && (r = _o(i)))
    } else
        s = n & ~o,
        s !== 0 ? r = _o(s) : i !== 0 && (r = _o(i));
    if (r === 0)
        return 0;
    if (t !== 0 && t !== r && !(t & o) && (o = r & -r,
    i = t & -t,
    o >= i || o === 16 && (i & 4194240) !== 0))
        return t;
    if (r & 4 && (r |= n & 16),
    t = e.entangledLanes,
    t !== 0)
        for (e = e.entanglements,
        t &= r; 0 < t; )
            n = 31 - St(t),
            o = 1 << n,
            r |= e[n],
            t &= ~o;
    return r
}
function cy(e, t) {
    switch (e) {
    case 1:
    case 2:
    case 4:
        return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
        return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
        return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
        return -1;
    default:
        return -1
    }
}
function dy(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, o = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
        var s = 31 - St(i)
          , l = 1 << s
          , a = o[s];
        a === -1 ? (!(l & n) || l & r) && (o[s] = cy(l, t)) : a <= t && (e.expiredLanes |= l),
        i &= ~l
    }
}
function Pa(e) {
    return e = e.pendingLanes & -1073741825,
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
}
function Up() {
    var e = Ai;
    return Ai <<= 1,
    !(Ai & 4194240) && (Ai = 64),
    e
}
function Ol(e) {
    for (var t = [], n = 0; 31 > n; n++)
        t.push(e);
    return t
}
function gi(e, t, n) {
    e.pendingLanes |= t,
    t !== 536870912 && (e.suspendedLanes = 0,
    e.pingedLanes = 0),
    e = e.eventTimes,
    t = 31 - St(t),
    e[t] = n
}
function fy(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t,
    e.suspendedLanes = 0,
    e.pingedLanes = 0,
    e.expiredLanes &= t,
    e.mutableReadLanes &= t,
    e.entangledLanes &= t,
    t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
        var o = 31 - St(n)
          , i = 1 << o;
        t[o] = 0,
        r[o] = -1,
        e[o] = -1,
        n &= ~i
    }
}
function Fu(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
        var r = 31 - St(n)
          , o = 1 << r;
        o & t | e[r] & t && (e[r] |= t),
        n &= ~o
    }
}
var ee = 0;
function Hp(e) {
    return e &= -e,
    1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1
}
var Vp, zu, Wp, Qp, Kp, Na = !1, _i = [], Pn = null, Nn = null, Rn = null, Yo = new Map, Go = new Map, vn = [], py = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function ld(e, t) {
    switch (e) {
    case "focusin":
    case "focusout":
        Pn = null;
        break;
    case "dragenter":
    case "dragleave":
        Nn = null;
        break;
    case "mouseover":
    case "mouseout":
        Rn = null;
        break;
    case "pointerover":
    case "pointerout":
        Yo.delete(t.pointerId);
        break;
    case "gotpointercapture":
    case "lostpointercapture":
        Go.delete(t.pointerId)
    }
}
function So(e, t, n, r, o, i) {
    return e === null || e.nativeEvent !== i ? (e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: i,
        targetContainers: [o]
    },
    t !== null && (t = yi(t),
    t !== null && zu(t)),
    e) : (e.eventSystemFlags |= r,
    t = e.targetContainers,
    o !== null && t.indexOf(o) === -1 && t.push(o),
    e)
}
function hy(e, t, n, r, o) {
    switch (t) {
    case "focusin":
        return Pn = So(Pn, e, t, n, r, o),
        !0;
    case "dragenter":
        return Nn = So(Nn, e, t, n, r, o),
        !0;
    case "mouseover":
        return Rn = So(Rn, e, t, n, r, o),
        !0;
    case "pointerover":
        var i = o.pointerId;
        return Yo.set(i, So(Yo.get(i) || null, e, t, n, r, o)),
        !0;
    case "gotpointercapture":
        return i = o.pointerId,
        Go.set(i, So(Go.get(i) || null, e, t, n, r, o)),
        !0
    }
    return !1
}
function Yp(e) {
    var t = qn(e.target);
    if (t !== null) {
        var n = mr(t);
        if (n !== null) {
            if (t = n.tag,
            t === 13) {
                if (t = Dp(n),
                t !== null) {
                    e.blockedOn = t,
                    Kp(e.priority, function() {
                        Wp(n)
                    });
                    return
                }
            } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                return
            }
        }
    }
    e.blockedOn = null
}
function Zi(e) {
    if (e.blockedOn !== null)
        return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
        var n = Ra(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
        if (n === null) {
            n = e.nativeEvent;
            var r = new n.constructor(n.type,n);
            Ca = r,
            n.target.dispatchEvent(r),
            Ca = null
        } else
            return t = yi(n),
            t !== null && zu(t),
            e.blockedOn = n,
            !1;
        t.shift()
    }
    return !0
}
function ad(e, t, n) {
    Zi(e) && n.delete(t)
}
function my() {
    Na = !1,
    Pn !== null && Zi(Pn) && (Pn = null),
    Nn !== null && Zi(Nn) && (Nn = null),
    Rn !== null && Zi(Rn) && (Rn = null),
    Yo.forEach(ad),
    Go.forEach(ad)
}
function Eo(e, t) {
    e.blockedOn === t && (e.blockedOn = null,
    Na || (Na = !0,
    Xe.unstable_scheduleCallback(Xe.unstable_NormalPriority, my)))
}
function qo(e) {
    function t(o) {
        return Eo(o, e)
    }
    if (0 < _i.length) {
        Eo(_i[0], e);
        for (var n = 1; n < _i.length; n++) {
            var r = _i[n];
            r.blockedOn === e && (r.blockedOn = null)
        }
    }
    for (Pn !== null && Eo(Pn, e),
    Nn !== null && Eo(Nn, e),
    Rn !== null && Eo(Rn, e),
    Yo.forEach(t),
    Go.forEach(t),
    n = 0; n < vn.length; n++)
        r = vn[n],
        r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < vn.length && (n = vn[0],
    n.blockedOn === null); )
        Yp(n),
        n.blockedOn === null && vn.shift()
}
var zr = nn.ReactCurrentBatchConfig
  , xs = !0;
function gy(e, t, n, r) {
    var o = ee
      , i = zr.transition;
    zr.transition = null;
    try {
        ee = 1,
        $u(e, t, n, r)
    } finally {
        ee = o,
        zr.transition = i
    }
}
function vy(e, t, n, r) {
    var o = ee
      , i = zr.transition;
    zr.transition = null;
    try {
        ee = 4,
        $u(e, t, n, r)
    } finally {
        ee = o,
        zr.transition = i
    }
}
function $u(e, t, n, r) {
    if (xs) {
        var o = Ra(e, t, n, r);
        if (o === null)
            Ul(e, t, r, ws, n),
            ld(e, r);
        else if (hy(o, e, t, n, r))
            r.stopPropagation();
        else if (ld(e, r),
        t & 4 && -1 < py.indexOf(e)) {
            for (; o !== null; ) {
                var i = yi(o);
                if (i !== null && Vp(i),
                i = Ra(e, t, n, r),
                i === null && Ul(e, t, r, ws, n),
                i === o)
                    break;
                o = i
            }
            o !== null && r.stopPropagation()
        } else
            Ul(e, t, r, null, n)
    }
}
var ws = null;
function Ra(e, t, n, r) {
    if (ws = null,
    e = Du(r),
    e = qn(e),
    e !== null)
        if (t = mr(e),
        t === null)
            e = null;
        else if (n = t.tag,
        n === 13) {
            if (e = Dp(t),
            e !== null)
                return e;
            e = null
        } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
                return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null
        } else
            t !== e && (e = null);
    return ws = e,
    null
}
function Gp(e) {
    switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
        return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
        return 4;
    case "message":
        switch (oy()) {
        case Iu:
            return 1;
        case $p:
            return 4;
        case vs:
        case iy:
            return 16;
        case Bp:
            return 536870912;
        default:
            return 16
        }
    default:
        return 16
    }
}
var bn = null
  , Bu = null
  , Ji = null;
function qp() {
    if (Ji)
        return Ji;
    var e, t = Bu, n = t.length, r, o = "value"in bn ? bn.value : bn.textContent, i = o.length;
    for (e = 0; e < n && t[e] === o[e]; e++)
        ;
    var s = n - e;
    for (r = 1; r <= s && t[n - r] === o[i - r]; r++)
        ;
    return Ji = o.slice(e, 1 < r ? 1 - r : void 0)
}
function es(e) {
    var t = e.keyCode;
    return "charCode"in e ? (e = e.charCode,
    e === 0 && t === 13 && (e = 13)) : e = t,
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
}
function Mi() {
    return !0
}
function ud() {
    return !1
}
function Je(e) {
    function t(n, r, o, i, s) {
        this._reactName = n,
        this._targetInst = o,
        this.type = r,
        this.nativeEvent = i,
        this.target = s,
        this.currentTarget = null;
        for (var l in e)
            e.hasOwnProperty(l) && (n = e[l],
            this[l] = n ? n(i) : i[l]);
        return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Mi : ud,
        this.isPropagationStopped = ud,
        this
    }
    return ce(t.prototype, {
        preventDefault: function() {
            this.defaultPrevented = !0;
            var n = this.nativeEvent;
            n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            this.isDefaultPrevented = Mi)
        },
        stopPropagation: function() {
            var n = this.nativeEvent;
            n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            this.isPropagationStopped = Mi)
        },
        persist: function() {},
        isPersistent: Mi
    }),
    t
}
var fo = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
        return e.timeStamp || Date.now()
    },
    defaultPrevented: 0,
    isTrusted: 0
}, Uu = Je(fo), vi = ce({}, fo, {
    view: 0,
    detail: 0
}), yy = Je(vi), _l, Ml, Co, Ys = ce({}, vi, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Hu,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
    },
    movementX: function(e) {
        return "movementX"in e ? e.movementX : (e !== Co && (Co && e.type === "mousemove" ? (_l = e.screenX - Co.screenX,
        Ml = e.screenY - Co.screenY) : Ml = _l = 0,
        Co = e),
        _l)
    },
    movementY: function(e) {
        return "movementY"in e ? e.movementY : Ml
    }
}), cd = Je(Ys), xy = ce({}, Ys, {
    dataTransfer: 0
}), wy = Je(xy), Sy = ce({}, vi, {
    relatedTarget: 0
}), Ll = Je(Sy), Ey = ce({}, fo, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
}), Cy = Je(Ey), by = ce({}, fo, {
    clipboardData: function(e) {
        return "clipboardData"in e ? e.clipboardData : window.clipboardData
    }
}), ky = Je(by), Ty = ce({}, fo, {
    data: 0
}), dd = Je(Ty), Py = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
}, Ny = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
}, Ry = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
};
function jy(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Ry[e]) ? !!t[e] : !1
}
function Hu() {
    return jy
}
var Ay = ce({}, vi, {
    key: function(e) {
        if (e.key) {
            var t = Py[e.key] || e.key;
            if (t !== "Unidentified")
                return t
        }
        return e.type === "keypress" ? (e = es(e),
        e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Ny[e.keyCode] || "Unidentified" : ""
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Hu,
    charCode: function(e) {
        return e.type === "keypress" ? es(e) : 0
    },
    keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
    },
    which: function(e) {
        return e.type === "keypress" ? es(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
    }
})
  , Oy = Je(Ay)
  , _y = ce({}, Ys, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
})
  , fd = Je(_y)
  , My = ce({}, vi, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Hu
})
  , Ly = Je(My)
  , Dy = ce({}, fo, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
})
  , Iy = Je(Dy)
  , Fy = ce({}, Ys, {
    deltaX: function(e) {
        return "deltaX"in e ? e.deltaX : "wheelDeltaX"in e ? -e.wheelDeltaX : 0
    },
    deltaY: function(e) {
        return "deltaY"in e ? e.deltaY : "wheelDeltaY"in e ? -e.wheelDeltaY : "wheelDelta"in e ? -e.wheelDelta : 0
    },
    deltaZ: 0,
    deltaMode: 0
})
  , zy = Je(Fy)
  , $y = [9, 13, 27, 32]
  , Vu = qt && "CompositionEvent"in window
  , Io = null;
qt && "documentMode"in document && (Io = document.documentMode);
var By = qt && "TextEvent"in window && !Io
  , Xp = qt && (!Vu || Io && 8 < Io && 11 >= Io)
  , pd = " "
  , hd = !1;
function Zp(e, t) {
    switch (e) {
    case "keyup":
        return $y.indexOf(t.keyCode) !== -1;
    case "keydown":
        return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
        return !0;
    default:
        return !1
    }
}
function Jp(e) {
    return e = e.detail,
    typeof e == "object" && "data"in e ? e.data : null
}
var Tr = !1;
function Uy(e, t) {
    switch (e) {
    case "compositionend":
        return Jp(t);
    case "keypress":
        return t.which !== 32 ? null : (hd = !0,
        pd);
    case "textInput":
        return e = t.data,
        e === pd && hd ? null : e;
    default:
        return null
    }
}
function Hy(e, t) {
    if (Tr)
        return e === "compositionend" || !Vu && Zp(e, t) ? (e = qp(),
        Ji = Bu = bn = null,
        Tr = !1,
        e) : null;
    switch (e) {
    case "paste":
        return null;
    case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
            if (t.char && 1 < t.char.length)
                return t.char;
            if (t.which)
                return String.fromCharCode(t.which)
        }
        return null;
    case "compositionend":
        return Xp && t.locale !== "ko" ? null : t.data;
    default:
        return null
    }
}
var Vy = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
};
function md(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Vy[e.type] : t === "textarea"
}
function eh(e, t, n, r) {
    Ap(r),
    t = Ss(t, "onChange"),
    0 < t.length && (n = new Uu("onChange","change",null,n,r),
    e.push({
        event: n,
        listeners: t
    }))
}
var Fo = null
  , Xo = null;
function Wy(e) {
    dh(e, 0)
}
function Gs(e) {
    var t = Rr(e);
    if (bp(t))
        return e
}
function Qy(e, t) {
    if (e === "change")
        return t
}
var th = !1;
if (qt) {
    var Dl;
    if (qt) {
        var Il = "oninput"in document;
        if (!Il) {
            var gd = document.createElement("div");
            gd.setAttribute("oninput", "return;"),
            Il = typeof gd.oninput == "function"
        }
        Dl = Il
    } else
        Dl = !1;
    th = Dl && (!document.documentMode || 9 < document.documentMode)
}
function vd() {
    Fo && (Fo.detachEvent("onpropertychange", nh),
    Xo = Fo = null)
}
function nh(e) {
    if (e.propertyName === "value" && Gs(Xo)) {
        var t = [];
        eh(t, Xo, e, Du(e)),
        Lp(Wy, t)
    }
}
function Ky(e, t, n) {
    e === "focusin" ? (vd(),
    Fo = t,
    Xo = n,
    Fo.attachEvent("onpropertychange", nh)) : e === "focusout" && vd()
}
function Yy(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return Gs(Xo)
}
function Gy(e, t) {
    if (e === "click")
        return Gs(t)
}
function qy(e, t) {
    if (e === "input" || e === "change")
        return Gs(t)
}
function Xy(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
}
var Ct = typeof Object.is == "function" ? Object.is : Xy;
function Zo(e, t) {
    if (Ct(e, t))
        return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
        return !1;
    var n = Object.keys(e)
      , r = Object.keys(t);
    if (n.length !== r.length)
        return !1;
    for (r = 0; r < n.length; r++) {
        var o = n[r];
        if (!da.call(t, o) || !Ct(e[o], t[o]))
            return !1
    }
    return !0
}
function yd(e) {
    for (; e && e.firstChild; )
        e = e.firstChild;
    return e
}
function xd(e, t) {
    var n = yd(e);
    e = 0;
    for (var r; n; ) {
        if (n.nodeType === 3) {
            if (r = e + n.textContent.length,
            e <= t && r >= t)
                return {
                    node: n,
                    offset: t - e
                };
            e = r
        }
        e: {
            for (; n; ) {
                if (n.nextSibling) {
                    n = n.nextSibling;
                    break e
                }
                n = n.parentNode
            }
            n = void 0
        }
        n = yd(n)
    }
}
function rh(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? rh(e, t.parentNode) : "contains"in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
}
function oh() {
    for (var e = window, t = hs(); t instanceof e.HTMLIFrameElement; ) {
        try {
            var n = typeof t.contentWindow.location.href == "string"
        } catch {
            n = !1
        }
        if (n)
            e = t.contentWindow;
        else
            break;
        t = hs(e.document)
    }
    return t
}
function Wu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
}
function Zy(e) {
    var t = oh()
      , n = e.focusedElem
      , r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && rh(n.ownerDocument.documentElement, n)) {
        if (r !== null && Wu(n)) {
            if (t = r.start,
            e = r.end,
            e === void 0 && (e = t),
            "selectionStart"in n)
                n.selectionStart = t,
                n.selectionEnd = Math.min(e, n.value.length);
            else if (e = (t = n.ownerDocument || document) && t.defaultView || window,
            e.getSelection) {
                e = e.getSelection();
                var o = n.textContent.length
                  , i = Math.min(r.start, o);
                r = r.end === void 0 ? i : Math.min(r.end, o),
                !e.extend && i > r && (o = r,
                r = i,
                i = o),
                o = xd(n, i);
                var s = xd(n, r);
                o && s && (e.rangeCount !== 1 || e.anchorNode !== o.node || e.anchorOffset !== o.offset || e.focusNode !== s.node || e.focusOffset !== s.offset) && (t = t.createRange(),
                t.setStart(o.node, o.offset),
                e.removeAllRanges(),
                i > r ? (e.addRange(t),
                e.extend(s.node, s.offset)) : (t.setEnd(s.node, s.offset),
                e.addRange(t)))
            }
        }
        for (t = [],
        e = n; e = e.parentNode; )
            e.nodeType === 1 && t.push({
                element: e,
                left: e.scrollLeft,
                top: e.scrollTop
            });
        for (typeof n.focus == "function" && n.focus(),
        n = 0; n < t.length; n++)
            e = t[n],
            e.element.scrollLeft = e.left,
            e.element.scrollTop = e.top
    }
}
var Jy = qt && "documentMode"in document && 11 >= document.documentMode
  , Pr = null
  , ja = null
  , zo = null
  , Aa = !1;
function wd(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Aa || Pr == null || Pr !== hs(r) || (r = Pr,
    "selectionStart"in r && Wu(r) ? r = {
        start: r.selectionStart,
        end: r.selectionEnd
    } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(),
    r = {
        anchorNode: r.anchorNode,
        anchorOffset: r.anchorOffset,
        focusNode: r.focusNode,
        focusOffset: r.focusOffset
    }),
    zo && Zo(zo, r) || (zo = r,
    r = Ss(ja, "onSelect"),
    0 < r.length && (t = new Uu("onSelect","select",null,t,n),
    e.push({
        event: t,
        listeners: r
    }),
    t.target = Pr)))
}
function Li(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(),
    n["Webkit" + e] = "webkit" + t,
    n["Moz" + e] = "moz" + t,
    n
}
var Nr = {
    animationend: Li("Animation", "AnimationEnd"),
    animationiteration: Li("Animation", "AnimationIteration"),
    animationstart: Li("Animation", "AnimationStart"),
    transitionend: Li("Transition", "TransitionEnd")
}
  , Fl = {}
  , ih = {};
qt && (ih = document.createElement("div").style,
"AnimationEvent"in window || (delete Nr.animationend.animation,
delete Nr.animationiteration.animation,
delete Nr.animationstart.animation),
"TransitionEvent"in window || delete Nr.transitionend.transition);
function qs(e) {
    if (Fl[e])
        return Fl[e];
    if (!Nr[e])
        return e;
    var t = Nr[e], n;
    for (n in t)
        if (t.hasOwnProperty(n) && n in ih)
            return Fl[e] = t[n];
    return e
}
var sh = qs("animationend")
  , lh = qs("animationiteration")
  , ah = qs("animationstart")
  , uh = qs("transitionend")
  , ch = new Map
  , Sd = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function Bn(e, t) {
    ch.set(e, t),
    hr(t, [e])
}
for (var zl = 0; zl < Sd.length; zl++) {
    var $l = Sd[zl]
      , e0 = $l.toLowerCase()
      , t0 = $l[0].toUpperCase() + $l.slice(1);
    Bn(e0, "on" + t0)
}
Bn(sh, "onAnimationEnd");
Bn(lh, "onAnimationIteration");
Bn(ah, "onAnimationStart");
Bn("dblclick", "onDoubleClick");
Bn("focusin", "onFocus");
Bn("focusout", "onBlur");
Bn(uh, "onTransitionEnd");
to("onMouseEnter", ["mouseout", "mouseover"]);
to("onMouseLeave", ["mouseout", "mouseover"]);
to("onPointerEnter", ["pointerout", "pointerover"]);
to("onPointerLeave", ["pointerout", "pointerover"]);
hr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
hr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
hr("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
hr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
hr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
hr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Mo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
  , n0 = new Set("cancel close invalid load scroll toggle".split(" ").concat(Mo));
function Ed(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n,
    ey(r, t, void 0, e),
    e.currentTarget = null
}
function dh(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
        var r = e[n]
          , o = r.event;
        r = r.listeners;
        e: {
            var i = void 0;
            if (t)
                for (var s = r.length - 1; 0 <= s; s--) {
                    var l = r[s]
                      , a = l.instance
                      , u = l.currentTarget;
                    if (l = l.listener,
                    a !== i && o.isPropagationStopped())
                        break e;
                    Ed(o, l, u),
                    i = a
                }
            else
                for (s = 0; s < r.length; s++) {
                    if (l = r[s],
                    a = l.instance,
                    u = l.currentTarget,
                    l = l.listener,
                    a !== i && o.isPropagationStopped())
                        break e;
                    Ed(o, l, u),
                    i = a
                }
        }
    }
    if (gs)
        throw e = Ta,
        gs = !1,
        Ta = null,
        e
}
function oe(e, t) {
    var n = t[Da];
    n === void 0 && (n = t[Da] = new Set);
    var r = e + "__bubble";
    n.has(r) || (fh(t, e, 2, !1),
    n.add(r))
}
function Bl(e, t, n) {
    var r = 0;
    t && (r |= 4),
    fh(n, e, r, t)
}
var Di = "_reactListening" + Math.random().toString(36).slice(2);
function Jo(e) {
    if (!e[Di]) {
        e[Di] = !0,
        xp.forEach(function(n) {
            n !== "selectionchange" && (n0.has(n) || Bl(n, !1, e),
            Bl(n, !0, e))
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Di] || (t[Di] = !0,
        Bl("selectionchange", !1, t))
    }
}
function fh(e, t, n, r) {
    switch (Gp(t)) {
    case 1:
        var o = gy;
        break;
    case 4:
        o = vy;
        break;
    default:
        o = $u
    }
    n = o.bind(null, t, n, e),
    o = void 0,
    !ka || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (o = !0),
    r ? o !== void 0 ? e.addEventListener(t, n, {
        capture: !0,
        passive: o
    }) : e.addEventListener(t, n, !0) : o !== void 0 ? e.addEventListener(t, n, {
        passive: o
    }) : e.addEventListener(t, n, !1)
}
function Ul(e, t, n, r, o) {
    var i = r;
    if (!(t & 1) && !(t & 2) && r !== null)
        e: for (; ; ) {
            if (r === null)
                return;
            var s = r.tag;
            if (s === 3 || s === 4) {
                var l = r.stateNode.containerInfo;
                if (l === o || l.nodeType === 8 && l.parentNode === o)
                    break;
                if (s === 4)
                    for (s = r.return; s !== null; ) {
                        var a = s.tag;
                        if ((a === 3 || a === 4) && (a = s.stateNode.containerInfo,
                        a === o || a.nodeType === 8 && a.parentNode === o))
                            return;
                        s = s.return
                    }
                for (; l !== null; ) {
                    if (s = qn(l),
                    s === null)
                        return;
                    if (a = s.tag,
                    a === 5 || a === 6) {
                        r = i = s;
                        continue e
                    }
                    l = l.parentNode
                }
            }
            r = r.return
        }
    Lp(function() {
        var u = i
          , c = Du(n)
          , f = [];
        e: {
            var h = ch.get(e);
            if (h !== void 0) {
                var d = Uu
                  , w = e;
                switch (e) {
                case "keypress":
                    if (es(n) === 0)
                        break e;
                case "keydown":
                case "keyup":
                    d = Oy;
                    break;
                case "focusin":
                    w = "focus",
                    d = Ll;
                    break;
                case "focusout":
                    w = "blur",
                    d = Ll;
                    break;
                case "beforeblur":
                case "afterblur":
                    d = Ll;
                    break;
                case "click":
                    if (n.button === 2)
                        break e;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                    d = cd;
                    break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                    d = wy;
                    break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                    d = Ly;
                    break;
                case sh:
                case lh:
                case ah:
                    d = Cy;
                    break;
                case uh:
                    d = Iy;
                    break;
                case "scroll":
                    d = yy;
                    break;
                case "wheel":
                    d = zy;
                    break;
                case "copy":
                case "cut":
                case "paste":
                    d = ky;
                    break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                    d = fd
                }
                var y = (t & 4) !== 0
                  , x = !y && e === "scroll"
                  , g = y ? h !== null ? h + "Capture" : null : h;
                y = [];
                for (var p = u, v; p !== null; ) {
                    v = p;
                    var E = v.stateNode;
                    if (v.tag === 5 && E !== null && (v = E,
                    g !== null && (E = Ko(p, g),
                    E != null && y.push(ei(p, E, v)))),
                    x)
                        break;
                    p = p.return
                }
                0 < y.length && (h = new d(h,w,null,n,c),
                f.push({
                    event: h,
                    listeners: y
                }))
            }
        }
        if (!(t & 7)) {
            e: {
                if (h = e === "mouseover" || e === "pointerover",
                d = e === "mouseout" || e === "pointerout",
                h && n !== Ca && (w = n.relatedTarget || n.fromElement) && (qn(w) || w[Xt]))
                    break e;
                if ((d || h) && (h = c.window === c ? c : (h = c.ownerDocument) ? h.defaultView || h.parentWindow : window,
                d ? (w = n.relatedTarget || n.toElement,
                d = u,
                w = w ? qn(w) : null,
                w !== null && (x = mr(w),
                w !== x || w.tag !== 5 && w.tag !== 6) && (w = null)) : (d = null,
                w = u),
                d !== w)) {
                    if (y = cd,
                    E = "onMouseLeave",
                    g = "onMouseEnter",
                    p = "mouse",
                    (e === "pointerout" || e === "pointerover") && (y = fd,
                    E = "onPointerLeave",
                    g = "onPointerEnter",
                    p = "pointer"),
                    x = d == null ? h : Rr(d),
                    v = w == null ? h : Rr(w),
                    h = new y(E,p + "leave",d,n,c),
                    h.target = x,
                    h.relatedTarget = v,
                    E = null,
                    qn(c) === u && (y = new y(g,p + "enter",w,n,c),
                    y.target = v,
                    y.relatedTarget = x,
                    E = y),
                    x = E,
                    d && w)
                        t: {
                            for (y = d,
                            g = w,
                            p = 0,
                            v = y; v; v = Er(v))
                                p++;
                            for (v = 0,
                            E = g; E; E = Er(E))
                                v++;
                            for (; 0 < p - v; )
                                y = Er(y),
                                p--;
                            for (; 0 < v - p; )
                                g = Er(g),
                                v--;
                            for (; p--; ) {
                                if (y === g || g !== null && y === g.alternate)
                                    break t;
                                y = Er(y),
                                g = Er(g)
                            }
                            y = null
                        }
                    else
                        y = null;
                    d !== null && Cd(f, h, d, y, !1),
                    w !== null && x !== null && Cd(f, x, w, y, !0)
                }
            }
            e: {
                if (h = u ? Rr(u) : window,
                d = h.nodeName && h.nodeName.toLowerCase(),
                d === "select" || d === "input" && h.type === "file")
                    var C = Qy;
                else if (md(h))
                    if (th)
                        C = qy;
                    else {
                        C = Yy;
                        var b = Ky
                    }
                else
                    (d = h.nodeName) && d.toLowerCase() === "input" && (h.type === "checkbox" || h.type === "radio") && (C = Gy);
                if (C && (C = C(e, u))) {
                    eh(f, C, n, c);
                    break e
                }
                b && b(e, h, u),
                e === "focusout" && (b = h._wrapperState) && b.controlled && h.type === "number" && ya(h, "number", h.value)
            }
            switch (b = u ? Rr(u) : window,
            e) {
            case "focusin":
                (md(b) || b.contentEditable === "true") && (Pr = b,
                ja = u,
                zo = null);
                break;
            case "focusout":
                zo = ja = Pr = null;
                break;
            case "mousedown":
                Aa = !0;
                break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
                Aa = !1,
                wd(f, n, c);
                break;
            case "selectionchange":
                if (Jy)
                    break;
            case "keydown":
            case "keyup":
                wd(f, n, c)
            }
            var k;
            if (Vu)
                e: {
                    switch (e) {
                    case "compositionstart":
                        var j = "onCompositionStart";
                        break e;
                    case "compositionend":
                        j = "onCompositionEnd";
                        break e;
                    case "compositionupdate":
                        j = "onCompositionUpdate";
                        break e
                    }
                    j = void 0
                }
            else
                Tr ? Zp(e, n) && (j = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (j = "onCompositionStart");
            j && (Xp && n.locale !== "ko" && (Tr || j !== "onCompositionStart" ? j === "onCompositionEnd" && Tr && (k = qp()) : (bn = c,
            Bu = "value"in bn ? bn.value : bn.textContent,
            Tr = !0)),
            b = Ss(u, j),
            0 < b.length && (j = new dd(j,e,null,n,c),
            f.push({
                event: j,
                listeners: b
            }),
            k ? j.data = k : (k = Jp(n),
            k !== null && (j.data = k)))),
            (k = By ? Uy(e, n) : Hy(e, n)) && (u = Ss(u, "onBeforeInput"),
            0 < u.length && (c = new dd("onBeforeInput","beforeinput",null,n,c),
            f.push({
                event: c,
                listeners: u
            }),
            c.data = k))
        }
        dh(f, t)
    })
}
function ei(e, t, n) {
    return {
        instance: e,
        listener: t,
        currentTarget: n
    }
}
function Ss(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
        var o = e
          , i = o.stateNode;
        o.tag === 5 && i !== null && (o = i,
        i = Ko(e, n),
        i != null && r.unshift(ei(e, i, o)),
        i = Ko(e, t),
        i != null && r.push(ei(e, i, o))),
        e = e.return
    }
    return r
}
function Er(e) {
    if (e === null)
        return null;
    do
        e = e.return;
    while (e && e.tag !== 5);
    return e || null
}
function Cd(e, t, n, r, o) {
    for (var i = t._reactName, s = []; n !== null && n !== r; ) {
        var l = n
          , a = l.alternate
          , u = l.stateNode;
        if (a !== null && a === r)
            break;
        l.tag === 5 && u !== null && (l = u,
        o ? (a = Ko(n, i),
        a != null && s.unshift(ei(n, a, l))) : o || (a = Ko(n, i),
        a != null && s.push(ei(n, a, l)))),
        n = n.return
    }
    s.length !== 0 && e.push({
        event: t,
        listeners: s
    })
}
var r0 = /\r\n?/g
  , o0 = /\u0000|\uFFFD/g;
function bd(e) {
    return (typeof e == "string" ? e : "" + e).replace(r0, `
`).replace(o0, "")
}
function Ii(e, t, n) {
    if (t = bd(t),
    bd(e) !== t && n)
        throw Error(A(425))
}
function Es() {}
var Oa = null
  , _a = null;
function Ma(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
}
var La = typeof setTimeout == "function" ? setTimeout : void 0
  , i0 = typeof clearTimeout == "function" ? clearTimeout : void 0
  , kd = typeof Promise == "function" ? Promise : void 0
  , s0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof kd < "u" ? function(e) {
    return kd.resolve(null).then(e).catch(l0)
}
: La;
function l0(e) {
    setTimeout(function() {
        throw e
    })
}
function Hl(e, t) {
    var n = t
      , r = 0;
    do {
        var o = n.nextSibling;
        if (e.removeChild(n),
        o && o.nodeType === 8)
            if (n = o.data,
            n === "/$") {
                if (r === 0) {
                    e.removeChild(o),
                    qo(t);
                    return
                }
                r--
            } else
                n !== "$" && n !== "$?" && n !== "$!" || r++;
        n = o
    } while (n);
    qo(t)
}
function jn(e) {
    for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3)
            break;
        if (t === 8) {
            if (t = e.data,
            t === "$" || t === "$!" || t === "$?")
                break;
            if (t === "/$")
                return null
        }
    }
    return e
}
function Td(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
        if (e.nodeType === 8) {
            var n = e.data;
            if (n === "$" || n === "$!" || n === "$?") {
                if (t === 0)
                    return e;
                t--
            } else
                n === "/$" && t++
        }
        e = e.previousSibling
    }
    return null
}
var po = Math.random().toString(36).slice(2)
  , Ot = "__reactFiber$" + po
  , ti = "__reactProps$" + po
  , Xt = "__reactContainer$" + po
  , Da = "__reactEvents$" + po
  , a0 = "__reactListeners$" + po
  , u0 = "__reactHandles$" + po;
function qn(e) {
    var t = e[Ot];
    if (t)
        return t;
    for (var n = e.parentNode; n; ) {
        if (t = n[Xt] || n[Ot]) {
            if (n = t.alternate,
            t.child !== null || n !== null && n.child !== null)
                for (e = Td(e); e !== null; ) {
                    if (n = e[Ot])
                        return n;
                    e = Td(e)
                }
            return t
        }
        e = n,
        n = e.parentNode
    }
    return null
}
function yi(e) {
    return e = e[Ot] || e[Xt],
    !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
}
function Rr(e) {
    if (e.tag === 5 || e.tag === 6)
        return e.stateNode;
    throw Error(A(33))
}
function Xs(e) {
    return e[ti] || null
}
var Ia = []
  , jr = -1;
function Un(e) {
    return {
        current: e
    }
}
function ie(e) {
    0 > jr || (e.current = Ia[jr],
    Ia[jr] = null,
    jr--)
}
function ne(e, t) {
    jr++,
    Ia[jr] = e.current,
    e.current = t
}
var Dn = {}
  , je = Un(Dn)
  , Ue = Un(!1)
  , ar = Dn;
function no(e, t) {
    var n = e.type.contextTypes;
    if (!n)
        return Dn;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
        return r.__reactInternalMemoizedMaskedChildContext;
    var o = {}, i;
    for (i in n)
        o[i] = t[i];
    return r && (e = e.stateNode,
    e.__reactInternalMemoizedUnmaskedChildContext = t,
    e.__reactInternalMemoizedMaskedChildContext = o),
    o
}
function He(e) {
    return e = e.childContextTypes,
    e != null
}
function Cs() {
    ie(Ue),
    ie(je)
}
function Pd(e, t, n) {
    if (je.current !== Dn)
        throw Error(A(168));
    ne(je, t),
    ne(Ue, n)
}
function ph(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes,
    typeof r.getChildContext != "function")
        return n;
    r = r.getChildContext();
    for (var o in r)
        if (!(o in t))
            throw Error(A(108, Kv(e) || "Unknown", o));
    return ce({}, n, r)
}
function bs(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Dn,
    ar = je.current,
    ne(je, e),
    ne(Ue, Ue.current),
    !0
}
function Nd(e, t, n) {
    var r = e.stateNode;
    if (!r)
        throw Error(A(169));
    n ? (e = ph(e, t, ar),
    r.__reactInternalMemoizedMergedChildContext = e,
    ie(Ue),
    ie(je),
    ne(je, e)) : ie(Ue),
    ne(Ue, n)
}
var Wt = null
  , Zs = !1
  , Vl = !1;
function hh(e) {
    Wt === null ? Wt = [e] : Wt.push(e)
}
function c0(e) {
    Zs = !0,
    hh(e)
}
function Hn() {
    if (!Vl && Wt !== null) {
        Vl = !0;
        var e = 0
          , t = ee;
        try {
            var n = Wt;
            for (ee = 1; e < n.length; e++) {
                var r = n[e];
                do
                    r = r(!0);
                while (r !== null)
            }
            Wt = null,
            Zs = !1
        } catch (o) {
            throw Wt !== null && (Wt = Wt.slice(e + 1)),
            zp(Iu, Hn),
            o
        } finally {
            ee = t,
            Vl = !1
        }
    }
    return null
}
var Ar = []
  , Or = 0
  , ks = null
  , Ts = 0
  , rt = []
  , ot = 0
  , ur = null
  , Kt = 1
  , Yt = "";
function Yn(e, t) {
    Ar[Or++] = Ts,
    Ar[Or++] = ks,
    ks = e,
    Ts = t
}
function mh(e, t, n) {
    rt[ot++] = Kt,
    rt[ot++] = Yt,
    rt[ot++] = ur,
    ur = e;
    var r = Kt;
    e = Yt;
    var o = 32 - St(r) - 1;
    r &= ~(1 << o),
    n += 1;
    var i = 32 - St(t) + o;
    if (30 < i) {
        var s = o - o % 5;
        i = (r & (1 << s) - 1).toString(32),
        r >>= s,
        o -= s,
        Kt = 1 << 32 - St(t) + o | n << o | r,
        Yt = i + e
    } else
        Kt = 1 << i | n << o | r,
        Yt = e
}
function Qu(e) {
    e.return !== null && (Yn(e, 1),
    mh(e, 1, 0))
}
function Ku(e) {
    for (; e === ks; )
        ks = Ar[--Or],
        Ar[Or] = null,
        Ts = Ar[--Or],
        Ar[Or] = null;
    for (; e === ur; )
        ur = rt[--ot],
        rt[ot] = null,
        Yt = rt[--ot],
        rt[ot] = null,
        Kt = rt[--ot],
        rt[ot] = null
}
var Ge = null
  , Ye = null
  , le = !1
  , xt = null;
function gh(e, t) {
    var n = it(5, null, null, 0);
    n.elementType = "DELETED",
    n.stateNode = t,
    n.return = e,
    t = e.deletions,
    t === null ? (e.deletions = [n],
    e.flags |= 16) : t.push(n)
}
function Rd(e, t) {
    switch (e.tag) {
    case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t,
        t !== null ? (e.stateNode = t,
        Ge = e,
        Ye = jn(t.firstChild),
        !0) : !1;
    case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t,
        t !== null ? (e.stateNode = t,
        Ge = e,
        Ye = null,
        !0) : !1;
    case 13:
        return t = t.nodeType !== 8 ? null : t,
        t !== null ? (n = ur !== null ? {
            id: Kt,
            overflow: Yt
        } : null,
        e.memoizedState = {
            dehydrated: t,
            treeContext: n,
            retryLane: 1073741824
        },
        n = it(18, null, null, 0),
        n.stateNode = t,
        n.return = e,
        e.child = n,
        Ge = e,
        Ye = null,
        !0) : !1;
    default:
        return !1
    }
}
function Fa(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0
}
function za(e) {
    if (le) {
        var t = Ye;
        if (t) {
            var n = t;
            if (!Rd(e, t)) {
                if (Fa(e))
                    throw Error(A(418));
                t = jn(n.nextSibling);
                var r = Ge;
                t && Rd(e, t) ? gh(r, n) : (e.flags = e.flags & -4097 | 2,
                le = !1,
                Ge = e)
            }
        } else {
            if (Fa(e))
                throw Error(A(418));
            e.flags = e.flags & -4097 | 2,
            le = !1,
            Ge = e
        }
    }
}
function jd(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
        e = e.return;
    Ge = e
}
function Fi(e) {
    if (e !== Ge)
        return !1;
    if (!le)
        return jd(e),
        le = !0,
        !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type,
    t = t !== "head" && t !== "body" && !Ma(e.type, e.memoizedProps)),
    t && (t = Ye)) {
        if (Fa(e))
            throw vh(),
            Error(A(418));
        for (; t; )
            gh(e, t),
            t = jn(t.nextSibling)
    }
    if (jd(e),
    e.tag === 13) {
        if (e = e.memoizedState,
        e = e !== null ? e.dehydrated : null,
        !e)
            throw Error(A(317));
        e: {
            for (e = e.nextSibling,
            t = 0; e; ) {
                if (e.nodeType === 8) {
                    var n = e.data;
                    if (n === "/$") {
                        if (t === 0) {
                            Ye = jn(e.nextSibling);
                            break e
                        }
                        t--
                    } else
                        n !== "$" && n !== "$!" && n !== "$?" || t++
                }
                e = e.nextSibling
            }
            Ye = null
        }
    } else
        Ye = Ge ? jn(e.stateNode.nextSibling) : null;
    return !0
}
function vh() {
    for (var e = Ye; e; )
        e = jn(e.nextSibling)
}
function ro() {
    Ye = Ge = null,
    le = !1
}
function Yu(e) {
    xt === null ? xt = [e] : xt.push(e)
}
var d0 = nn.ReactCurrentBatchConfig;
function bo(e, t, n) {
    if (e = n.ref,
    e !== null && typeof e != "function" && typeof e != "object") {
        if (n._owner) {
            if (n = n._owner,
            n) {
                if (n.tag !== 1)
                    throw Error(A(309));
                var r = n.stateNode
            }
            if (!r)
                throw Error(A(147, e));
            var o = r
              , i = "" + e;
            return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function(s) {
                var l = o.refs;
                s === null ? delete l[i] : l[i] = s
            }
            ,
            t._stringRef = i,
            t)
        }
        if (typeof e != "string")
            throw Error(A(284));
        if (!n._owner)
            throw Error(A(290, e))
    }
    return e
}
function zi(e, t) {
    throw e = Object.prototype.toString.call(t),
    Error(A(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
}
function Ad(e) {
    var t = e._init;
    return t(e._payload)
}
function yh(e) {
    function t(g, p) {
        if (e) {
            var v = g.deletions;
            v === null ? (g.deletions = [p],
            g.flags |= 16) : v.push(p)
        }
    }
    function n(g, p) {
        if (!e)
            return null;
        for (; p !== null; )
            t(g, p),
            p = p.sibling;
        return null
    }
    function r(g, p) {
        for (g = new Map; p !== null; )
            p.key !== null ? g.set(p.key, p) : g.set(p.index, p),
            p = p.sibling;
        return g
    }
    function o(g, p) {
        return g = Mn(g, p),
        g.index = 0,
        g.sibling = null,
        g
    }
    function i(g, p, v) {
        return g.index = v,
        e ? (v = g.alternate,
        v !== null ? (v = v.index,
        v < p ? (g.flags |= 2,
        p) : v) : (g.flags |= 2,
        p)) : (g.flags |= 1048576,
        p)
    }
    function s(g) {
        return e && g.alternate === null && (g.flags |= 2),
        g
    }
    function l(g, p, v, E) {
        return p === null || p.tag !== 6 ? (p = Xl(v, g.mode, E),
        p.return = g,
        p) : (p = o(p, v),
        p.return = g,
        p)
    }
    function a(g, p, v, E) {
        var C = v.type;
        return C === kr ? c(g, p, v.props.children, E, v.key) : p !== null && (p.elementType === C || typeof C == "object" && C !== null && C.$$typeof === mn && Ad(C) === p.type) ? (E = o(p, v.props),
        E.ref = bo(g, p, v),
        E.return = g,
        E) : (E = ls(v.type, v.key, v.props, null, g.mode, E),
        E.ref = bo(g, p, v),
        E.return = g,
        E)
    }
    function u(g, p, v, E) {
        return p === null || p.tag !== 4 || p.stateNode.containerInfo !== v.containerInfo || p.stateNode.implementation !== v.implementation ? (p = Zl(v, g.mode, E),
        p.return = g,
        p) : (p = o(p, v.children || []),
        p.return = g,
        p)
    }
    function c(g, p, v, E, C) {
        return p === null || p.tag !== 7 ? (p = lr(v, g.mode, E, C),
        p.return = g,
        p) : (p = o(p, v),
        p.return = g,
        p)
    }
    function f(g, p, v) {
        if (typeof p == "string" && p !== "" || typeof p == "number")
            return p = Xl("" + p, g.mode, v),
            p.return = g,
            p;
        if (typeof p == "object" && p !== null) {
            switch (p.$$typeof) {
            case Ni:
                return v = ls(p.type, p.key, p.props, null, g.mode, v),
                v.ref = bo(g, null, p),
                v.return = g,
                v;
            case br:
                return p = Zl(p, g.mode, v),
                p.return = g,
                p;
            case mn:
                var E = p._init;
                return f(g, E(p._payload), v)
            }
            if (Oo(p) || xo(p))
                return p = lr(p, g.mode, v, null),
                p.return = g,
                p;
            zi(g, p)
        }
        return null
    }
    function h(g, p, v, E) {
        var C = p !== null ? p.key : null;
        if (typeof v == "string" && v !== "" || typeof v == "number")
            return C !== null ? null : l(g, p, "" + v, E);
        if (typeof v == "object" && v !== null) {
            switch (v.$$typeof) {
            case Ni:
                return v.key === C ? a(g, p, v, E) : null;
            case br:
                return v.key === C ? u(g, p, v, E) : null;
            case mn:
                return C = v._init,
                h(g, p, C(v._payload), E)
            }
            if (Oo(v) || xo(v))
                return C !== null ? null : c(g, p, v, E, null);
            zi(g, v)
        }
        return null
    }
    function d(g, p, v, E, C) {
        if (typeof E == "string" && E !== "" || typeof E == "number")
            return g = g.get(v) || null,
            l(p, g, "" + E, C);
        if (typeof E == "object" && E !== null) {
            switch (E.$$typeof) {
            case Ni:
                return g = g.get(E.key === null ? v : E.key) || null,
                a(p, g, E, C);
            case br:
                return g = g.get(E.key === null ? v : E.key) || null,
                u(p, g, E, C);
            case mn:
                var b = E._init;
                return d(g, p, v, b(E._payload), C)
            }
            if (Oo(E) || xo(E))
                return g = g.get(v) || null,
                c(p, g, E, C, null);
            zi(p, E)
        }
        return null
    }
    function w(g, p, v, E) {
        for (var C = null, b = null, k = p, j = p = 0, _ = null; k !== null && j < v.length; j++) {
            k.index > j ? (_ = k,
            k = null) : _ = k.sibling;
            var O = h(g, k, v[j], E);
            if (O === null) {
                k === null && (k = _);
                break
            }
            e && k && O.alternate === null && t(g, k),
            p = i(O, p, j),
            b === null ? C = O : b.sibling = O,
            b = O,
            k = _
        }
        if (j === v.length)
            return n(g, k),
            le && Yn(g, j),
            C;
        if (k === null) {
            for (; j < v.length; j++)
                k = f(g, v[j], E),
                k !== null && (p = i(k, p, j),
                b === null ? C = k : b.sibling = k,
                b = k);
            return le && Yn(g, j),
            C
        }
        for (k = r(g, k); j < v.length; j++)
            _ = d(k, g, j, v[j], E),
            _ !== null && (e && _.alternate !== null && k.delete(_.key === null ? j : _.key),
            p = i(_, p, j),
            b === null ? C = _ : b.sibling = _,
            b = _);
        return e && k.forEach(function(z) {
            return t(g, z)
        }),
        le && Yn(g, j),
        C
    }
    function y(g, p, v, E) {
        var C = xo(v);
        if (typeof C != "function")
            throw Error(A(150));
        if (v = C.call(v),
        v == null)
            throw Error(A(151));
        for (var b = C = null, k = p, j = p = 0, _ = null, O = v.next(); k !== null && !O.done; j++,
        O = v.next()) {
            k.index > j ? (_ = k,
            k = null) : _ = k.sibling;
            var z = h(g, k, O.value, E);
            if (z === null) {
                k === null && (k = _);
                break
            }
            e && k && z.alternate === null && t(g, k),
            p = i(z, p, j),
            b === null ? C = z : b.sibling = z,
            b = z,
            k = _
        }
        if (O.done)
            return n(g, k),
            le && Yn(g, j),
            C;
        if (k === null) {
            for (; !O.done; j++,
            O = v.next())
                O = f(g, O.value, E),
                O !== null && (p = i(O, p, j),
                b === null ? C = O : b.sibling = O,
                b = O);
            return le && Yn(g, j),
            C
        }
        for (k = r(g, k); !O.done; j++,
        O = v.next())
            O = d(k, g, j, O.value, E),
            O !== null && (e && O.alternate !== null && k.delete(O.key === null ? j : O.key),
            p = i(O, p, j),
            b === null ? C = O : b.sibling = O,
            b = O);
        return e && k.forEach(function(I) {
            return t(g, I)
        }),
        le && Yn(g, j),
        C
    }
    function x(g, p, v, E) {
        if (typeof v == "object" && v !== null && v.type === kr && v.key === null && (v = v.props.children),
        typeof v == "object" && v !== null) {
            switch (v.$$typeof) {
            case Ni:
                e: {
                    for (var C = v.key, b = p; b !== null; ) {
                        if (b.key === C) {
                            if (C = v.type,
                            C === kr) {
                                if (b.tag === 7) {
                                    n(g, b.sibling),
                                    p = o(b, v.props.children),
                                    p.return = g,
                                    g = p;
                                    break e
                                }
                            } else if (b.elementType === C || typeof C == "object" && C !== null && C.$$typeof === mn && Ad(C) === b.type) {
                                n(g, b.sibling),
                                p = o(b, v.props),
                                p.ref = bo(g, b, v),
                                p.return = g,
                                g = p;
                                break e
                            }
                            n(g, b);
                            break
                        } else
                            t(g, b);
                        b = b.sibling
                    }
                    v.type === kr ? (p = lr(v.props.children, g.mode, E, v.key),
                    p.return = g,
                    g = p) : (E = ls(v.type, v.key, v.props, null, g.mode, E),
                    E.ref = bo(g, p, v),
                    E.return = g,
                    g = E)
                }
                return s(g);
            case br:
                e: {
                    for (b = v.key; p !== null; ) {
                        if (p.key === b)
                            if (p.tag === 4 && p.stateNode.containerInfo === v.containerInfo && p.stateNode.implementation === v.implementation) {
                                n(g, p.sibling),
                                p = o(p, v.children || []),
                                p.return = g,
                                g = p;
                                break e
                            } else {
                                n(g, p);
                                break
                            }
                        else
                            t(g, p);
                        p = p.sibling
                    }
                    p = Zl(v, g.mode, E),
                    p.return = g,
                    g = p
                }
                return s(g);
            case mn:
                return b = v._init,
                x(g, p, b(v._payload), E)
            }
            if (Oo(v))
                return w(g, p, v, E);
            if (xo(v))
                return y(g, p, v, E);
            zi(g, v)
        }
        return typeof v == "string" && v !== "" || typeof v == "number" ? (v = "" + v,
        p !== null && p.tag === 6 ? (n(g, p.sibling),
        p = o(p, v),
        p.return = g,
        g = p) : (n(g, p),
        p = Xl(v, g.mode, E),
        p.return = g,
        g = p),
        s(g)) : n(g, p)
    }
    return x
}
var oo = yh(!0)
  , xh = yh(!1)
  , Ps = Un(null)
  , Ns = null
  , _r = null
  , Gu = null;
function qu() {
    Gu = _r = Ns = null
}
function Xu(e) {
    var t = Ps.current;
    ie(Ps),
    e._currentValue = t
}
function $a(e, t, n) {
    for (; e !== null; ) {
        var r = e.alternate;
        if ((e.childLanes & t) !== t ? (e.childLanes |= t,
        r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
        e === n)
            break;
        e = e.return
    }
}
function $r(e, t) {
    Ns = e,
    Gu = _r = null,
    e = e.dependencies,
    e !== null && e.firstContext !== null && (e.lanes & t && (Be = !0),
    e.firstContext = null)
}
function lt(e) {
    var t = e._currentValue;
    if (Gu !== e)
        if (e = {
            context: e,
            memoizedValue: t,
            next: null
        },
        _r === null) {
            if (Ns === null)
                throw Error(A(308));
            _r = e,
            Ns.dependencies = {
                lanes: 0,
                firstContext: e
            }
        } else
            _r = _r.next = e;
    return t
}
var Xn = null;
function Zu(e) {
    Xn === null ? Xn = [e] : Xn.push(e)
}
function wh(e, t, n, r) {
    var o = t.interleaved;
    return o === null ? (n.next = n,
    Zu(t)) : (n.next = o.next,
    o.next = n),
    t.interleaved = n,
    Zt(e, r)
}
function Zt(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t),
    n = e,
    e = e.return; e !== null; )
        e.childLanes |= t,
        n = e.alternate,
        n !== null && (n.childLanes |= t),
        n = e,
        e = e.return;
    return n.tag === 3 ? n.stateNode : null
}
var gn = !1;
function Ju(e) {
    e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
            pending: null,
            interleaved: null,
            lanes: 0
        },
        effects: null
    }
}
function Sh(e, t) {
    e = e.updateQueue,
    t.updateQueue === e && (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects
    })
}
function Gt(e, t) {
    return {
        eventTime: e,
        lane: t,
        tag: 0,
        payload: null,
        callback: null,
        next: null
    }
}
function An(e, t, n) {
    var r = e.updateQueue;
    if (r === null)
        return null;
    if (r = r.shared,
    X & 2) {
        var o = r.pending;
        return o === null ? t.next = t : (t.next = o.next,
        o.next = t),
        r.pending = t,
        Zt(e, n)
    }
    return o = r.interleaved,
    o === null ? (t.next = t,
    Zu(r)) : (t.next = o.next,
    o.next = t),
    r.interleaved = t,
    Zt(e, n)
}
function ts(e, t, n) {
    if (t = t.updateQueue,
    t !== null && (t = t.shared,
    (n & 4194240) !== 0)) {
        var r = t.lanes;
        r &= e.pendingLanes,
        n |= r,
        t.lanes = n,
        Fu(e, n)
    }
}
function Od(e, t) {
    var n = e.updateQueue
      , r = e.alternate;
    if (r !== null && (r = r.updateQueue,
    n === r)) {
        var o = null
          , i = null;
        if (n = n.firstBaseUpdate,
        n !== null) {
            do {
                var s = {
                    eventTime: n.eventTime,
                    lane: n.lane,
                    tag: n.tag,
                    payload: n.payload,
                    callback: n.callback,
                    next: null
                };
                i === null ? o = i = s : i = i.next = s,
                n = n.next
            } while (n !== null);
            i === null ? o = i = t : i = i.next = t
        } else
            o = i = t;
        n = {
            baseState: r.baseState,
            firstBaseUpdate: o,
            lastBaseUpdate: i,
            shared: r.shared,
            effects: r.effects
        },
        e.updateQueue = n;
        return
    }
    e = n.lastBaseUpdate,
    e === null ? n.firstBaseUpdate = t : e.next = t,
    n.lastBaseUpdate = t
}
function Rs(e, t, n, r) {
    var o = e.updateQueue;
    gn = !1;
    var i = o.firstBaseUpdate
      , s = o.lastBaseUpdate
      , l = o.shared.pending;
    if (l !== null) {
        o.shared.pending = null;
        var a = l
          , u = a.next;
        a.next = null,
        s === null ? i = u : s.next = u,
        s = a;
        var c = e.alternate;
        c !== null && (c = c.updateQueue,
        l = c.lastBaseUpdate,
        l !== s && (l === null ? c.firstBaseUpdate = u : l.next = u,
        c.lastBaseUpdate = a))
    }
    if (i !== null) {
        var f = o.baseState;
        s = 0,
        c = u = a = null,
        l = i;
        do {
            var h = l.lane
              , d = l.eventTime;
            if ((r & h) === h) {
                c !== null && (c = c.next = {
                    eventTime: d,
                    lane: 0,
                    tag: l.tag,
                    payload: l.payload,
                    callback: l.callback,
                    next: null
                });
                e: {
                    var w = e
                      , y = l;
                    switch (h = t,
                    d = n,
                    y.tag) {
                    case 1:
                        if (w = y.payload,
                        typeof w == "function") {
                            f = w.call(d, f, h);
                            break e
                        }
                        f = w;
                        break e;
                    case 3:
                        w.flags = w.flags & -65537 | 128;
                    case 0:
                        if (w = y.payload,
                        h = typeof w == "function" ? w.call(d, f, h) : w,
                        h == null)
                            break e;
                        f = ce({}, f, h);
                        break e;
                    case 2:
                        gn = !0
                    }
                }
                l.callback !== null && l.lane !== 0 && (e.flags |= 64,
                h = o.effects,
                h === null ? o.effects = [l] : h.push(l))
            } else
                d = {
                    eventTime: d,
                    lane: h,
                    tag: l.tag,
                    payload: l.payload,
                    callback: l.callback,
                    next: null
                },
                c === null ? (u = c = d,
                a = f) : c = c.next = d,
                s |= h;
            if (l = l.next,
            l === null) {
                if (l = o.shared.pending,
                l === null)
                    break;
                h = l,
                l = h.next,
                h.next = null,
                o.lastBaseUpdate = h,
                o.shared.pending = null
            }
        } while (!0);
        if (c === null && (a = f),
        o.baseState = a,
        o.firstBaseUpdate = u,
        o.lastBaseUpdate = c,
        t = o.shared.interleaved,
        t !== null) {
            o = t;
            do
                s |= o.lane,
                o = o.next;
            while (o !== t)
        } else
            i === null && (o.shared.lanes = 0);
        dr |= s,
        e.lanes = s,
        e.memoizedState = f
    }
}
function _d(e, t, n) {
    if (e = t.effects,
    t.effects = null,
    e !== null)
        for (t = 0; t < e.length; t++) {
            var r = e[t]
              , o = r.callback;
            if (o !== null) {
                if (r.callback = null,
                r = n,
                typeof o != "function")
                    throw Error(A(191, o));
                o.call(r)
            }
        }
}
var xi = {}
  , Lt = Un(xi)
  , ni = Un(xi)
  , ri = Un(xi);
function Zn(e) {
    if (e === xi)
        throw Error(A(174));
    return e
}
function ec(e, t) {
    switch (ne(ri, t),
    ne(ni, e),
    ne(Lt, xi),
    e = t.nodeType,
    e) {
    case 9:
    case 11:
        t = (t = t.documentElement) ? t.namespaceURI : wa(null, "");
        break;
    default:
        e = e === 8 ? t.parentNode : t,
        t = e.namespaceURI || null,
        e = e.tagName,
        t = wa(t, e)
    }
    ie(Lt),
    ne(Lt, t)
}
function io() {
    ie(Lt),
    ie(ni),
    ie(ri)
}
function Eh(e) {
    Zn(ri.current);
    var t = Zn(Lt.current)
      , n = wa(t, e.type);
    t !== n && (ne(ni, e),
    ne(Lt, n))
}
function tc(e) {
    ni.current === e && (ie(Lt),
    ie(ni))
}
var ae = Un(0);
function js(e) {
    for (var t = e; t !== null; ) {
        if (t.tag === 13) {
            var n = t.memoizedState;
            if (n !== null && (n = n.dehydrated,
            n === null || n.data === "$?" || n.data === "$!"))
                return t
        } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
            if (t.flags & 128)
                return t
        } else if (t.child !== null) {
            t.child.return = t,
            t = t.child;
            continue
        }
        if (t === e)
            break;
        for (; t.sibling === null; ) {
            if (t.return === null || t.return === e)
                return null;
            t = t.return
        }
        t.sibling.return = t.return,
        t = t.sibling
    }
    return null
}
var Wl = [];
function nc() {
    for (var e = 0; e < Wl.length; e++)
        Wl[e]._workInProgressVersionPrimary = null;
    Wl.length = 0
}
var ns = nn.ReactCurrentDispatcher
  , Ql = nn.ReactCurrentBatchConfig
  , cr = 0
  , ue = null
  , ge = null
  , xe = null
  , As = !1
  , $o = !1
  , oi = 0
  , f0 = 0;
function Te() {
    throw Error(A(321))
}
function rc(e, t) {
    if (t === null)
        return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
        if (!Ct(e[n], t[n]))
            return !1;
    return !0
}
function oc(e, t, n, r, o, i) {
    if (cr = i,
    ue = t,
    t.memoizedState = null,
    t.updateQueue = null,
    t.lanes = 0,
    ns.current = e === null || e.memoizedState === null ? g0 : v0,
    e = n(r, o),
    $o) {
        i = 0;
        do {
            if ($o = !1,
            oi = 0,
            25 <= i)
                throw Error(A(301));
            i += 1,
            xe = ge = null,
            t.updateQueue = null,
            ns.current = y0,
            e = n(r, o)
        } while ($o)
    }
    if (ns.current = Os,
    t = ge !== null && ge.next !== null,
    cr = 0,
    xe = ge = ue = null,
    As = !1,
    t)
        throw Error(A(300));
    return e
}
function ic() {
    var e = oi !== 0;
    return oi = 0,
    e
}
function Nt() {
    var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
    };
    return xe === null ? ue.memoizedState = xe = e : xe = xe.next = e,
    xe
}
function at() {
    if (ge === null) {
        var e = ue.alternate;
        e = e !== null ? e.memoizedState : null
    } else
        e = ge.next;
    var t = xe === null ? ue.memoizedState : xe.next;
    if (t !== null)
        xe = t,
        ge = e;
    else {
        if (e === null)
            throw Error(A(310));
        ge = e,
        e = {
            memoizedState: ge.memoizedState,
            baseState: ge.baseState,
            baseQueue: ge.baseQueue,
            queue: ge.queue,
            next: null
        },
        xe === null ? ue.memoizedState = xe = e : xe = xe.next = e
    }
    return xe
}
function ii(e, t) {
    return typeof t == "function" ? t(e) : t
}
function Kl(e) {
    var t = at()
      , n = t.queue;
    if (n === null)
        throw Error(A(311));
    n.lastRenderedReducer = e;
    var r = ge
      , o = r.baseQueue
      , i = n.pending;
    if (i !== null) {
        if (o !== null) {
            var s = o.next;
            o.next = i.next,
            i.next = s
        }
        r.baseQueue = o = i,
        n.pending = null
    }
    if (o !== null) {
        i = o.next,
        r = r.baseState;
        var l = s = null
          , a = null
          , u = i;
        do {
            var c = u.lane;
            if ((cr & c) === c)
                a !== null && (a = a.next = {
                    lane: 0,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null
                }),
                r = u.hasEagerState ? u.eagerState : e(r, u.action);
            else {
                var f = {
                    lane: c,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null
                };
                a === null ? (l = a = f,
                s = r) : a = a.next = f,
                ue.lanes |= c,
                dr |= c
            }
            u = u.next
        } while (u !== null && u !== i);
        a === null ? s = r : a.next = l,
        Ct(r, t.memoizedState) || (Be = !0),
        t.memoizedState = r,
        t.baseState = s,
        t.baseQueue = a,
        n.lastRenderedState = r
    }
    if (e = n.interleaved,
    e !== null) {
        o = e;
        do
            i = o.lane,
            ue.lanes |= i,
            dr |= i,
            o = o.next;
        while (o !== e)
    } else
        o === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch]
}
function Yl(e) {
    var t = at()
      , n = t.queue;
    if (n === null)
        throw Error(A(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch
      , o = n.pending
      , i = t.memoizedState;
    if (o !== null) {
        n.pending = null;
        var s = o = o.next;
        do
            i = e(i, s.action),
            s = s.next;
        while (s !== o);
        Ct(i, t.memoizedState) || (Be = !0),
        t.memoizedState = i,
        t.baseQueue === null && (t.baseState = i),
        n.lastRenderedState = i
    }
    return [i, r]
}
function Ch() {}
function bh(e, t) {
    var n = ue
      , r = at()
      , o = t()
      , i = !Ct(r.memoizedState, o);
    if (i && (r.memoizedState = o,
    Be = !0),
    r = r.queue,
    sc(Ph.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || i || xe !== null && xe.memoizedState.tag & 1) {
        if (n.flags |= 2048,
        si(9, Th.bind(null, n, r, o, t), void 0, null),
        we === null)
            throw Error(A(349));
        cr & 30 || kh(n, t, o)
    }
    return o
}
function kh(e, t, n) {
    e.flags |= 16384,
    e = {
        getSnapshot: t,
        value: n
    },
    t = ue.updateQueue,
    t === null ? (t = {
        lastEffect: null,
        stores: null
    },
    ue.updateQueue = t,
    t.stores = [e]) : (n = t.stores,
    n === null ? t.stores = [e] : n.push(e))
}
function Th(e, t, n, r) {
    t.value = n,
    t.getSnapshot = r,
    Nh(t) && Rh(e)
}
function Ph(e, t, n) {
    return n(function() {
        Nh(t) && Rh(e)
    })
}
function Nh(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
        var n = t();
        return !Ct(e, n)
    } catch {
        return !0
    }
}
function Rh(e) {
    var t = Zt(e, 1);
    t !== null && Et(t, e, 1, -1)
}
function Md(e) {
    var t = Nt();
    return typeof e == "function" && (e = e()),
    t.memoizedState = t.baseState = e,
    e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ii,
        lastRenderedState: e
    },
    t.queue = e,
    e = e.dispatch = m0.bind(null, ue, e),
    [t.memoizedState, e]
}
function si(e, t, n, r) {
    return e = {
        tag: e,
        create: t,
        destroy: n,
        deps: r,
        next: null
    },
    t = ue.updateQueue,
    t === null ? (t = {
        lastEffect: null,
        stores: null
    },
    ue.updateQueue = t,
    t.lastEffect = e.next = e) : (n = t.lastEffect,
    n === null ? t.lastEffect = e.next = e : (r = n.next,
    n.next = e,
    e.next = r,
    t.lastEffect = e)),
    e
}
function jh() {
    return at().memoizedState
}
function rs(e, t, n, r) {
    var o = Nt();
    ue.flags |= e,
    o.memoizedState = si(1 | t, n, void 0, r === void 0 ? null : r)
}
function Js(e, t, n, r) {
    var o = at();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (ge !== null) {
        var s = ge.memoizedState;
        if (i = s.destroy,
        r !== null && rc(r, s.deps)) {
            o.memoizedState = si(t, n, i, r);
            return
        }
    }
    ue.flags |= e,
    o.memoizedState = si(1 | t, n, i, r)
}
function Ld(e, t) {
    return rs(8390656, 8, e, t)
}
function sc(e, t) {
    return Js(2048, 8, e, t)
}
function Ah(e, t) {
    return Js(4, 2, e, t)
}
function Oh(e, t) {
    return Js(4, 4, e, t)
}
function _h(e, t) {
    if (typeof t == "function")
        return e = e(),
        t(e),
        function() {
            t(null)
        }
        ;
    if (t != null)
        return e = e(),
        t.current = e,
        function() {
            t.current = null
        }
}
function Mh(e, t, n) {
    return n = n != null ? n.concat([e]) : null,
    Js(4, 4, _h.bind(null, t, e), n)
}
function lc() {}
function Lh(e, t) {
    var n = at();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && rc(t, r[1]) ? r[0] : (n.memoizedState = [e, t],
    e)
}
function Dh(e, t) {
    var n = at();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && rc(t, r[1]) ? r[0] : (e = e(),
    n.memoizedState = [e, t],
    e)
}
function Ih(e, t, n) {
    return cr & 21 ? (Ct(n, t) || (n = Up(),
    ue.lanes |= n,
    dr |= n,
    e.baseState = !0),
    t) : (e.baseState && (e.baseState = !1,
    Be = !0),
    e.memoizedState = n)
}
function p0(e, t) {
    var n = ee;
    ee = n !== 0 && 4 > n ? n : 4,
    e(!0);
    var r = Ql.transition;
    Ql.transition = {};
    try {
        e(!1),
        t()
    } finally {
        ee = n,
        Ql.transition = r
    }
}
function Fh() {
    return at().memoizedState
}
function h0(e, t, n) {
    var r = _n(e);
    if (n = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
    },
    zh(e))
        $h(t, n);
    else if (n = wh(e, t, n, r),
    n !== null) {
        var o = Le();
        Et(n, e, r, o),
        Bh(n, t, r)
    }
}
function m0(e, t, n) {
    var r = _n(e)
      , o = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
    };
    if (zh(e))
        $h(t, o);
    else {
        var i = e.alternate;
        if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer,
        i !== null))
            try {
                var s = t.lastRenderedState
                  , l = i(s, n);
                if (o.hasEagerState = !0,
                o.eagerState = l,
                Ct(l, s)) {
                    var a = t.interleaved;
                    a === null ? (o.next = o,
                    Zu(t)) : (o.next = a.next,
                    a.next = o),
                    t.interleaved = o;
                    return
                }
            } catch {} finally {}
        n = wh(e, t, o, r),
        n !== null && (o = Le(),
        Et(n, e, r, o),
        Bh(n, t, r))
    }
}
function zh(e) {
    var t = e.alternate;
    return e === ue || t !== null && t === ue
}
function $h(e, t) {
    $o = As = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next,
    n.next = t),
    e.pending = t
}
function Bh(e, t, n) {
    if (n & 4194240) {
        var r = t.lanes;
        r &= e.pendingLanes,
        n |= r,
        t.lanes = n,
        Fu(e, n)
    }
}
var Os = {
    readContext: lt,
    useCallback: Te,
    useContext: Te,
    useEffect: Te,
    useImperativeHandle: Te,
    useInsertionEffect: Te,
    useLayoutEffect: Te,
    useMemo: Te,
    useReducer: Te,
    useRef: Te,
    useState: Te,
    useDebugValue: Te,
    useDeferredValue: Te,
    useTransition: Te,
    useMutableSource: Te,
    useSyncExternalStore: Te,
    useId: Te,
    unstable_isNewReconciler: !1
}
  , g0 = {
    readContext: lt,
    useCallback: function(e, t) {
        return Nt().memoizedState = [e, t === void 0 ? null : t],
        e
    },
    useContext: lt,
    useEffect: Ld,
    useImperativeHandle: function(e, t, n) {
        return n = n != null ? n.concat([e]) : null,
        rs(4194308, 4, _h.bind(null, t, e), n)
    },
    useLayoutEffect: function(e, t) {
        return rs(4194308, 4, e, t)
    },
    useInsertionEffect: function(e, t) {
        return rs(4, 2, e, t)
    },
    useMemo: function(e, t) {
        var n = Nt();
        return t = t === void 0 ? null : t,
        e = e(),
        n.memoizedState = [e, t],
        e
    },
    useReducer: function(e, t, n) {
        var r = Nt();
        return t = n !== void 0 ? n(t) : t,
        r.memoizedState = r.baseState = t,
        e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: t
        },
        r.queue = e,
        e = e.dispatch = h0.bind(null, ue, e),
        [r.memoizedState, e]
    },
    useRef: function(e) {
        var t = Nt();
        return e = {
            current: e
        },
        t.memoizedState = e
    },
    useState: Md,
    useDebugValue: lc,
    useDeferredValue: function(e) {
        return Nt().memoizedState = e
    },
    useTransition: function() {
        var e = Md(!1)
          , t = e[0];
        return e = p0.bind(null, e[1]),
        Nt().memoizedState = e,
        [t, e]
    },
    useMutableSource: function() {},
    useSyncExternalStore: function(e, t, n) {
        var r = ue
          , o = Nt();
        if (le) {
            if (n === void 0)
                throw Error(A(407));
            n = n()
        } else {
            if (n = t(),
            we === null)
                throw Error(A(349));
            cr & 30 || kh(r, t, n)
        }
        o.memoizedState = n;
        var i = {
            value: n,
            getSnapshot: t
        };
        return o.queue = i,
        Ld(Ph.bind(null, r, i, e), [e]),
        r.flags |= 2048,
        si(9, Th.bind(null, r, i, n, t), void 0, null),
        n
    },
    useId: function() {
        var e = Nt()
          , t = we.identifierPrefix;
        if (le) {
            var n = Yt
              , r = Kt;
            n = (r & ~(1 << 32 - St(r) - 1)).toString(32) + n,
            t = ":" + t + "R" + n,
            n = oi++,
            0 < n && (t += "H" + n.toString(32)),
            t += ":"
        } else
            n = f0++,
            t = ":" + t + "r" + n.toString(32) + ":";
        return e.memoizedState = t
    },
    unstable_isNewReconciler: !1
}
  , v0 = {
    readContext: lt,
    useCallback: Lh,
    useContext: lt,
    useEffect: sc,
    useImperativeHandle: Mh,
    useInsertionEffect: Ah,
    useLayoutEffect: Oh,
    useMemo: Dh,
    useReducer: Kl,
    useRef: jh,
    useState: function() {
        return Kl(ii)
    },
    useDebugValue: lc,
    useDeferredValue: function(e) {
        var t = at();
        return Ih(t, ge.memoizedState, e)
    },
    useTransition: function() {
        var e = Kl(ii)[0]
          , t = at().memoizedState;
        return [e, t]
    },
    useMutableSource: Ch,
    useSyncExternalStore: bh,
    useId: Fh,
    unstable_isNewReconciler: !1
}
  , y0 = {
    readContext: lt,
    useCallback: Lh,
    useContext: lt,
    useEffect: sc,
    useImperativeHandle: Mh,
    useInsertionEffect: Ah,
    useLayoutEffect: Oh,
    useMemo: Dh,
    useReducer: Yl,
    useRef: jh,
    useState: function() {
        return Yl(ii)
    },
    useDebugValue: lc,
    useDeferredValue: function(e) {
        var t = at();
        return ge === null ? t.memoizedState = e : Ih(t, ge.memoizedState, e)
    },
    useTransition: function() {
        var e = Yl(ii)[0]
          , t = at().memoizedState;
        return [e, t]
    },
    useMutableSource: Ch,
    useSyncExternalStore: bh,
    useId: Fh,
    unstable_isNewReconciler: !1
};
function ht(e, t) {
    if (e && e.defaultProps) {
        t = ce({}, t),
        e = e.defaultProps;
        for (var n in e)
            t[n] === void 0 && (t[n] = e[n]);
        return t
    }
    return t
}
function Ba(e, t, n, r) {
    t = e.memoizedState,
    n = n(r, t),
    n = n == null ? t : ce({}, t, n),
    e.memoizedState = n,
    e.lanes === 0 && (e.updateQueue.baseState = n)
}
var el = {
    isMounted: function(e) {
        return (e = e._reactInternals) ? mr(e) === e : !1
    },
    enqueueSetState: function(e, t, n) {
        e = e._reactInternals;
        var r = Le()
          , o = _n(e)
          , i = Gt(r, o);
        i.payload = t,
        n != null && (i.callback = n),
        t = An(e, i, o),
        t !== null && (Et(t, e, o, r),
        ts(t, e, o))
    },
    enqueueReplaceState: function(e, t, n) {
        e = e._reactInternals;
        var r = Le()
          , o = _n(e)
          , i = Gt(r, o);
        i.tag = 1,
        i.payload = t,
        n != null && (i.callback = n),
        t = An(e, i, o),
        t !== null && (Et(t, e, o, r),
        ts(t, e, o))
    },
    enqueueForceUpdate: function(e, t) {
        e = e._reactInternals;
        var n = Le()
          , r = _n(e)
          , o = Gt(n, r);
        o.tag = 2,
        t != null && (o.callback = t),
        t = An(e, o, r),
        t !== null && (Et(t, e, r, n),
        ts(t, e, r))
    }
};
function Dd(e, t, n, r, o, i, s) {
    return e = e.stateNode,
    typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, s) : t.prototype && t.prototype.isPureReactComponent ? !Zo(n, r) || !Zo(o, i) : !0
}
function Uh(e, t, n) {
    var r = !1
      , o = Dn
      , i = t.contextType;
    return typeof i == "object" && i !== null ? i = lt(i) : (o = He(t) ? ar : je.current,
    r = t.contextTypes,
    i = (r = r != null) ? no(e, o) : Dn),
    t = new t(n,i),
    e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null,
    t.updater = el,
    e.stateNode = t,
    t._reactInternals = e,
    r && (e = e.stateNode,
    e.__reactInternalMemoizedUnmaskedChildContext = o,
    e.__reactInternalMemoizedMaskedChildContext = i),
    t
}
function Id(e, t, n, r) {
    e = t.state,
    typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && el.enqueueReplaceState(t, t.state, null)
}
function Ua(e, t, n, r) {
    var o = e.stateNode;
    o.props = n,
    o.state = e.memoizedState,
    o.refs = {},
    Ju(e);
    var i = t.contextType;
    typeof i == "object" && i !== null ? o.context = lt(i) : (i = He(t) ? ar : je.current,
    o.context = no(e, i)),
    o.state = e.memoizedState,
    i = t.getDerivedStateFromProps,
    typeof i == "function" && (Ba(e, t, i, n),
    o.state = e.memoizedState),
    typeof t.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (t = o.state,
    typeof o.componentWillMount == "function" && o.componentWillMount(),
    typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(),
    t !== o.state && el.enqueueReplaceState(o, o.state, null),
    Rs(e, n, o, r),
    o.state = e.memoizedState),
    typeof o.componentDidMount == "function" && (e.flags |= 4194308)
}
function so(e, t) {
    try {
        var n = ""
          , r = t;
        do
            n += Qv(r),
            r = r.return;
        while (r);
        var o = n
    } catch (i) {
        o = `
Error generating stack: ` + i.message + `
` + i.stack
    }
    return {
        value: e,
        source: t,
        stack: o,
        digest: null
    }
}
function Gl(e, t, n) {
    return {
        value: e,
        source: null,
        stack: n ?? null,
        digest: t ?? null
    }
}
function Ha(e, t) {
    try {
        console.error(t.value)
    } catch (n) {
        setTimeout(function() {
            throw n
        })
    }
}
var x0 = typeof WeakMap == "function" ? WeakMap : Map;
function Hh(e, t, n) {
    n = Gt(-1, n),
    n.tag = 3,
    n.payload = {
        element: null
    };
    var r = t.value;
    return n.callback = function() {
        Ms || (Ms = !0,
        Ja = r),
        Ha(e, t)
    }
    ,
    n
}
function Vh(e, t, n) {
    n = Gt(-1, n),
    n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
        var o = t.value;
        n.payload = function() {
            return r(o)
        }
        ,
        n.callback = function() {
            Ha(e, t)
        }
    }
    var i = e.stateNode;
    return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function() {
        Ha(e, t),
        typeof r != "function" && (On === null ? On = new Set([this]) : On.add(this));
        var s = t.stack;
        this.componentDidCatch(t.value, {
            componentStack: s !== null ? s : ""
        })
    }
    ),
    n
}
function Fd(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
        r = e.pingCache = new x0;
        var o = new Set;
        r.set(t, o)
    } else
        o = r.get(t),
        o === void 0 && (o = new Set,
        r.set(t, o));
    o.has(n) || (o.add(n),
    e = _0.bind(null, e, t, n),
    t.then(e, e))
}
function zd(e) {
    do {
        var t;
        if ((t = e.tag === 13) && (t = e.memoizedState,
        t = t !== null ? t.dehydrated !== null : !0),
        t)
            return e;
        e = e.return
    } while (e !== null);
    return null
}
function $d(e, t, n, r, o) {
    return e.mode & 1 ? (e.flags |= 65536,
    e.lanes = o,
    e) : (e === t ? e.flags |= 65536 : (e.flags |= 128,
    n.flags |= 131072,
    n.flags &= -52805,
    n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Gt(-1, 1),
    t.tag = 2,
    An(n, t, 1))),
    n.lanes |= 1),
    e)
}
var w0 = nn.ReactCurrentOwner
  , Be = !1;
function _e(e, t, n, r) {
    t.child = e === null ? xh(t, null, n, r) : oo(t, e.child, n, r)
}
function Bd(e, t, n, r, o) {
    n = n.render;
    var i = t.ref;
    return $r(t, o),
    r = oc(e, t, n, r, i, o),
    n = ic(),
    e !== null && !Be ? (t.updateQueue = e.updateQueue,
    t.flags &= -2053,
    e.lanes &= ~o,
    Jt(e, t, o)) : (le && n && Qu(t),
    t.flags |= 1,
    _e(e, t, r, o),
    t.child)
}
function Ud(e, t, n, r, o) {
    if (e === null) {
        var i = n.type;
        return typeof i == "function" && !mc(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15,
        t.type = i,
        Wh(e, t, i, r, o)) : (e = ls(n.type, null, r, t, t.mode, o),
        e.ref = t.ref,
        e.return = t,
        t.child = e)
    }
    if (i = e.child,
    !(e.lanes & o)) {
        var s = i.memoizedProps;
        if (n = n.compare,
        n = n !== null ? n : Zo,
        n(s, r) && e.ref === t.ref)
            return Jt(e, t, o)
    }
    return t.flags |= 1,
    e = Mn(i, r),
    e.ref = t.ref,
    e.return = t,
    t.child = e
}
function Wh(e, t, n, r, o) {
    if (e !== null) {
        var i = e.memoizedProps;
        if (Zo(i, r) && e.ref === t.ref)
            if (Be = !1,
            t.pendingProps = r = i,
            (e.lanes & o) !== 0)
                e.flags & 131072 && (Be = !0);
            else
                return t.lanes = e.lanes,
                Jt(e, t, o)
    }
    return Va(e, t, n, r, o)
}
function Qh(e, t, n) {
    var r = t.pendingProps
      , o = r.children
      , i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden")
        if (!(t.mode & 1))
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
            ne(Lr, Qe),
            Qe |= n;
        else {
            if (!(n & 1073741824))
                return e = i !== null ? i.baseLanes | n : n,
                t.lanes = t.childLanes = 1073741824,
                t.memoizedState = {
                    baseLanes: e,
                    cachePool: null,
                    transitions: null
                },
                t.updateQueue = null,
                ne(Lr, Qe),
                Qe |= e,
                null;
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
            r = i !== null ? i.baseLanes : n,
            ne(Lr, Qe),
            Qe |= r
        }
    else
        i !== null ? (r = i.baseLanes | n,
        t.memoizedState = null) : r = n,
        ne(Lr, Qe),
        Qe |= r;
    return _e(e, t, o, n),
    t.child
}
function Kh(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512,
    t.flags |= 2097152)
}
function Va(e, t, n, r, o) {
    var i = He(n) ? ar : je.current;
    return i = no(t, i),
    $r(t, o),
    n = oc(e, t, n, r, i, o),
    r = ic(),
    e !== null && !Be ? (t.updateQueue = e.updateQueue,
    t.flags &= -2053,
    e.lanes &= ~o,
    Jt(e, t, o)) : (le && r && Qu(t),
    t.flags |= 1,
    _e(e, t, n, o),
    t.child)
}
function Hd(e, t, n, r, o) {
    if (He(n)) {
        var i = !0;
        bs(t)
    } else
        i = !1;
    if ($r(t, o),
    t.stateNode === null)
        os(e, t),
        Uh(t, n, r),
        Ua(t, n, r, o),
        r = !0;
    else if (e === null) {
        var s = t.stateNode
          , l = t.memoizedProps;
        s.props = l;
        var a = s.context
          , u = n.contextType;
        typeof u == "object" && u !== null ? u = lt(u) : (u = He(n) ? ar : je.current,
        u = no(t, u));
        var c = n.getDerivedStateFromProps
          , f = typeof c == "function" || typeof s.getSnapshotBeforeUpdate == "function";
        f || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (l !== r || a !== u) && Id(t, s, r, u),
        gn = !1;
        var h = t.memoizedState;
        s.state = h,
        Rs(t, r, s, o),
        a = t.memoizedState,
        l !== r || h !== a || Ue.current || gn ? (typeof c == "function" && (Ba(t, n, c, r),
        a = t.memoizedState),
        (l = gn || Dd(t, n, l, r, h, a, u)) ? (f || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(),
        typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()),
        typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
        t.memoizedProps = r,
        t.memoizedState = a),
        s.props = r,
        s.state = a,
        s.context = u,
        r = l) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
        r = !1)
    } else {
        s = t.stateNode,
        Sh(e, t),
        l = t.memoizedProps,
        u = t.type === t.elementType ? l : ht(t.type, l),
        s.props = u,
        f = t.pendingProps,
        h = s.context,
        a = n.contextType,
        typeof a == "object" && a !== null ? a = lt(a) : (a = He(n) ? ar : je.current,
        a = no(t, a));
        var d = n.getDerivedStateFromProps;
        (c = typeof d == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (l !== f || h !== a) && Id(t, s, r, a),
        gn = !1,
        h = t.memoizedState,
        s.state = h,
        Rs(t, r, s, o);
        var w = t.memoizedState;
        l !== f || h !== w || Ue.current || gn ? (typeof d == "function" && (Ba(t, n, d, r),
        w = t.memoizedState),
        (u = gn || Dd(t, n, u, r, h, w, a) || !1) ? (c || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(r, w, a),
        typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(r, w, a)),
        typeof s.componentDidUpdate == "function" && (t.flags |= 4),
        typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || l === e.memoizedProps && h === e.memoizedState || (t.flags |= 4),
        typeof s.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024),
        t.memoizedProps = r,
        t.memoizedState = w),
        s.props = r,
        s.state = w,
        s.context = a,
        r = u) : (typeof s.componentDidUpdate != "function" || l === e.memoizedProps && h === e.memoizedState || (t.flags |= 4),
        typeof s.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024),
        r = !1)
    }
    return Wa(e, t, n, r, i, o)
}
function Wa(e, t, n, r, o, i) {
    Kh(e, t);
    var s = (t.flags & 128) !== 0;
    if (!r && !s)
        return o && Nd(t, n, !1),
        Jt(e, t, i);
    r = t.stateNode,
    w0.current = t;
    var l = s && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1,
    e !== null && s ? (t.child = oo(t, e.child, null, i),
    t.child = oo(t, null, l, i)) : _e(e, t, l, i),
    t.memoizedState = r.state,
    o && Nd(t, n, !0),
    t.child
}
function Yh(e) {
    var t = e.stateNode;
    t.pendingContext ? Pd(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Pd(e, t.context, !1),
    ec(e, t.containerInfo)
}
function Vd(e, t, n, r, o) {
    return ro(),
    Yu(o),
    t.flags |= 256,
    _e(e, t, n, r),
    t.child
}
var Qa = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0
};
function Ka(e) {
    return {
        baseLanes: e,
        cachePool: null,
        transitions: null
    }
}
function Gh(e, t, n) {
    var r = t.pendingProps, o = ae.current, i = !1, s = (t.flags & 128) !== 0, l;
    if ((l = s) || (l = e !== null && e.memoizedState === null ? !1 : (o & 2) !== 0),
    l ? (i = !0,
    t.flags &= -129) : (e === null || e.memoizedState !== null) && (o |= 1),
    ne(ae, o & 1),
    e === null)
        return za(t),
        e = t.memoizedState,
        e !== null && (e = e.dehydrated,
        e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1,
        null) : (s = r.children,
        e = r.fallback,
        i ? (r = t.mode,
        i = t.child,
        s = {
            mode: "hidden",
            children: s
        },
        !(r & 1) && i !== null ? (i.childLanes = 0,
        i.pendingProps = s) : i = rl(s, r, 0, null),
        e = lr(e, r, n, null),
        i.return = t,
        e.return = t,
        i.sibling = e,
        t.child = i,
        t.child.memoizedState = Ka(n),
        t.memoizedState = Qa,
        e) : ac(t, s));
    if (o = e.memoizedState,
    o !== null && (l = o.dehydrated,
    l !== null))
        return S0(e, t, s, r, l, o, n);
    if (i) {
        i = r.fallback,
        s = t.mode,
        o = e.child,
        l = o.sibling;
        var a = {
            mode: "hidden",
            children: r.children
        };
        return !(s & 1) && t.child !== o ? (r = t.child,
        r.childLanes = 0,
        r.pendingProps = a,
        t.deletions = null) : (r = Mn(o, a),
        r.subtreeFlags = o.subtreeFlags & 14680064),
        l !== null ? i = Mn(l, i) : (i = lr(i, s, n, null),
        i.flags |= 2),
        i.return = t,
        r.return = t,
        r.sibling = i,
        t.child = r,
        r = i,
        i = t.child,
        s = e.child.memoizedState,
        s = s === null ? Ka(n) : {
            baseLanes: s.baseLanes | n,
            cachePool: null,
            transitions: s.transitions
        },
        i.memoizedState = s,
        i.childLanes = e.childLanes & ~n,
        t.memoizedState = Qa,
        r
    }
    return i = e.child,
    e = i.sibling,
    r = Mn(i, {
        mode: "visible",
        children: r.children
    }),
    !(t.mode & 1) && (r.lanes = n),
    r.return = t,
    r.sibling = null,
    e !== null && (n = t.deletions,
    n === null ? (t.deletions = [e],
    t.flags |= 16) : n.push(e)),
    t.child = r,
    t.memoizedState = null,
    r
}
function ac(e, t) {
    return t = rl({
        mode: "visible",
        children: t
    }, e.mode, 0, null),
    t.return = e,
    e.child = t
}
function $i(e, t, n, r) {
    return r !== null && Yu(r),
    oo(t, e.child, null, n),
    e = ac(t, t.pendingProps.children),
    e.flags |= 2,
    t.memoizedState = null,
    e
}
function S0(e, t, n, r, o, i, s) {
    if (n)
        return t.flags & 256 ? (t.flags &= -257,
        r = Gl(Error(A(422))),
        $i(e, t, s, r)) : t.memoizedState !== null ? (t.child = e.child,
        t.flags |= 128,
        null) : (i = r.fallback,
        o = t.mode,
        r = rl({
            mode: "visible",
            children: r.children
        }, o, 0, null),
        i = lr(i, o, s, null),
        i.flags |= 2,
        r.return = t,
        i.return = t,
        r.sibling = i,
        t.child = r,
        t.mode & 1 && oo(t, e.child, null, s),
        t.child.memoizedState = Ka(s),
        t.memoizedState = Qa,
        i);
    if (!(t.mode & 1))
        return $i(e, t, s, null);
    if (o.data === "$!") {
        if (r = o.nextSibling && o.nextSibling.dataset,
        r)
            var l = r.dgst;
        return r = l,
        i = Error(A(419)),
        r = Gl(i, r, void 0),
        $i(e, t, s, r)
    }
    if (l = (s & e.childLanes) !== 0,
    Be || l) {
        if (r = we,
        r !== null) {
            switch (s & -s) {
            case 4:
                o = 2;
                break;
            case 16:
                o = 8;
                break;
            case 64:
            case 128:
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
            case 67108864:
                o = 32;
                break;
            case 536870912:
                o = 268435456;
                break;
            default:
                o = 0
            }
            o = o & (r.suspendedLanes | s) ? 0 : o,
            o !== 0 && o !== i.retryLane && (i.retryLane = o,
            Zt(e, o),
            Et(r, e, o, -1))
        }
        return hc(),
        r = Gl(Error(A(421))),
        $i(e, t, s, r)
    }
    return o.data === "$?" ? (t.flags |= 128,
    t.child = e.child,
    t = M0.bind(null, e),
    o._reactRetry = t,
    null) : (e = i.treeContext,
    Ye = jn(o.nextSibling),
    Ge = t,
    le = !0,
    xt = null,
    e !== null && (rt[ot++] = Kt,
    rt[ot++] = Yt,
    rt[ot++] = ur,
    Kt = e.id,
    Yt = e.overflow,
    ur = t),
    t = ac(t, r.children),
    t.flags |= 4096,
    t)
}
function Wd(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t),
    $a(e.return, t, n)
}
function ql(e, t, n, r, o) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: o
    } : (i.isBackwards = t,
    i.rendering = null,
    i.renderingStartTime = 0,
    i.last = r,
    i.tail = n,
    i.tailMode = o)
}
function qh(e, t, n) {
    var r = t.pendingProps
      , o = r.revealOrder
      , i = r.tail;
    if (_e(e, t, r.children, n),
    r = ae.current,
    r & 2)
        r = r & 1 | 2,
        t.flags |= 128;
    else {
        if (e !== null && e.flags & 128)
            e: for (e = t.child; e !== null; ) {
                if (e.tag === 13)
                    e.memoizedState !== null && Wd(e, n, t);
                else if (e.tag === 19)
                    Wd(e, n, t);
                else if (e.child !== null) {
                    e.child.return = e,
                    e = e.child;
                    continue
                }
                if (e === t)
                    break e;
                for (; e.sibling === null; ) {
                    if (e.return === null || e.return === t)
                        break e;
                    e = e.return
                }
                e.sibling.return = e.return,
                e = e.sibling
            }
        r &= 1
    }
    if (ne(ae, r),
    !(t.mode & 1))
        t.memoizedState = null;
    else
        switch (o) {
        case "forwards":
            for (n = t.child,
            o = null; n !== null; )
                e = n.alternate,
                e !== null && js(e) === null && (o = n),
                n = n.sibling;
            n = o,
            n === null ? (o = t.child,
            t.child = null) : (o = n.sibling,
            n.sibling = null),
            ql(t, !1, o, n, i);
            break;
        case "backwards":
            for (n = null,
            o = t.child,
            t.child = null; o !== null; ) {
                if (e = o.alternate,
                e !== null && js(e) === null) {
                    t.child = o;
                    break
                }
                e = o.sibling,
                o.sibling = n,
                n = o,
                o = e
            }
            ql(t, !0, n, null, i);
            break;
        case "together":
            ql(t, !1, null, null, void 0);
            break;
        default:
            t.memoizedState = null
        }
    return t.child
}
function os(e, t) {
    !(t.mode & 1) && e !== null && (e.alternate = null,
    t.alternate = null,
    t.flags |= 2)
}
function Jt(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies),
    dr |= t.lanes,
    !(n & t.childLanes))
        return null;
    if (e !== null && t.child !== e.child)
        throw Error(A(153));
    if (t.child !== null) {
        for (e = t.child,
        n = Mn(e, e.pendingProps),
        t.child = n,
        n.return = t; e.sibling !== null; )
            e = e.sibling,
            n = n.sibling = Mn(e, e.pendingProps),
            n.return = t;
        n.sibling = null
    }
    return t.child
}
function E0(e, t, n) {
    switch (t.tag) {
    case 3:
        Yh(t),
        ro();
        break;
    case 5:
        Eh(t);
        break;
    case 1:
        He(t.type) && bs(t);
        break;
    case 4:
        ec(t, t.stateNode.containerInfo);
        break;
    case 10:
        var r = t.type._context
          , o = t.memoizedProps.value;
        ne(Ps, r._currentValue),
        r._currentValue = o;
        break;
    case 13:
        if (r = t.memoizedState,
        r !== null)
            return r.dehydrated !== null ? (ne(ae, ae.current & 1),
            t.flags |= 128,
            null) : n & t.child.childLanes ? Gh(e, t, n) : (ne(ae, ae.current & 1),
            e = Jt(e, t, n),
            e !== null ? e.sibling : null);
        ne(ae, ae.current & 1);
        break;
    case 19:
        if (r = (n & t.childLanes) !== 0,
        e.flags & 128) {
            if (r)
                return qh(e, t, n);
            t.flags |= 128
        }
        if (o = t.memoizedState,
        o !== null && (o.rendering = null,
        o.tail = null,
        o.lastEffect = null),
        ne(ae, ae.current),
        r)
            break;
        return null;
    case 22:
    case 23:
        return t.lanes = 0,
        Qh(e, t, n)
    }
    return Jt(e, t, n)
}
var Xh, Ya, Zh, Jh;
Xh = function(e, t) {
    for (var n = t.child; n !== null; ) {
        if (n.tag === 5 || n.tag === 6)
            e.appendChild(n.stateNode);
        else if (n.tag !== 4 && n.child !== null) {
            n.child.return = n,
            n = n.child;
            continue
        }
        if (n === t)
            break;
        for (; n.sibling === null; ) {
            if (n.return === null || n.return === t)
                return;
            n = n.return
        }
        n.sibling.return = n.return,
        n = n.sibling
    }
}
;
Ya = function() {}
;
Zh = function(e, t, n, r) {
    var o = e.memoizedProps;
    if (o !== r) {
        e = t.stateNode,
        Zn(Lt.current);
        var i = null;
        switch (n) {
        case "input":
            o = ga(e, o),
            r = ga(e, r),
            i = [];
            break;
        case "select":
            o = ce({}, o, {
                value: void 0
            }),
            r = ce({}, r, {
                value: void 0
            }),
            i = [];
            break;
        case "textarea":
            o = xa(e, o),
            r = xa(e, r),
            i = [];
            break;
        default:
            typeof o.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Es)
        }
        Sa(n, r);
        var s;
        n = null;
        for (u in o)
            if (!r.hasOwnProperty(u) && o.hasOwnProperty(u) && o[u] != null)
                if (u === "style") {
                    var l = o[u];
                    for (s in l)
                        l.hasOwnProperty(s) && (n || (n = {}),
                        n[s] = "")
                } else
                    u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (Wo.hasOwnProperty(u) ? i || (i = []) : (i = i || []).push(u, null));
        for (u in r) {
            var a = r[u];
            if (l = o != null ? o[u] : void 0,
            r.hasOwnProperty(u) && a !== l && (a != null || l != null))
                if (u === "style")
                    if (l) {
                        for (s in l)
                            !l.hasOwnProperty(s) || a && a.hasOwnProperty(s) || (n || (n = {}),
                            n[s] = "");
                        for (s in a)
                            a.hasOwnProperty(s) && l[s] !== a[s] && (n || (n = {}),
                            n[s] = a[s])
                    } else
                        n || (i || (i = []),
                        i.push(u, n)),
                        n = a;
                else
                    u === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0,
                    l = l ? l.__html : void 0,
                    a != null && l !== a && (i = i || []).push(u, a)) : u === "children" ? typeof a != "string" && typeof a != "number" || (i = i || []).push(u, "" + a) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (Wo.hasOwnProperty(u) ? (a != null && u === "onScroll" && oe("scroll", e),
                    i || l === a || (i = [])) : (i = i || []).push(u, a))
        }
        n && (i = i || []).push("style", n);
        var u = i;
        (t.updateQueue = u) && (t.flags |= 4)
    }
}
;
Jh = function(e, t, n, r) {
    n !== r && (t.flags |= 4)
}
;
function ko(e, t) {
    if (!le)
        switch (e.tailMode) {
        case "hidden":
            t = e.tail;
            for (var n = null; t !== null; )
                t.alternate !== null && (n = t),
                t = t.sibling;
            n === null ? e.tail = null : n.sibling = null;
            break;
        case "collapsed":
            n = e.tail;
            for (var r = null; n !== null; )
                n.alternate !== null && (r = n),
                n = n.sibling;
            r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null
        }
}
function Pe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child
      , n = 0
      , r = 0;
    if (t)
        for (var o = e.child; o !== null; )
            n |= o.lanes | o.childLanes,
            r |= o.subtreeFlags & 14680064,
            r |= o.flags & 14680064,
            o.return = e,
            o = o.sibling;
    else
        for (o = e.child; o !== null; )
            n |= o.lanes | o.childLanes,
            r |= o.subtreeFlags,
            r |= o.flags,
            o.return = e,
            o = o.sibling;
    return e.subtreeFlags |= r,
    e.childLanes = n,
    t
}
function C0(e, t, n) {
    var r = t.pendingProps;
    switch (Ku(t),
    t.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
        return Pe(t),
        null;
    case 1:
        return He(t.type) && Cs(),
        Pe(t),
        null;
    case 3:
        return r = t.stateNode,
        io(),
        ie(Ue),
        ie(je),
        nc(),
        r.pendingContext && (r.context = r.pendingContext,
        r.pendingContext = null),
        (e === null || e.child === null) && (Fi(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024,
        xt !== null && (nu(xt),
        xt = null))),
        Ya(e, t),
        Pe(t),
        null;
    case 5:
        tc(t);
        var o = Zn(ri.current);
        if (n = t.type,
        e !== null && t.stateNode != null)
            Zh(e, t, n, r, o),
            e.ref !== t.ref && (t.flags |= 512,
            t.flags |= 2097152);
        else {
            if (!r) {
                if (t.stateNode === null)
                    throw Error(A(166));
                return Pe(t),
                null
            }
            if (e = Zn(Lt.current),
            Fi(t)) {
                r = t.stateNode,
                n = t.type;
                var i = t.memoizedProps;
                switch (r[Ot] = t,
                r[ti] = i,
                e = (t.mode & 1) !== 0,
                n) {
                case "dialog":
                    oe("cancel", r),
                    oe("close", r);
                    break;
                case "iframe":
                case "object":
                case "embed":
                    oe("load", r);
                    break;
                case "video":
                case "audio":
                    for (o = 0; o < Mo.length; o++)
                        oe(Mo[o], r);
                    break;
                case "source":
                    oe("error", r);
                    break;
                case "img":
                case "image":
                case "link":
                    oe("error", r),
                    oe("load", r);
                    break;
                case "details":
                    oe("toggle", r);
                    break;
                case "input":
                    ed(r, i),
                    oe("invalid", r);
                    break;
                case "select":
                    r._wrapperState = {
                        wasMultiple: !!i.multiple
                    },
                    oe("invalid", r);
                    break;
                case "textarea":
                    nd(r, i),
                    oe("invalid", r)
                }
                Sa(n, i),
                o = null;
                for (var s in i)
                    if (i.hasOwnProperty(s)) {
                        var l = i[s];
                        s === "children" ? typeof l == "string" ? r.textContent !== l && (i.suppressHydrationWarning !== !0 && Ii(r.textContent, l, e),
                        o = ["children", l]) : typeof l == "number" && r.textContent !== "" + l && (i.suppressHydrationWarning !== !0 && Ii(r.textContent, l, e),
                        o = ["children", "" + l]) : Wo.hasOwnProperty(s) && l != null && s === "onScroll" && oe("scroll", r)
                    }
                switch (n) {
                case "input":
                    Ri(r),
                    td(r, i, !0);
                    break;
                case "textarea":
                    Ri(r),
                    rd(r);
                    break;
                case "select":
                case "option":
                    break;
                default:
                    typeof i.onClick == "function" && (r.onclick = Es)
                }
                r = o,
                t.updateQueue = r,
                r !== null && (t.flags |= 4)
            } else {
                s = o.nodeType === 9 ? o : o.ownerDocument,
                e === "http://www.w3.org/1999/xhtml" && (e = Pp(n)),
                e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = s.createElement("div"),
                e.innerHTML = "<script><\/script>",
                e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = s.createElement(n, {
                    is: r.is
                }) : (e = s.createElement(n),
                n === "select" && (s = e,
                r.multiple ? s.multiple = !0 : r.size && (s.size = r.size))) : e = s.createElementNS(e, n),
                e[Ot] = t,
                e[ti] = r,
                Xh(e, t, !1, !1),
                t.stateNode = e;
                e: {
                    switch (s = Ea(n, r),
                    n) {
                    case "dialog":
                        oe("cancel", e),
                        oe("close", e),
                        o = r;
                        break;
                    case "iframe":
                    case "object":
                    case "embed":
                        oe("load", e),
                        o = r;
                        break;
                    case "video":
                    case "audio":
                        for (o = 0; o < Mo.length; o++)
                            oe(Mo[o], e);
                        o = r;
                        break;
                    case "source":
                        oe("error", e),
                        o = r;
                        break;
                    case "img":
                    case "image":
                    case "link":
                        oe("error", e),
                        oe("load", e),
                        o = r;
                        break;
                    case "details":
                        oe("toggle", e),
                        o = r;
                        break;
                    case "input":
                        ed(e, r),
                        o = ga(e, r),
                        oe("invalid", e);
                        break;
                    case "option":
                        o = r;
                        break;
                    case "select":
                        e._wrapperState = {
                            wasMultiple: !!r.multiple
                        },
                        o = ce({}, r, {
                            value: void 0
                        }),
                        oe("invalid", e);
                        break;
                    case "textarea":
                        nd(e, r),
                        o = xa(e, r),
                        oe("invalid", e);
                        break;
                    default:
                        o = r
                    }
                    Sa(n, o),
                    l = o;
                    for (i in l)
                        if (l.hasOwnProperty(i)) {
                            var a = l[i];
                            i === "style" ? jp(e, a) : i === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0,
                            a != null && Np(e, a)) : i === "children" ? typeof a == "string" ? (n !== "textarea" || a !== "") && Qo(e, a) : typeof a == "number" && Qo(e, "" + a) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (Wo.hasOwnProperty(i) ? a != null && i === "onScroll" && oe("scroll", e) : a != null && Ou(e, i, a, s))
                        }
                    switch (n) {
                    case "input":
                        Ri(e),
                        td(e, r, !1);
                        break;
                    case "textarea":
                        Ri(e),
                        rd(e);
                        break;
                    case "option":
                        r.value != null && e.setAttribute("value", "" + Ln(r.value));
                        break;
                    case "select":
                        e.multiple = !!r.multiple,
                        i = r.value,
                        i != null ? Dr(e, !!r.multiple, i, !1) : r.defaultValue != null && Dr(e, !!r.multiple, r.defaultValue, !0);
                        break;
                    default:
                        typeof o.onClick == "function" && (e.onclick = Es)
                    }
                    switch (n) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                        r = !!r.autoFocus;
                        break e;
                    case "img":
                        r = !0;
                        break e;
                    default:
                        r = !1
                    }
                }
                r && (t.flags |= 4)
            }
            t.ref !== null && (t.flags |= 512,
            t.flags |= 2097152)
        }
        return Pe(t),
        null;
    case 6:
        if (e && t.stateNode != null)
            Jh(e, t, e.memoizedProps, r);
        else {
            if (typeof r != "string" && t.stateNode === null)
                throw Error(A(166));
            if (n = Zn(ri.current),
            Zn(Lt.current),
            Fi(t)) {
                if (r = t.stateNode,
                n = t.memoizedProps,
                r[Ot] = t,
                (i = r.nodeValue !== n) && (e = Ge,
                e !== null))
                    switch (e.tag) {
                    case 3:
                        Ii(r.nodeValue, n, (e.mode & 1) !== 0);
                        break;
                    case 5:
                        e.memoizedProps.suppressHydrationWarning !== !0 && Ii(r.nodeValue, n, (e.mode & 1) !== 0)
                    }
                i && (t.flags |= 4)
            } else
                r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r),
                r[Ot] = t,
                t.stateNode = r
        }
        return Pe(t),
        null;
    case 13:
        if (ie(ae),
        r = t.memoizedState,
        e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (le && Ye !== null && t.mode & 1 && !(t.flags & 128))
                vh(),
                ro(),
                t.flags |= 98560,
                i = !1;
            else if (i = Fi(t),
            r !== null && r.dehydrated !== null) {
                if (e === null) {
                    if (!i)
                        throw Error(A(318));
                    if (i = t.memoizedState,
                    i = i !== null ? i.dehydrated : null,
                    !i)
                        throw Error(A(317));
                    i[Ot] = t
                } else
                    ro(),
                    !(t.flags & 128) && (t.memoizedState = null),
                    t.flags |= 4;
                Pe(t),
                i = !1
            } else
                xt !== null && (nu(xt),
                xt = null),
                i = !0;
            if (!i)
                return t.flags & 65536 ? t : null
        }
        return t.flags & 128 ? (t.lanes = n,
        t) : (r = r !== null,
        r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192,
        t.mode & 1 && (e === null || ae.current & 1 ? ye === 0 && (ye = 3) : hc())),
        t.updateQueue !== null && (t.flags |= 4),
        Pe(t),
        null);
    case 4:
        return io(),
        Ya(e, t),
        e === null && Jo(t.stateNode.containerInfo),
        Pe(t),
        null;
    case 10:
        return Xu(t.type._context),
        Pe(t),
        null;
    case 17:
        return He(t.type) && Cs(),
        Pe(t),
        null;
    case 19:
        if (ie(ae),
        i = t.memoizedState,
        i === null)
            return Pe(t),
            null;
        if (r = (t.flags & 128) !== 0,
        s = i.rendering,
        s === null)
            if (r)
                ko(i, !1);
            else {
                if (ye !== 0 || e !== null && e.flags & 128)
                    for (e = t.child; e !== null; ) {
                        if (s = js(e),
                        s !== null) {
                            for (t.flags |= 128,
                            ko(i, !1),
                            r = s.updateQueue,
                            r !== null && (t.updateQueue = r,
                            t.flags |= 4),
                            t.subtreeFlags = 0,
                            r = n,
                            n = t.child; n !== null; )
                                i = n,
                                e = r,
                                i.flags &= 14680066,
                                s = i.alternate,
                                s === null ? (i.childLanes = 0,
                                i.lanes = e,
                                i.child = null,
                                i.subtreeFlags = 0,
                                i.memoizedProps = null,
                                i.memoizedState = null,
                                i.updateQueue = null,
                                i.dependencies = null,
                                i.stateNode = null) : (i.childLanes = s.childLanes,
                                i.lanes = s.lanes,
                                i.child = s.child,
                                i.subtreeFlags = 0,
                                i.deletions = null,
                                i.memoizedProps = s.memoizedProps,
                                i.memoizedState = s.memoizedState,
                                i.updateQueue = s.updateQueue,
                                i.type = s.type,
                                e = s.dependencies,
                                i.dependencies = e === null ? null : {
                                    lanes: e.lanes,
                                    firstContext: e.firstContext
                                }),
                                n = n.sibling;
                            return ne(ae, ae.current & 1 | 2),
                            t.child
                        }
                        e = e.sibling
                    }
                i.tail !== null && pe() > lo && (t.flags |= 128,
                r = !0,
                ko(i, !1),
                t.lanes = 4194304)
            }
        else {
            if (!r)
                if (e = js(s),
                e !== null) {
                    if (t.flags |= 128,
                    r = !0,
                    n = e.updateQueue,
                    n !== null && (t.updateQueue = n,
                    t.flags |= 4),
                    ko(i, !0),
                    i.tail === null && i.tailMode === "hidden" && !s.alternate && !le)
                        return Pe(t),
                        null
                } else
                    2 * pe() - i.renderingStartTime > lo && n !== 1073741824 && (t.flags |= 128,
                    r = !0,
                    ko(i, !1),
                    t.lanes = 4194304);
            i.isBackwards ? (s.sibling = t.child,
            t.child = s) : (n = i.last,
            n !== null ? n.sibling = s : t.child = s,
            i.last = s)
        }
        return i.tail !== null ? (t = i.tail,
        i.rendering = t,
        i.tail = t.sibling,
        i.renderingStartTime = pe(),
        t.sibling = null,
        n = ae.current,
        ne(ae, r ? n & 1 | 2 : n & 1),
        t) : (Pe(t),
        null);
    case 22:
    case 23:
        return pc(),
        r = t.memoizedState !== null,
        e !== null && e.memoizedState !== null !== r && (t.flags |= 8192),
        r && t.mode & 1 ? Qe & 1073741824 && (Pe(t),
        t.subtreeFlags & 6 && (t.flags |= 8192)) : Pe(t),
        null;
    case 24:
        return null;
    case 25:
        return null
    }
    throw Error(A(156, t.tag))
}
function b0(e, t) {
    switch (Ku(t),
    t.tag) {
    case 1:
        return He(t.type) && Cs(),
        e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
        t) : null;
    case 3:
        return io(),
        ie(Ue),
        ie(je),
        nc(),
        e = t.flags,
        e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128,
        t) : null;
    case 5:
        return tc(t),
        null;
    case 13:
        if (ie(ae),
        e = t.memoizedState,
        e !== null && e.dehydrated !== null) {
            if (t.alternate === null)
                throw Error(A(340));
            ro()
        }
        return e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
        t) : null;
    case 19:
        return ie(ae),
        null;
    case 4:
        return io(),
        null;
    case 10:
        return Xu(t.type._context),
        null;
    case 22:
    case 23:
        return pc(),
        null;
    case 24:
        return null;
    default:
        return null
    }
}
var Bi = !1
  , Re = !1
  , k0 = typeof WeakSet == "function" ? WeakSet : Set
  , D = null;
function Mr(e, t) {
    var n = e.ref;
    if (n !== null)
        if (typeof n == "function")
            try {
                n(null)
            } catch (r) {
                fe(e, t, r)
            }
        else
            n.current = null
}
function Ga(e, t, n) {
    try {
        n()
    } catch (r) {
        fe(e, t, r)
    }
}
var Qd = !1;
function T0(e, t) {
    if (Oa = xs,
    e = oh(),
    Wu(e)) {
        if ("selectionStart"in e)
            var n = {
                start: e.selectionStart,
                end: e.selectionEnd
            };
        else
            e: {
                n = (n = e.ownerDocument) && n.defaultView || window;
                var r = n.getSelection && n.getSelection();
                if (r && r.rangeCount !== 0) {
                    n = r.anchorNode;
                    var o = r.anchorOffset
                      , i = r.focusNode;
                    r = r.focusOffset;
                    try {
                        n.nodeType,
                        i.nodeType
                    } catch {
                        n = null;
                        break e
                    }
                    var s = 0
                      , l = -1
                      , a = -1
                      , u = 0
                      , c = 0
                      , f = e
                      , h = null;
                    t: for (; ; ) {
                        for (var d; f !== n || o !== 0 && f.nodeType !== 3 || (l = s + o),
                        f !== i || r !== 0 && f.nodeType !== 3 || (a = s + r),
                        f.nodeType === 3 && (s += f.nodeValue.length),
                        (d = f.firstChild) !== null; )
                            h = f,
                            f = d;
                        for (; ; ) {
                            if (f === e)
                                break t;
                            if (h === n && ++u === o && (l = s),
                            h === i && ++c === r && (a = s),
                            (d = f.nextSibling) !== null)
                                break;
                            f = h,
                            h = f.parentNode
                        }
                        f = d
                    }
                    n = l === -1 || a === -1 ? null : {
                        start: l,
                        end: a
                    }
                } else
                    n = null
            }
        n = n || {
            start: 0,
            end: 0
        }
    } else
        n = null;
    for (_a = {
        focusedElem: e,
        selectionRange: n
    },
    xs = !1,
    D = t; D !== null; )
        if (t = D,
        e = t.child,
        (t.subtreeFlags & 1028) !== 0 && e !== null)
            e.return = t,
            D = e;
        else
            for (; D !== null; ) {
                t = D;
                try {
                    var w = t.alternate;
                    if (t.flags & 1024)
                        switch (t.tag) {
                        case 0:
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if (w !== null) {
                                var y = w.memoizedProps
                                  , x = w.memoizedState
                                  , g = t.stateNode
                                  , p = g.getSnapshotBeforeUpdate(t.elementType === t.type ? y : ht(t.type, y), x);
                                g.__reactInternalSnapshotBeforeUpdate = p
                            }
                            break;
                        case 3:
                            var v = t.stateNode.containerInfo;
                            v.nodeType === 1 ? v.textContent = "" : v.nodeType === 9 && v.documentElement && v.removeChild(v.documentElement);
                            break;
                        case 5:
                        case 6:
                        case 4:
                        case 17:
                            break;
                        default:
                            throw Error(A(163))
                        }
                } catch (E) {
                    fe(t, t.return, E)
                }
                if (e = t.sibling,
                e !== null) {
                    e.return = t.return,
                    D = e;
                    break
                }
                D = t.return
            }
    return w = Qd,
    Qd = !1,
    w
}
function Bo(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null,
    r !== null) {
        var o = r = r.next;
        do {
            if ((o.tag & e) === e) {
                var i = o.destroy;
                o.destroy = void 0,
                i !== void 0 && Ga(t, n, i)
            }
            o = o.next
        } while (o !== r)
    }
}
function tl(e, t) {
    if (t = t.updateQueue,
    t = t !== null ? t.lastEffect : null,
    t !== null) {
        var n = t = t.next;
        do {
            if ((n.tag & e) === e) {
                var r = n.create;
                n.destroy = r()
            }
            n = n.next
        } while (n !== t)
    }
}
function qa(e) {
    var t = e.ref;
    if (t !== null) {
        var n = e.stateNode;
        switch (e.tag) {
        case 5:
            e = n;
            break;
        default:
            e = n
        }
        typeof t == "function" ? t(e) : t.current = e
    }
}
function em(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null,
    em(t)),
    e.child = null,
    e.deletions = null,
    e.sibling = null,
    e.tag === 5 && (t = e.stateNode,
    t !== null && (delete t[Ot],
    delete t[ti],
    delete t[Da],
    delete t[a0],
    delete t[u0])),
    e.stateNode = null,
    e.return = null,
    e.dependencies = null,
    e.memoizedProps = null,
    e.memoizedState = null,
    e.pendingProps = null,
    e.stateNode = null,
    e.updateQueue = null
}
function tm(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4
}
function Kd(e) {
    e: for (; ; ) {
        for (; e.sibling === null; ) {
            if (e.return === null || tm(e.return))
                return null;
            e = e.return
        }
        for (e.sibling.return = e.return,
        e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
            if (e.flags & 2 || e.child === null || e.tag === 4)
                continue e;
            e.child.return = e,
            e = e.child
        }
        if (!(e.flags & 2))
            return e.stateNode
    }
}
function Xa(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
        e = e.stateNode,
        t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode,
        t.insertBefore(e, n)) : (t = n,
        t.appendChild(e)),
        n = n._reactRootContainer,
        n != null || t.onclick !== null || (t.onclick = Es));
    else if (r !== 4 && (e = e.child,
    e !== null))
        for (Xa(e, t, n),
        e = e.sibling; e !== null; )
            Xa(e, t, n),
            e = e.sibling
}
function Za(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
        e = e.stateNode,
        t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child,
    e !== null))
        for (Za(e, t, n),
        e = e.sibling; e !== null; )
            Za(e, t, n),
            e = e.sibling
}
var Se = null
  , yt = !1;
function cn(e, t, n) {
    for (n = n.child; n !== null; )
        nm(e, t, n),
        n = n.sibling
}
function nm(e, t, n) {
    if (Mt && typeof Mt.onCommitFiberUnmount == "function")
        try {
            Mt.onCommitFiberUnmount(Ks, n)
        } catch {}
    switch (n.tag) {
    case 5:
        Re || Mr(n, t);
    case 6:
        var r = Se
          , o = yt;
        Se = null,
        cn(e, t, n),
        Se = r,
        yt = o,
        Se !== null && (yt ? (e = Se,
        n = n.stateNode,
        e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Se.removeChild(n.stateNode));
        break;
    case 18:
        Se !== null && (yt ? (e = Se,
        n = n.stateNode,
        e.nodeType === 8 ? Hl(e.parentNode, n) : e.nodeType === 1 && Hl(e, n),
        qo(e)) : Hl(Se, n.stateNode));
        break;
    case 4:
        r = Se,
        o = yt,
        Se = n.stateNode.containerInfo,
        yt = !0,
        cn(e, t, n),
        Se = r,
        yt = o;
        break;
    case 0:
    case 11:
    case 14:
    case 15:
        if (!Re && (r = n.updateQueue,
        r !== null && (r = r.lastEffect,
        r !== null))) {
            o = r = r.next;
            do {
                var i = o
                  , s = i.destroy;
                i = i.tag,
                s !== void 0 && (i & 2 || i & 4) && Ga(n, t, s),
                o = o.next
            } while (o !== r)
        }
        cn(e, t, n);
        break;
    case 1:
        if (!Re && (Mr(n, t),
        r = n.stateNode,
        typeof r.componentWillUnmount == "function"))
            try {
                r.props = n.memoizedProps,
                r.state = n.memoizedState,
                r.componentWillUnmount()
            } catch (l) {
                fe(n, t, l)
            }
        cn(e, t, n);
        break;
    case 21:
        cn(e, t, n);
        break;
    case 22:
        n.mode & 1 ? (Re = (r = Re) || n.memoizedState !== null,
        cn(e, t, n),
        Re = r) : cn(e, t, n);
        break;
    default:
        cn(e, t, n)
    }
}
function Yd(e) {
    var t = e.updateQueue;
    if (t !== null) {
        e.updateQueue = null;
        var n = e.stateNode;
        n === null && (n = e.stateNode = new k0),
        t.forEach(function(r) {
            var o = L0.bind(null, e, r);
            n.has(r) || (n.add(r),
            r.then(o, o))
        })
    }
}
function ft(e, t) {
    var n = t.deletions;
    if (n !== null)
        for (var r = 0; r < n.length; r++) {
            var o = n[r];
            try {
                var i = e
                  , s = t
                  , l = s;
                e: for (; l !== null; ) {
                    switch (l.tag) {
                    case 5:
                        Se = l.stateNode,
                        yt = !1;
                        break e;
                    case 3:
                        Se = l.stateNode.containerInfo,
                        yt = !0;
                        break e;
                    case 4:
                        Se = l.stateNode.containerInfo,
                        yt = !0;
                        break e
                    }
                    l = l.return
                }
                if (Se === null)
                    throw Error(A(160));
                nm(i, s, o),
                Se = null,
                yt = !1;
                var a = o.alternate;
                a !== null && (a.return = null),
                o.return = null
            } catch (u) {
                fe(o, t, u)
            }
        }
    if (t.subtreeFlags & 12854)
        for (t = t.child; t !== null; )
            rm(t, e),
            t = t.sibling
}
function rm(e, t) {
    var n = e.alternate
      , r = e.flags;
    switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
        if (ft(t, e),
        Pt(e),
        r & 4) {
            try {
                Bo(3, e, e.return),
                tl(3, e)
            } catch (y) {
                fe(e, e.return, y)
            }
            try {
                Bo(5, e, e.return)
            } catch (y) {
                fe(e, e.return, y)
            }
        }
        break;
    case 1:
        ft(t, e),
        Pt(e),
        r & 512 && n !== null && Mr(n, n.return);
        break;
    case 5:
        if (ft(t, e),
        Pt(e),
        r & 512 && n !== null && Mr(n, n.return),
        e.flags & 32) {
            var o = e.stateNode;
            try {
                Qo(o, "")
            } catch (y) {
                fe(e, e.return, y)
            }
        }
        if (r & 4 && (o = e.stateNode,
        o != null)) {
            var i = e.memoizedProps
              , s = n !== null ? n.memoizedProps : i
              , l = e.type
              , a = e.updateQueue;
            if (e.updateQueue = null,
            a !== null)
                try {
                    l === "input" && i.type === "radio" && i.name != null && kp(o, i),
                    Ea(l, s);
                    var u = Ea(l, i);
                    for (s = 0; s < a.length; s += 2) {
                        var c = a[s]
                          , f = a[s + 1];
                        c === "style" ? jp(o, f) : c === "dangerouslySetInnerHTML" ? Np(o, f) : c === "children" ? Qo(o, f) : Ou(o, c, f, u)
                    }
                    switch (l) {
                    case "input":
                        va(o, i);
                        break;
                    case "textarea":
                        Tp(o, i);
                        break;
                    case "select":
                        var h = o._wrapperState.wasMultiple;
                        o._wrapperState.wasMultiple = !!i.multiple;
                        var d = i.value;
                        d != null ? Dr(o, !!i.multiple, d, !1) : h !== !!i.multiple && (i.defaultValue != null ? Dr(o, !!i.multiple, i.defaultValue, !0) : Dr(o, !!i.multiple, i.multiple ? [] : "", !1))
                    }
                    o[ti] = i
                } catch (y) {
                    fe(e, e.return, y)
                }
        }
        break;
    case 6:
        if (ft(t, e),
        Pt(e),
        r & 4) {
            if (e.stateNode === null)
                throw Error(A(162));
            o = e.stateNode,
            i = e.memoizedProps;
            try {
                o.nodeValue = i
            } catch (y) {
                fe(e, e.return, y)
            }
        }
        break;
    case 3:
        if (ft(t, e),
        Pt(e),
        r & 4 && n !== null && n.memoizedState.isDehydrated)
            try {
                qo(t.containerInfo)
            } catch (y) {
                fe(e, e.return, y)
            }
        break;
    case 4:
        ft(t, e),
        Pt(e);
        break;
    case 13:
        ft(t, e),
        Pt(e),
        o = e.child,
        o.flags & 8192 && (i = o.memoizedState !== null,
        o.stateNode.isHidden = i,
        !i || o.alternate !== null && o.alternate.memoizedState !== null || (dc = pe())),
        r & 4 && Yd(e);
        break;
    case 22:
        if (c = n !== null && n.memoizedState !== null,
        e.mode & 1 ? (Re = (u = Re) || c,
        ft(t, e),
        Re = u) : ft(t, e),
        Pt(e),
        r & 8192) {
            if (u = e.memoizedState !== null,
            (e.stateNode.isHidden = u) && !c && e.mode & 1)
                for (D = e,
                c = e.child; c !== null; ) {
                    for (f = D = c; D !== null; ) {
                        switch (h = D,
                        d = h.child,
                        h.tag) {
                        case 0:
                        case 11:
                        case 14:
                        case 15:
                            Bo(4, h, h.return);
                            break;
                        case 1:
                            Mr(h, h.return);
                            var w = h.stateNode;
                            if (typeof w.componentWillUnmount == "function") {
                                r = h,
                                n = h.return;
                                try {
                                    t = r,
                                    w.props = t.memoizedProps,
                                    w.state = t.memoizedState,
                                    w.componentWillUnmount()
                                } catch (y) {
                                    fe(r, n, y)
                                }
                            }
                            break;
                        case 5:
                            Mr(h, h.return);
                            break;
                        case 22:
                            if (h.memoizedState !== null) {
                                qd(f);
                                continue
                            }
                        }
                        d !== null ? (d.return = h,
                        D = d) : qd(f)
                    }
                    c = c.sibling
                }
            e: for (c = null,
            f = e; ; ) {
                if (f.tag === 5) {
                    if (c === null) {
                        c = f;
                        try {
                            o = f.stateNode,
                            u ? (i = o.style,
                            typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (l = f.stateNode,
                            a = f.memoizedProps.style,
                            s = a != null && a.hasOwnProperty("display") ? a.display : null,
                            l.style.display = Rp("display", s))
                        } catch (y) {
                            fe(e, e.return, y)
                        }
                    }
                } else if (f.tag === 6) {
                    if (c === null)
                        try {
                            f.stateNode.nodeValue = u ? "" : f.memoizedProps
                        } catch (y) {
                            fe(e, e.return, y)
                        }
                } else if ((f.tag !== 22 && f.tag !== 23 || f.memoizedState === null || f === e) && f.child !== null) {
                    f.child.return = f,
                    f = f.child;
                    continue
                }
                if (f === e)
                    break e;
                for (; f.sibling === null; ) {
                    if (f.return === null || f.return === e)
                        break e;
                    c === f && (c = null),
                    f = f.return
                }
                c === f && (c = null),
                f.sibling.return = f.return,
                f = f.sibling
            }
        }
        break;
    case 19:
        ft(t, e),
        Pt(e),
        r & 4 && Yd(e);
        break;
    case 21:
        break;
    default:
        ft(t, e),
        Pt(e)
    }
}
function Pt(e) {
    var t = e.flags;
    if (t & 2) {
        try {
            e: {
                for (var n = e.return; n !== null; ) {
                    if (tm(n)) {
                        var r = n;
                        break e
                    }
                    n = n.return
                }
                throw Error(A(160))
            }
            switch (r.tag) {
            case 5:
                var o = r.stateNode;
                r.flags & 32 && (Qo(o, ""),
                r.flags &= -33);
                var i = Kd(e);
                Za(e, i, o);
                break;
            case 3:
            case 4:
                var s = r.stateNode.containerInfo
                  , l = Kd(e);
                Xa(e, l, s);
                break;
            default:
                throw Error(A(161))
            }
        } catch (a) {
            fe(e, e.return, a)
        }
        e.flags &= -3
    }
    t & 4096 && (e.flags &= -4097)
}
function P0(e, t, n) {
    D = e,
    om(e)
}
function om(e, t, n) {
    for (var r = (e.mode & 1) !== 0; D !== null; ) {
        var o = D
          , i = o.child;
        if (o.tag === 22 && r) {
            var s = o.memoizedState !== null || Bi;
            if (!s) {
                var l = o.alternate
                  , a = l !== null && l.memoizedState !== null || Re;
                l = Bi;
                var u = Re;
                if (Bi = s,
                (Re = a) && !u)
                    for (D = o; D !== null; )
                        s = D,
                        a = s.child,
                        s.tag === 22 && s.memoizedState !== null ? Xd(o) : a !== null ? (a.return = s,
                        D = a) : Xd(o);
                for (; i !== null; )
                    D = i,
                    om(i),
                    i = i.sibling;
                D = o,
                Bi = l,
                Re = u
            }
            Gd(e)
        } else
            o.subtreeFlags & 8772 && i !== null ? (i.return = o,
            D = i) : Gd(e)
    }
}
function Gd(e) {
    for (; D !== null; ) {
        var t = D;
        if (t.flags & 8772) {
            var n = t.alternate;
            try {
                if (t.flags & 8772)
                    switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                        Re || tl(5, t);
                        break;
                    case 1:
                        var r = t.stateNode;
                        if (t.flags & 4 && !Re)
                            if (n === null)
                                r.componentDidMount();
                            else {
                                var o = t.elementType === t.type ? n.memoizedProps : ht(t.type, n.memoizedProps);
                                r.componentDidUpdate(o, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate)
                            }
                        var i = t.updateQueue;
                        i !== null && _d(t, i, r);
                        break;
                    case 3:
                        var s = t.updateQueue;
                        if (s !== null) {
                            if (n = null,
                            t.child !== null)
                                switch (t.child.tag) {
                                case 5:
                                    n = t.child.stateNode;
                                    break;
                                case 1:
                                    n = t.child.stateNode
                                }
                            _d(t, s, n)
                        }
                        break;
                    case 5:
                        var l = t.stateNode;
                        if (n === null && t.flags & 4) {
                            n = l;
                            var a = t.memoizedProps;
                            switch (t.type) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                                a.autoFocus && n.focus();
                                break;
                            case "img":
                                a.src && (n.src = a.src)
                            }
                        }
                        break;
                    case 6:
                        break;
                    case 4:
                        break;
                    case 12:
                        break;
                    case 13:
                        if (t.memoizedState === null) {
                            var u = t.alternate;
                            if (u !== null) {
                                var c = u.memoizedState;
                                if (c !== null) {
                                    var f = c.dehydrated;
                                    f !== null && qo(f)
                                }
                            }
                        }
                        break;
                    case 19:
                    case 17:
                    case 21:
                    case 22:
                    case 23:
                    case 25:
                        break;
                    default:
                        throw Error(A(163))
                    }
                Re || t.flags & 512 && qa(t)
            } catch (h) {
                fe(t, t.return, h)
            }
        }
        if (t === e) {
            D = null;
            break
        }
        if (n = t.sibling,
        n !== null) {
            n.return = t.return,
            D = n;
            break
        }
        D = t.return
    }
}
function qd(e) {
    for (; D !== null; ) {
        var t = D;
        if (t === e) {
            D = null;
            break
        }
        var n = t.sibling;
        if (n !== null) {
            n.return = t.return,
            D = n;
            break
        }
        D = t.return
    }
}
function Xd(e) {
    for (; D !== null; ) {
        var t = D;
        try {
            switch (t.tag) {
            case 0:
            case 11:
            case 15:
                var n = t.return;
                try {
                    tl(4, t)
                } catch (a) {
                    fe(t, n, a)
                }
                break;
            case 1:
                var r = t.stateNode;
                if (typeof r.componentDidMount == "function") {
                    var o = t.return;
                    try {
                        r.componentDidMount()
                    } catch (a) {
                        fe(t, o, a)
                    }
                }
                var i = t.return;
                try {
                    qa(t)
                } catch (a) {
                    fe(t, i, a)
                }
                break;
            case 5:
                var s = t.return;
                try {
                    qa(t)
                } catch (a) {
                    fe(t, s, a)
                }
            }
        } catch (a) {
            fe(t, t.return, a)
        }
        if (t === e) {
            D = null;
            break
        }
        var l = t.sibling;
        if (l !== null) {
            l.return = t.return,
            D = l;
            break
        }
        D = t.return
    }
}
var N0 = Math.ceil
  , _s = nn.ReactCurrentDispatcher
  , uc = nn.ReactCurrentOwner
  , st = nn.ReactCurrentBatchConfig
  , X = 0
  , we = null
  , me = null
  , Ee = 0
  , Qe = 0
  , Lr = Un(0)
  , ye = 0
  , li = null
  , dr = 0
  , nl = 0
  , cc = 0
  , Uo = null
  , $e = null
  , dc = 0
  , lo = 1 / 0
  , Vt = null
  , Ms = !1
  , Ja = null
  , On = null
  , Ui = !1
  , kn = null
  , Ls = 0
  , Ho = 0
  , eu = null
  , is = -1
  , ss = 0;
function Le() {
    return X & 6 ? pe() : is !== -1 ? is : is = pe()
}
function _n(e) {
    return e.mode & 1 ? X & 2 && Ee !== 0 ? Ee & -Ee : d0.transition !== null ? (ss === 0 && (ss = Up()),
    ss) : (e = ee,
    e !== 0 || (e = window.event,
    e = e === void 0 ? 16 : Gp(e.type)),
    e) : 1
}
function Et(e, t, n, r) {
    if (50 < Ho)
        throw Ho = 0,
        eu = null,
        Error(A(185));
    gi(e, n, r),
    (!(X & 2) || e !== we) && (e === we && (!(X & 2) && (nl |= n),
    ye === 4 && yn(e, Ee)),
    Ve(e, r),
    n === 1 && X === 0 && !(t.mode & 1) && (lo = pe() + 500,
    Zs && Hn()))
}
function Ve(e, t) {
    var n = e.callbackNode;
    dy(e, t);
    var r = ys(e, e === we ? Ee : 0);
    if (r === 0)
        n !== null && sd(n),
        e.callbackNode = null,
        e.callbackPriority = 0;
    else if (t = r & -r,
    e.callbackPriority !== t) {
        if (n != null && sd(n),
        t === 1)
            e.tag === 0 ? c0(Zd.bind(null, e)) : hh(Zd.bind(null, e)),
            s0(function() {
                !(X & 6) && Hn()
            }),
            n = null;
        else {
            switch (Hp(r)) {
            case 1:
                n = Iu;
                break;
            case 4:
                n = $p;
                break;
            case 16:
                n = vs;
                break;
            case 536870912:
                n = Bp;
                break;
            default:
                n = vs
            }
            n = fm(n, im.bind(null, e))
        }
        e.callbackPriority = t,
        e.callbackNode = n
    }
}
function im(e, t) {
    if (is = -1,
    ss = 0,
    X & 6)
        throw Error(A(327));
    var n = e.callbackNode;
    if (Br() && e.callbackNode !== n)
        return null;
    var r = ys(e, e === we ? Ee : 0);
    if (r === 0)
        return null;
    if (r & 30 || r & e.expiredLanes || t)
        t = Ds(e, r);
    else {
        t = r;
        var o = X;
        X |= 2;
        var i = lm();
        (we !== e || Ee !== t) && (Vt = null,
        lo = pe() + 500,
        sr(e, t));
        do
            try {
                A0();
                break
            } catch (l) {
                sm(e, l)
            }
        while (!0);
        qu(),
        _s.current = i,
        X = o,
        me !== null ? t = 0 : (we = null,
        Ee = 0,
        t = ye)
    }
    if (t !== 0) {
        if (t === 2 && (o = Pa(e),
        o !== 0 && (r = o,
        t = tu(e, o))),
        t === 1)
            throw n = li,
            sr(e, 0),
            yn(e, r),
            Ve(e, pe()),
            n;
        if (t === 6)
            yn(e, r);
        else {
            if (o = e.current.alternate,
            !(r & 30) && !R0(o) && (t = Ds(e, r),
            t === 2 && (i = Pa(e),
            i !== 0 && (r = i,
            t = tu(e, i))),
            t === 1))
                throw n = li,
                sr(e, 0),
                yn(e, r),
                Ve(e, pe()),
                n;
            switch (e.finishedWork = o,
            e.finishedLanes = r,
            t) {
            case 0:
            case 1:
                throw Error(A(345));
            case 2:
                Gn(e, $e, Vt);
                break;
            case 3:
                if (yn(e, r),
                (r & 130023424) === r && (t = dc + 500 - pe(),
                10 < t)) {
                    if (ys(e, 0) !== 0)
                        break;
                    if (o = e.suspendedLanes,
                    (o & r) !== r) {
                        Le(),
                        e.pingedLanes |= e.suspendedLanes & o;
                        break
                    }
                    e.timeoutHandle = La(Gn.bind(null, e, $e, Vt), t);
                    break
                }
                Gn(e, $e, Vt);
                break;
            case 4:
                if (yn(e, r),
                (r & 4194240) === r)
                    break;
                for (t = e.eventTimes,
                o = -1; 0 < r; ) {
                    var s = 31 - St(r);
                    i = 1 << s,
                    s = t[s],
                    s > o && (o = s),
                    r &= ~i
                }
                if (r = o,
                r = pe() - r,
                r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * N0(r / 1960)) - r,
                10 < r) {
                    e.timeoutHandle = La(Gn.bind(null, e, $e, Vt), r);
                    break
                }
                Gn(e, $e, Vt);
                break;
            case 5:
                Gn(e, $e, Vt);
                break;
            default:
                throw Error(A(329))
            }
        }
    }
    return Ve(e, pe()),
    e.callbackNode === n ? im.bind(null, e) : null
}
function tu(e, t) {
    var n = Uo;
    return e.current.memoizedState.isDehydrated && (sr(e, t).flags |= 256),
    e = Ds(e, t),
    e !== 2 && (t = $e,
    $e = n,
    t !== null && nu(t)),
    e
}
function nu(e) {
    $e === null ? $e = e : $e.push.apply($e, e)
}
function R0(e) {
    for (var t = e; ; ) {
        if (t.flags & 16384) {
            var n = t.updateQueue;
            if (n !== null && (n = n.stores,
            n !== null))
                for (var r = 0; r < n.length; r++) {
                    var o = n[r]
                      , i = o.getSnapshot;
                    o = o.value;
                    try {
                        if (!Ct(i(), o))
                            return !1
                    } catch {
                        return !1
                    }
                }
        }
        if (n = t.child,
        t.subtreeFlags & 16384 && n !== null)
            n.return = t,
            t = n;
        else {
            if (t === e)
                break;
            for (; t.sibling === null; ) {
                if (t.return === null || t.return === e)
                    return !0;
                t = t.return
            }
            t.sibling.return = t.return,
            t = t.sibling
        }
    }
    return !0
}
function yn(e, t) {
    for (t &= ~cc,
    t &= ~nl,
    e.suspendedLanes |= t,
    e.pingedLanes &= ~t,
    e = e.expirationTimes; 0 < t; ) {
        var n = 31 - St(t)
          , r = 1 << n;
        e[n] = -1,
        t &= ~r
    }
}
function Zd(e) {
    if (X & 6)
        throw Error(A(327));
    Br();
    var t = ys(e, 0);
    if (!(t & 1))
        return Ve(e, pe()),
        null;
    var n = Ds(e, t);
    if (e.tag !== 0 && n === 2) {
        var r = Pa(e);
        r !== 0 && (t = r,
        n = tu(e, r))
    }
    if (n === 1)
        throw n = li,
        sr(e, 0),
        yn(e, t),
        Ve(e, pe()),
        n;
    if (n === 6)
        throw Error(A(345));
    return e.finishedWork = e.current.alternate,
    e.finishedLanes = t,
    Gn(e, $e, Vt),
    Ve(e, pe()),
    null
}
function fc(e, t) {
    var n = X;
    X |= 1;
    try {
        return e(t)
    } finally {
        X = n,
        X === 0 && (lo = pe() + 500,
        Zs && Hn())
    }
}
function fr(e) {
    kn !== null && kn.tag === 0 && !(X & 6) && Br();
    var t = X;
    X |= 1;
    var n = st.transition
      , r = ee;
    try {
        if (st.transition = null,
        ee = 1,
        e)
            return e()
    } finally {
        ee = r,
        st.transition = n,
        X = t,
        !(X & 6) && Hn()
    }
}
function pc() {
    Qe = Lr.current,
    ie(Lr)
}
function sr(e, t) {
    e.finishedWork = null,
    e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1,
    i0(n)),
    me !== null)
        for (n = me.return; n !== null; ) {
            var r = n;
            switch (Ku(r),
            r.tag) {
            case 1:
                r = r.type.childContextTypes,
                r != null && Cs();
                break;
            case 3:
                io(),
                ie(Ue),
                ie(je),
                nc();
                break;
            case 5:
                tc(r);
                break;
            case 4:
                io();
                break;
            case 13:
                ie(ae);
                break;
            case 19:
                ie(ae);
                break;
            case 10:
                Xu(r.type._context);
                break;
            case 22:
            case 23:
                pc()
            }
            n = n.return
        }
    if (we = e,
    me = e = Mn(e.current, null),
    Ee = Qe = t,
    ye = 0,
    li = null,
    cc = nl = dr = 0,
    $e = Uo = null,
    Xn !== null) {
        for (t = 0; t < Xn.length; t++)
            if (n = Xn[t],
            r = n.interleaved,
            r !== null) {
                n.interleaved = null;
                var o = r.next
                  , i = n.pending;
                if (i !== null) {
                    var s = i.next;
                    i.next = o,
                    r.next = s
                }
                n.pending = r
            }
        Xn = null
    }
    return e
}
function sm(e, t) {
    do {
        var n = me;
        try {
            if (qu(),
            ns.current = Os,
            As) {
                for (var r = ue.memoizedState; r !== null; ) {
                    var o = r.queue;
                    o !== null && (o.pending = null),
                    r = r.next
                }
                As = !1
            }
            if (cr = 0,
            xe = ge = ue = null,
            $o = !1,
            oi = 0,
            uc.current = null,
            n === null || n.return === null) {
                ye = 1,
                li = t,
                me = null;
                break
            }
            e: {
                var i = e
                  , s = n.return
                  , l = n
                  , a = t;
                if (t = Ee,
                l.flags |= 32768,
                a !== null && typeof a == "object" && typeof a.then == "function") {
                    var u = a
                      , c = l
                      , f = c.tag;
                    if (!(c.mode & 1) && (f === 0 || f === 11 || f === 15)) {
                        var h = c.alternate;
                        h ? (c.updateQueue = h.updateQueue,
                        c.memoizedState = h.memoizedState,
                        c.lanes = h.lanes) : (c.updateQueue = null,
                        c.memoizedState = null)
                    }
                    var d = zd(s);
                    if (d !== null) {
                        d.flags &= -257,
                        $d(d, s, l, i, t),
                        d.mode & 1 && Fd(i, u, t),
                        t = d,
                        a = u;
                        var w = t.updateQueue;
                        if (w === null) {
                            var y = new Set;
                            y.add(a),
                            t.updateQueue = y
                        } else
                            w.add(a);
                        break e
                    } else {
                        if (!(t & 1)) {
                            Fd(i, u, t),
                            hc();
                            break e
                        }
                        a = Error(A(426))
                    }
                } else if (le && l.mode & 1) {
                    var x = zd(s);
                    if (x !== null) {
                        !(x.flags & 65536) && (x.flags |= 256),
                        $d(x, s, l, i, t),
                        Yu(so(a, l));
                        break e
                    }
                }
                i = a = so(a, l),
                ye !== 4 && (ye = 2),
                Uo === null ? Uo = [i] : Uo.push(i),
                i = s;
                do {
                    switch (i.tag) {
                    case 3:
                        i.flags |= 65536,
                        t &= -t,
                        i.lanes |= t;
                        var g = Hh(i, a, t);
                        Od(i, g);
                        break e;
                    case 1:
                        l = a;
                        var p = i.type
                          , v = i.stateNode;
                        if (!(i.flags & 128) && (typeof p.getDerivedStateFromError == "function" || v !== null && typeof v.componentDidCatch == "function" && (On === null || !On.has(v)))) {
                            i.flags |= 65536,
                            t &= -t,
                            i.lanes |= t;
                            var E = Vh(i, l, t);
                            Od(i, E);
                            break e
                        }
                    }
                    i = i.return
                } while (i !== null)
            }
            um(n)
        } catch (C) {
            t = C,
            me === n && n !== null && (me = n = n.return);
            continue
        }
        break
    } while (!0)
}
function lm() {
    var e = _s.current;
    return _s.current = Os,
    e === null ? Os : e
}
function hc() {
    (ye === 0 || ye === 3 || ye === 2) && (ye = 4),
    we === null || !(dr & 268435455) && !(nl & 268435455) || yn(we, Ee)
}
function Ds(e, t) {
    var n = X;
    X |= 2;
    var r = lm();
    (we !== e || Ee !== t) && (Vt = null,
    sr(e, t));
    do
        try {
            j0();
            break
        } catch (o) {
            sm(e, o)
        }
    while (!0);
    if (qu(),
    X = n,
    _s.current = r,
    me !== null)
        throw Error(A(261));
    return we = null,
    Ee = 0,
    ye
}
function j0() {
    for (; me !== null; )
        am(me)
}
function A0() {
    for (; me !== null && !ny(); )
        am(me)
}
function am(e) {
    var t = dm(e.alternate, e, Qe);
    e.memoizedProps = e.pendingProps,
    t === null ? um(e) : me = t,
    uc.current = null
}
function um(e) {
    var t = e;
    do {
        var n = t.alternate;
        if (e = t.return,
        t.flags & 32768) {
            if (n = b0(n, t),
            n !== null) {
                n.flags &= 32767,
                me = n;
                return
            }
            if (e !== null)
                e.flags |= 32768,
                e.subtreeFlags = 0,
                e.deletions = null;
            else {
                ye = 6,
                me = null;
                return
            }
        } else if (n = C0(n, t, Qe),
        n !== null) {
            me = n;
            return
        }
        if (t = t.sibling,
        t !== null) {
            me = t;
            return
        }
        me = t = e
    } while (t !== null);
    ye === 0 && (ye = 5)
}
function Gn(e, t, n) {
    var r = ee
      , o = st.transition;
    try {
        st.transition = null,
        ee = 1,
        O0(e, t, n, r)
    } finally {
        st.transition = o,
        ee = r
    }
    return null
}
function O0(e, t, n, r) {
    do
        Br();
    while (kn !== null);
    if (X & 6)
        throw Error(A(327));
    n = e.finishedWork;
    var o = e.finishedLanes;
    if (n === null)
        return null;
    if (e.finishedWork = null,
    e.finishedLanes = 0,
    n === e.current)
        throw Error(A(177));
    e.callbackNode = null,
    e.callbackPriority = 0;
    var i = n.lanes | n.childLanes;
    if (fy(e, i),
    e === we && (me = we = null,
    Ee = 0),
    !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Ui || (Ui = !0,
    fm(vs, function() {
        return Br(),
        null
    })),
    i = (n.flags & 15990) !== 0,
    n.subtreeFlags & 15990 || i) {
        i = st.transition,
        st.transition = null;
        var s = ee;
        ee = 1;
        var l = X;
        X |= 4,
        uc.current = null,
        T0(e, n),
        rm(n, e),
        Zy(_a),
        xs = !!Oa,
        _a = Oa = null,
        e.current = n,
        P0(n),
        ry(),
        X = l,
        ee = s,
        st.transition = i
    } else
        e.current = n;
    if (Ui && (Ui = !1,
    kn = e,
    Ls = o),
    i = e.pendingLanes,
    i === 0 && (On = null),
    sy(n.stateNode),
    Ve(e, pe()),
    t !== null)
        for (r = e.onRecoverableError,
        n = 0; n < t.length; n++)
            o = t[n],
            r(o.value, {
                componentStack: o.stack,
                digest: o.digest
            });
    if (Ms)
        throw Ms = !1,
        e = Ja,
        Ja = null,
        e;
    return Ls & 1 && e.tag !== 0 && Br(),
    i = e.pendingLanes,
    i & 1 ? e === eu ? Ho++ : (Ho = 0,
    eu = e) : Ho = 0,
    Hn(),
    null
}
function Br() {
    if (kn !== null) {
        var e = Hp(Ls)
          , t = st.transition
          , n = ee;
        try {
            if (st.transition = null,
            ee = 16 > e ? 16 : e,
            kn === null)
                var r = !1;
            else {
                if (e = kn,
                kn = null,
                Ls = 0,
                X & 6)
                    throw Error(A(331));
                var o = X;
                for (X |= 4,
                D = e.current; D !== null; ) {
                    var i = D
                      , s = i.child;
                    if (D.flags & 16) {
                        var l = i.deletions;
                        if (l !== null) {
                            for (var a = 0; a < l.length; a++) {
                                var u = l[a];
                                for (D = u; D !== null; ) {
                                    var c = D;
                                    switch (c.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        Bo(8, c, i)
                                    }
                                    var f = c.child;
                                    if (f !== null)
                                        f.return = c,
                                        D = f;
                                    else
                                        for (; D !== null; ) {
                                            c = D;
                                            var h = c.sibling
                                              , d = c.return;
                                            if (em(c),
                                            c === u) {
                                                D = null;
                                                break
                                            }
                                            if (h !== null) {
                                                h.return = d,
                                                D = h;
                                                break
                                            }
                                            D = d
                                        }
                                }
                            }
                            var w = i.alternate;
                            if (w !== null) {
                                var y = w.child;
                                if (y !== null) {
                                    w.child = null;
                                    do {
                                        var x = y.sibling;
                                        y.sibling = null,
                                        y = x
                                    } while (y !== null)
                                }
                            }
                            D = i
                        }
                    }
                    if (i.subtreeFlags & 2064 && s !== null)
                        s.return = i,
                        D = s;
                    else
                        e: for (; D !== null; ) {
                            if (i = D,
                            i.flags & 2048)
                                switch (i.tag) {
                                case 0:
                                case 11:
                                case 15:
                                    Bo(9, i, i.return)
                                }
                            var g = i.sibling;
                            if (g !== null) {
                                g.return = i.return,
                                D = g;
                                break e
                            }
                            D = i.return
                        }
                }
                var p = e.current;
                for (D = p; D !== null; ) {
                    s = D;
                    var v = s.child;
                    if (s.subtreeFlags & 2064 && v !== null)
                        v.return = s,
                        D = v;
                    else
                        e: for (s = p; D !== null; ) {
                            if (l = D,
                            l.flags & 2048)
                                try {
                                    switch (l.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        tl(9, l)
                                    }
                                } catch (C) {
                                    fe(l, l.return, C)
                                }
                            if (l === s) {
                                D = null;
                                break e
                            }
                            var E = l.sibling;
                            if (E !== null) {
                                E.return = l.return,
                                D = E;
                                break e
                            }
                            D = l.return
                        }
                }
                if (X = o,
                Hn(),
                Mt && typeof Mt.onPostCommitFiberRoot == "function")
                    try {
                        Mt.onPostCommitFiberRoot(Ks, e)
                    } catch {}
                r = !0
            }
            return r
        } finally {
            ee = n,
            st.transition = t
        }
    }
    return !1
}
function Jd(e, t, n) {
    t = so(n, t),
    t = Hh(e, t, 1),
    e = An(e, t, 1),
    t = Le(),
    e !== null && (gi(e, 1, t),
    Ve(e, t))
}
function fe(e, t, n) {
    if (e.tag === 3)
        Jd(e, e, n);
    else
        for (; t !== null; ) {
            if (t.tag === 3) {
                Jd(t, e, n);
                break
            } else if (t.tag === 1) {
                var r = t.stateNode;
                if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (On === null || !On.has(r))) {
                    e = so(n, e),
                    e = Vh(t, e, 1),
                    t = An(t, e, 1),
                    e = Le(),
                    t !== null && (gi(t, 1, e),
                    Ve(t, e));
                    break
                }
            }
            t = t.return
        }
}
function _0(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t),
    t = Le(),
    e.pingedLanes |= e.suspendedLanes & n,
    we === e && (Ee & n) === n && (ye === 4 || ye === 3 && (Ee & 130023424) === Ee && 500 > pe() - dc ? sr(e, 0) : cc |= n),
    Ve(e, t)
}
function cm(e, t) {
    t === 0 && (e.mode & 1 ? (t = Oi,
    Oi <<= 1,
    !(Oi & 130023424) && (Oi = 4194304)) : t = 1);
    var n = Le();
    e = Zt(e, t),
    e !== null && (gi(e, t, n),
    Ve(e, n))
}
function M0(e) {
    var t = e.memoizedState
      , n = 0;
    t !== null && (n = t.retryLane),
    cm(e, n)
}
function L0(e, t) {
    var n = 0;
    switch (e.tag) {
    case 13:
        var r = e.stateNode
          , o = e.memoizedState;
        o !== null && (n = o.retryLane);
        break;
    case 19:
        r = e.stateNode;
        break;
    default:
        throw Error(A(314))
    }
    r !== null && r.delete(t),
    cm(e, n)
}
var dm;
dm = function(e, t, n) {
    if (e !== null)
        if (e.memoizedProps !== t.pendingProps || Ue.current)
            Be = !0;
        else {
            if (!(e.lanes & n) && !(t.flags & 128))
                return Be = !1,
                E0(e, t, n);
            Be = !!(e.flags & 131072)
        }
    else
        Be = !1,
        le && t.flags & 1048576 && mh(t, Ts, t.index);
    switch (t.lanes = 0,
    t.tag) {
    case 2:
        var r = t.type;
        os(e, t),
        e = t.pendingProps;
        var o = no(t, je.current);
        $r(t, n),
        o = oc(null, t, r, e, o, n);
        var i = ic();
        return t.flags |= 1,
        typeof o == "object" && o !== null && typeof o.render == "function" && o.$$typeof === void 0 ? (t.tag = 1,
        t.memoizedState = null,
        t.updateQueue = null,
        He(r) ? (i = !0,
        bs(t)) : i = !1,
        t.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null,
        Ju(t),
        o.updater = el,
        t.stateNode = o,
        o._reactInternals = t,
        Ua(t, r, e, n),
        t = Wa(null, t, r, !0, i, n)) : (t.tag = 0,
        le && i && Qu(t),
        _e(null, t, o, n),
        t = t.child),
        t;
    case 16:
        r = t.elementType;
        e: {
            switch (os(e, t),
            e = t.pendingProps,
            o = r._init,
            r = o(r._payload),
            t.type = r,
            o = t.tag = I0(r),
            e = ht(r, e),
            o) {
            case 0:
                t = Va(null, t, r, e, n);
                break e;
            case 1:
                t = Hd(null, t, r, e, n);
                break e;
            case 11:
                t = Bd(null, t, r, e, n);
                break e;
            case 14:
                t = Ud(null, t, r, ht(r.type, e), n);
                break e
            }
            throw Error(A(306, r, ""))
        }
        return t;
    case 0:
        return r = t.type,
        o = t.pendingProps,
        o = t.elementType === r ? o : ht(r, o),
        Va(e, t, r, o, n);
    case 1:
        return r = t.type,
        o = t.pendingProps,
        o = t.elementType === r ? o : ht(r, o),
        Hd(e, t, r, o, n);
    case 3:
        e: {
            if (Yh(t),
            e === null)
                throw Error(A(387));
            r = t.pendingProps,
            i = t.memoizedState,
            o = i.element,
            Sh(e, t),
            Rs(t, r, null, n);
            var s = t.memoizedState;
            if (r = s.element,
            i.isDehydrated)
                if (i = {
                    element: r,
                    isDehydrated: !1,
                    cache: s.cache,
                    pendingSuspenseBoundaries: s.pendingSuspenseBoundaries,
                    transitions: s.transitions
                },
                t.updateQueue.baseState = i,
                t.memoizedState = i,
                t.flags & 256) {
                    o = so(Error(A(423)), t),
                    t = Vd(e, t, r, n, o);
                    break e
                } else if (r !== o) {
                    o = so(Error(A(424)), t),
                    t = Vd(e, t, r, n, o);
                    break e
                } else
                    for (Ye = jn(t.stateNode.containerInfo.firstChild),
                    Ge = t,
                    le = !0,
                    xt = null,
                    n = xh(t, null, r, n),
                    t.child = n; n; )
                        n.flags = n.flags & -3 | 4096,
                        n = n.sibling;
            else {
                if (ro(),
                r === o) {
                    t = Jt(e, t, n);
                    break e
                }
                _e(e, t, r, n)
            }
            t = t.child
        }
        return t;
    case 5:
        return Eh(t),
        e === null && za(t),
        r = t.type,
        o = t.pendingProps,
        i = e !== null ? e.memoizedProps : null,
        s = o.children,
        Ma(r, o) ? s = null : i !== null && Ma(r, i) && (t.flags |= 32),
        Kh(e, t),
        _e(e, t, s, n),
        t.child;
    case 6:
        return e === null && za(t),
        null;
    case 13:
        return Gh(e, t, n);
    case 4:
        return ec(t, t.stateNode.containerInfo),
        r = t.pendingProps,
        e === null ? t.child = oo(t, null, r, n) : _e(e, t, r, n),
        t.child;
    case 11:
        return r = t.type,
        o = t.pendingProps,
        o = t.elementType === r ? o : ht(r, o),
        Bd(e, t, r, o, n);
    case 7:
        return _e(e, t, t.pendingProps, n),
        t.child;
    case 8:
        return _e(e, t, t.pendingProps.children, n),
        t.child;
    case 12:
        return _e(e, t, t.pendingProps.children, n),
        t.child;
    case 10:
        e: {
            if (r = t.type._context,
            o = t.pendingProps,
            i = t.memoizedProps,
            s = o.value,
            ne(Ps, r._currentValue),
            r._currentValue = s,
            i !== null)
                if (Ct(i.value, s)) {
                    if (i.children === o.children && !Ue.current) {
                        t = Jt(e, t, n);
                        break e
                    }
                } else
                    for (i = t.child,
                    i !== null && (i.return = t); i !== null; ) {
                        var l = i.dependencies;
                        if (l !== null) {
                            s = i.child;
                            for (var a = l.firstContext; a !== null; ) {
                                if (a.context === r) {
                                    if (i.tag === 1) {
                                        a = Gt(-1, n & -n),
                                        a.tag = 2;
                                        var u = i.updateQueue;
                                        if (u !== null) {
                                            u = u.shared;
                                            var c = u.pending;
                                            c === null ? a.next = a : (a.next = c.next,
                                            c.next = a),
                                            u.pending = a
                                        }
                                    }
                                    i.lanes |= n,
                                    a = i.alternate,
                                    a !== null && (a.lanes |= n),
                                    $a(i.return, n, t),
                                    l.lanes |= n;
                                    break
                                }
                                a = a.next
                            }
                        } else if (i.tag === 10)
                            s = i.type === t.type ? null : i.child;
                        else if (i.tag === 18) {
                            if (s = i.return,
                            s === null)
                                throw Error(A(341));
                            s.lanes |= n,
                            l = s.alternate,
                            l !== null && (l.lanes |= n),
                            $a(s, n, t),
                            s = i.sibling
                        } else
                            s = i.child;
                        if (s !== null)
                            s.return = i;
                        else
                            for (s = i; s !== null; ) {
                                if (s === t) {
                                    s = null;
                                    break
                                }
                                if (i = s.sibling,
                                i !== null) {
                                    i.return = s.return,
                                    s = i;
                                    break
                                }
                                s = s.return
                            }
                        i = s
                    }
            _e(e, t, o.children, n),
            t = t.child
        }
        return t;
    case 9:
        return o = t.type,
        r = t.pendingProps.children,
        $r(t, n),
        o = lt(o),
        r = r(o),
        t.flags |= 1,
        _e(e, t, r, n),
        t.child;
    case 14:
        return r = t.type,
        o = ht(r, t.pendingProps),
        o = ht(r.type, o),
        Ud(e, t, r, o, n);
    case 15:
        return Wh(e, t, t.type, t.pendingProps, n);
    case 17:
        return r = t.type,
        o = t.pendingProps,
        o = t.elementType === r ? o : ht(r, o),
        os(e, t),
        t.tag = 1,
        He(r) ? (e = !0,
        bs(t)) : e = !1,
        $r(t, n),
        Uh(t, r, o),
        Ua(t, r, o, n),
        Wa(null, t, r, !0, e, n);
    case 19:
        return qh(e, t, n);
    case 22:
        return Qh(e, t, n)
    }
    throw Error(A(156, t.tag))
}
;
function fm(e, t) {
    return zp(e, t)
}
function D0(e, t, n, r) {
    this.tag = e,
    this.key = n,
    this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
    this.index = 0,
    this.ref = null,
    this.pendingProps = t,
    this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
    this.mode = r,
    this.subtreeFlags = this.flags = 0,
    this.deletions = null,
    this.childLanes = this.lanes = 0,
    this.alternate = null
}
function it(e, t, n, r) {
    return new D0(e,t,n,r)
}
function mc(e) {
    return e = e.prototype,
    !(!e || !e.isReactComponent)
}
function I0(e) {
    if (typeof e == "function")
        return mc(e) ? 1 : 0;
    if (e != null) {
        if (e = e.$$typeof,
        e === Mu)
            return 11;
        if (e === Lu)
            return 14
    }
    return 2
}
function Mn(e, t) {
    var n = e.alternate;
    return n === null ? (n = it(e.tag, t, e.key, e.mode),
    n.elementType = e.elementType,
    n.type = e.type,
    n.stateNode = e.stateNode,
    n.alternate = e,
    e.alternate = n) : (n.pendingProps = t,
    n.type = e.type,
    n.flags = 0,
    n.subtreeFlags = 0,
    n.deletions = null),
    n.flags = e.flags & 14680064,
    n.childLanes = e.childLanes,
    n.lanes = e.lanes,
    n.child = e.child,
    n.memoizedProps = e.memoizedProps,
    n.memoizedState = e.memoizedState,
    n.updateQueue = e.updateQueue,
    t = e.dependencies,
    n.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext
    },
    n.sibling = e.sibling,
    n.index = e.index,
    n.ref = e.ref,
    n
}
function ls(e, t, n, r, o, i) {
    var s = 2;
    if (r = e,
    typeof e == "function")
        mc(e) && (s = 1);
    else if (typeof e == "string")
        s = 5;
    else
        e: switch (e) {
        case kr:
            return lr(n.children, o, i, t);
        case _u:
            s = 8,
            o |= 8;
            break;
        case fa:
            return e = it(12, n, t, o | 2),
            e.elementType = fa,
            e.lanes = i,
            e;
        case pa:
            return e = it(13, n, t, o),
            e.elementType = pa,
            e.lanes = i,
            e;
        case ha:
            return e = it(19, n, t, o),
            e.elementType = ha,
            e.lanes = i,
            e;
        case Ep:
            return rl(n, o, i, t);
        default:
            if (typeof e == "object" && e !== null)
                switch (e.$$typeof) {
                case wp:
                    s = 10;
                    break e;
                case Sp:
                    s = 9;
                    break e;
                case Mu:
                    s = 11;
                    break e;
                case Lu:
                    s = 14;
                    break e;
                case mn:
                    s = 16,
                    r = null;
                    break e
                }
            throw Error(A(130, e == null ? e : typeof e, ""))
        }
    return t = it(s, n, t, o),
    t.elementType = e,
    t.type = r,
    t.lanes = i,
    t
}
function lr(e, t, n, r) {
    return e = it(7, e, r, t),
    e.lanes = n,
    e
}
function rl(e, t, n, r) {
    return e = it(22, e, r, t),
    e.elementType = Ep,
    e.lanes = n,
    e.stateNode = {
        isHidden: !1
    },
    e
}
function Xl(e, t, n) {
    return e = it(6, e, null, t),
    e.lanes = n,
    e
}
function Zl(e, t, n) {
    return t = it(4, e.children !== null ? e.children : [], e.key, t),
    t.lanes = n,
    t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
    },
    t
}
function F0(e, t, n, r, o) {
    this.tag = t,
    this.containerInfo = e,
    this.finishedWork = this.pingCache = this.current = this.pendingChildren = null,
    this.timeoutHandle = -1,
    this.callbackNode = this.pendingContext = this.context = null,
    this.callbackPriority = 0,
    this.eventTimes = Ol(0),
    this.expirationTimes = Ol(-1),
    this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
    this.entanglements = Ol(0),
    this.identifierPrefix = r,
    this.onRecoverableError = o,
    this.mutableSourceEagerHydrationData = null
}
function gc(e, t, n, r, o, i, s, l, a) {
    return e = new F0(e,t,n,l,a),
    t === 1 ? (t = 1,
    i === !0 && (t |= 8)) : t = 0,
    i = it(3, null, null, t),
    e.current = i,
    i.stateNode = e,
    i.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null
    },
    Ju(i),
    e
}
function z0(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
        $$typeof: br,
        key: r == null ? null : "" + r,
        children: e,
        containerInfo: t,
        implementation: n
    }
}
function pm(e) {
    if (!e)
        return Dn;
    e = e._reactInternals;
    e: {
        if (mr(e) !== e || e.tag !== 1)
            throw Error(A(170));
        var t = e;
        do {
            switch (t.tag) {
            case 3:
                t = t.stateNode.context;
                break e;
            case 1:
                if (He(t.type)) {
                    t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                    break e
                }
            }
            t = t.return
        } while (t !== null);
        throw Error(A(171))
    }
    if (e.tag === 1) {
        var n = e.type;
        if (He(n))
            return ph(e, n, t)
    }
    return t
}
function hm(e, t, n, r, o, i, s, l, a) {
    return e = gc(n, r, !0, e, o, i, s, l, a),
    e.context = pm(null),
    n = e.current,
    r = Le(),
    o = _n(n),
    i = Gt(r, o),
    i.callback = t ?? null,
    An(n, i, o),
    e.current.lanes = o,
    gi(e, o, r),
    Ve(e, r),
    e
}
function ol(e, t, n, r) {
    var o = t.current
      , i = Le()
      , s = _n(o);
    return n = pm(n),
    t.context === null ? t.context = n : t.pendingContext = n,
    t = Gt(i, s),
    t.payload = {
        element: e
    },
    r = r === void 0 ? null : r,
    r !== null && (t.callback = r),
    e = An(o, t, s),
    e !== null && (Et(e, o, s, i),
    ts(e, o, s)),
    s
}
function Is(e) {
    if (e = e.current,
    !e.child)
        return null;
    switch (e.child.tag) {
    case 5:
        return e.child.stateNode;
    default:
        return e.child.stateNode
    }
}
function ef(e, t) {
    if (e = e.memoizedState,
    e !== null && e.dehydrated !== null) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t
    }
}
function vc(e, t) {
    ef(e, t),
    (e = e.alternate) && ef(e, t)
}
function $0() {
    return null
}
var mm = typeof reportError == "function" ? reportError : function(e) {
    console.error(e)
}
;
function yc(e) {
    this._internalRoot = e
}
il.prototype.render = yc.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null)
        throw Error(A(409));
    ol(e, t, null, null)
}
;
il.prototype.unmount = yc.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        fr(function() {
            ol(null, e, null, null)
        }),
        t[Xt] = null
    }
}
;
function il(e) {
    this._internalRoot = e
}
il.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
        var t = Qp();
        e = {
            blockedOn: null,
            target: e,
            priority: t
        };
        for (var n = 0; n < vn.length && t !== 0 && t < vn[n].priority; n++)
            ;
        vn.splice(n, 0, e),
        n === 0 && Yp(e)
    }
}
;
function xc(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
}
function sl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
}
function tf() {}
function B0(e, t, n, r, o) {
    if (o) {
        if (typeof r == "function") {
            var i = r;
            r = function() {
                var u = Is(s);
                i.call(u)
            }
        }
        var s = hm(t, r, e, 0, null, !1, !1, "", tf);
        return e._reactRootContainer = s,
        e[Xt] = s.current,
        Jo(e.nodeType === 8 ? e.parentNode : e),
        fr(),
        s
    }
    for (; o = e.lastChild; )
        e.removeChild(o);
    if (typeof r == "function") {
        var l = r;
        r = function() {
            var u = Is(a);
            l.call(u)
        }
    }
    var a = gc(e, 0, !1, null, null, !1, !1, "", tf);
    return e._reactRootContainer = a,
    e[Xt] = a.current,
    Jo(e.nodeType === 8 ? e.parentNode : e),
    fr(function() {
        ol(t, a, n, r)
    }),
    a
}
function ll(e, t, n, r, o) {
    var i = n._reactRootContainer;
    if (i) {
        var s = i;
        if (typeof o == "function") {
            var l = o;
            o = function() {
                var a = Is(s);
                l.call(a)
            }
        }
        ol(t, s, e, o)
    } else
        s = B0(n, t, e, o, r);
    return Is(s)
}
Vp = function(e) {
    switch (e.tag) {
    case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
            var n = _o(t.pendingLanes);
            n !== 0 && (Fu(t, n | 1),
            Ve(t, pe()),
            !(X & 6) && (lo = pe() + 500,
            Hn()))
        }
        break;
    case 13:
        fr(function() {
            var r = Zt(e, 1);
            if (r !== null) {
                var o = Le();
                Et(r, e, 1, o)
            }
        }),
        vc(e, 1)
    }
}
;
zu = function(e) {
    if (e.tag === 13) {
        var t = Zt(e, 134217728);
        if (t !== null) {
            var n = Le();
            Et(t, e, 134217728, n)
        }
        vc(e, 134217728)
    }
}
;
Wp = function(e) {
    if (e.tag === 13) {
        var t = _n(e)
          , n = Zt(e, t);
        if (n !== null) {
            var r = Le();
            Et(n, e, t, r)
        }
        vc(e, t)
    }
}
;
Qp = function() {
    return ee
}
;
Kp = function(e, t) {
    var n = ee;
    try {
        return ee = e,
        t()
    } finally {
        ee = n
    }
}
;
ba = function(e, t, n) {
    switch (t) {
    case "input":
        if (va(e, n),
        t = n.name,
        n.type === "radio" && t != null) {
            for (n = e; n.parentNode; )
                n = n.parentNode;
            for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'),
            t = 0; t < n.length; t++) {
                var r = n[t];
                if (r !== e && r.form === e.form) {
                    var o = Xs(r);
                    if (!o)
                        throw Error(A(90));
                    bp(r),
                    va(r, o)
                }
            }
        }
        break;
    case "textarea":
        Tp(e, n);
        break;
    case "select":
        t = n.value,
        t != null && Dr(e, !!n.multiple, t, !1)
    }
}
;
_p = fc;
Mp = fr;
var U0 = {
    usingClientEntryPoint: !1,
    Events: [yi, Rr, Xs, Ap, Op, fc]
}
  , To = {
    findFiberByHostInstance: qn,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom"
}
  , H0 = {
    bundleType: To.bundleType,
    version: To.version,
    rendererPackageName: To.rendererPackageName,
    rendererConfig: To.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: nn.ReactCurrentDispatcher,
    findHostInstanceByFiber: function(e) {
        return e = Ip(e),
        e === null ? null : e.stateNode
    },
    findFiberByHostInstance: To.findFiberByHostInstance || $0,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
};
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Hi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Hi.isDisabled && Hi.supportsFiber)
        try {
            Ks = Hi.inject(H0),
            Mt = Hi
        } catch {}
}
Ze.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = U0;
Ze.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!xc(t))
        throw Error(A(200));
    return z0(e, t, null, n)
}
;
Ze.createRoot = function(e, t) {
    if (!xc(e))
        throw Error(A(299));
    var n = !1
      , r = ""
      , o = mm;
    return t != null && (t.unstable_strictMode === !0 && (n = !0),
    t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
    t.onRecoverableError !== void 0 && (o = t.onRecoverableError)),
    t = gc(e, 1, !1, null, null, n, !1, r, o),
    e[Xt] = t.current,
    Jo(e.nodeType === 8 ? e.parentNode : e),
    new yc(t)
}
;
Ze.findDOMNode = function(e) {
    if (e == null)
        return null;
    if (e.nodeType === 1)
        return e;
    var t = e._reactInternals;
    if (t === void 0)
        throw typeof e.render == "function" ? Error(A(188)) : (e = Object.keys(e).join(","),
        Error(A(268, e)));
    return e = Ip(t),
    e = e === null ? null : e.stateNode,
    e
}
;
Ze.flushSync = function(e) {
    return fr(e)
}
;
Ze.hydrate = function(e, t, n) {
    if (!sl(t))
        throw Error(A(200));
    return ll(null, e, t, !0, n)
}
;
Ze.hydrateRoot = function(e, t, n) {
    if (!xc(e))
        throw Error(A(405));
    var r = n != null && n.hydratedSources || null
      , o = !1
      , i = ""
      , s = mm;
    if (n != null && (n.unstable_strictMode === !0 && (o = !0),
    n.identifierPrefix !== void 0 && (i = n.identifierPrefix),
    n.onRecoverableError !== void 0 && (s = n.onRecoverableError)),
    t = hm(t, null, e, 1, n ?? null, o, !1, i, s),
    e[Xt] = t.current,
    Jo(e),
    r)
        for (e = 0; e < r.length; e++)
            n = r[e],
            o = n._getVersion,
            o = o(n._source),
            t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, o] : t.mutableSourceEagerHydrationData.push(n, o);
    return new il(t)
}
;
Ze.render = function(e, t, n) {
    if (!sl(t))
        throw Error(A(200));
    return ll(null, e, t, !1, n)
}
;
Ze.unmountComponentAtNode = function(e) {
    if (!sl(e))
        throw Error(A(40));
    return e._reactRootContainer ? (fr(function() {
        ll(null, null, e, !1, function() {
            e._reactRootContainer = null,
            e[Xt] = null
        })
    }),
    !0) : !1
}
;
Ze.unstable_batchedUpdates = fc;
Ze.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!sl(n))
        throw Error(A(200));
    if (e == null || e._reactInternals === void 0)
        throw Error(A(38));
    return ll(e, t, n, !1, r)
}
;
Ze.version = "18.3.1-next-f1338f8080-20240426";
function gm() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(gm)
        } catch (e) {
            console.error(e)
        }
}
gm(),
gp.exports = Ze;
var wi = gp.exports;
const vm = hi(wi);
var ym, nf = wi;
ym = nf.createRoot,
nf.hydrateRoot;
var al = class {
    constructor() {
        this.listeners = new Set,
        this.subscribe = this.subscribe.bind(this)
    }
    subscribe(e) {
        return this.listeners.add(e),
        this.onSubscribe(),
        () => {
            this.listeners.delete(e),
            this.onUnsubscribe()
        }
    }
    hasListeners() {
        return this.listeners.size > 0
    }
    onSubscribe() {}
    onUnsubscribe() {}
}
  , ul = typeof window > "u" || "Deno"in globalThis;
function mt() {}
function V0(e, t) {
    return typeof e == "function" ? e(t) : e
}
function W0(e) {
    return typeof e == "number" && e >= 0 && e !== 1 / 0
}
function Q0(e, t) {
    return Math.max(e + (t || 0) - Date.now(), 0)
}
function ru(e, t) {
    return typeof e == "function" ? e(t) : e
}
function K0(e, t) {
    return typeof e == "function" ? e(t) : e
}
function rf(e, t) {
    const {type: n="all", exact: r, fetchStatus: o, predicate: i, queryKey: s, stale: l} = e;
    if (s) {
        if (r) {
            if (t.queryHash !== wc(s, t.options))
                return !1
        } else if (!ui(t.queryKey, s))
            return !1
    }
    if (n !== "all") {
        const a = t.isActive();
        if (n === "active" && !a || n === "inactive" && a)
            return !1
    }
    return !(typeof l == "boolean" && t.isStale() !== l || o && o !== t.state.fetchStatus || i && !i(t))
}
function of(e, t) {
    const {exact: n, status: r, predicate: o, mutationKey: i} = e;
    if (i) {
        if (!t.options.mutationKey)
            return !1;
        if (n) {
            if (ai(t.options.mutationKey) !== ai(i))
                return !1
        } else if (!ui(t.options.mutationKey, i))
            return !1
    }
    return !(r && t.state.status !== r || o && !o(t))
}
function wc(e, t) {
    return ((t == null ? void 0 : t.queryKeyHashFn) || ai)(e)
}
function ai(e) {
    return JSON.stringify(e, (t, n) => ou(n) ? Object.keys(n).sort().reduce( (r, o) => (r[o] = n[o],
    r), {}) : n)
}
function ui(e, t) {
    return e === t ? !0 : typeof e != typeof t ? !1 : e && t && typeof e == "object" && typeof t == "object" ? Object.keys(t).every(n => ui(e[n], t[n])) : !1
}
function xm(e, t) {
    if (e === t)
        return e;
    const n = sf(e) && sf(t);
    if (n || ou(e) && ou(t)) {
        const r = n ? e : Object.keys(e)
          , o = r.length
          , i = n ? t : Object.keys(t)
          , s = i.length
          , l = n ? [] : {}
          , a = new Set(r);
        let u = 0;
        for (let c = 0; c < s; c++) {
            const f = n ? c : i[c];
            (!n && a.has(f) || n) && e[f] === void 0 && t[f] === void 0 ? (l[f] = void 0,
            u++) : (l[f] = xm(e[f], t[f]),
            l[f] === e[f] && e[f] !== void 0 && u++)
        }
        return o === s && u === o ? e : l
    }
    return t
}
function sf(e) {
    return Array.isArray(e) && e.length === Object.keys(e).length
}
function ou(e) {
    if (!lf(e))
        return !1;
    const t = e.constructor;
    if (t === void 0)
        return !0;
    const n = t.prototype;
    return !(!lf(n) || !n.hasOwnProperty("isPrototypeOf") || Object.getPrototypeOf(e) !== Object.prototype)
}
function lf(e) {
    return Object.prototype.toString.call(e) === "[object Object]"
}
function Y0(e) {
    return new Promise(t => {
        setTimeout(t, e)
    }
    )
}
function G0(e, t, n) {
    return typeof n.structuralSharing == "function" ? n.structuralSharing(e, t) : n.structuralSharing !== !1 ? xm(e, t) : t
}
function q0(e, t, n=0) {
    const r = [...e, t];
    return n && r.length > n ? r.slice(1) : r
}
function X0(e, t, n=0) {
    const r = [t, ...e];
    return n && r.length > n ? r.slice(0, -1) : r
}
var Sc = Symbol();
function wm(e, t) {
    return !e.queryFn && (t != null && t.initialPromise) ? () => t.initialPromise : !e.queryFn || e.queryFn === Sc ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`)) : e.queryFn
}
var Jn, xn, Kr, qf, Z0 = (qf = class extends al {
    constructor() {
        super();
        Z(this, Jn);
        Z(this, xn);
        Z(this, Kr);
        U(this, Kr, t => {
            if (!ul && window.addEventListener) {
                const n = () => t();
                return window.addEventListener("visibilitychange", n, !1),
                () => {
                    window.removeEventListener("visibilitychange", n)
                }
            }
        }
        )
    }
    onSubscribe() {
        T(this, xn) || this.setEventListener(T(this, Kr))
    }
    onUnsubscribe() {
        var t;
        this.hasListeners() || ((t = T(this, xn)) == null || t.call(this),
        U(this, xn, void 0))
    }
    setEventListener(t) {
        var n;
        U(this, Kr, t),
        (n = T(this, xn)) == null || n.call(this),
        U(this, xn, t(r => {
            typeof r == "boolean" ? this.setFocused(r) : this.onFocus()
        }
        ))
    }
    setFocused(t) {
        T(this, Jn) !== t && (U(this, Jn, t),
        this.onFocus())
    }
    onFocus() {
        const t = this.isFocused();
        this.listeners.forEach(n => {
            n(t)
        }
        )
    }
    isFocused() {
        var t;
        return typeof T(this, Jn) == "boolean" ? T(this, Jn) : ((t = globalThis.document) == null ? void 0 : t.visibilityState) !== "hidden"
    }
}
,
Jn = new WeakMap,
xn = new WeakMap,
Kr = new WeakMap,
qf), Sm = new Z0, Yr, wn, Gr, Xf, J0 = (Xf = class extends al {
    constructor() {
        super();
        Z(this, Yr, !0);
        Z(this, wn);
        Z(this, Gr);
        U(this, Gr, t => {
            if (!ul && window.addEventListener) {
                const n = () => t(!0)
                  , r = () => t(!1);
                return window.addEventListener("online", n, !1),
                window.addEventListener("offline", r, !1),
                () => {
                    window.removeEventListener("online", n),
                    window.removeEventListener("offline", r)
                }
            }
        }
        )
    }
    onSubscribe() {
        T(this, wn) || this.setEventListener(T(this, Gr))
    }
    onUnsubscribe() {
        var t;
        this.hasListeners() || ((t = T(this, wn)) == null || t.call(this),
        U(this, wn, void 0))
    }
    setEventListener(t) {
        var n;
        U(this, Gr, t),
        (n = T(this, wn)) == null || n.call(this),
        U(this, wn, t(this.setOnline.bind(this)))
    }
    setOnline(t) {
        T(this, Yr) !== t && (U(this, Yr, t),
        this.listeners.forEach(r => {
            r(t)
        }
        ))
    }
    isOnline() {
        return T(this, Yr)
    }
}
,
Yr = new WeakMap,
wn = new WeakMap,
Gr = new WeakMap,
Xf), Fs = new J0;
function ex() {
    let e, t;
    const n = new Promise( (o, i) => {
        e = o,
        t = i
    }
    );
    n.status = "pending",
    n.catch( () => {}
    );
    function r(o) {
        Object.assign(n, o),
        delete n.resolve,
        delete n.reject
    }
    return n.resolve = o => {
        r({
            status: "fulfilled",
            value: o
        }),
        e(o)
    }
    ,
    n.reject = o => {
        r({
            status: "rejected",
            reason: o
        }),
        t(o)
    }
    ,
    n
}
function tx(e) {
    return Math.min(1e3 * 2 ** e, 3e4)
}
function Em(e) {
    return (e ?? "online") === "online" ? Fs.isOnline() : !0
}
var Cm = class extends Error {
    constructor(e) {
        super("CancelledError"),
        this.revert = e == null ? void 0 : e.revert,
        this.silent = e == null ? void 0 : e.silent
    }
}
;
function Jl(e) {
    return e instanceof Cm
}
function bm(e) {
    let t = !1, n = 0, r = !1, o;
    const i = ex()
      , s = y => {
        var x;
        r || (h(new Cm(y)),
        (x = e.abort) == null || x.call(e))
    }
      , l = () => {
        t = !0
    }
      , a = () => {
        t = !1
    }
      , u = () => Sm.isFocused() && (e.networkMode === "always" || Fs.isOnline()) && e.canRun()
      , c = () => Em(e.networkMode) && e.canRun()
      , f = y => {
        var x;
        r || (r = !0,
        (x = e.onSuccess) == null || x.call(e, y),
        o == null || o(),
        i.resolve(y))
    }
      , h = y => {
        var x;
        r || (r = !0,
        (x = e.onError) == null || x.call(e, y),
        o == null || o(),
        i.reject(y))
    }
      , d = () => new Promise(y => {
        var x;
        o = g => {
            (r || u()) && y(g)
        }
        ,
        (x = e.onPause) == null || x.call(e)
    }
    ).then( () => {
        var y;
        o = void 0,
        r || (y = e.onContinue) == null || y.call(e)
    }
    )
      , w = () => {
        if (r)
            return;
        let y;
        const x = n === 0 ? e.initialPromise : void 0;
        try {
            y = x ?? e.fn()
        } catch (g) {
            y = Promise.reject(g)
        }
        Promise.resolve(y).then(f).catch(g => {
            var b;
            if (r)
                return;
            const p = e.retry ?? (ul ? 0 : 3)
              , v = e.retryDelay ?? tx
              , E = typeof v == "function" ? v(n, g) : v
              , C = p === !0 || typeof p == "number" && n < p || typeof p == "function" && p(n, g);
            if (t || !C) {
                h(g);
                return
            }
            n++,
            (b = e.onFail) == null || b.call(e, n, g),
            Y0(E).then( () => u() ? void 0 : d()).then( () => {
                t ? h(g) : w()
            }
            )
        }
        )
    }
    ;
    return {
        promise: i,
        cancel: s,
        continue: () => (o == null || o(),
        i),
        cancelRetry: l,
        continueRetry: a,
        canStart: c,
        start: () => (c() ? w() : d().then(w),
        i)
    }
}
var nx = e => setTimeout(e, 0);
function rx() {
    let e = []
      , t = 0
      , n = l => {
        l()
    }
      , r = l => {
        l()
    }
      , o = nx;
    const i = l => {
        t ? e.push(l) : o( () => {
            n(l)
        }
        )
    }
      , s = () => {
        const l = e;
        e = [],
        l.length && o( () => {
            r( () => {
                l.forEach(a => {
                    n(a)
                }
                )
            }
            )
        }
        )
    }
    ;
    return {
        batch: l => {
            let a;
            t++;
            try {
                a = l()
            } finally {
                t--,
                t || s()
            }
            return a
        }
        ,
        batchCalls: l => (...a) => {
            i( () => {
                l(...a)
            }
            )
        }
        ,
        schedule: i,
        setNotifyFunction: l => {
            n = l
        }
        ,
        setBatchNotifyFunction: l => {
            r = l
        }
        ,
        setScheduler: l => {
            o = l
        }
    }
}
var Me = rx(), er, Zf, km = (Zf = class {
    constructor() {
        Z(this, er)
    }
    destroy() {
        this.clearGcTimeout()
    }
    scheduleGc() {
        this.clearGcTimeout(),
        W0(this.gcTime) && U(this, er, setTimeout( () => {
            this.optionalRemove()
        }
        , this.gcTime))
    }
    updateGcTime(e) {
        this.gcTime = Math.max(this.gcTime || 0, e ?? (ul ? 1 / 0 : 5 * 60 * 1e3))
    }
    clearGcTimeout() {
        T(this, er) && (clearTimeout(T(this, er)),
        U(this, er, void 0))
    }
}
,
er = new WeakMap,
Zf), qr, tr, nt, nr, Ne, fi, rr, gt, Ut, Jf, ox = (Jf = class extends km {
    constructor(t) {
        super();
        Z(this, gt);
        Z(this, qr);
        Z(this, tr);
        Z(this, nt);
        Z(this, nr);
        Z(this, Ne);
        Z(this, fi);
        Z(this, rr);
        U(this, rr, !1),
        U(this, fi, t.defaultOptions),
        this.setOptions(t.options),
        this.observers = [],
        U(this, nr, t.client),
        U(this, nt, T(this, nr).getQueryCache()),
        this.queryKey = t.queryKey,
        this.queryHash = t.queryHash,
        U(this, qr, sx(this.options)),
        this.state = t.state ?? T(this, qr),
        this.scheduleGc()
    }
    get meta() {
        return this.options.meta
    }
    get promise() {
        var t;
        return (t = T(this, Ne)) == null ? void 0 : t.promise
    }
    setOptions(t) {
        this.options = {
            ...T(this, fi),
            ...t
        },
        this.updateGcTime(this.options.gcTime)
    }
    optionalRemove() {
        !this.observers.length && this.state.fetchStatus === "idle" && T(this, nt).remove(this)
    }
    setData(t, n) {
        const r = G0(this.state.data, t, this.options);
        return ke(this, gt, Ut).call(this, {
            data: r,
            type: "success",
            dataUpdatedAt: n == null ? void 0 : n.updatedAt,
            manual: n == null ? void 0 : n.manual
        }),
        r
    }
    setState(t, n) {
        ke(this, gt, Ut).call(this, {
            type: "setState",
            state: t,
            setStateOptions: n
        })
    }
    cancel(t) {
        var r, o;
        const n = (r = T(this, Ne)) == null ? void 0 : r.promise;
        return (o = T(this, Ne)) == null || o.cancel(t),
        n ? n.then(mt).catch(mt) : Promise.resolve()
    }
    destroy() {
        super.destroy(),
        this.cancel({
            silent: !0
        })
    }
    reset() {
        this.destroy(),
        this.setState(T(this, qr))
    }
    isActive() {
        return this.observers.some(t => K0(t.options.enabled, this) !== !1)
    }
    isDisabled() {
        return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === Sc || this.state.dataUpdateCount + this.state.errorUpdateCount === 0
    }
    isStatic() {
        return this.getObserversCount() > 0 ? this.observers.some(t => ru(t.options.staleTime, this) === "static") : !1
    }
    isStale() {
        return this.getObserversCount() > 0 ? this.observers.some(t => t.getCurrentResult().isStale) : this.state.data === void 0 || this.state.isInvalidated
    }
    isStaleByTime(t=0) {
        return this.state.data === void 0 ? !0 : t === "static" ? !1 : this.state.isInvalidated ? !0 : !Q0(this.state.dataUpdatedAt, t)
    }
    onFocus() {
        var n;
        const t = this.observers.find(r => r.shouldFetchOnWindowFocus());
        t == null || t.refetch({
            cancelRefetch: !1
        }),
        (n = T(this, Ne)) == null || n.continue()
    }
    onOnline() {
        var n;
        const t = this.observers.find(r => r.shouldFetchOnReconnect());
        t == null || t.refetch({
            cancelRefetch: !1
        }),
        (n = T(this, Ne)) == null || n.continue()
    }
    addObserver(t) {
        this.observers.includes(t) || (this.observers.push(t),
        this.clearGcTimeout(),
        T(this, nt).notify({
            type: "observerAdded",
            query: this,
            observer: t
        }))
    }
    removeObserver(t) {
        this.observers.includes(t) && (this.observers = this.observers.filter(n => n !== t),
        this.observers.length || (T(this, Ne) && (T(this, rr) ? T(this, Ne).cancel({
            revert: !0
        }) : T(this, Ne).cancelRetry()),
        this.scheduleGc()),
        T(this, nt).notify({
            type: "observerRemoved",
            query: this,
            observer: t
        }))
    }
    getObserversCount() {
        return this.observers.length
    }
    invalidate() {
        this.state.isInvalidated || ke(this, gt, Ut).call(this, {
            type: "invalidate"
        })
    }
    fetch(t, n) {
        var u, c, f;
        if (this.state.fetchStatus !== "idle") {
            if (this.state.data !== void 0 && (n != null && n.cancelRefetch))
                this.cancel({
                    silent: !0
                });
            else if (T(this, Ne))
                return T(this, Ne).continueRetry(),
                T(this, Ne).promise
        }
        if (t && this.setOptions(t),
        !this.options.queryFn) {
            const h = this.observers.find(d => d.options.queryFn);
            h && this.setOptions(h.options)
        }
        const r = new AbortController
          , o = h => {
            Object.defineProperty(h, "signal", {
                enumerable: !0,
                get: () => (U(this, rr, !0),
                r.signal)
            })
        }
          , i = () => {
            const h = wm(this.options, n)
              , w = ( () => {
                const y = {
                    client: T(this, nr),
                    queryKey: this.queryKey,
                    meta: this.meta
                };
                return o(y),
                y
            }
            )();
            return U(this, rr, !1),
            this.options.persister ? this.options.persister(h, w, this) : h(w)
        }
          , l = ( () => {
            const h = {
                fetchOptions: n,
                options: this.options,
                queryKey: this.queryKey,
                client: T(this, nr),
                state: this.state,
                fetchFn: i
            };
            return o(h),
            h
        }
        )();
        (u = this.options.behavior) == null || u.onFetch(l, this),
        U(this, tr, this.state),
        (this.state.fetchStatus === "idle" || this.state.fetchMeta !== ((c = l.fetchOptions) == null ? void 0 : c.meta)) && ke(this, gt, Ut).call(this, {
            type: "fetch",
            meta: (f = l.fetchOptions) == null ? void 0 : f.meta
        });
        const a = h => {
            var d, w, y, x;
            Jl(h) && h.silent || ke(this, gt, Ut).call(this, {
                type: "error",
                error: h
            }),
            Jl(h) || ((w = (d = T(this, nt).config).onError) == null || w.call(d, h, this),
            (x = (y = T(this, nt).config).onSettled) == null || x.call(y, this.state.data, h, this)),
            this.scheduleGc()
        }
        ;
        return U(this, Ne, bm({
            initialPromise: n == null ? void 0 : n.initialPromise,
            fn: l.fetchFn,
            abort: r.abort.bind(r),
            onSuccess: h => {
                var d, w, y, x;
                if (h === void 0) {
                    a(new Error(`${this.queryHash} data is undefined`));
                    return
                }
                try {
                    this.setData(h)
                } catch (g) {
                    a(g);
                    return
                }
                (w = (d = T(this, nt).config).onSuccess) == null || w.call(d, h, this),
                (x = (y = T(this, nt).config).onSettled) == null || x.call(y, h, this.state.error, this),
                this.scheduleGc()
            }
            ,
            onError: a,
            onFail: (h, d) => {
                ke(this, gt, Ut).call(this, {
                    type: "failed",
                    failureCount: h,
                    error: d
                })
            }
            ,
            onPause: () => {
                ke(this, gt, Ut).call(this, {
                    type: "pause"
                })
            }
            ,
            onContinue: () => {
                ke(this, gt, Ut).call(this, {
                    type: "continue"
                })
            }
            ,
            retry: l.options.retry,
            retryDelay: l.options.retryDelay,
            networkMode: l.options.networkMode,
            canRun: () => !0
        })),
        T(this, Ne).start()
    }
}
,
qr = new WeakMap,
tr = new WeakMap,
nt = new WeakMap,
nr = new WeakMap,
Ne = new WeakMap,
fi = new WeakMap,
rr = new WeakMap,
gt = new WeakSet,
Ut = function(t) {
    const n = r => {
        switch (t.type) {
        case "failed":
            return {
                ...r,
                fetchFailureCount: t.failureCount,
                fetchFailureReason: t.error
            };
        case "pause":
            return {
                ...r,
                fetchStatus: "paused"
            };
        case "continue":
            return {
                ...r,
                fetchStatus: "fetching"
            };
        case "fetch":
            return {
                ...r,
                ...ix(r.data, this.options),
                fetchMeta: t.meta ?? null
            };
        case "success":
            return U(this, tr, void 0),
            {
                ...r,
                data: t.data,
                dataUpdateCount: r.dataUpdateCount + 1,
                dataUpdatedAt: t.dataUpdatedAt ?? Date.now(),
                error: null,
                isInvalidated: !1,
                status: "success",
                ...!t.manual && {
                    fetchStatus: "idle",
                    fetchFailureCount: 0,
                    fetchFailureReason: null
                }
            };
        case "error":
            const o = t.error;
            return Jl(o) && o.revert && T(this, tr) ? {
                ...T(this, tr),
                fetchStatus: "idle"
            } : {
                ...r,
                error: o,
                errorUpdateCount: r.errorUpdateCount + 1,
                errorUpdatedAt: Date.now(),
                fetchFailureCount: r.fetchFailureCount + 1,
                fetchFailureReason: o,
                fetchStatus: "idle",
                status: "error"
            };
        case "invalidate":
            return {
                ...r,
                isInvalidated: !0
            };
        case "setState":
            return {
                ...r,
                ...t.state
            }
        }
    }
    ;
    this.state = n(this.state),
    Me.batch( () => {
        this.observers.forEach(r => {
            r.onQueryUpdate()
        }
        ),
        T(this, nt).notify({
            query: this,
            type: "updated",
            action: t
        })
    }
    )
}
,
Jf);
function ix(e, t) {
    return {
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchStatus: Em(t.networkMode) ? "fetching" : "paused",
        ...e === void 0 && {
            error: null,
            status: "pending"
        }
    }
}
function sx(e) {
    const t = typeof e.initialData == "function" ? e.initialData() : e.initialData
      , n = t !== void 0
      , r = n ? typeof e.initialDataUpdatedAt == "function" ? e.initialDataUpdatedAt() : e.initialDataUpdatedAt : 0;
    return {
        data: t,
        dataUpdateCount: 0,
        dataUpdatedAt: n ? r ?? Date.now() : 0,
        error: null,
        errorUpdateCount: 0,
        errorUpdatedAt: 0,
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchMeta: null,
        isInvalidated: !1,
        status: n ? "success" : "pending",
        fetchStatus: "idle"
    }
}
var Rt, ep, lx = (ep = class extends al {
    constructor(t={}) {
        super();
        Z(this, Rt);
        this.config = t,
        U(this, Rt, new Map)
    }
    build(t, n, r) {
        const o = n.queryKey
          , i = n.queryHash ?? wc(o, n);
        let s = this.get(i);
        return s || (s = new ox({
            client: t,
            queryKey: o,
            queryHash: i,
            options: t.defaultQueryOptions(n),
            state: r,
            defaultOptions: t.getQueryDefaults(o)
        }),
        this.add(s)),
        s
    }
    add(t) {
        T(this, Rt).has(t.queryHash) || (T(this, Rt).set(t.queryHash, t),
        this.notify({
            type: "added",
            query: t
        }))
    }
    remove(t) {
        const n = T(this, Rt).get(t.queryHash);
        n && (t.destroy(),
        n === t && T(this, Rt).delete(t.queryHash),
        this.notify({
            type: "removed",
            query: t
        }))
    }
    clear() {
        Me.batch( () => {
            this.getAll().forEach(t => {
                this.remove(t)
            }
            )
        }
        )
    }
    get(t) {
        return T(this, Rt).get(t)
    }
    getAll() {
        return [...T(this, Rt).values()]
    }
    find(t) {
        const n = {
            exact: !0,
            ...t
        };
        return this.getAll().find(r => rf(n, r))
    }
    findAll(t={}) {
        const n = this.getAll();
        return Object.keys(t).length > 0 ? n.filter(r => rf(t, r)) : n
    }
    notify(t) {
        Me.batch( () => {
            this.listeners.forEach(n => {
                n(t)
            }
            )
        }
        )
    }
    onFocus() {
        Me.batch( () => {
            this.getAll().forEach(t => {
                t.onFocus()
            }
            )
        }
        )
    }
    onOnline() {
        Me.batch( () => {
            this.getAll().forEach(t => {
                t.onOnline()
            }
            )
        }
        )
    }
}
,
Rt = new WeakMap,
ep), jt, Oe, or, At, pn, tp, ax = (tp = class extends km {
    constructor(t) {
        super();
        Z(this, At);
        Z(this, jt);
        Z(this, Oe);
        Z(this, or);
        this.mutationId = t.mutationId,
        U(this, Oe, t.mutationCache),
        U(this, jt, []),
        this.state = t.state || ux(),
        this.setOptions(t.options),
        this.scheduleGc()
    }
    setOptions(t) {
        this.options = t,
        this.updateGcTime(this.options.gcTime)
    }
    get meta() {
        return this.options.meta
    }
    addObserver(t) {
        T(this, jt).includes(t) || (T(this, jt).push(t),
        this.clearGcTimeout(),
        T(this, Oe).notify({
            type: "observerAdded",
            mutation: this,
            observer: t
        }))
    }
    removeObserver(t) {
        U(this, jt, T(this, jt).filter(n => n !== t)),
        this.scheduleGc(),
        T(this, Oe).notify({
            type: "observerRemoved",
            mutation: this,
            observer: t
        })
    }
    optionalRemove() {
        T(this, jt).length || (this.state.status === "pending" ? this.scheduleGc() : T(this, Oe).remove(this))
    }
    continue() {
        var t;
        return ((t = T(this, or)) == null ? void 0 : t.continue()) ?? this.execute(this.state.variables)
    }
    async execute(t) {
        var i, s, l, a, u, c, f, h, d, w, y, x, g, p, v, E, C, b, k, j;
        const n = () => {
            ke(this, At, pn).call(this, {
                type: "continue"
            })
        }
        ;
        U(this, or, bm({
            fn: () => this.options.mutationFn ? this.options.mutationFn(t) : Promise.reject(new Error("No mutationFn found")),
            onFail: (_, O) => {
                ke(this, At, pn).call(this, {
                    type: "failed",
                    failureCount: _,
                    error: O
                })
            }
            ,
            onPause: () => {
                ke(this, At, pn).call(this, {
                    type: "pause"
                })
            }
            ,
            onContinue: n,
            retry: this.options.retry ?? 0,
            retryDelay: this.options.retryDelay,
            networkMode: this.options.networkMode,
            canRun: () => T(this, Oe).canRun(this)
        }));
        const r = this.state.status === "pending"
          , o = !T(this, or).canStart();
        try {
            if (r)
                n();
            else {
                ke(this, At, pn).call(this, {
                    type: "pending",
                    variables: t,
                    isPaused: o
                }),
                await ((s = (i = T(this, Oe).config).onMutate) == null ? void 0 : s.call(i, t, this));
                const O = await ((a = (l = this.options).onMutate) == null ? void 0 : a.call(l, t));
                O !== this.state.context && ke(this, At, pn).call(this, {
                    type: "pending",
                    context: O,
                    variables: t,
                    isPaused: o
                })
            }
            const _ = await T(this, or).start();
            return await ((c = (u = T(this, Oe).config).onSuccess) == null ? void 0 : c.call(u, _, t, this.state.context, this)),
            await ((h = (f = this.options).onSuccess) == null ? void 0 : h.call(f, _, t, this.state.context)),
            await ((w = (d = T(this, Oe).config).onSettled) == null ? void 0 : w.call(d, _, null, this.state.variables, this.state.context, this)),
            await ((x = (y = this.options).onSettled) == null ? void 0 : x.call(y, _, null, t, this.state.context)),
            ke(this, At, pn).call(this, {
                type: "success",
                data: _
            }),
            _
        } catch (_) {
            try {
                throw await ((p = (g = T(this, Oe).config).onError) == null ? void 0 : p.call(g, _, t, this.state.context, this)),
                await ((E = (v = this.options).onError) == null ? void 0 : E.call(v, _, t, this.state.context)),
                await ((b = (C = T(this, Oe).config).onSettled) == null ? void 0 : b.call(C, void 0, _, this.state.variables, this.state.context, this)),
                await ((j = (k = this.options).onSettled) == null ? void 0 : j.call(k, void 0, _, t, this.state.context)),
                _
            } finally {
                ke(this, At, pn).call(this, {
                    type: "error",
                    error: _
                })
            }
        } finally {
            T(this, Oe).runNext(this)
        }
    }
}
,
jt = new WeakMap,
Oe = new WeakMap,
or = new WeakMap,
At = new WeakSet,
pn = function(t) {
    const n = r => {
        switch (t.type) {
        case "failed":
            return {
                ...r,
                failureCount: t.failureCount,
                failureReason: t.error
            };
        case "pause":
            return {
                ...r,
                isPaused: !0
            };
        case "continue":
            return {
                ...r,
                isPaused: !1
            };
        case "pending":
            return {
                ...r,
                context: t.context,
                data: void 0,
                failureCount: 0,
                failureReason: null,
                error: null,
                isPaused: t.isPaused,
                status: "pending",
                variables: t.variables,
                submittedAt: Date.now()
            };
        case "success":
            return {
                ...r,
                data: t.data,
                failureCount: 0,
                failureReason: null,
                error: null,
                status: "success",
                isPaused: !1
            };
        case "error":
            return {
                ...r,
                data: void 0,
                error: t.error,
                failureCount: r.failureCount + 1,
                failureReason: t.error,
                isPaused: !1,
                status: "error"
            }
        }
    }
    ;
    this.state = n(this.state),
    Me.batch( () => {
        T(this, jt).forEach(r => {
            r.onMutationUpdate(t)
        }
        ),
        T(this, Oe).notify({
            mutation: this,
            type: "updated",
            action: t
        })
    }
    )
}
,
tp);
function ux() {
    return {
        context: void 0,
        data: void 0,
        error: null,
        failureCount: 0,
        failureReason: null,
        isPaused: !1,
        status: "idle",
        variables: void 0,
        submittedAt: 0
    }
}
var Qt, vt, pi, np, cx = (np = class extends al {
    constructor(t={}) {
        super();
        Z(this, Qt);
        Z(this, vt);
        Z(this, pi);
        this.config = t,
        U(this, Qt, new Set),
        U(this, vt, new Map),
        U(this, pi, 0)
    }
    build(t, n, r) {
        const o = new ax({
            mutationCache: this,
            mutationId: ++Ti(this, pi)._,
            options: t.defaultMutationOptions(n),
            state: r
        });
        return this.add(o),
        o
    }
    add(t) {
        T(this, Qt).add(t);
        const n = Vi(t);
        if (typeof n == "string") {
            const r = T(this, vt).get(n);
            r ? r.push(t) : T(this, vt).set(n, [t])
        }
        this.notify({
            type: "added",
            mutation: t
        })
    }
    remove(t) {
        if (T(this, Qt).delete(t)) {
            const n = Vi(t);
            if (typeof n == "string") {
                const r = T(this, vt).get(n);
                if (r)
                    if (r.length > 1) {
                        const o = r.indexOf(t);
                        o !== -1 && r.splice(o, 1)
                    } else
                        r[0] === t && T(this, vt).delete(n)
            }
        }
        this.notify({
            type: "removed",
            mutation: t
        })
    }
    canRun(t) {
        const n = Vi(t);
        if (typeof n == "string") {
            const r = T(this, vt).get(n)
              , o = r == null ? void 0 : r.find(i => i.state.status === "pending");
            return !o || o === t
        } else
            return !0
    }
    runNext(t) {
        var r;
        const n = Vi(t);
        if (typeof n == "string") {
            const o = (r = T(this, vt).get(n)) == null ? void 0 : r.find(i => i !== t && i.state.isPaused);
            return (o == null ? void 0 : o.continue()) ?? Promise.resolve()
        } else
            return Promise.resolve()
    }
    clear() {
        Me.batch( () => {
            T(this, Qt).forEach(t => {
                this.notify({
                    type: "removed",
                    mutation: t
                })
            }
            ),
            T(this, Qt).clear(),
            T(this, vt).clear()
        }
        )
    }
    getAll() {
        return Array.from(T(this, Qt))
    }
    find(t) {
        const n = {
            exact: !0,
            ...t
        };
        return this.getAll().find(r => of(n, r))
    }
    findAll(t={}) {
        return this.getAll().filter(n => of(t, n))
    }
    notify(t) {
        Me.batch( () => {
            this.listeners.forEach(n => {
                n(t)
            }
            )
        }
        )
    }
    resumePausedMutations() {
        const t = this.getAll().filter(n => n.state.isPaused);
        return Me.batch( () => Promise.all(t.map(n => n.continue().catch(mt))))
    }
}
,
Qt = new WeakMap,
vt = new WeakMap,
pi = new WeakMap,
np);
function Vi(e) {
    var t;
    return (t = e.options.scope) == null ? void 0 : t.id
}
function af(e) {
    return {
        onFetch: (t, n) => {
            var c, f, h, d, w;
            const r = t.options
              , o = (h = (f = (c = t.fetchOptions) == null ? void 0 : c.meta) == null ? void 0 : f.fetchMore) == null ? void 0 : h.direction
              , i = ((d = t.state.data) == null ? void 0 : d.pages) || []
              , s = ((w = t.state.data) == null ? void 0 : w.pageParams) || [];
            let l = {
                pages: [],
                pageParams: []
            }
              , a = 0;
            const u = async () => {
                let y = !1;
                const x = v => {
                    Object.defineProperty(v, "signal", {
                        enumerable: !0,
                        get: () => (t.signal.aborted ? y = !0 : t.signal.addEventListener("abort", () => {
                            y = !0
                        }
                        ),
                        t.signal)
                    })
                }
                  , g = wm(t.options, t.fetchOptions)
                  , p = async (v, E, C) => {
                    if (y)
                        return Promise.reject();
                    if (E == null && v.pages.length)
                        return Promise.resolve(v);
                    const k = ( () => {
                        const z = {
                            client: t.client,
                            queryKey: t.queryKey,
                            pageParam: E,
                            direction: C ? "backward" : "forward",
                            meta: t.options.meta
                        };
                        return x(z),
                        z
                    }
                    )()
                      , j = await g(k)
                      , {maxPages: _} = t.options
                      , O = C ? X0 : q0;
                    return {
                        pages: O(v.pages, j, _),
                        pageParams: O(v.pageParams, E, _)
                    }
                }
                ;
                if (o && i.length) {
                    const v = o === "backward"
                      , E = v ? dx : uf
                      , C = {
                        pages: i,
                        pageParams: s
                    }
                      , b = E(r, C);
                    l = await p(C, b, v)
                } else {
                    const v = e ?? i.length;
                    do {
                        const E = a === 0 ? s[0] ?? r.initialPageParam : uf(r, l);
                        if (a > 0 && E == null)
                            break;
                        l = await p(l, E),
                        a++
                    } while (a < v)
                }
                return l
            }
            ;
            t.options.persister ? t.fetchFn = () => {
                var y, x;
                return (x = (y = t.options).persister) == null ? void 0 : x.call(y, u, {
                    client: t.client,
                    queryKey: t.queryKey,
                    meta: t.options.meta,
                    signal: t.signal
                }, n)
            }
            : t.fetchFn = u
        }
    }
}
function uf(e, {pages: t, pageParams: n}) {
    const r = t.length - 1;
    return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0
}
function dx(e, {pages: t, pageParams: n}) {
    var r;
    return t.length > 0 ? (r = e.getPreviousPageParam) == null ? void 0 : r.call(e, t[0], t, n[0], n) : void 0
}
var de, Sn, En, Xr, Zr, Cn, Jr, eo, rp, fx = (rp = class {
    constructor(e={}) {
        Z(this, de);
        Z(this, Sn);
        Z(this, En);
        Z(this, Xr);
        Z(this, Zr);
        Z(this, Cn);
        Z(this, Jr);
        Z(this, eo);
        U(this, de, e.queryCache || new lx),
        U(this, Sn, e.mutationCache || new cx),
        U(this, En, e.defaultOptions || {}),
        U(this, Xr, new Map),
        U(this, Zr, new Map),
        U(this, Cn, 0)
    }
    mount() {
        Ti(this, Cn)._++,
        T(this, Cn) === 1 && (U(this, Jr, Sm.subscribe(async e => {
            e && (await this.resumePausedMutations(),
            T(this, de).onFocus())
        }
        )),
        U(this, eo, Fs.subscribe(async e => {
            e && (await this.resumePausedMutations(),
            T(this, de).onOnline())
        }
        )))
    }
    unmount() {
        var e, t;
        Ti(this, Cn)._--,
        T(this, Cn) === 0 && ((e = T(this, Jr)) == null || e.call(this),
        U(this, Jr, void 0),
        (t = T(this, eo)) == null || t.call(this),
        U(this, eo, void 0))
    }
    isFetching(e) {
        return T(this, de).findAll({
            ...e,
            fetchStatus: "fetching"
        }).length
    }
    isMutating(e) {
        return T(this, Sn).findAll({
            ...e,
            status: "pending"
        }).length
    }
    getQueryData(e) {
        var n;
        const t = this.defaultQueryOptions({
            queryKey: e
        });
        return (n = T(this, de).get(t.queryHash)) == null ? void 0 : n.state.data
    }
    ensureQueryData(e) {
        const t = this.defaultQueryOptions(e)
          , n = T(this, de).build(this, t)
          , r = n.state.data;
        return r === void 0 ? this.fetchQuery(e) : (e.revalidateIfStale && n.isStaleByTime(ru(t.staleTime, n)) && this.prefetchQuery(t),
        Promise.resolve(r))
    }
    getQueriesData(e) {
        return T(this, de).findAll(e).map( ({queryKey: t, state: n}) => {
            const r = n.data;
            return [t, r]
        }
        )
    }
    setQueryData(e, t, n) {
        const r = this.defaultQueryOptions({
            queryKey: e
        })
          , o = T(this, de).get(r.queryHash)
          , i = o == null ? void 0 : o.state.data
          , s = V0(t, i);
        if (s !== void 0)
            return T(this, de).build(this, r).setData(s, {
                ...n,
                manual: !0
            })
    }
    setQueriesData(e, t, n) {
        return Me.batch( () => T(this, de).findAll(e).map( ({queryKey: r}) => [r, this.setQueryData(r, t, n)]))
    }
    getQueryState(e) {
        var n;
        const t = this.defaultQueryOptions({
            queryKey: e
        });
        return (n = T(this, de).get(t.queryHash)) == null ? void 0 : n.state
    }
    removeQueries(e) {
        const t = T(this, de);
        Me.batch( () => {
            t.findAll(e).forEach(n => {
                t.remove(n)
            }
            )
        }
        )
    }
    resetQueries(e, t) {
        const n = T(this, de);
        return Me.batch( () => (n.findAll(e).forEach(r => {
            r.reset()
        }
        ),
        this.refetchQueries({
            type: "active",
            ...e
        }, t)))
    }
    cancelQueries(e, t={}) {
        const n = {
            revert: !0,
            ...t
        }
          , r = Me.batch( () => T(this, de).findAll(e).map(o => o.cancel(n)));
        return Promise.all(r).then(mt).catch(mt)
    }
    invalidateQueries(e, t={}) {
        return Me.batch( () => (T(this, de).findAll(e).forEach(n => {
            n.invalidate()
        }
        ),
        (e == null ? void 0 : e.refetchType) === "none" ? Promise.resolve() : this.refetchQueries({
            ...e,
            type: (e == null ? void 0 : e.refetchType) ?? (e == null ? void 0 : e.type) ?? "active"
        }, t)))
    }
    refetchQueries(e, t={}) {
        const n = {
            ...t,
            cancelRefetch: t.cancelRefetch ?? !0
        }
          , r = Me.batch( () => T(this, de).findAll(e).filter(o => !o.isDisabled() && !o.isStatic()).map(o => {
            let i = o.fetch(void 0, n);
            return n.throwOnError || (i = i.catch(mt)),
            o.state.fetchStatus === "paused" ? Promise.resolve() : i
        }
        ));
        return Promise.all(r).then(mt)
    }
    fetchQuery(e) {
        const t = this.defaultQueryOptions(e);
        t.retry === void 0 && (t.retry = !1);
        const n = T(this, de).build(this, t);
        return n.isStaleByTime(ru(t.staleTime, n)) ? n.fetch(t) : Promise.resolve(n.state.data)
    }
    prefetchQuery(e) {
        return this.fetchQuery(e).then(mt).catch(mt)
    }
    fetchInfiniteQuery(e) {
        return e.behavior = af(e.pages),
        this.fetchQuery(e)
    }
    prefetchInfiniteQuery(e) {
        return this.fetchInfiniteQuery(e).then(mt).catch(mt)
    }
    ensureInfiniteQueryData(e) {
        return e.behavior = af(e.pages),
        this.ensureQueryData(e)
    }
    resumePausedMutations() {
        return Fs.isOnline() ? T(this, Sn).resumePausedMutations() : Promise.resolve()
    }
    getQueryCache() {
        return T(this, de)
    }
    getMutationCache() {
        return T(this, Sn)
    }
    getDefaultOptions() {
        return T(this, En)
    }
    setDefaultOptions(e) {
        U(this, En, e)
    }
    setQueryDefaults(e, t) {
        T(this, Xr).set(ai(e), {
            queryKey: e,
            defaultOptions: t
        })
    }
    getQueryDefaults(e) {
        const t = [...T(this, Xr).values()]
          , n = {};
        return t.forEach(r => {
            ui(e, r.queryKey) && Object.assign(n, r.defaultOptions)
        }
        ),
        n
    }
    setMutationDefaults(e, t) {
        T(this, Zr).set(ai(e), {
            mutationKey: e,
            defaultOptions: t
        })
    }
    getMutationDefaults(e) {
        const t = [...T(this, Zr).values()]
          , n = {};
        return t.forEach(r => {
            ui(e, r.mutationKey) && Object.assign(n, r.defaultOptions)
        }
        ),
        n
    }
    defaultQueryOptions(e) {
        if (e._defaulted)
            return e;
        const t = {
            ...T(this, En).queries,
            ...this.getQueryDefaults(e.queryKey),
            ...e,
            _defaulted: !0
        };
        return t.queryHash || (t.queryHash = wc(t.queryKey, t)),
        t.refetchOnReconnect === void 0 && (t.refetchOnReconnect = t.networkMode !== "always"),
        t.throwOnError === void 0 && (t.throwOnError = !!t.suspense),
        !t.networkMode && t.persister && (t.networkMode = "offlineFirst"),
        t.queryFn === Sc && (t.enabled = !1),
        t
    }
    defaultMutationOptions(e) {
        return e != null && e._defaulted ? e : {
            ...T(this, En).mutations,
            ...(e == null ? void 0 : e.mutationKey) && this.getMutationDefaults(e.mutationKey),
            ...e,
            _defaulted: !0
        }
    }
    clear() {
        T(this, de).clear(),
        T(this, Sn).clear()
    }
}
,
de = new WeakMap,
Sn = new WeakMap,
En = new WeakMap,
Xr = new WeakMap,
Zr = new WeakMap,
Cn = new WeakMap,
Jr = new WeakMap,
eo = new WeakMap,
rp), px = S.createContext(void 0), hx = ({client: e, children: t}) => (S.useEffect( () => (e.mount(),
() => {
    e.unmount()
}
), [e]),
m.jsx(px.Provider, {
    value: e,
    children: t
}));
/**
 * @remix-run/router v1.23.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function zs() {
    return zs = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    zs.apply(this, arguments)
}
var Tn;
(function(e) {
    e.Pop = "POP",
    e.Push = "PUSH",
    e.Replace = "REPLACE"
}
)(Tn || (Tn = {}));
const cf = "popstate";
function mx(e) {
    e === void 0 && (e = {});
    function t(r, o) {
        let {pathname: i, search: s, hash: l} = r.location;
        return iu("", {
            pathname: i,
            search: s,
            hash: l
        }, o.state && o.state.usr || null, o.state && o.state.key || "default")
    }
    function n(r, o) {
        return typeof o == "string" ? o : Pm(o)
    }
    return vx(t, n, null, e)
}
function We(e, t) {
    if (e === !1 || e === null || typeof e > "u")
        throw new Error(t)
}
function Tm(e, t) {
    if (!e) {
        typeof console < "u" && console.warn(t);
        try {
            throw new Error(t)
        } catch {}
    }
}
function gx() {
    return Math.random().toString(36).substr(2, 8)
}
function df(e, t) {
    return {
        usr: e.state,
        key: e.key,
        idx: t
    }
}
function iu(e, t, n, r) {
    return n === void 0 && (n = null),
    zs({
        pathname: typeof e == "string" ? e : e.pathname,
        search: "",
        hash: ""
    }, typeof t == "string" ? cl(t) : t, {
        state: n,
        key: t && t.key || r || gx()
    })
}
function Pm(e) {
    let {pathname: t="/", search: n="", hash: r=""} = e;
    return n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n),
    r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r),
    t
}
function cl(e) {
    let t = {};
    if (e) {
        let n = e.indexOf("#");
        n >= 0 && (t.hash = e.substr(n),
        e = e.substr(0, n));
        let r = e.indexOf("?");
        r >= 0 && (t.search = e.substr(r),
        e = e.substr(0, r)),
        e && (t.pathname = e)
    }
    return t
}
function vx(e, t, n, r) {
    r === void 0 && (r = {});
    let {window: o=document.defaultView, v5Compat: i=!1} = r
      , s = o.history
      , l = Tn.Pop
      , a = null
      , u = c();
    u == null && (u = 0,
    s.replaceState(zs({}, s.state, {
        idx: u
    }), ""));
    function c() {
        return (s.state || {
            idx: null
        }).idx
    }
    function f() {
        l = Tn.Pop;
        let x = c()
          , g = x == null ? null : x - u;
        u = x,
        a && a({
            action: l,
            location: y.location,
            delta: g
        })
    }
    function h(x, g) {
        l = Tn.Push;
        let p = iu(y.location, x, g);
        u = c() + 1;
        let v = df(p, u)
          , E = y.createHref(p);
        try {
            s.pushState(v, "", E)
        } catch (C) {
            if (C instanceof DOMException && C.name === "DataCloneError")
                throw C;
            o.location.assign(E)
        }
        i && a && a({
            action: l,
            location: y.location,
            delta: 1
        })
    }
    function d(x, g) {
        l = Tn.Replace;
        let p = iu(y.location, x, g);
        u = c();
        let v = df(p, u)
          , E = y.createHref(p);
        s.replaceState(v, "", E),
        i && a && a({
            action: l,
            location: y.location,
            delta: 0
        })
    }
    function w(x) {
        let g = o.location.origin !== "null" ? o.location.origin : o.location.href
          , p = typeof x == "string" ? x : Pm(x);
        return p = p.replace(/ $/, "%20"),
        We(g, "No window.location.(origin|href) available to create URL for href: " + p),
        new URL(p,g)
    }
    let y = {
        get action() {
            return l
        },
        get location() {
            return e(o, s)
        },
        listen(x) {
            if (a)
                throw new Error("A history only accepts one active listener");
            return o.addEventListener(cf, f),
            a = x,
            () => {
                o.removeEventListener(cf, f),
                a = null
            }
        },
        createHref(x) {
            return t(o, x)
        },
        createURL: w,
        encodeLocation(x) {
            let g = w(x);
            return {
                pathname: g.pathname,
                search: g.search,
                hash: g.hash
            }
        },
        push: h,
        replace: d,
        go(x) {
            return s.go(x)
        }
    };
    return y
}
var ff;
(function(e) {
    e.data = "data",
    e.deferred = "deferred",
    e.redirect = "redirect",
    e.error = "error"
}
)(ff || (ff = {}));
function yx(e, t, n) {
    return n === void 0 && (n = "/"),
    xx(e, t, n, !1)
}
function xx(e, t, n, r) {
    let o = typeof t == "string" ? cl(t) : t
      , i = jm(o.pathname || "/", n);
    if (i == null)
        return null;
    let s = Nm(e);
    wx(s);
    let l = null;
    for (let a = 0; l == null && a < s.length; ++a) {
        let u = Ax(i);
        l = Rx(s[a], u, r)
    }
    return l
}
function Nm(e, t, n, r) {
    t === void 0 && (t = []),
    n === void 0 && (n = []),
    r === void 0 && (r = "");
    let o = (i, s, l) => {
        let a = {
            relativePath: l === void 0 ? i.path || "" : l,
            caseSensitive: i.caseSensitive === !0,
            childrenIndex: s,
            route: i
        };
        a.relativePath.startsWith("/") && (We(a.relativePath.startsWith(r), 'Absolute route path "' + a.relativePath + '" nested under path ' + ('"' + r + '" is not valid. An absolute child route path ') + "must start with the combined path of all its parent routes."),
        a.relativePath = a.relativePath.slice(r.length));
        let u = Ur([r, a.relativePath])
          , c = n.concat(a);
        i.children && i.children.length > 0 && (We(i.index !== !0, "Index routes must not have child routes. Please remove " + ('all child routes from route path "' + u + '".')),
        Nm(i.children, t, c, u)),
        !(i.path == null && !i.index) && t.push({
            path: u,
            score: Px(u, i.index),
            routesMeta: c
        })
    }
    ;
    return e.forEach( (i, s) => {
        var l;
        if (i.path === "" || !((l = i.path) != null && l.includes("?")))
            o(i, s);
        else
            for (let a of Rm(i.path))
                o(i, s, a)
    }
    ),
    t
}
function Rm(e) {
    let t = e.split("/");
    if (t.length === 0)
        return [];
    let[n,...r] = t
      , o = n.endsWith("?")
      , i = n.replace(/\?$/, "");
    if (r.length === 0)
        return o ? [i, ""] : [i];
    let s = Rm(r.join("/"))
      , l = [];
    return l.push(...s.map(a => a === "" ? i : [i, a].join("/"))),
    o && l.push(...s),
    l.map(a => e.startsWith("/") && a === "" ? "/" : a)
}
function wx(e) {
    e.sort( (t, n) => t.score !== n.score ? n.score - t.score : Nx(t.routesMeta.map(r => r.childrenIndex), n.routesMeta.map(r => r.childrenIndex)))
}
const Sx = /^:[\w-]+$/
  , Ex = 3
  , Cx = 2
  , bx = 1
  , kx = 10
  , Tx = -2
  , pf = e => e === "*";
function Px(e, t) {
    let n = e.split("/")
      , r = n.length;
    return n.some(pf) && (r += Tx),
    t && (r += Cx),
    n.filter(o => !pf(o)).reduce( (o, i) => o + (Sx.test(i) ? Ex : i === "" ? bx : kx), r)
}
function Nx(e, t) {
    return e.length === t.length && e.slice(0, -1).every( (r, o) => r === t[o]) ? e[e.length - 1] - t[t.length - 1] : 0
}
function Rx(e, t, n) {
    let {routesMeta: r} = e
      , o = {}
      , i = "/"
      , s = [];
    for (let l = 0; l < r.length; ++l) {
        let a = r[l]
          , u = l === r.length - 1
          , c = i === "/" ? t : t.slice(i.length) || "/"
          , f = hf({
            path: a.relativePath,
            caseSensitive: a.caseSensitive,
            end: u
        }, c)
          , h = a.route;
        if (!f && u && n && !r[r.length - 1].route.index && (f = hf({
            path: a.relativePath,
            caseSensitive: a.caseSensitive,
            end: !1
        }, c)),
        !f)
            return null;
        Object.assign(o, f.params),
        s.push({
            params: o,
            pathname: Ur([i, f.pathname]),
            pathnameBase: Ox(Ur([i, f.pathnameBase])),
            route: h
        }),
        f.pathnameBase !== "/" && (i = Ur([i, f.pathnameBase]))
    }
    return s
}
function hf(e, t) {
    typeof e == "string" && (e = {
        path: e,
        caseSensitive: !1,
        end: !0
    });
    let[n,r] = jx(e.path, e.caseSensitive, e.end)
      , o = t.match(n);
    if (!o)
        return null;
    let i = o[0]
      , s = i.replace(/(.)\/+$/, "$1")
      , l = o.slice(1);
    return {
        params: r.reduce( (u, c, f) => {
            let {paramName: h, isOptional: d} = c;
            if (h === "*") {
                let y = l[f] || "";
                s = i.slice(0, i.length - y.length).replace(/(.)\/+$/, "$1")
            }
            const w = l[f];
            return d && !w ? u[h] = void 0 : u[h] = (w || "").replace(/%2F/g, "/"),
            u
        }
        , {}),
        pathname: i,
        pathnameBase: s,
        pattern: e
    }
}
function jx(e, t, n) {
    t === void 0 && (t = !1),
    n === void 0 && (n = !0),
    Tm(e === "*" || !e.endsWith("*") || e.endsWith("/*"), 'Route path "' + e + '" will be treated as if it were ' + ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') + "always follow a `/` in the pattern. To get rid of this warning, " + ('please change the route path to "' + e.replace(/\*$/, "/*") + '".'));
    let r = []
      , o = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (s, l, a) => (r.push({
        paramName: l,
        isOptional: a != null
    }),
    a ? "/?([^\\/]+)?" : "/([^\\/]+)"));
    return e.endsWith("*") ? (r.push({
        paramName: "*"
    }),
    o += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : n ? o += "\\/*$" : e !== "" && e !== "/" && (o += "(?:(?=\\/|$))"),
    [new RegExp(o,t ? void 0 : "i"), r]
}
function Ax(e) {
    try {
        return e.split("/").map(t => decodeURIComponent(t).replace(/\//g, "%2F")).join("/")
    } catch (t) {
        return Tm(!1, 'The URL path "' + e + '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' + ("encoding (" + t + ").")),
        e
    }
}
function jm(e, t) {
    if (t === "/")
        return e;
    if (!e.toLowerCase().startsWith(t.toLowerCase()))
        return null;
    let n = t.endsWith("/") ? t.length - 1 : t.length
      , r = e.charAt(n);
    return r && r !== "/" ? null : e.slice(n) || "/"
}
const Ur = e => e.join("/").replace(/\/\/+/g, "/")
  , Ox = e => e.replace(/\/+$/, "").replace(/^\/*/, "/");
function _x(e) {
    return e != null && typeof e.status == "number" && typeof e.statusText == "string" && typeof e.internal == "boolean" && "data"in e
}
const Am = ["post", "put", "patch", "delete"];
new Set(Am);
const Mx = ["get", ...Am];
new Set(Mx);
/**
 * React Router v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function $s() {
    return $s = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    $s.apply(this, arguments)
}
const Lx = S.createContext(null)
  , Dx = S.createContext(null)
  , Om = S.createContext(null)
  , dl = S.createContext(null)
  , fl = S.createContext({
    outlet: null,
    matches: [],
    isDataRoute: !1
})
  , _m = S.createContext(null);
function Ec() {
    return S.useContext(dl) != null
}
function Mm() {
    return Ec() || We(!1),
    S.useContext(dl).location
}
function Ix(e, t) {
    return Fx(e, t)
}
function Fx(e, t, n, r) {
    Ec() || We(!1);
    let {navigator: o} = S.useContext(Om)
      , {matches: i} = S.useContext(fl)
      , s = i[i.length - 1]
      , l = s ? s.params : {};
    s && s.pathname;
    let a = s ? s.pathnameBase : "/";
    s && s.route;
    let u = Mm(), c;
    if (t) {
        var f;
        let x = typeof t == "string" ? cl(t) : t;
        a === "/" || (f = x.pathname) != null && f.startsWith(a) || We(!1),
        c = x
    } else
        c = u;
    let h = c.pathname || "/"
      , d = h;
    if (a !== "/") {
        let x = a.replace(/^\//, "").split("/");
        d = "/" + h.replace(/^\//, "").split("/").slice(x.length).join("/")
    }
    let w = yx(e, {
        pathname: d
    })
      , y = Hx(w && w.map(x => Object.assign({}, x, {
        params: Object.assign({}, l, x.params),
        pathname: Ur([a, o.encodeLocation ? o.encodeLocation(x.pathname).pathname : x.pathname]),
        pathnameBase: x.pathnameBase === "/" ? a : Ur([a, o.encodeLocation ? o.encodeLocation(x.pathnameBase).pathname : x.pathnameBase])
    })), i, n, r);
    return t && y ? S.createElement(dl.Provider, {
        value: {
            location: $s({
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default"
            }, c),
            navigationType: Tn.Pop
        }
    }, y) : y
}
function zx() {
    let e = Kx()
      , t = _x(e) ? e.status + " " + e.statusText : e instanceof Error ? e.message : JSON.stringify(e)
      , n = e instanceof Error ? e.stack : null
      , o = {
        padding: "0.5rem",
        backgroundColor: "rgba(200,200,200, 0.5)"
    };
    return S.createElement(S.Fragment, null, S.createElement("h2", null, "Unexpected Application Error!"), S.createElement("h3", {
        style: {
            fontStyle: "italic"
        }
    }, t), n ? S.createElement("pre", {
        style: o
    }, n) : null, null)
}
const $x = S.createElement(zx, null);
class Bx extends S.Component {
    constructor(t) {
        super(t),
        this.state = {
            location: t.location,
            revalidation: t.revalidation,
            error: t.error
        }
    }
    static getDerivedStateFromError(t) {
        return {
            error: t
        }
    }
    static getDerivedStateFromProps(t, n) {
        return n.location !== t.location || n.revalidation !== "idle" && t.revalidation === "idle" ? {
            error: t.error,
            location: t.location,
            revalidation: t.revalidation
        } : {
            error: t.error !== void 0 ? t.error : n.error,
            location: n.location,
            revalidation: t.revalidation || n.revalidation
        }
    }
    componentDidCatch(t, n) {
        console.error("React Router caught the following error during render", t, n)
    }
    render() {
        return this.state.error !== void 0 ? S.createElement(fl.Provider, {
            value: this.props.routeContext
        }, S.createElement(_m.Provider, {
            value: this.state.error,
            children: this.props.component
        })) : this.props.children
    }
}
function Ux(e) {
    let {routeContext: t, match: n, children: r} = e
      , o = S.useContext(Lx);
    return o && o.static && o.staticContext && (n.route.errorElement || n.route.ErrorBoundary) && (o.staticContext._deepestRenderedBoundaryId = n.route.id),
    S.createElement(fl.Provider, {
        value: t
    }, r)
}
function Hx(e, t, n, r) {
    var o;
    if (t === void 0 && (t = []),
    n === void 0 && (n = null),
    r === void 0 && (r = null),
    e == null) {
        var i;
        if (!n)
            return null;
        if (n.errors)
            e = n.matches;
        else if ((i = r) != null && i.v7_partialHydration && t.length === 0 && !n.initialized && n.matches.length > 0)
            e = n.matches;
        else
            return null
    }
    let s = e
      , l = (o = n) == null ? void 0 : o.errors;
    if (l != null) {
        let c = s.findIndex(f => f.route.id && (l == null ? void 0 : l[f.route.id]) !== void 0);
        c >= 0 || We(!1),
        s = s.slice(0, Math.min(s.length, c + 1))
    }
    let a = !1
      , u = -1;
    if (n && r && r.v7_partialHydration)
        for (let c = 0; c < s.length; c++) {
            let f = s[c];
            if ((f.route.HydrateFallback || f.route.hydrateFallbackElement) && (u = c),
            f.route.id) {
                let {loaderData: h, errors: d} = n
                  , w = f.route.loader && h[f.route.id] === void 0 && (!d || d[f.route.id] === void 0);
                if (f.route.lazy || w) {
                    a = !0,
                    u >= 0 ? s = s.slice(0, u + 1) : s = [s[0]];
                    break
                }
            }
        }
    return s.reduceRight( (c, f, h) => {
        let d, w = !1, y = null, x = null;
        n && (d = l && f.route.id ? l[f.route.id] : void 0,
        y = f.route.errorElement || $x,
        a && (u < 0 && h === 0 ? (w = !0,
        x = null) : u === h && (w = !0,
        x = f.route.hydrateFallbackElement || null)));
        let g = t.concat(s.slice(0, h + 1))
          , p = () => {
            let v;
            return d ? v = y : w ? v = x : f.route.Component ? v = S.createElement(f.route.Component, null) : f.route.element ? v = f.route.element : v = c,
            S.createElement(Ux, {
                match: f,
                routeContext: {
                    outlet: c,
                    matches: g,
                    isDataRoute: n != null
                },
                children: v
            })
        }
        ;
        return n && (f.route.ErrorBoundary || f.route.errorElement || h === 0) ? S.createElement(Bx, {
            location: n.location,
            revalidation: n.revalidation,
            component: y,
            error: d,
            children: p(),
            routeContext: {
                outlet: null,
                matches: g,
                isDataRoute: !0
            }
        }) : p()
    }
    , null)
}
var su = function(e) {
    return e.UseBlocker = "useBlocker",
    e.UseLoaderData = "useLoaderData",
    e.UseActionData = "useActionData",
    e.UseRouteError = "useRouteError",
    e.UseNavigation = "useNavigation",
    e.UseRouteLoaderData = "useRouteLoaderData",
    e.UseMatches = "useMatches",
    e.UseRevalidator = "useRevalidator",
    e.UseNavigateStable = "useNavigate",
    e.UseRouteId = "useRouteId",
    e
}(su || {});
function Vx(e) {
    let t = S.useContext(Dx);
    return t || We(!1),
    t
}
function Wx(e) {
    let t = S.useContext(fl);
    return t || We(!1),
    t
}
function Qx(e) {
    let t = Wx()
      , n = t.matches[t.matches.length - 1];
    return n.route.id || We(!1),
    n.route.id
}
function Kx() {
    var e;
    let t = S.useContext(_m)
      , n = Vx(su.UseRouteError)
      , r = Qx(su.UseRouteError);
    return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[r]
}
function Yx(e, t) {
    e == null || e.v7_startTransition,
    e == null || e.v7_relativeSplatPath
}
function lu(e) {
    We(!1)
}
function Gx(e) {
    let {basename: t="/", children: n=null, location: r, navigationType: o=Tn.Pop, navigator: i, static: s=!1, future: l} = e;
    Ec() && We(!1);
    let a = t.replace(/^\/*/, "/")
      , u = S.useMemo( () => ({
        basename: a,
        navigator: i,
        static: s,
        future: $s({
            v7_relativeSplatPath: !1
        }, l)
    }), [a, l, i, s]);
    typeof r == "string" && (r = cl(r));
    let {pathname: c="/", search: f="", hash: h="", state: d=null, key: w="default"} = r
      , y = S.useMemo( () => {
        let x = jm(c, a);
        return x == null ? null : {
            location: {
                pathname: x,
                search: f,
                hash: h,
                state: d,
                key: w
            },
            navigationType: o
        }
    }
    , [a, c, f, h, d, w, o]);
    return y == null ? null : S.createElement(Om.Provider, {
        value: u
    }, S.createElement(dl.Provider, {
        children: n,
        value: y
    }))
}
function qx(e) {
    let {children: t, location: n} = e;
    return Ix(au(t), n)
}
new Promise( () => {}
);
function au(e, t) {
    t === void 0 && (t = []);
    let n = [];
    return S.Children.forEach(e, (r, o) => {
        if (!S.isValidElement(r))
            return;
        let i = [...t, o];
        if (r.type === S.Fragment) {
            n.push.apply(n, au(r.props.children, i));
            return
        }
        r.type !== lu && We(!1),
        !r.props.index || !r.props.children || We(!1);
        let s = {
            id: r.props.id || i.join("-"),
            caseSensitive: r.props.caseSensitive,
            element: r.props.element,
            Component: r.props.Component,
            index: r.props.index,
            path: r.props.path,
            loader: r.props.loader,
            action: r.props.action,
            errorElement: r.props.errorElement,
            ErrorBoundary: r.props.ErrorBoundary,
            hasErrorBoundary: r.props.ErrorBoundary != null || r.props.errorElement != null,
            shouldRevalidate: r.props.shouldRevalidate,
            handle: r.props.handle,
            lazy: r.props.lazy
        };
        r.props.children && (s.children = au(r.props.children, i)),
        n.push(s)
    }
    ),
    n
}
/**
 * React Router DOM v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
const Xx = "6";
try {
    window.__reactRouterVersion = Xx
} catch {}
const Zx = "startTransition"
  , mf = hp[Zx];
function Jx(e) {
    let {basename: t, children: n, future: r, window: o} = e
      , i = S.useRef();
    i.current == null && (i.current = mx({
        window: o,
        v5Compat: !0
    }));
    let s = i.current
      , [l,a] = S.useState({
        action: s.action,
        location: s.location
    })
      , {v7_startTransition: u} = r || {}
      , c = S.useCallback(f => {
        u && mf ? mf( () => a(f)) : a(f)
    }
    , [a, u]);
    return S.useLayoutEffect( () => s.listen(c), [s, c]),
    S.useEffect( () => Yx(r), [r]),
    S.createElement(Gx, {
        basename: t,
        children: n,
        location: l.location,
        navigationType: l.action,
        navigator: s,
        future: r
    })
}
var gf;
(function(e) {
    e.UseScrollRestoration = "useScrollRestoration",
    e.UseSubmit = "useSubmit",
    e.UseSubmitFetcher = "useSubmitFetcher",
    e.UseFetcher = "useFetcher",
    e.useViewTransitionState = "useViewTransitionState"
}
)(gf || (gf = {}));
var vf;
(function(e) {
    e.UseFetcher = "useFetcher",
    e.UseFetchers = "useFetchers",
    e.UseScrollRestoration = "useScrollRestoration"
}
)(vf || (vf = {}));
var e1 = typeof Element < "u"
  , t1 = typeof Map == "function"
  , n1 = typeof Set == "function"
  , r1 = typeof ArrayBuffer == "function" && !!ArrayBuffer.isView;
function as(e, t) {
    if (e === t)
        return !0;
    if (e && t && typeof e == "object" && typeof t == "object") {
        if (e.constructor !== t.constructor)
            return !1;
        var n, r, o;
        if (Array.isArray(e)) {
            if (n = e.length,
            n != t.length)
                return !1;
            for (r = n; r-- !== 0; )
                if (!as(e[r], t[r]))
                    return !1;
            return !0
        }
        var i;
        if (t1 && e instanceof Map && t instanceof Map) {
            if (e.size !== t.size)
                return !1;
            for (i = e.entries(); !(r = i.next()).done; )
                if (!t.has(r.value[0]))
                    return !1;
            for (i = e.entries(); !(r = i.next()).done; )
                if (!as(r.value[1], t.get(r.value[0])))
                    return !1;
            return !0
        }
        if (n1 && e instanceof Set && t instanceof Set) {
            if (e.size !== t.size)
                return !1;
            for (i = e.entries(); !(r = i.next()).done; )
                if (!t.has(r.value[0]))
                    return !1;
            return !0
        }
        if (r1 && ArrayBuffer.isView(e) && ArrayBuffer.isView(t)) {
            if (n = e.length,
            n != t.length)
                return !1;
            for (r = n; r-- !== 0; )
                if (e[r] !== t[r])
                    return !1;
            return !0
        }
        if (e.constructor === RegExp)
            return e.source === t.source && e.flags === t.flags;
        if (e.valueOf !== Object.prototype.valueOf && typeof e.valueOf == "function" && typeof t.valueOf == "function")
            return e.valueOf() === t.valueOf();
        if (e.toString !== Object.prototype.toString && typeof e.toString == "function" && typeof t.toString == "function")
            return e.toString() === t.toString();
        if (o = Object.keys(e),
        n = o.length,
        n !== Object.keys(t).length)
            return !1;
        for (r = n; r-- !== 0; )
            if (!Object.prototype.hasOwnProperty.call(t, o[r]))
                return !1;
        if (e1 && e instanceof Element)
            return !1;
        for (r = n; r-- !== 0; )
            if (!((o[r] === "_owner" || o[r] === "__v" || o[r] === "__o") && e.$$typeof) && !as(e[o[r]], t[o[r]]))
                return !1;
        return !0
    }
    return e !== e && t !== t
}
var o1 = function(t, n) {
    try {
        return as(t, n)
    } catch (r) {
        if ((r.message || "").match(/stack|recursion/i))
            return console.warn("react-fast-compare cannot handle circular refs"),
            !1;
        throw r
    }
};
const i1 = hi(o1);
var s1 = function(e, t, n, r, o, i, s, l) {
    if (!e) {
        var a;
        if (t === void 0)
            a = new Error("Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.");
        else {
            var u = [n, r, o, i, s, l]
              , c = 0;
            a = new Error(t.replace(/%s/g, function() {
                return u[c++]
            })),
            a.name = "Invariant Violation"
        }
        throw a.framesToPop = 1,
        a
    }
}
  , l1 = s1;
const yf = hi(l1);
var a1 = function(t, n, r, o) {
    var i = r ? r.call(o, t, n) : void 0;
    if (i !== void 0)
        return !!i;
    if (t === n)
        return !0;
    if (typeof t != "object" || !t || typeof n != "object" || !n)
        return !1;
    var s = Object.keys(t)
      , l = Object.keys(n);
    if (s.length !== l.length)
        return !1;
    for (var a = Object.prototype.hasOwnProperty.bind(n), u = 0; u < s.length; u++) {
        var c = s[u];
        if (!a(c))
            return !1;
        var f = t[c]
          , h = n[c];
        if (i = r ? r.call(o, f, h, c) : void 0,
        i === !1 || i === void 0 && f !== h)
            return !1
    }
    return !0
};
const u1 = hi(a1);
var Lm = (e => (e.BASE = "base",
e.BODY = "body",
e.HEAD = "head",
e.HTML = "html",
e.LINK = "link",
e.META = "meta",
e.NOSCRIPT = "noscript",
e.SCRIPT = "script",
e.STYLE = "style",
e.TITLE = "title",
e.FRAGMENT = "Symbol(react.fragment)",
e))(Lm || {}), ea = {
    link: {
        rel: ["amphtml", "canonical", "alternate"]
    },
    script: {
        type: ["application/ld+json"]
    },
    meta: {
        charset: "",
        name: ["generator", "robots", "description"],
        property: ["og:type", "og:title", "og:url", "og:image", "og:image:alt", "og:description", "twitter:url", "twitter:title", "twitter:description", "twitter:image", "twitter:image:alt", "twitter:card", "twitter:site"]
    }
}, xf = Object.values(Lm), pl = {
    accesskey: "accessKey",
    charset: "charSet",
    class: "className",
    contenteditable: "contentEditable",
    contextmenu: "contextMenu",
    "http-equiv": "httpEquiv",
    itemprop: "itemProp",
    tabindex: "tabIndex"
}, Dm = Object.entries(pl).reduce( (e, [t,n]) => (e[n] = t,
e), {}), wt = "data-rh", Hr = {
    DEFAULT_TITLE: "defaultTitle",
    DEFER: "defer",
    ENCODE_SPECIAL_CHARACTERS: "encodeSpecialCharacters",
    ON_CHANGE_CLIENT_STATE: "onChangeClientState",
    TITLE_TEMPLATE: "titleTemplate",
    PRIORITIZE_SEO_TAGS: "prioritizeSeoTags"
}, Vr = (e, t) => {
    for (let n = e.length - 1; n >= 0; n -= 1) {
        const r = e[n];
        if (Object.prototype.hasOwnProperty.call(r, t))
            return r[t]
    }
    return null
}
, c1 = e => {
    let t = Vr(e, "title");
    const n = Vr(e, Hr.TITLE_TEMPLATE);
    if (Array.isArray(t) && (t = t.join("")),
    n && t)
        return n.replace(/%s/g, () => t);
    const r = Vr(e, Hr.DEFAULT_TITLE);
    return t || r || void 0
}
, d1 = e => Vr(e, Hr.ON_CHANGE_CLIENT_STATE) || ( () => {}
), ta = (e, t) => t.filter(n => typeof n[e] < "u").map(n => n[e]).reduce( (n, r) => ({
    ...n,
    ...r
}), {}), f1 = (e, t) => t.filter(n => typeof n.base < "u").map(n => n.base).reverse().reduce( (n, r) => {
    if (!n.length) {
        const o = Object.keys(r);
        for (let i = 0; i < o.length; i += 1) {
            const l = o[i].toLowerCase();
            if (e.indexOf(l) !== -1 && r[l])
                return n.concat(r)
        }
    }
    return n
}
, []), p1 = e => console && typeof console.warn == "function" && console.warn(e), Po = (e, t, n) => {
    const r = {};
    return n.filter(o => Array.isArray(o[e]) ? !0 : (typeof o[e] < "u" && p1(`Helmet: ${e} should be of type "Array". Instead found type "${typeof o[e]}"`),
    !1)).map(o => o[e]).reverse().reduce( (o, i) => {
        const s = {};
        i.filter(a => {
            let u;
            const c = Object.keys(a);
            for (let h = 0; h < c.length; h += 1) {
                const d = c[h]
                  , w = d.toLowerCase();
                t.indexOf(w) !== -1 && !(u === "rel" && a[u].toLowerCase() === "canonical") && !(w === "rel" && a[w].toLowerCase() === "stylesheet") && (u = w),
                t.indexOf(d) !== -1 && (d === "innerHTML" || d === "cssText" || d === "itemprop") && (u = d)
            }
            if (!u || !a[u])
                return !1;
            const f = a[u].toLowerCase();
            return r[u] || (r[u] = {}),
            s[u] || (s[u] = {}),
            r[u][f] ? !1 : (s[u][f] = !0,
            !0)
        }
        ).reverse().forEach(a => o.push(a));
        const l = Object.keys(s);
        for (let a = 0; a < l.length; a += 1) {
            const u = l[a]
              , c = {
                ...r[u],
                ...s[u]
            };
            r[u] = c
        }
        return o
    }
    , []).reverse()
}
, h1 = (e, t) => {
    if (Array.isArray(e) && e.length) {
        for (let n = 0; n < e.length; n += 1)
            if (e[n][t])
                return !0
    }
    return !1
}
, m1 = e => ({
    baseTag: f1(["href"], e),
    bodyAttributes: ta("bodyAttributes", e),
    defer: Vr(e, Hr.DEFER),
    encode: Vr(e, Hr.ENCODE_SPECIAL_CHARACTERS),
    htmlAttributes: ta("htmlAttributes", e),
    linkTags: Po("link", ["rel", "href"], e),
    metaTags: Po("meta", ["name", "charset", "http-equiv", "property", "itemprop"], e),
    noscriptTags: Po("noscript", ["innerHTML"], e),
    onChangeClientState: d1(e),
    scriptTags: Po("script", ["src", "innerHTML"], e),
    styleTags: Po("style", ["cssText"], e),
    title: c1(e),
    titleAttributes: ta("titleAttributes", e),
    prioritizeSeoTags: h1(e, Hr.PRIORITIZE_SEO_TAGS)
}), Im = e => Array.isArray(e) ? e.join("") : e, g1 = (e, t) => {
    const n = Object.keys(e);
    for (let r = 0; r < n.length; r += 1)
        if (t[n[r]] && t[n[r]].includes(e[n[r]]))
            return !0;
    return !1
}
, na = (e, t) => Array.isArray(e) ? e.reduce( (n, r) => (g1(r, t) ? n.priority.push(r) : n.default.push(r),
n), {
    priority: [],
    default: []
}) : {
    default: e,
    priority: []
}, wf = (e, t) => ({
    ...e,
    [t]: void 0
}), v1 = ["noscript", "script", "style"], uu = (e, t=!0) => t === !1 ? String(e) : String(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;"), Fm = e => Object.keys(e).reduce( (t, n) => {
    const r = typeof e[n] < "u" ? `${n}="${e[n]}"` : `${n}`;
    return t ? `${t} ${r}` : r
}
, ""), y1 = (e, t, n, r) => {
    const o = Fm(n)
      , i = Im(t);
    return o ? `<${e} ${wt}="true" ${o}>${uu(i, r)}</${e}>` : `<${e} ${wt}="true">${uu(i, r)}</${e}>`
}
, x1 = (e, t, n=!0) => t.reduce( (r, o) => {
    const i = o
      , s = Object.keys(i).filter(u => !(u === "innerHTML" || u === "cssText")).reduce( (u, c) => {
        const f = typeof i[c] > "u" ? c : `${c}="${uu(i[c], n)}"`;
        return u ? `${u} ${f}` : f
    }
    , "")
      , l = i.innerHTML || i.cssText || ""
      , a = v1.indexOf(e) === -1;
    return `${r}<${e} ${wt}="true" ${s}${a ? "/>" : `>${l}</${e}>`}`
}
, ""), zm = (e, t={}) => Object.keys(e).reduce( (n, r) => {
    const o = pl[r];
    return n[o || r] = e[r],
    n
}
, t), w1 = (e, t, n) => {
    const r = {
        key: t,
        [wt]: !0
    }
      , o = zm(n, r);
    return [N.createElement("title", o, t)]
}
, us = (e, t) => t.map( (n, r) => {
    const o = {
        key: r,
        [wt]: !0
    };
    return Object.keys(n).forEach(i => {
        const l = pl[i] || i;
        if (l === "innerHTML" || l === "cssText") {
            const a = n.innerHTML || n.cssText;
            o.dangerouslySetInnerHTML = {
                __html: a
            }
        } else
            o[l] = n[i]
    }
    ),
    N.createElement(e, o)
}
), tt = (e, t, n=!0) => {
    switch (e) {
    case "title":
        return {
            toComponent: () => w1(e, t.title, t.titleAttributes),
            toString: () => y1(e, t.title, t.titleAttributes, n)
        };
    case "bodyAttributes":
    case "htmlAttributes":
        return {
            toComponent: () => zm(t),
            toString: () => Fm(t)
        };
    default:
        return {
            toComponent: () => us(e, t),
            toString: () => x1(e, t, n)
        }
    }
}
, S1 = ({metaTags: e, linkTags: t, scriptTags: n, encode: r}) => {
    const o = na(e, ea.meta)
      , i = na(t, ea.link)
      , s = na(n, ea.script);
    return {
        priorityMethods: {
            toComponent: () => [...us("meta", o.priority), ...us("link", i.priority), ...us("script", s.priority)],
            toString: () => `${tt("meta", o.priority, r)} ${tt("link", i.priority, r)} ${tt("script", s.priority, r)}`
        },
        metaTags: o.default,
        linkTags: i.default,
        scriptTags: s.default
    }
}
, E1 = e => {
    const {baseTag: t, bodyAttributes: n, encode: r=!0, htmlAttributes: o, noscriptTags: i, styleTags: s, title: l="", titleAttributes: a, prioritizeSeoTags: u} = e;
    let {linkTags: c, metaTags: f, scriptTags: h} = e
      , d = {
        toComponent: () => [],
        toString: () => ""
    };
    return u && ({priorityMethods: d, linkTags: c, metaTags: f, scriptTags: h} = S1(e)),
    {
        priority: d,
        base: tt("base", t, r),
        bodyAttributes: tt("bodyAttributes", n, r),
        htmlAttributes: tt("htmlAttributes", o, r),
        link: tt("link", c, r),
        meta: tt("meta", f, r),
        noscript: tt("noscript", i, r),
        script: tt("script", h, r),
        style: tt("style", s, r),
        title: tt("title", {
            title: l,
            titleAttributes: a
        }, r)
    }
}
, cu = E1, Wi = [], Cc = !!(typeof window < "u" && window.document && window.document.createElement), du = class {
    constructor(e, t) {
        $t(this, "instances", []);
        $t(this, "canUseDOM", Cc);
        $t(this, "context");
        $t(this, "value", {
            setHelmet: e => {
                this.context.helmet = e
            }
            ,
            helmetInstances: {
                get: () => this.canUseDOM ? Wi : this.instances,
                add: e => {
                    (this.canUseDOM ? Wi : this.instances).push(e)
                }
                ,
                remove: e => {
                    const t = (this.canUseDOM ? Wi : this.instances).indexOf(e);
                    (this.canUseDOM ? Wi : this.instances).splice(t, 1)
                }
            }
        });
        this.context = e,
        this.canUseDOM = t || !1,
        t || (e.helmet = cu({
            baseTag: [],
            bodyAttributes: {},
            encodeSpecialCharacters: !0,
            htmlAttributes: {},
            linkTags: [],
            metaTags: [],
            noscriptTags: [],
            scriptTags: [],
            styleTags: [],
            title: "",
            titleAttributes: {}
        }))
    }
}
, C1 = parseInt(N.version.split(".")[0], 10), fu = C1 >= 19, b1 = {}, $m = N.createContext(b1), ir, Bm = (ir = class extends S.Component {
    constructor(n) {
        super(n);
        $t(this, "helmetData");
        fu ? this.helmetData = null : this.helmetData = new du(this.props.context || {},ir.canUseDOM)
    }
    render() {
        return fu ? N.createElement(N.Fragment, null, this.props.children) : N.createElement($m.Provider, {
            value: this.helmetData.value
        }, this.props.children)
    }
}
,
$t(ir, "canUseDOM", Cc),
ir), Cr = (e, t) => {
    const n = document.head || document.querySelector("head")
      , r = n.querySelectorAll(`${e}[${wt}]`)
      , o = [].slice.call(r)
      , i = [];
    let s;
    return t && t.length && t.forEach(l => {
        const a = document.createElement(e);
        for (const u in l)
            if (Object.prototype.hasOwnProperty.call(l, u))
                if (u === "innerHTML")
                    a.innerHTML = l.innerHTML;
                else if (u === "cssText") {
                    const c = l.cssText;
                    a.appendChild(document.createTextNode(c))
                } else {
                    const c = u
                      , f = typeof l[c] > "u" ? "" : l[c];
                    a.setAttribute(u, f)
                }
        a.setAttribute(wt, "true"),
        o.some( (u, c) => (s = c,
        a.isEqualNode(u))) ? o.splice(s, 1) : i.push(a)
    }
    ),
    o.forEach(l => {
        var a;
        return (a = l.parentNode) == null ? void 0 : a.removeChild(l)
    }
    ),
    i.forEach(l => n.appendChild(l)),
    {
        oldTags: o,
        newTags: i
    }
}
, pu = (e, t) => {
    const n = document.getElementsByTagName(e)[0];
    if (!n)
        return;
    const r = n.getAttribute(wt)
      , o = r ? r.split(",") : []
      , i = [...o]
      , s = Object.keys(t);
    for (const l of s) {
        const a = t[l] || "";
        n.getAttribute(l) !== a && n.setAttribute(l, a),
        o.indexOf(l) === -1 && o.push(l);
        const u = i.indexOf(l);
        u !== -1 && i.splice(u, 1)
    }
    for (let l = i.length - 1; l >= 0; l -= 1)
        n.removeAttribute(i[l]);
    o.length === i.length ? n.removeAttribute(wt) : n.getAttribute(wt) !== s.join(",") && n.setAttribute(wt, s.join(","))
}
, k1 = (e, t) => {
    typeof e < "u" && document.title !== e && (document.title = Im(e)),
    pu("title", t)
}
, Sf = (e, t) => {
    const {baseTag: n, bodyAttributes: r, htmlAttributes: o, linkTags: i, metaTags: s, noscriptTags: l, onChangeClientState: a, scriptTags: u, styleTags: c, title: f, titleAttributes: h} = e;
    pu("body", r),
    pu("html", o),
    k1(f, h);
    const d = {
        baseTag: Cr("base", n),
        linkTags: Cr("link", i),
        metaTags: Cr("meta", s),
        noscriptTags: Cr("noscript", l),
        scriptTags: Cr("script", u),
        styleTags: Cr("style", c)
    }
      , w = {}
      , y = {};
    Object.keys(d).forEach(x => {
        const {newTags: g, oldTags: p} = d[x];
        g.length && (w[x] = g),
        p.length && (y[x] = d[x].oldTags)
    }
    ),
    t && t(),
    a(e, w, y)
}
, No = null, T1 = e => {
    No && cancelAnimationFrame(No),
    e.defer ? No = requestAnimationFrame( () => {
        Sf(e, () => {
            No = null
        }
        )
    }
    ) : (Sf(e),
    No = null)
}
, P1 = T1, Ef = class extends S.Component {
    constructor() {
        super(...arguments);
        $t(this, "rendered", !1)
    }
    shouldComponentUpdate(t) {
        return !u1(t, this.props)
    }
    componentDidUpdate() {
        this.emitChange()
    }
    componentWillUnmount() {
        const {helmetInstances: t} = this.props.context;
        t.remove(this),
        this.emitChange()
    }
    emitChange() {
        const {helmetInstances: t, setHelmet: n} = this.props.context;
        let r = null;
        const o = m1(t.get().map(i => {
            const {context: s, ...l} = i.props;
            return l
        }
        ));
        Bm.canUseDOM ? P1(o) : cu && (r = cu(o)),
        n(r)
    }
    init() {
        if (this.rendered)
            return;
        this.rendered = !0;
        const {helmetInstances: t} = this.props.context;
        t.add(this),
        this.emitChange()
    }
    render() {
        return this.init(),
        null
    }
}
, cs = [], Cf = e => {
    const t = {};
    for (const n of Object.keys(e))
        t[Dm[n] || n] = e[n];
    return t
}
, Kn = e => {
    const t = {};
    for (const n of Object.keys(e)) {
        const r = pl[n];
        t[r || n] = e[n]
    }
    return t
}
, bf = (e, t) => {
    if (!Cc)
        return;
    const n = document.getElementsByTagName(e)[0];
    if (!n)
        return;
    const r = "data-rh-managed"
      , o = n.getAttribute(r)
      , i = o ? o.split(",") : []
      , s = Object.keys(t);
    for (const l of i)
        s.includes(l) || n.removeAttribute(l);
    for (const l of s) {
        const a = t[l];
        a == null || a === !1 ? n.removeAttribute(l) : a === !0 ? n.setAttribute(l, "") : n.setAttribute(l, String(a))
    }
    s.length > 0 ? n.setAttribute(r, s.join(",")) : n.removeAttribute(r)
}
, ra = () => {
    const e = {}
      , t = {};
    for (const n of cs) {
        const {htmlAttributes: r, bodyAttributes: o} = n.props;
        r && Object.assign(e, Cf(r)),
        o && Object.assign(t, Cf(o))
    }
    bf("html", e),
    bf("body", t)
}
, N1 = class extends S.Component {
    componentDidMount() {
        cs.push(this),
        ra()
    }
    componentDidUpdate() {
        ra()
    }
    componentWillUnmount() {
        const e = cs.indexOf(this);
        e !== -1 && cs.splice(e, 1),
        ra()
    }
    resolveTitle() {
        const {title: e, titleTemplate: t, defaultTitle: n} = this.props;
        return e && t ? t.replace(/%s/g, () => Array.isArray(e) ? e.join("") : e) : e || n || void 0
    }
    renderTitle() {
        const e = this.resolveTitle();
        if (e === void 0)
            return null;
        const t = this.props.titleAttributes || {};
        return N.createElement("title", Kn(t), e)
    }
    renderBase() {
        const {base: e} = this.props;
        return e ? N.createElement("base", Kn(e)) : null
    }
    renderMeta() {
        const {meta: e} = this.props;
        return !e || !Array.isArray(e) ? null : e.map( (t, n) => N.createElement("meta", {
            key: n,
            ...Kn(t)
        }))
    }
    renderLink() {
        const {link: e} = this.props;
        return !e || !Array.isArray(e) ? null : e.map( (t, n) => N.createElement("link", {
            key: n,
            ...Kn(t)
        }))
    }
    renderScript() {
        const {script: e} = this.props;
        return !e || !Array.isArray(e) ? null : e.map( (t, n) => {
            const {innerHTML: r, ...o} = t
              , i = Kn(o);
            return r && (i.dangerouslySetInnerHTML = {
                __html: r
            }),
            N.createElement("script", {
                key: n,
                ...i
            })
        }
        )
    }
    renderStyle() {
        const {style: e} = this.props;
        return !e || !Array.isArray(e) ? null : e.map( (t, n) => {
            const {cssText: r, ...o} = t
              , i = Kn(o);
            return r && (i.dangerouslySetInnerHTML = {
                __html: r
            }),
            N.createElement("style", {
                key: n,
                ...i
            })
        }
        )
    }
    renderNoscript() {
        const {noscript: e} = this.props;
        return !e || !Array.isArray(e) ? null : e.map( (t, n) => {
            const {innerHTML: r, ...o} = t
              , i = Kn(o);
            return r && (i.dangerouslySetInnerHTML = {
                __html: r
            }),
            N.createElement("noscript", {
                key: n,
                ...i
            })
        }
        )
    }
    render() {
        return N.createElement(N.Fragment, null, this.renderTitle(), this.renderBase(), this.renderMeta(), this.renderLink(), this.renderScript(), this.renderStyle(), this.renderNoscript())
    }
}
, ca, R1 = (ca = class extends S.Component {
    shouldComponentUpdate(e) {
        return !i1(wf(this.props, "helmetData"), wf(e, "helmetData"))
    }
    mapNestedChildrenToProps(e, t) {
        if (!t)
            return null;
        switch (e.type) {
        case "script":
        case "noscript":
            return {
                innerHTML: t
            };
        case "style":
            return {
                cssText: t
            };
        default:
            throw new Error(`<${e.type} /> elements are self-closing and can not contain children. Refer to our API for more information.`)
        }
    }
    flattenArrayTypeChildren(e, t, n, r) {
        return {
            ...t,
            [e.type]: [...t[e.type] || [], {
                ...n,
                ...this.mapNestedChildrenToProps(e, r)
            }]
        }
    }
    mapObjectTypeChildren(e, t, n, r) {
        switch (e.type) {
        case "title":
            return {
                ...t,
                [e.type]: r,
                titleAttributes: {
                    ...n
                }
            };
        case "body":
            return {
                ...t,
                bodyAttributes: {
                    ...n
                }
            };
        case "html":
            return {
                ...t,
                htmlAttributes: {
                    ...n
                }
            };
        default:
            return {
                ...t,
                [e.type]: {
                    ...n
                }
            }
        }
    }
    mapArrayTypeChildrenToProps(e, t) {
        let n = {
            ...t
        };
        return Object.keys(e).forEach(r => {
            n = {
                ...n,
                [r]: e[r]
            }
        }
        ),
        n
    }
    warnOnInvalidChildren(e, t) {
        return yf(xf.some(n => e.type === n), typeof e.type == "function" ? "You may be attempting to nest <Helmet> components within each other, which is not allowed. Refer to our API for more information." : `Only elements types ${xf.join(", ")} are allowed. Helmet does not support rendering <${e.type}> elements. Refer to our API for more information.`),
        yf(!t || typeof t == "string" || Array.isArray(t) && !t.some(n => typeof n != "string"), `Helmet expects a string as a child of <${e.type}>. Did you forget to wrap your children in braces? ( <${e.type}>{\`\`}</${e.type}> ) Refer to our API for more information.`),
        !0
    }
    mapChildrenToProps(e, t) {
        let n = {};
        return N.Children.forEach(e, r => {
            if (!r || !r.props)
                return;
            const {children: o, ...i} = r.props
              , s = Object.keys(i).reduce( (a, u) => (a[Dm[u] || u] = i[u],
            a), {});
            let {type: l} = r;
            switch (typeof l == "symbol" ? l = l.toString() : this.warnOnInvalidChildren(r, o),
            l) {
            case "Symbol(react.fragment)":
                t = this.mapChildrenToProps(o, t);
                break;
            case "link":
            case "meta":
            case "noscript":
            case "script":
            case "style":
                n = this.flattenArrayTypeChildren(r, n, s, o);
                break;
            default:
                t = this.mapObjectTypeChildren(r, t, s, o);
                break
            }
        }
        ),
        this.mapArrayTypeChildrenToProps(n, t)
    }
    render() {
        const {children: e, ...t} = this.props;
        let n = {
            ...t
        }
          , {helmetData: r} = t;
        if (e && (n = this.mapChildrenToProps(e, n)),
        r && !(r instanceof du)) {
            const o = r;
            r = new du(o.context,!0),
            delete n.helmetData
        }
        return fu ? N.createElement(N1, {
            ...n
        }) : r ? N.createElement(Ef, {
            ...n,
            context: r.value
        }) : N.createElement($m.Consumer, null, o => N.createElement(Ef, {
            ...n,
            context: o
        }))
    }
}
,
$t(ca, "defaultProps", {
    defer: !0,
    encodeSpecialCharacters: !0,
    prioritizeSeoTags: !1
}),
ca), kf = ["light", "dark"], j1 = "(prefers-color-scheme: dark)", A1 = S.createContext(void 0), O1 = {
    setTheme: e => {}
    ,
    themes: []
}, _1 = () => {
    var e;
    return (e = S.useContext(A1)) != null ? e : O1
}
;
S.memo( ({forcedTheme: e, storageKey: t, attribute: n, enableSystem: r, enableColorScheme: o, defaultTheme: i, value: s, attrs: l, nonce: a}) => {
    let u = i === "system"
      , c = n === "class" ? `var d=document.documentElement,c=d.classList;${`c.remove(${l.map(w => `'${w}'`).join(",")})`};` : `var d=document.documentElement,n='${n}',s='setAttribute';`
      , f = o ? kf.includes(i) && i ? `if(e==='light'||e==='dark'||!e)d.style.colorScheme=e||'${i}'` : "if(e==='light'||e==='dark')d.style.colorScheme=e" : ""
      , h = (w, y=!1, x=!0) => {
        let g = s ? s[w] : w
          , p = y ? w + "|| ''" : `'${g}'`
          , v = "";
        return o && x && !y && kf.includes(w) && (v += `d.style.colorScheme = '${w}';`),
        n === "class" ? y || g ? v += `c.add(${p})` : v += "null" : g && (v += `d[s](n,${p})`),
        v
    }
      , d = e ? `!function(){${c}${h(e)}}()` : r ? `!function(){try{${c}var e=localStorage.getItem('${t}');if('system'===e||(!e&&${u})){var t='${j1}',m=window.matchMedia(t);if(m.media!==t||m.matches){${h("dark")}}else{${h("light")}}}else if(e){${s ? `var x=${JSON.stringify(s)};` : ""}${h(s ? "x[e]" : "e", !0)}}${u ? "" : "else{" + h(i, !1, !1) + "}"}${f}}catch(e){}}()` : `!function(){try{${c}var e=localStorage.getItem('${t}');if(e){${s ? `var x=${JSON.stringify(s)};` : ""}${h(s ? "x[e]" : "e", !0)}}else{${h(i, !1, !1)};}${f}}catch(t){}}();`;
    return S.createElement("script", {
        nonce: a,
        dangerouslySetInnerHTML: {
            __html: d
        }
    })
}
);
var M1 = e => {
    switch (e) {
    case "success":
        return I1;
    case "info":
        return z1;
    case "warning":
        return F1;
    case "error":
        return $1;
    default:
        return null
    }
}
  , L1 = Array(12).fill(0)
  , D1 = ({visible: e, className: t}) => N.createElement("div", {
    className: ["sonner-loading-wrapper", t].filter(Boolean).join(" "),
    "data-visible": e
}, N.createElement("div", {
    className: "sonner-spinner"
}, L1.map( (n, r) => N.createElement("div", {
    className: "sonner-loading-bar",
    key: `spinner-bar-${r}`
}))))
  , I1 = N.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, N.createElement("path", {
    fillRule: "evenodd",
    d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
    clipRule: "evenodd"
}))
  , F1 = N.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    height: "20",
    width: "20"
}, N.createElement("path", {
    fillRule: "evenodd",
    d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
    clipRule: "evenodd"
}))
  , z1 = N.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, N.createElement("path", {
    fillRule: "evenodd",
    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
    clipRule: "evenodd"
}))
  , $1 = N.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, N.createElement("path", {
    fillRule: "evenodd",
    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
    clipRule: "evenodd"
}))
  , B1 = N.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
}, N.createElement("line", {
    x1: "18",
    y1: "6",
    x2: "6",
    y2: "18"
}), N.createElement("line", {
    x1: "6",
    y1: "6",
    x2: "18",
    y2: "18"
}))
  , U1 = () => {
    let[e,t] = N.useState(document.hidden);
    return N.useEffect( () => {
        let n = () => {
            t(document.hidden)
        }
        ;
        return document.addEventListener("visibilitychange", n),
        () => window.removeEventListener("visibilitychange", n)
    }
    , []),
    e
}
  , hu = 1
  , H1 = class {
    constructor() {
        this.subscribe = e => (this.subscribers.push(e),
        () => {
            let t = this.subscribers.indexOf(e);
            this.subscribers.splice(t, 1)
        }
        ),
        this.publish = e => {
            this.subscribers.forEach(t => t(e))
        }
        ,
        this.addToast = e => {
            this.publish(e),
            this.toasts = [...this.toasts, e]
        }
        ,
        this.create = e => {
            var t;
            let {message: n, ...r} = e
              , o = typeof (e == null ? void 0 : e.id) == "number" || ((t = e.id) == null ? void 0 : t.length) > 0 ? e.id : hu++
              , i = this.toasts.find(l => l.id === o)
              , s = e.dismissible === void 0 ? !0 : e.dismissible;
            return this.dismissedToasts.has(o) && this.dismissedToasts.delete(o),
            i ? this.toasts = this.toasts.map(l => l.id === o ? (this.publish({
                ...l,
                ...e,
                id: o,
                title: n
            }),
            {
                ...l,
                ...e,
                id: o,
                dismissible: s,
                title: n
            }) : l) : this.addToast({
                title: n,
                ...r,
                dismissible: s,
                id: o
            }),
            o
        }
        ,
        this.dismiss = e => (this.dismissedToasts.add(e),
        e || this.toasts.forEach(t => {
            this.subscribers.forEach(n => n({
                id: t.id,
                dismiss: !0
            }))
        }
        ),
        this.subscribers.forEach(t => t({
            id: e,
            dismiss: !0
        })),
        e),
        this.message = (e, t) => this.create({
            ...t,
            message: e
        }),
        this.error = (e, t) => this.create({
            ...t,
            message: e,
            type: "error"
        }),
        this.success = (e, t) => this.create({
            ...t,
            type: "success",
            message: e
        }),
        this.info = (e, t) => this.create({
            ...t,
            type: "info",
            message: e
        }),
        this.warning = (e, t) => this.create({
            ...t,
            type: "warning",
            message: e
        }),
        this.loading = (e, t) => this.create({
            ...t,
            type: "loading",
            message: e
        }),
        this.promise = (e, t) => {
            if (!t)
                return;
            let n;
            t.loading !== void 0 && (n = this.create({
                ...t,
                promise: e,
                type: "loading",
                message: t.loading,
                description: typeof t.description != "function" ? t.description : void 0
            }));
            let r = e instanceof Promise ? e : e(), o = n !== void 0, i, s = r.then(async a => {
                if (i = ["resolve", a],
                N.isValidElement(a))
                    o = !1,
                    this.create({
                        id: n,
                        type: "default",
                        message: a
                    });
                else if (W1(a) && !a.ok) {
                    o = !1;
                    let u = typeof t.error == "function" ? await t.error(`HTTP error! status: ${a.status}`) : t.error
                      , c = typeof t.description == "function" ? await t.description(`HTTP error! status: ${a.status}`) : t.description;
                    this.create({
                        id: n,
                        type: "error",
                        message: u,
                        description: c
                    })
                } else if (t.success !== void 0) {
                    o = !1;
                    let u = typeof t.success == "function" ? await t.success(a) : t.success
                      , c = typeof t.description == "function" ? await t.description(a) : t.description;
                    this.create({
                        id: n,
                        type: "success",
                        message: u,
                        description: c
                    })
                }
            }
            ).catch(async a => {
                if (i = ["reject", a],
                t.error !== void 0) {
                    o = !1;
                    let u = typeof t.error == "function" ? await t.error(a) : t.error
                      , c = typeof t.description == "function" ? await t.description(a) : t.description;
                    this.create({
                        id: n,
                        type: "error",
                        message: u,
                        description: c
                    })
                }
            }
            ).finally( () => {
                var a;
                o && (this.dismiss(n),
                n = void 0),
                (a = t.finally) == null || a.call(t)
            }
            ), l = () => new Promise( (a, u) => s.then( () => i[0] === "reject" ? u(i[1]) : a(i[1])).catch(u));
            return typeof n != "string" && typeof n != "number" ? {
                unwrap: l
            } : Object.assign(n, {
                unwrap: l
            })
        }
        ,
        this.custom = (e, t) => {
            let n = (t == null ? void 0 : t.id) || hu++;
            return this.create({
                jsx: e(n),
                id: n,
                ...t
            }),
            n
        }
        ,
        this.getActiveToasts = () => this.toasts.filter(e => !this.dismissedToasts.has(e.id)),
        this.subscribers = [],
        this.toasts = [],
        this.dismissedToasts = new Set
    }
}
  , ze = new H1
  , V1 = (e, t) => {
    let n = (t == null ? void 0 : t.id) || hu++;
    return ze.addToast({
        title: e,
        ...t,
        id: n
    }),
    n
}
  , W1 = e => e && typeof e == "object" && "ok"in e && typeof e.ok == "boolean" && "status"in e && typeof e.status == "number"
  , Q1 = V1
  , K1 = () => ze.toasts
  , Y1 = () => ze.getActiveToasts()
  , G1 = Object.assign(Q1, {
    success: ze.success,
    info: ze.info,
    warning: ze.warning,
    error: ze.error,
    custom: ze.custom,
    message: ze.message,
    promise: ze.promise,
    dismiss: ze.dismiss,
    loading: ze.loading
}, {
    getHistory: K1,
    getToasts: Y1
});
function q1(e, {insertAt: t}={}) {
    if (typeof document > "u")
        return;
    let n = document.head || document.getElementsByTagName("head")[0]
      , r = document.createElement("style");
    r.type = "text/css",
    t === "top" && n.firstChild ? n.insertBefore(r, n.firstChild) : n.appendChild(r),
    r.styleSheet ? r.styleSheet.cssText = e : r.appendChild(document.createTextNode(e))
}
q1(`:where(html[dir="ltr"]),:where([data-sonner-toaster][dir="ltr"]){--toast-icon-margin-start: -3px;--toast-icon-margin-end: 4px;--toast-svg-margin-start: -1px;--toast-svg-margin-end: 0px;--toast-button-margin-start: auto;--toast-button-margin-end: 0;--toast-close-button-start: 0;--toast-close-button-end: unset;--toast-close-button-transform: translate(-35%, -35%)}:where(html[dir="rtl"]),:where([data-sonner-toaster][dir="rtl"]){--toast-icon-margin-start: 4px;--toast-icon-margin-end: -3px;--toast-svg-margin-start: 0px;--toast-svg-margin-end: -1px;--toast-button-margin-start: 0;--toast-button-margin-end: auto;--toast-close-button-start: unset;--toast-close-button-end: 0;--toast-close-button-transform: translate(35%, -35%)}:where([data-sonner-toaster]){position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1: hsl(0, 0%, 99%);--gray2: hsl(0, 0%, 97.3%);--gray3: hsl(0, 0%, 95.1%);--gray4: hsl(0, 0%, 93%);--gray5: hsl(0, 0%, 90.9%);--gray6: hsl(0, 0%, 88.7%);--gray7: hsl(0, 0%, 85.8%);--gray8: hsl(0, 0%, 78%);--gray9: hsl(0, 0%, 56.1%);--gray10: hsl(0, 0%, 52.3%);--gray11: hsl(0, 0%, 43.5%);--gray12: hsl(0, 0%, 9%);--border-radius: 8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:none;z-index:999999999;transition:transform .4s ease}:where([data-sonner-toaster][data-lifted="true"]){transform:translateY(-10px)}@media (hover: none) and (pointer: coarse){:where([data-sonner-toaster][data-lifted="true"]){transform:none}}:where([data-sonner-toaster][data-x-position="right"]){right:var(--offset-right)}:where([data-sonner-toaster][data-x-position="left"]){left:var(--offset-left)}:where([data-sonner-toaster][data-x-position="center"]){left:50%;transform:translate(-50%)}:where([data-sonner-toaster][data-y-position="top"]){top:var(--offset-top)}:where([data-sonner-toaster][data-y-position="bottom"]){bottom:var(--offset-bottom)}:where([data-sonner-toast]){--y: translateY(100%);--lift-amount: calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);filter:blur(0);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:none;overflow-wrap:anywhere}:where([data-sonner-toast][data-styled="true"]){padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px #0000001a;width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}:where([data-sonner-toast]:focus-visible){box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast][data-y-position="top"]){top:0;--y: translateY(-100%);--lift: 1;--lift-amount: calc(1 * var(--gap))}:where([data-sonner-toast][data-y-position="bottom"]){bottom:0;--y: translateY(100%);--lift: -1;--lift-amount: calc(var(--lift) * var(--gap))}:where([data-sonner-toast]) :where([data-description]){font-weight:400;line-height:1.4;color:inherit}:where([data-sonner-toast]) :where([data-title]){font-weight:500;line-height:1.5;color:inherit}:where([data-sonner-toast]) :where([data-icon]){display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}:where([data-sonner-toast][data-promise="true"]) :where([data-icon])>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}:where([data-sonner-toast]) :where([data-icon])>*{flex-shrink:0}:where([data-sonner-toast]) :where([data-icon]) svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}:where([data-sonner-toast]) :where([data-content]){display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;cursor:pointer;outline:none;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}:where([data-sonner-toast]) :where([data-button]):focus-visible{box-shadow:0 0 0 2px #0006}:where([data-sonner-toast]) :where([data-button]):first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}:where([data-sonner-toast]) :where([data-cancel]){color:var(--normal-text);background:rgba(0,0,0,.08)}:where([data-sonner-toast][data-theme="dark"]) :where([data-cancel]){background:rgba(255,255,255,.3)}:where([data-sonner-toast]) :where([data-close-button]){position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast] [data-close-button]{background:var(--gray1)}:where([data-sonner-toast]) :where([data-close-button]):focus-visible{box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast]) :where([data-disabled="true"]){cursor:not-allowed}:where([data-sonner-toast]):hover :where([data-close-button]):hover{background:var(--gray2);border-color:var(--gray5)}:where([data-sonner-toast][data-swiping="true"]):before{content:"";position:absolute;left:-50%;right:-50%;height:100%;z-index:-1}:where([data-sonner-toast][data-y-position="top"][data-swiping="true"]):before{bottom:50%;transform:scaleY(3) translateY(50%)}:where([data-sonner-toast][data-y-position="bottom"][data-swiping="true"]):before{top:50%;transform:scaleY(3) translateY(-50%)}:where([data-sonner-toast][data-swiping="false"][data-removed="true"]):before{content:"";position:absolute;inset:0;transform:scaleY(2)}:where([data-sonner-toast]):after{content:"";position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}:where([data-sonner-toast][data-mounted="true"]){--y: translateY(0);opacity:1}:where([data-sonner-toast][data-expanded="false"][data-front="false"]){--scale: var(--toasts-before) * .05 + 1;--y: translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}:where([data-sonner-toast])>*{transition:opacity .4s}:where([data-sonner-toast][data-expanded="false"][data-front="false"][data-styled="true"])>*{opacity:0}:where([data-sonner-toast][data-visible="false"]){opacity:0;pointer-events:none}:where([data-sonner-toast][data-mounted="true"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}:where([data-sonner-toast][data-removed="true"][data-front="true"][data-swipe-out="false"]){--y: translateY(calc(var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="false"]){--y: translateY(40%);opacity:0;transition:transform .5s,opacity .2s}:where([data-sonner-toast][data-removed="true"][data-front="false"]):before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y, 0px)) translate(var(--swipe-amount-x, 0px));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width: 600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-theme=light]{--normal-bg: #fff;--normal-border: var(--gray4);--normal-text: var(--gray12);--success-bg: hsl(143, 85%, 96%);--success-border: hsl(145, 92%, 91%);--success-text: hsl(140, 100%, 27%);--info-bg: hsl(208, 100%, 97%);--info-border: hsl(221, 91%, 91%);--info-text: hsl(210, 92%, 45%);--warning-bg: hsl(49, 100%, 97%);--warning-border: hsl(49, 91%, 91%);--warning-text: hsl(31, 92%, 45%);--error-bg: hsl(359, 100%, 97%);--error-border: hsl(359, 100%, 94%);--error-text: hsl(360, 100%, 45%)}[data-sonner-toaster][data-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg: #fff;--normal-border: var(--gray3);--normal-text: var(--gray12)}[data-sonner-toaster][data-theme=dark]{--normal-bg: #000;--normal-bg-hover: hsl(0, 0%, 12%);--normal-border: hsl(0, 0%, 20%);--normal-border-hover: hsl(0, 0%, 25%);--normal-text: var(--gray1);--success-bg: hsl(150, 100%, 6%);--success-border: hsl(147, 100%, 12%);--success-text: hsl(150, 86%, 65%);--info-bg: hsl(215, 100%, 6%);--info-border: hsl(223, 100%, 12%);--info-text: hsl(216, 87%, 65%);--warning-bg: hsl(64, 100%, 6%);--warning-border: hsl(60, 100%, 12%);--warning-text: hsl(46, 87%, 65%);--error-bg: hsl(358, 76%, 10%);--error-border: hsl(357, 89%, 16%);--error-text: hsl(358, 100%, 81%)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success],[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info],[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning],[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error],[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size: 16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:nth-child(1){animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}to{opacity:.15}}@media (prefers-reduced-motion){[data-sonner-toast],[data-sonner-toast]>*,.sonner-loading-bar{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}
`);
function Qi(e) {
    return e.label !== void 0
}
var X1 = 3
  , Z1 = "32px"
  , J1 = "16px"
  , Tf = 4e3
  , ew = 356
  , tw = 14
  , nw = 20
  , rw = 200;
function pt(...e) {
    return e.filter(Boolean).join(" ")
}
function ow(e) {
    let[t,n] = e.split("-")
      , r = [];
    return t && r.push(t),
    n && r.push(n),
    r
}
var iw = e => {
    var t, n, r, o, i, s, l, a, u, c, f;
    let {invert: h, toast: d, unstyled: w, interacting: y, setHeights: x, visibleToasts: g, heights: p, index: v, toasts: E, expanded: C, removeToast: b, defaultRichColors: k, closeButton: j, style: _, cancelButtonStyle: O, actionButtonStyle: z, className: I="", descriptionClassName: Q="", duration: M, position: G, gap: $, loadingIcon: H, expandByDefault: P, classNames: R, icons: L, closeButtonAriaLabel: V="Close toast", pauseWhenPageIsHidden: F} = e
      , [K,q] = N.useState(null)
      , [he,be] = N.useState(null)
      , [J,gr] = N.useState(!1)
      , [rn,Vn] = N.useState(!1)
      , [on,vr] = N.useState(!1)
      , [sn,Ci] = N.useState(!1)
      , [El,bi] = N.useState(!1)
      , [Cl,vo] = N.useState(0)
      , [yr,Bc] = N.useState(0)
      , yo = N.useRef(d.duration || M || Tf)
      , Uc = N.useRef(null)
      , Wn = N.useRef(null)
      , lv = v === 0
      , av = v + 1 <= g
      , et = d.type
      , xr = d.dismissible !== !1
      , uv = d.className || ""
      , cv = d.descriptionClassName || ""
      , ki = N.useMemo( () => p.findIndex(B => B.toastId === d.id) || 0, [p, d.id])
      , dv = N.useMemo( () => {
        var B;
        return (B = d.closeButton) != null ? B : j
    }
    , [d.closeButton, j])
      , Hc = N.useMemo( () => d.duration || M || Tf, [d.duration, M])
      , bl = N.useRef(0)
      , wr = N.useRef(0)
      , Vc = N.useRef(0)
      , Sr = N.useRef(null)
      , [fv,pv] = G.split("-")
      , Wc = N.useMemo( () => p.reduce( (B, te, se) => se >= ki ? B : B + te.height, 0), [p, ki])
      , Qc = U1()
      , hv = d.invert || h
      , kl = et === "loading";
    wr.current = N.useMemo( () => ki * $ + Wc, [ki, Wc]),
    N.useEffect( () => {
        yo.current = Hc
    }
    , [Hc]),
    N.useEffect( () => {
        gr(!0)
    }
    , []),
    N.useEffect( () => {
        let B = Wn.current;
        if (B) {
            let te = B.getBoundingClientRect().height;
            return Bc(te),
            x(se => [{
                toastId: d.id,
                height: te,
                position: d.position
            }, ...se]),
            () => x(se => se.filter(ut => ut.toastId !== d.id))
        }
    }
    , [x, d.id]),
    N.useLayoutEffect( () => {
        if (!J)
            return;
        let B = Wn.current
          , te = B.style.height;
        B.style.height = "auto";
        let se = B.getBoundingClientRect().height;
        B.style.height = te,
        Bc(se),
        x(ut => ut.find(ct => ct.toastId === d.id) ? ut.map(ct => ct.toastId === d.id ? {
            ...ct,
            height: se
        } : ct) : [{
            toastId: d.id,
            height: se,
            position: d.position
        }, ...ut])
    }
    , [J, d.title, d.description, x, d.id]);
    let ln = N.useCallback( () => {
        Vn(!0),
        vo(wr.current),
        x(B => B.filter(te => te.toastId !== d.id)),
        setTimeout( () => {
            b(d)
        }
        , rw)
    }
    , [d, b, x, wr]);
    N.useEffect( () => {
        if (d.promise && et === "loading" || d.duration === 1 / 0 || d.type === "loading")
            return;
        let B;
        return C || y || F && Qc ? ( () => {
            if (Vc.current < bl.current) {
                let te = new Date().getTime() - bl.current;
                yo.current = yo.current - te
            }
            Vc.current = new Date().getTime()
        }
        )() : yo.current !== 1 / 0 && (bl.current = new Date().getTime(),
        B = setTimeout( () => {
            var te;
            (te = d.onAutoClose) == null || te.call(d, d),
            ln()
        }
        , yo.current)),
        () => clearTimeout(B)
    }
    , [C, y, d, et, F, Qc, ln]),
    N.useEffect( () => {
        d.delete && ln()
    }
    , [ln, d.delete]);
    function mv() {
        var B, te, se;
        return L != null && L.loading ? N.createElement("div", {
            className: pt(R == null ? void 0 : R.loader, (B = d == null ? void 0 : d.classNames) == null ? void 0 : B.loader, "sonner-loader"),
            "data-visible": et === "loading"
        }, L.loading) : H ? N.createElement("div", {
            className: pt(R == null ? void 0 : R.loader, (te = d == null ? void 0 : d.classNames) == null ? void 0 : te.loader, "sonner-loader"),
            "data-visible": et === "loading"
        }, H) : N.createElement(D1, {
            className: pt(R == null ? void 0 : R.loader, (se = d == null ? void 0 : d.classNames) == null ? void 0 : se.loader),
            visible: et === "loading"
        })
    }
    return N.createElement("li", {
        tabIndex: 0,
        ref: Wn,
        className: pt(I, uv, R == null ? void 0 : R.toast, (t = d == null ? void 0 : d.classNames) == null ? void 0 : t.toast, R == null ? void 0 : R.default, R == null ? void 0 : R[et], (n = d == null ? void 0 : d.classNames) == null ? void 0 : n[et]),
        "data-sonner-toast": "",
        "data-rich-colors": (r = d.richColors) != null ? r : k,
        "data-styled": !(d.jsx || d.unstyled || w),
        "data-mounted": J,
        "data-promise": !!d.promise,
        "data-swiped": El,
        "data-removed": rn,
        "data-visible": av,
        "data-y-position": fv,
        "data-x-position": pv,
        "data-index": v,
        "data-front": lv,
        "data-swiping": on,
        "data-dismissible": xr,
        "data-type": et,
        "data-invert": hv,
        "data-swipe-out": sn,
        "data-swipe-direction": he,
        "data-expanded": !!(C || P && J),
        style: {
            "--index": v,
            "--toasts-before": v,
            "--z-index": E.length - v,
            "--offset": `${rn ? Cl : wr.current}px`,
            "--initial-height": P ? "auto" : `${yr}px`,
            ..._,
            ...d.style
        },
        onDragEnd: () => {
            vr(!1),
            q(null),
            Sr.current = null
        }
        ,
        onPointerDown: B => {
            kl || !xr || (Uc.current = new Date,
            vo(wr.current),
            B.target.setPointerCapture(B.pointerId),
            B.target.tagName !== "BUTTON" && (vr(!0),
            Sr.current = {
                x: B.clientX,
                y: B.clientY
            }))
        }
        ,
        onPointerUp: () => {
            var B, te, se, ut;
            if (sn || !xr)
                return;
            Sr.current = null;
            let ct = Number(((B = Wn.current) == null ? void 0 : B.style.getPropertyValue("--swipe-amount-x").replace("px", "")) || 0)
              , an = Number(((te = Wn.current) == null ? void 0 : te.style.getPropertyValue("--swipe-amount-y").replace("px", "")) || 0)
              , Qn = new Date().getTime() - ((se = Uc.current) == null ? void 0 : se.getTime())
              , dt = K === "x" ? ct : an
              , un = Math.abs(dt) / Qn;
            if (Math.abs(dt) >= nw || un > .11) {
                vo(wr.current),
                (ut = d.onDismiss) == null || ut.call(d, d),
                be(K === "x" ? ct > 0 ? "right" : "left" : an > 0 ? "down" : "up"),
                ln(),
                Ci(!0),
                bi(!1);
                return
            }
            vr(!1),
            q(null)
        }
        ,
        onPointerMove: B => {
            var te, se, ut, ct;
            if (!Sr.current || !xr || ((te = window.getSelection()) == null ? void 0 : te.toString().length) > 0)
                return;
            let an = B.clientY - Sr.current.y
              , Qn = B.clientX - Sr.current.x
              , dt = (se = e.swipeDirections) != null ? se : ow(G);
            !K && (Math.abs(Qn) > 1 || Math.abs(an) > 1) && q(Math.abs(Qn) > Math.abs(an) ? "x" : "y");
            let un = {
                x: 0,
                y: 0
            };
            K === "y" ? (dt.includes("top") || dt.includes("bottom")) && (dt.includes("top") && an < 0 || dt.includes("bottom") && an > 0) && (un.y = an) : K === "x" && (dt.includes("left") || dt.includes("right")) && (dt.includes("left") && Qn < 0 || dt.includes("right") && Qn > 0) && (un.x = Qn),
            (Math.abs(un.x) > 0 || Math.abs(un.y) > 0) && bi(!0),
            (ut = Wn.current) == null || ut.style.setProperty("--swipe-amount-x", `${un.x}px`),
            (ct = Wn.current) == null || ct.style.setProperty("--swipe-amount-y", `${un.y}px`)
        }
    }, dv && !d.jsx ? N.createElement("button", {
        "aria-label": V,
        "data-disabled": kl,
        "data-close-button": !0,
        onClick: kl || !xr ? () => {}
        : () => {
            var B;
            ln(),
            (B = d.onDismiss) == null || B.call(d, d)
        }
        ,
        className: pt(R == null ? void 0 : R.closeButton, (o = d == null ? void 0 : d.classNames) == null ? void 0 : o.closeButton)
    }, (i = L == null ? void 0 : L.close) != null ? i : B1) : null, d.jsx || S.isValidElement(d.title) ? d.jsx ? d.jsx : typeof d.title == "function" ? d.title() : d.title : N.createElement(N.Fragment, null, et || d.icon || d.promise ? N.createElement("div", {
        "data-icon": "",
        className: pt(R == null ? void 0 : R.icon, (s = d == null ? void 0 : d.classNames) == null ? void 0 : s.icon)
    }, d.promise || d.type === "loading" && !d.icon ? d.icon || mv() : null, d.type !== "loading" ? d.icon || (L == null ? void 0 : L[et]) || M1(et) : null) : null, N.createElement("div", {
        "data-content": "",
        className: pt(R == null ? void 0 : R.content, (l = d == null ? void 0 : d.classNames) == null ? void 0 : l.content)
    }, N.createElement("div", {
        "data-title": "",
        className: pt(R == null ? void 0 : R.title, (a = d == null ? void 0 : d.classNames) == null ? void 0 : a.title)
    }, typeof d.title == "function" ? d.title() : d.title), d.description ? N.createElement("div", {
        "data-description": "",
        className: pt(Q, cv, R == null ? void 0 : R.description, (u = d == null ? void 0 : d.classNames) == null ? void 0 : u.description)
    }, typeof d.description == "function" ? d.description() : d.description) : null), S.isValidElement(d.cancel) ? d.cancel : d.cancel && Qi(d.cancel) ? N.createElement("button", {
        "data-button": !0,
        "data-cancel": !0,
        style: d.cancelButtonStyle || O,
        onClick: B => {
            var te, se;
            Qi(d.cancel) && xr && ((se = (te = d.cancel).onClick) == null || se.call(te, B),
            ln())
        }
        ,
        className: pt(R == null ? void 0 : R.cancelButton, (c = d == null ? void 0 : d.classNames) == null ? void 0 : c.cancelButton)
    }, d.cancel.label) : null, S.isValidElement(d.action) ? d.action : d.action && Qi(d.action) ? N.createElement("button", {
        "data-button": !0,
        "data-action": !0,
        style: d.actionButtonStyle || z,
        onClick: B => {
            var te, se;
            Qi(d.action) && ((se = (te = d.action).onClick) == null || se.call(te, B),
            !B.defaultPrevented && ln())
        }
        ,
        className: pt(R == null ? void 0 : R.actionButton, (f = d == null ? void 0 : d.classNames) == null ? void 0 : f.actionButton)
    }, d.action.label) : null))
}
;
function Pf() {
    if (typeof window > "u" || typeof document > "u")
        return "ltr";
    let e = document.documentElement.getAttribute("dir");
    return e === "auto" || !e ? window.getComputedStyle(document.documentElement).direction : e
}
function sw(e, t) {
    let n = {};
    return [e, t].forEach( (r, o) => {
        let i = o === 1
          , s = i ? "--mobile-offset" : "--offset"
          , l = i ? J1 : Z1;
        function a(u) {
            ["top", "right", "bottom", "left"].forEach(c => {
                n[`${s}-${c}`] = typeof u == "number" ? `${u}px` : u
            }
            )
        }
        typeof r == "number" || typeof r == "string" ? a(r) : typeof r == "object" ? ["top", "right", "bottom", "left"].forEach(u => {
            r[u] === void 0 ? n[`${s}-${u}`] = l : n[`${s}-${u}`] = typeof r[u] == "number" ? `${r[u]}px` : r[u]
        }
        ) : a(l)
    }
    ),
    n
}
var lw = S.forwardRef(function(e, t) {
    let {invert: n, position: r="bottom-right", hotkey: o=["altKey", "KeyT"], expand: i, closeButton: s, className: l, offset: a, mobileOffset: u, theme: c="light", richColors: f, duration: h, style: d, visibleToasts: w=X1, toastOptions: y, dir: x=Pf(), gap: g=tw, loadingIcon: p, icons: v, containerAriaLabel: E="Notifications", pauseWhenPageIsHidden: C} = e
      , [b,k] = N.useState([])
      , j = N.useMemo( () => Array.from(new Set([r].concat(b.filter(F => F.position).map(F => F.position)))), [b, r])
      , [_,O] = N.useState([])
      , [z,I] = N.useState(!1)
      , [Q,M] = N.useState(!1)
      , [G,$] = N.useState(c !== "system" ? c : typeof window < "u" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
      , H = N.useRef(null)
      , P = o.join("+").replace(/Key/g, "").replace(/Digit/g, "")
      , R = N.useRef(null)
      , L = N.useRef(!1)
      , V = N.useCallback(F => {
        k(K => {
            var q;
            return (q = K.find(he => he.id === F.id)) != null && q.delete || ze.dismiss(F.id),
            K.filter( ({id: he}) => he !== F.id)
        }
        )
    }
    , []);
    return N.useEffect( () => ze.subscribe(F => {
        if (F.dismiss) {
            k(K => K.map(q => q.id === F.id ? {
                ...q,
                delete: !0
            } : q));
            return
        }
        setTimeout( () => {
            vm.flushSync( () => {
                k(K => {
                    let q = K.findIndex(he => he.id === F.id);
                    return q !== -1 ? [...K.slice(0, q), {
                        ...K[q],
                        ...F
                    }, ...K.slice(q + 1)] : [F, ...K]
                }
                )
            }
            )
        }
        )
    }
    ), []),
    N.useEffect( () => {
        if (c !== "system") {
            $(c);
            return
        }
        if (c === "system" && (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? $("dark") : $("light")),
        typeof window > "u")
            return;
        let F = window.matchMedia("(prefers-color-scheme: dark)");
        try {
            F.addEventListener("change", ({matches: K}) => {
                $(K ? "dark" : "light")
            }
            )
        } catch {
            F.addListener( ({matches: q}) => {
                try {
                    $(q ? "dark" : "light")
                } catch (he) {
                    console.error(he)
                }
            }
            )
        }
    }
    , [c]),
    N.useEffect( () => {
        b.length <= 1 && I(!1)
    }
    , [b]),
    N.useEffect( () => {
        let F = K => {
            var q, he;
            o.every(be => K[be] || K.code === be) && (I(!0),
            (q = H.current) == null || q.focus()),
            K.code === "Escape" && (document.activeElement === H.current || (he = H.current) != null && he.contains(document.activeElement)) && I(!1)
        }
        ;
        return document.addEventListener("keydown", F),
        () => document.removeEventListener("keydown", F)
    }
    , [o]),
    N.useEffect( () => {
        if (H.current)
            return () => {
                R.current && (R.current.focus({
                    preventScroll: !0
                }),
                R.current = null,
                L.current = !1)
            }
    }
    , [H.current]),
    N.createElement("section", {
        ref: t,
        "aria-label": `${E} ${P}`,
        tabIndex: -1,
        "aria-live": "polite",
        "aria-relevant": "additions text",
        "aria-atomic": "false",
        suppressHydrationWarning: !0
    }, j.map( (F, K) => {
        var q;
        let[he,be] = F.split("-");
        return b.length ? N.createElement("ol", {
            key: F,
            dir: x === "auto" ? Pf() : x,
            tabIndex: -1,
            ref: H,
            className: l,
            "data-sonner-toaster": !0,
            "data-theme": G,
            "data-y-position": he,
            "data-lifted": z && b.length > 1 && !i,
            "data-x-position": be,
            style: {
                "--front-toast-height": `${((q = _[0]) == null ? void 0 : q.height) || 0}px`,
                "--width": `${ew}px`,
                "--gap": `${g}px`,
                ...d,
                ...sw(a, u)
            },
            onBlur: J => {
                L.current && !J.currentTarget.contains(J.relatedTarget) && (L.current = !1,
                R.current && (R.current.focus({
                    preventScroll: !0
                }),
                R.current = null))
            }
            ,
            onFocus: J => {
                J.target instanceof HTMLElement && J.target.dataset.dismissible === "false" || L.current || (L.current = !0,
                R.current = J.relatedTarget)
            }
            ,
            onMouseEnter: () => I(!0),
            onMouseMove: () => I(!0),
            onMouseLeave: () => {
                Q || I(!1)
            }
            ,
            onDragEnd: () => I(!1),
            onPointerDown: J => {
                J.target instanceof HTMLElement && J.target.dataset.dismissible === "false" || M(!0)
            }
            ,
            onPointerUp: () => M(!1)
        }, b.filter(J => !J.position && K === 0 || J.position === F).map( (J, gr) => {
            var rn, Vn;
            return N.createElement(iw, {
                key: J.id,
                icons: v,
                index: gr,
                toast: J,
                defaultRichColors: f,
                duration: (rn = y == null ? void 0 : y.duration) != null ? rn : h,
                className: y == null ? void 0 : y.className,
                descriptionClassName: y == null ? void 0 : y.descriptionClassName,
                invert: n,
                visibleToasts: w,
                closeButton: (Vn = y == null ? void 0 : y.closeButton) != null ? Vn : s,
                interacting: Q,
                position: F,
                style: y == null ? void 0 : y.style,
                unstyled: y == null ? void 0 : y.unstyled,
                classNames: y == null ? void 0 : y.classNames,
                cancelButtonStyle: y == null ? void 0 : y.cancelButtonStyle,
                actionButtonStyle: y == null ? void 0 : y.actionButtonStyle,
                removeToast: V,
                toasts: b.filter(on => on.position == J.position),
                heights: _.filter(on => on.position == J.position),
                setHeights: O,
                expandByDefault: i,
                gap: g,
                loadingIcon: p,
                expanded: z,
                pauseWhenPageIsHidden: C,
                swipeDirections: e.swipeDirections
            })
        }
        )) : null
    }
    ))
});
const aw = ({...e}) => {
    const {theme: t="system"} = _1();
    return m.jsx(lw, {
        theme: t,
        className: "toaster group",
        toastOptions: {
            classNames: {
                toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
                description: "group-[.toast]:text-muted-foreground",
                actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
                cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
            }
        },
        ...e
    })
}
  , uw = 1
  , cw = 1e6;
let oa = 0;
function dw() {
    return oa = (oa + 1) % Number.MAX_SAFE_INTEGER,
    oa.toString()
}
const ia = new Map
  , Nf = e => {
    if (ia.has(e))
        return;
    const t = setTimeout( () => {
        ia.delete(e),
        Vo({
            type: "REMOVE_TOAST",
            toastId: e
        })
    }
    , cw);
    ia.set(e, t)
}
  , fw = (e, t) => {
    switch (t.type) {
    case "ADD_TOAST":
        return {
            ...e,
            toasts: [t.toast, ...e.toasts].slice(0, uw)
        };
    case "UPDATE_TOAST":
        return {
            ...e,
            toasts: e.toasts.map(n => n.id === t.toast.id ? {
                ...n,
                ...t.toast
            } : n)
        };
    case "DISMISS_TOAST":
        {
            const {toastId: n} = t;
            return n ? Nf(n) : e.toasts.forEach(r => {
                Nf(r.id)
            }
            ),
            {
                ...e,
                toasts: e.toasts.map(r => r.id === n || n === void 0 ? {
                    ...r,
                    open: !1
                } : r)
            }
        }
    case "REMOVE_TOAST":
        return t.toastId === void 0 ? {
            ...e,
            toasts: []
        } : {
            ...e,
            toasts: e.toasts.filter(n => n.id !== t.toastId)
        }
    }
}
  , ds = [];
let fs = {
    toasts: []
};
function Vo(e) {
    fs = fw(fs, e),
    ds.forEach(t => {
        t(fs)
    }
    )
}
function pw({...e}) {
    const t = dw()
      , n = o => Vo({
        type: "UPDATE_TOAST",
        toast: {
            ...o,
            id: t
        }
    })
      , r = () => Vo({
        type: "DISMISS_TOAST",
        toastId: t
    });
    return Vo({
        type: "ADD_TOAST",
        toast: {
            ...e,
            id: t,
            open: !0,
            onOpenChange: o => {
                o || r()
            }
        }
    }),
    {
        id: t,
        dismiss: r,
        update: n
    }
}
function hw() {
    const [e,t] = S.useState(fs);
    return S.useEffect( () => (ds.push(t),
    () => {
        const n = ds.indexOf(t);
        n > -1 && ds.splice(n, 1)
    }
    ), [e]),
    {
        ...e,
        toast: pw,
        dismiss: n => Vo({
            type: "DISMISS_TOAST",
            toastId: n
        })
    }
}
function ve(e, t, {checkForDefaultPrevented: n=!0}={}) {
    return function(o) {
        if (e == null || e(o),
        n === !1 || !o.defaultPrevented)
            return t == null ? void 0 : t(o)
    }
}
function Rf(e, t) {
    if (typeof e == "function")
        return e(t);
    e != null && (e.current = t)
}
function Um(...e) {
    return t => {
        let n = !1;
        const r = e.map(o => {
            const i = Rf(o, t);
            return !n && typeof i == "function" && (n = !0),
            i
        }
        );
        if (n)
            return () => {
                for (let o = 0; o < r.length; o++) {
                    const i = r[o];
                    typeof i == "function" ? i() : Rf(e[o], null)
                }
            }
    }
}
function bt(...e) {
    return S.useCallback(Um(...e), e)
}
function hl(e, t=[]) {
    let n = [];
    function r(i, s) {
        const l = S.createContext(s)
          , a = n.length;
        n = [...n, s];
        const u = f => {
            var g;
            const {scope: h, children: d, ...w} = f
              , y = ((g = h == null ? void 0 : h[e]) == null ? void 0 : g[a]) || l
              , x = S.useMemo( () => w, Object.values(w));
            return m.jsx(y.Provider, {
                value: x,
                children: d
            })
        }
        ;
        u.displayName = i + "Provider";
        function c(f, h) {
            var y;
            const d = ((y = h == null ? void 0 : h[e]) == null ? void 0 : y[a]) || l
              , w = S.useContext(d);
            if (w)
                return w;
            if (s !== void 0)
                return s;
            throw new Error(`\`${f}\` must be used within \`${i}\``)
        }
        return [u, c]
    }
    const o = () => {
        const i = n.map(s => S.createContext(s));
        return function(l) {
            const a = (l == null ? void 0 : l[e]) || i;
            return S.useMemo( () => ({
                [`__scope${e}`]: {
                    ...l,
                    [e]: a
                }
            }), [l, a])
        }
    }
    ;
    return o.scopeName = e,
    [r, mw(o, ...t)]
}
function mw(...e) {
    const t = e[0];
    if (e.length === 1)
        return t;
    const n = () => {
        const r = e.map(o => ({
            useScope: o(),
            scopeName: o.scopeName
        }));
        return function(i) {
            const s = r.reduce( (l, {useScope: a, scopeName: u}) => {
                const f = a(i)[`__scope${u}`];
                return {
                    ...l,
                    ...f
                }
            }
            , {});
            return S.useMemo( () => ({
                [`__scope${t.scopeName}`]: s
            }), [s])
        }
    }
    ;
    return n.scopeName = t.scopeName,
    n
}
function Bs(e) {
    const t = vw(e)
      , n = S.forwardRef( (r, o) => {
        const {children: i, ...s} = r
          , l = S.Children.toArray(i)
          , a = l.find(xw);
        if (a) {
            const u = a.props.children
              , c = l.map(f => f === a ? S.Children.count(u) > 1 ? S.Children.only(null) : S.isValidElement(u) ? u.props.children : null : f);
            return m.jsx(t, {
                ...s,
                ref: o,
                children: S.isValidElement(u) ? S.cloneElement(u, void 0, c) : null
            })
        }
        return m.jsx(t, {
            ...s,
            ref: o,
            children: i
        })
    }
    );
    return n.displayName = `${e}.Slot`,
    n
}
var gw = Bs("Slot");
function vw(e) {
    const t = S.forwardRef( (n, r) => {
        const {children: o, ...i} = n;
        if (S.isValidElement(o)) {
            const s = Sw(o)
              , l = ww(i, o.props);
            return o.type !== S.Fragment && (l.ref = r ? Um(r, s) : s),
            S.cloneElement(o, l)
        }
        return S.Children.count(o) > 1 ? S.Children.only(null) : null
    }
    );
    return t.displayName = `${e}.SlotClone`,
    t
}
var Hm = Symbol("radix.slottable");
function yw(e) {
    const t = ({children: n}) => m.jsx(m.Fragment, {
        children: n
    });
    return t.displayName = `${e}.Slottable`,
    t.__radixId = Hm,
    t
}
function xw(e) {
    return S.isValidElement(e) && typeof e.type == "function" && "__radixId"in e.type && e.type.__radixId === Hm
}
function ww(e, t) {
    const n = {
        ...t
    };
    for (const r in t) {
        const o = e[r]
          , i = t[r];
        /^on[A-Z]/.test(r) ? o && i ? n[r] = (...l) => {
            const a = i(...l);
            return o(...l),
            a
        }
        : o && (n[r] = o) : r === "style" ? n[r] = {
            ...o,
            ...i
        } : r === "className" && (n[r] = [o, i].filter(Boolean).join(" "))
    }
    return {
        ...e,
        ...n
    }
}
function Sw(e) {
    var r, o;
    let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get
      , n = t && "isReactWarning"in t && t.isReactWarning;
    return n ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get,
    n = t && "isReactWarning"in t && t.isReactWarning,
    n ? e.props.ref : e.props.ref || e.ref)
}
function Ew(e) {
    const t = e + "CollectionProvider"
      , [n,r] = hl(t)
      , [o,i] = n(t, {
        collectionRef: {
            current: null
        },
        itemMap: new Map
    })
      , s = y => {
        const {scope: x, children: g} = y
          , p = N.useRef(null)
          , v = N.useRef(new Map).current;
        return m.jsx(o, {
            scope: x,
            itemMap: v,
            collectionRef: p,
            children: g
        })
    }
    ;
    s.displayName = t;
    const l = e + "CollectionSlot"
      , a = Bs(l)
      , u = N.forwardRef( (y, x) => {
        const {scope: g, children: p} = y
          , v = i(l, g)
          , E = bt(x, v.collectionRef);
        return m.jsx(a, {
            ref: E,
            children: p
        })
    }
    );
    u.displayName = l;
    const c = e + "CollectionItemSlot"
      , f = "data-radix-collection-item"
      , h = Bs(c)
      , d = N.forwardRef( (y, x) => {
        const {scope: g, children: p, ...v} = y
          , E = N.useRef(null)
          , C = bt(x, E)
          , b = i(c, g);
        return N.useEffect( () => (b.itemMap.set(E, {
            ref: E,
            ...v
        }),
        () => void b.itemMap.delete(E))),
        m.jsx(h, {
            [f]: "",
            ref: C,
            children: p
        })
    }
    );
    d.displayName = c;
    function w(y) {
        const x = i(e + "CollectionConsumer", y);
        return N.useCallback( () => {
            const p = x.collectionRef.current;
            if (!p)
                return [];
            const v = Array.from(p.querySelectorAll(`[${f}]`));
            return Array.from(x.itemMap.values()).sort( (b, k) => v.indexOf(b.ref.current) - v.indexOf(k.ref.current))
        }
        , [x.collectionRef, x.itemMap])
    }
    return [{
        Provider: s,
        Slot: u,
        ItemSlot: d
    }, w, r]
}
var Cw = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"]
  , Fe = Cw.reduce( (e, t) => {
    const n = Bs(`Primitive.${t}`)
      , r = S.forwardRef( (o, i) => {
        const {asChild: s, ...l} = o
          , a = s ? n : t;
        return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
        m.jsx(a, {
            ...l,
            ref: i
        })
    }
    );
    return r.displayName = `Primitive.${t}`,
    {
        ...e,
        [t]: r
    }
}
, {});
function Vm(e, t) {
    e && wi.flushSync( () => e.dispatchEvent(t))
}
function In(e) {
    const t = S.useRef(e);
    return S.useEffect( () => {
        t.current = e
    }
    ),
    S.useMemo( () => (...n) => {
        var r;
        return (r = t.current) == null ? void 0 : r.call(t, ...n)
    }
    , [])
}
function bw(e, t=globalThis == null ? void 0 : globalThis.document) {
    const n = In(e);
    S.useEffect( () => {
        const r = o => {
            o.key === "Escape" && n(o)
        }
        ;
        return t.addEventListener("keydown", r, {
            capture: !0
        }),
        () => t.removeEventListener("keydown", r, {
            capture: !0
        })
    }
    , [n, t])
}
var kw = "DismissableLayer", mu = "dismissableLayer.update", Tw = "dismissableLayer.pointerDownOutside", Pw = "dismissableLayer.focusOutside", jf, Wm = S.createContext({
    layers: new Set,
    layersWithOutsidePointerEventsDisabled: new Set,
    branches: new Set
}), bc = S.forwardRef( (e, t) => {
    const {disableOutsidePointerEvents: n=!1, onEscapeKeyDown: r, onPointerDownOutside: o, onFocusOutside: i, onInteractOutside: s, onDismiss: l, ...a} = e
      , u = S.useContext(Wm)
      , [c,f] = S.useState(null)
      , h = (c == null ? void 0 : c.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document)
      , [,d] = S.useState({})
      , w = bt(t, k => f(k))
      , y = Array.from(u.layers)
      , [x] = [...u.layersWithOutsidePointerEventsDisabled].slice(-1)
      , g = y.indexOf(x)
      , p = c ? y.indexOf(c) : -1
      , v = u.layersWithOutsidePointerEventsDisabled.size > 0
      , E = p >= g
      , C = Rw(k => {
        const j = k.target
          , _ = [...u.branches].some(O => O.contains(j));
        !E || _ || (o == null || o(k),
        s == null || s(k),
        k.defaultPrevented || l == null || l())
    }
    , h)
      , b = jw(k => {
        const j = k.target;
        [...u.branches].some(O => O.contains(j)) || (i == null || i(k),
        s == null || s(k),
        k.defaultPrevented || l == null || l())
    }
    , h);
    return bw(k => {
        p === u.layers.size - 1 && (r == null || r(k),
        !k.defaultPrevented && l && (k.preventDefault(),
        l()))
    }
    , h),
    S.useEffect( () => {
        if (c)
            return n && (u.layersWithOutsidePointerEventsDisabled.size === 0 && (jf = h.body.style.pointerEvents,
            h.body.style.pointerEvents = "none"),
            u.layersWithOutsidePointerEventsDisabled.add(c)),
            u.layers.add(c),
            Af(),
            () => {
                n && u.layersWithOutsidePointerEventsDisabled.size === 1 && (h.body.style.pointerEvents = jf)
            }
    }
    , [c, h, n, u]),
    S.useEffect( () => () => {
        c && (u.layers.delete(c),
        u.layersWithOutsidePointerEventsDisabled.delete(c),
        Af())
    }
    , [c, u]),
    S.useEffect( () => {
        const k = () => d({});
        return document.addEventListener(mu, k),
        () => document.removeEventListener(mu, k)
    }
    , []),
    m.jsx(Fe.div, {
        ...a,
        ref: w,
        style: {
            pointerEvents: v ? E ? "auto" : "none" : void 0,
            ...e.style
        },
        onFocusCapture: ve(e.onFocusCapture, b.onFocusCapture),
        onBlurCapture: ve(e.onBlurCapture, b.onBlurCapture),
        onPointerDownCapture: ve(e.onPointerDownCapture, C.onPointerDownCapture)
    })
}
);
bc.displayName = kw;
var Nw = "DismissableLayerBranch"
  , Qm = S.forwardRef( (e, t) => {
    const n = S.useContext(Wm)
      , r = S.useRef(null)
      , o = bt(t, r);
    return S.useEffect( () => {
        const i = r.current;
        if (i)
            return n.branches.add(i),
            () => {
                n.branches.delete(i)
            }
    }
    , [n.branches]),
    m.jsx(Fe.div, {
        ...e,
        ref: o
    })
}
);
Qm.displayName = Nw;
function Rw(e, t=globalThis == null ? void 0 : globalThis.document) {
    const n = In(e)
      , r = S.useRef(!1)
      , o = S.useRef( () => {}
    );
    return S.useEffect( () => {
        const i = l => {
            if (l.target && !r.current) {
                let a = function() {
                    Km(Tw, n, u, {
                        discrete: !0
                    })
                };
                const u = {
                    originalEvent: l
                };
                l.pointerType === "touch" ? (t.removeEventListener("click", o.current),
                o.current = a,
                t.addEventListener("click", o.current, {
                    once: !0
                })) : a()
            } else
                t.removeEventListener("click", o.current);
            r.current = !1
        }
          , s = window.setTimeout( () => {
            t.addEventListener("pointerdown", i)
        }
        , 0);
        return () => {
            window.clearTimeout(s),
            t.removeEventListener("pointerdown", i),
            t.removeEventListener("click", o.current)
        }
    }
    , [t, n]),
    {
        onPointerDownCapture: () => r.current = !0
    }
}
function jw(e, t=globalThis == null ? void 0 : globalThis.document) {
    const n = In(e)
      , r = S.useRef(!1);
    return S.useEffect( () => {
        const o = i => {
            i.target && !r.current && Km(Pw, n, {
                originalEvent: i
            }, {
                discrete: !1
            })
        }
        ;
        return t.addEventListener("focusin", o),
        () => t.removeEventListener("focusin", o)
    }
    , [t, n]),
    {
        onFocusCapture: () => r.current = !0,
        onBlurCapture: () => r.current = !1
    }
}
function Af() {
    const e = new CustomEvent(mu);
    document.dispatchEvent(e)
}
function Km(e, t, n, {discrete: r}) {
    const o = n.originalEvent.target
      , i = new CustomEvent(e,{
        bubbles: !1,
        cancelable: !0,
        detail: n
    });
    t && o.addEventListener(e, t, {
        once: !0
    }),
    r ? Vm(o, i) : o.dispatchEvent(i)
}
var Aw = bc
  , Ow = Qm
  , Fn = globalThis != null && globalThis.document ? S.useLayoutEffect : () => {}
  , _w = "Portal"
  , Ym = S.forwardRef( (e, t) => {
    var l;
    const {container: n, ...r} = e
      , [o,i] = S.useState(!1);
    Fn( () => i(!0), []);
    const s = n || o && ((l = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : l.body);
    return s ? vm.createPortal(m.jsx(Fe.div, {
        ...r,
        ref: t
    }), s) : null
}
);
Ym.displayName = _w;
function Mw(e, t) {
    return S.useReducer( (n, r) => t[n][r] ?? n, e)
}
var kc = e => {
    const {present: t, children: n} = e
      , r = Lw(t)
      , o = typeof n == "function" ? n({
        present: r.isPresent
    }) : S.Children.only(n)
      , i = bt(r.ref, Dw(o));
    return typeof n == "function" || r.isPresent ? S.cloneElement(o, {
        ref: i
    }) : null
}
;
kc.displayName = "Presence";
function Lw(e) {
    const [t,n] = S.useState()
      , r = S.useRef(null)
      , o = S.useRef(e)
      , i = S.useRef("none")
      , s = e ? "mounted" : "unmounted"
      , [l,a] = Mw(s, {
        mounted: {
            UNMOUNT: "unmounted",
            ANIMATION_OUT: "unmountSuspended"
        },
        unmountSuspended: {
            MOUNT: "mounted",
            ANIMATION_END: "unmounted"
        },
        unmounted: {
            MOUNT: "mounted"
        }
    });
    return S.useEffect( () => {
        const u = Ki(r.current);
        i.current = l === "mounted" ? u : "none"
    }
    , [l]),
    Fn( () => {
        const u = r.current
          , c = o.current;
        if (c !== e) {
            const h = i.current
              , d = Ki(u);
            e ? a("MOUNT") : d === "none" || (u == null ? void 0 : u.display) === "none" ? a("UNMOUNT") : a(c && h !== d ? "ANIMATION_OUT" : "UNMOUNT"),
            o.current = e
        }
    }
    , [e, a]),
    Fn( () => {
        if (t) {
            let u;
            const c = t.ownerDocument.defaultView ?? window
              , f = d => {
                const y = Ki(r.current).includes(d.animationName);
                if (d.target === t && y && (a("ANIMATION_END"),
                !o.current)) {
                    const x = t.style.animationFillMode;
                    t.style.animationFillMode = "forwards",
                    u = c.setTimeout( () => {
                        t.style.animationFillMode === "forwards" && (t.style.animationFillMode = x)
                    }
                    )
                }
            }
              , h = d => {
                d.target === t && (i.current = Ki(r.current))
            }
            ;
            return t.addEventListener("animationstart", h),
            t.addEventListener("animationcancel", f),
            t.addEventListener("animationend", f),
            () => {
                c.clearTimeout(u),
                t.removeEventListener("animationstart", h),
                t.removeEventListener("animationcancel", f),
                t.removeEventListener("animationend", f)
            }
        } else
            a("ANIMATION_END")
    }
    , [t, a]),
    {
        isPresent: ["mounted", "unmountSuspended"].includes(l),
        ref: S.useCallback(u => {
            r.current = u ? getComputedStyle(u) : null,
            n(u)
        }
        , [])
    }
}
function Ki(e) {
    return (e == null ? void 0 : e.animationName) || "none"
}
function Dw(e) {
    var r, o;
    let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get
      , n = t && "isReactWarning"in t && t.isReactWarning;
    return n ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get,
    n = t && "isReactWarning"in t && t.isReactWarning,
    n ? e.props.ref : e.props.ref || e.ref)
}
var Iw = hp[" useInsertionEffect ".trim().toString()] || Fn;
function Fw({prop: e, defaultProp: t, onChange: n= () => {}
, caller: r}) {
    const [o,i,s] = zw({
        defaultProp: t,
        onChange: n
    })
      , l = e !== void 0
      , a = l ? e : o;
    {
        const c = S.useRef(e !== void 0);
        S.useEffect( () => {
            const f = c.current;
            f !== l && console.warn(`${r} is changing from ${f ? "controlled" : "uncontrolled"} to ${l ? "controlled" : "uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`),
            c.current = l
        }
        , [l, r])
    }
    const u = S.useCallback(c => {
        var f;
        if (l) {
            const h = $w(c) ? c(e) : c;
            h !== e && ((f = s.current) == null || f.call(s, h))
        } else
            i(c)
    }
    , [l, e, i, s]);
    return [a, u]
}
function zw({defaultProp: e, onChange: t}) {
    const [n,r] = S.useState(e)
      , o = S.useRef(n)
      , i = S.useRef(t);
    return Iw( () => {
        i.current = t
    }
    , [t]),
    S.useEffect( () => {
        var s;
        o.current !== n && ((s = i.current) == null || s.call(i, n),
        o.current = n)
    }
    , [n, o]),
    [n, r, i]
}
function $w(e) {
    return typeof e == "function"
}
var Bw = Object.freeze({
    position: "absolute",
    border: 0,
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    wordWrap: "normal"
})
  , Uw = "VisuallyHidden"
  , ml = S.forwardRef( (e, t) => m.jsx(Fe.span, {
    ...e,
    ref: t,
    style: {
        ...Bw,
        ...e.style
    }
}));
ml.displayName = Uw;
var Hw = ml
  , Tc = "ToastProvider"
  , [Pc,Vw,Ww] = Ew("Toast")
  , [Gm,mb] = hl("Toast", [Ww])
  , [Qw,gl] = Gm(Tc)
  , qm = e => {
    const {__scopeToast: t, label: n="Notification", duration: r=5e3, swipeDirection: o="right", swipeThreshold: i=50, children: s} = e
      , [l,a] = S.useState(null)
      , [u,c] = S.useState(0)
      , f = S.useRef(!1)
      , h = S.useRef(!1);
    return n.trim() || console.error(`Invalid prop \`label\` supplied to \`${Tc}\`. Expected non-empty \`string\`.`),
    m.jsx(Pc.Provider, {
        scope: t,
        children: m.jsx(Qw, {
            scope: t,
            label: n,
            duration: r,
            swipeDirection: o,
            swipeThreshold: i,
            toastCount: u,
            viewport: l,
            onViewportChange: a,
            onToastAdd: S.useCallback( () => c(d => d + 1), []),
            onToastRemove: S.useCallback( () => c(d => d - 1), []),
            isFocusedToastEscapeKeyDownRef: f,
            isClosePausedRef: h,
            children: s
        })
    })
}
;
qm.displayName = Tc;
var Xm = "ToastViewport"
  , Kw = ["F8"]
  , gu = "toast.viewportPause"
  , vu = "toast.viewportResume"
  , Zm = S.forwardRef( (e, t) => {
    const {__scopeToast: n, hotkey: r=Kw, label: o="Notifications ({hotkey})", ...i} = e
      , s = gl(Xm, n)
      , l = Vw(n)
      , a = S.useRef(null)
      , u = S.useRef(null)
      , c = S.useRef(null)
      , f = S.useRef(null)
      , h = bt(t, f, s.onViewportChange)
      , d = r.join("+").replace(/Key/g, "").replace(/Digit/g, "")
      , w = s.toastCount > 0;
    S.useEffect( () => {
        const x = g => {
            var v;
            r.length !== 0 && r.every(E => g[E] || g.code === E) && ((v = f.current) == null || v.focus())
        }
        ;
        return document.addEventListener("keydown", x),
        () => document.removeEventListener("keydown", x)
    }
    , [r]),
    S.useEffect( () => {
        const x = a.current
          , g = f.current;
        if (w && x && g) {
            const p = () => {
                if (!s.isClosePausedRef.current) {
                    const b = new CustomEvent(gu);
                    g.dispatchEvent(b),
                    s.isClosePausedRef.current = !0
                }
            }
              , v = () => {
                if (s.isClosePausedRef.current) {
                    const b = new CustomEvent(vu);
                    g.dispatchEvent(b),
                    s.isClosePausedRef.current = !1
                }
            }
              , E = b => {
                !x.contains(b.relatedTarget) && v()
            }
              , C = () => {
                x.contains(document.activeElement) || v()
            }
            ;
            return x.addEventListener("focusin", p),
            x.addEventListener("focusout", E),
            x.addEventListener("pointermove", p),
            x.addEventListener("pointerleave", C),
            window.addEventListener("blur", p),
            window.addEventListener("focus", v),
            () => {
                x.removeEventListener("focusin", p),
                x.removeEventListener("focusout", E),
                x.removeEventListener("pointermove", p),
                x.removeEventListener("pointerleave", C),
                window.removeEventListener("blur", p),
                window.removeEventListener("focus", v)
            }
        }
    }
    , [w, s.isClosePausedRef]);
    const y = S.useCallback( ({tabbingDirection: x}) => {
        const p = l().map(v => {
            const E = v.ref.current
              , C = [E, ...sS(E)];
            return x === "forwards" ? C : C.reverse()
        }
        );
        return (x === "forwards" ? p.reverse() : p).flat()
    }
    , [l]);
    return S.useEffect( () => {
        const x = f.current;
        if (x) {
            const g = p => {
                var C, b, k;
                const v = p.altKey || p.ctrlKey || p.metaKey;
                if (p.key === "Tab" && !v) {
                    const j = document.activeElement
                      , _ = p.shiftKey;
                    if (p.target === x && _) {
                        (C = u.current) == null || C.focus();
                        return
                    }
                    const I = y({
                        tabbingDirection: _ ? "backwards" : "forwards"
                    })
                      , Q = I.findIndex(M => M === j);
                    sa(I.slice(Q + 1)) ? p.preventDefault() : _ ? (b = u.current) == null || b.focus() : (k = c.current) == null || k.focus()
                }
            }
            ;
            return x.addEventListener("keydown", g),
            () => x.removeEventListener("keydown", g)
        }
    }
    , [l, y]),
    m.jsxs(Ow, {
        ref: a,
        role: "region",
        "aria-label": o.replace("{hotkey}", d),
        tabIndex: -1,
        style: {
            pointerEvents: w ? void 0 : "none"
        },
        children: [w && m.jsx(yu, {
            ref: u,
            onFocusFromOutsideViewport: () => {
                const x = y({
                    tabbingDirection: "forwards"
                });
                sa(x)
            }
        }), m.jsx(Pc.Slot, {
            scope: n,
            children: m.jsx(Fe.ol, {
                tabIndex: -1,
                ...i,
                ref: h
            })
        }), w && m.jsx(yu, {
            ref: c,
            onFocusFromOutsideViewport: () => {
                const x = y({
                    tabbingDirection: "backwards"
                });
                sa(x)
            }
        })]
    })
}
);
Zm.displayName = Xm;
var Jm = "ToastFocusProxy"
  , yu = S.forwardRef( (e, t) => {
    const {__scopeToast: n, onFocusFromOutsideViewport: r, ...o} = e
      , i = gl(Jm, n);
    return m.jsx(ml, {
        "aria-hidden": !0,
        tabIndex: 0,
        ...o,
        ref: t,
        style: {
            position: "fixed"
        },
        onFocus: s => {
            var u;
            const l = s.relatedTarget;
            !((u = i.viewport) != null && u.contains(l)) && r()
        }
    })
}
);
yu.displayName = Jm;
var Si = "Toast"
  , Yw = "toast.swipeStart"
  , Gw = "toast.swipeMove"
  , qw = "toast.swipeCancel"
  , Xw = "toast.swipeEnd"
  , eg = S.forwardRef( (e, t) => {
    const {forceMount: n, open: r, defaultOpen: o, onOpenChange: i, ...s} = e
      , [l,a] = Fw({
        prop: r,
        defaultProp: o ?? !0,
        onChange: i,
        caller: Si
    });
    return m.jsx(kc, {
        present: n || l,
        children: m.jsx(eS, {
            open: l,
            ...s,
            ref: t,
            onClose: () => a(!1),
            onPause: In(e.onPause),
            onResume: In(e.onResume),
            onSwipeStart: ve(e.onSwipeStart, u => {
                u.currentTarget.setAttribute("data-swipe", "start")
            }
            ),
            onSwipeMove: ve(e.onSwipeMove, u => {
                const {x: c, y: f} = u.detail.delta;
                u.currentTarget.setAttribute("data-swipe", "move"),
                u.currentTarget.style.setProperty("--radix-toast-swipe-move-x", `${c}px`),
                u.currentTarget.style.setProperty("--radix-toast-swipe-move-y", `${f}px`)
            }
            ),
            onSwipeCancel: ve(e.onSwipeCancel, u => {
                u.currentTarget.setAttribute("data-swipe", "cancel"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-end-y")
            }
            ),
            onSwipeEnd: ve(e.onSwipeEnd, u => {
                const {x: c, y: f} = u.detail.delta;
                u.currentTarget.setAttribute("data-swipe", "end"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
                u.currentTarget.style.setProperty("--radix-toast-swipe-end-x", `${c}px`),
                u.currentTarget.style.setProperty("--radix-toast-swipe-end-y", `${f}px`),
                a(!1)
            }
            )
        })
    })
}
);
eg.displayName = Si;
var [Zw,Jw] = Gm(Si, {
    onClose() {}
})
  , eS = S.forwardRef( (e, t) => {
    const {__scopeToast: n, type: r="foreground", duration: o, open: i, onClose: s, onEscapeKeyDown: l, onPause: a, onResume: u, onSwipeStart: c, onSwipeMove: f, onSwipeCancel: h, onSwipeEnd: d, ...w} = e
      , y = gl(Si, n)
      , [x,g] = S.useState(null)
      , p = bt(t, M => g(M))
      , v = S.useRef(null)
      , E = S.useRef(null)
      , C = o || y.duration
      , b = S.useRef(0)
      , k = S.useRef(C)
      , j = S.useRef(0)
      , {onToastAdd: _, onToastRemove: O} = y
      , z = In( () => {
        var G;
        (x == null ? void 0 : x.contains(document.activeElement)) && ((G = y.viewport) == null || G.focus()),
        s()
    }
    )
      , I = S.useCallback(M => {
        !M || M === 1 / 0 || (window.clearTimeout(j.current),
        b.current = new Date().getTime(),
        j.current = window.setTimeout(z, M))
    }
    , [z]);
    S.useEffect( () => {
        const M = y.viewport;
        if (M) {
            const G = () => {
                I(k.current),
                u == null || u()
            }
              , $ = () => {
                const H = new Date().getTime() - b.current;
                k.current = k.current - H,
                window.clearTimeout(j.current),
                a == null || a()
            }
            ;
            return M.addEventListener(gu, $),
            M.addEventListener(vu, G),
            () => {
                M.removeEventListener(gu, $),
                M.removeEventListener(vu, G)
            }
        }
    }
    , [y.viewport, C, a, u, I]),
    S.useEffect( () => {
        i && !y.isClosePausedRef.current && I(C)
    }
    , [i, C, y.isClosePausedRef, I]),
    S.useEffect( () => (_(),
    () => O()), [_, O]);
    const Q = S.useMemo( () => x ? lg(x) : null, [x]);
    return y.viewport ? m.jsxs(m.Fragment, {
        children: [Q && m.jsx(tS, {
            __scopeToast: n,
            role: "status",
            "aria-live": r === "foreground" ? "assertive" : "polite",
            "aria-atomic": !0,
            children: Q
        }), m.jsx(Zw, {
            scope: n,
            onClose: z,
            children: wi.createPortal(m.jsx(Pc.ItemSlot, {
                scope: n,
                children: m.jsx(Aw, {
                    asChild: !0,
                    onEscapeKeyDown: ve(l, () => {
                        y.isFocusedToastEscapeKeyDownRef.current || z(),
                        y.isFocusedToastEscapeKeyDownRef.current = !1
                    }
                    ),
                    children: m.jsx(Fe.li, {
                        role: "status",
                        "aria-live": "off",
                        "aria-atomic": !0,
                        tabIndex: 0,
                        "data-state": i ? "open" : "closed",
                        "data-swipe-direction": y.swipeDirection,
                        ...w,
                        ref: p,
                        style: {
                            userSelect: "none",
                            touchAction: "none",
                            ...e.style
                        },
                        onKeyDown: ve(e.onKeyDown, M => {
                            M.key === "Escape" && (l == null || l(M.nativeEvent),
                            M.nativeEvent.defaultPrevented || (y.isFocusedToastEscapeKeyDownRef.current = !0,
                            z()))
                        }
                        ),
                        onPointerDown: ve(e.onPointerDown, M => {
                            M.button === 0 && (v.current = {
                                x: M.clientX,
                                y: M.clientY
                            })
                        }
                        ),
                        onPointerMove: ve(e.onPointerMove, M => {
                            if (!v.current)
                                return;
                            const G = M.clientX - v.current.x
                              , $ = M.clientY - v.current.y
                              , H = !!E.current
                              , P = ["left", "right"].includes(y.swipeDirection)
                              , R = ["left", "up"].includes(y.swipeDirection) ? Math.min : Math.max
                              , L = P ? R(0, G) : 0
                              , V = P ? 0 : R(0, $)
                              , F = M.pointerType === "touch" ? 10 : 2
                              , K = {
                                x: L,
                                y: V
                            }
                              , q = {
                                originalEvent: M,
                                delta: K
                            };
                            H ? (E.current = K,
                            Yi(Gw, f, q, {
                                discrete: !1
                            })) : Of(K, y.swipeDirection, F) ? (E.current = K,
                            Yi(Yw, c, q, {
                                discrete: !1
                            }),
                            M.target.setPointerCapture(M.pointerId)) : (Math.abs(G) > F || Math.abs($) > F) && (v.current = null)
                        }
                        ),
                        onPointerUp: ve(e.onPointerUp, M => {
                            const G = E.current
                              , $ = M.target;
                            if ($.hasPointerCapture(M.pointerId) && $.releasePointerCapture(M.pointerId),
                            E.current = null,
                            v.current = null,
                            G) {
                                const H = M.currentTarget
                                  , P = {
                                    originalEvent: M,
                                    delta: G
                                };
                                Of(G, y.swipeDirection, y.swipeThreshold) ? Yi(Xw, d, P, {
                                    discrete: !0
                                }) : Yi(qw, h, P, {
                                    discrete: !0
                                }),
                                H.addEventListener("click", R => R.preventDefault(), {
                                    once: !0
                                })
                            }
                        }
                        )
                    })
                })
            }), y.viewport)
        })]
    }) : null
}
)
  , tS = e => {
    const {__scopeToast: t, children: n, ...r} = e
      , o = gl(Si, t)
      , [i,s] = S.useState(!1)
      , [l,a] = S.useState(!1);
    return oS( () => s(!0)),
    S.useEffect( () => {
        const u = window.setTimeout( () => a(!0), 1e3);
        return () => window.clearTimeout(u)
    }
    , []),
    l ? null : m.jsx(Ym, {
        asChild: !0,
        children: m.jsx(ml, {
            ...r,
            children: i && m.jsxs(m.Fragment, {
                children: [o.label, " ", n]
            })
        })
    })
}
  , nS = "ToastTitle"
  , tg = S.forwardRef( (e, t) => {
    const {__scopeToast: n, ...r} = e;
    return m.jsx(Fe.div, {
        ...r,
        ref: t
    })
}
);
tg.displayName = nS;
var rS = "ToastDescription"
  , ng = S.forwardRef( (e, t) => {
    const {__scopeToast: n, ...r} = e;
    return m.jsx(Fe.div, {
        ...r,
        ref: t
    })
}
);
ng.displayName = rS;
var rg = "ToastAction"
  , og = S.forwardRef( (e, t) => {
    const {altText: n, ...r} = e;
    return n.trim() ? m.jsx(sg, {
        altText: n,
        asChild: !0,
        children: m.jsx(Nc, {
            ...r,
            ref: t
        })
    }) : (console.error(`Invalid prop \`altText\` supplied to \`${rg}\`. Expected non-empty \`string\`.`),
    null)
}
);
og.displayName = rg;
var ig = "ToastClose"
  , Nc = S.forwardRef( (e, t) => {
    const {__scopeToast: n, ...r} = e
      , o = Jw(ig, n);
    return m.jsx(sg, {
        asChild: !0,
        children: m.jsx(Fe.button, {
            type: "button",
            ...r,
            ref: t,
            onClick: ve(e.onClick, o.onClose)
        })
    })
}
);
Nc.displayName = ig;
var sg = S.forwardRef( (e, t) => {
    const {__scopeToast: n, altText: r, ...o} = e;
    return m.jsx(Fe.div, {
        "data-radix-toast-announce-exclude": "",
        "data-radix-toast-announce-alt": r || void 0,
        ...o,
        ref: t
    })
}
);
function lg(e) {
    const t = [];
    return Array.from(e.childNodes).forEach(r => {
        if (r.nodeType === r.TEXT_NODE && r.textContent && t.push(r.textContent),
        iS(r)) {
            const o = r.ariaHidden || r.hidden || r.style.display === "none"
              , i = r.dataset.radixToastAnnounceExclude === "";
            if (!o)
                if (i) {
                    const s = r.dataset.radixToastAnnounceAlt;
                    s && t.push(s)
                } else
                    t.push(...lg(r))
        }
    }
    ),
    t
}
function Yi(e, t, n, {discrete: r}) {
    const o = n.originalEvent.currentTarget
      , i = new CustomEvent(e,{
        bubbles: !0,
        cancelable: !0,
        detail: n
    });
    t && o.addEventListener(e, t, {
        once: !0
    }),
    r ? Vm(o, i) : o.dispatchEvent(i)
}
var Of = (e, t, n=0) => {
    const r = Math.abs(e.x)
      , o = Math.abs(e.y)
      , i = r > o;
    return t === "left" || t === "right" ? i && r > n : !i && o > n
}
;
function oS(e= () => {}
) {
    const t = In(e);
    Fn( () => {
        let n = 0
          , r = 0;
        return n = window.requestAnimationFrame( () => r = window.requestAnimationFrame(t)),
        () => {
            window.cancelAnimationFrame(n),
            window.cancelAnimationFrame(r)
        }
    }
    , [t])
}
function iS(e) {
    return e.nodeType === e.ELEMENT_NODE
}
function sS(e) {
    const t = []
      , n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
        acceptNode: r => {
            const o = r.tagName === "INPUT" && r.type === "hidden";
            return r.disabled || r.hidden || o ? NodeFilter.FILTER_SKIP : r.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
        }
    });
    for (; n.nextNode(); )
        t.push(n.currentNode);
    return t
}
function sa(e) {
    const t = document.activeElement;
    return e.some(n => n === t ? !0 : (n.focus(),
    document.activeElement !== t))
}
var lS = qm
  , ag = Zm
  , ug = eg
  , cg = tg
  , dg = ng
  , fg = og
  , pg = Nc;
function hg(e) {
    var t, n, r = "";
    if (typeof e == "string" || typeof e == "number")
        r += e;
    else if (typeof e == "object")
        if (Array.isArray(e)) {
            var o = e.length;
            for (t = 0; t < o; t++)
                e[t] && (n = hg(e[t])) && (r && (r += " "),
                r += n)
        } else
            for (n in e)
                e[n] && (r && (r += " "),
                r += n);
    return r
}
function mg() {
    for (var e, t, n = 0, r = "", o = arguments.length; n < o; n++)
        (e = arguments[n]) && (t = hg(e)) && (r && (r += " "),
        r += t);
    return r
}
const _f = e => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e
  , Mf = mg
  , Rc = (e, t) => n => {
    var r;
    if ((t == null ? void 0 : t.variants) == null)
        return Mf(e, n == null ? void 0 : n.class, n == null ? void 0 : n.className);
    const {variants: o, defaultVariants: i} = t
      , s = Object.keys(o).map(u => {
        const c = n == null ? void 0 : n[u]
          , f = i == null ? void 0 : i[u];
        if (c === null)
            return null;
        const h = _f(c) || _f(f);
        return o[u][h]
    }
    )
      , l = n && Object.entries(n).reduce( (u, c) => {
        let[f,h] = c;
        return h === void 0 || (u[f] = h),
        u
    }
    , {})
      , a = t == null || (r = t.compoundVariants) === null || r === void 0 ? void 0 : r.reduce( (u, c) => {
        let {class: f, className: h, ...d} = c;
        return Object.entries(d).every(w => {
            let[y,x] = w;
            return Array.isArray(x) ? x.includes({
                ...i,
                ...l
            }[y]) : {
                ...i,
                ...l
            }[y] === x
        }
        ) ? [...u, f, h] : u
    }
    , []);
    return Mf(e, s, a, n == null ? void 0 : n.class, n == null ? void 0 : n.className)
}
;
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const aS = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()
  , gg = (...e) => e.filter( (t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n).join(" ").trim();
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var uS = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const cS = S.forwardRef( ({color: e="currentColor", size: t=24, strokeWidth: n=2, absoluteStrokeWidth: r, className: o="", children: i, iconNode: s, ...l}, a) => S.createElement("svg", {
    ref: a,
    ...uS,
    width: t,
    height: t,
    stroke: e,
    strokeWidth: r ? Number(n) * 24 / Number(t) : n,
    className: gg("lucide", o),
    ...l
}, [...s.map( ([u,c]) => S.createElement(u, c)), ...Array.isArray(i) ? i : [i]]));
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ae = (e, t) => {
    const n = S.forwardRef( ({className: r, ...o}, i) => S.createElement(cS, {
        ref: i,
        iconNode: t,
        className: gg(`lucide-${aS(e)}`, r),
        ...o
    }));
    return n.displayName = `${e}`,
    n
}
;
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dS = Ae("ArrowRight", [["path", {
    d: "M5 12h14",
    key: "1ays0h"
}], ["path", {
    d: "m12 5 7 7-7 7",
    key: "xquz4c"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fS = Ae("Briefcase", [["path", {
    d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16",
    key: "jecpp"
}], ["rect", {
    width: "20",
    height: "14",
    x: "2",
    y: "6",
    rx: "2",
    key: "i6l2r4"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pS = Ae("Calendar", [["path", {
    d: "M8 2v4",
    key: "1cmpym"
}], ["path", {
    d: "M16 2v4",
    key: "4m81vk"
}], ["rect", {
    width: "18",
    height: "18",
    x: "3",
    y: "4",
    rx: "2",
    key: "1hopcy"
}], ["path", {
    d: "M3 10h18",
    key: "8toen8"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vg = Ae("Clock", [["circle", {
    cx: "12",
    cy: "12",
    r: "10",
    key: "1mglay"
}], ["polyline", {
    points: "12 6 12 12 16 14",
    key: "68esgv"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hS = Ae("Heart", [["path", {
    d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
    key: "c3ymky"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mS = Ae("Mail", [["rect", {
    width: "20",
    height: "16",
    x: "2",
    y: "4",
    rx: "2",
    key: "18n3k1"
}], ["path", {
    d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",
    key: "1ocrg3"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xu = Ae("MapPin", [["path", {
    d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
    key: "1r0f0z"
}], ["circle", {
    cx: "12",
    cy: "10",
    r: "3",
    key: "ilqhr7"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gS = Ae("MapPinned", [["path", {
    d: "M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0",
    key: "11u0oz"
}], ["circle", {
    cx: "12",
    cy: "8",
    r: "2",
    key: "1822b1"
}], ["path", {
    d: "M8.714 14h-3.71a1 1 0 0 0-.948.683l-2.004 6A1 1 0 0 0 3 22h18a1 1 0 0 0 .948-1.316l-2-6a1 1 0 0 0-.949-.684h-3.712",
    key: "q8zwxj"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vS = Ae("Menu", [["line", {
    x1: "4",
    x2: "20",
    y1: "12",
    y2: "12",
    key: "1e0a9i"
}], ["line", {
    x1: "4",
    x2: "20",
    y1: "6",
    y2: "6",
    key: "1owob3"
}], ["line", {
    x1: "4",
    x2: "20",
    y1: "18",
    y2: "18",
    key: "yk5zj1"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wu = Ae("Phone", [["path", {
    d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
    key: "foiqr5"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yS = Ae("Plane", [["path", {
    d: "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z",
    key: "1v9wt8"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xS = Ae("Send", [["path", {
    d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
    key: "1ffxy3"
}], ["path", {
    d: "m21.854 2.147-10.94 10.939",
    key: "12cjpa"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lf = Ae("Star", [["path", {
    d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
    key: "r04s7s"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wS = Ae("Tag", [["path", {
    d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
    key: "vktsd0"
}], ["circle", {
    cx: "7.5",
    cy: "7.5",
    r: ".5",
    fill: "currentColor",
    key: "kqv944"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const SS = Ae("Users", [["path", {
    d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
    key: "1yyitq"
}], ["circle", {
    cx: "9",
    cy: "7",
    r: "4",
    key: "nufk8"
}], ["path", {
    d: "M22 21v-2a4 4 0 0 0-3-3.87",
    key: "kshegd"
}], ["path", {
    d: "M16 3.13a4 4 0 0 1 0 7.75",
    key: "1da9ce"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yg = Ae("X", [["path", {
    d: "M18 6 6 18",
    key: "1bl5f8"
}], ["path", {
    d: "m6 6 12 12",
    key: "d8bk6v"
}]])
  , jc = "-"
  , ES = e => {
    const t = bS(e)
      , {conflictingClassGroups: n, conflictingClassGroupModifiers: r} = e;
    return {
        getClassGroupId: s => {
            const l = s.split(jc);
            return l[0] === "" && l.length !== 1 && l.shift(),
            xg(l, t) || CS(s)
        }
        ,
        getConflictingClassGroupIds: (s, l) => {
            const a = n[s] || [];
            return l && r[s] ? [...a, ...r[s]] : a
        }
    }
}
  , xg = (e, t) => {
    var s;
    if (e.length === 0)
        return t.classGroupId;
    const n = e[0]
      , r = t.nextPart.get(n)
      , o = r ? xg(e.slice(1), r) : void 0;
    if (o)
        return o;
    if (t.validators.length === 0)
        return;
    const i = e.join(jc);
    return (s = t.validators.find( ({validator: l}) => l(i))) == null ? void 0 : s.classGroupId
}
  , Df = /^\[(.+)\]$/
  , CS = e => {
    if (Df.test(e)) {
        const t = Df.exec(e)[1]
          , n = t == null ? void 0 : t.substring(0, t.indexOf(":"));
        if (n)
            return "arbitrary.." + n
    }
}
  , bS = e => {
    const {theme: t, prefix: n} = e
      , r = {
        nextPart: new Map,
        validators: []
    };
    return TS(Object.entries(e.classGroups), n).forEach( ([i,s]) => {
        Su(s, r, i, t)
    }
    ),
    r
}
  , Su = (e, t, n, r) => {
    e.forEach(o => {
        if (typeof o == "string") {
            const i = o === "" ? t : If(t, o);
            i.classGroupId = n;
            return
        }
        if (typeof o == "function") {
            if (kS(o)) {
                Su(o(r), t, n, r);
                return
            }
            t.validators.push({
                validator: o,
                classGroupId: n
            });
            return
        }
        Object.entries(o).forEach( ([i,s]) => {
            Su(s, If(t, i), n, r)
        }
        )
    }
    )
}
  , If = (e, t) => {
    let n = e;
    return t.split(jc).forEach(r => {
        n.nextPart.has(r) || n.nextPart.set(r, {
            nextPart: new Map,
            validators: []
        }),
        n = n.nextPart.get(r)
    }
    ),
    n
}
  , kS = e => e.isThemeGetter
  , TS = (e, t) => t ? e.map( ([n,r]) => {
    const o = r.map(i => typeof i == "string" ? t + i : typeof i == "object" ? Object.fromEntries(Object.entries(i).map( ([s,l]) => [t + s, l])) : i);
    return [n, o]
}
) : e
  , PS = e => {
    if (e < 1)
        return {
            get: () => {}
            ,
            set: () => {}
        };
    let t = 0
      , n = new Map
      , r = new Map;
    const o = (i, s) => {
        n.set(i, s),
        t++,
        t > e && (t = 0,
        r = n,
        n = new Map)
    }
    ;
    return {
        get(i) {
            let s = n.get(i);
            if (s !== void 0)
                return s;
            if ((s = r.get(i)) !== void 0)
                return o(i, s),
                s
        },
        set(i, s) {
            n.has(i) ? n.set(i, s) : o(i, s)
        }
    }
}
  , wg = "!"
  , NS = e => {
    const {separator: t, experimentalParseClassName: n} = e
      , r = t.length === 1
      , o = t[0]
      , i = t.length
      , s = l => {
        const a = [];
        let u = 0, c = 0, f;
        for (let x = 0; x < l.length; x++) {
            let g = l[x];
            if (u === 0) {
                if (g === o && (r || l.slice(x, x + i) === t)) {
                    a.push(l.slice(c, x)),
                    c = x + i;
                    continue
                }
                if (g === "/") {
                    f = x;
                    continue
                }
            }
            g === "[" ? u++ : g === "]" && u--
        }
        const h = a.length === 0 ? l : l.substring(c)
          , d = h.startsWith(wg)
          , w = d ? h.substring(1) : h
          , y = f && f > c ? f - c : void 0;
        return {
            modifiers: a,
            hasImportantModifier: d,
            baseClassName: w,
            maybePostfixModifierPosition: y
        }
    }
    ;
    return n ? l => n({
        className: l,
        parseClassName: s
    }) : s
}
  , RS = e => {
    if (e.length <= 1)
        return e;
    const t = [];
    let n = [];
    return e.forEach(r => {
        r[0] === "[" ? (t.push(...n.sort(), r),
        n = []) : n.push(r)
    }
    ),
    t.push(...n.sort()),
    t
}
  , jS = e => ({
    cache: PS(e.cacheSize),
    parseClassName: NS(e),
    ...ES(e)
})
  , AS = /\s+/
  , OS = (e, t) => {
    const {parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: o} = t
      , i = []
      , s = e.trim().split(AS);
    let l = "";
    for (let a = s.length - 1; a >= 0; a -= 1) {
        const u = s[a]
          , {modifiers: c, hasImportantModifier: f, baseClassName: h, maybePostfixModifierPosition: d} = n(u);
        let w = !!d
          , y = r(w ? h.substring(0, d) : h);
        if (!y) {
            if (!w) {
                l = u + (l.length > 0 ? " " + l : l);
                continue
            }
            if (y = r(h),
            !y) {
                l = u + (l.length > 0 ? " " + l : l);
                continue
            }
            w = !1
        }
        const x = RS(c).join(":")
          , g = f ? x + wg : x
          , p = g + y;
        if (i.includes(p))
            continue;
        i.push(p);
        const v = o(y, w);
        for (let E = 0; E < v.length; ++E) {
            const C = v[E];
            i.push(g + C)
        }
        l = u + (l.length > 0 ? " " + l : l)
    }
    return l
}
;
function _S() {
    let e = 0, t, n, r = "";
    for (; e < arguments.length; )
        (t = arguments[e++]) && (n = Sg(t)) && (r && (r += " "),
        r += n);
    return r
}
const Sg = e => {
    if (typeof e == "string")
        return e;
    let t, n = "";
    for (let r = 0; r < e.length; r++)
        e[r] && (t = Sg(e[r])) && (n && (n += " "),
        n += t);
    return n
}
;
function MS(e, ...t) {
    let n, r, o, i = s;
    function s(a) {
        const u = t.reduce( (c, f) => f(c), e());
        return n = jS(u),
        r = n.cache.get,
        o = n.cache.set,
        i = l,
        l(a)
    }
    function l(a) {
        const u = r(a);
        if (u)
            return u;
        const c = OS(a, n);
        return o(a, c),
        c
    }
    return function() {
        return i(_S.apply(null, arguments))
    }
}
const re = e => {
    const t = n => n[e] || [];
    return t.isThemeGetter = !0,
    t
}
  , Eg = /^\[(?:([a-z-]+):)?(.+)\]$/i
  , LS = /^\d+\/\d+$/
  , DS = new Set(["px", "full", "screen"])
  , IS = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/
  , FS = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/
  , zS = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/
  , $S = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/
  , BS = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/
  , Bt = e => Wr(e) || DS.has(e) || LS.test(e)
  , dn = e => ho(e, "length", GS)
  , Wr = e => !!e && !Number.isNaN(Number(e))
  , la = e => ho(e, "number", Wr)
  , Ro = e => !!e && Number.isInteger(Number(e))
  , US = e => e.endsWith("%") && Wr(e.slice(0, -1))
  , W = e => Eg.test(e)
  , fn = e => IS.test(e)
  , HS = new Set(["length", "size", "percentage"])
  , VS = e => ho(e, HS, Cg)
  , WS = e => ho(e, "position", Cg)
  , QS = new Set(["image", "url"])
  , KS = e => ho(e, QS, XS)
  , YS = e => ho(e, "", qS)
  , jo = () => !0
  , ho = (e, t, n) => {
    const r = Eg.exec(e);
    return r ? r[1] ? typeof t == "string" ? r[1] === t : t.has(r[1]) : n(r[2]) : !1
}
  , GS = e => FS.test(e) && !zS.test(e)
  , Cg = () => !1
  , qS = e => $S.test(e)
  , XS = e => BS.test(e)
  , ZS = () => {
    const e = re("colors")
      , t = re("spacing")
      , n = re("blur")
      , r = re("brightness")
      , o = re("borderColor")
      , i = re("borderRadius")
      , s = re("borderSpacing")
      , l = re("borderWidth")
      , a = re("contrast")
      , u = re("grayscale")
      , c = re("hueRotate")
      , f = re("invert")
      , h = re("gap")
      , d = re("gradientColorStops")
      , w = re("gradientColorStopPositions")
      , y = re("inset")
      , x = re("margin")
      , g = re("opacity")
      , p = re("padding")
      , v = re("saturate")
      , E = re("scale")
      , C = re("sepia")
      , b = re("skew")
      , k = re("space")
      , j = re("translate")
      , _ = () => ["auto", "contain", "none"]
      , O = () => ["auto", "hidden", "clip", "visible", "scroll"]
      , z = () => ["auto", W, t]
      , I = () => [W, t]
      , Q = () => ["", Bt, dn]
      , M = () => ["auto", Wr, W]
      , G = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"]
      , $ = () => ["solid", "dashed", "dotted", "double", "none"]
      , H = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"]
      , P = () => ["start", "end", "center", "between", "around", "evenly", "stretch"]
      , R = () => ["", "0", W]
      , L = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"]
      , V = () => [Wr, W];
    return {
        cacheSize: 500,
        separator: ":",
        theme: {
            colors: [jo],
            spacing: [Bt, dn],
            blur: ["none", "", fn, W],
            brightness: V(),
            borderColor: [e],
            borderRadius: ["none", "", "full", fn, W],
            borderSpacing: I(),
            borderWidth: Q(),
            contrast: V(),
            grayscale: R(),
            hueRotate: V(),
            invert: R(),
            gap: I(),
            gradientColorStops: [e],
            gradientColorStopPositions: [US, dn],
            inset: z(),
            margin: z(),
            opacity: V(),
            padding: I(),
            saturate: V(),
            scale: V(),
            sepia: R(),
            skew: V(),
            space: I(),
            translate: I()
        },
        classGroups: {
            aspect: [{
                aspect: ["auto", "square", "video", W]
            }],
            container: ["container"],
            columns: [{
                columns: [fn]
            }],
            "break-after": [{
                "break-after": L()
            }],
            "break-before": [{
                "break-before": L()
            }],
            "break-inside": [{
                "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
            }],
            "box-decoration": [{
                "box-decoration": ["slice", "clone"]
            }],
            box: [{
                box: ["border", "content"]
            }],
            display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
            float: [{
                float: ["right", "left", "none", "start", "end"]
            }],
            clear: [{
                clear: ["left", "right", "both", "none", "start", "end"]
            }],
            isolation: ["isolate", "isolation-auto"],
            "object-fit": [{
                object: ["contain", "cover", "fill", "none", "scale-down"]
            }],
            "object-position": [{
                object: [...G(), W]
            }],
            overflow: [{
                overflow: O()
            }],
            "overflow-x": [{
                "overflow-x": O()
            }],
            "overflow-y": [{
                "overflow-y": O()
            }],
            overscroll: [{
                overscroll: _()
            }],
            "overscroll-x": [{
                "overscroll-x": _()
            }],
            "overscroll-y": [{
                "overscroll-y": _()
            }],
            position: ["static", "fixed", "absolute", "relative", "sticky"],
            inset: [{
                inset: [y]
            }],
            "inset-x": [{
                "inset-x": [y]
            }],
            "inset-y": [{
                "inset-y": [y]
            }],
            start: [{
                start: [y]
            }],
            end: [{
                end: [y]
            }],
            top: [{
                top: [y]
            }],
            right: [{
                right: [y]
            }],
            bottom: [{
                bottom: [y]
            }],
            left: [{
                left: [y]
            }],
            visibility: ["visible", "invisible", "collapse"],
            z: [{
                z: ["auto", Ro, W]
            }],
            basis: [{
                basis: z()
            }],
            "flex-direction": [{
                flex: ["row", "row-reverse", "col", "col-reverse"]
            }],
            "flex-wrap": [{
                flex: ["wrap", "wrap-reverse", "nowrap"]
            }],
            flex: [{
                flex: ["1", "auto", "initial", "none", W]
            }],
            grow: [{
                grow: R()
            }],
            shrink: [{
                shrink: R()
            }],
            order: [{
                order: ["first", "last", "none", Ro, W]
            }],
            "grid-cols": [{
                "grid-cols": [jo]
            }],
            "col-start-end": [{
                col: ["auto", {
                    span: ["full", Ro, W]
                }, W]
            }],
            "col-start": [{
                "col-start": M()
            }],
            "col-end": [{
                "col-end": M()
            }],
            "grid-rows": [{
                "grid-rows": [jo]
            }],
            "row-start-end": [{
                row: ["auto", {
                    span: [Ro, W]
                }, W]
            }],
            "row-start": [{
                "row-start": M()
            }],
            "row-end": [{
                "row-end": M()
            }],
            "grid-flow": [{
                "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
            }],
            "auto-cols": [{
                "auto-cols": ["auto", "min", "max", "fr", W]
            }],
            "auto-rows": [{
                "auto-rows": ["auto", "min", "max", "fr", W]
            }],
            gap: [{
                gap: [h]
            }],
            "gap-x": [{
                "gap-x": [h]
            }],
            "gap-y": [{
                "gap-y": [h]
            }],
            "justify-content": [{
                justify: ["normal", ...P()]
            }],
            "justify-items": [{
                "justify-items": ["start", "end", "center", "stretch"]
            }],
            "justify-self": [{
                "justify-self": ["auto", "start", "end", "center", "stretch"]
            }],
            "align-content": [{
                content: ["normal", ...P(), "baseline"]
            }],
            "align-items": [{
                items: ["start", "end", "center", "baseline", "stretch"]
            }],
            "align-self": [{
                self: ["auto", "start", "end", "center", "stretch", "baseline"]
            }],
            "place-content": [{
                "place-content": [...P(), "baseline"]
            }],
            "place-items": [{
                "place-items": ["start", "end", "center", "baseline", "stretch"]
            }],
            "place-self": [{
                "place-self": ["auto", "start", "end", "center", "stretch"]
            }],
            p: [{
                p: [p]
            }],
            px: [{
                px: [p]
            }],
            py: [{
                py: [p]
            }],
            ps: [{
                ps: [p]
            }],
            pe: [{
                pe: [p]
            }],
            pt: [{
                pt: [p]
            }],
            pr: [{
                pr: [p]
            }],
            pb: [{
                pb: [p]
            }],
            pl: [{
                pl: [p]
            }],
            m: [{
                m: [x]
            }],
            mx: [{
                mx: [x]
            }],
            my: [{
                my: [x]
            }],
            ms: [{
                ms: [x]
            }],
            me: [{
                me: [x]
            }],
            mt: [{
                mt: [x]
            }],
            mr: [{
                mr: [x]
            }],
            mb: [{
                mb: [x]
            }],
            ml: [{
                ml: [x]
            }],
            "space-x": [{
                "space-x": [k]
            }],
            "space-x-reverse": ["space-x-reverse"],
            "space-y": [{
                "space-y": [k]
            }],
            "space-y-reverse": ["space-y-reverse"],
            w: [{
                w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", W, t]
            }],
            "min-w": [{
                "min-w": [W, t, "min", "max", "fit"]
            }],
            "max-w": [{
                "max-w": [W, t, "none", "full", "min", "max", "fit", "prose", {
                    screen: [fn]
                }, fn]
            }],
            h: [{
                h: [W, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            "min-h": [{
                "min-h": [W, t, "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            "max-h": [{
                "max-h": [W, t, "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            size: [{
                size: [W, t, "auto", "min", "max", "fit"]
            }],
            "font-size": [{
                text: ["base", fn, dn]
            }],
            "font-smoothing": ["antialiased", "subpixel-antialiased"],
            "font-style": ["italic", "not-italic"],
            "font-weight": [{
                font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", la]
            }],
            "font-family": [{
                font: [jo]
            }],
            "fvn-normal": ["normal-nums"],
            "fvn-ordinal": ["ordinal"],
            "fvn-slashed-zero": ["slashed-zero"],
            "fvn-figure": ["lining-nums", "oldstyle-nums"],
            "fvn-spacing": ["proportional-nums", "tabular-nums"],
            "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
            tracking: [{
                tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", W]
            }],
            "line-clamp": [{
                "line-clamp": ["none", Wr, la]
            }],
            leading: [{
                leading: ["none", "tight", "snug", "normal", "relaxed", "loose", Bt, W]
            }],
            "list-image": [{
                "list-image": ["none", W]
            }],
            "list-style-type": [{
                list: ["none", "disc", "decimal", W]
            }],
            "list-style-position": [{
                list: ["inside", "outside"]
            }],
            "placeholder-color": [{
                placeholder: [e]
            }],
            "placeholder-opacity": [{
                "placeholder-opacity": [g]
            }],
            "text-alignment": [{
                text: ["left", "center", "right", "justify", "start", "end"]
            }],
            "text-color": [{
                text: [e]
            }],
            "text-opacity": [{
                "text-opacity": [g]
            }],
            "text-decoration": ["underline", "overline", "line-through", "no-underline"],
            "text-decoration-style": [{
                decoration: [...$(), "wavy"]
            }],
            "text-decoration-thickness": [{
                decoration: ["auto", "from-font", Bt, dn]
            }],
            "underline-offset": [{
                "underline-offset": ["auto", Bt, W]
            }],
            "text-decoration-color": [{
                decoration: [e]
            }],
            "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
            "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
            "text-wrap": [{
                text: ["wrap", "nowrap", "balance", "pretty"]
            }],
            indent: [{
                indent: I()
            }],
            "vertical-align": [{
                align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", W]
            }],
            whitespace: [{
                whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
            }],
            break: [{
                break: ["normal", "words", "all", "keep"]
            }],
            hyphens: [{
                hyphens: ["none", "manual", "auto"]
            }],
            content: [{
                content: ["none", W]
            }],
            "bg-attachment": [{
                bg: ["fixed", "local", "scroll"]
            }],
            "bg-clip": [{
                "bg-clip": ["border", "padding", "content", "text"]
            }],
            "bg-opacity": [{
                "bg-opacity": [g]
            }],
            "bg-origin": [{
                "bg-origin": ["border", "padding", "content"]
            }],
            "bg-position": [{
                bg: [...G(), WS]
            }],
            "bg-repeat": [{
                bg: ["no-repeat", {
                    repeat: ["", "x", "y", "round", "space"]
                }]
            }],
            "bg-size": [{
                bg: ["auto", "cover", "contain", VS]
            }],
            "bg-image": [{
                bg: ["none", {
                    "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
                }, KS]
            }],
            "bg-color": [{
                bg: [e]
            }],
            "gradient-from-pos": [{
                from: [w]
            }],
            "gradient-via-pos": [{
                via: [w]
            }],
            "gradient-to-pos": [{
                to: [w]
            }],
            "gradient-from": [{
                from: [d]
            }],
            "gradient-via": [{
                via: [d]
            }],
            "gradient-to": [{
                to: [d]
            }],
            rounded: [{
                rounded: [i]
            }],
            "rounded-s": [{
                "rounded-s": [i]
            }],
            "rounded-e": [{
                "rounded-e": [i]
            }],
            "rounded-t": [{
                "rounded-t": [i]
            }],
            "rounded-r": [{
                "rounded-r": [i]
            }],
            "rounded-b": [{
                "rounded-b": [i]
            }],
            "rounded-l": [{
                "rounded-l": [i]
            }],
            "rounded-ss": [{
                "rounded-ss": [i]
            }],
            "rounded-se": [{
                "rounded-se": [i]
            }],
            "rounded-ee": [{
                "rounded-ee": [i]
            }],
            "rounded-es": [{
                "rounded-es": [i]
            }],
            "rounded-tl": [{
                "rounded-tl": [i]
            }],
            "rounded-tr": [{
                "rounded-tr": [i]
            }],
            "rounded-br": [{
                "rounded-br": [i]
            }],
            "rounded-bl": [{
                "rounded-bl": [i]
            }],
            "border-w": [{
                border: [l]
            }],
            "border-w-x": [{
                "border-x": [l]
            }],
            "border-w-y": [{
                "border-y": [l]
            }],
            "border-w-s": [{
                "border-s": [l]
            }],
            "border-w-e": [{
                "border-e": [l]
            }],
            "border-w-t": [{
                "border-t": [l]
            }],
            "border-w-r": [{
                "border-r": [l]
            }],
            "border-w-b": [{
                "border-b": [l]
            }],
            "border-w-l": [{
                "border-l": [l]
            }],
            "border-opacity": [{
                "border-opacity": [g]
            }],
            "border-style": [{
                border: [...$(), "hidden"]
            }],
            "divide-x": [{
                "divide-x": [l]
            }],
            "divide-x-reverse": ["divide-x-reverse"],
            "divide-y": [{
                "divide-y": [l]
            }],
            "divide-y-reverse": ["divide-y-reverse"],
            "divide-opacity": [{
                "divide-opacity": [g]
            }],
            "divide-style": [{
                divide: $()
            }],
            "border-color": [{
                border: [o]
            }],
            "border-color-x": [{
                "border-x": [o]
            }],
            "border-color-y": [{
                "border-y": [o]
            }],
            "border-color-s": [{
                "border-s": [o]
            }],
            "border-color-e": [{
                "border-e": [o]
            }],
            "border-color-t": [{
                "border-t": [o]
            }],
            "border-color-r": [{
                "border-r": [o]
            }],
            "border-color-b": [{
                "border-b": [o]
            }],
            "border-color-l": [{
                "border-l": [o]
            }],
            "divide-color": [{
                divide: [o]
            }],
            "outline-style": [{
                outline: ["", ...$()]
            }],
            "outline-offset": [{
                "outline-offset": [Bt, W]
            }],
            "outline-w": [{
                outline: [Bt, dn]
            }],
            "outline-color": [{
                outline: [e]
            }],
            "ring-w": [{
                ring: Q()
            }],
            "ring-w-inset": ["ring-inset"],
            "ring-color": [{
                ring: [e]
            }],
            "ring-opacity": [{
                "ring-opacity": [g]
            }],
            "ring-offset-w": [{
                "ring-offset": [Bt, dn]
            }],
            "ring-offset-color": [{
                "ring-offset": [e]
            }],
            shadow: [{
                shadow: ["", "inner", "none", fn, YS]
            }],
            "shadow-color": [{
                shadow: [jo]
            }],
            opacity: [{
                opacity: [g]
            }],
            "mix-blend": [{
                "mix-blend": [...H(), "plus-lighter", "plus-darker"]
            }],
            "bg-blend": [{
                "bg-blend": H()
            }],
            filter: [{
                filter: ["", "none"]
            }],
            blur: [{
                blur: [n]
            }],
            brightness: [{
                brightness: [r]
            }],
            contrast: [{
                contrast: [a]
            }],
            "drop-shadow": [{
                "drop-shadow": ["", "none", fn, W]
            }],
            grayscale: [{
                grayscale: [u]
            }],
            "hue-rotate": [{
                "hue-rotate": [c]
            }],
            invert: [{
                invert: [f]
            }],
            saturate: [{
                saturate: [v]
            }],
            sepia: [{
                sepia: [C]
            }],
            "backdrop-filter": [{
                "backdrop-filter": ["", "none"]
            }],
            "backdrop-blur": [{
                "backdrop-blur": [n]
            }],
            "backdrop-brightness": [{
                "backdrop-brightness": [r]
            }],
            "backdrop-contrast": [{
                "backdrop-contrast": [a]
            }],
            "backdrop-grayscale": [{
                "backdrop-grayscale": [u]
            }],
            "backdrop-hue-rotate": [{
                "backdrop-hue-rotate": [c]
            }],
            "backdrop-invert": [{
                "backdrop-invert": [f]
            }],
            "backdrop-opacity": [{
                "backdrop-opacity": [g]
            }],
            "backdrop-saturate": [{
                "backdrop-saturate": [v]
            }],
            "backdrop-sepia": [{
                "backdrop-sepia": [C]
            }],
            "border-collapse": [{
                border: ["collapse", "separate"]
            }],
            "border-spacing": [{
                "border-spacing": [s]
            }],
            "border-spacing-x": [{
                "border-spacing-x": [s]
            }],
            "border-spacing-y": [{
                "border-spacing-y": [s]
            }],
            "table-layout": [{
                table: ["auto", "fixed"]
            }],
            caption: [{
                caption: ["top", "bottom"]
            }],
            transition: [{
                transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", W]
            }],
            duration: [{
                duration: V()
            }],
            ease: [{
                ease: ["linear", "in", "out", "in-out", W]
            }],
            delay: [{
                delay: V()
            }],
            animate: [{
                animate: ["none", "spin", "ping", "pulse", "bounce", W]
            }],
            transform: [{
                transform: ["", "gpu", "none"]
            }],
            scale: [{
                scale: [E]
            }],
            "scale-x": [{
                "scale-x": [E]
            }],
            "scale-y": [{
                "scale-y": [E]
            }],
            rotate: [{
                rotate: [Ro, W]
            }],
            "translate-x": [{
                "translate-x": [j]
            }],
            "translate-y": [{
                "translate-y": [j]
            }],
            "skew-x": [{
                "skew-x": [b]
            }],
            "skew-y": [{
                "skew-y": [b]
            }],
            "transform-origin": [{
                origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", W]
            }],
            accent: [{
                accent: ["auto", e]
            }],
            appearance: [{
                appearance: ["none", "auto"]
            }],
            cursor: [{
                cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", W]
            }],
            "caret-color": [{
                caret: [e]
            }],
            "pointer-events": [{
                "pointer-events": ["none", "auto"]
            }],
            resize: [{
                resize: ["none", "y", "x", ""]
            }],
            "scroll-behavior": [{
                scroll: ["auto", "smooth"]
            }],
            "scroll-m": [{
                "scroll-m": I()
            }],
            "scroll-mx": [{
                "scroll-mx": I()
            }],
            "scroll-my": [{
                "scroll-my": I()
            }],
            "scroll-ms": [{
                "scroll-ms": I()
            }],
            "scroll-me": [{
                "scroll-me": I()
            }],
            "scroll-mt": [{
                "scroll-mt": I()
            }],
            "scroll-mr": [{
                "scroll-mr": I()
            }],
            "scroll-mb": [{
                "scroll-mb": I()
            }],
            "scroll-ml": [{
                "scroll-ml": I()
            }],
            "scroll-p": [{
                "scroll-p": I()
            }],
            "scroll-px": [{
                "scroll-px": I()
            }],
            "scroll-py": [{
                "scroll-py": I()
            }],
            "scroll-ps": [{
                "scroll-ps": I()
            }],
            "scroll-pe": [{
                "scroll-pe": I()
            }],
            "scroll-pt": [{
                "scroll-pt": I()
            }],
            "scroll-pr": [{
                "scroll-pr": I()
            }],
            "scroll-pb": [{
                "scroll-pb": I()
            }],
            "scroll-pl": [{
                "scroll-pl": I()
            }],
            "snap-align": [{
                snap: ["start", "end", "center", "align-none"]
            }],
            "snap-stop": [{
                snap: ["normal", "always"]
            }],
            "snap-type": [{
                snap: ["none", "x", "y", "both"]
            }],
            "snap-strictness": [{
                snap: ["mandatory", "proximity"]
            }],
            touch: [{
                touch: ["auto", "none", "manipulation"]
            }],
            "touch-x": [{
                "touch-pan": ["x", "left", "right"]
            }],
            "touch-y": [{
                "touch-pan": ["y", "up", "down"]
            }],
            "touch-pz": ["touch-pinch-zoom"],
            select: [{
                select: ["none", "text", "all", "auto"]
            }],
            "will-change": [{
                "will-change": ["auto", "scroll", "contents", "transform", W]
            }],
            fill: [{
                fill: [e, "none"]
            }],
            "stroke-w": [{
                stroke: [Bt, dn, la]
            }],
            stroke: [{
                stroke: [e, "none"]
            }],
            sr: ["sr-only", "not-sr-only"],
            "forced-color-adjust": [{
                "forced-color-adjust": ["auto", "none"]
            }]
        },
        conflictingClassGroups: {
            overflow: ["overflow-x", "overflow-y"],
            overscroll: ["overscroll-x", "overscroll-y"],
            inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
            "inset-x": ["right", "left"],
            "inset-y": ["top", "bottom"],
            flex: ["basis", "grow", "shrink"],
            gap: ["gap-x", "gap-y"],
            p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
            px: ["pr", "pl"],
            py: ["pt", "pb"],
            m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
            mx: ["mr", "ml"],
            my: ["mt", "mb"],
            size: ["w", "h"],
            "font-size": ["leading"],
            "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
            "fvn-ordinal": ["fvn-normal"],
            "fvn-slashed-zero": ["fvn-normal"],
            "fvn-figure": ["fvn-normal"],
            "fvn-spacing": ["fvn-normal"],
            "fvn-fraction": ["fvn-normal"],
            "line-clamp": ["display", "overflow"],
            rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
            "rounded-s": ["rounded-ss", "rounded-es"],
            "rounded-e": ["rounded-se", "rounded-ee"],
            "rounded-t": ["rounded-tl", "rounded-tr"],
            "rounded-r": ["rounded-tr", "rounded-br"],
            "rounded-b": ["rounded-br", "rounded-bl"],
            "rounded-l": ["rounded-tl", "rounded-bl"],
            "border-spacing": ["border-spacing-x", "border-spacing-y"],
            "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
            "border-w-x": ["border-w-r", "border-w-l"],
            "border-w-y": ["border-w-t", "border-w-b"],
            "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
            "border-color-x": ["border-color-r", "border-color-l"],
            "border-color-y": ["border-color-t", "border-color-b"],
            "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
            "scroll-mx": ["scroll-mr", "scroll-ml"],
            "scroll-my": ["scroll-mt", "scroll-mb"],
            "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
            "scroll-px": ["scroll-pr", "scroll-pl"],
            "scroll-py": ["scroll-pt", "scroll-pb"],
            touch: ["touch-x", "touch-y", "touch-pz"],
            "touch-x": ["touch"],
            "touch-y": ["touch"],
            "touch-pz": ["touch"]
        },
        conflictingClassGroupModifiers: {
            "font-size": ["leading"]
        }
    }
}
  , JS = MS(ZS);
function Ft(...e) {
    return JS(mg(e))
}
const eE = lS
  , bg = S.forwardRef( ({className: e, ...t}, n) => m.jsx(ag, {
    ref: n,
    className: Ft("fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]", e),
    ...t
}));
bg.displayName = ag.displayName;
const tE = Rc("group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full", {
    variants: {
        variant: {
            default: "border bg-background text-foreground",
            destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
        }
    },
    defaultVariants: {
        variant: "default"
    }
})
  , kg = S.forwardRef( ({className: e, variant: t, ...n}, r) => m.jsx(ug, {
    ref: r,
    className: Ft(tE({
        variant: t
    }), e),
    ...n
}));
kg.displayName = ug.displayName;
const nE = S.forwardRef( ({className: e, ...t}, n) => m.jsx(fg, {
    ref: n,
    className: Ft("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors group-[.destructive]:border-muted/40 hover:bg-secondary group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 group-[.destructive]:focus:ring-destructive disabled:pointer-events-none disabled:opacity-50", e),
    ...t
}));
nE.displayName = fg.displayName;
const Tg = S.forwardRef( ({className: e, ...t}, n) => m.jsx(pg, {
    ref: n,
    className: Ft("absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity group-hover:opacity-100 group-[.destructive]:text-red-300 hover:text-foreground group-[.destructive]:hover:text-red-50 focus:opacity-100 focus:outline-none focus:ring-2 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600", e),
    "toast-close": "",
    ...t,
    children: m.jsx(yg, {
        className: "h-4 w-4"
    })
}));
Tg.displayName = pg.displayName;
const Pg = S.forwardRef( ({className: e, ...t}, n) => m.jsx(cg, {
    ref: n,
    className: Ft("text-sm font-semibold", e),
    ...t
}));
Pg.displayName = cg.displayName;
const Ng = S.forwardRef( ({className: e, ...t}, n) => m.jsx(dg, {
    ref: n,
    className: Ft("text-sm opacity-90", e),
    ...t
}));
Ng.displayName = dg.displayName;
function rE() {
    const {toasts: e} = hw();
    return m.jsxs(eE, {
        children: [e.map(function({id: t, title: n, description: r, action: o, ...i}) {
            return m.jsxs(kg, {
                ...i,
                children: [m.jsxs("div", {
                    className: "grid gap-1",
                    children: [n && m.jsx(Pg, {
                        children: n
                    }), r && m.jsx(Ng, {
                        children: r
                    })]
                }), o, m.jsx(Tg, {})]
            }, t)
        }), m.jsx(bg, {})]
    })
}
const oE = ["top", "right", "bottom", "left"]
  , zn = Math.min
  , Ke = Math.max
  , Us = Math.round
  , Gi = Math.floor
  , Dt = e => ({
    x: e,
    y: e
})
  , iE = {
    left: "right",
    right: "left",
    bottom: "top",
    top: "bottom"
}
  , sE = {
    start: "end",
    end: "start"
};
function Eu(e, t, n) {
    return Ke(e, zn(t, n))
}
function en(e, t) {
    return typeof e == "function" ? e(t) : e
}
function tn(e) {
    return e.split("-")[0]
}
function mo(e) {
    return e.split("-")[1]
}
function Ac(e) {
    return e === "x" ? "y" : "x"
}
function Oc(e) {
    return e === "y" ? "height" : "width"
}
const lE = new Set(["top", "bottom"]);
function _t(e) {
    return lE.has(tn(e)) ? "y" : "x"
}
function _c(e) {
    return Ac(_t(e))
}
function aE(e, t, n) {
    n === void 0 && (n = !1);
    const r = mo(e)
      , o = _c(e)
      , i = Oc(o);
    let s = o === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
    return t.reference[i] > t.floating[i] && (s = Hs(s)),
    [s, Hs(s)]
}
function uE(e) {
    const t = Hs(e);
    return [Cu(e), t, Cu(t)]
}
function Cu(e) {
    return e.replace(/start|end/g, t => sE[t])
}
const Ff = ["left", "right"]
  , zf = ["right", "left"]
  , cE = ["top", "bottom"]
  , dE = ["bottom", "top"];
function fE(e, t, n) {
    switch (e) {
    case "top":
    case "bottom":
        return n ? t ? zf : Ff : t ? Ff : zf;
    case "left":
    case "right":
        return t ? cE : dE;
    default:
        return []
    }
}
function pE(e, t, n, r) {
    const o = mo(e);
    let i = fE(tn(e), n === "start", r);
    return o && (i = i.map(s => s + "-" + o),
    t && (i = i.concat(i.map(Cu)))),
    i
}
function Hs(e) {
    return e.replace(/left|right|bottom|top/g, t => iE[t])
}
function hE(e) {
    return {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        ...e
    }
}
function Rg(e) {
    return typeof e != "number" ? hE(e) : {
        top: e,
        right: e,
        bottom: e,
        left: e
    }
}
function Vs(e) {
    const {x: t, y: n, width: r, height: o} = e;
    return {
        width: r,
        height: o,
        top: n,
        left: t,
        right: t + r,
        bottom: n + o,
        x: t,
        y: n
    }
}
function $f(e, t, n) {
    let {reference: r, floating: o} = e;
    const i = _t(t)
      , s = _c(t)
      , l = Oc(s)
      , a = tn(t)
      , u = i === "y"
      , c = r.x + r.width / 2 - o.width / 2
      , f = r.y + r.height / 2 - o.height / 2
      , h = r[l] / 2 - o[l] / 2;
    let d;
    switch (a) {
    case "top":
        d = {
            x: c,
            y: r.y - o.height
        };
        break;
    case "bottom":
        d = {
            x: c,
            y: r.y + r.height
        };
        break;
    case "right":
        d = {
            x: r.x + r.width,
            y: f
        };
        break;
    case "left":
        d = {
            x: r.x - o.width,
            y: f
        };
        break;
    default:
        d = {
            x: r.x,
            y: r.y
        }
    }
    switch (mo(t)) {
    case "start":
        d[s] -= h * (n && u ? -1 : 1);
        break;
    case "end":
        d[s] += h * (n && u ? -1 : 1);
        break
    }
    return d
}
const mE = async (e, t, n) => {
    const {placement: r="bottom", strategy: o="absolute", middleware: i=[], platform: s} = n
      , l = i.filter(Boolean)
      , a = await (s.isRTL == null ? void 0 : s.isRTL(t));
    let u = await s.getElementRects({
        reference: e,
        floating: t,
        strategy: o
    })
      , {x: c, y: f} = $f(u, r, a)
      , h = r
      , d = {}
      , w = 0;
    for (let y = 0; y < l.length; y++) {
        const {name: x, fn: g} = l[y]
          , {x: p, y: v, data: E, reset: C} = await g({
            x: c,
            y: f,
            initialPlacement: r,
            placement: h,
            strategy: o,
            middlewareData: d,
            rects: u,
            platform: s,
            elements: {
                reference: e,
                floating: t
            }
        });
        c = p ?? c,
        f = v ?? f,
        d = {
            ...d,
            [x]: {
                ...d[x],
                ...E
            }
        },
        C && w <= 50 && (w++,
        typeof C == "object" && (C.placement && (h = C.placement),
        C.rects && (u = C.rects === !0 ? await s.getElementRects({
            reference: e,
            floating: t,
            strategy: o
        }) : C.rects),
        {x: c, y: f} = $f(u, h, a)),
        y = -1)
    }
    return {
        x: c,
        y: f,
        placement: h,
        strategy: o,
        middlewareData: d
    }
}
;
async function ci(e, t) {
    var n;
    t === void 0 && (t = {});
    const {x: r, y: o, platform: i, rects: s, elements: l, strategy: a} = e
      , {boundary: u="clippingAncestors", rootBoundary: c="viewport", elementContext: f="floating", altBoundary: h=!1, padding: d=0} = en(t, e)
      , w = Rg(d)
      , x = l[h ? f === "floating" ? "reference" : "floating" : f]
      , g = Vs(await i.getClippingRect({
        element: (n = await (i.isElement == null ? void 0 : i.isElement(x))) == null || n ? x : x.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(l.floating)),
        boundary: u,
        rootBoundary: c,
        strategy: a
    }))
      , p = f === "floating" ? {
        x: r,
        y: o,
        width: s.floating.width,
        height: s.floating.height
    } : s.reference
      , v = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(l.floating))
      , E = await (i.isElement == null ? void 0 : i.isElement(v)) ? await (i.getScale == null ? void 0 : i.getScale(v)) || {
        x: 1,
        y: 1
    } : {
        x: 1,
        y: 1
    }
      , C = Vs(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
        elements: l,
        rect: p,
        offsetParent: v,
        strategy: a
    }) : p);
    return {
        top: (g.top - C.top + w.top) / E.y,
        bottom: (C.bottom - g.bottom + w.bottom) / E.y,
        left: (g.left - C.left + w.left) / E.x,
        right: (C.right - g.right + w.right) / E.x
    }
}
const gE = e => ({
    name: "arrow",
    options: e,
    async fn(t) {
        const {x: n, y: r, placement: o, rects: i, platform: s, elements: l, middlewareData: a} = t
          , {element: u, padding: c=0} = en(e, t) || {};
        if (u == null)
            return {};
        const f = Rg(c)
          , h = {
            x: n,
            y: r
        }
          , d = _c(o)
          , w = Oc(d)
          , y = await s.getDimensions(u)
          , x = d === "y"
          , g = x ? "top" : "left"
          , p = x ? "bottom" : "right"
          , v = x ? "clientHeight" : "clientWidth"
          , E = i.reference[w] + i.reference[d] - h[d] - i.floating[w]
          , C = h[d] - i.reference[d]
          , b = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(u));
        let k = b ? b[v] : 0;
        (!k || !await (s.isElement == null ? void 0 : s.isElement(b))) && (k = l.floating[v] || i.floating[w]);
        const j = E / 2 - C / 2
          , _ = k / 2 - y[w] / 2 - 1
          , O = zn(f[g], _)
          , z = zn(f[p], _)
          , I = O
          , Q = k - y[w] - z
          , M = k / 2 - y[w] / 2 + j
          , G = Eu(I, M, Q)
          , $ = !a.arrow && mo(o) != null && M !== G && i.reference[w] / 2 - (M < I ? O : z) - y[w] / 2 < 0
          , H = $ ? M < I ? M - I : M - Q : 0;
        return {
            [d]: h[d] + H,
            data: {
                [d]: G,
                centerOffset: M - G - H,
                ...$ && {
                    alignmentOffset: H
                }
            },
            reset: $
        }
    }
})
  , vE = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "flip",
        options: e,
        async fn(t) {
            var n, r;
            const {placement: o, middlewareData: i, rects: s, initialPlacement: l, platform: a, elements: u} = t
              , {mainAxis: c=!0, crossAxis: f=!0, fallbackPlacements: h, fallbackStrategy: d="bestFit", fallbackAxisSideDirection: w="none", flipAlignment: y=!0, ...x} = en(e, t);
            if ((n = i.arrow) != null && n.alignmentOffset)
                return {};
            const g = tn(o)
              , p = _t(l)
              , v = tn(l) === l
              , E = await (a.isRTL == null ? void 0 : a.isRTL(u.floating))
              , C = h || (v || !y ? [Hs(l)] : uE(l))
              , b = w !== "none";
            !h && b && C.push(...pE(l, y, w, E));
            const k = [l, ...C]
              , j = await ci(t, x)
              , _ = [];
            let O = ((r = i.flip) == null ? void 0 : r.overflows) || [];
            if (c && _.push(j[g]),
            f) {
                const M = aE(o, s, E);
                _.push(j[M[0]], j[M[1]])
            }
            if (O = [...O, {
                placement: o,
                overflows: _
            }],
            !_.every(M => M <= 0)) {
                var z, I;
                const M = (((z = i.flip) == null ? void 0 : z.index) || 0) + 1
                  , G = k[M];
                if (G && (!(f === "alignment" ? p !== _t(G) : !1) || O.every(P => P.overflows[0] > 0 && _t(P.placement) === p)))
                    return {
                        data: {
                            index: M,
                            overflows: O
                        },
                        reset: {
                            placement: G
                        }
                    };
                let $ = (I = O.filter(H => H.overflows[0] <= 0).sort( (H, P) => H.overflows[1] - P.overflows[1])[0]) == null ? void 0 : I.placement;
                if (!$)
                    switch (d) {
                    case "bestFit":
                        {
                            var Q;
                            const H = (Q = O.filter(P => {
                                if (b) {
                                    const R = _t(P.placement);
                                    return R === p || R === "y"
                                }
                                return !0
                            }
                            ).map(P => [P.placement, P.overflows.filter(R => R > 0).reduce( (R, L) => R + L, 0)]).sort( (P, R) => P[1] - R[1])[0]) == null ? void 0 : Q[0];
                            H && ($ = H);
                            break
                        }
                    case "initialPlacement":
                        $ = l;
                        break
                    }
                if (o !== $)
                    return {
                        reset: {
                            placement: $
                        }
                    }
            }
            return {}
        }
    }
};
function Bf(e, t) {
    return {
        top: e.top - t.height,
        right: e.right - t.width,
        bottom: e.bottom - t.height,
        left: e.left - t.width
    }
}
function Uf(e) {
    return oE.some(t => e[t] >= 0)
}
const yE = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "hide",
        options: e,
        async fn(t) {
            const {rects: n} = t
              , {strategy: r="referenceHidden", ...o} = en(e, t);
            switch (r) {
            case "referenceHidden":
                {
                    const i = await ci(t, {
                        ...o,
                        elementContext: "reference"
                    })
                      , s = Bf(i, n.reference);
                    return {
                        data: {
                            referenceHiddenOffsets: s,
                            referenceHidden: Uf(s)
                        }
                    }
                }
            case "escaped":
                {
                    const i = await ci(t, {
                        ...o,
                        altBoundary: !0
                    })
                      , s = Bf(i, n.floating);
                    return {
                        data: {
                            escapedOffsets: s,
                            escaped: Uf(s)
                        }
                    }
                }
            default:
                return {}
            }
        }
    }
}
  , jg = new Set(["left", "top"]);
async function xE(e, t) {
    const {placement: n, platform: r, elements: o} = e
      , i = await (r.isRTL == null ? void 0 : r.isRTL(o.floating))
      , s = tn(n)
      , l = mo(n)
      , a = _t(n) === "y"
      , u = jg.has(s) ? -1 : 1
      , c = i && a ? -1 : 1
      , f = en(t, e);
    let {mainAxis: h, crossAxis: d, alignmentAxis: w} = typeof f == "number" ? {
        mainAxis: f,
        crossAxis: 0,
        alignmentAxis: null
    } : {
        mainAxis: f.mainAxis || 0,
        crossAxis: f.crossAxis || 0,
        alignmentAxis: f.alignmentAxis
    };
    return l && typeof w == "number" && (d = l === "end" ? w * -1 : w),
    a ? {
        x: d * c,
        y: h * u
    } : {
        x: h * u,
        y: d * c
    }
}
const wE = function(e) {
    return e === void 0 && (e = 0),
    {
        name: "offset",
        options: e,
        async fn(t) {
            var n, r;
            const {x: o, y: i, placement: s, middlewareData: l} = t
              , a = await xE(t, e);
            return s === ((n = l.offset) == null ? void 0 : n.placement) && (r = l.arrow) != null && r.alignmentOffset ? {} : {
                x: o + a.x,
                y: i + a.y,
                data: {
                    ...a,
                    placement: s
                }
            }
        }
    }
}
  , SE = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "shift",
        options: e,
        async fn(t) {
            const {x: n, y: r, placement: o} = t
              , {mainAxis: i=!0, crossAxis: s=!1, limiter: l={
                fn: x => {
                    let {x: g, y: p} = x;
                    return {
                        x: g,
                        y: p
                    }
                }
            }, ...a} = en(e, t)
              , u = {
                x: n,
                y: r
            }
              , c = await ci(t, a)
              , f = _t(tn(o))
              , h = Ac(f);
            let d = u[h]
              , w = u[f];
            if (i) {
                const x = h === "y" ? "top" : "left"
                  , g = h === "y" ? "bottom" : "right"
                  , p = d + c[x]
                  , v = d - c[g];
                d = Eu(p, d, v)
            }
            if (s) {
                const x = f === "y" ? "top" : "left"
                  , g = f === "y" ? "bottom" : "right"
                  , p = w + c[x]
                  , v = w - c[g];
                w = Eu(p, w, v)
            }
            const y = l.fn({
                ...t,
                [h]: d,
                [f]: w
            });
            return {
                ...y,
                data: {
                    x: y.x - n,
                    y: y.y - r,
                    enabled: {
                        [h]: i,
                        [f]: s
                    }
                }
            }
        }
    }
}
  , EE = function(e) {
    return e === void 0 && (e = {}),
    {
        options: e,
        fn(t) {
            const {x: n, y: r, placement: o, rects: i, middlewareData: s} = t
              , {offset: l=0, mainAxis: a=!0, crossAxis: u=!0} = en(e, t)
              , c = {
                x: n,
                y: r
            }
              , f = _t(o)
              , h = Ac(f);
            let d = c[h]
              , w = c[f];
            const y = en(l, t)
              , x = typeof y == "number" ? {
                mainAxis: y,
                crossAxis: 0
            } : {
                mainAxis: 0,
                crossAxis: 0,
                ...y
            };
            if (a) {
                const v = h === "y" ? "height" : "width"
                  , E = i.reference[h] - i.floating[v] + x.mainAxis
                  , C = i.reference[h] + i.reference[v] - x.mainAxis;
                d < E ? d = E : d > C && (d = C)
            }
            if (u) {
                var g, p;
                const v = h === "y" ? "width" : "height"
                  , E = jg.has(tn(o))
                  , C = i.reference[f] - i.floating[v] + (E && ((g = s.offset) == null ? void 0 : g[f]) || 0) + (E ? 0 : x.crossAxis)
                  , b = i.reference[f] + i.reference[v] + (E ? 0 : ((p = s.offset) == null ? void 0 : p[f]) || 0) - (E ? x.crossAxis : 0);
                w < C ? w = C : w > b && (w = b)
            }
            return {
                [h]: d,
                [f]: w
            }
        }
    }
}
  , CE = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "size",
        options: e,
        async fn(t) {
            var n, r;
            const {placement: o, rects: i, platform: s, elements: l} = t
              , {apply: a= () => {}
            , ...u} = en(e, t)
              , c = await ci(t, u)
              , f = tn(o)
              , h = mo(o)
              , d = _t(o) === "y"
              , {width: w, height: y} = i.floating;
            let x, g;
            f === "top" || f === "bottom" ? (x = f,
            g = h === (await (s.isRTL == null ? void 0 : s.isRTL(l.floating)) ? "start" : "end") ? "left" : "right") : (g = f,
            x = h === "end" ? "top" : "bottom");
            const p = y - c.top - c.bottom
              , v = w - c.left - c.right
              , E = zn(y - c[x], p)
              , C = zn(w - c[g], v)
              , b = !t.middlewareData.shift;
            let k = E
              , j = C;
            if ((n = t.middlewareData.shift) != null && n.enabled.x && (j = v),
            (r = t.middlewareData.shift) != null && r.enabled.y && (k = p),
            b && !h) {
                const O = Ke(c.left, 0)
                  , z = Ke(c.right, 0)
                  , I = Ke(c.top, 0)
                  , Q = Ke(c.bottom, 0);
                d ? j = w - 2 * (O !== 0 || z !== 0 ? O + z : Ke(c.left, c.right)) : k = y - 2 * (I !== 0 || Q !== 0 ? I + Q : Ke(c.top, c.bottom))
            }
            await a({
                ...t,
                availableWidth: j,
                availableHeight: k
            });
            const _ = await s.getDimensions(l.floating);
            return w !== _.width || y !== _.height ? {
                reset: {
                    rects: !0
                }
            } : {}
        }
    }
};
function vl() {
    return typeof window < "u"
}
function go(e) {
    return Ag(e) ? (e.nodeName || "").toLowerCase() : "#document"
}
function qe(e) {
    var t;
    return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window
}
function zt(e) {
    var t;
    return (t = (Ag(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement
}
function Ag(e) {
    return vl() ? e instanceof Node || e instanceof qe(e).Node : !1
}
function kt(e) {
    return vl() ? e instanceof Element || e instanceof qe(e).Element : !1
}
function It(e) {
    return vl() ? e instanceof HTMLElement || e instanceof qe(e).HTMLElement : !1
}
function Hf(e) {
    return !vl() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof qe(e).ShadowRoot
}
const bE = new Set(["inline", "contents"]);
function Ei(e) {
    const {overflow: t, overflowX: n, overflowY: r, display: o} = Tt(e);
    return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && !bE.has(o)
}
const kE = new Set(["table", "td", "th"]);
function TE(e) {
    return kE.has(go(e))
}
const PE = [":popover-open", ":modal"];
function yl(e) {
    return PE.some(t => {
        try {
            return e.matches(t)
        } catch {
            return !1
        }
    }
    )
}
const NE = ["transform", "translate", "scale", "rotate", "perspective"]
  , RE = ["transform", "translate", "scale", "rotate", "perspective", "filter"]
  , jE = ["paint", "layout", "strict", "content"];
function Mc(e) {
    const t = Lc()
      , n = kt(e) ? Tt(e) : e;
    return NE.some(r => n[r] ? n[r] !== "none" : !1) || (n.containerType ? n.containerType !== "normal" : !1) || !t && (n.backdropFilter ? n.backdropFilter !== "none" : !1) || !t && (n.filter ? n.filter !== "none" : !1) || RE.some(r => (n.willChange || "").includes(r)) || jE.some(r => (n.contain || "").includes(r))
}
function AE(e) {
    let t = $n(e);
    for (; It(t) && !ao(t); ) {
        if (Mc(t))
            return t;
        if (yl(t))
            return null;
        t = $n(t)
    }
    return null
}
function Lc() {
    return typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("-webkit-backdrop-filter", "none")
}
const OE = new Set(["html", "body", "#document"]);
function ao(e) {
    return OE.has(go(e))
}
function Tt(e) {
    return qe(e).getComputedStyle(e)
}
function xl(e) {
    return kt(e) ? {
        scrollLeft: e.scrollLeft,
        scrollTop: e.scrollTop
    } : {
        scrollLeft: e.scrollX,
        scrollTop: e.scrollY
    }
}
function $n(e) {
    if (go(e) === "html")
        return e;
    const t = e.assignedSlot || e.parentNode || Hf(e) && e.host || zt(e);
    return Hf(t) ? t.host : t
}
function Og(e) {
    const t = $n(e);
    return ao(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : It(t) && Ei(t) ? t : Og(t)
}
function di(e, t, n) {
    var r;
    t === void 0 && (t = []),
    n === void 0 && (n = !0);
    const o = Og(e)
      , i = o === ((r = e.ownerDocument) == null ? void 0 : r.body)
      , s = qe(o);
    if (i) {
        const l = bu(s);
        return t.concat(s, s.visualViewport || [], Ei(o) ? o : [], l && n ? di(l) : [])
    }
    return t.concat(o, di(o, [], n))
}
function bu(e) {
    return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null
}
function _g(e) {
    const t = Tt(e);
    let n = parseFloat(t.width) || 0
      , r = parseFloat(t.height) || 0;
    const o = It(e)
      , i = o ? e.offsetWidth : n
      , s = o ? e.offsetHeight : r
      , l = Us(n) !== i || Us(r) !== s;
    return l && (n = i,
    r = s),
    {
        width: n,
        height: r,
        $: l
    }
}
function Dc(e) {
    return kt(e) ? e : e.contextElement
}
function Qr(e) {
    const t = Dc(e);
    if (!It(t))
        return Dt(1);
    const n = t.getBoundingClientRect()
      , {width: r, height: o, $: i} = _g(t);
    let s = (i ? Us(n.width) : n.width) / r
      , l = (i ? Us(n.height) : n.height) / o;
    return (!s || !Number.isFinite(s)) && (s = 1),
    (!l || !Number.isFinite(l)) && (l = 1),
    {
        x: s,
        y: l
    }
}
const _E = Dt(0);
function Mg(e) {
    const t = qe(e);
    return !Lc() || !t.visualViewport ? _E : {
        x: t.visualViewport.offsetLeft,
        y: t.visualViewport.offsetTop
    }
}
function ME(e, t, n) {
    return t === void 0 && (t = !1),
    !n || t && n !== qe(e) ? !1 : t
}
function pr(e, t, n, r) {
    t === void 0 && (t = !1),
    n === void 0 && (n = !1);
    const o = e.getBoundingClientRect()
      , i = Dc(e);
    let s = Dt(1);
    t && (r ? kt(r) && (s = Qr(r)) : s = Qr(e));
    const l = ME(i, n, r) ? Mg(i) : Dt(0);
    let a = (o.left + l.x) / s.x
      , u = (o.top + l.y) / s.y
      , c = o.width / s.x
      , f = o.height / s.y;
    if (i) {
        const h = qe(i)
          , d = r && kt(r) ? qe(r) : r;
        let w = h
          , y = bu(w);
        for (; y && r && d !== w; ) {
            const x = Qr(y)
              , g = y.getBoundingClientRect()
              , p = Tt(y)
              , v = g.left + (y.clientLeft + parseFloat(p.paddingLeft)) * x.x
              , E = g.top + (y.clientTop + parseFloat(p.paddingTop)) * x.y;
            a *= x.x,
            u *= x.y,
            c *= x.x,
            f *= x.y,
            a += v,
            u += E,
            w = qe(y),
            y = bu(w)
        }
    }
    return Vs({
        width: c,
        height: f,
        x: a,
        y: u
    })
}
function Ic(e, t) {
    const n = xl(e).scrollLeft;
    return t ? t.left + n : pr(zt(e)).left + n
}
function Lg(e, t, n) {
    n === void 0 && (n = !1);
    const r = e.getBoundingClientRect()
      , o = r.left + t.scrollLeft - (n ? 0 : Ic(e, r))
      , i = r.top + t.scrollTop;
    return {
        x: o,
        y: i
    }
}
function LE(e) {
    let {elements: t, rect: n, offsetParent: r, strategy: o} = e;
    const i = o === "fixed"
      , s = zt(r)
      , l = t ? yl(t.floating) : !1;
    if (r === s || l && i)
        return n;
    let a = {
        scrollLeft: 0,
        scrollTop: 0
    }
      , u = Dt(1);
    const c = Dt(0)
      , f = It(r);
    if ((f || !f && !i) && ((go(r) !== "body" || Ei(s)) && (a = xl(r)),
    It(r))) {
        const d = pr(r);
        u = Qr(r),
        c.x = d.x + r.clientLeft,
        c.y = d.y + r.clientTop
    }
    const h = s && !f && !i ? Lg(s, a, !0) : Dt(0);
    return {
        width: n.width * u.x,
        height: n.height * u.y,
        x: n.x * u.x - a.scrollLeft * u.x + c.x + h.x,
        y: n.y * u.y - a.scrollTop * u.y + c.y + h.y
    }
}
function DE(e) {
    return Array.from(e.getClientRects())
}
function IE(e) {
    const t = zt(e)
      , n = xl(e)
      , r = e.ownerDocument.body
      , o = Ke(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth)
      , i = Ke(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight);
    let s = -n.scrollLeft + Ic(e);
    const l = -n.scrollTop;
    return Tt(r).direction === "rtl" && (s += Ke(t.clientWidth, r.clientWidth) - o),
    {
        width: o,
        height: i,
        x: s,
        y: l
    }
}
function FE(e, t) {
    const n = qe(e)
      , r = zt(e)
      , o = n.visualViewport;
    let i = r.clientWidth
      , s = r.clientHeight
      , l = 0
      , a = 0;
    if (o) {
        i = o.width,
        s = o.height;
        const u = Lc();
        (!u || u && t === "fixed") && (l = o.offsetLeft,
        a = o.offsetTop)
    }
    return {
        width: i,
        height: s,
        x: l,
        y: a
    }
}
const zE = new Set(["absolute", "fixed"]);
function $E(e, t) {
    const n = pr(e, !0, t === "fixed")
      , r = n.top + e.clientTop
      , o = n.left + e.clientLeft
      , i = It(e) ? Qr(e) : Dt(1)
      , s = e.clientWidth * i.x
      , l = e.clientHeight * i.y
      , a = o * i.x
      , u = r * i.y;
    return {
        width: s,
        height: l,
        x: a,
        y: u
    }
}
function Vf(e, t, n) {
    let r;
    if (t === "viewport")
        r = FE(e, n);
    else if (t === "document")
        r = IE(zt(e));
    else if (kt(t))
        r = $E(t, n);
    else {
        const o = Mg(e);
        r = {
            x: t.x - o.x,
            y: t.y - o.y,
            width: t.width,
            height: t.height
        }
    }
    return Vs(r)
}
function Dg(e, t) {
    const n = $n(e);
    return n === t || !kt(n) || ao(n) ? !1 : Tt(n).position === "fixed" || Dg(n, t)
}
function BE(e, t) {
    const n = t.get(e);
    if (n)
        return n;
    let r = di(e, [], !1).filter(l => kt(l) && go(l) !== "body")
      , o = null;
    const i = Tt(e).position === "fixed";
    let s = i ? $n(e) : e;
    for (; kt(s) && !ao(s); ) {
        const l = Tt(s)
          , a = Mc(s);
        !a && l.position === "fixed" && (o = null),
        (i ? !a && !o : !a && l.position === "static" && !!o && zE.has(o.position) || Ei(s) && !a && Dg(e, s)) ? r = r.filter(c => c !== s) : o = l,
        s = $n(s)
    }
    return t.set(e, r),
    r
}
function UE(e) {
    let {element: t, boundary: n, rootBoundary: r, strategy: o} = e;
    const s = [...n === "clippingAncestors" ? yl(t) ? [] : BE(t, this._c) : [].concat(n), r]
      , l = s[0]
      , a = s.reduce( (u, c) => {
        const f = Vf(t, c, o);
        return u.top = Ke(f.top, u.top),
        u.right = zn(f.right, u.right),
        u.bottom = zn(f.bottom, u.bottom),
        u.left = Ke(f.left, u.left),
        u
    }
    , Vf(t, l, o));
    return {
        width: a.right - a.left,
        height: a.bottom - a.top,
        x: a.left,
        y: a.top
    }
}
function HE(e) {
    const {width: t, height: n} = _g(e);
    return {
        width: t,
        height: n
    }
}
function VE(e, t, n) {
    const r = It(t)
      , o = zt(t)
      , i = n === "fixed"
      , s = pr(e, !0, i, t);
    let l = {
        scrollLeft: 0,
        scrollTop: 0
    };
    const a = Dt(0);
    function u() {
        a.x = Ic(o)
    }
    if (r || !r && !i)
        if ((go(t) !== "body" || Ei(o)) && (l = xl(t)),
        r) {
            const d = pr(t, !0, i, t);
            a.x = d.x + t.clientLeft,
            a.y = d.y + t.clientTop
        } else
            o && u();
    i && !r && o && u();
    const c = o && !r && !i ? Lg(o, l) : Dt(0)
      , f = s.left + l.scrollLeft - a.x - c.x
      , h = s.top + l.scrollTop - a.y - c.y;
    return {
        x: f,
        y: h,
        width: s.width,
        height: s.height
    }
}
function aa(e) {
    return Tt(e).position === "static"
}
function Wf(e, t) {
    if (!It(e) || Tt(e).position === "fixed")
        return null;
    if (t)
        return t(e);
    let n = e.offsetParent;
    return zt(e) === n && (n = n.ownerDocument.body),
    n
}
function Ig(e, t) {
    const n = qe(e);
    if (yl(e))
        return n;
    if (!It(e)) {
        let o = $n(e);
        for (; o && !ao(o); ) {
            if (kt(o) && !aa(o))
                return o;
            o = $n(o)
        }
        return n
    }
    let r = Wf(e, t);
    for (; r && TE(r) && aa(r); )
        r = Wf(r, t);
    return r && ao(r) && aa(r) && !Mc(r) ? n : r || AE(e) || n
}
const WE = async function(e) {
    const t = this.getOffsetParent || Ig
      , n = this.getDimensions
      , r = await n(e.floating);
    return {
        reference: VE(e.reference, await t(e.floating), e.strategy),
        floating: {
            x: 0,
            y: 0,
            width: r.width,
            height: r.height
        }
    }
};
function QE(e) {
    return Tt(e).direction === "rtl"
}
const KE = {
    convertOffsetParentRelativeRectToViewportRelativeRect: LE,
    getDocumentElement: zt,
    getClippingRect: UE,
    getOffsetParent: Ig,
    getElementRects: WE,
    getClientRects: DE,
    getDimensions: HE,
    getScale: Qr,
    isElement: kt,
    isRTL: QE
};
function Fg(e, t) {
    return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height
}
function YE(e, t) {
    let n = null, r;
    const o = zt(e);
    function i() {
        var l;
        clearTimeout(r),
        (l = n) == null || l.disconnect(),
        n = null
    }
    function s(l, a) {
        l === void 0 && (l = !1),
        a === void 0 && (a = 1),
        i();
        const u = e.getBoundingClientRect()
          , {left: c, top: f, width: h, height: d} = u;
        if (l || t(),
        !h || !d)
            return;
        const w = Gi(f)
          , y = Gi(o.clientWidth - (c + h))
          , x = Gi(o.clientHeight - (f + d))
          , g = Gi(c)
          , v = {
            rootMargin: -w + "px " + -y + "px " + -x + "px " + -g + "px",
            threshold: Ke(0, zn(1, a)) || 1
        };
        let E = !0;
        function C(b) {
            const k = b[0].intersectionRatio;
            if (k !== a) {
                if (!E)
                    return s();
                k ? s(!1, k) : r = setTimeout( () => {
                    s(!1, 1e-7)
                }
                , 1e3)
            }
            k === 1 && !Fg(u, e.getBoundingClientRect()) && s(),
            E = !1
        }
        try {
            n = new IntersectionObserver(C,{
                ...v,
                root: o.ownerDocument
            })
        } catch {
            n = new IntersectionObserver(C,v)
        }
        n.observe(e)
    }
    return s(!0),
    i
}
function GE(e, t, n, r) {
    r === void 0 && (r = {});
    const {ancestorScroll: o=!0, ancestorResize: i=!0, elementResize: s=typeof ResizeObserver == "function", layoutShift: l=typeof IntersectionObserver == "function", animationFrame: a=!1} = r
      , u = Dc(e)
      , c = o || i ? [...u ? di(u) : [], ...di(t)] : [];
    c.forEach(g => {
        o && g.addEventListener("scroll", n, {
            passive: !0
        }),
        i && g.addEventListener("resize", n)
    }
    );
    const f = u && l ? YE(u, n) : null;
    let h = -1
      , d = null;
    s && (d = new ResizeObserver(g => {
        let[p] = g;
        p && p.target === u && d && (d.unobserve(t),
        cancelAnimationFrame(h),
        h = requestAnimationFrame( () => {
            var v;
            (v = d) == null || v.observe(t)
        }
        )),
        n()
    }
    ),
    u && !a && d.observe(u),
    d.observe(t));
    let w, y = a ? pr(e) : null;
    a && x();
    function x() {
        const g = pr(e);
        y && !Fg(y, g) && n(),
        y = g,
        w = requestAnimationFrame(x)
    }
    return n(),
    () => {
        var g;
        c.forEach(p => {
            o && p.removeEventListener("scroll", n),
            i && p.removeEventListener("resize", n)
        }
        ),
        f == null || f(),
        (g = d) == null || g.disconnect(),
        d = null,
        a && cancelAnimationFrame(w)
    }
}
const qE = wE
  , XE = SE
  , ZE = vE
  , JE = CE
  , eC = yE
  , Qf = gE
  , tC = EE
  , nC = (e, t, n) => {
    const r = new Map
      , o = {
        platform: KE,
        ...n
    }
      , i = {
        ...o.platform,
        _c: r
    };
    return mE(e, t, {
        ...o,
        platform: i
    })
}
;
var rC = typeof document < "u"
  , oC = function() {}
  , ps = rC ? S.useLayoutEffect : oC;
function Ws(e, t) {
    if (e === t)
        return !0;
    if (typeof e != typeof t)
        return !1;
    if (typeof e == "function" && e.toString() === t.toString())
        return !0;
    let n, r, o;
    if (e && t && typeof e == "object") {
        if (Array.isArray(e)) {
            if (n = e.length,
            n !== t.length)
                return !1;
            for (r = n; r-- !== 0; )
                if (!Ws(e[r], t[r]))
                    return !1;
            return !0
        }
        if (o = Object.keys(e),
        n = o.length,
        n !== Object.keys(t).length)
            return !1;
        for (r = n; r-- !== 0; )
            if (!{}.hasOwnProperty.call(t, o[r]))
                return !1;
        for (r = n; r-- !== 0; ) {
            const i = o[r];
            if (!(i === "_owner" && e.$$typeof) && !Ws(e[i], t[i]))
                return !1
        }
        return !0
    }
    return e !== e && t !== t
}
function zg(e) {
    return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1
}
function Kf(e, t) {
    const n = zg(e);
    return Math.round(t * n) / n
}
function ua(e) {
    const t = S.useRef(e);
    return ps( () => {
        t.current = e
    }
    ),
    t
}
function iC(e) {
    e === void 0 && (e = {});
    const {placement: t="bottom", strategy: n="absolute", middleware: r=[], platform: o, elements: {reference: i, floating: s}={}, transform: l=!0, whileElementsMounted: a, open: u} = e
      , [c,f] = S.useState({
        x: 0,
        y: 0,
        strategy: n,
        placement: t,
        middlewareData: {},
        isPositioned: !1
    })
      , [h,d] = S.useState(r);
    Ws(h, r) || d(r);
    const [w,y] = S.useState(null)
      , [x,g] = S.useState(null)
      , p = S.useCallback(P => {
        P !== b.current && (b.current = P,
        y(P))
    }
    , [])
      , v = S.useCallback(P => {
        P !== k.current && (k.current = P,
        g(P))
    }
    , [])
      , E = i || w
      , C = s || x
      , b = S.useRef(null)
      , k = S.useRef(null)
      , j = S.useRef(c)
      , _ = a != null
      , O = ua(a)
      , z = ua(o)
      , I = ua(u)
      , Q = S.useCallback( () => {
        if (!b.current || !k.current)
            return;
        const P = {
            placement: t,
            strategy: n,
            middleware: h
        };
        z.current && (P.platform = z.current),
        nC(b.current, k.current, P).then(R => {
            const L = {
                ...R,
                isPositioned: I.current !== !1
            };
            M.current && !Ws(j.current, L) && (j.current = L,
            wi.flushSync( () => {
                f(L)
            }
            ))
        }
        )
    }
    , [h, t, n, z, I]);
    ps( () => {
        u === !1 && j.current.isPositioned && (j.current.isPositioned = !1,
        f(P => ({
            ...P,
            isPositioned: !1
        })))
    }
    , [u]);
    const M = S.useRef(!1);
    ps( () => (M.current = !0,
    () => {
        M.current = !1
    }
    ), []),
    ps( () => {
        if (E && (b.current = E),
        C && (k.current = C),
        E && C) {
            if (O.current)
                return O.current(E, C, Q);
            Q()
        }
    }
    , [E, C, Q, O, _]);
    const G = S.useMemo( () => ({
        reference: b,
        floating: k,
        setReference: p,
        setFloating: v
    }), [p, v])
      , $ = S.useMemo( () => ({
        reference: E,
        floating: C
    }), [E, C])
      , H = S.useMemo( () => {
        const P = {
            position: n,
            left: 0,
            top: 0
        };
        if (!$.floating)
            return P;
        const R = Kf($.floating, c.x)
          , L = Kf($.floating, c.y);
        return l ? {
            ...P,
            transform: "translate(" + R + "px, " + L + "px)",
            ...zg($.floating) >= 1.5 && {
                willChange: "transform"
            }
        } : {
            position: n,
            left: R,
            top: L
        }
    }
    , [n, l, $.floating, c.x, c.y]);
    return S.useMemo( () => ({
        ...c,
        update: Q,
        refs: G,
        elements: $,
        floatingStyles: H
    }), [c, Q, G, $, H])
}
const sC = e => {
    function t(n) {
        return {}.hasOwnProperty.call(n, "current")
    }
    return {
        name: "arrow",
        options: e,
        fn(n) {
            const {element: r, padding: o} = typeof e == "function" ? e(n) : e;
            return r && t(r) ? r.current != null ? Qf({
                element: r.current,
                padding: o
            }).fn(n) : {} : r ? Qf({
                element: r,
                padding: o
            }).fn(n) : {}
        }
    }
}
  , lC = (e, t) => ({
    ...qE(e),
    options: [e, t]
})
  , aC = (e, t) => ({
    ...XE(e),
    options: [e, t]
})
  , uC = (e, t) => ({
    ...tC(e),
    options: [e, t]
})
  , cC = (e, t) => ({
    ...ZE(e),
    options: [e, t]
})
  , dC = (e, t) => ({
    ...JE(e),
    options: [e, t]
})
  , fC = (e, t) => ({
    ...eC(e),
    options: [e, t]
})
  , pC = (e, t) => ({
    ...sC(e),
    options: [e, t]
});
var hC = "Arrow"
  , $g = S.forwardRef( (e, t) => {
    const {children: n, width: r=10, height: o=5, ...i} = e;
    return m.jsx(Fe.svg, {
        ...i,
        ref: t,
        width: r,
        height: o,
        viewBox: "0 0 30 10",
        preserveAspectRatio: "none",
        children: e.asChild ? n : m.jsx("polygon", {
            points: "0,0 30,0 15,10"
        })
    })
}
);
$g.displayName = hC;
var mC = $g;
function gC(e) {
    const [t,n] = S.useState(void 0);
    return Fn( () => {
        if (e) {
            n({
                width: e.offsetWidth,
                height: e.offsetHeight
            });
            const r = new ResizeObserver(o => {
                if (!Array.isArray(o) || !o.length)
                    return;
                const i = o[0];
                let s, l;
                if ("borderBoxSize"in i) {
                    const a = i.borderBoxSize
                      , u = Array.isArray(a) ? a[0] : a;
                    s = u.inlineSize,
                    l = u.blockSize
                } else
                    s = e.offsetWidth,
                    l = e.offsetHeight;
                n({
                    width: s,
                    height: l
                })
            }
            );
            return r.observe(e, {
                box: "border-box"
            }),
            () => r.unobserve(e)
        } else
            n(void 0)
    }
    , [e]),
    t
}
var Bg = "Popper"
  , [Ug,Hg] = hl(Bg)
  , [gb,Vg] = Ug(Bg)
  , Wg = "PopperAnchor"
  , Qg = S.forwardRef( (e, t) => {
    const {__scopePopper: n, virtualRef: r, ...o} = e
      , i = Vg(Wg, n)
      , s = S.useRef(null)
      , l = bt(t, s);
    return S.useEffect( () => {
        i.onAnchorChange((r == null ? void 0 : r.current) || s.current)
    }
    ),
    r ? null : m.jsx(Fe.div, {
        ...o,
        ref: l
    })
}
);
Qg.displayName = Wg;
var Fc = "PopperContent"
  , [vC,yC] = Ug(Fc)
  , Kg = S.forwardRef( (e, t) => {
    var J, gr, rn, Vn, on, vr;
    const {__scopePopper: n, side: r="bottom", sideOffset: o=0, align: i="center", alignOffset: s=0, arrowPadding: l=0, avoidCollisions: a=!0, collisionBoundary: u=[], collisionPadding: c=0, sticky: f="partial", hideWhenDetached: h=!1, updatePositionStrategy: d="optimized", onPlaced: w, ...y} = e
      , x = Vg(Fc, n)
      , [g,p] = S.useState(null)
      , v = bt(t, sn => p(sn))
      , [E,C] = S.useState(null)
      , b = gC(E)
      , k = (b == null ? void 0 : b.width) ?? 0
      , j = (b == null ? void 0 : b.height) ?? 0
      , _ = r + (i !== "center" ? "-" + i : "")
      , O = typeof c == "number" ? c : {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        ...c
    }
      , z = Array.isArray(u) ? u : [u]
      , I = z.length > 0
      , Q = {
        padding: O,
        boundary: z.filter(wC),
        altBoundary: I
    }
      , {refs: M, floatingStyles: G, placement: $, isPositioned: H, middlewareData: P} = iC({
        strategy: "fixed",
        placement: _,
        whileElementsMounted: (...sn) => GE(...sn, {
            animationFrame: d === "always"
        }),
        elements: {
            reference: x.anchor
        },
        middleware: [lC({
            mainAxis: o + j,
            alignmentAxis: s
        }), a && aC({
            mainAxis: !0,
            crossAxis: !1,
            limiter: f === "partial" ? uC() : void 0,
            ...Q
        }), a && cC({
            ...Q
        }), dC({
            ...Q,
            apply: ({elements: sn, rects: Ci, availableWidth: El, availableHeight: bi}) => {
                const {width: Cl, height: vo} = Ci.reference
                  , yr = sn.floating.style;
                yr.setProperty("--radix-popper-available-width", `${El}px`),
                yr.setProperty("--radix-popper-available-height", `${bi}px`),
                yr.setProperty("--radix-popper-anchor-width", `${Cl}px`),
                yr.setProperty("--radix-popper-anchor-height", `${vo}px`)
            }
        }), E && pC({
            element: E,
            padding: l
        }), SC({
            arrowWidth: k,
            arrowHeight: j
        }), h && fC({
            strategy: "referenceHidden",
            ...Q
        })]
    })
      , [R,L] = qg($)
      , V = In(w);
    Fn( () => {
        H && (V == null || V())
    }
    , [H, V]);
    const F = (J = P.arrow) == null ? void 0 : J.x
      , K = (gr = P.arrow) == null ? void 0 : gr.y
      , q = ((rn = P.arrow) == null ? void 0 : rn.centerOffset) !== 0
      , [he,be] = S.useState();
    return Fn( () => {
        g && be(window.getComputedStyle(g).zIndex)
    }
    , [g]),
    m.jsx("div", {
        ref: M.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
            ...G,
            transform: H ? G.transform : "translate(0, -200%)",
            minWidth: "max-content",
            zIndex: he,
            "--radix-popper-transform-origin": [(Vn = P.transformOrigin) == null ? void 0 : Vn.x, (on = P.transformOrigin) == null ? void 0 : on.y].join(" "),
            ...((vr = P.hide) == null ? void 0 : vr.referenceHidden) && {
                visibility: "hidden",
                pointerEvents: "none"
            }
        },
        dir: e.dir,
        children: m.jsx(vC, {
            scope: n,
            placedSide: R,
            onArrowChange: C,
            arrowX: F,
            arrowY: K,
            shouldHideArrow: q,
            children: m.jsx(Fe.div, {
                "data-side": R,
                "data-align": L,
                ...y,
                ref: v,
                style: {
                    ...y.style,
                    animation: H ? void 0 : "none"
                }
            })
        })
    })
}
);
Kg.displayName = Fc;
var Yg = "PopperArrow"
  , xC = {
    top: "bottom",
    right: "left",
    bottom: "top",
    left: "right"
}
  , Gg = S.forwardRef(function(t, n) {
    const {__scopePopper: r, ...o} = t
      , i = yC(Yg, r)
      , s = xC[i.placedSide];
    return m.jsx("span", {
        ref: i.onArrowChange,
        style: {
            position: "absolute",
            left: i.arrowX,
            top: i.arrowY,
            [s]: 0,
            transformOrigin: {
                top: "",
                right: "0 0",
                bottom: "center 0",
                left: "100% 0"
            }[i.placedSide],
            transform: {
                top: "translateY(100%)",
                right: "translateY(50%) rotate(90deg) translateX(-50%)",
                bottom: "rotate(180deg)",
                left: "translateY(50%) rotate(-90deg) translateX(50%)"
            }[i.placedSide],
            visibility: i.shouldHideArrow ? "hidden" : void 0
        },
        children: m.jsx(mC, {
            ...o,
            ref: n,
            style: {
                ...o.style,
                display: "block"
            }
        })
    })
});
Gg.displayName = Yg;
function wC(e) {
    return e !== null
}
var SC = e => ({
    name: "transformOrigin",
    options: e,
    fn(t) {
        var x, g, p;
        const {placement: n, rects: r, middlewareData: o} = t
          , s = ((x = o.arrow) == null ? void 0 : x.centerOffset) !== 0
          , l = s ? 0 : e.arrowWidth
          , a = s ? 0 : e.arrowHeight
          , [u,c] = qg(n)
          , f = {
            start: "0%",
            center: "50%",
            end: "100%"
        }[c]
          , h = (((g = o.arrow) == null ? void 0 : g.x) ?? 0) + l / 2
          , d = (((p = o.arrow) == null ? void 0 : p.y) ?? 0) + a / 2;
        let w = ""
          , y = "";
        return u === "bottom" ? (w = s ? f : `${h}px`,
        y = `${-a}px`) : u === "top" ? (w = s ? f : `${h}px`,
        y = `${r.floating.height + a}px`) : u === "right" ? (w = `${-a}px`,
        y = s ? f : `${d}px`) : u === "left" && (w = `${r.floating.width + a}px`,
        y = s ? f : `${d}px`),
        {
            data: {
                x: w,
                y
            }
        }
    }
});
function qg(e) {
    const [t,n="center"] = e.split("-");
    return [t, n]
}
var EC = Qg
  , CC = Kg
  , bC = Gg
  , [wl,vb] = hl("Tooltip", [Hg])
  , zc = Hg()
  , Xg = "TooltipProvider"
  , kC = 700
  , Yf = "tooltip.open"
  , [TC,Zg] = wl(Xg)
  , Jg = e => {
    const {__scopeTooltip: t, delayDuration: n=kC, skipDelayDuration: r=300, disableHoverableContent: o=!1, children: i} = e
      , s = S.useRef(!0)
      , l = S.useRef(!1)
      , a = S.useRef(0);
    return S.useEffect( () => {
        const u = a.current;
        return () => window.clearTimeout(u)
    }
    , []),
    m.jsx(TC, {
        scope: t,
        isOpenDelayedRef: s,
        delayDuration: n,
        onOpen: S.useCallback( () => {
            window.clearTimeout(a.current),
            s.current = !1
        }
        , []),
        onClose: S.useCallback( () => {
            window.clearTimeout(a.current),
            a.current = window.setTimeout( () => s.current = !0, r)
        }
        , [r]),
        isPointerInTransitRef: l,
        onPointerInTransitChange: S.useCallback(u => {
            l.current = u
        }
        , []),
        disableHoverableContent: o,
        children: i
    })
}
;
Jg.displayName = Xg;
var ev = "Tooltip"
  , [yb,Sl] = wl(ev)
  , ku = "TooltipTrigger"
  , PC = S.forwardRef( (e, t) => {
    const {__scopeTooltip: n, ...r} = e
      , o = Sl(ku, n)
      , i = Zg(ku, n)
      , s = zc(n)
      , l = S.useRef(null)
      , a = bt(t, l, o.onTriggerChange)
      , u = S.useRef(!1)
      , c = S.useRef(!1)
      , f = S.useCallback( () => u.current = !1, []);
    return S.useEffect( () => () => document.removeEventListener("pointerup", f), [f]),
    m.jsx(EC, {
        asChild: !0,
        ...s,
        children: m.jsx(Fe.button, {
            "aria-describedby": o.open ? o.contentId : void 0,
            "data-state": o.stateAttribute,
            ...r,
            ref: a,
            onPointerMove: ve(e.onPointerMove, h => {
                h.pointerType !== "touch" && !c.current && !i.isPointerInTransitRef.current && (o.onTriggerEnter(),
                c.current = !0)
            }
            ),
            onPointerLeave: ve(e.onPointerLeave, () => {
                o.onTriggerLeave(),
                c.current = !1
            }
            ),
            onPointerDown: ve(e.onPointerDown, () => {
                o.open && o.onClose(),
                u.current = !0,
                document.addEventListener("pointerup", f, {
                    once: !0
                })
            }
            ),
            onFocus: ve(e.onFocus, () => {
                u.current || o.onOpen()
            }
            ),
            onBlur: ve(e.onBlur, o.onClose),
            onClick: ve(e.onClick, o.onClose)
        })
    })
}
);
PC.displayName = ku;
var NC = "TooltipPortal"
  , [xb,RC] = wl(NC, {
    forceMount: void 0
})
  , uo = "TooltipContent"
  , tv = S.forwardRef( (e, t) => {
    const n = RC(uo, e.__scopeTooltip)
      , {forceMount: r=n.forceMount, side: o="top", ...i} = e
      , s = Sl(uo, e.__scopeTooltip);
    return m.jsx(kc, {
        present: r || s.open,
        children: s.disableHoverableContent ? m.jsx(nv, {
            side: o,
            ...i,
            ref: t
        }) : m.jsx(jC, {
            side: o,
            ...i,
            ref: t
        })
    })
}
)
  , jC = S.forwardRef( (e, t) => {
    const n = Sl(uo, e.__scopeTooltip)
      , r = Zg(uo, e.__scopeTooltip)
      , o = S.useRef(null)
      , i = bt(t, o)
      , [s,l] = S.useState(null)
      , {trigger: a, onClose: u} = n
      , c = o.current
      , {onPointerInTransitChange: f} = r
      , h = S.useCallback( () => {
        l(null),
        f(!1)
    }
    , [f])
      , d = S.useCallback( (w, y) => {
        const x = w.currentTarget
          , g = {
            x: w.clientX,
            y: w.clientY
        }
          , p = LC(g, x.getBoundingClientRect())
          , v = DC(g, p)
          , E = IC(y.getBoundingClientRect())
          , C = zC([...v, ...E]);
        l(C),
        f(!0)
    }
    , [f]);
    return S.useEffect( () => () => h(), [h]),
    S.useEffect( () => {
        if (a && c) {
            const w = x => d(x, c)
              , y = x => d(x, a);
            return a.addEventListener("pointerleave", w),
            c.addEventListener("pointerleave", y),
            () => {
                a.removeEventListener("pointerleave", w),
                c.removeEventListener("pointerleave", y)
            }
        }
    }
    , [a, c, d, h]),
    S.useEffect( () => {
        if (s) {
            const w = y => {
                const x = y.target
                  , g = {
                    x: y.clientX,
                    y: y.clientY
                }
                  , p = (a == null ? void 0 : a.contains(x)) || (c == null ? void 0 : c.contains(x))
                  , v = !FC(g, s);
                p ? h() : v && (h(),
                u())
            }
            ;
            return document.addEventListener("pointermove", w),
            () => document.removeEventListener("pointermove", w)
        }
    }
    , [a, c, s, u, h]),
    m.jsx(nv, {
        ...e,
        ref: i
    })
}
)
  , [AC,OC] = wl(ev, {
    isInside: !1
})
  , _C = yw("TooltipContent")
  , nv = S.forwardRef( (e, t) => {
    const {__scopeTooltip: n, children: r, "aria-label": o, onEscapeKeyDown: i, onPointerDownOutside: s, ...l} = e
      , a = Sl(uo, n)
      , u = zc(n)
      , {onClose: c} = a;
    return S.useEffect( () => (document.addEventListener(Yf, c),
    () => document.removeEventListener(Yf, c)), [c]),
    S.useEffect( () => {
        if (a.trigger) {
            const f = h => {
                const d = h.target;
                d != null && d.contains(a.trigger) && c()
            }
            ;
            return window.addEventListener("scroll", f, {
                capture: !0
            }),
            () => window.removeEventListener("scroll", f, {
                capture: !0
            })
        }
    }
    , [a.trigger, c]),
    m.jsx(bc, {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: i,
        onPointerDownOutside: s,
        onFocusOutside: f => f.preventDefault(),
        onDismiss: c,
        children: m.jsxs(CC, {
            "data-state": a.stateAttribute,
            ...u,
            ...l,
            ref: t,
            style: {
                ...l.style,
                "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
                "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
                "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
                "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
                "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
            },
            children: [m.jsx(_C, {
                children: r
            }), m.jsx(AC, {
                scope: n,
                isInside: !0,
                children: m.jsx(Hw, {
                    id: a.contentId,
                    role: "tooltip",
                    children: o || r
                })
            })]
        })
    })
}
);
tv.displayName = uo;
var rv = "TooltipArrow"
  , MC = S.forwardRef( (e, t) => {
    const {__scopeTooltip: n, ...r} = e
      , o = zc(n);
    return OC(rv, n).isInside ? null : m.jsx(bC, {
        ...o,
        ...r,
        ref: t
    })
}
);
MC.displayName = rv;
function LC(e, t) {
    const n = Math.abs(t.top - e.y)
      , r = Math.abs(t.bottom - e.y)
      , o = Math.abs(t.right - e.x)
      , i = Math.abs(t.left - e.x);
    switch (Math.min(n, r, o, i)) {
    case i:
        return "left";
    case o:
        return "right";
    case n:
        return "top";
    case r:
        return "bottom";
    default:
        throw new Error("unreachable")
    }
}
function DC(e, t, n=5) {
    const r = [];
    switch (t) {
    case "top":
        r.push({
            x: e.x - n,
            y: e.y + n
        }, {
            x: e.x + n,
            y: e.y + n
        });
        break;
    case "bottom":
        r.push({
            x: e.x - n,
            y: e.y - n
        }, {
            x: e.x + n,
            y: e.y - n
        });
        break;
    case "left":
        r.push({
            x: e.x + n,
            y: e.y - n
        }, {
            x: e.x + n,
            y: e.y + n
        });
        break;
    case "right":
        r.push({
            x: e.x - n,
            y: e.y - n
        }, {
            x: e.x - n,
            y: e.y + n
        });
        break
    }
    return r
}
function IC(e) {
    const {top: t, right: n, bottom: r, left: o} = e;
    return [{
        x: o,
        y: t
    }, {
        x: n,
        y: t
    }, {
        x: n,
        y: r
    }, {
        x: o,
        y: r
    }]
}
function FC(e, t) {
    const {x: n, y: r} = e;
    let o = !1;
    for (let i = 0, s = t.length - 1; i < t.length; s = i++) {
        const l = t[i]
          , a = t[s]
          , u = l.x
          , c = l.y
          , f = a.x
          , h = a.y;
        c > r != h > r && n < (f - u) * (r - c) / (h - c) + u && (o = !o)
    }
    return o
}
function zC(e) {
    const t = e.slice();
    return t.sort( (n, r) => n.x < r.x ? -1 : n.x > r.x ? 1 : n.y < r.y ? -1 : n.y > r.y ? 1 : 0),
    $C(t)
}
function $C(e) {
    if (e.length <= 1)
        return e.slice();
    const t = [];
    for (let r = 0; r < e.length; r++) {
        const o = e[r];
        for (; t.length >= 2; ) {
            const i = t[t.length - 1]
              , s = t[t.length - 2];
            if ((i.x - s.x) * (o.y - s.y) >= (i.y - s.y) * (o.x - s.x))
                t.pop();
            else
                break
        }
        t.push(o)
    }
    t.pop();
    const n = [];
    for (let r = e.length - 1; r >= 0; r--) {
        const o = e[r];
        for (; n.length >= 2; ) {
            const i = n[n.length - 1]
              , s = n[n.length - 2];
            if ((i.x - s.x) * (o.y - s.y) >= (i.y - s.y) * (o.x - s.x))
                n.pop();
            else
                break
        }
        n.push(o)
    }
    return n.pop(),
    t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y ? t : t.concat(n)
}
var BC = Jg
  , ov = tv;
const UC = BC
  , HC = S.forwardRef( ({className: e, sideOffset: t=4, ...n}, r) => m.jsx(ov, {
    ref: r,
    sideOffset: t,
    className: Ft("z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", e),
    ...n
}));
HC.displayName = ov.displayName;
const VC = Rc("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
    variants: {
        variant: {
            default: "bg-primary text-primary-foreground hover:bg-primary/90",
            destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
            outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
            secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
            ghost: "hover:bg-accent hover:text-accent-foreground",
            link: "text-primary underline-offset-4 hover:underline"
        },
        size: {
            default: "h-10 px-4 py-2",
            sm: "h-9 rounded-md px-3",
            lg: "h-11 rounded-md px-8",
            icon: "h-10 w-10"
        }
    },
    defaultVariants: {
        variant: "default",
        size: "default"
    }
})
  , $c = S.forwardRef( ({className: e, variant: t, size: n, asChild: r=!1, ...o}, i) => {
    const s = r ? gw : "button";
    return m.jsx(s, {
        className: Ft(VC({
            variant: t,
            size: n,
            className: e
        })),
        ref: i,
        ...o
    })
}
);
$c.displayName = "Button";
const Gf = [{
    label: "Services",
    href: "#services"
}, {
    label: "Fleet",
    href: "#fleet"
}, {
    label: "Reviews",
    href: "#reviews"
}, {
    label: "Offers",
    href: "#offers"
}, {
    label: "Contact",
    href: "#contact"
}]
  , WC = () => {
    const [e,t] = S.useState(!1);
    return m.jsxs("header", {
        className: "fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border/50",
        children: [m.jsx("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: m.jsxs("div", {
                className: "flex items-center justify-between h-16 sm:h-20",
                children: [m.jsx("a", {
                    href: "#",
                    className: "flex items-center gap-2",
                    children: m.jsx("span", {
                        className: "text-2xl sm:text-3xl font-display font-bold gold-gradient-text tracking-tight",
                        children: "LuxDrive"
                    })
                }), m.jsx("nav", {
                    className: "hidden lg:flex items-center gap-8",
                    children: Gf.map(n => m.jsx("a", {
                        href: n.href,
                        className: "text-sm font-medium text-muted-foreground hover:text-primary transition-colors tracking-wider uppercase",
                        children: n.label
                    }, n.href))
                }), m.jsxs("div", {
                    className: "flex items-center gap-3",
                    children: [m.jsxs("a", {
                        href: "tel:+390212345678",
                        className: "hidden sm:flex items-center gap-2 text-sm text-primary font-medium hover:text-gold-light transition-colors",
                        children: [m.jsx(wu, {
                            className: "w-4 h-4"
                        }), "+39 02 123 4567"]
                    }), m.jsx($c, {
                        asChild: !0,
                        className: "bg-primary text-primary-foreground hover:bg-gold-light font-semibold tracking-wide text-xs sm:text-sm px-4 sm:px-6",
                        children: m.jsx("a", {
                            href: "#booking",
                            children: "Book Now"
                        })
                    }), m.jsx("button", {
                        className: "lg:hidden text-foreground p-2",
                        onClick: () => t(!e),
                        "aria-label": "Toggle menu",
                        children: e ? m.jsx(yg, {
                            className: "w-6 h-6"
                        }) : m.jsx(vS, {
                            className: "w-6 h-6"
                        })
                    })]
                })]
            })
        }), e && m.jsx("div", {
            className: "lg:hidden bg-background border-t border-border/50",
            children: m.jsxs("nav", {
                className: "flex flex-col px-4 py-4 gap-1",
                children: [Gf.map(n => m.jsx("a", {
                    href: n.href,
                    onClick: () => t(!1),
                    className: "py-3 text-sm font-medium text-muted-foreground hover:text-primary transition-colors tracking-wider uppercase border-b border-border/30 last:border-0",
                    children: n.label
                }, n.href)), m.jsxs("a", {
                    href: "tel:+390212345678",
                    className: "flex items-center gap-2 py-3 text-sm text-primary font-medium",
                    children: [m.jsx(wu, {
                        className: "w-4 h-4"
                    }), "+39 02 123 4567"]
                })]
            })
        })]
    })
}
  , QC = "/assets/hero-car-B11Xnmjn.jpg"
  , KC = () => m.jsxs("section", {
    id: "hero",
    className: "relative min-h-screen flex items-center",
    children: [m.jsxs("div", {
        className: "absolute inset-0",
        children: [m.jsx("img", {
            src: QC,
            alt: "Luxury chauffeur service with premium black sedan",
            width: 1920,
            height: 1080,
            className: "w-full h-full object-cover",
            fetchPriority: "high"
        }), m.jsx("div", {
            className: "absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40"
        }), m.jsx("div", {
            className: "absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30"
        })]
    }), m.jsx("div", {
        className: "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 w-full",
        children: m.jsxs("div", {
            className: "max-w-2xl",
            children: [m.jsx("p", {
                className: "text-primary font-medium tracking-[0.25em] uppercase text-sm mb-4 animate-fade-in-up",
                children: "Premium Chauffeur Service"
            }), m.jsxs("h1", {
                className: "text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-display font-bold leading-[1.1] mb-6 animate-fade-in-up",
                style: {
                    animationDelay: "0.1s"
                },
                children: ["Travel in", m.jsx("span", {
                    className: "block gold-gradient-text",
                    children: "Unmatched Elegance"
                })]
            }), m.jsx("p", {
                className: "text-lg sm:text-xl text-muted-foreground leading-relaxed mb-8 max-w-lg animate-fade-in-up",
                style: {
                    animationDelay: "0.2s"
                },
                children: "Executive transportation for discerning clients. Airport transfers, corporate travel, and special events — delivered with precision and style."
            }), m.jsxs("div", {
                className: "flex flex-col sm:flex-row gap-4 animate-fade-in-up",
                style: {
                    animationDelay: "0.3s"
                },
                children: [m.jsx("a", {
                    href: "#booking",
                    className: "inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold tracking-wide hover:bg-gold-light transition-colors text-sm uppercase rounded",
                    children: "Book Your Ride"
                }), m.jsx("a", {
                    href: "#services",
                    className: "inline-flex items-center justify-center px-8 py-4 border border-primary/30 text-primary font-semibold tracking-wide hover:bg-primary/10 transition-colors text-sm uppercase rounded",
                    children: "Our Services"
                })]
            }), m.jsxs("div", {
                className: "flex items-center gap-8 mt-12 animate-fade-in-up",
                style: {
                    animationDelay: "0.4s"
                },
                children: [m.jsxs("div", {
                    className: "text-center",
                    children: [m.jsx("p", {
                        className: "text-2xl font-display font-bold text-primary",
                        children: "500+"
                    }), m.jsx("p", {
                        className: "text-xs text-muted-foreground uppercase tracking-wider",
                        children: "Happy Clients"
                    })]
                }), m.jsx("div", {
                    className: "w-px h-10 bg-border"
                }), m.jsxs("div", {
                    className: "text-center",
                    children: [m.jsx("p", {
                        className: "text-2xl font-display font-bold text-primary",
                        children: "4.9★"
                    }), m.jsx("p", {
                        className: "text-xs text-muted-foreground uppercase tracking-wider",
                        children: "Google Rating"
                    })]
                }), m.jsx("div", {
                    className: "w-px h-10 bg-border"
                }), m.jsxs("div", {
                    className: "text-center",
                    children: [m.jsx("p", {
                        className: "text-2xl font-display font-bold text-primary",
                        children: "24/7"
                    }), m.jsx("p", {
                        className: "text-xs text-muted-foreground uppercase tracking-wider",
                        children: "Availability"
                    })]
                })]
            })]
        })
    })]
})
  , hn = S.forwardRef( ({className: e, type: t, ...n}, r) => m.jsx("input", {
    type: t,
    className: Ft("flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", e),
    ref: r,
    ...n
}));
hn.displayName = "Input";
var YC = "Label"
  , iv = S.forwardRef( (e, t) => m.jsx(Fe.label, {
    ...e,
    ref: t,
    onMouseDown: n => {
        var o;
        n.target.closest("button, input, select, textarea") || ((o = e.onMouseDown) == null || o.call(e, n),
        !n.defaultPrevented && n.detail > 1 && n.preventDefault())
    }
}));
iv.displayName = YC;
var sv = iv;
const GC = Rc("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70")
  , Ht = S.forwardRef( ({className: e, ...t}, n) => m.jsx(sv, {
    ref: n,
    className: Ft(GC(), e),
    ...t
}));
Ht.displayName = sv.displayName;
const qC = () => {
    const [e,t] = S.useState({
        name: "",
        email: "",
        phone: "",
        pickup: "",
        destination: "",
        date: "",
        time: "",
        passengers: "1"
    })
      , n = o => {
        o.preventDefault(),
        G1.success("Booking request sent! We'll confirm via email shortly.")
    }
      , r = o => {
        t(i => ({
            ...i,
            [o.target.name]: o.target.value
        }))
    }
    ;
    return m.jsx("section", {
        id: "booking",
        className: "section-padding bg-secondary/50",
        children: m.jsxs("div", {
            className: "max-w-4xl mx-auto",
            children: [m.jsxs("div", {
                className: "text-center mb-10",
                children: [m.jsx("p", {
                    className: "text-primary font-medium tracking-[0.25em] uppercase text-sm mb-3",
                    children: "Reservation"
                }), m.jsxs("h2", {
                    className: "text-3xl sm:text-4xl font-display font-bold mb-3",
                    children: ["Book Your ", m.jsx("span", {
                        className: "gold-gradient-text",
                        children: "Transfer"
                    })]
                }), m.jsx("p", {
                    className: "text-muted-foreground max-w-md mx-auto",
                    children: "Fill in the details below and we'll confirm your booking within minutes."
                })]
            }), m.jsx("form", {
                onSubmit: n,
                className: "glass-card gold-glow rounded-lg p-6 sm:p-8",
                children: m.jsxs("div", {
                    className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",
                    children: [m.jsxs("div", {
                        className: "space-y-2",
                        children: [m.jsx(Ht, {
                            htmlFor: "name",
                            className: "text-sm text-muted-foreground",
                            children: "Full Name"
                        }), m.jsx(hn, {
                            id: "name",
                            name: "name",
                            placeholder: "John Doe",
                            value: e.name,
                            onChange: r,
                            required: !0,
                            className: "bg-background border-border"
                        })]
                    }), m.jsxs("div", {
                        className: "space-y-2",
                        children: [m.jsx(Ht, {
                            htmlFor: "email",
                            className: "text-sm text-muted-foreground",
                            children: "Email"
                        }), m.jsx(hn, {
                            id: "email",
                            name: "email",
                            type: "email",
                            placeholder: "john@email.com",
                            value: e.email,
                            onChange: r,
                            required: !0,
                            className: "bg-background border-border"
                        })]
                    }), m.jsxs("div", {
                        className: "space-y-2",
                        children: [m.jsx(Ht, {
                            htmlFor: "phone",
                            className: "text-sm text-muted-foreground",
                            children: "Phone"
                        }), m.jsx(hn, {
                            id: "phone",
                            name: "phone",
                            type: "tel",
                            placeholder: "+39 333 123 4567",
                            value: e.phone,
                            onChange: r,
                            required: !0,
                            className: "bg-background border-border"
                        })]
                    }), m.jsxs("div", {
                        className: "space-y-2",
                        children: [m.jsxs(Ht, {
                            htmlFor: "pickup",
                            className: "text-sm text-muted-foreground flex items-center gap-1.5",
                            children: [m.jsx(xu, {
                                className: "w-3.5 h-3.5 text-primary"
                            }), " Pickup Location"]
                        }), m.jsx(hn, {
                            id: "pickup",
                            name: "pickup",
                            placeholder: "e.g., Milano Malpensa Airport",
                            value: e.pickup,
                            onChange: r,
                            required: !0,
                            className: "bg-background border-border"
                        })]
                    }), m.jsxs("div", {
                        className: "space-y-2",
                        children: [m.jsxs(Ht, {
                            htmlFor: "destination",
                            className: "text-sm text-muted-foreground flex items-center gap-1.5",
                            children: [m.jsx(xu, {
                                className: "w-3.5 h-3.5 text-primary"
                            }), " Destination"]
                        }), m.jsx(hn, {
                            id: "destination",
                            name: "destination",
                            placeholder: "e.g., Hotel Bulgari, Milan",
                            value: e.destination,
                            onChange: r,
                            required: !0,
                            className: "bg-background border-border"
                        })]
                    }), m.jsxs("div", {
                        className: "space-y-2",
                        children: [m.jsxs(Ht, {
                            htmlFor: "passengers",
                            className: "text-sm text-muted-foreground flex items-center gap-1.5",
                            children: [m.jsx(SS, {
                                className: "w-3.5 h-3.5 text-primary"
                            }), " Passengers"]
                        }), m.jsx("select", {
                            id: "passengers",
                            name: "passengers",
                            value: e.passengers,
                            onChange: r,
                            className: "flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                            children: [1, 2, 3, 4, 5, 6, 7, 8].map(o => m.jsxs("option", {
                                value: o,
                                children: [o, " ", o === 1 ? "passenger" : "passengers"]
                            }, o))
                        })]
                    }), m.jsxs("div", {
                        className: "space-y-2",
                        children: [m.jsxs(Ht, {
                            htmlFor: "date",
                            className: "text-sm text-muted-foreground flex items-center gap-1.5",
                            children: [m.jsx(pS, {
                                className: "w-3.5 h-3.5 text-primary"
                            }), " Date"]
                        }), m.jsx(hn, {
                            id: "date",
                            name: "date",
                            type: "date",
                            value: e.date,
                            onChange: r,
                            required: !0,
                            className: "bg-background border-border"
                        })]
                    }), m.jsxs("div", {
                        className: "space-y-2",
                        children: [m.jsxs(Ht, {
                            htmlFor: "time",
                            className: "text-sm text-muted-foreground flex items-center gap-1.5",
                            children: [m.jsx(vg, {
                                className: "w-3.5 h-3.5 text-primary"
                            }), " Time"]
                        }), m.jsx(hn, {
                            id: "time",
                            name: "time",
                            type: "time",
                            value: e.time,
                            onChange: r,
                            required: !0,
                            className: "bg-background border-border"
                        })]
                    }), m.jsx("div", {
                        className: "flex items-end",
                        children: m.jsxs($c, {
                            type: "submit",
                            className: "w-full h-10 bg-primary text-primary-foreground hover:bg-gold-light font-semibold tracking-wide gap-2 text-sm uppercase",
                            children: [m.jsx(xS, {
                                className: "w-4 h-4"
                            }), "Request Quote"]
                        })
                    })]
                })
            })]
        })
    })
}
  , XC = [{
    icon: yS,
    title: "Airport Transfers",
    description: "Seamless pickups and drop-offs at all major airports. Flight tracking, meet & greet, and complimentary waiting time included.",
    features: ["Flight monitoring", "Meet & greet", "Fixed pricing"]
}, {
    icon: fS,
    title: "Corporate Chauffeur",
    description: "Elevate your business travel with professional chauffeurs, hourly disposition, and discreet executive service.",
    features: ["Hourly booking", "Corporate accounts", "NDAs available"]
}, {
    icon: hS,
    title: "Events & Weddings",
    description: "Make your special day unforgettable with our luxury fleet. Red carpet service for weddings, galas, and VIP events.",
    features: ["Decorated vehicles", "Red carpet setup", "Photo-ready"]
}, {
    icon: gS,
    title: "Long Distance & Tours",
    description: "Intercity transfers and bespoke sightseeing tours across Italy. Travel in comfort with a knowledgeable driver-guide.",
    features: ["Multi-city routes", "Custom itineraries", "Bilingual drivers"]
}]
  , ZC = () => m.jsx("section", {
    id: "services",
    className: "section-padding",
    children: m.jsxs("div", {
        className: "max-w-7xl mx-auto",
        children: [m.jsxs("div", {
            className: "text-center mb-14",
            children: [m.jsx("p", {
                className: "text-primary font-medium tracking-[0.25em] uppercase text-sm mb-3",
                children: "What We Offer"
            }), m.jsxs("h2", {
                className: "text-3xl sm:text-4xl font-display font-bold mb-3",
                children: ["Our ", m.jsx("span", {
                    className: "gold-gradient-text",
                    children: "Services"
                })]
            }), m.jsx("p", {
                className: "text-muted-foreground max-w-lg mx-auto",
                children: "Tailored luxury transportation for every occasion — delivered with punctuality and distinction."
            })]
        }), m.jsx("div", {
            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6",
            children: XC.map(e => m.jsxs("div", {
                className: "group glass-card rounded-lg p-6 hover:gold-border hover:gold-glow transition-all duration-300",
                children: [m.jsx("div", {
                    className: "w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors",
                    children: m.jsx(e.icon, {
                        className: "w-5 h-5 text-primary"
                    })
                }), m.jsx("h3", {
                    className: "text-lg font-display font-semibold mb-3",
                    children: e.title
                }), m.jsx("p", {
                    className: "text-sm text-muted-foreground leading-relaxed mb-4",
                    children: e.description
                }), m.jsx("ul", {
                    className: "space-y-1.5",
                    children: e.features.map(t => m.jsxs("li", {
                        className: "text-xs text-muted-foreground flex items-center gap-2",
                        children: [m.jsx("span", {
                            className: "w-1 h-1 rounded-full bg-primary flex-shrink-0"
                        }), t]
                    }, t))
                })]
            }, e.title))
        })]
    })
})
  , JC = "/assets/fleet-sedan-B3Lzfrsr.jpg"
  , eb = "/assets/fleet-van-_KXgrahl.jpg"
  , tb = "/assets/fleet-limo-z2OF4Ndy.jpg"
  , nb = [{
    name: "Executive Sedan",
    description: "Mercedes S-Class / BMW 7 Series",
    passengers: "Up to 3 passengers",
    features: ["Leather interior", "Wi-Fi", "Bottled water"],
    image: JC
}, {
    name: "Premium Van",
    description: "Mercedes V-Class / Sprinter VIP",
    passengers: "Up to 7 passengers",
    features: ["Spacious cabin", "USB charging", "Privacy glass"],
    image: eb
}, {
    name: "Luxury Limousine",
    description: "Rolls Royce / Bentley",
    passengers: "Up to 3 passengers",
    features: ["Ultimate luxury", "Champagne bar", "Chauffeur partition"],
    image: tb
}]
  , rb = () => m.jsx("section", {
    id: "fleet",
    className: "section-padding bg-secondary/30",
    children: m.jsxs("div", {
        className: "max-w-7xl mx-auto",
        children: [m.jsxs("div", {
            className: "text-center mb-14",
            children: [m.jsx("p", {
                className: "text-primary font-medium tracking-[0.25em] uppercase text-sm mb-3",
                children: "Our Vehicles"
            }), m.jsxs("h2", {
                className: "text-3xl sm:text-4xl font-display font-bold mb-3",
                children: ["The ", m.jsx("span", {
                    className: "gold-gradient-text",
                    children: "Fleet"
                })]
            }), m.jsx("p", {
                className: "text-muted-foreground max-w-lg mx-auto",
                children: "Impeccably maintained vehicles, each one selected for comfort, safety, and prestige."
            })]
        }), m.jsx("div", {
            className: "grid grid-cols-1 md:grid-cols-3 gap-6",
            children: nb.map(e => m.jsxs("div", {
                className: "group glass-card rounded-lg overflow-hidden hover:gold-glow transition-all duration-300",
                children: [m.jsx("div", {
                    className: "aspect-[4/3] overflow-hidden",
                    children: m.jsx("img", {
                        src: e.image,
                        alt: `${e.name} — ${e.description}`,
                        width: 800,
                        height: 600,
                        loading: "lazy",
                        className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    })
                }), m.jsxs("div", {
                    className: "p-6",
                    children: [m.jsx("h3", {
                        className: "text-xl font-display font-semibold mb-1",
                        children: e.name
                    }), m.jsx("p", {
                        className: "text-sm text-primary mb-1",
                        children: e.description
                    }), m.jsx("p", {
                        className: "text-xs text-muted-foreground mb-4",
                        children: e.passengers
                    }), m.jsx("div", {
                        className: "flex flex-wrap gap-2",
                        children: e.features.map(t => m.jsx("span", {
                            className: "text-xs px-2.5 py-1 rounded-full bg-muted text-muted-foreground border border-border/50",
                            children: t
                        }, t))
                    })]
                })]
            }, e.name))
        })]
    })
})
  , ob = [{
    name: "Marco R.",
    role: "Business Executive",
    rating: 5,
    text: "Impeccable service from pickup to drop-off. The driver was punctual, professional, and the Mercedes S-Class was spotless. Best chauffeur service in Milan."
}, {
    name: "Sarah L.",
    role: "Tourist from London",
    rating: 5,
    text: "Booked an airport transfer from Malpensa. The driver was waiting with a sign, helped with luggage, and the ride was incredibly smooth. Highly recommended!"
}, {
    name: "Andrea B.",
    role: "Wedding Client",
    rating: 5,
    text: "LuxDrive made our wedding day even more special. The decorated Rolls Royce was stunning, and the chauffeur was so courteous. A truly premium experience."
}, {
    name: "David K.",
    role: "Corporate Client",
    rating: 5,
    text: "We use LuxDrive for all our executive travel needs. Reliable, discreet, and always on time. Their corporate account service is seamless."
}]
  , ib = () => m.jsx("section", {
    id: "reviews",
    className: "section-padding",
    children: m.jsxs("div", {
        className: "max-w-7xl mx-auto",
        children: [m.jsxs("div", {
            className: "text-center mb-14",
            children: [m.jsx("p", {
                className: "text-primary font-medium tracking-[0.25em] uppercase text-sm mb-3",
                children: "Testimonials"
            }), m.jsxs("h2", {
                className: "text-3xl sm:text-4xl font-display font-bold mb-3",
                children: ["What Our Clients ", m.jsx("span", {
                    className: "gold-gradient-text",
                    children: "Say"
                })]
            }), m.jsx("div", {
                className: "flex items-center justify-center gap-2 mb-2",
                children: [...Array(5)].map( (e, t) => m.jsx(Lf, {
                    className: "w-5 h-5 fill-primary text-primary"
                }, t))
            }), m.jsx("p", {
                className: "text-muted-foreground text-sm",
                children: "Rated 4.9/5 on Google Reviews — 200+ verified reviews"
            })]
        }), m.jsx("div", {
            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6",
            children: ob.map(e => m.jsxs("div", {
                className: "glass-card rounded-lg p-6",
                children: [m.jsx("div", {
                    className: "flex gap-0.5 mb-4",
                    children: [...Array(e.rating)].map( (t, n) => m.jsx(Lf, {
                        className: "w-3.5 h-3.5 fill-primary text-primary"
                    }, n))
                }), m.jsxs("p", {
                    className: "text-sm text-foreground/80 leading-relaxed mb-5 italic",
                    children: ['"', e.text, '"']
                }), m.jsxs("div", {
                    children: [m.jsx("p", {
                        className: "text-sm font-semibold",
                        children: e.name
                    }), m.jsx("p", {
                        className: "text-xs text-muted-foreground",
                        children: e.role
                    })]
                })]
            }, e.name))
        })]
    })
})
  , sb = [{
    title: "Airport Welcome Package",
    description: "Malpensa or Linate transfer + meet & greet with name sign, bottled water, and newspaper.",
    price: "From €89",
    badge: "Most Popular"
}, {
    title: "Half-Day Chauffeur",
    description: "4 hours of dedicated chauffeur service with an executive sedan. Perfect for business meetings.",
    price: "From €320",
    badge: "Best Value"
}, {
    title: "Wedding Package",
    description: "Luxury limousine with floral decoration, red carpet, and champagne. 3-hour service included.",
    price: "From €650",
    badge: "Premium"
}]
  , lb = () => m.jsx("section", {
    id: "offers",
    className: "section-padding bg-secondary/30",
    children: m.jsxs("div", {
        className: "max-w-5xl mx-auto",
        children: [m.jsxs("div", {
            className: "text-center mb-14",
            children: [m.jsx("p", {
                className: "text-primary font-medium tracking-[0.25em] uppercase text-sm mb-3",
                children: "Special Packages"
            }), m.jsxs("h2", {
                className: "text-3xl sm:text-4xl font-display font-bold mb-3",
                children: ["Exclusive ", m.jsx("span", {
                    className: "gold-gradient-text",
                    children: "Offers"
                })]
            }), m.jsx("p", {
                className: "text-muted-foreground max-w-md mx-auto",
                children: "Curated packages designed for common needs — book with confidence at transparent pricing."
            })]
        }), m.jsx("div", {
            className: "grid grid-cols-1 md:grid-cols-3 gap-6",
            children: sb.map(e => m.jsxs("div", {
                className: "glass-card rounded-lg p-6 flex flex-col gold-border border hover:gold-glow transition-all duration-300",
                children: [m.jsxs("div", {
                    className: "flex items-center gap-2 mb-4",
                    children: [m.jsx(wS, {
                        className: "w-4 h-4 text-primary"
                    }), m.jsx("span", {
                        className: "text-xs font-semibold text-primary uppercase tracking-wider",
                        children: e.badge
                    })]
                }), m.jsx("h3", {
                    className: "text-lg font-display font-semibold mb-2",
                    children: e.title
                }), m.jsx("p", {
                    className: "text-sm text-muted-foreground leading-relaxed mb-5 flex-1",
                    children: e.description
                }), m.jsxs("div", {
                    className: "flex items-center justify-between",
                    children: [m.jsx("span", {
                        className: "text-xl font-display font-bold text-primary",
                        children: e.price
                    }), m.jsxs("a", {
                        href: "#booking",
                        className: "inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-gold-light transition-colors",
                        children: ["Book ", m.jsx(dS, {
                            className: "w-3.5 h-3.5"
                        })]
                    })]
                })]
            }, e.title))
        })]
    })
})
  , ab = () => m.jsx("footer", {
    id: "contact",
    className: "bg-card border-t border-border/50",
    children: m.jsxs("div", {
        className: "max-w-7xl mx-auto section-padding pb-8",
        children: [m.jsxs("div", {
            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12",
            children: [m.jsxs("div", {
                children: [m.jsx("span", {
                    className: "text-2xl font-display font-bold gold-gradient-text",
                    children: "LuxDrive"
                }), m.jsx("p", {
                    className: "text-sm text-muted-foreground mt-3 leading-relaxed",
                    children: "Premium chauffeur and luxury car service in Milan. Airport transfers, corporate travel, and special events."
                })]
            }), m.jsxs("div", {
                children: [m.jsx("h4", {
                    className: "font-display font-semibold text-sm uppercase tracking-wider mb-4 text-primary",
                    children: "Contact"
                }), m.jsxs("ul", {
                    className: "space-y-3 text-sm text-muted-foreground",
                    children: [m.jsxs("li", {
                        className: "flex items-center gap-2",
                        children: [m.jsx(wu, {
                            className: "w-4 h-4 text-primary flex-shrink-0"
                        }), m.jsx("a", {
                            href: "tel:+390212345678",
                            className: "hover:text-foreground transition-colors",
                            children: "+39 02 123 4567"
                        })]
                    }), m.jsxs("li", {
                        className: "flex items-center gap-2",
                        children: [m.jsx(mS, {
                            className: "w-4 h-4 text-primary flex-shrink-0"
                        }), m.jsx("a", {
                            href: "mailto:info@luxdrive.com",
                            className: "hover:text-foreground transition-colors",
                            children: "info@luxdrive.com"
                        })]
                    }), m.jsxs("li", {
                        className: "flex items-start gap-2",
                        children: [m.jsx(xu, {
                            className: "w-4 h-4 text-primary flex-shrink-0 mt-0.5"
                        }), m.jsxs("span", {
                            children: ["Via Monte Napoleone 8,", m.jsx("br", {}), "20121 Milan, Italy"]
                        })]
                    })]
                })]
            }), m.jsxs("div", {
                children: [m.jsx("h4", {
                    className: "font-display font-semibold text-sm uppercase tracking-wider mb-4 text-primary",
                    children: "Hours"
                }), m.jsxs("ul", {
                    className: "space-y-2 text-sm text-muted-foreground",
                    children: [m.jsxs("li", {
                        className: "flex items-center gap-2",
                        children: [m.jsx(vg, {
                            className: "w-4 h-4 text-primary flex-shrink-0"
                        }), "24/7 Availability"]
                    }), m.jsx("li", {
                        children: "Office: Mon–Fri 8:00–20:00"
                    }), m.jsx("li", {
                        children: "Sat–Sun: On request"
                    })]
                })]
            }), m.jsxs("div", {
                children: [m.jsx("h4", {
                    className: "font-display font-semibold text-sm uppercase tracking-wider mb-4 text-primary",
                    children: "Quick Links"
                }), m.jsx("ul", {
                    className: "space-y-2 text-sm text-muted-foreground",
                    children: ["Services", "Fleet", "Reviews", "Offers", "Book Now"].map(e => m.jsx("li", {
                        children: m.jsx("a", {
                            href: `#${e.toLowerCase().replace(" ", "")}`,
                            className: "hover:text-foreground transition-colors",
                            children: e
                        })
                    }, e))
                })]
            })]
        }), m.jsxs("div", {
            className: "border-t border-border/50 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground",
            children: [m.jsxs("p", {
                children: ["© ", new Date().getFullYear(), " LuxDrive. All rights reserved."]
            }), m.jsxs("div", {
                className: "flex gap-4",
                children: [m.jsx("a", {
                    href: "#",
                    className: "hover:text-foreground transition-colors",
                    children: "Privacy Policy"
                }), m.jsx("a", {
                    href: "#",
                    className: "hover:text-foreground transition-colors",
                    children: "Terms of Service"
                }), m.jsx("a", {
                    href: "#",
                    className: "hover:text-foreground transition-colors",
                    children: "Cookie Policy"
                })]
            })]
        })]
    })
})
  , ub = {
    "@context": "https://schema.org",
    "@graph": [{
        "@type": "LocalBusiness",
        name: "LuxDrive",
        description: "Premium chauffeur and luxury car service in Milan. Airport transfers, corporate travel, weddings and events.",
        url: "https://luxdrive.com",
        telephone: "+390212345678",
        email: "info@luxdrive.com",
        address: {
            "@type": "PostalAddress",
            streetAddress: "Via Monte Napoleone 8",
            addressLocality: "Milan",
            postalCode: "20121",
            addressCountry: "IT"
        },
        geo: {
            "@type": "GeoCoordinates",
            latitude: "45.4685",
            longitude: "9.1956"
        },
        openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            opens: "00:00",
            closes: "23:59"
        },
        aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            reviewCount: "200"
        }
    }, {
        "@type": "Service",
        name: "Airport Transfers",
        description: "Luxury airport transfer service in Milan — Malpensa, Linate, and Bergamo.",
        provider: {
            "@type": "LocalBusiness",
            name: "LuxDrive"
        }
    }, {
        "@type": "Service",
        name: "Corporate Chauffeur Service",
        description: "Executive chauffeur service for business professionals in Milan and Lombardy.",
        provider: {
            "@type": "LocalBusiness",
            name: "LuxDrive"
        }
    }, {
        "@type": "Offer",
        name: "Airport Welcome Package",
        description: "Malpensa or Linate transfer with meet & greet service.",
        price: "89",
        priceCurrency: "EUR"
    }]
}
  , cb = () => m.jsxs(m.Fragment, {
    children: [m.jsxs(R1, {
        children: [m.jsx("title", {
            children: "LuxDrive — Premium Chauffeur & Luxury Car Service in Milan"
        }), m.jsx("meta", {
            name: "description",
            content: "Book luxury chauffeur service in Milan. Airport transfers, corporate travel, weddings & events. Mercedes, BMW, Rolls Royce fleet. 24/7 availability. Book now."
        }), m.jsx("meta", {
            name: "robots",
            content: "index, follow"
        }), m.jsx("link", {
            rel: "canonical",
            href: "https://luxdrive.com/"
        }), m.jsx("meta", {
            property: "og:title",
            content: "LuxDrive — Premium Chauffeur Service in Milan"
        }), m.jsx("meta", {
            property: "og:description",
            content: "Luxury airport transfers, corporate chauffeur, and event transportation in Milan. Book your ride today."
        }), m.jsx("meta", {
            property: "og:type",
            content: "website"
        }), m.jsx("meta", {
            property: "og:url",
            content: "https://luxdrive.com/"
        }), m.jsx("script", {
            type: "application/ld+json",
            children: JSON.stringify(ub)
        })]
    }), m.jsx(WC, {}), m.jsxs("main", {
        children: [m.jsx(KC, {}), m.jsx(qC, {}), m.jsx(ZC, {}), m.jsx(rb, {}), m.jsx(ib, {}), m.jsx(lb, {})]
    }), m.jsx(ab, {})]
})
  , db = () => {
    const e = Mm();
    return S.useEffect( () => {
        console.error("404 Error: User attempted to access non-existent route:", e.pathname)
    }
    , [e.pathname]),
    m.jsx("div", {
        className: "flex min-h-screen items-center justify-center bg-muted",
        children: m.jsxs("div", {
            className: "text-center",
            children: [m.jsx("h1", {
                className: "mb-4 text-4xl font-bold",
                children: "404"
            }), m.jsx("p", {
                className: "mb-4 text-xl text-muted-foreground",
                children: "Oops! Page not found"
            }), m.jsx("a", {
                href: "/",
                className: "text-primary underline hover:text-primary/90",
                children: "Return to Home"
            })]
        })
    })
}
  , fb = new fx
  , pb = () => m.jsx(Bm, {
    children: m.jsx(hx, {
        client: fb,
        children: m.jsxs(UC, {
            children: [m.jsx(rE, {}), m.jsx(aw, {}), m.jsx(Jx, {
                children: m.jsxs(qx, {
                    children: [m.jsx(lu, {
                        path: "/",
                        element: m.jsx(cb, {})
                    }), m.jsx(lu, {
                        path: "*",
                        element: m.jsx(db, {})
                    })]
                })
            })]
        })
    })
});
ym(document.getElementById("root")).render(m.jsx(pb, {}));
