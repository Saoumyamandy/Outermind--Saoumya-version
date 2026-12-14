function g3(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
var Rh = { exports: {} }, uu = {};
var J2;
function I6() {
  if (J2) return uu;
  J2 = 1;
  var n = /* @__PURE__ */ Symbol.for("react.transitional.element"), i = /* @__PURE__ */ Symbol.for("react.fragment");
  function r(o, u, c) {
    var d = null;
    if (c !== void 0 && (d = "" + c), u.key !== void 0 && (d = "" + u.key), "key" in u) {
      c = {};
      for (var h in u)
        h !== "key" && (c[h] = u[h]);
    } else c = u;
    return u = c.ref, {
      $$typeof: n,
      type: o,
      key: d,
      ref: u !== void 0 ? u : null,
      props: c
    };
  }
  return uu.Fragment = i, uu.jsx = r, uu.jsxs = r, uu;
}
var W2;
function G6() {
  return W2 || (W2 = 1, Rh.exports = I6()), Rh.exports;
}
var N = G6(), zh = { exports: {} }, su = {}, Dh = { exports: {} }, Oh = {};
var tv;
function Z6() {
  return tv || (tv = 1, (function(n) {
    function i(L, V) {
      var k = L.length;
      L.push(V);
      t: for (; 0 < k; ) {
        var Z = k - 1 >>> 1, W = L[Z];
        if (0 < u(W, V))
          L[Z] = V, L[k] = W, k = Z;
        else break t;
      }
    }
    function r(L) {
      return L.length === 0 ? null : L[0];
    }
    function o(L) {
      if (L.length === 0) return null;
      var V = L[0], k = L.pop();
      if (k !== V) {
        L[0] = k;
        t: for (var Z = 0, W = L.length, st = W >>> 1; Z < st; ) {
          var pt = 2 * (Z + 1) - 1, vt = L[pt], B = pt + 1, nt = L[B];
          if (0 > u(vt, k))
            B < W && 0 > u(nt, vt) ? (L[Z] = nt, L[B] = k, Z = B) : (L[Z] = vt, L[pt] = k, Z = pt);
          else if (B < W && 0 > u(nt, k))
            L[Z] = nt, L[B] = k, Z = B;
          else break t;
        }
      }
      return V;
    }
    function u(L, V) {
      var k = L.sortIndex - V.sortIndex;
      return k !== 0 ? k : L.id - V.id;
    }
    if (n.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var c = performance;
      n.unstable_now = function() {
        return c.now();
      };
    } else {
      var d = Date, h = d.now();
      n.unstable_now = function() {
        return d.now() - h;
      };
    }
    var m = [], g = [], p = 1, y = null, v = 3, _ = !1, b = !1, w = !1, S = !1, E = typeof setTimeout == "function" ? setTimeout : null, R = typeof clearTimeout == "function" ? clearTimeout : null, T = typeof setImmediate < "u" ? setImmediate : null;
    function M(L) {
      for (var V = r(g); V !== null; ) {
        if (V.callback === null) o(g);
        else if (V.startTime <= L)
          o(g), V.sortIndex = V.expirationTime, i(m, V);
        else break;
        V = r(g);
      }
    }
    function z(L) {
      if (w = !1, M(L), !b)
        if (r(m) !== null)
          b = !0, O || (O = !0, K());
        else {
          var V = r(g);
          V !== null && q(z, V.startTime - L);
        }
    }
    var O = !1, C = -1, H = 5, U = -1;
    function j() {
      return S ? !0 : !(n.unstable_now() - U < H);
    }
    function X() {
      if (S = !1, O) {
        var L = n.unstable_now();
        U = L;
        var V = !0;
        try {
          t: {
            b = !1, w && (w = !1, R(C), C = -1), _ = !0;
            var k = v;
            try {
              e: {
                for (M(L), y = r(m); y !== null && !(y.expirationTime > L && j()); ) {
                  var Z = y.callback;
                  if (typeof Z == "function") {
                    y.callback = null, v = y.priorityLevel;
                    var W = Z(
                      y.expirationTime <= L
                    );
                    if (L = n.unstable_now(), typeof W == "function") {
                      y.callback = W, M(L), V = !0;
                      break e;
                    }
                    y === r(m) && o(m), M(L);
                  } else o(m);
                  y = r(m);
                }
                if (y !== null) V = !0;
                else {
                  var st = r(g);
                  st !== null && q(
                    z,
                    st.startTime - L
                  ), V = !1;
                }
              }
              break t;
            } finally {
              y = null, v = k, _ = !1;
            }
            V = void 0;
          }
        } finally {
          V ? K() : O = !1;
        }
      }
    }
    var K;
    if (typeof T == "function")
      K = function() {
        T(X);
      };
    else if (typeof MessageChannel < "u") {
      var P = new MessageChannel(), D = P.port2;
      P.port1.onmessage = X, K = function() {
        D.postMessage(null);
      };
    } else
      K = function() {
        E(X, 0);
      };
    function q(L, V) {
      C = E(function() {
        L(n.unstable_now());
      }, V);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(L) {
      L.callback = null;
    }, n.unstable_forceFrameRate = function(L) {
      0 > L || 125 < L ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : H = 0 < L ? Math.floor(1e3 / L) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return v;
    }, n.unstable_next = function(L) {
      switch (v) {
        case 1:
        case 2:
        case 3:
          var V = 3;
          break;
        default:
          V = v;
      }
      var k = v;
      v = V;
      try {
        return L();
      } finally {
        v = k;
      }
    }, n.unstable_requestPaint = function() {
      S = !0;
    }, n.unstable_runWithPriority = function(L, V) {
      switch (L) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          L = 3;
      }
      var k = v;
      v = L;
      try {
        return V();
      } finally {
        v = k;
      }
    }, n.unstable_scheduleCallback = function(L, V, k) {
      var Z = n.unstable_now();
      switch (typeof k == "object" && k !== null ? (k = k.delay, k = typeof k == "number" && 0 < k ? Z + k : Z) : k = Z, L) {
        case 1:
          var W = -1;
          break;
        case 2:
          W = 250;
          break;
        case 5:
          W = 1073741823;
          break;
        case 4:
          W = 1e4;
          break;
        default:
          W = 5e3;
      }
      return W = k + W, L = {
        id: p++,
        callback: V,
        priorityLevel: L,
        startTime: k,
        expirationTime: W,
        sortIndex: -1
      }, k > Z ? (L.sortIndex = k, i(g, L), r(m) === null && L === r(g) && (w ? (R(C), C = -1) : w = !0, q(z, k - Z))) : (L.sortIndex = W, i(m, L), b || _ || (b = !0, O || (O = !0, K()))), L;
    }, n.unstable_shouldYield = j, n.unstable_wrapCallback = function(L) {
      var V = v;
      return function() {
        var k = v;
        v = V;
        try {
          return L.apply(this, arguments);
        } finally {
          v = k;
        }
      };
    };
  })(Oh)), Oh;
}
var ev;
function F6() {
  return ev || (ev = 1, Dh.exports = Z6()), Dh.exports;
}
var Bh = { exports: {} }, Yt = {};
var nv;
function Q6() {
  if (nv) return Yt;
  nv = 1;
  var n = /* @__PURE__ */ Symbol.for("react.transitional.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), r = /* @__PURE__ */ Symbol.for("react.fragment"), o = /* @__PURE__ */ Symbol.for("react.strict_mode"), u = /* @__PURE__ */ Symbol.for("react.profiler"), c = /* @__PURE__ */ Symbol.for("react.consumer"), d = /* @__PURE__ */ Symbol.for("react.context"), h = /* @__PURE__ */ Symbol.for("react.forward_ref"), m = /* @__PURE__ */ Symbol.for("react.suspense"), g = /* @__PURE__ */ Symbol.for("react.memo"), p = /* @__PURE__ */ Symbol.for("react.lazy"), y = /* @__PURE__ */ Symbol.for("react.activity"), v = /* @__PURE__ */ Symbol.for("react.view_transition"), _ = Symbol.iterator;
  function b(B) {
    return B === null || typeof B != "object" ? null : (B = _ && B[_] || B["@@iterator"], typeof B == "function" ? B : null);
  }
  var w = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, S = Object.assign, E = {};
  function R(B, nt, mt) {
    this.props = B, this.context = nt, this.refs = E, this.updater = mt || w;
  }
  R.prototype.isReactComponent = {}, R.prototype.setState = function(B, nt) {
    if (typeof B != "object" && typeof B != "function" && B != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, B, nt, "setState");
  }, R.prototype.forceUpdate = function(B) {
    this.updater.enqueueForceUpdate(this, B, "forceUpdate");
  };
  function T() {
  }
  T.prototype = R.prototype;
  function M(B, nt, mt) {
    this.props = B, this.context = nt, this.refs = E, this.updater = mt || w;
  }
  var z = M.prototype = new T();
  z.constructor = M, S(z, R.prototype), z.isPureReactComponent = !0;
  var O = Array.isArray;
  function C() {
  }
  var H = { H: null, A: null, T: null, S: null }, U = Object.prototype.hasOwnProperty;
  function j(B, nt, mt) {
    var ut = mt.ref;
    return {
      $$typeof: n,
      type: B,
      key: nt,
      ref: ut !== void 0 ? ut : null,
      props: mt
    };
  }
  function X(B, nt) {
    return j(B.type, nt, B.props);
  }
  function K(B) {
    return typeof B == "object" && B !== null && B.$$typeof === n;
  }
  function P(B) {
    var nt = { "=": "=0", ":": "=2" };
    return "$" + B.replace(/[=:]/g, function(mt) {
      return nt[mt];
    });
  }
  var D = /\/+/g;
  function q(B, nt) {
    return typeof B == "object" && B !== null && B.key != null ? P("" + B.key) : nt.toString(36);
  }
  function L(B) {
    switch (B.status) {
      case "fulfilled":
        return B.value;
      case "rejected":
        throw B.reason;
      default:
        switch (typeof B.status == "string" ? B.then(C, C) : (B.status = "pending", B.then(
          function(nt) {
            B.status === "pending" && (B.status = "fulfilled", B.value = nt);
          },
          function(nt) {
            B.status === "pending" && (B.status = "rejected", B.reason = nt);
          }
        )), B.status) {
          case "fulfilled":
            return B.value;
          case "rejected":
            throw B.reason;
        }
    }
    throw B;
  }
  function V(B, nt, mt, ut, tt) {
    var gt = typeof B;
    (gt === "undefined" || gt === "boolean") && (B = null);
    var xt = !1;
    if (B === null) xt = !0;
    else
      switch (gt) {
        case "bigint":
        case "string":
        case "number":
          xt = !0;
          break;
        case "object":
          switch (B.$$typeof) {
            case n:
            case i:
              xt = !0;
              break;
            case p:
              return xt = B._init, V(
                xt(B._payload),
                nt,
                mt,
                ut,
                tt
              );
          }
      }
    if (xt)
      return tt = tt(B), xt = ut === "" ? "." + q(B, 0) : ut, O(tt) ? (mt = "", xt != null && (mt = xt.replace(D, "$&/") + "/"), V(tt, nt, mt, "", function(St) {
        return St;
      })) : tt != null && (K(tt) && (tt = X(
        tt,
        mt + (tt.key == null || B && B.key === tt.key ? "" : ("" + tt.key).replace(
          D,
          "$&/"
        ) + "/") + xt
      )), nt.push(tt)), 1;
    xt = 0;
    var dt = ut === "" ? "." : ut + ":";
    if (O(B))
      for (var ht = 0; ht < B.length; ht++)
        ut = B[ht], gt = dt + q(ut, ht), xt += V(
          ut,
          nt,
          mt,
          gt,
          tt
        );
    else if (ht = b(B), typeof ht == "function")
      for (B = ht.call(B), ht = 0; !(ut = B.next()).done; )
        ut = ut.value, gt = dt + q(ut, ht++), xt += V(
          ut,
          nt,
          mt,
          gt,
          tt
        );
    else if (gt === "object") {
      if (typeof B.then == "function")
        return V(
          L(B),
          nt,
          mt,
          ut,
          tt
        );
      throw nt = String(B), Error(
        "Objects are not valid as a React child (found: " + (nt === "[object Object]" ? "object with keys {" + Object.keys(B).join(", ") + "}" : nt) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return xt;
  }
  function k(B, nt, mt) {
    if (B == null) return B;
    var ut = [], tt = 0;
    return V(B, ut, "", "", function(gt) {
      return nt.call(mt, gt, tt++);
    }), ut;
  }
  function Z(B) {
    if (B._status === -1) {
      var nt = B._result, mt = nt();
      mt.then(
        function(ut) {
          (B._status === 0 || B._status === -1) && (B._status = 1, B._result = ut, mt.status === void 0 && (mt.status = "fulfilled", mt.value = ut));
        },
        function(ut) {
          (B._status === 0 || B._status === -1) && (B._status = 2, B._result = ut, mt.status === void 0 && (mt.status = "rejected", mt.reason = ut));
        }
      ), B._status === -1 && (B._status = 0, B._result = mt);
    }
    if (B._status === 1) return B._result.default;
    throw B._result;
  }
  var W = typeof reportError == "function" ? reportError : function(B) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var nt = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof B == "object" && B !== null && typeof B.message == "string" ? String(B.message) : String(B),
        error: B
      });
      if (!window.dispatchEvent(nt)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", B);
      return;
    }
    console.error(B);
  };
  function st(B) {
    var nt = H.T, mt = {};
    mt.types = nt !== null ? nt.types : null, H.T = mt;
    try {
      var ut = B(), tt = H.S;
      tt !== null && tt(mt, ut), typeof ut == "object" && ut !== null && typeof ut.then == "function" && ut.then(C, W);
    } catch (gt) {
      W(gt);
    } finally {
      nt !== null && mt.types !== null && (nt.types = mt.types), H.T = nt;
    }
  }
  function pt(B) {
    var nt = H.T;
    if (nt !== null) {
      var mt = nt.types;
      mt === null ? nt.types = [B] : mt.indexOf(B) === -1 && mt.push(B);
    } else st(pt.bind(null, B));
  }
  var vt = {
    map: k,
    forEach: function(B, nt, mt) {
      k(
        B,
        function() {
          nt.apply(this, arguments);
        },
        mt
      );
    },
    count: function(B) {
      var nt = 0;
      return k(B, function() {
        nt++;
      }), nt;
    },
    toArray: function(B) {
      return k(B, function(nt) {
        return nt;
      }) || [];
    },
    only: function(B) {
      if (!K(B))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return B;
    }
  };
  return Yt.Activity = y, Yt.Children = vt, Yt.Component = R, Yt.Fragment = r, Yt.Profiler = u, Yt.PureComponent = M, Yt.StrictMode = o, Yt.Suspense = m, Yt.ViewTransition = v, Yt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = H, Yt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(B) {
      return H.H.useMemoCache(B);
    }
  }, Yt.addTransitionType = pt, Yt.cache = function(B) {
    return function() {
      return B.apply(null, arguments);
    };
  }, Yt.cacheSignal = function() {
    return null;
  }, Yt.cloneElement = function(B, nt, mt) {
    if (B == null)
      throw Error(
        "The argument must be a React element, but you passed " + B + "."
      );
    var ut = S({}, B.props), tt = B.key;
    if (nt != null)
      for (gt in nt.key !== void 0 && (tt = "" + nt.key), nt)
        !U.call(nt, gt) || gt === "key" || gt === "__self" || gt === "__source" || gt === "ref" && nt.ref === void 0 || (ut[gt] = nt[gt]);
    var gt = arguments.length - 2;
    if (gt === 1) ut.children = mt;
    else if (1 < gt) {
      for (var xt = Array(gt), dt = 0; dt < gt; dt++)
        xt[dt] = arguments[dt + 2];
      ut.children = xt;
    }
    return j(B.type, tt, ut);
  }, Yt.createContext = function(B) {
    return B = {
      $$typeof: d,
      _currentValue: B,
      _currentValue2: B,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, B.Provider = B, B.Consumer = {
      $$typeof: c,
      _context: B
    }, B;
  }, Yt.createElement = function(B, nt, mt) {
    var ut, tt = {}, gt = null;
    if (nt != null)
      for (ut in nt.key !== void 0 && (gt = "" + nt.key), nt)
        U.call(nt, ut) && ut !== "key" && ut !== "__self" && ut !== "__source" && (tt[ut] = nt[ut]);
    var xt = arguments.length - 2;
    if (xt === 1) tt.children = mt;
    else if (1 < xt) {
      for (var dt = Array(xt), ht = 0; ht < xt; ht++)
        dt[ht] = arguments[ht + 2];
      tt.children = dt;
    }
    if (B && B.defaultProps)
      for (ut in xt = B.defaultProps, xt)
        tt[ut] === void 0 && (tt[ut] = xt[ut]);
    return j(B, gt, tt);
  }, Yt.createRef = function() {
    return { current: null };
  }, Yt.forwardRef = function(B) {
    return { $$typeof: h, render: B };
  }, Yt.isValidElement = K, Yt.lazy = function(B) {
    return {
      $$typeof: p,
      _payload: { _status: -1, _result: B },
      _init: Z
    };
  }, Yt.memo = function(B, nt) {
    return {
      $$typeof: g,
      type: B,
      compare: nt === void 0 ? null : nt
    };
  }, Yt.startTransition = st, Yt.unstable_useCacheRefresh = function() {
    return H.H.useCacheRefresh();
  }, Yt.use = function(B) {
    return H.H.use(B);
  }, Yt.useActionState = function(B, nt, mt) {
    return H.H.useActionState(B, nt, mt);
  }, Yt.useCallback = function(B, nt) {
    return H.H.useCallback(B, nt);
  }, Yt.useContext = function(B) {
    return H.H.useContext(B);
  }, Yt.useDebugValue = function() {
  }, Yt.useDeferredValue = function(B, nt) {
    return H.H.useDeferredValue(B, nt);
  }, Yt.useEffect = function(B, nt) {
    return H.H.useEffect(B, nt);
  }, Yt.useEffectEvent = function(B) {
    return H.H.useEffectEvent(B);
  }, Yt.useId = function() {
    return H.H.useId();
  }, Yt.useImperativeHandle = function(B, nt, mt) {
    return H.H.useImperativeHandle(B, nt, mt);
  }, Yt.useInsertionEffect = function(B, nt) {
    return H.H.useInsertionEffect(B, nt);
  }, Yt.useLayoutEffect = function(B, nt) {
    return H.H.useLayoutEffect(B, nt);
  }, Yt.useMemo = function(B, nt) {
    return H.H.useMemo(B, nt);
  }, Yt.useOptimistic = function(B, nt) {
    return H.H.useOptimistic(B, nt);
  }, Yt.useReducer = function(B, nt, mt) {
    return H.H.useReducer(B, nt, mt);
  }, Yt.useRef = function(B) {
    return H.H.useRef(B);
  }, Yt.useState = function(B) {
    return H.H.useState(B);
  }, Yt.useSyncExternalStore = function(B, nt, mt) {
    return H.H.useSyncExternalStore(
      B,
      nt,
      mt
    );
  }, Yt.useTransition = function() {
    return H.H.useTransition();
  }, Yt.version = "19.3.1", Yt;
}
var av;
function Iu() {
  return av || (av = 1, Bh.exports = Q6()), Bh.exports;
}
var Hh = { exports: {} }, Ke = {};
var iv;
function $6() {
  if (iv) return Ke;
  iv = 1;
  var n = Iu();
  function i(p) {
    var y = "https://react.dev/errors/" + p;
    if (1 < arguments.length) {
      y += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var v = 2; v < arguments.length; v++)
        y += "&args[]=" + encodeURIComponent(arguments[v]);
    }
    return "Minified React error #" + p + "; visit " + y + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function r() {
  }
  var o = {
    d: {
      f: r,
      r: function() {
        throw Error(i(522));
      },
      D: r,
      C: r,
      L: r,
      m: r,
      X: r,
      S: r,
      M: r
    },
    p: 0,
    findDOMNode: null
  }, u = /* @__PURE__ */ Symbol.for("react.portal"), c = /* @__PURE__ */ Symbol.for("react.recoverable"), d = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function h(p, y, v) {
    var _ = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: u,
      key: _ == null ? null : _ === d ? d : "" + _,
      children: p,
      containerInfo: y,
      implementation: v
    };
  }
  var m = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function g(p, y) {
    if (p === "font") return "";
    if (typeof y == "string")
      return y === "use-credentials" ? y : "";
  }
  return Ke.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, Ke.browser = function(p) {
    return { $$typeof: c, _reason: p };
  }, Ke.createPortal = function(p, y) {
    var v = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!y || y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11)
      throw Error(i(299));
    return h(p, y, null, v);
  }, Ke.flushSync = function(p) {
    var y = m.T, v = o.p;
    try {
      if (m.T = null, o.p = 2, p) return p();
    } finally {
      m.T = y, o.p = v, o.d.f();
    }
  }, Ke.preconnect = function(p, y) {
    typeof p == "string" && (y ? (y = y.crossOrigin, y = typeof y == "string" ? y === "use-credentials" ? y : "" : void 0) : y = null, o.d.C(p, y));
  }, Ke.prefetchDNS = function(p) {
    typeof p == "string" && o.d.D(p);
  }, Ke.preinit = function(p, y) {
    if (typeof p == "string" && y && typeof y.as == "string") {
      var v = y.as, _ = g(v, y.crossOrigin), b = typeof y.integrity == "string" ? y.integrity : void 0, w = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
      v === "style" ? o.d.S(
        p,
        typeof y.precedence == "string" ? y.precedence : void 0,
        {
          crossOrigin: _,
          integrity: b,
          fetchPriority: w
        }
      ) : v === "script" && o.d.X(p, {
        crossOrigin: _,
        integrity: b,
        fetchPriority: w,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0
      });
    }
  }, Ke.preinitModule = function(p, y) {
    if (typeof p == "string")
      if (typeof y == "object" && y !== null) {
        if (y.as == null || y.as === "script") {
          var v = g(
            y.as,
            y.crossOrigin
          );
          o.d.M(p, {
            crossOrigin: v,
            integrity: typeof y.integrity == "string" ? y.integrity : void 0,
            nonce: typeof y.nonce == "string" ? y.nonce : void 0,
            fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0
          });
        }
      } else y == null && o.d.M(p);
  }, Ke.preload = function(p, y) {
    if (typeof p == "string" && typeof y == "object" && y !== null && typeof y.as == "string") {
      var v = y.as, _ = g(v, y.crossOrigin);
      o.d.L(p, v, {
        crossOrigin: _,
        integrity: typeof y.integrity == "string" ? y.integrity : void 0,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0,
        type: typeof y.type == "string" ? y.type : void 0,
        fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0,
        referrerPolicy: typeof y.referrerPolicy == "string" ? y.referrerPolicy : void 0,
        imageSrcSet: typeof y.imageSrcSet == "string" ? y.imageSrcSet : void 0,
        imageSizes: typeof y.imageSizes == "string" ? y.imageSizes : void 0,
        media: typeof y.media == "string" ? y.media : void 0
      });
    }
  }, Ke.preloadModule = function(p, y) {
    if (typeof p == "string")
      if (y) {
        var v = g(y.as, y.crossOrigin);
        o.d.m(p, {
          as: typeof y.as == "string" && y.as !== "script" ? y.as : void 0,
          crossOrigin: v,
          integrity: typeof y.integrity == "string" ? y.integrity : void 0,
          nonce: typeof y.nonce == "string" ? y.nonce : void 0,
          fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0
        });
      } else o.d.m(p);
  }, Ke.requestFormReset = function(p) {
    o.d.r(p);
  }, Ke.unstable_batchedUpdates = function(p, y) {
    return p(y);
  }, Ke.useFormState = function(p, y, v) {
    return m.H.useFormState(p, y, v);
  }, Ke.useFormStatus = function() {
    return m.H.useHostTransitionStatus();
  }, Ke.version = "19.3.1", Ke;
}
var lv;
function p3() {
  if (lv) return Hh.exports;
  lv = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (i) {
        console.error(i);
      }
  }
  return n(), Hh.exports = $6(), Hh.exports;
}
var rv;
function K6() {
  if (rv) return su;
  rv = 1;
  var n = F6(), i = Iu(), r = p3();
  function o(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        e += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function u(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function c(t) {
    for (var e = t, a = e; a && !a.alternate; )
      e = a, (e.flags & 4098) !== 0 && (t = e.return), a = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function d(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function h(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function m(t) {
    if (c(t) !== t)
      throw Error(o(188));
  }
  function g(t) {
    var e = t.alternate;
    if (!e) {
      if (e = c(t), e === null) throw Error(o(188));
      return e !== t ? null : t;
    }
    for (var a = t, l = e; ; ) {
      var s = a.return;
      if (s === null) break;
      var f = s.alternate;
      if (f === null) {
        if (l = s.return, l !== null) {
          a = l;
          continue;
        }
        break;
      }
      if (s.child === f.child) {
        for (f = s.child; f; ) {
          if (f === a) return m(s), t;
          if (f === l) return m(s), e;
          f = f.sibling;
        }
        throw Error(o(188));
      }
      if (a.return !== l.return) a = s, l = f;
      else {
        for (var x = !1, A = s.child; A; ) {
          if (A === a) {
            x = !0, a = s, l = f;
            break;
          }
          if (A === l) {
            x = !0, l = s, a = f;
            break;
          }
          A = A.sibling;
        }
        if (!x) {
          for (A = f.child; A; ) {
            if (A === a) {
              x = !0, a = f, l = s;
              break;
            }
            if (A === l) {
              x = !0, l = f, a = s;
              break;
            }
            A = A.sibling;
          }
          if (!x) throw Error(o(189));
        }
      }
      if (a.alternate !== l) throw Error(o(190));
    }
    if (a.tag !== 3) throw Error(o(188));
    return a.stateNode.current === a ? t : e;
  }
  function p(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = p(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function y(t, e, a, l, s, f) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && a(t, l, s, f) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && y(
        t.child,
        e,
        a,
        l,
        s,
        f
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function v(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function _(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function b(t) {
    var e = [null, null], a = v(t);
    return a === null || w(
      e,
      t,
      a.child,
      { foundSelf: !1 }
    ), e;
  }
  function w(t, e, a, l) {
    for (; a !== null; ) {
      if (a === e) l.foundSelf = !0;
      else if (a.tag === 5 || a.tag === 27 || a.tag === 6) {
        if (l.foundSelf) return t[1] = a, !0;
        t[0] = a;
      } else if ((a.tag !== 22 || a.memoizedState === null) && w(
        t,
        e,
        a.child,
        l
      ))
        return !0;
      a = a.sibling;
    }
    return !1;
  }
  function S(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(o(559));
    }
  }
  var E = null, R = null;
  function T(t, e, a) {
    return t === a ? !0 : t === e ? (E = t, !0) : !1;
  }
  function M(t, e, a) {
    return t === a ? (R = t, !1) : t === e ? (R !== null && (E = t), !0) : !1;
  }
  function z(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function O(t, e, a) {
    for (var l = 0, s = t; s; s = a(s)) l++;
    s = 0;
    for (var f = e; f; f = a(f)) s++;
    for (; 0 < l - s; ) t = a(t), l--;
    for (; 0 < s - l; ) e = a(e), s--;
    for (; l--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = a(t), e = a(e);
    }
    return null;
  }
  var C = Object.assign, H = /* @__PURE__ */ Symbol.for("react.element"), U = /* @__PURE__ */ Symbol.for("react.transitional.element"), j = /* @__PURE__ */ Symbol.for("react.portal"), X = /* @__PURE__ */ Symbol.for("react.fragment"), K = /* @__PURE__ */ Symbol.for("react.strict_mode"), P = /* @__PURE__ */ Symbol.for("react.profiler"), D = /* @__PURE__ */ Symbol.for("react.consumer"), q = /* @__PURE__ */ Symbol.for("react.context"), L = /* @__PURE__ */ Symbol.for("react.forward_ref"), V = /* @__PURE__ */ Symbol.for("react.suspense"), k = /* @__PURE__ */ Symbol.for("react.suspense_list"), Z = /* @__PURE__ */ Symbol.for("react.memo"), W = /* @__PURE__ */ Symbol.for("react.lazy"), st = /* @__PURE__ */ Symbol.for("react.activity"), pt = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), vt = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), B = /* @__PURE__ */ Symbol.for("react.view_transition"), nt = /* @__PURE__ */ Symbol.for("react.recoverable"), mt = Symbol.iterator;
  function ut(t) {
    return t === null || typeof t != "object" ? null : (t = mt && t[mt] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var tt = /* @__PURE__ */ Symbol.for("react.client.reference");
  function gt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === tt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case X:
        return "Fragment";
      case P:
        return "Profiler";
      case K:
        return "StrictMode";
      case V:
        return "Suspense";
      case k:
        return "SuspenseList";
      case st:
        return "Activity";
      case B:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case j:
          return "Portal";
        case q:
          return t.displayName || "Context";
        case D:
          return (t._context.displayName || "Context") + ".Consumer";
        case L:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case Z:
          return e = t.displayName || null, e !== null ? e : gt(t.type) || "Memo";
        case W:
          e = t._payload, t = t._init;
          try {
            return gt(t(e));
          } catch {
          }
      }
    return null;
  }
  var xt = Array.isArray, dt = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ht = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, St = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Bt = [], Et = -1;
  function Ut(t) {
    return { current: t };
  }
  function jt(t) {
    0 > Et || (t.current = Bt[Et], Bt[Et] = null, Et--);
  }
  function Lt(t, e) {
    Et++, Bt[Et] = t.current, t.current = e;
  }
  var ae = Ut(null), ge = Ut(null), ye = Ut(null), nn = Ut(null);
  function Ie(t, e) {
    switch (Lt(ye, e), Lt(ge, t), Lt(ae, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? o2(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = o2(e), t = u2(e, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    jt(ae), Lt(ae, t);
  }
  function Ce() {
    jt(ae), jt(ge), jt(ye);
  }
  function Te(t) {
    var e = t.memoizedState;
    e !== null && (Nr._currentValue = e.memoizedState, Lt(nn, t)), e = ae.current;
    var a = u2(e, t.type);
    e !== a && (Lt(ge, t), Lt(ae, a));
  }
  function $t(t) {
    ge.current === t && (jt(ae), jt(ge)), nn.current === t && (jt(nn), Nr._currentValue = St);
  }
  var te, Ae;
  function Ye(t) {
    if (te === void 0)
      try {
        throw Error();
      } catch (a) {
        var e = a.stack.trim().match(/\n( *(at )?)/);
        te = e && e[1] || "", Ae = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + te + t + Ae;
  }
  var Ea = !1;
  function Xi(t, e) {
    if (!t || Ea) return "";
    Ea = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var ft = function() {
                throw Error();
              };
              if (Object.defineProperty(ft.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(ft, []);
                } catch (_t) {
                  var F = _t;
                }
                Reflect.construct(t, [], ft);
              } else {
                try {
                  ft.call();
                } catch (_t) {
                  F = _t;
                }
                ft = !1;
                try {
                  var et = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), ft = !0, new t();
                } finally {
                  ft && (et !== void 0 ? Object.defineProperty(t.prototype, "props", et) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (_t) {
                F = _t;
              }
              (ft = t()) && typeof ft.catch == "function" && ft.catch(function() {
              });
            }
          } catch (_t) {
            if (_t && F && typeof _t.stack == "string")
              return [_t.stack, F.stack];
          }
          return [null, null];
        }
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var s = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      s && s.configurable && Object.defineProperty(
        l.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var f = l.DetermineComponentFrameRoot(), x = f[0], A = f[1];
      if (x && A) {
        var Y = x.split(`
`), $ = A.split(`
`);
        for (s = l = 0; l < Y.length && !Y[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; s < $.length && !$[s].includes(
          "DetermineComponentFrameRoot"
        ); )
          s++;
        if (l === Y.length || s === $.length)
          for (l = Y.length - 1, s = $.length - 1; 1 <= l && 0 <= s && Y[l] !== $[s]; )
            s--;
        for (; 1 <= l && 0 <= s; l--, s--)
          if (Y[l] !== $[s]) {
            if (l !== 1 || s !== 1)
              do
                if (l--, s--, 0 > s || Y[l] !== $[s]) {
                  var lt = `
` + Y[l].replace(" at new ", " at ");
                  return t.displayName && lt.includes("<anonymous>") && (lt = lt.replace("<anonymous>", t.displayName)), lt;
                }
              while (1 <= l && 0 <= s);
            break;
          }
      }
    } finally {
      Ea = !1, Error.prepareStackTrace = a;
    }
    return (a = t ? t.displayName || t.name : "") ? Ye(a) : "";
  }
  function G(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Ye(t.type);
      case 16:
        return Ye("Lazy");
      case 13:
        return t.child !== e && e !== null ? Ye("Suspense Fallback") : Ye("Suspense");
      case 19:
        return Ye("SuspenseList");
      case 0:
      case 15:
        return Xi(t.type, !1);
      case 11:
        return Xi(t.type.render, !1);
      case 1:
        return Xi(t.type, !0);
      case 31:
        return Ye("Activity");
      case 30:
        return Ye("ViewTransition");
      default:
        return "";
    }
  }
  function yt(t) {
    try {
      var e = "", a = null;
      do
        e += G(t, a), a = t, t = t.return;
      while (t);
      return e;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var bt = Object.prototype.hasOwnProperty, Nt = n.unstable_scheduleCallback, Dt = n.unstable_cancelCallback, Se = n.unstable_shouldYield, Xt = n.unstable_requestPaint, Kt = n.unstable_now, _e = n.unstable_getCurrentPriorityLevel, Cn = n.unstable_ImmediatePriority, Ul = n.unstable_UserBlockingPriority, jl = n.unstable_NormalPriority, Pf = n.unstable_LowPriority, Pu = n.unstable_IdlePriority, Jf = n.log, Wf = n.unstable_setDisableYieldValue, Vi = null, an = null;
  function ia(t) {
    if (typeof Jf == "function" && Wf(t), an && typeof an.setStrictMode == "function")
      try {
        an.setStrictMode(Vi, t);
      } catch {
      }
  }
  var ln = Math.clz32 ? Math.clz32 : n0, t0 = Math.log, e0 = Math.LN2;
  function n0(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (t0(t) / e0 | 0) | 0;
  }
  var Yl = 256, Xl = 262144, Vl = 4194304;
  function Ma(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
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
        return 64;
      case 128:
        return 128;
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
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function ql(t, e, a) {
    var l = t.pendingLanes;
    if (l === 0) return 0;
    var s = 0, f = t.suspendedLanes, x = t.pingedLanes;
    t = t.warmLanes;
    var A = l & 134217727;
    return A !== 0 ? (l = A & ~f, l !== 0 ? s = Ma(l) : (x &= A, x !== 0 ? s = Ma(x) : a || (a = A & ~t, a !== 0 && (s = Ma(a))))) : (A = l & ~f, A !== 0 ? s = Ma(A) : x !== 0 ? s = Ma(x) : a || (a = l & ~t, a !== 0 && (s = Ma(a)))), s === 0 ? 0 : e !== 0 && e !== s && (e & f) === 0 && (f = s & -s, a = e & -e, f >= a || f === 32 && (a & 4194048) !== 0) ? e : s;
  }
  function qi(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function mo(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var a = t.entangledLanes;
    if (a !== 0)
      for (t = t.entanglements, a &= e; 0 < a; ) {
        var l = 31 - ln(a), s = 1 << l;
        e |= t[l], a &= ~s;
      }
    return e;
  }
  function Ju(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
      case 16:
      case 32:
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
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function go() {
    var t = Vl;
    return Vl <<= 1, (Vl & 62914560) === 0 && (Vl = 4194304), t;
  }
  function po(t) {
    for (var e = [], a = 0; 31 > a; a++) e.push(t);
    return e;
  }
  function ki(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function a0(t, e, a, l, s, f) {
    var x = t.pendingLanes;
    t.pendingLanes = a, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= a, t.entangledLanes &= a, t.errorRecoveryDisabledLanes &= a, t.shellSuspendCounter = 0;
    var A = t.entanglements, Y = t.expirationTimes, $ = t.hiddenUpdates;
    for (a = x & ~a; 0 < a; ) {
      var lt = 31 - ln(a), ft = 1 << lt;
      A[lt] = 0, Y[lt] = -1;
      var F = $[lt];
      if (F !== null)
        for ($[lt] = null, lt = 0; lt < F.length; lt++) {
          var et = F[lt];
          et !== null && (et.lane &= -536870913);
        }
      a &= ~ft;
    }
    l !== 0 && Wu(t, l, 0), f !== 0 && s === 0 && t.tag !== 0 && (t.suspendedLanes |= f & ~(x & ~e));
  }
  function Wu(t, e, a) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var l = 31 - ln(e);
    t.entangledLanes |= e, t.entanglements[l] = t.entanglements[l] | 1073741824 | a & 261930;
  }
  function ts(t, e) {
    var a = t.entangledLanes |= e;
    for (t = t.entanglements; a; ) {
      var l = 31 - ln(a), s = 1 << l;
      s & e | t[l] & e && (t[l] |= e), a &= ~s;
    }
  }
  function es(t, e) {
    var a = e & -e;
    return a = (a & 42) !== 0 ? 1 : kl(a), (a & (t.suspendedLanes | e)) !== 0 ? 0 : a;
  }
  function kl(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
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
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function yo(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function ns() {
    var t = ht.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : G2(t.type));
  }
  function as(t, e) {
    var a = ht.p;
    try {
      return ht.p = t, e();
    } finally {
      ht.p = a;
    }
  }
  var Vn = Math.random().toString(36).slice(2), Le = "__reactFiber$" + Vn, We = "__reactProps$" + Vn, Ja = "__reactContainer$" + Vn, is = "__reactEvents$" + Vn, ls = "__reactListeners$" + Vn, i0 = "__reactHandles$" + Vn, rs = "__reactResources$" + Vn, Ii = "__reactMarker$" + Vn, Il = "__reactLoad$" + Vn;
  function Gl(t) {
    delete t[Le], delete t[We], delete t[ls], delete t[i0];
  }
  function Ta(t) {
    var e;
    if (e = t[Le]) return e;
    for (var a = t.parentNode; a; ) {
      if (e = a[Ja] || a[Le]) {
        if (a = e.alternate, e.child !== null || a !== null && a.child !== null)
          for (t = M2(t); t !== null; ) {
            if (a = t[Le]) return a;
            t = M2(t);
          }
        return e;
      }
      t = a, a = t.parentNode;
    }
    return null;
  }
  function Wa(t) {
    if (t = t[Le] || t[Ja]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function Gi(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(o(33));
  }
  function Aa(t) {
    var e = t[rs];
    return e || (e = t[rs] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Re(t) {
    t[Ii] = !0;
  }
  function vo(t) {
    t[Il] = void 0;
  }
  var os = /* @__PURE__ */ new Set(), us = {};
  function qn(t, e) {
    ti(t, e), ti(t + "Capture", e);
  }
  function ti(t, e) {
    for (us[t] = e, t = 0; t < e.length; t++)
      os.add(e[t]);
  }
  var l0 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), xo = {}, Z1 = {};
  function s_(t) {
    return bt.call(Z1, t) ? !0 : bt.call(xo, t) ? !1 : l0.test(t) ? Z1[t] = !0 : (xo[t] = !0, !1);
  }
  var ee = !1;
  function F1() {
    var t = ee;
    return ee = !1, t;
  }
  function ss(t, e, a) {
    if (s_(e))
      if (a === null) t.removeAttribute(e);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var l = e.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, a);
      }
  }
  function cs(t, e, a) {
    if (a === null) t.removeAttribute(e);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, a);
    }
  }
  function Na(t, e, a, l) {
    if (l === null) t.removeAttribute(a);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(a);
          return;
      }
      t.setAttributeNS(e, a, l);
    }
  }
  function vn(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function Q1(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function c_(t, e, a) {
    var l = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var s = l.get, f = l.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return s.call(this);
        },
        set: function(x) {
          a = "" + x, f.call(this, x);
        }
      }), Object.defineProperty(t, e, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(x) {
          a = "" + x;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function r0(t) {
    if (!t._valueTracker) {
      var e = Q1(t) ? "checked" : "value";
      t._valueTracker = c_(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function $1(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var a = e.getValue(), l = "";
    return t && (l = Q1(t) ? t.checked ? "true" : "false" : t.value), t = l, t !== a ? (e.setValue(t), !0) : !1;
  }
  var f_ = /[\n"\\]/g;
  function Rn(t) {
    return t.replace(
      f_,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function o0(t, e, a, l, s, f, x, A) {
    t.name = "", x != null && typeof x != "function" && typeof x != "symbol" && typeof x != "boolean" ? t.type = x : t.removeAttribute("type"), e != null ? x === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + vn(e)) : t.value !== "" + vn(e) && (t.value = "" + vn(e)) : x !== "submit" && x !== "reset" || t.removeAttribute("value"), e != null ? x === "number" && t.value == e ? u0(t, vn(t.value)) : u0(t, vn(e)) : a != null ? u0(t, vn(a)) : l != null && t.removeAttribute("value"), s == null && f != null && (t.defaultChecked = !!f), s != null && (t.checked = s && typeof s != "function" && typeof s != "symbol"), A != null && typeof A != "function" && typeof A != "symbol" && typeof A != "boolean" ? t.name = "" + vn(A) : t.removeAttribute("name");
  }
  function K1(t, e, a, l, s, f, x, A) {
    if (f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (t.type = f), e != null || a != null) {
      if (!(f !== "submit" && f !== "reset" || e != null)) {
        r0(t);
        return;
      }
      a = a != null ? "" + vn(a) : "", e = e != null ? "" + vn(e) : a, A || e === t.value || (t.value = e), t.defaultValue = e;
    }
    l = l ?? s, l = typeof l != "function" && typeof l != "symbol" && !!l, t.checked = A ? t.checked : !!l, t.defaultChecked = !!l, x != null && typeof x != "function" && typeof x != "symbol" && typeof x != "boolean" && (t.name = x), r0(t);
  }
  function u0(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Zl(t, e, a, l) {
    if (t = t.options, e) {
      e = {};
      for (var s = 0; s < a.length; s++)
        e["$" + a[s]] = !0;
      for (a = 0; a < t.length; a++)
        s = e.hasOwnProperty("$" + t[a].value), t[a].selected !== s && (t[a].selected = s), s && l && (t[a].defaultSelected = !0);
    } else {
      for (a = "" + vn(a), e = null, s = 0; s < t.length; s++) {
        if (t[s].value === a) {
          t[s].selected = !0, l && (t[s].defaultSelected = !0);
          return;
        }
        e !== null || t[s].disabled || (e = t[s]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function P1(t, e, a) {
    if (e != null && (e = "" + vn(e), e !== t.value && (t.value = e), a == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = a != null ? "" + vn(a) : "";
  }
  function J1(t, e, a, l) {
    if (e == null) {
      if (l != null) {
        if (a != null) throw Error(o(92));
        if (xt(l)) {
          if (1 < l.length) throw Error(o(93));
          l = l[0];
        }
        a = l;
      }
      a == null && (a = ""), e = a;
    }
    a = vn(e), t.defaultValue = a, l = t.textContent, l === a && l !== "" && l !== null && (t.value = l), r0(t);
  }
  function Fl(t, e) {
    if (e) {
      var a = t.firstChild;
      if (a && a === t.lastChild && a.nodeType === 3) {
        a.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var d_ = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function W1(t, e, a) {
    var l = e.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? l ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : l ? t.setProperty(e, a) : typeof a != "number" || a === 0 || d_.has(e) ? e === "float" ? t.cssFloat = a : t[e] = ("" + a).trim() : t[e] = a + "px";
  }
  function tg(t, e, a) {
    if (e != null && typeof e != "object")
      throw Error(o(62));
    if (t = t.style, a != null) {
      for (var l in a)
        !a.hasOwnProperty(l) || e != null && e.hasOwnProperty(l) || (l.indexOf("--") === 0 ? t.setProperty(l, "") : l === "float" ? t.cssFloat = "" : t[l] = "", ee = !0);
      for (var s in e)
        l = e[s], e.hasOwnProperty(s) && a[s] !== l && (W1(t, s, l), ee = !0);
    } else
      for (var f in e)
        e.hasOwnProperty(f) && W1(t, f, e[f]);
  }
  function s0(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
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
        return !0;
    }
  }
  var h_ = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), m_ = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function fs(t) {
    return m_.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function la() {
  }
  var c0 = null;
  function f0(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Ql = null, $l = null;
  function eg(t) {
    var e = Wa(t);
    if (e && (t = e.stateNode)) {
      var a = t[We] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (o0(
            t,
            a.value,
            a.defaultValue,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name
          ), e = a.name, a.type === "radio" && e != null) {
            for (a = t; a.parentNode; ) a = a.parentNode;
            for (a = a.querySelectorAll(
              'input[name="' + Rn(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < a.length; e++) {
              var l = a[e];
              if (l !== t && l.form === t.form) {
                var s = l[We] || null;
                if (!s) throw Error(o(90));
                o0(
                  l,
                  s.value,
                  s.defaultValue,
                  s.defaultValue,
                  s.checked,
                  s.defaultChecked,
                  s.type,
                  s.name
                );
              }
            }
            for (e = 0; e < a.length; e++)
              l = a[e], l.form === t.form && $1(l);
          }
          break t;
        case "textarea":
          P1(t, a.value, a.defaultValue);
          break t;
        case "select":
          e = a.value, e != null && Zl(t, !!a.multiple, e, !1);
      }
    }
  }
  var d0 = !1;
  function ng(t, e, a) {
    if (d0) return t(e, a);
    d0 = !0;
    try {
      var l = t(e);
      return l;
    } finally {
      if (d0 = !1, (Ql !== null || $l !== null) && (fc(), Ql && (e = Ql, t = $l, $l = Ql = null, eg(e), t)))
        for (e = 0; e < t.length; e++) eg(t[e]);
    }
  }
  function _o(t, e) {
    var a = t.stateNode;
    if (a === null) return null;
    var l = a[We] || null;
    if (l === null) return null;
    a = l[e];
    t: switch (e) {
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
        (l = !l.disabled) || (t = t.type, l = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !l;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (a && typeof a != "function")
      throw Error(
        o(231, e, typeof a)
      );
    return a;
  }
  var Ca = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), h0 = !1;
  if (Ca)
    try {
      var bo = {};
      Object.defineProperty(bo, "passive", {
        get: function() {
          h0 = !0;
        }
      }), window.addEventListener("test", bo, bo), window.removeEventListener("test", bo, bo);
    } catch {
      h0 = !1;
    }
  var ei = null, m0 = null, ds = null;
  function ag() {
    if (ds) return ds;
    var t, e = m0, a = e.length, l, s = "value" in ei ? ei.value : ei.textContent, f = s.length;
    for (t = 0; t < a && e[t] === s[t]; t++) ;
    var x = a - t;
    for (l = 1; l <= x && e[a - l] === s[f - l]; l++) ;
    return ds = s.slice(t, 1 < l ? 1 - l : void 0);
  }
  function hs(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function ms() {
    return !0;
  }
  function ig() {
    return !1;
  }
  function rn(t) {
    function e(a, l, s, f, x) {
      this._reactName = a, this._targetInst = s, this.type = l, this.nativeEvent = f, this.target = x, this.currentTarget = null;
      for (var A in t)
        t.hasOwnProperty(A) && (a = t[A], this[A] = a ? a(f) : f[A]);
      return this.isDefaultPrevented = (f.defaultPrevented != null ? f.defaultPrevented : f.returnValue === !1) ? ms : ig, this.isPropagationStopped = ig, this;
    }
    return C(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = ms);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = ms);
      },
      persist: function() {
      },
      isPersistent: ms
    }), e;
  }
  var ni = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, gs = rn(ni), wo = C({}, ni, { view: 0, detail: 0 }), g_ = rn(wo), g0, p0, So, ps = C({}, wo, {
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
    getModifierState: v0,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== So && (So && t.type === "mousemove" ? (g0 = t.screenX - So.screenX, p0 = t.screenY - So.screenY) : p0 = g0 = 0, So = t), g0);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : p0;
    }
  }), lg = rn(ps), p_ = C({}, ps, { dataTransfer: 0 }), y_ = rn(p_), v_ = C({}, wo, { relatedTarget: 0 }), y0 = rn(v_), x_ = C({}, ni, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), __ = rn(x_), b_ = C({}, ni, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), w_ = rn(b_), S_ = C({}, ni, { data: 0 }), rg = rn(S_), E_ = {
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
  }, M_ = {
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
  }, T_ = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function A_(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = T_[t]) ? !!e[t] : !1;
  }
  function v0() {
    return A_;
  }
  var N_ = C({}, wo, {
    key: function(t) {
      if (t.key) {
        var e = E_[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = hs(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? M_[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: v0,
    charCode: function(t) {
      return t.type === "keypress" ? hs(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? hs(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), C_ = rn(N_), R_ = C({}, ps, {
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
  }), og = rn(R_), z_ = C({}, ni, { submitter: 0 }), D_ = rn(z_), O_ = C({}, wo, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: v0
  }), B_ = rn(O_), H_ = C({}, ni, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), L_ = rn(H_), U_ = C({}, ps, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), j_ = rn(U_), Y_ = C({}, ni, {
    newState: 0,
    oldState: 0,
    source: 0
  }), X_ = rn(Y_), V_ = [9, 13, 27, 32], x0 = Ca && "CompositionEvent" in window, Eo = null;
  Ca && "documentMode" in document && (Eo = document.documentMode);
  var q_ = Ca && "TextEvent" in window && !Eo, ug = Ca && (!x0 || Eo && 8 < Eo && 11 >= Eo), sg = " ", cg = !1;
  function fg(t, e) {
    switch (t) {
      case "keyup":
        return V_.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function dg(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Kl = !1;
  function k_(t, e) {
    switch (t) {
      case "compositionend":
        return dg(e);
      case "keypress":
        return e.which !== 32 ? null : (cg = !0, sg);
      case "textInput":
        return t = e.data, t === sg && cg ? null : t;
      default:
        return null;
    }
  }
  function I_(t, e) {
    if (Kl)
      return t === "compositionend" || !x0 && fg(t, e) ? (t = ag(), ds = m0 = ei = null, Kl = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
          if (e.char && 1 < e.char.length)
            return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return ug && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var G_ = {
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
  function hg(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!G_[t.type] : e === "textarea";
  }
  function mg(t, e, a, l) {
    Ql ? $l ? $l.push(l) : $l = [l] : Ql = l, e = yc(e, "onChange"), 0 < e.length && (a = new gs(
      "onChange",
      "change",
      null,
      a,
      l
    ), t.push({ event: a, listeners: e }));
  }
  var Mo = null, To = null;
  function Z_(t) {
    e2(t, 0);
  }
  function ys(t) {
    var e = Gi(t);
    if ($1(e)) return t;
  }
  function gg(t, e) {
    if (t === "change") return e;
  }
  var pg = !1;
  if (Ca) {
    var _0;
    if (Ca) {
      var b0 = "oninput" in document;
      if (!b0) {
        var yg = document.createElement("div");
        yg.setAttribute("oninput", "return;"), b0 = typeof yg.oninput == "function";
      }
      _0 = b0;
    } else _0 = !1;
    pg = _0 && (!document.documentMode || 9 < document.documentMode);
  }
  function vg() {
    Mo && (Mo.detachEvent("onpropertychange", xg), To = Mo = null);
  }
  function xg(t) {
    if (t.propertyName === "value" && ys(To)) {
      var e = [];
      mg(
        e,
        To,
        t,
        f0(t)
      ), ng(Z_, e);
    }
  }
  function F_(t, e, a) {
    t === "focusin" ? (vg(), Mo = e, To = a, Mo.attachEvent("onpropertychange", xg)) : t === "focusout" && vg();
  }
  function Q_(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return ys(To);
  }
  function $_(t, e) {
    if (t === "click") return ys(e);
  }
  function K_(t, e) {
    if (t === "input" || t === "change")
      return ys(e);
  }
  function P_(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var xn = typeof Object.is == "function" ? Object.is : P_;
  function Ao(t, e) {
    if (xn(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var a = Object.keys(t), l = Object.keys(e);
    if (a.length !== l.length) return !1;
    for (l = 0; l < a.length; l++) {
      var s = a[l];
      if (!bt.call(e, s) || !xn(t[s], e[s]))
        return !1;
    }
    return !0;
  }
  function w0(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function _g(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function bg(t, e) {
    var a = _g(t);
    t = 0;
    for (var l; a; ) {
      if (a.nodeType === 3) {
        if (l = t + a.textContent.length, t <= e && l >= e)
          return { node: a, offset: e - t };
        t = l;
      }
      t: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break t;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = _g(a);
    }
  }
  function wg(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? wg(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function Sg(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = w0(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var a = typeof e.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) t = e.contentWindow;
      else break;
      e = w0(t.document);
    }
    return e;
  }
  function S0(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var J_ = Ca && "documentMode" in document && 11 >= document.documentMode, Pl = null, E0 = null, No = null, M0 = !1;
  function Eg(t, e, a) {
    var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    M0 || Pl == null || Pl !== w0(l) || (l = Pl, "selectionStart" in l && S0(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), No && Ao(No, l) || (No = l, l = yc(E0, "onSelect"), 0 < l.length && (e = new gs(
      "onSelect",
      "select",
      null,
      e,
      a
    ), t.push({ event: e, listeners: l }), e.target = Pl)));
  }
  function Zi(t, e) {
    var a = {};
    return a[t.toLowerCase()] = e.toLowerCase(), a["Webkit" + t] = "webkit" + e, a["Moz" + t] = "moz" + e, a;
  }
  var Jl = {
    animationend: Zi("Animation", "AnimationEnd"),
    animationiteration: Zi("Animation", "AnimationIteration"),
    animationstart: Zi("Animation", "AnimationStart"),
    transitionrun: Zi("Transition", "TransitionRun"),
    transitionstart: Zi("Transition", "TransitionStart"),
    transitioncancel: Zi("Transition", "TransitionCancel"),
    transitionend: Zi("Transition", "TransitionEnd")
  }, T0 = {}, Mg = {};
  Ca && (Mg = document.createElement("div").style, "AnimationEvent" in window || (delete Jl.animationend.animation, delete Jl.animationiteration.animation, delete Jl.animationstart.animation), "TransitionEvent" in window || delete Jl.transitionend.transition);
  function Fi(t) {
    if (T0[t]) return T0[t];
    if (!Jl[t]) return t;
    var e = Jl[t], a;
    for (a in e)
      if (e.hasOwnProperty(a) && a in Mg)
        return T0[t] = e[a];
    return t;
  }
  var Tg = Fi("animationend"), Ag = Fi("animationiteration"), Ng = Fi("animationstart"), W_ = Fi("transitionrun"), tb = Fi("transitionstart"), eb = Fi("transitioncancel"), Cg = Fi("transitionend"), Rg = /* @__PURE__ */ new Map(), A0 = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  A0.push("scrollEnd");
  function kn(t, e) {
    Rg.set(t, e), qn(e, [t]);
  }
  var nb = 0;
  function Ra(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Fn.identifierPrefix;
    var a = nb++;
    return t = "_" + t + "t_" + a.toString(32) + "_", e.autoName = t;
  }
  function zg(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, a = vr;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var s = t[a[l]];
        if (s != null) {
          if (s === "none") return "none";
          e = e == null ? s : e + (" " + s);
        }
      }
    return e ?? t.default;
  }
  function za(t, e) {
    return t = zg(t), e = zg(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var vs = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var e = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(e)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, zn = [], Wl = 0, N0 = 0;
  function xs() {
    for (var t = Wl, e = N0 = Wl = 0; e < t; ) {
      var a = zn[e];
      zn[e++] = null;
      var l = zn[e];
      zn[e++] = null;
      var s = zn[e];
      zn[e++] = null;
      var f = zn[e];
      if (zn[e++] = null, l !== null && s !== null) {
        var x = l.pending;
        x === null ? s.next = s : (s.next = x.next, x.next = s), l.pending = s;
      }
      f !== 0 && Dg(a, s, f);
    }
  }
  function _s(t, e, a, l) {
    zn[Wl++] = t, zn[Wl++] = e, zn[Wl++] = a, zn[Wl++] = l, N0 |= l, t.lanes |= l, t = t.alternate, t !== null && (t.lanes |= l);
  }
  function C0(t, e, a, l) {
    return _s(t, e, a, l), bs(t);
  }
  function Qi(t, e) {
    return _s(t, null, null, e), bs(t);
  }
  function Dg(t, e, a) {
    t.lanes |= a;
    var l = t.alternate;
    l !== null && (l.lanes |= a);
    for (var s = !1, f = t.return; f !== null; )
      f.childLanes |= a, l = f.alternate, l !== null && (l.childLanes |= a), f.tag === 22 && (t = f.stateNode, t === null || t._visibility & 1 || (s = !0)), t = f, f = f.return;
    return t.tag === 3 ? (f = t.stateNode, s && e !== null && (s = 31 - ln(a), t = f.hiddenUpdates, l = t[s], l === null ? t[s] = [e] : l.push(e), e.lane = a | 536870912), f) : null;
  }
  function bs(t) {
    if (50 < Ko)
      throw Ko = 0, cc = null, Error(o(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var tr = {};
  function ab(t, e, a, l) {
    this.tag = t, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function fn(t, e, a, l) {
    return new ab(t, e, a, l);
  }
  function R0(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function Da(t, e) {
    var a = t.alternate;
    return a === null ? (a = fn(
      t.tag,
      e,
      t.key,
      t.mode
    ), a.elementType = t.elementType, a.type = t.type, a.stateNode = t.stateNode, a.alternate = t, t.alternate = a) : (a.pendingProps = e, a.type = t.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = t.flags & 1206910976, a.childLanes = t.childLanes, a.lanes = t.lanes, a.child = t.child, a.memoizedProps = t.memoizedProps, a.memoizedState = t.memoizedState, a.updateQueue = t.updateQueue, e = t.dependencies, a.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, a.sibling = t.sibling, a.index = t.index, a.ref = t.ref, a.refCleanup = t.refCleanup, a;
  }
  function Og(t, e) {
    t.flags &= 1206910978;
    var a = t.alternate;
    return a === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = a.childLanes, t.lanes = a.lanes, t.child = a.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = a.memoizedProps, t.memoizedState = a.memoizedState, t.updateQueue = a.updateQueue, t.type = a.type, e = a.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function ws(t, e, a, l, s, f) {
    var x = 0;
    if (l = t, typeof l == "function") R0(l) && (x = 1);
    else if (typeof l == "string")
      x = z6(
        t,
        a,
        ae.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (l) {
        case st:
          return t = fn(31, a, e, s), t.elementType = st, t.lanes = f, t;
        case X:
          return $i(a.children, s, f, e);
        case K:
          x = 8, s |= 24;
          break;
        case P:
          return t = fn(12, a, e, s | 2), t.elementType = P, t.lanes = f, t;
        case V:
          return t = fn(13, a, e, s), t.elementType = V, t.lanes = f, t;
        case k:
          return t = fn(19, a, e, s), t.elementType = k, t.lanes = f, t;
        case pt:
        case B:
          return t = s | 32, t = fn(30, a, e, t), t.elementType = B, t.lanes = f, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case q:
                x = 10;
                break t;
              case D:
                x = 9;
                break t;
              case L:
                x = 11;
                break t;
              case Z:
                x = 14;
                break t;
              case W:
                x = 16, l = null;
                break t;
            }
          x = 29, a = Error(
            o(130, t === null ? "null" : typeof t, "")
          ), l = null;
      }
    return e = fn(x, a, e, s), e.elementType = t, e.type = l, e.lanes = f, e;
  }
  function $i(t, e, a, l) {
    return t = fn(7, t, l, e), t.lanes = a, t;
  }
  function z0(t, e, a) {
    return t = fn(6, t, null, e), t.lanes = a, t;
  }
  function Bg(t) {
    var e = fn(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function D0(t, e, a) {
    return e = fn(
      4,
      t.children !== null ? t.children : [],
      t.key,
      e
    ), e.lanes = a, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e;
  }
  var Hg = /* @__PURE__ */ new WeakMap();
  function Dn(t, e) {
    if (typeof t == "object" && t !== null) {
      var a = Hg.get(t);
      return a !== void 0 ? a : (e = {
        value: t,
        source: e,
        stack: yt(e)
      }, Hg.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: yt(e)
    };
  }
  var er = [], nr = 0, Ss = null, Co = 0, On = [], Bn = 0, ai = null, ra = 1, oa = "";
  function Oa(t, e) {
    er[nr++] = Co, er[nr++] = Ss, Ss = t, Co = e;
  }
  function Lg(t, e, a) {
    On[Bn++] = ra, On[Bn++] = oa, On[Bn++] = ai, ai = t;
    var l = ra;
    t = oa;
    var s = 32 - ln(l) - 1;
    l &= ~(1 << s), a += 1;
    var f = 32 - ln(e) + s;
    if (30 < f) {
      var x = s - s % 5;
      f = (l & (1 << x) - 1).toString(32), l >>= x, s -= x, ra = 1 << 32 - ln(e) + s | a << s | l, oa = f + t;
    } else
      ra = 1 << f | a << s | l, oa = t;
  }
  function Es(t) {
    t.return !== null && (Oa(t, 1), Lg(t, 1, 0));
  }
  function O0(t) {
    for (; t === Ss; )
      Ss = er[--nr], er[nr] = null, Co = er[--nr], er[nr] = null;
    for (; t === ai; )
      ai = On[--Bn], On[Bn] = null, oa = On[--Bn], On[Bn] = null, ra = On[--Bn], On[Bn] = null;
  }
  function Ug(t, e) {
    On[Bn++] = ra, On[Bn++] = oa, On[Bn++] = ai, ra = e.id, oa = e.overflow, ai = t;
  }
  var Xe = null, he = null, It = !1, ii = null, Hn = !1, B0 = Error(o(519));
  function li(t) {
    var e = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Ro(Dn(e, t)), B0;
  }
  function jg(t) {
    var e = t.stateNode, a = t.type, l = t.memoizedProps;
    switch (e[Le] = t, e[We] = l, a) {
      case "dialog":
        Zt("cancel", e), Zt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        Zt("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Jo.length; a++)
          Zt(Jo[a], e);
        break;
      case "source":
        Zt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        Zt("error", e), Zt("load", e);
        break;
      case "details":
        Zt("toggle", e);
        break;
      case "input":
        Zt("invalid", e), K1(
          e,
          l.value,
          l.defaultValue,
          l.checked,
          l.defaultChecked,
          l.type,
          l.name,
          !0
        );
        break;
      case "select":
        Zt("invalid", e);
        break;
      case "textarea":
        Zt("invalid", e), J1(e, l.value, l.defaultValue, l.children);
    }
    a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || e.textContent === "" + a || l.suppressHydrationWarning === !0 || l2(e.textContent, a) ? (l.popover != null && (Zt("beforetoggle", e), Zt("toggle", e)), l.onScroll != null && Zt("scroll", e), l.onScrollEnd != null && Zt("scrollend", e), l.onClick != null && (e.onclick = la), e = !0) : e = !1, e || li(t, !0);
  }
  function Ms(t) {
    for (Xe = t.return; Xe; )
      switch (Xe.tag) {
        case 5:
        case 31:
        case 13:
          Hn = !1;
          return;
        case 27:
        case 3:
          Hn = !0;
          return;
        default:
          Xe = Xe.return;
      }
  }
  function ar(t) {
    if (t !== Xe) return !1;
    if (!It) return Ms(t), It = !0, !1;
    var e = t.tag, a;
    if ((a = e !== 3 && e !== 27) && ((a = e === 5) && (a = t.type, a = !(a !== "form" && a !== "button") || ch(t.type, t.memoizedProps)), a = !a), a && he && li(t), Ms(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      he = E2(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      he = E2(t);
    } else
      e === 27 ? (e = he, bi(t.type) ? (t = xh, xh = null, he = t) : he = e) : he = Xe ? Un(t.stateNode.nextSibling) : null;
    return !0;
  }
  function Ki() {
    he = Xe = null, It = !1;
  }
  function H0() {
    var t = ii;
    return t !== null && (mn === null ? mn = t : mn.push.apply(
      mn,
      t
    ), ii = null), t;
  }
  function Ro(t) {
    ii === null ? ii = [t] : ii.push(t);
  }
  var L0 = Ut(null), Pi = null, Ba = null;
  function ri(t, e, a) {
    Lt(L0, e._currentValue), e._currentValue = a;
  }
  function Ha(t) {
    t._currentValue = L0.current, jt(L0);
  }
  function Ts(t, e, a) {
    for (; t !== null; ) {
      var l = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, l !== null && (l.childLanes |= e)) : l !== null && (l.childLanes & e) !== e && (l.childLanes |= e), t === a) break;
      t = t.return;
    }
  }
  function U0(t, e, a, l) {
    var s = t.child;
    for (s !== null && (s.return = t); s !== null; ) {
      var f = s.dependencies;
      if (f !== null) {
        var x = s.child;
        f = f.firstContext;
        t: for (; f !== null; ) {
          var A = f;
          f = s;
          for (var Y = 0; Y < e.length; Y++)
            if (A.context === e[Y]) {
              f.lanes |= a, A = f.alternate, A !== null && (A.lanes |= a), Ts(
                f.return,
                a,
                t
              ), l || (x = null);
              break t;
            }
          f = A.next;
        }
      } else if (s.tag === 18) {
        if (x = s.return, x === null) throw Error(o(341));
        x.lanes |= a, f = x.alternate, f !== null && (f.lanes |= a), Ts(x, a, t), x = null;
      } else
        s.tag === 13 && s.memoizedState !== null && s.memoizedState.dehydrated === null ? (s.lanes |= a, x = s.alternate, x !== null && (x.lanes |= a), Ts(
          s.return,
          a,
          t
        ), x = s.child, x = x !== null ? x.sibling : null) : x = s.child;
      if (x !== null) x.return = s;
      else
        for (x = s; x !== null; ) {
          if (x === t) {
            x = null;
            break;
          }
          if (s = x.sibling, s !== null) {
            s.return = x.return, x = s;
            break;
          }
          x = x.return;
        }
      s = x;
    }
  }
  function Ji(t, e, a, l) {
    t = null;
    for (var s = e, f = !1; s !== null; ) {
      if (!f) {
        if ((s.flags & 524288) !== 0) f = !0;
        else if ((s.flags & 262144) !== 0) break;
      }
      if (s.tag === 10) {
        var x = s.alternate;
        if (x === null) throw Error(o(387));
        if (x = x.memoizedProps, x !== null) {
          var A = s.type;
          xn(s.pendingProps.value, x.value) || (t !== null ? t.push(A) : t = [A]);
        }
      } else if (s === nn.current) {
        if (x = s.alternate, x === null) throw Error(o(387));
        x.memoizedState.memoizedState !== s.memoizedState.memoizedState && (t !== null ? t.push(Nr) : t = [Nr]);
      }
      s = s.return;
    }
    return t !== null && U0(
      e,
      t,
      a,
      l
    ), e.flags |= 262144, t !== null;
  }
  function As(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!xn(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function Wi(t) {
    Pi = t, Ba = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function Ge(t) {
    return Yg(Pi, t);
  }
  function Ns(t, e) {
    return Pi === null && Wi(t), Yg(t, e);
  }
  function Yg(t, e) {
    var a = e._currentValue;
    if (e = { context: e, memoizedValue: a, next: null }, Ba === null) {
      if (t === null) throw Error(o(308));
      Ba = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else Ba = Ba.next = e;
    return a;
  }
  var ib = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(a, l) {
        t.push(l);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(a) {
        return a();
      });
    };
  }, lb = n.unstable_scheduleCallback, rb = n.unstable_NormalPriority, ze = {
    $$typeof: q,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function j0() {
    return {
      controller: new ib(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function zo(t) {
    t.refCount--, t.refCount === 0 && lb(rb, function() {
      t.controller.abort();
    });
  }
  function Xg(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var a = t.transitionTypes;
      for (a === null && (a = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var l = e[t];
        a.indexOf(l) === -1 && a.push(l);
      }
    }
  }
  var Do = null;
  function ob(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Oo = null, Y0 = 0, tl = 0, ir = null;
  function ub(t, e) {
    if (Oo === null) {
      var a = Oo = [];
      Y0 = 0, tl = eh(), ir = {
        status: "pending",
        value: void 0,
        then: function(l) {
          a.push(l);
        }
      };
    }
    return Y0++, e.then(Vg, Vg), e;
  }
  function Vg() {
    if (--Y0 === 0 && (Do = null, Oo !== null)) {
      ir !== null && (ir.status = "fulfilled");
      var t = Oo;
      Oo = null, tl = 0, ir = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function sb(t, e) {
    var a = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(s) {
        a.push(s);
      }
    };
    return t.then(
      function() {
        l.status = "fulfilled", l.value = e;
        for (var s = 0; s < a.length; s++) (0, a[s])(e);
      },
      function(s) {
        for (l.status = "rejected", l.reason = s, s = 0; s < a.length; s++)
          (0, a[s])(void 0);
      }
    ), l;
  }
  var qg = dt.S;
  dt.S = function(t, e) {
    if (By = Kt(), typeof e == "object" && e !== null && typeof e.then == "function" && ub(t, e), Do !== null)
      for (var a = wr; a !== null; )
        Xg(a, Do), a = a.next;
    if (a = t.types, a !== null) {
      for (var l = wr; l !== null; )
        Xg(l, a), l = l.next;
      if (tl !== 0) {
        l = Do, l === null && (l = Do = []);
        for (var s = 0; s < a.length; s++) {
          var f = a[s];
          l.indexOf(f) === -1 && l.push(f);
        }
      }
    }
    qg !== null && qg(t, e);
  };
  var el = Ut(null);
  function X0() {
    var t = el.current;
    return t !== null ? t : fe.pooledCache;
  }
  function Cs(t, e) {
    e === null ? Lt(el, el.current) : Lt(el, e.pool);
  }
  function kg() {
    var t = X0();
    return t === null ? null : { parent: ze._currentValue, pool: t };
  }
  var lr = Error(o(460)), V0 = Error(o(474)), Rs = Error(o(542)), zs = { then: function() {
  } };
  function Ig(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Gg(t, e, a) {
    switch (a = t[a], a === void 0 ? t.push(e) : a !== e && (e.then(la, la), e = a), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Fg(t), t === void 0 && !("reason" in e) ? Error(o(600)) : t;
      default:
        if (typeof e.status == "string") e.then(la, la);
        else {
          if (t = fe, t !== null && 100 < t.shellSuspendCounter)
            throw Error(o(482));
          t = e, t.status = "pending", t.then(
            function(l) {
              if (e.status === "pending") {
                var s = e;
                s.status = "fulfilled", s.value = l;
              }
            },
            function(l) {
              if (e.status === "pending") {
                var s = e;
                s.status = "rejected", s.reason = l;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, Fg(t), t;
        }
        throw al = e, lr;
    }
  }
  function nl(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (al = a, lr) : a;
    }
  }
  var al = null;
  function Zg() {
    if (al === null) throw Error(o(459));
    var t = al;
    return al = null, t;
  }
  function Fg(t) {
    if (t === lr || t === Rs)
      throw Error(o(483));
  }
  var rr = null, Bo = 0;
  function Ds(t) {
    var e = Bo;
    return Bo += 1, rr === null && (rr = []), Gg(rr, t, e);
  }
  function oi(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Os(t, e) {
    throw e.$$typeof === H ? Error(o(525)) : (t = Object.prototype.toString.call(e), Error(
      o(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function Qg(t) {
    function e(Q, I) {
      if (t) {
        var J = Q.deletions;
        J === null ? (Q.deletions = [I], Q.flags |= 16) : J.push(I);
      }
    }
    function a(Q, I) {
      if (!t) return null;
      for (; I !== null; )
        e(Q, I), I = I.sibling;
      return null;
    }
    function l(Q) {
      for (var I = /* @__PURE__ */ new Map(); Q !== null; )
        Q.key === null ? I.set(Q.index, Q) : I.set(Q.key, Q), Q = Q.sibling;
      return I;
    }
    function s(Q, I) {
      return Q = Da(Q, I), Q.index = 0, Q.sibling = null, Q;
    }
    function f(Q, I, J) {
      return Q.index = J, t ? (J = Q.alternate, J !== null ? (J = J.index, J < I ? (Q.flags |= 2, I) : J) : (Q.flags |= 134217730, I)) : (Q.flags |= 1048576, I);
    }
    function x(Q) {
      return t && Q.alternate === null && (Q.flags |= 134217730), Q;
    }
    function A(Q, I, J, ct) {
      return I === null || I.tag !== 6 ? (I = z0(J, Q.mode, ct), I.return = Q, I) : (I = s(I, J), I.return = Q, I);
    }
    function Y(Q, I, J, ct) {
      var wt = J.type;
      return wt === X ? (Q = lt(
        Q,
        I,
        J.props.children,
        ct,
        J.key
      ), oi(Q, J), Q) : I !== null && (I.elementType === wt || typeof wt == "object" && wt !== null && wt.$$typeof === W && nl(wt) === I.type) ? (I = s(I, J.props), oi(I, J), I.return = Q, I) : (I = ws(
        J.type,
        J.key,
        J.props,
        null,
        Q.mode,
        ct
      ), oi(I, J), I.return = Q, I);
    }
    function $(Q, I, J, ct) {
      return I === null || I.tag !== 4 || I.stateNode.containerInfo !== J.containerInfo || I.stateNode.implementation !== J.implementation ? (I = D0(J, Q.mode, ct), I.return = Q, I) : (I = s(I, J.children || []), I.return = Q, I);
    }
    function lt(Q, I, J, ct, wt) {
      return I === null || I.tag !== 7 ? (I = $i(
        J,
        Q.mode,
        ct,
        wt
      ), I.return = Q, I) : (I = s(I, J), I.return = Q, I);
    }
    function ft(Q, I, J) {
      if (typeof I == "string" && I !== "" || typeof I == "number" || typeof I == "bigint")
        return I = z0(
          "" + I,
          Q.mode,
          J
        ), I.return = Q, I;
      if (typeof I == "object" && I !== null) {
        switch (I.$$typeof) {
          case U:
            return J = ws(
              I.type,
              I.key,
              I.props,
              null,
              Q.mode,
              J
            ), oi(J, I), J.return = Q, J;
          case j:
            return I = D0(
              I,
              Q.mode,
              J
            ), I.return = Q, I;
          case W:
            return I = nl(I), ft(Q, I, J);
        }
        if (xt(I) || ut(I))
          return I = $i(
            I,
            Q.mode,
            J,
            null
          ), I.return = Q, I;
        if (typeof I.then == "function")
          return ft(Q, Ds(I), J);
        if (I.$$typeof === q)
          return ft(
            Q,
            Ns(Q, I),
            J
          );
        Os(Q, I);
      }
      return null;
    }
    function F(Q, I, J, ct) {
      var wt = I !== null ? I.key : null;
      if (typeof J == "string" && J !== "" || typeof J == "number" || typeof J == "bigint")
        return wt !== null ? null : A(Q, I, "" + J, ct);
      if (typeof J == "object" && J !== null) {
        switch (J.$$typeof) {
          case U:
            return J.key === wt ? Y(Q, I, J, ct) : null;
          case j:
            return J.key === wt ? $(Q, I, J, ct) : null;
          case W:
            return J = nl(J), F(Q, I, J, ct);
        }
        if (xt(J) || ut(J))
          return wt !== null ? null : lt(Q, I, J, ct, null);
        if (typeof J.then == "function")
          return F(
            Q,
            I,
            Ds(J),
            ct
          );
        if (J.$$typeof === q)
          return F(
            Q,
            I,
            Ns(Q, J),
            ct
          );
        Os(Q, J);
      }
      return null;
    }
    function et(Q, I, J, ct, wt) {
      if (typeof ct == "string" && ct !== "" || typeof ct == "number" || typeof ct == "bigint")
        return Q = Q.get(J) || null, A(I, Q, "" + ct, wt);
      if (typeof ct == "object" && ct !== null) {
        switch (ct.$$typeof) {
          case U:
            return Q = Q.get(
              ct.key === null ? J : ct.key
            ) || null, Y(I, Q, ct, wt);
          case j:
            return Q = Q.get(
              ct.key === null ? J : ct.key
            ) || null, $(I, Q, ct, wt);
          case W:
            return ct = nl(ct), et(
              Q,
              I,
              J,
              ct,
              wt
            );
        }
        if (xt(ct) || ut(ct))
          return Q = Q.get(J) || null, lt(I, Q, ct, wt, null);
        if (typeof ct.then == "function")
          return et(
            Q,
            I,
            J,
            Ds(ct),
            wt
          );
        if (ct.$$typeof === q)
          return et(
            Q,
            I,
            J,
            Ns(I, ct),
            wt
          );
        Os(I, ct);
      }
      return null;
    }
    function _t(Q, I, J, ct) {
      for (var wt = null, Qt = null, Rt = I, Ht = I = 0, Be = null; Rt !== null && Ht < J.length; Ht++) {
        Rt.index > Ht ? (Be = Rt, Rt = null) : Be = Rt.sibling;
        var Pt = F(
          Q,
          Rt,
          J[Ht],
          ct
        );
        if (Pt === null) {
          Rt === null && (Rt = Be);
          break;
        }
        t && Rt && Pt.alternate === null && e(Q, Rt), I = f(Pt, I, Ht), Qt === null ? wt = Pt : Qt.sibling = Pt, Qt = Pt, Rt = Be;
      }
      if (Ht === J.length)
        return a(Q, Rt), It && Oa(Q, Ht), wt;
      if (Rt === null) {
        for (; Ht < J.length; Ht++)
          Rt = ft(Q, J[Ht], ct), Rt !== null && (I = f(
            Rt,
            I,
            Ht
          ), Qt === null ? wt = Rt : Qt.sibling = Rt, Qt = Rt);
        return It && Oa(Q, Ht), wt;
      }
      for (Rt = l(Rt); Ht < J.length; Ht++)
        Be = et(
          Rt,
          Q,
          Ht,
          J[Ht],
          ct
        ), Be !== null && (t && (Pt = Be.alternate, Pt !== null && Rt.delete(Pt.key === null ? Ht : Pt.key)), I = f(
          Be,
          I,
          Ht
        ), Qt === null ? wt = Be : Qt.sibling = Be, Qt = Be);
      return t && Rt.forEach(function(Ti) {
        return e(Q, Ti);
      }), It && Oa(Q, Ht), wt;
    }
    function Mt(Q, I, J, ct) {
      if (J == null) throw Error(o(151));
      for (var wt = null, Qt = null, Rt = I, Ht = I = 0, Be = null, Pt = J.next(); Rt !== null && !Pt.done; Ht++, Pt = J.next()) {
        Rt.index > Ht ? (Be = Rt, Rt = null) : Be = Rt.sibling;
        var Ti = F(Q, Rt, Pt.value, ct);
        if (Ti === null) {
          Rt === null && (Rt = Be);
          break;
        }
        t && Rt && Ti.alternate === null && e(Q, Rt), I = f(Ti, I, Ht), Qt === null ? wt = Ti : Qt.sibling = Ti, Qt = Ti, Rt = Be;
      }
      if (Pt.done)
        return a(Q, Rt), It && Oa(Q, Ht), wt;
      if (Rt === null) {
        for (; !Pt.done; Ht++, Pt = J.next())
          Pt = ft(Q, Pt.value, ct), Pt !== null && (I = f(Pt, I, Ht), Qt === null ? wt = Pt : Qt.sibling = Pt, Qt = Pt);
        return It && Oa(Q, Ht), wt;
      }
      for (Rt = l(Rt); !Pt.done; Ht++, Pt = J.next())
        Pt = et(Rt, Q, Ht, Pt.value, ct), Pt !== null && (t && (Be = Pt.alternate, Be !== null && Rt.delete(
          Be.key === null ? Ht : Be.key
        )), I = f(Pt, I, Ht), Qt === null ? wt = Pt : Qt.sibling = Pt, Qt = Pt);
      return t && Rt.forEach(function(k6) {
        return e(Q, k6);
      }), It && Oa(Q, Ht), wt;
    }
    function qt(Q, I, J, ct) {
      if (typeof J == "object" && J !== null && J.type === X && J.key === null && J.props.ref === void 0 && (J = J.props.children), typeof J == "object" && J !== null) {
        switch (J.$$typeof) {
          case U:
            t: {
              for (var wt = J.key; I !== null; ) {
                if (I.key === wt) {
                  if (wt = J.type, wt === X) {
                    if (I.tag === 7) {
                      a(
                        Q,
                        I.sibling
                      ), ct = s(
                        I,
                        J.props.children
                      ), oi(ct, J), ct.return = Q, Q = ct;
                      break t;
                    }
                  } else if (I.elementType === wt || typeof wt == "object" && wt !== null && wt.$$typeof === W && nl(wt) === I.type) {
                    a(
                      Q,
                      I.sibling
                    ), ct = s(I, J.props), oi(ct, J), ct.return = Q, Q = ct;
                    break t;
                  }
                  a(Q, I);
                  break;
                } else e(Q, I);
                I = I.sibling;
              }
              J.type === X ? (ct = $i(
                J.props.children,
                Q.mode,
                ct,
                J.key
              ), oi(ct, J), ct.return = Q, Q = ct) : (ct = ws(
                J.type,
                J.key,
                J.props,
                null,
                Q.mode,
                ct
              ), oi(ct, J), ct.return = Q, Q = ct);
            }
            return x(Q);
          case j:
            t: {
              for (wt = J.key; I !== null; ) {
                if (I.key === wt)
                  if (I.tag === 4 && I.stateNode.containerInfo === J.containerInfo && I.stateNode.implementation === J.implementation) {
                    a(
                      Q,
                      I.sibling
                    ), ct = s(I, J.children || []), ct.return = Q, Q = ct;
                    break t;
                  } else {
                    a(Q, I);
                    break;
                  }
                else e(Q, I);
                I = I.sibling;
              }
              ct = D0(J, Q.mode, ct), ct.return = Q, Q = ct;
            }
            return x(Q);
          case W:
            return J = nl(J), qt(
              Q,
              I,
              J,
              ct
            );
        }
        if (xt(J))
          return _t(
            Q,
            I,
            J,
            ct
          );
        if (ut(J)) {
          if (wt = ut(J), typeof wt != "function") throw Error(o(150));
          return J = wt.call(J), Mt(
            Q,
            I,
            J,
            ct
          );
        }
        if (typeof J.then == "function")
          return qt(
            Q,
            I,
            Ds(J),
            ct
          );
        if (J.$$typeof === q)
          return qt(
            Q,
            I,
            Ns(Q, J),
            ct
          );
        Os(Q, J);
      }
      return typeof J == "string" && J !== "" || typeof J == "number" || typeof J == "bigint" ? (J = "" + J, I !== null && I.tag === 6 ? (a(Q, I.sibling), ct = s(I, J), ct.return = Q, Q = ct) : (a(Q, I), ct = z0(J, Q.mode, ct), ct.return = Q, Q = ct), x(Q)) : a(Q, I);
    }
    return function(Q, I, J, ct) {
      try {
        Bo = 0;
        var wt = qt(
          Q,
          I,
          J,
          ct
        );
        return rr = null, wt;
      } catch (Rt) {
        if (Rt === lr || Rt === Rs) throw Rt;
        var Qt = fn(29, Rt, null, Q.mode);
        return Qt.lanes = ct, Qt.return = Q, Qt;
      }
    };
  }
  var il = Qg(!0), $g = Qg(!1), ui = !1;
  function q0(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function k0(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function si(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function ci(t, e, a) {
    var l = t.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (ie & 2) !== 0) {
      var s = l.pending;
      return s === null ? e.next = e : (e.next = s.next, s.next = e), l.pending = e, e = bs(t), Dg(t, null, a), e;
    }
    return _s(t, l, e, a), bs(t);
  }
  function Ho(t, e, a) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (a & 4194048) !== 0)) {
      var l = e.lanes;
      l &= t.pendingLanes, a |= l, e.lanes = a, ts(t, a);
    }
  }
  function I0(t, e) {
    var a = t.updateQueue, l = t.alternate;
    if (l !== null && (l = l.updateQueue, a === l)) {
      var s = null, f = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var x = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          f === null ? s = f = x : f = f.next = x, a = a.next;
        } while (a !== null);
        f === null ? s = f = e : f = f.next = e;
      } else s = f = e;
      a = {
        baseState: l.baseState,
        firstBaseUpdate: s,
        lastBaseUpdate: f,
        shared: l.shared,
        callbacks: l.callbacks
      }, t.updateQueue = a;
      return;
    }
    t = a.lastBaseUpdate, t === null ? a.firstBaseUpdate = e : t.next = e, a.lastBaseUpdate = e;
  }
  var G0 = !1;
  function Lo() {
    if (G0) {
      var t = ir;
      if (t !== null) throw t;
    }
  }
  function Uo(t, e, a, l) {
    G0 = !1;
    var s = t.updateQueue;
    ui = !1;
    var f = s.firstBaseUpdate, x = s.lastBaseUpdate, A = s.shared.pending;
    if (A !== null) {
      s.shared.pending = null;
      var Y = A, $ = Y.next;
      Y.next = null, x === null ? f = $ : x.next = $, x = Y;
      var lt = t.alternate;
      lt !== null && (lt = lt.updateQueue, A = lt.lastBaseUpdate, A !== x && (A === null ? lt.firstBaseUpdate = $ : A.next = $, lt.lastBaseUpdate = Y));
    }
    if (f !== null) {
      var ft = s.baseState;
      x = 0, lt = $ = Y = null, A = f;
      do {
        var F = A.lane & -536870913, et = F !== A.lane;
        if (et ? (Ft & F) === F : (l & F) === F) {
          F !== 0 && F === tl && (G0 = !0), lt !== null && (lt = lt.next = {
            lane: 0,
            tag: A.tag,
            payload: A.payload,
            callback: null,
            next: null
          });
          t: {
            var _t = t, Mt = A;
            F = e;
            var qt = a;
            switch (Mt.tag) {
              case 1:
                if (_t = Mt.payload, typeof _t == "function") {
                  ft = _t.call(qt, ft, F);
                  break t;
                }
                ft = _t;
                break t;
              case 3:
                _t.flags = _t.flags & -65537 | 128;
              case 0:
                if (_t = Mt.payload, F = typeof _t == "function" ? _t.call(qt, ft, F) : _t, F == null) break t;
                ft = C({}, ft, F);
                break t;
              case 2:
                ui = !0;
            }
          }
          F = A.callback, F !== null && (t.flags |= 64, et && (t.flags |= 8192), et = s.callbacks, et === null ? s.callbacks = [F] : et.push(F));
        } else
          et = {
            lane: F,
            tag: A.tag,
            payload: A.payload,
            callback: A.callback,
            next: null
          }, lt === null ? ($ = lt = et, Y = ft) : lt = lt.next = et, x |= F;
        if (A = A.next, A === null) {
          if (A = s.shared.pending, A === null)
            break;
          et = A, A = et.next, et.next = null, s.lastBaseUpdate = et, s.shared.pending = null;
        }
      } while (!0);
      lt === null && (Y = ft), s.baseState = Y, s.firstBaseUpdate = $, s.lastBaseUpdate = lt, f === null && (s.shared.lanes = 0), yi |= x, t.lanes = x, t.memoizedState = ft;
    }
  }
  function Kg(t, e) {
    if (typeof t != "function")
      throw Error(o(191, t));
    t.call(e);
  }
  function Pg(t, e) {
    var a = t.callbacks;
    if (a !== null)
      for (t.callbacks = null, t = 0; t < a.length; t++)
        Kg(a[t], e);
  }
  var fi = Ut(null), Bs = Ut(0);
  function Jg(t, e) {
    t = Xa, Lt(Bs, t), Lt(fi, e), Xa = t | e.baseLanes;
  }
  function Z0() {
    Lt(Bs, Xa), Lt(fi, fi.current);
  }
  function F0() {
    Xa = Bs.current, jt(fi), jt(Bs);
  }
  var Ze = Ut(null), tn = null;
  function di(t) {
    var e = t.alternate;
    Lt(Fe, Fe.current & 1), Lt(Ze, t), tn === null && (e === null || fi.current !== null || e.memoizedState !== null) && (tn = t);
  }
  function Q0(t) {
    Lt(Fe, Fe.current), Lt(Ze, t), tn === null && (tn = t);
  }
  function Wg(t) {
    t.tag === 22 ? (Lt(Fe, Fe.current), Lt(Ze, t), tn === null && (tn = t)) : hi();
  }
  function hi() {
    Lt(Fe, Fe.current), Lt(Ze, Ze.current);
  }
  function _n(t) {
    jt(Ze), tn === t && (tn = null), jt(Fe);
  }
  var Fe = Ut(0);
  function jo(t, e) {
    Lt(Ze, Ze.current), Lt(Fe, e);
  }
  function $0(t) {
    jt(Fe), jt(Ze), tn === t && (tn = null);
  }
  function Hs(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var a = e.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || yh(a) || vh(a)))
          return e;
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== "independent") {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    return null;
  }
  var La = 0, Vt = null, se = null, De = null, Ls = !1, or = !1, ll = !1, Us = 0, Yo = 0, ur = null, cb = 0;
  function Ee() {
    throw Error(o(321));
  }
  function K0(t, e) {
    if (e === null) return !1;
    for (var a = 0; a < e.length && a < t.length; a++)
      if (!xn(t[a], e[a])) return !1;
    return !0;
  }
  function P0(t, e, a, l, s, f) {
    return La = f, Vt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, dt.H = t === null || t.memoizedState === null ? Lp : Up, ll = !1, f = a(l, s), ll = !1, or && (f = ep(
      e,
      a,
      l,
      s
    )), tp(t), f;
  }
  function tp(t) {
    dt.H = Is;
    var e = se !== null && se.next !== null;
    if (La = 0, De = se = Vt = null, Ls = !1, Yo = 0, ur = null, e) throw Error(o(300));
    t === null || Oe || (t = t.dependencies, t !== null && As(t) && (Oe = !0));
  }
  function ep(t, e, a, l) {
    Vt = t;
    var s = 0;
    do {
      if (or && (ur = null), Yo = 0, or = !1, 25 <= s) throw Error(o(301));
      if (s += 1, De = se = null, t.updateQueue != null) {
        var f = t.updateQueue;
        f.lastEffect = null, f.events = null, f.stores = null, f.memoCache != null && (f.memoCache.index = 0);
      }
      dt.H = vb, f = e(a, l);
    } while (or);
    return f;
  }
  function fb() {
    var t = dt.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Xo(e) : e, t = t.useState()[0], (se !== null ? se.memoizedState : null) !== t && (Vt.flags |= 1024), e;
  }
  function J0() {
    var t = Us !== 0;
    return Us = 0, t;
  }
  function W0(t, e, a) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~a;
  }
  function td(t) {
    if (Ls) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      Ls = !1;
    }
    La = 0, De = se = Vt = null, or = !1, Yo = Us = 0, ur = null;
  }
  function on() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return De === null ? Vt.memoizedState = De = t : De = De.next = t, De;
  }
  function Ne() {
    if (se === null) {
      var t = Vt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = se.next;
    var e = De === null ? Vt.memoizedState : De.next;
    if (e !== null)
      De = e, se = t;
    else {
      if (t === null)
        throw Vt.alternate === null ? Error(o(467)) : Error(o(310));
      se = t, t = {
        memoizedState: se.memoizedState,
        baseState: se.baseState,
        baseQueue: se.baseQueue,
        queue: se.queue,
        next: null
      }, De === null ? Vt.memoizedState = De = t : De = De.next = t;
    }
    return De;
  }
  function js() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Xo(t) {
    var e = Yo;
    return Yo += 1, ur === null && (ur = []), t = Gg(ur, t, e), e = Vt, (De === null ? e.memoizedState : De.next) === null && (e = e.alternate, dt.H = e === null || e.memoizedState === null ? Lp : Up), t;
  }
  function Ys(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Xo(t);
      if (t.$$typeof === nt) return;
      if (t.$$typeof === q) return Ge(t);
    }
    throw Error(o(438, String(t)));
  }
  function ed(t) {
    var e = null, a = Vt.updateQueue;
    if (a !== null && (e = a.memoCache), e == null) {
      var l = Vt.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (e = {
        data: l.data.map(function(s) {
          return s.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), a === null && (a = js(), Vt.updateQueue = a), a.memoCache = e, a = e.data[e.index], a === void 0)
      for (a = e.data[e.index] = Array(t), l = 0; l < t; l++)
        a[l] = vt;
    return e.index++, a;
  }
  function Ua(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Xs(t) {
    var e = Ne();
    return nd(e, se, t);
  }
  function nd(t, e, a) {
    var l = t.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = a;
    var s = t.baseQueue, f = l.pending;
    if (f !== null) {
      if (s !== null) {
        var x = s.next;
        s.next = f.next, f.next = x;
      }
      e.baseQueue = s = f, l.pending = null;
    }
    if (f = t.baseState, s === null) t.memoizedState = f;
    else {
      e = s.next;
      var A = x = null, Y = null, $ = e, lt = !1;
      do {
        var ft = $.lane & -536870913;
        if (ft !== $.lane ? (Ft & ft) === ft : (La & ft) === ft) {
          var F = $.revertLane;
          if (F === 0)
            Y !== null && (Y = Y.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: $.action,
              hasEagerState: $.hasEagerState,
              eagerState: $.eagerState,
              next: null
            }), ft === tl && (lt = !0);
          else if ((La & F) === F) {
            $ = $.next, F === tl && (lt = !0);
            continue;
          } else
            ft = {
              lane: 0,
              revertLane: $.revertLane,
              gesture: null,
              action: $.action,
              hasEagerState: $.hasEagerState,
              eagerState: $.eagerState,
              next: null
            }, Y === null ? (A = Y = ft, x = f) : Y = Y.next = ft, Vt.lanes |= F, yi |= F;
          ft = $.action, ll && a(f, ft), f = $.hasEagerState ? $.eagerState : a(f, ft);
        } else
          F = {
            lane: ft,
            revertLane: $.revertLane,
            gesture: $.gesture,
            action: $.action,
            hasEagerState: $.hasEagerState,
            eagerState: $.eagerState,
            next: null
          }, Y === null ? (A = Y = F, x = f) : Y = Y.next = F, Vt.lanes |= ft, yi |= ft;
        $ = $.next;
      } while ($ !== null && $ !== e);
      if (Y === null ? x = f : Y.next = A, !xn(f, t.memoizedState) && (Oe = !0, lt && (a = ir, a !== null)))
        throw a;
      t.memoizedState = f, t.baseState = x, t.baseQueue = Y, l.lastRenderedState = f;
    }
    return s === null && (l.lanes = 0), [t.memoizedState, l.dispatch];
  }
  function ad(t) {
    var e = Ne(), a = e.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = t;
    var l = a.dispatch, s = a.pending, f = e.memoizedState;
    if (s !== null) {
      a.pending = null;
      var x = s = s.next;
      do
        f = t(f, x.action), x = x.next;
      while (x !== s);
      xn(f, e.memoizedState) || (Oe = !0), e.memoizedState = f, e.baseQueue === null && (e.baseState = f), a.lastRenderedState = f;
    }
    return [f, l];
  }
  function np(t, e, a) {
    var l = Vt, s = Ne(), f = It;
    if (f) {
      if (a === void 0) throw Error(o(407));
      a = a();
    } else a = e();
    var x = !xn(
      (se || s).memoizedState,
      a
    );
    if (x && (s.memoizedState = a, Oe = !0), s = s.queue, rd(lp.bind(null, l, s, t), [
      t
    ]), t = s.getSnapshot !== e || x || De !== null && (De.memoizedState.tag & 1) !== 0, sr(
      t ? 9 : 8,
      { destroy: void 0 },
      ip.bind(null, l, s, a, e),
      null
    ), t) {
      if (l.flags |= 2048, fe === null) throw Error(o(349));
      f || (La & 127) !== 0 || ap(l, e, a);
    }
    return a;
  }
  function ap(t, e, a) {
    t.flags |= 16384, t = { getSnapshot: e, value: a }, e = Vt.updateQueue, e === null ? (e = js(), Vt.updateQueue = e, e.stores = [t]) : (a = e.stores, a === null ? e.stores = [t] : a.push(t));
  }
  function ip(t, e, a, l) {
    e.value = a, e.getSnapshot = l, rp(e) && op(t);
  }
  function lp(t, e, a) {
    return a(function() {
      rp(e) && op(t);
    });
  }
  function rp(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var a = e();
      return !xn(t, a);
    } catch {
      return !0;
    }
  }
  function op(t) {
    var e = Qi(t, 2);
    e !== null && gn(e, t, 2);
  }
  function id(t) {
    var e = on();
    if (typeof t == "function") {
      var a = t;
      if (t = a(), ll) {
        ia(!0);
        try {
          a();
        } finally {
          ia(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ua,
      lastRenderedState: t
    }, e;
  }
  function up(t, e, a, l) {
    return t.baseState = a, nd(
      t,
      se,
      typeof l == "function" ? l : Ua
    );
  }
  function db(t, e, a, l, s) {
    if (ks(t)) throw Error(o(485));
    if (t = e.action, t !== null) {
      var f = {
        payload: s,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(x) {
          f.listeners.push(x);
        }
      };
      dt.T !== null ? a(!0) : f.isTransition = !1, l(f), a = e.pending, a === null ? (f.next = e.pending = f, sp(e, f)) : (f.next = a.next, e.pending = a.next = f);
    }
  }
  function sp(t, e) {
    var a = e.action, l = e.payload, s = t.state;
    if (e.isTransition) {
      var f = dt.T, x = {};
      x.types = f !== null ? f.types : null, dt.T = x;
      try {
        var A = a(s, l), Y = dt.S;
        Y !== null && Y(x, A), cp(t, e, A);
      } catch ($) {
        ld(t, e, $);
      } finally {
        f !== null && x.types !== null && (f.types = x.types), dt.T = f;
      }
    } else
      try {
        f = a(s, l), cp(t, e, f);
      } catch ($) {
        ld(t, e, $);
      }
  }
  function cp(t, e, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(l) {
        fp(t, e, l);
      },
      function(l) {
        return ld(t, e, l);
      }
    ) : fp(t, e, a);
  }
  function fp(t, e, a) {
    e.status = "fulfilled", e.value = a, dp(e), t.state = a, e = t.pending, e !== null && (a = e.next, a === e ? t.pending = null : (a = a.next, e.next = a, sp(t, a)));
  }
  function ld(t, e, a) {
    var l = t.pending;
    if (t.pending = null, l !== null) {
      l = l.next;
      do
        e.status = "rejected", e.reason = a, dp(e), e = e.next;
      while (e !== l);
    }
    t.action = null;
  }
  function dp(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function hp(t, e) {
    return e;
  }
  function mp(t, e) {
    if (It) {
      var a = fe.formState;
      if (a !== null) {
        t: {
          var l = Vt;
          if (It) {
            if (he) {
              e: {
                for (var s = he, f = Hn; s.nodeType !== 8; ) {
                  if (!f) {
                    s = null;
                    break e;
                  }
                  if (s = Un(
                    s.nextSibling
                  ), s === null) {
                    s = null;
                    break e;
                  }
                }
                f = s.data, s = f === "F!" || f === "F" ? s : null;
              }
              if (s) {
                he = Un(
                  s.nextSibling
                ), l = s.data === "F!";
                break t;
              }
            }
            li(l);
          }
          l = !1;
        }
        l && (e = a[0]);
      }
    }
    return a = on(), a.memoizedState = a.baseState = e, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: hp,
      lastRenderedState: e
    }, a.queue = l, a = Op.bind(
      null,
      Vt,
      l
    ), l.dispatch = a, l = id(!1), f = fd.bind(
      null,
      Vt,
      !1,
      l.queue
    ), l = on(), s = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, l.queue = s, a = db.bind(
      null,
      Vt,
      s,
      f,
      a
    ), s.dispatch = a, l.memoizedState = t, [e, a, !1];
  }
  function gp(t) {
    var e = Ne();
    return pp(e, se, t);
  }
  function pp(t, e, a) {
    if (e = nd(
      t,
      e,
      hp
    )[0], t = Xs(Ua)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var l = Xo(e);
      } catch (x) {
        throw x === lr ? Rs : x;
      }
    else l = e;
    e = Ne();
    var s = e.queue, f = s.dispatch;
    return a !== e.memoizedState && (Vt.flags |= 2048, sr(
      9,
      { destroy: void 0 },
      hb.bind(null, s, a),
      null
    )), [l, f, t];
  }
  function hb(t, e) {
    t.action = e;
  }
  function yp(t) {
    var e = Ne(), a = se;
    if (a !== null)
      return pp(e, a, t);
    Ne(), e = e.memoizedState, a = Ne();
    var l = a.queue.dispatch;
    return a.memoizedState = t, [e, l, !1];
  }
  function sr(t, e, a, l) {
    return t = { tag: t, create: a, deps: l, inst: e, next: null }, e = Vt.updateQueue, e === null && (e = js(), Vt.updateQueue = e), a = e.lastEffect, a === null ? e.lastEffect = t.next = t : (l = a.next, a.next = t, t.next = l, e.lastEffect = t), t;
  }
  function vp() {
    return Ne().memoizedState;
  }
  function Vs(t, e, a, l) {
    var s = on();
    Vt.flags |= t, s.memoizedState = sr(
      1 | e,
      { destroy: void 0 },
      a,
      l === void 0 ? null : l
    );
  }
  function qs(t, e, a, l) {
    var s = Ne();
    l = l === void 0 ? null : l;
    var f = s.memoizedState.inst;
    se !== null && l !== null && K0(l, se.memoizedState.deps) ? s.memoizedState = sr(e, f, a, l) : (Vt.flags |= t, s.memoizedState = sr(
      1 | e,
      f,
      a,
      l
    ));
  }
  function xp(t, e) {
    Vs(8390656, 8, t, e);
  }
  function rd(t, e) {
    qs(2048, 8, t, e);
  }
  function mb(t) {
    Vt.flags |= 4;
    var e = Vt.updateQueue;
    if (e === null)
      e = js(), Vt.updateQueue = e, e.events = [t];
    else {
      var a = e.events;
      a === null ? e.events = [t] : a.push(t);
    }
  }
  function _p(t) {
    var e = Ne().memoizedState;
    return mb({ ref: e, nextImpl: t }), function() {
      if ((ie & 2) !== 0) throw Error(o(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function bp(t, e) {
    return qs(4, 2, t, e);
  }
  function wp(t, e) {
    return qs(4, 4, t, e);
  }
  function Sp(t, e) {
    if (typeof e == "function") {
      t = t();
      var a = e(t);
      return function() {
        typeof a == "function" ? a() : e(null);
      };
    }
    if (e != null)
      return t = t(), e.current = t, function() {
        e.current = null;
      };
  }
  function Ep(t, e, a) {
    a = a != null ? a.concat([t]) : null, qs(4, 4, Sp.bind(null, e, t), a);
  }
  function od() {
  }
  function Mp(t, e) {
    var a = Ne();
    e = e === void 0 ? null : e;
    var l = a.memoizedState;
    return e !== null && K0(e, l[1]) ? l[0] : (a.memoizedState = [t, e], t);
  }
  function Tp(t, e) {
    var a = Ne();
    e = e === void 0 ? null : e;
    var l = a.memoizedState;
    if (e !== null && K0(e, l[1]))
      return l[0];
    if (l = t(), ll) {
      ia(!0);
      try {
        t();
      } finally {
        ia(!1);
      }
    }
    return a.memoizedState = [l, e], l;
  }
  function ud(t, e, a) {
    return a === void 0 || (La & 1073741824) !== 0 && (Ft & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = a, t = Ly(), Vt.lanes |= t, yi |= t, a);
  }
  function Ap(t, e, a, l) {
    return xn(a, e) ? a : fi.current !== null ? (t = ud(t, a, l), xn(t, e) || (Oe = !0), t) : (La & 106) === 0 || (La & 1073741824) !== 0 && (Ft & 261930) === 0 ? (Oe = !0, t.memoizedState = a) : (t = Ly(), Vt.lanes |= t, yi |= t, e);
  }
  function Np(t, e, a, l, s) {
    var f = ht.p;
    ht.p = f !== 0 && 8 > f ? f : 8;
    var x = dt.T, A = {};
    A.types = x !== null ? x.types : null, dt.T = A, fd(t, !1, e, a);
    try {
      var Y = s(), $ = dt.S;
      if ($ !== null && $(A, Y), Y !== null && typeof Y == "object" && typeof Y.then == "function") {
        var lt = sb(
          Y,
          l
        );
        Vo(
          t,
          e,
          lt,
          En(t)
        );
      } else
        Vo(
          t,
          e,
          l,
          En(t)
        );
    } catch (ft) {
      Vo(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: ft },
        En()
      );
    } finally {
      ht.p = f, x !== null && A.types !== null && (x.types = A.types), dt.T = x;
    }
  }
  function gb() {
  }
  function sd(t, e, a, l) {
    if (t.tag !== 5) throw Error(o(476));
    var s = Cp(t).queue;
    Np(
      t,
      s,
      e,
      St,
      a === null ? gb : function() {
        return Rp(t), a(l);
      }
    );
  }
  function Cp(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: St,
      baseState: St,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ua,
        lastRenderedState: St
      },
      next: null
    };
    var a = {};
    return e.next = {
      memoizedState: a,
      baseState: a,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ua,
        lastRenderedState: a
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function Rp(t) {
    var e = Cp(t);
    e.next === null && (e = t.alternate.memoizedState), Vo(
      t,
      e.next.queue,
      {},
      En()
    );
  }
  function cd() {
    return Ge(Nr);
  }
  function zp() {
    return Ne().memoizedState;
  }
  function Dp() {
    return Ne().memoizedState;
  }
  function pb(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var a = En();
          t = si(a);
          var l = ci(e, t, a);
          l !== null && (gn(l, e, a), Ho(l, e, a)), e = { cache: j0() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function yb(t, e, a) {
    var l = En();
    a = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ks(t) ? Bp(e, a) : (a = C0(t, e, a, l), a !== null && (gn(a, t, l), Hp(a, e, l)));
  }
  function Op(t, e, a) {
    var l = En();
    Vo(t, e, a, l);
  }
  function Vo(t, e, a, l) {
    var s = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (ks(t)) Bp(e, s);
    else {
      var f = t.alternate;
      if (t.lanes === 0 && (f === null || f.lanes === 0) && (f = e.lastRenderedReducer, f !== null))
        try {
          var x = e.lastRenderedState, A = f(x, a);
          if (s.hasEagerState = !0, s.eagerState = A, xn(A, x))
            return _s(t, e, s, 0), fe === null && xs(), !1;
        } catch {
        }
      if (a = C0(t, e, s, l), a !== null)
        return gn(a, t, l), Hp(a, e, l), !0;
    }
    return !1;
  }
  function fd(t, e, a, l) {
    if (l = {
      lane: 2,
      revertLane: eh(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ks(t)) {
      if (e) throw Error(o(479));
    } else
      e = C0(
        t,
        a,
        l,
        2
      ), e !== null && gn(e, t, 2);
  }
  function ks(t) {
    var e = t.alternate;
    return t === Vt || e !== null && e === Vt;
  }
  function Bp(t, e) {
    or = Ls = !0;
    var a = t.pending;
    a === null ? e.next = e : (e.next = a.next, a.next = e), t.pending = e;
  }
  function Hp(t, e, a) {
    if ((a & 4194048) !== 0) {
      var l = e.lanes;
      l &= t.pendingLanes, a |= l, e.lanes = a, ts(t, a);
    }
  }
  var Is = {
    readContext: Ge,
    use: Ys,
    useCallback: Ee,
    useContext: Ee,
    useEffect: Ee,
    useImperativeHandle: Ee,
    useLayoutEffect: Ee,
    useInsertionEffect: Ee,
    useMemo: Ee,
    useReducer: Ee,
    useRef: Ee,
    useState: Ee,
    useDebugValue: Ee,
    useDeferredValue: Ee,
    useTransition: Ee,
    useSyncExternalStore: Ee,
    useId: Ee,
    useHostTransitionStatus: Ee,
    useFormState: Ee,
    useActionState: Ee,
    useOptimistic: Ee,
    useMemoCache: Ee,
    useCacheRefresh: Ee,
    useEffectEvent: Ee
  }, Lp = {
    readContext: Ge,
    use: Ys,
    useCallback: function(t, e) {
      return on().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: Ge,
    useEffect: xp,
    useImperativeHandle: function(t, e, a) {
      a = a != null ? a.concat([t]) : null, Vs(
        4194308,
        4,
        Sp.bind(null, e, t),
        a
      );
    },
    useLayoutEffect: function(t, e) {
      return Vs(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      Vs(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var a = on();
      e = e === void 0 ? null : e;
      var l = t();
      if (ll) {
        ia(!0);
        try {
          t();
        } finally {
          ia(!1);
        }
      }
      return a.memoizedState = [l, e], l;
    },
    useReducer: function(t, e, a) {
      var l = on();
      if (a !== void 0) {
        var s = a(e);
        if (ll) {
          ia(!0);
          try {
            a(e);
          } finally {
            ia(!1);
          }
        }
      } else s = e;
      return l.memoizedState = l.baseState = s, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: s
      }, l.queue = t, t = t.dispatch = yb.bind(
        null,
        Vt,
        t
      ), [l.memoizedState, t];
    },
    useRef: function(t) {
      var e = on();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = id(t);
      var e = t.queue, a = Op.bind(null, Vt, e);
      return e.dispatch = a, [t.memoizedState, a];
    },
    useDebugValue: od,
    useDeferredValue: function(t, e) {
      var a = on();
      return ud(a, t, e);
    },
    useTransition: function() {
      var t = id(!1);
      return t = Np.bind(
        null,
        Vt,
        t.queue,
        !0,
        !1
      ), on().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, a) {
      var l = Vt, s = on();
      if (It) {
        if (a === void 0)
          throw Error(o(407));
        a = a();
      } else {
        if (a = e(), fe === null)
          throw Error(o(349));
        (Ft & 127) !== 0 || ap(l, e, a);
      }
      s.memoizedState = a;
      var f = { value: a, getSnapshot: e };
      return s.queue = f, xp(lp.bind(null, l, f, t), [
        t
      ]), l.flags |= 2048, sr(
        9,
        { destroy: void 0 },
        ip.bind(
          null,
          l,
          f,
          a,
          e
        ),
        null
      ), a;
    },
    useId: function() {
      var t = on(), e = fe.identifierPrefix;
      if (It) {
        var a = oa, l = ra;
        a = (l & ~(1 << 32 - ln(l) - 1)).toString(32) + a, e = "_" + e + "R_" + a, a = Us++, 0 < a && (e += "H" + a.toString(32)), e += "_";
      } else
        a = cb++, e = "_" + e + "r_" + a.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: cd,
    useFormState: mp,
    useActionState: mp,
    useOptimistic: function(t) {
      var e = on();
      e.memoizedState = e.baseState = t;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = a, e = fd.bind(
        null,
        Vt,
        !0,
        a
      ), a.dispatch = e, [t, e];
    },
    useMemoCache: ed,
    useCacheRefresh: function() {
      return on().memoizedState = pb.bind(
        null,
        Vt
      );
    },
    useEffectEvent: function(t) {
      var e = on(), a = { impl: t };
      return e.memoizedState = a, function() {
        if ((ie & 2) !== 0)
          throw Error(o(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, Up = {
    readContext: Ge,
    use: Ys,
    useCallback: Mp,
    useContext: Ge,
    useEffect: rd,
    useImperativeHandle: Ep,
    useInsertionEffect: bp,
    useLayoutEffect: wp,
    useMemo: Tp,
    useReducer: Xs,
    useRef: vp,
    useState: function() {
      return Xs(Ua);
    },
    useDebugValue: od,
    useDeferredValue: function(t, e) {
      var a = Ne();
      return Ap(
        a,
        se.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Xs(Ua)[0], e = Ne().memoizedState;
      return [
        typeof t == "boolean" ? t : Xo(t),
        e
      ];
    },
    useSyncExternalStore: np,
    useId: zp,
    useHostTransitionStatus: cd,
    useFormState: gp,
    useActionState: gp,
    useOptimistic: function(t, e) {
      var a = Ne();
      return up(a, se, t, e);
    },
    useMemoCache: ed,
    useCacheRefresh: Dp,
    useEffectEvent: _p
  }, vb = {
    readContext: Ge,
    use: Ys,
    useCallback: Mp,
    useContext: Ge,
    useEffect: rd,
    useImperativeHandle: Ep,
    useInsertionEffect: bp,
    useLayoutEffect: wp,
    useMemo: Tp,
    useReducer: ad,
    useRef: vp,
    useState: function() {
      return ad(Ua);
    },
    useDebugValue: od,
    useDeferredValue: function(t, e) {
      var a = Ne();
      return se === null ? ud(a, t, e) : Ap(
        a,
        se.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = ad(Ua)[0], e = Ne().memoizedState;
      return [
        typeof t == "boolean" ? t : Xo(t),
        e
      ];
    },
    useSyncExternalStore: np,
    useId: zp,
    useHostTransitionStatus: cd,
    useFormState: yp,
    useActionState: yp,
    useOptimistic: function(t, e) {
      var a = Ne();
      return se !== null ? up(a, se, t, e) : (a.baseState = t, [t, a.queue.dispatch]);
    },
    useMemoCache: ed,
    useCacheRefresh: Dp,
    useEffectEvent: _p
  };
  function dd(t, e, a, l) {
    e = t.memoizedState, a = a(l, e), a = a == null ? e : C({}, e, a), t.memoizedState = a, t.lanes === 0 && (t.updateQueue.baseState = a);
  }
  var hd = {
    enqueueSetState: function(t, e, a) {
      t = t._reactInternals;
      var l = En(), s = si(l);
      s.payload = e, a != null && (s.callback = a), e = ci(t, s, l), e !== null && (gn(e, t, l), Ho(e, t, l));
    },
    enqueueReplaceState: function(t, e, a) {
      t = t._reactInternals;
      var l = En(), s = si(l);
      s.tag = 1, s.payload = e, a != null && (s.callback = a), e = ci(t, s, l), e !== null && (gn(e, t, l), Ho(e, t, l));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var a = En(), l = si(a);
      l.tag = 2, e != null && (l.callback = e), e = ci(t, l, a), e !== null && (gn(e, t, a), Ho(e, t, a));
    }
  };
  function jp(t, e, a, l, s, f, x) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(l, f, x) : e.prototype && e.prototype.isPureReactComponent ? !Ao(a, l) || !Ao(s, f) : !0;
  }
  function Yp(t, e, a, l) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(a, l), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(a, l), e.state !== t && hd.enqueueReplaceState(e, e.state, null);
  }
  function rl(t, e) {
    var a = e;
    if ("ref" in e) {
      a = {};
      for (var l in e)
        l !== "ref" && (a[l] = e[l]);
    }
    if (t = t.defaultProps) {
      a === e && (a = C({}, a));
      for (var s in t)
        a[s] === void 0 && (a[s] = t[s]);
    }
    return a;
  }
  function Xp(t) {
    vs(t);
  }
  function Vp(t) {
    console.error(t);
  }
  function qp(t) {
    vs(t);
  }
  function Gs(t, e) {
    try {
      var a = t.onUncaughtError;
      a(e.value, { componentStack: e.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function kp(t, e, a) {
    try {
      var l = t.onCaughtError;
      l(a.value, {
        componentStack: a.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (s) {
      setTimeout(function() {
        throw s;
      });
    }
  }
  function md(t, e, a) {
    return a = si(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      Gs(t, e);
    }, a;
  }
  function Ip(t) {
    return t = si(t), t.tag = 3, t;
  }
  function Gp(t, e, a, l) {
    var s = a.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var f = l.value;
      t.payload = function() {
        return s(f);
      }, t.callback = function() {
        kp(e, a, l);
      };
    }
    var x = a.stateNode;
    x !== null && typeof x.componentDidCatch == "function" && (t.callback = function() {
      kp(e, a, l), typeof s != "function" && (vi === null ? vi = /* @__PURE__ */ new Set([this]) : vi.add(this));
      var A = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: A !== null ? A : ""
      });
    });
  }
  function xb(t, e, a, l, s) {
    if (a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (e = a.alternate, e !== null && Ji(
        e,
        a,
        s,
        !0
      ), a = Ze.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
          case 19:
            return tn === null ? dc() : a.alternate === null && Me === 0 && (Me = 3), a.flags &= -257, a.flags |= 65536, a.lanes = s, l === zs ? a.flags |= 16384 : (e = a.updateQueue, e === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : e.add(l), Jd(t, l, s)), !1;
          case 22:
            return a.flags |= 65536, l === zs ? a.flags |= 16384 : (e = a.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, a.updateQueue = e) : (a = e.retryQueue, a === null ? e.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), Jd(t, l, s)), !1;
        }
        throw Error(o(435, a.tag));
      }
      return Jd(t, l, s), dc(), !1;
    }
    if (It)
      return e = Ze.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = s, l !== B0 && (t = Error(o(422), { cause: l }), Ro(Dn(t, a)))) : (l !== B0 && (e = Error(o(423), {
        cause: l
      }), Ro(
        Dn(e, a)
      )), t = t.current.alternate, t.flags |= 65536, s &= -s, t.lanes |= s, l = Dn(l, a), s = md(
        t.stateNode,
        l,
        s
      ), I0(t, s), Me !== 4 && (Me = 2)), !1;
    var f = Error(o(520), { cause: l });
    if (f = Dn(f, a), $o === null ? $o = [f] : $o.push(f), Me !== 4 && (Me = 2), e === null) return !0;
    l = Dn(l, a), a = e;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, t = s & -s, a.lanes |= t, t = md(a.stateNode, l, t), I0(a, t), !1;
        case 1:
          if (e = a.type, f = a.stateNode, (a.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || f !== null && typeof f.componentDidCatch == "function" && (vi === null || !vi.has(f))))
            return a.flags |= 65536, s &= -s, a.lanes |= s, s = Ip(s), Gp(
              s,
              t,
              a,
              l
            ), I0(a, s), !1;
          break;
        case 22:
          if (a.memoizedState !== null)
            return a.flags |= 65536, !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var gd = Error(o(461)), Oe = !1;
  function Ue(t, e, a, l) {
    e.child = t === null ? $g(e, null, a, l) : il(
      e,
      t.child,
      a,
      l
    );
  }
  function Zp(t, e, a, l, s) {
    a = a.render;
    var f = e.ref;
    if ("ref" in l) {
      var x = {};
      for (var A in l)
        A !== "ref" && (x[A] = l[A]);
    } else x = l;
    return Wi(e), l = P0(
      t,
      e,
      a,
      x,
      f,
      s
    ), A = J0(), t !== null && !Oe ? (W0(t, e, s), ja(t, e, s)) : (It && A && Es(e), e.flags |= 1, Ue(t, e, l, s), e.child);
  }
  function Fp(t, e, a, l, s) {
    if (t === null) {
      var f = a.type;
      return typeof f == "function" && !R0(f) && f.defaultProps === void 0 && a.compare === null ? (e.tag = 15, e.type = f, Qp(
        t,
        e,
        f,
        l,
        s
      )) : (t = ws(
        a.type,
        null,
        l,
        e,
        e.mode,
        s
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (f = t.child, !Sd(t, s)) {
      var x = f.memoizedProps;
      if (a = a.compare, a = a !== null ? a : Ao, a(x, l) && t.ref === e.ref)
        return ja(t, e, s);
    }
    return e.flags |= 1, t = Da(f, l), t.ref = e.ref, t.return = e, e.child = t;
  }
  function Qp(t, e, a, l, s) {
    if (t !== null) {
      var f = t.memoizedProps;
      if (Ao(f, l) && t.ref === e.ref)
        if (Oe = !1, e.pendingProps = l = f, Sd(t, s))
          (t.flags & 131072) !== 0 && (Oe = !0);
        else
          return e.lanes = t.lanes, ja(t, e, s);
    }
    return pd(
      t,
      e,
      a,
      l,
      s
    );
  }
  function $p(t, e, a, l) {
    var s = l.children, f = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (f = f !== null ? f.baseLanes | a : a, t !== null) {
          for (l = e.child = t.child, s = 0; l !== null; )
            s = s | l.lanes | l.childLanes, l = l.sibling;
          l = s & ~f;
        } else l = 0, e.child = null;
        return Kp(
          t,
          e,
          f,
          a,
          l
        );
      }
      if ((a & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Cs(
          e,
          f !== null ? f.cachePool : null
        ), f !== null ? Jg(e, f) : Z0(), Wg(e);
      else
        return l = e.lanes = 536870912, Kp(
          t,
          e,
          f !== null ? f.baseLanes | a : a,
          a,
          l
        );
    } else
      f !== null ? (Cs(e, f.cachePool), Jg(e, f), hi(), e.memoizedState = null) : (t !== null && Cs(e, null), Z0(), hi());
    return Ue(t, e, s, a), e.child;
  }
  function qo(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Kp(t, e, a, l, s) {
    var f = X0();
    return f = f === null ? null : { parent: ze._currentValue, pool: f }, e.memoizedState = {
      baseLanes: a,
      cachePool: f
    }, t !== null && Cs(e, null), Z0(), Wg(e), t !== null && Ji(t, e, l, !0), e.childLanes = s, null;
  }
  function Zs(t, e) {
    return e = Fs(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Pp(t, e, a) {
    return il(e, t.child, null, a), t = Zs(e, e.pendingProps), t.flags |= 2, _n(e), e.memoizedState = null, t;
  }
  function _b(t, e, a) {
    var l = e.pendingProps, s = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (It) {
        if (l.mode === "hidden")
          return t = Zs(e, l), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, qo(null, t);
        if (Q0(e), (t = he) ? (t = S2(
          t,
          Hn
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: ai !== null ? { id: ra, overflow: oa } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Bg(t), a.return = e, e.child = a, Xe = e, he = null)) : t = null, t === null) throw li(e);
        return e.lanes = 536870912, null;
      }
      return Zs(e, l);
    }
    var f = t.memoizedState;
    if (f !== null) {
      var x = f.dehydrated;
      if (Q0(e), s)
        if (e.flags & 256)
          e.flags &= -257, e = Pp(
            t,
            e,
            a
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(o(558));
      else if (Oe || Ji(t, e, a, !1), s = (a & t.childLanes) !== 0, Oe || s) {
        if (fi.current === null) {
          if (l = fe, l !== null && (x = es(l, a), x !== 0 && x !== f.retryLane))
            throw f.retryLane = x, Qi(t, x), gn(l, t, x), gd;
          dc();
        }
        e = Pp(
          t,
          e,
          a
        );
      } else
        t = f.treeContext, he = Un(x.nextSibling), Xe = e, It = !0, ii = null, Hn = !1, t !== null && Ug(e, t), e = Zs(e, l), e.flags |= 134221824;
      return e;
    }
    return t = Da(t.child, {
      mode: l.mode,
      children: l.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function cr(t, e) {
    var a = e.ref;
    if (a === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(o(284));
      (t === null || t.ref !== a) && (e.flags |= 4194816);
    }
  }
  function pd(t, e, a, l, s) {
    return Wi(e), a = P0(
      t,
      e,
      a,
      l,
      void 0,
      s
    ), l = J0(), t !== null && !Oe ? (W0(t, e, s), ja(t, e, s)) : (It && l && Es(e), e.flags |= 1, Ue(t, e, a, s), e.child);
  }
  function Jp(t, e, a, l, s, f) {
    return Wi(e), e.updateQueue = null, a = ep(
      e,
      l,
      a,
      s
    ), tp(t), l = J0(), t !== null && !Oe ? (W0(t, e, f), ja(t, e, f)) : (It && l && Es(e), e.flags |= 1, Ue(t, e, a, f), e.child);
  }
  function Wp(t, e, a, l, s) {
    if (Wi(e), e.stateNode === null) {
      var f = tr, x = a.contextType;
      typeof x == "object" && x !== null && (f = Ge(x)), f = new a(l, f), e.memoizedState = f.state !== null && f.state !== void 0 ? f.state : null, f.updater = hd, e.stateNode = f, f._reactInternals = e, f = e.stateNode, f.props = l, f.state = e.memoizedState, f.refs = {}, q0(e), x = a.contextType, f.context = typeof x == "object" && x !== null ? Ge(x) : tr, f.state = e.memoizedState, x = a.getDerivedStateFromProps, typeof x == "function" && (dd(
        e,
        a,
        x,
        l
      ), f.state = e.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof f.getSnapshotBeforeUpdate == "function" || typeof f.UNSAFE_componentWillMount != "function" && typeof f.componentWillMount != "function" || (x = f.state, typeof f.componentWillMount == "function" && f.componentWillMount(), typeof f.UNSAFE_componentWillMount == "function" && f.UNSAFE_componentWillMount(), x !== f.state && hd.enqueueReplaceState(f, f.state, null), Uo(e, l, f, s), Lo(), f.state = e.memoizedState), typeof f.componentDidMount == "function" && (e.flags |= 4194308), l = !0;
    } else if (t === null) {
      f = e.stateNode;
      var A = e.memoizedProps, Y = rl(a, A);
      f.props = Y;
      var $ = f.context, lt = a.contextType;
      x = tr, typeof lt == "object" && lt !== null && (x = Ge(lt));
      var ft = a.getDerivedStateFromProps;
      lt = typeof ft == "function" || typeof f.getSnapshotBeforeUpdate == "function", A = e.pendingProps !== A, lt || typeof f.UNSAFE_componentWillReceiveProps != "function" && typeof f.componentWillReceiveProps != "function" || (A || $ !== x) && Yp(
        e,
        f,
        l,
        x
      ), ui = !1;
      var F = e.memoizedState;
      f.state = F, Uo(e, l, f, s), Lo(), $ = e.memoizedState, A || F !== $ || ui ? (typeof ft == "function" && (dd(
        e,
        a,
        ft,
        l
      ), $ = e.memoizedState), (Y = ui || jp(
        e,
        a,
        Y,
        l,
        F,
        $,
        x
      )) ? (lt || typeof f.UNSAFE_componentWillMount != "function" && typeof f.componentWillMount != "function" || (typeof f.componentWillMount == "function" && f.componentWillMount(), typeof f.UNSAFE_componentWillMount == "function" && f.UNSAFE_componentWillMount()), typeof f.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof f.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = l, e.memoizedState = $), f.props = l, f.state = $, f.context = x, l = Y) : (typeof f.componentDidMount == "function" && (e.flags |= 4194308), l = !1);
    } else {
      f = e.stateNode, k0(t, e), x = e.memoizedProps, lt = rl(a, x), f.props = lt, ft = e.pendingProps, F = f.context, $ = a.contextType, Y = tr, typeof $ == "object" && $ !== null && (Y = Ge($)), A = a.getDerivedStateFromProps, ($ = typeof A == "function" || typeof f.getSnapshotBeforeUpdate == "function") || typeof f.UNSAFE_componentWillReceiveProps != "function" && typeof f.componentWillReceiveProps != "function" || (x !== ft || F !== Y) && Yp(
        e,
        f,
        l,
        Y
      ), ui = !1, F = e.memoizedState, f.state = F, Uo(e, l, f, s), Lo();
      var et = e.memoizedState;
      x !== ft || F !== et || ui || t !== null && t.dependencies !== null && As(t.dependencies) ? (typeof A == "function" && (dd(
        e,
        a,
        A,
        l
      ), et = e.memoizedState), (lt = ui || jp(
        e,
        a,
        lt,
        l,
        F,
        et,
        Y
      ) || t !== null && t.dependencies !== null && As(t.dependencies)) ? ($ || typeof f.UNSAFE_componentWillUpdate != "function" && typeof f.componentWillUpdate != "function" || (typeof f.componentWillUpdate == "function" && f.componentWillUpdate(l, et, Y), typeof f.UNSAFE_componentWillUpdate == "function" && f.UNSAFE_componentWillUpdate(
        l,
        et,
        Y
      )), typeof f.componentDidUpdate == "function" && (e.flags |= 4), typeof f.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof f.componentDidUpdate != "function" || x === t.memoizedProps && F === t.memoizedState || (e.flags |= 4), typeof f.getSnapshotBeforeUpdate != "function" || x === t.memoizedProps && F === t.memoizedState || (e.flags |= 1024), e.memoizedProps = l, e.memoizedState = et), f.props = l, f.state = et, f.context = Y, l = lt) : (typeof f.componentDidUpdate != "function" || x === t.memoizedProps && F === t.memoizedState || (e.flags |= 4), typeof f.getSnapshotBeforeUpdate != "function" || x === t.memoizedProps && F === t.memoizedState || (e.flags |= 1024), l = !1);
    }
    return f = l, cr(t, e), l = (e.flags & 128) !== 0, f || l ? (f = e.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : f.render(), e.flags |= 1, t !== null && l ? (e.child = il(
      e,
      t.child,
      null,
      s
    ), e.child = il(
      e,
      null,
      a,
      s
    )) : Ue(t, e, a, s), e.memoizedState = f.state, t = e.child) : t = ja(
      t,
      e,
      s
    ), t;
  }
  function ty(t, e, a, l) {
    return Ki(), e.flags |= 256, Ue(t, e, a, l), e.child;
  }
  var yd = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function vd(t) {
    return { baseLanes: t, cachePool: kg() };
  }
  function xd(t, e, a) {
    return t = t !== null ? t.childLanes & ~a : 0, e && (t |= Sn), t;
  }
  function ey(t, e, a) {
    var l = e.pendingProps, s = !1, f = (e.flags & 128) !== 0, x;
    if ((x = f) || (x = t !== null && t.memoizedState === null ? !1 : (Fe.current & 2) !== 0), x && (s = !0, e.flags &= -129), x = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (It) {
        if (s ? di(e) : hi(), (t = he) ? (t = S2(
          t,
          Hn
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: ai !== null ? { id: ra, overflow: oa } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Bg(t), a.return = e, e.child = a, Xe = e, he = null)) : t = null, t === null) throw li(e);
        return vh(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return f = l.children, l = l.fallback, s ? (hi(), s = e.mode, f = Fs(
        { mode: "hidden", children: f },
        s
      ), l = $i(
        l,
        s,
        a,
        null
      ), f.return = e, l.return = e, f.sibling = l, e.child = f, l = e.child, l.memoizedState = vd(a), l.childLanes = xd(
        t,
        x,
        a
      ), e.memoizedState = yd, qo(null, l)) : (di(e), _d(e, f));
    }
    var A = t.memoizedState;
    if (A !== null) {
      var Y = A.dehydrated;
      if (Y !== null)
        return bb(
          t,
          e,
          f,
          x,
          l,
          Y,
          A,
          a
        );
    }
    return s ? (hi(), s = l.fallback, f = e.mode, A = t.child, Y = A.sibling, l = Da(A, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = A.subtreeFlags & 1206910976, Y !== null ? s = Da(Y, s) : (s = $i(
      s,
      f,
      a,
      null
    ), s.flags |= 2), s.return = e, l.return = e, l.sibling = s, e.child = l, qo(null, l), l = e.child, s = t.child.memoizedState, s === null ? s = vd(a) : (f = s.cachePool, f !== null ? (A = ze._currentValue, f = f.parent !== A ? { parent: A, pool: A } : f) : f = kg(), s = {
      baseLanes: s.baseLanes | a,
      cachePool: f
    }), l.memoizedState = s, l.childLanes = xd(
      t,
      x,
      a
    ), e.memoizedState = yd, qo(t.child, l)) : (di(e), a = t.child, t = a.sibling, a = Da(a, {
      mode: "visible",
      children: l.children
    }), a.return = e, a.sibling = null, t !== null && (x = e.deletions, x === null ? (e.deletions = [t], e.flags |= 16) : x.push(t)), e.child = a, e.memoizedState = null, a);
  }
  function _d(t, e) {
    return e = Fs(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function Fs(t, e) {
    return t = fn(22, t, null, e), t.lanes = 0, t;
  }
  function Qs(t, e, a) {
    return il(e, t.child, null, a), t = _d(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function bb(t, e, a, l, s, f, x, A) {
    if (a)
      return e.flags & 256 ? (di(e), e.flags &= -257, Qs(
        t,
        e,
        A
      )) : e.memoizedState !== null ? (hi(), e.child = t.child, e.flags |= 128, null) : (hi(), f = s.fallback, x = e.mode, s = Fs(
        { mode: "visible", children: s.children },
        x
      ), f = $i(
        f,
        x,
        A,
        null
      ), f.flags |= 2, s.return = e, f.return = e, s.sibling = f, e.child = s, il(e, t.child, null, A), s = e.child, s.memoizedState = vd(A), s.childLanes = xd(
        t,
        l,
        A
      ), e.memoizedState = yd, qo(null, s));
    if (di(e), vh(f)) {
      if (l = f.nextSibling && f.nextSibling.dataset, l) var Y = l.dgst;
      return l = Y, l !== "" && (s = Error(o(419)), s.stack = "", s.digest = l, Ro({ value: s, source: null, stack: null })), Qs(
        t,
        e,
        A
      );
    }
    if (Oe || Ji(t, e, A, !1), l = (A & t.childLanes) !== 0, Oe || l) {
      if (fi.current !== null)
        return Qs(
          t,
          e,
          A
        );
      if (l = fe, l !== null && (s = es(
        l,
        A
      ), s !== 0 && s !== x.retryLane))
        throw x.retryLane = s, Qi(t, s), gn(l, t, s), gd;
      return yh(f) || dc(), Qs(
        t,
        e,
        A
      );
    }
    return yh(f) ? (e.flags |= 192, e.child = t.child, null) : (t = x.treeContext, he = Un(f.nextSibling), Xe = e, It = !0, ii = null, Hn = !1, t !== null && Ug(e, t), e = _d(
      e,
      s.children
    ), e.flags |= 134221824, e);
  }
  function ny(t, e, a) {
    t.lanes |= e;
    var l = t.alternate;
    l !== null && (l.lanes |= e), Ts(t.return, e, a);
  }
  function ay(t) {
    for (var e = null; t !== null; ) {
      var a = t.alternate;
      a !== null && Hs(a) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function $s(t, e, a, l, s, f) {
    var x = t.memoizedState;
    x === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: a,
      tailMode: s,
      treeForkCount: f
    } : (x.isBackwards = e, x.rendering = null, x.renderingStartTime = 0, x.last = l, x.tail = a, x.tailMode = s, x.treeForkCount = f);
  }
  function bd(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var a = e.sibling;
      e.sibling = t.child, t.child = e, e = a;
    }
  }
  function wd(t, e, a) {
    var l = e.pendingProps, s = l.revealOrder, f = l.tail;
    l = l.children;
    var x = Fe.current;
    if (e.flags & 128)
      return jo(e, x), null;
    var A = (x & 2) !== 0;
    if (A ? (x = x & 1 | 2, e.flags |= 128) : x &= 1, jo(e, x), s === "backwards" && t !== null ? (bd(t), Ue(t, e, l, a), bd(t)) : Ue(t, e, l, a), l = It ? Co : 0, !A && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && ny(t, a, e);
        else if (t.tag === 19)
          ny(t, a, e);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (s) {
      case "backwards":
        a = ay(e.child), a === null ? (s = e.child, e.child = null) : (s = a.sibling, a.sibling = null, bd(e)), $s(
          e,
          !0,
          s,
          null,
          f,
          l
        );
        break;
      case "unstable_legacy-backwards":
        for (a = null, s = e.child, e.child = null; s !== null; ) {
          if (t = s.alternate, t !== null && Hs(t) === null) {
            e.child = s;
            break;
          }
          t = s.sibling, s.sibling = a, a = s, s = t;
        }
        $s(
          e,
          !0,
          a,
          null,
          f,
          l
        );
        break;
      case "together":
        $s(
          e,
          !1,
          null,
          null,
          void 0,
          l
        );
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        a = ay(e.child), a === null ? (s = e.child, e.child = null) : (s = a.sibling, a.sibling = null), $s(
          e,
          !1,
          s,
          a,
          f,
          l
        );
    }
    return e.child;
  }
  function iy(t, e, a) {
    var l = e.pendingProps;
    return ri(e, e.type, l.value), Ue(t, e, l.children, a), e.child;
  }
  function ja(t, e, a) {
    if (t !== null && (e.dependencies = t.dependencies), yi |= e.lanes, (a & e.childLanes) === 0)
      if (t !== null) {
        if (Ji(
          t,
          e,
          a,
          !1
        ), (a & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(o(153));
    if (e.child !== null) {
      for (t = e.child, a = Da(t, t.pendingProps), e.child = a, a.return = e; t.sibling !== null; )
        t = t.sibling, a = a.sibling = Da(t, t.pendingProps), a.return = e;
      a.sibling = null;
    }
    return e.child;
  }
  function Sd(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && As(t)));
  }
  function wb(t, e, a) {
    switch (e.tag) {
      case 3:
        Ie(e, e.stateNode.containerInfo), ri(e, ze, t.memoizedState.cache), Ki();
        break;
      case 27:
      case 5:
        Te(e);
        break;
      case 4:
        Ie(e, e.stateNode.containerInfo);
        break;
      case 10:
        ri(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, Q0(e), null;
        break;
      case 13:
        var l = e.memoizedState;
        if (l !== null) {
          if (l.dehydrated !== null)
            return di(e), e.flags |= 128, null;
          l = Ji(
            t,
            e,
            a,
            !1
          );
          var s = e.child.childLanes;
          return l || (a & s) !== 0 ? ey(t, e, a) : (di(e), t = ja(
            t,
            e,
            a
          ), t !== null ? t.sibling : null);
        }
        di(e);
        break;
      case 19:
        if (e.flags & 128)
          return wd(
            t,
            e,
            a
          );
        if (s = (t.flags & 128) !== 0, l = (a & e.childLanes) !== 0, l || (Ji(
          t,
          e,
          a,
          !1
        ), l = (a & e.childLanes) !== 0), s) {
          if (l)
            return wd(
              t,
              e,
              a
            );
          e.flags |= 128;
        }
        if (s = e.memoizedState, s !== null && (s.rendering = null, s.tail = null, s.lastEffect = null), jo(e, Fe.current), l) break;
        return null;
      case 22:
        return e.lanes = 0, $p(
          t,
          e,
          a,
          e.pendingProps
        );
      case 24:
        ri(e, ze, t.memoizedState.cache);
    }
    return ja(t, e, a);
  }
  function ly(t, e, a) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Oe = !0;
      else {
        if (!Sd(t, a) && (e.flags & 128) === 0)
          return Oe = !1, wb(
            t,
            e,
            a
          );
        Oe = (t.flags & 131072) !== 0;
      }
    else
      Oe = !1, It && (e.flags & 1048576) !== 0 && Lg(e, Co, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var l = e.pendingProps;
          if (t = nl(e.elementType), e.type = t, typeof t == "function")
            R0(t) ? (l = rl(t, l), e.tag = 1, e = Wp(
              null,
              e,
              t,
              l,
              a
            )) : (e.tag = 0, e = pd(
              null,
              e,
              t,
              l,
              a
            ));
          else {
            if (t != null) {
              var s = t.$$typeof;
              if (s === L) {
                e.tag = 11, e = Zp(
                  null,
                  e,
                  t,
                  l,
                  a
                );
                break t;
              } else if (s === Z) {
                e.tag = 14, e = Fp(
                  null,
                  e,
                  t,
                  l,
                  a
                );
                break t;
              } else if (s === q) {
                e.tag = 10, e.type = t, e = iy(
                  null,
                  e,
                  a
                );
                break t;
              }
            }
            throw e = gt(t) || t, Error(o(306, e, ""));
          }
        }
        return e;
      case 0:
        return pd(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 1:
        return l = e.type, s = rl(
          l,
          e.pendingProps
        ), Wp(
          t,
          e,
          l,
          s,
          a
        );
      case 3:
        t: {
          if (Ie(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(o(387));
          l = e.pendingProps;
          var f = e.memoizedState;
          s = f.element, k0(t, e), Uo(e, l, null, a);
          var x = e.memoizedState;
          if (l = x.cache, ri(e, ze, l), l !== f.cache && U0(
            e,
            [ze],
            a,
            !0
          ), Lo(), l = x.element, f.isDehydrated)
            if (f = {
              element: l,
              isDehydrated: !1,
              cache: x.cache
            }, e.updateQueue.baseState = f, e.memoizedState = f, e.flags & 256) {
              e = ty(
                t,
                e,
                l,
                a
              );
              break t;
            } else if (l !== s) {
              s = Dn(
                Error(o(424)),
                e
              ), Ro(s), e = ty(
                t,
                e,
                l,
                a
              );
              break t;
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, he = Un(t.firstChild), Xe = e, It = !0, ii = null, Hn = !0, a = $g(
                e,
                null,
                l,
                a
              ), e.child = a; a; )
                a.flags = a.flags & -3 | 134221824, a = a.sibling;
          else {
            if (Ki(), l === s) {
              e = ja(
                t,
                e,
                a
              );
              break t;
            }
            Ue(t, e, l, a);
          }
          e = e.child;
        }
        return e;
      case 26:
        return cr(t, e), t === null ? (a = R2(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = a : It || (e.stateNode = s2(
          e.type,
          e.pendingProps,
          ye.current,
          e
        )) : e.memoizedState = R2(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Te(e), t === null && It && (l = e.stateNode = T2(
          e.type,
          e.pendingProps,
          ye.current
        ), Xe = e, Hn = !0, s = he, bi(e.type) ? (xh = s, he = Un(l.firstChild)) : he = s), Ue(
          t,
          e,
          e.pendingProps.children,
          a
        ), cr(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && It && ((s = l = he) && (l = p6(
          l,
          e.type,
          e.pendingProps,
          Hn
        ), l !== null ? (e.stateNode = l, Xe = e, he = Un(l.firstChild), Hn = !1, s = !0) : s = !1), s || li(e)), Te(e), s = e.type, f = e.pendingProps, x = t !== null ? t.memoizedProps : null, l = f.children, ch(s, f) ? l = null : x !== null && ch(s, x) && (e.flags |= 32), e.memoizedState !== null && (s = P0(
          t,
          e,
          fb,
          null,
          null,
          a
        ), Nr._currentValue = s), cr(t, e), Ue(t, e, l, a), e.child;
      case 6:
        return t === null && It && ((t = a = he) && (a = y6(
          a,
          e.pendingProps,
          Hn
        ), a !== null ? (e.stateNode = a, Xe = e, he = null, t = !0) : t = !1), t || li(e)), null;
      case 13:
        return ey(t, e, a);
      case 4:
        return Ie(
          e,
          e.stateNode.containerInfo
        ), l = e.pendingProps, t === null ? e.child = il(
          e,
          null,
          l,
          a
        ) : Ue(t, e, l, a), e.child;
      case 11:
        return Zp(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 7:
        return l = e.pendingProps, cr(t, e), Ue(t, e, l, a), e.child;
      case 8:
        return Ue(
          t,
          e,
          e.pendingProps.children,
          a
        ), e.child;
      case 12:
        return Ue(
          t,
          e,
          e.pendingProps.children,
          a
        ), e.child;
      case 10:
        return iy(t, e, a);
      case 9:
        return s = e.type._context, l = e.pendingProps.children, Wi(e), s = Ge(s), l = l(s), e.flags |= 1, Ue(t, e, l, a), e.child;
      case 14:
        return Fp(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 15:
        return Qp(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 19:
        return wd(t, e, a);
      case 31:
        return _b(t, e, a);
      case 22:
        return $p(
          t,
          e,
          a,
          e.pendingProps
        );
      case 24:
        return Wi(e), l = Ge(ze), t === null ? (s = X0(), s === null && (s = fe, f = j0(), s.pooledCache = f, f.refCount++, f !== null && (s.pooledCacheLanes |= a), s = f), e.memoizedState = { parent: l, cache: s }, q0(e), ri(e, ze, s)) : ((t.lanes & a) !== 0 && (k0(t, e), Uo(e, null, null, a), Lo()), s = t.memoizedState, f = e.memoizedState, s.parent !== l ? (s = { parent: l, cache: l }, e.memoizedState = s, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = s), ri(e, ze, l)) : (l = f.cache, ri(e, ze, l), l !== s.cache && U0(
          e,
          [ze],
          a,
          !0
        ))), Ue(
          t,
          e,
          e.pendingProps.children,
          a
        ), e.child;
      case 30:
        return e.stateNode === null && (e.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), l = e.pendingProps, l.name != null && l.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : It && Es(e), t !== null && t.memoizedProps.name !== l.name ? e.flags |= 4194816 : cr(t, e), Ue(t, e, l.children, a), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(o(156, e.tag));
  }
  function Ya(t) {
    t.flags |= 4;
  }
  function Ed(t, e, a, l, s) {
    var f;
    if ((f = (t.mode & 32) !== 0) && (f = a === null ? B2(e, l) : B2(e, l) && (l.src !== a.src || l.srcSet !== a.srcSet)), f) {
      if (t.flags |= 16777216, (s & 335544128) === s)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Xy()) t.flags |= 8192;
        else
          throw al = zs, V0;
    } else t.flags &= -16777217;
  }
  function ry(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !H2(e))
      if (Xy()) t.flags |= 8192;
      else
        throw al = zs, V0;
  }
  function Ks(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? go() : 536870912, t.lanes |= e, gr |= e);
  }
  function ko(t, e) {
    if (!It)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var a = t.tail, l = null; a !== null; )
            a.alternate !== null && (l = a), a = a.sibling;
          l === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : l.sibling = null;
          break;
        default:
          for (e = t.tail, a = null; e !== null; )
            e.alternate !== null && (a = e), e = e.sibling;
          a === null ? t.tail = null : a.sibling = null;
      }
  }
  function me(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, a = 0, l = 0;
    if (e)
      for (var s = t.child; s !== null; )
        a |= s.lanes | s.childLanes, l |= s.subtreeFlags & 1206910976, l |= s.flags & 1206910976, s.return = t, s = s.sibling;
    else
      for (s = t.child; s !== null; )
        a |= s.lanes | s.childLanes, l |= s.subtreeFlags, l |= s.flags, s.return = t, s = s.sibling;
    return t.subtreeFlags |= l, t.childLanes = a, e;
  }
  function Sb(t, e, a) {
    var l = e.pendingProps;
    switch (O0(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return me(e), null;
      case 1:
        return me(e), null;
      case 3:
        return a = e.stateNode, l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), Ha(ze), Ce(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (t === null || t.child === null) && (ar(e) ? Ya(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, H0())), me(e), null;
      case 26:
        var s = e.type, f = e.memoizedState;
        return t === null ? (Ya(e), f !== null ? (me(e), ry(e, f)) : (me(e), Ed(
          e,
          s,
          null,
          l,
          a
        ))) : f ? f !== t.memoizedState ? (Ya(e), me(e), ry(e, f)) : (me(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== l && Ya(e), me(e), Ed(
          e,
          s,
          t,
          l,
          a
        )), null;
      case 27:
        if ($t(e), a = ye.current, s = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== l && Ya(e);
        else {
          if (!l) {
            if (e.stateNode === null)
              throw Error(o(166));
            return me(e), e.subtreeFlags &= -33554433, null;
          }
          t = ae.current, ar(e) ? jg(e) : (t = T2(s, l, a), e.stateNode = t, Ya(e));
        }
        return me(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if ($t(e), s = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== l && Ya(e);
        else {
          if (!l) {
            if (e.stateNode === null)
              throw Error(o(166));
            return me(e), e.subtreeFlags &= -33554433, null;
          }
          if (f = ae.current, ar(e))
            jg(e);
          else {
            var x = tu(
              ye.current
            );
            switch (f) {
              case 1:
                f = x.createElementNS(
                  "http://www.w3.org/2000/svg",
                  s
                );
                break;
              case 2:
                f = x.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  s
                );
                break;
              default:
                switch (s) {
                  case "svg":
                    f = x.createElementNS(
                      "http://www.w3.org/2000/svg",
                      s
                    );
                    break;
                  case "math":
                    f = x.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      s
                    );
                    break;
                  case "script":
                    f = x.createElement("div"), f.innerHTML = "<script><\/script>", f = f.removeChild(
                      f.firstChild
                    );
                    break;
                  case "select":
                    f = typeof l.is == "string" ? x.createElement("select", {
                      is: l.is
                    }) : x.createElement("select"), l.multiple ? f.multiple = !0 : l.size && (f.size = l.size);
                    break;
                  default:
                    f = typeof l.is == "string" ? x.createElement(s, { is: l.is }) : x.createElement(s);
                }
            }
            f[Le] = e, f[We] = l;
            t: for (x = e.child; x !== null; ) {
              if (x.tag === 5 || x.tag === 6)
                f.appendChild(x.stateNode);
              else if (x.tag !== 4 && x.tag !== 27 && x.child !== null) {
                x.child.return = x, x = x.child;
                continue;
              }
              if (x === e) break t;
              for (; x.sibling === null; ) {
                if (x.return === null || x.return === e)
                  break t;
                x = x.return;
              }
              x.sibling.return = x.return, x = x.sibling;
            }
            e.stateNode = f;
            t: switch ($e(f, s, l), s) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                l = !!l.autoFocus;
                break t;
              case "img":
                l = !0;
                break t;
              default:
                l = !1;
            }
            l && Ya(e);
          }
        }
        return me(e), e.subtreeFlags &= -33554433, Ed(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          a
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== l && Ya(e);
        else {
          if (typeof l != "string" && e.stateNode === null)
            throw Error(o(166));
          if (t = ye.current, ar(e)) {
            if (t = e.stateNode, a = e.memoizedProps, l = null, s = Xe, s !== null)
              switch (s.tag) {
                case 27:
                case 5:
                  l = s.memoizedProps;
              }
            t[Le] = e, t = !!(t.nodeValue === a || l !== null && l.suppressHydrationWarning === !0 || l2(t.nodeValue, a)), t || li(e, !0);
          } else
            t = tu(t).createTextNode(
              l
            ), t[Le] = e, e.stateNode = t;
        }
        return me(e), null;
      case 31:
        if (a = e.memoizedState, t === null || t.memoizedState !== null) {
          if (l = ar(e), a !== null) {
            if (t === null) {
              if (!l) throw Error(o(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(557));
              t[Le] = e;
            } else
              Ki(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            me(e), t = !1;
          } else
            a = H0(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a), t = !0;
          if (!t)
            return e.flags & 256 ? (_n(e), e) : (_n(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(o(558));
        }
        return me(e), null;
      case 13:
        if (l = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (s = ar(e), l !== null && l.dehydrated !== null) {
            if (t === null) {
              if (!s) throw Error(o(318));
              if (s = e.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(o(317));
              s[Le] = e;
            } else
              Ki(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            me(e), s = !1;
          } else
            s = H0(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = s), s = !0;
          if (!s)
            return e.flags & 256 ? (_n(e), e) : (_n(e), null);
        }
        return _n(e), (e.flags & 128) !== 0 ? (e.lanes = a, e) : (a = l !== null, t = t !== null && t.memoizedState !== null, a && (l = e.child, s = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (s = l.alternate.memoizedState.cachePool.pool), f = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (f = l.memoizedState.cachePool.pool), f !== s && (l.flags |= 2048)), a !== t && a && (e.child.flags |= 8192), Ks(e, e.updateQueue), me(e), null);
      case 4:
        return Ce(), t === null && lh(e.stateNode.containerInfo), e.flags |= 67108864, me(e), null;
      case 10:
        return Ha(e.type), me(e), null;
      case 19:
        if ($0(e), l = e.memoizedState, l === null) return me(e), null;
        if (s = (e.flags & 128) !== 0, f = l.rendering, f === null)
          if (s) ko(l, !1);
          else {
            if (Me !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (f = Hs(t), f !== null) {
                  for (e.flags |= 128, ko(l, !1), t = f.updateQueue, e.updateQueue = t, Ks(e, t), e.subtreeFlags = 0, t = a, a = e.child; a !== null; )
                    Og(a, t), a = a.sibling;
                  return jo(
                    e,
                    Fe.current & 1 | 2
                  ), It && Oa(e, l.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            l.tail !== null && Kt() > uc && (e.flags |= 128, s = !0, ko(l, !1), e.lanes = 4194304);
          }
        else {
          if (!s)
            if (t = Hs(f), t !== null) {
              if (e.flags |= 128, s = !0, t = t.updateQueue, e.updateQueue = t, Ks(e, t), ko(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !f.alternate && !It)
                return me(e), null;
            } else
              2 * Kt() - l.renderingStartTime > uc && a !== 536870912 && (e.flags |= 128, s = !0, ko(l, !1), e.lanes = 4194304);
          l.isBackwards ? (f.sibling = e.child, e.child = f) : (t = l.last, t !== null ? t.sibling = f : e.child = f, l.last = f);
        }
        if (l.tail !== null) {
          t = l.tail;
          t: {
            for (a = t; a !== null; ) {
              if (a.alternate !== null) {
                a = !1;
                break t;
              }
              a = a.sibling;
            }
            a = !0;
          }
          return l.rendering = t, l.tail = t.sibling, l.renderingStartTime = Kt(), t.sibling = null, f = Fe.current, f = s ? f & 1 | 2 : f & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !a || It ? jo(e, f) : (a = f, Lt(Ze, e), Lt(Fe, a), tn === null && (tn = e)), It && Oa(e, l.treeForkCount), t;
        }
        return me(e), null;
      case 22:
      case 23:
        return _n(e), F0(), l = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== l && (e.flags |= 8192) : l && (e.flags |= 8192), l ? (a & 536870912) !== 0 && (e.flags & 128) === 0 && (me(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : me(e), a = e.updateQueue, a !== null && Ks(e, a.retryQueue), a = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), l = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), l !== a && (e.flags |= 2048), t !== null && jt(el), null;
      case 24:
        return a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), Ha(ze), me(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, me(e), null;
    }
    throw Error(o(156, e.tag));
  }
  function Eb(t, e) {
    switch (O0(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return Ha(ze), Ce(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return $t(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (_n(e), e.alternate === null)
            throw Error(o(340));
          Ki();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (_n(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(o(340));
          Ki();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return $0(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Ce(), null;
      case 10:
        return Ha(e.type), null;
      case 22:
      case 23:
        return _n(e), F0(), t !== null && jt(el), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return Ha(ze), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function oy(t, e) {
    switch (O0(e), e.tag) {
      case 3:
        Ha(ze), Ce();
        break;
      case 26:
      case 27:
      case 5:
        $t(e);
        break;
      case 4:
        Ce();
        break;
      case 31:
        e.memoizedState !== null && _n(e);
        break;
      case 13:
        _n(e);
        break;
      case 19:
        $0(e);
        break;
      case 10:
        Ha(e.type);
        break;
      case 22:
      case 23:
        _n(e), F0(), t !== null && jt(el);
        break;
      case 24:
        Ha(ze);
    }
  }
  function Io(t, e) {
    try {
      var a = e.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var s = l.next;
        a = s;
        do {
          if ((a.tag & t) === t) {
            l = void 0;
            var f = a.create, x = a.inst;
            l = f(), x.destroy = l;
          }
          a = a.next;
        } while (a !== s);
      }
    } catch (A) {
      oe(e, e.return, A);
    }
  }
  function mi(t, e, a) {
    try {
      var l = e.updateQueue, s = l !== null ? l.lastEffect : null;
      if (s !== null) {
        var f = s.next;
        l = f;
        do {
          if ((l.tag & t) === t) {
            var x = l.inst, A = x.destroy;
            if (A !== void 0) {
              x.destroy = void 0, s = e;
              var Y = a, $ = A;
              try {
                $();
              } catch (lt) {
                oe(
                  s,
                  Y,
                  lt
                );
              }
            }
          }
          l = l.next;
        } while (l !== f);
      }
    } catch (lt) {
      oe(e, e.return, lt);
    }
  }
  function uy(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var a = t.stateNode;
      try {
        Pg(e, a);
      } catch (l) {
        oe(t, t.return, l);
      }
    }
  }
  function sy(t, e, a) {
    a.props = rl(
      t.type,
      t.memoizedProps
    ), a.state = t.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (l) {
      oe(t, e, l);
    }
  }
  function ua(t, e) {
    try {
      var a = t.ref;
      if (a !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var l = t.stateNode;
            break;
          case 30:
            var s = t.stateNode, f = Ra(t.memoizedProps, s);
            (s.ref === null || s.ref.name !== f) && (s.ref = p2(f)), l = s.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var x = new Mn(t);
              y(
                t.child,
                !1,
                m6,
                x,
                void 0,
                void 0
              ), t.stateNode = x;
            }
            l = t.stateNode;
            break;
          default:
            l = t.stateNode;
        }
        typeof a == "function" ? t.refCleanup = a(l) : a.current = l;
      }
    } catch (A) {
      oe(t, e, A);
    }
  }
  function Qe(t, e) {
    var a = t.ref, l = t.refCleanup;
    if (a !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (s) {
          oe(t, e, s);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (s) {
          oe(t, e, s);
        }
      else a.current = null;
  }
  function Ps(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var a = 0; a < e.length; a++)
        w2(
          t.stateNode,
          e[a]
        );
  }
  function cy(t) {
    for (var e = t.return; e !== null && (Td(e) && w2(t.stateNode, e.stateNode), !Md(e)); )
      e = e.return;
  }
  function Go(t) {
    for (var e = t.return; e !== null && (Td(e) && g6(t.stateNode, e.stateNode), !Md(e)); )
      e = e.return;
  }
  function Md(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Td(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Ad(t) {
    var e = t.type, a = t.memoizedProps, l = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && l.focus();
          break t;
        case "img":
          a.src ? l.src = a.src : a.srcSet && (l.srcset = a.srcSet);
      }
    } catch (s) {
      oe(t, t.return, s);
    }
  }
  function Nd(t, e, a) {
    try {
      var l = t.stateNode;
      Kb(l, t.type, a, e), l[We] = e;
    } catch (s) {
      oe(t, t.return, s);
    }
  }
  function fy(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && bi(t.type) || t.tag === 4;
  }
  function Cd(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || fy(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && bi(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Rd(t, e, a, l) {
    var s = t.tag;
    if (s === 5 || s === 6)
      s = t.stateNode, e ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(s, e) : (e = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, e.appendChild(s), a = a._reactRootContainer, a != null || e.onclick !== null || (e.onclick = la)), Ps(t, l), ee = !0;
    else if (s !== 4 && (s === 27 && (Ps(t, l), l = null, bi(t.type) && (a = t.stateNode, e = null)), t = t.child, t !== null))
      for (Rd(
        t,
        e,
        a,
        l
      ), t = t.sibling; t !== null; )
        Rd(
          t,
          e,
          a,
          l
        ), t = t.sibling;
  }
  function Js(t, e, a, l) {
    var s = t.tag;
    if (s === 5 || s === 6)
      s = t.stateNode, e ? a.insertBefore(s, e) : a.appendChild(s), Ps(t, l), ee = !0;
    else if (s !== 4 && (s === 27 && (Ps(t, l), l = null, bi(t.type) && (a = t.stateNode)), t = t.child, t !== null))
      for (Js(
        t,
        e,
        a,
        l
      ), t = t.sibling; t !== null; )
        Js(
          t,
          e,
          a,
          l
        ), t = t.sibling;
  }
  function dy(t) {
    var e = t.stateNode, a = t.memoizedProps;
    try {
      for (var l = t.type, s = e.attributes; s.length; )
        e.removeAttributeNode(s[0]);
      $e(e, l, a), e[Le] = t, e[We] = a;
    } catch (f) {
      oe(t, t.return, f);
    }
  }
  var Ws = !1, bn = null;
  function hy(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (Ws = !0);
  }
  var sa = null;
  function my() {
    var t = sa;
    return sa = null, t;
  }
  var dn = 0;
  function fr(t, e, a, l, s) {
    return dn = 0, gy(
      t.child,
      e,
      a,
      l,
      s
    );
  }
  function gy(t, e, a, l, s) {
    for (var f = !1; t !== null; ) {
      if (t.tag === 5) {
        var x = t.stateNode;
        if (l !== null) {
          var A = hh(x);
          l.push(A), A.view && (f = !0);
        } else
          f || hh(x).view && (f = !0);
        Ws = !0, m2(
          x,
          dn === 0 ? e : e + "_" + dn,
          a
        ), dn++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && s || gy(
        t.child,
        e,
        a,
        l,
        s
      ) && (f = !0));
      t = t.sibling;
    }
    return f;
  }
  function ca(t, e) {
    for (; t !== null; )
      t.tag === 5 ? g2(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || ca(
        t.child,
        e
      )), t = t.sibling;
  }
  function tc(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (tc(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(o(544));
          var a = e.name;
          e = za(e.default, e.share), e !== "none" && (fr(
            t,
            a,
            e,
            null,
            !1
          ) || ca(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function zd(t, e) {
    if (t.tag === 30) {
      var a = t.stateNode, l = t.memoizedProps, s = Ra(l, a), f = za(
        l.default,
        a.paired ? l.share : l.enter
      );
      f !== "none" ? fr(t, s, f, null, !1) ? (tc(t), a.paired || e || xr(t, l.onEnter)) : ca(t.child, !1) : tc(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        zd(t, e), t = t.sibling;
    else tc(t);
  }
  function Dd(t) {
    if (bn !== null && bn.size !== 0) {
      var e = bn;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var a = t.memoizedProps, l = a.name;
              if (l != null && l !== "auto") {
                var s = e.get(l);
                if (s !== void 0) {
                  var f = za(
                    a.default,
                    a.share
                  );
                  if (f !== "none" && (fr(
                    t,
                    l,
                    f,
                    null,
                    !1
                  ) ? (f = t.stateNode, s.paired = f, f.paired = s, xr(t, a.onShare)) : ca(t.child, !1)), e.delete(l), e.size === 0) break;
                }
              }
            }
            Dd(t);
          }
          t = t.sibling;
        }
    }
  }
  function Od(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, a = Ra(e, t.stateNode), l = bn !== null ? bn.get(a) : void 0, s = za(
        e.default,
        l !== void 0 ? e.share : e.exit
      );
      s !== "none" && (fr(t, a, s, null, !1) ? l !== void 0 ? (s = t.stateNode, l.paired = s, s.paired = l, bn.delete(a), xr(t, e.onShare)) : xr(t, e.onExit) : ca(t.child, !1)), bn !== null && Dd(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Od(t), t = t.sibling;
    else
      bn !== null && Dd(t);
  }
  function py(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, a = Ra(e, t.stateNode);
        e = za(e.default, e.update), t.flags &= -5, e !== "none" && fr(
          t,
          a,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && py(t);
      t = t.sibling;
    }
  }
  function Bd(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, ca(t.child, !1));
          }
          Bd(t);
        }
        t = t.sibling;
      }
  }
  function ec(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, ca(t.child, !1), Bd(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        ec(t), t = t.sibling;
    else Bd(t);
  }
  function yy(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? ca(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && yy(t), t = t.sibling;
  }
  function Hd(t, e, a, l, s, f, x) {
    for (var A = !1; e !== null; ) {
      if (e.tag === 5) {
        var Y = e.stateNode;
        if (f !== null && dn < f.length) {
          var $ = f[dn], lt = hh(Y);
          ($.view || lt.view) && (A = !0);
          var ft;
          if (ft = (t.flags & 4) === 0)
            if (lt.clip) ft = !0;
            else {
              ft = $.rect;
              var F = lt.rect;
              ft = ft.y !== F.y || ft.x !== F.x || ft.height !== F.height || ft.width !== F.width;
            }
          ft && (t.flags |= 4), lt.abs ? lt = !$.abs : ($ = $.rect, lt = lt.rect, lt = $.height !== lt.height || $.width !== lt.width), lt && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && m2(
          Y,
          dn === 0 ? a : a + "_" + dn,
          s
        ), A && (t.flags & 4) !== 0 || (sa === null && (sa = []), sa.push(
          Y,
          dn === 0 ? l : l + "_" + dn,
          e.memoizedProps
        )), dn++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && x ? t.flags |= e.flags & 32 : Hd(
        t,
        e.child,
        a,
        l,
        s,
        f,
        x
      ) && (A = !0));
      e = e.sibling;
    }
    return A;
  }
  function vy(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var a = t.memoizedProps, l = t.stateNode, s = Ra(a, l), f = za(a.default, a.update), x;
        x = t.memoizedState, t.memoizedState = null, l = t;
        var A = t.child;
        dn = 0, s = Hd(
          l,
          A,
          s,
          s,
          f,
          x,
          !1
        ), (t.flags & 4) !== 0 && s && xr(t, a.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && vy(t);
      t = t.sibling;
    }
  }
  var Ve = !1, le = !1, fa = !1, Ld = !1, xy = typeof WeakSet == "function" ? WeakSet : Set, qe = null, da = !1, Zo = !1, nc = !1, Ud = !1;
  function Mb(t, e, a) {
    if (t = t.containerInfo, uh = Cr, t = Sg(t), S0(t)) {
      if ("selectionStart" in t)
        var l = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          l = (l = t.ownerDocument) && l.defaultView || window;
          var s = l.getSelection && l.getSelection();
          if (s && s.rangeCount !== 0) {
            l = s.anchorNode;
            var f = s.anchorOffset, x = s.focusNode;
            s = s.focusOffset;
            try {
              l.nodeType, x.nodeType;
            } catch {
              l = null;
              break t;
            }
            var A = 0, Y = -1, $ = -1, lt = 0, ft = 0, F = t, et = null;
            e: for (; ; ) {
              for (var _t; F !== l || f !== 0 && F.nodeType !== 3 || (Y = A + f), F !== x || s !== 0 && F.nodeType !== 3 || ($ = A + s), F.nodeType === 3 && (A += F.nodeValue.length), (_t = F.firstChild) !== null; )
                et = F, F = _t;
              for (; ; ) {
                if (F === t) break e;
                if (et === l && ++lt === f && (Y = A), et === x && ++ft === s && ($ = A), (_t = F.nextSibling) !== null) break;
                F = et, et = F.parentNode;
              }
              F = _t;
            }
            l = Y === -1 || $ === -1 ? null : { start: Y, end: $ };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (sh = { focusedElem: t, selectionRange: l }, Cr = !1, a = (a & 335544064) === a, qe = e, e = a ? 9270 : 1024; qe !== null; ) {
      if (t = qe, a && (l = t.deletions, l !== null))
        for (f = 0; f < l.length; f++)
          a && Od(l[f]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        a && hy(t), ac(a);
      else {
        if (t.tag === 22) {
          if (l = t.alternate, t.memoizedState !== null) {
            l !== null && l.memoizedState === null && a && Od(l), ac(a);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            a && hy(t), ac(a);
            continue;
          }
        }
        l = t.child, (t.subtreeFlags & e) !== 0 && l !== null ? (l.return = t, qe = l) : (a && py(t), ac(a));
      }
    }
    bn = null;
  }
  function ac(t) {
    for (; qe !== null; ) {
      var e = qe, a = t, l = e.alternate, s = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((s & 1024) !== 0 && l !== null) {
            a = void 0, s = l.memoizedProps, l = l.memoizedState;
            var f = e.stateNode;
            try {
              var x = rl(
                e.type,
                s
              );
              a = f.getSnapshotBeforeUpdate(
                x,
                l
              ), f.__reactInternalSnapshotBeforeUpdate = a;
            } catch (A) {
              oe(e, e.return, A);
            }
          }
          break;
        case 3:
          if ((s & 1024) !== 0) {
            if (l = e.stateNode.containerInfo, a = l.nodeType, a === 9)
              ph(l);
            else if (a === 1)
              switch (l.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  ph(l);
                  break;
                default:
                  l.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          a && l !== null && (a = Ra(
            l.memoizedProps,
            l.stateNode
          ), s = e.memoizedProps, s = za(s.default, s.update), s !== "none" && fr(
            l,
            a,
            s,
            l.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((s & 1024) !== 0) throw Error(o(163));
      }
      if (l = e.sibling, l !== null) {
        l.return = e.return, qe = l;
        break;
      }
      qe = e.return;
    }
  }
  function _y(t, e, a) {
    var l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        ha(t, a), l & 4 && Io(5, a);
        break;
      case 1:
        if (ha(t, a), l & 4)
          if (t = a.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (x) {
              oe(a, a.return, x);
            }
          else {
            var s = rl(
              a.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                s,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (x) {
              oe(
                a,
                a.return,
                x
              );
            }
          }
        l & 64 && uy(a), l & 512 && ua(a, a.return);
        break;
      case 3:
        if (ha(t, a), l & 64 && (t = a.updateQueue, t !== null)) {
          if (e = null, a.child !== null)
            switch (a.child.tag) {
              case 27:
              case 5:
                e = a.child.stateNode;
                break;
              case 1:
                e = a.child.stateNode;
            }
          try {
            Pg(t, e);
          } catch (x) {
            oe(a, a.return, x);
          }
        }
        break;
      case 27:
        e === null && l & 4 && dy(a);
      case 26:
      case 5:
        ha(t, a), e === null && l & 4 && Ad(a), l & 512 && ua(a, a.return);
        break;
      case 12:
        ha(t, a);
        break;
      case 31:
        ha(t, a), l & 4 && Ey(t, a);
        break;
      case 13:
        ha(t, a), l & 4 && My(t, a), l & 64 && (t = a.memoizedState, t !== null && (t = t.dehydrated, t !== null && (a = Ub.bind(
          null,
          a
        ), v6(t, a))));
        break;
      case 22:
        if (l = a.memoizedState !== null || Ve, !l) {
          var f = e !== null && e.memoizedState !== null || le;
          e = Ve, s = le, Ve = l, (le = f) && !s ? (l = 2, (a.subtreeFlags & 8772) !== 0 && (l |= 1), Zn(
            t,
            a,
            l
          )) : ha(t, a), Ve = e, le = s;
        }
        break;
      case 30:
        ha(t, a), l & 512 && ua(a, a.return);
        break;
      case 7:
        l & 512 && ua(a, a.return);
      default:
        ha(t, a);
    }
  }
  function jd(t, e) {
    for (t = t.child; t !== null; )
      by(t, e), t = t.sibling;
  }
  function by(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var a = t.stateNode;
          if (e) {
            var l = a.style;
            typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none";
          } else {
            var s = t.stateNode, f = t.memoizedProps.style, x = f != null && f.hasOwnProperty("display") ? f.display : null;
            s.style.display = x == null || typeof x == "boolean" ? "" : ("" + x).trim();
          }
        } catch (Y) {
          oe(t, t.return, Y);
        }
        Yd(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, ee = !0;
        } catch (Y) {
          oe(t, t.return, Y);
        }
        break;
      case 18:
        try {
          var A = t.stateNode;
          e ? h2(A, !0) : h2(t.stateNode, !1);
        } catch (Y) {
          oe(t, t.return, Y);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && jd(t, e);
        break;
      default:
        jd(t, e);
    }
  }
  function Yd(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var a = t, l = e;
          switch (a.tag) {
            case 4:
              by(a, l);
              break t;
            case 22:
              a.memoizedState === null && Yd(a, l);
              break t;
            default:
              Yd(a, l);
          }
        }
        t = t.sibling;
      }
  }
  function wy(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, wy(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Gl(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var ve = null, hn = !1;
  function In(t, e, a) {
    for (a = a.child; a !== null; )
      Sy(t, e, a), a = a.sibling;
  }
  function Sy(t, e, a) {
    if (an && typeof an.onCommitFiberUnmount == "function")
      try {
        an.onCommitFiberUnmount(Vi, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        le || Qe(a, e), In(
          t,
          e,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && !le && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        le || Qe(a, e), Go(a);
        var l = ve, s = hn;
        bi(a.type) && (ve = a.stateNode, hn = !1), In(
          t,
          e,
          a
        ), A2(
          a.stateNode,
          a.type,
          a.memoizedProps
        ), ve = l, hn = s;
        break;
      case 5:
        le || Qe(a, e), Go(a);
      case 6:
        if (a.tag === 6 && Go(a), l = ve, s = hn, ve = null, In(
          t,
          e,
          a
        ), ve = l, hn = s, ve !== null)
          if (hn)
            try {
              (ve.nodeType === 9 ? ve.body : ve.nodeName === "HTML" ? ve.ownerDocument.body : ve).removeChild(a.stateNode), ee = !0;
            } catch (f) {
              oe(
                a,
                e,
                f
              );
            }
          else
            try {
              ve.removeChild(a.stateNode), ee = !0;
            } catch (f) {
              oe(
                a,
                e,
                f
              );
            }
        break;
      case 18:
        ve !== null && (hn ? (t = ve, d2(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          a.stateNode
        ), Rr(t)) : d2(ve, a.stateNode));
        break;
      case 4:
        l = ve, s = hn, ve = a.stateNode.containerInfo, hn = !0, In(
          t,
          e,
          a
        ), ve = l, hn = s;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        mi(2, a, e), le || mi(4, a, e), In(
          t,
          e,
          a
        );
        break;
      case 1:
        le || (Qe(a, e), l = a.stateNode, typeof l.componentWillUnmount == "function" && sy(
          a,
          e,
          l
        )), In(
          t,
          e,
          a
        );
        break;
      case 21:
        In(
          t,
          e,
          a
        );
        break;
      case 22:
        le = (l = le) || a.memoizedState !== null, In(
          t,
          e,
          a
        ), le = l;
        break;
      case 30:
        Qe(a, e), In(
          t,
          e,
          a
        );
        break;
      case 7:
        le || Qe(a, e), In(
          t,
          e,
          a
        );
        break;
      default:
        In(
          t,
          e,
          a
        );
    }
  }
  function Ey(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        Rr(t);
      } catch (a) {
        oe(e, e.return, a);
      }
    }
  }
  function My(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        Rr(t);
      } catch (a) {
        oe(e, e.return, a);
      }
  }
  function Tb(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new xy()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new xy()), e;
      default:
        throw Error(o(435, t.tag));
    }
  }
  function ic(t, e) {
    var a = Tb(t);
    e.forEach(function(l) {
      if (!a.has(l)) {
        a.add(l);
        var s = jb.bind(null, t, l);
        l.then(s, s);
      }
    });
  }
  function un(t, e, a) {
    var l = e.deletions;
    if (l !== null)
      for (var s = 0; s < l.length; s++) {
        var f = l[s], x = t, A = e, Y = A;
        t: for (; Y !== null; ) {
          switch (Y.tag) {
            case 27:
              if (bi(Y.type)) {
                ve = Y.stateNode, hn = !1;
                break t;
              }
              break;
            case 5:
              ve = Y.stateNode, hn = !1;
              break t;
            case 3:
            case 4:
              ve = Y.stateNode.containerInfo, hn = !0;
              break t;
          }
          Y = Y.return;
        }
        if (ve === null) throw Error(o(160));
        Sy(x, A, f), ve = null, hn = !1, x = f.alternate, x !== null && (x.return = null), f.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        Ty(e, t, a), e = e.sibling;
  }
  var Gn = null;
  function Ty(t, e, a) {
    var l = t.alternate, s = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (s & 4 && (l = t.updateQueue, l = l !== null ? l.events : null, l !== null))
          for (var f = 0; f < l.length; f++) {
            var x = l[f];
            x.ref.impl = x.nextImpl;
          }
        un(e, t, a), sn(t), s & 4 && (mi(3, t, t.return), Io(3, t), mi(5, t, t.return));
        break;
      case 1:
        un(e, t, a), sn(t), s & 512 && (le || l === null || Qe(l, l.return)), s & 64 && Ve && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (a = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = a === null ? e : a.concat(e))));
        break;
      case 26:
        if (f = Gn, un(e, t, a), sn(t), s & 512 && (le || l === null || Qe(l, l.return)), s & 4)
          if (s = l !== null ? l.memoizedState : null, a = t.memoizedState, l === null)
            if (a === null)
              if (t.stateNode === null)
                if (Ve)
                  t.stateNode = s2(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, a = t.memoizedProps, s = f.ownerDocument || f;
                    e: switch (e) {
                      case "title":
                        l = s.getElementsByTagName("title")[0], (!l || l[Ii] || l[Le] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = s.createElement(e), s.head.insertBefore(
                          l,
                          s.querySelector("head > title")
                        )), $e(l, e, a), l[Le] = t, Re(l), e = l;
                        break t;
                      case "link":
                        if (f = O2(
                          "link",
                          "href",
                          s
                        ).get(e + (a.href || ""))) {
                          for (x = 0; x < f.length; x++)
                            if (l = f[x], l.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && l.getAttribute("rel") === (a.rel == null ? null : a.rel) && l.getAttribute("title") === (a.title == null ? null : a.title) && l.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                              f.splice(x, 1);
                              break e;
                            }
                        }
                        l = s.createElement(e), $e(l, e, a), s.head.appendChild(l);
                        break;
                      case "meta":
                        if (f = O2(
                          "meta",
                          "content",
                          s
                        ).get(e + (a.content || ""))) {
                          for (x = 0; x < f.length; x++)
                            if (l = f[x], l.getAttribute("content") === (a.content == null ? null : "" + a.content) && l.getAttribute("name") === (a.name == null ? null : a.name) && l.getAttribute("property") === (a.property == null ? null : a.property) && l.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && l.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                              f.splice(x, 1);
                              break e;
                            }
                        }
                        l = s.createElement(e), $e(l, e, a), s.head.appendChild(l);
                        break;
                      default:
                        throw Error(o(468, e));
                    }
                    l[Le] = t, Re(l), e = l;
                  }
                  t.stateNode = e;
                }
              else
                Ve || Sh(f, t.type, t.stateNode);
            else
              t.stateNode = D2(
                f,
                a,
                t.memoizedProps
              );
          else
            s !== a ? (s === null ? (e = l.stateNode, e === null || le || e.parentNode.removeChild(e)) : s.count--, a === null ? Ve || Sh(f, t.type, t.stateNode) : D2(f, a, t.memoizedProps)) : a === null && t.stateNode !== null && Nd(
              t,
              t.memoizedProps,
              l.memoizedProps
            );
        break;
      case 27:
        un(e, t, a), sn(t), s & 512 && (le || l === null || Qe(l, l.return)), l !== null && s & 4 && Nd(
          t,
          t.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (f = fa, fa = !1, un(e, t, a), fa = f, sn(t), s & 512 && (le || l === null || Qe(l, l.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Fl(e, ""), ee = !0;
          } catch (lt) {
            oe(t, t.return, lt);
          }
        }
        s & 4 && t.stateNode != null && (e = t.memoizedProps, Nd(
          t,
          e,
          l !== null ? l.memoizedProps : e
        )), s & 1024 && (Ld = !0);
        break;
      case 6:
        if (un(e, t, a), sn(t), s & 4) {
          if (t.stateNode === null)
            throw Error(o(162));
          e = t.memoizedProps, a = t.stateNode;
          try {
            a.nodeValue = e, ee = !0;
          } catch (lt) {
            oe(t, t.return, lt);
          }
        }
        break;
      case 3:
        if (ee = !1, xc = null, f = Gn, Gn = eu(e.containerInfo), un(e, t, a), Gn = f, sn(t), s & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            Rr(e.containerInfo);
          } catch (lt) {
            oe(t, t.return, lt);
          }
        Ld && (Ld = !1, Ay(t)), ee = !1;
        break;
      case 4:
        s = fa, fa = Ve, l = F1(), f = Gn, Gn = eu(
          t.stateNode.containerInfo
        ), un(e, t, a), sn(t), Gn = f, ee && Zo && (nc = !0), ee = l, fa = s;
        break;
      case 12:
        un(e, t, a), sn(t);
        break;
      case 31:
        un(e, t, a), sn(t), s & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, ic(t, e)));
        break;
      case 13:
        un(e, t, a), sn(t), t.child.flags & 8192 && t.memoizedState !== null != (l !== null && l.memoizedState !== null) && (oc = Kt()), s & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, ic(t, e)));
        break;
      case 22:
        f = t.memoizedState !== null, x = l !== null && l.memoizedState !== null;
        var A = Ve, Y = le, $ = fa;
        Ve = A || f, fa = $ || f, le = Y || x, un(e, t, a), le = Y, fa = $, Ve = A, sn(t), s & 8192 && (e = t.stateNode, e._visibility = f ? e._visibility & -2 : e._visibility | 1, !f || l === null || x || Ve || le || (e = x || le, a = Ve, l = le, Ve = f || Ve, le = e, gi(t, 2), Ve = a, le = l), !f && fa || jd(t, f)), s & 4 && (e = t.updateQueue, e !== null && (a = e.retryQueue, a !== null && (e.retryQueue = null, ic(t, a))));
        break;
      case 19:
        un(e, t, a), sn(t), s & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, ic(t, e)));
        break;
      case 30:
        s & 512 && (le || l === null || Qe(l, l.return)), s = F1(), f = Zo, x = (a & 335544064) === a, A = t.memoizedProps, Zo = x && za(
          A.default,
          A.update
        ) !== "none", un(e, t, a), sn(t), x && l !== null && ee && (t.flags |= 4), Zo = f, ee = s;
        break;
      case 21:
        break;
      case 7:
        s & 512 && (le || l === null || Qe(l, l.return)), l && l.stateNode !== null && (l.stateNode._fragmentFiber = t);
      default:
        un(e, t, a), sn(t);
    }
  }
  function sn(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var a, l = t.return; l !== null; ) {
          if (fy(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        l = null;
        for (var s = t.return; s !== null; ) {
          if (Td(s)) {
            var f = s.stateNode;
            l === null ? l = [f] : l.push(f);
          }
          if (Md(s)) break;
          s = s.return;
        }
        var x = l;
        if (a == null) throw Error(o(160));
        switch (a.tag) {
          case 27:
            var A = a.stateNode, Y = Cd(t);
            Js(
              t,
              Y,
              A,
              x
            );
            break;
          case 5:
            var $ = a.stateNode;
            a.flags & 32 && (Fl($, ""), a.flags &= -33);
            var lt = Cd(t);
            Js(
              t,
              lt,
              $,
              x
            );
            break;
          case 3:
          case 4:
            var ft = a.stateNode.containerInfo, F = Cd(t);
            Rd(
              t,
              F,
              ft,
              x
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (et) {
        oe(t, t.return, et);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function Ay(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        Ay(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, Cr = !0, e.reset(), Cr = !1), t = t.sibling;
      }
  }
  function dr(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        Ny(e, t), e = e.sibling;
    else vy(e);
  }
  function Ny(t, e) {
    var a = t.alternate;
    if (a === null) zd(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Ud = da = !1, my(), dr(e, t), !da && !nc) {
            if (t = sa, t !== null)
              for (var l = 0; l < t.length; l += 3) {
                a = t[l];
                var s = t[l + 1];
                g2(a, t[l + 2]), a = a.ownerDocument.documentElement, a !== null && a.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + s + ")"
                  }
                );
              }
            t = e.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), t.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Ud = !0;
          }
          sa = null;
          break;
        case 5:
          dr(e, t);
          break;
        case 4:
          l = da, da = !1, dr(e, t), da && (nc = !0), da = l;
          break;
        case 22:
          t.memoizedState === null && (a.memoizedState !== null ? zd(t, !1) : dr(e, t));
          break;
        case 30:
          l = da, s = my(), da = !1, dr(e, t), da && (t.flags |= 4);
          var f = t.memoizedProps, x = t.stateNode;
          e = Ra(f, x), x = Ra(a.memoizedProps, x);
          var A = za(f.default, f.update);
          A === "none" ? e = !1 : (f = a.memoizedState, a.memoizedState = null, a = t.child, dn = 0, e = Hd(
            t,
            a,
            e,
            x,
            A,
            f,
            !0
          ), dn !== (f === null ? 0 : f.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (xr(
            t,
            t.memoizedProps.onUpdate
          ), sa = s) : s !== null && (s.push.apply(s, sa), sa = s), da = (t.flags & 32) !== 0 ? !0 : l;
          break;
        default:
          dr(e, t);
      }
  }
  function ha(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        _y(t, e.alternate, e), e = e.sibling;
  }
  function gi(t, e) {
    for (t = t.child; t !== null; ) {
      var a = t, l = e;
      switch (a.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          mi(4, a, a.return), gi(
            a,
            l
          );
          break;
        case 1:
          Qe(a, a.return);
          var s = a.stateNode;
          typeof s.componentWillUnmount == "function" && sy(
            a,
            a.return,
            s
          ), gi(
            a,
            l
          );
          break;
        case 27:
          (l & 2) !== 0 && A2(
            a.stateNode,
            a.type,
            a.memoizedProps
          );
        case 5:
          Qe(a, a.return), a.tag !== 5 && a.tag !== 27 || Go(a), gi(
            a,
            l
          );
          break;
        case 6:
          Go(a);
          break;
        case 26:
          Qe(a, a.return), s = a.stateNode, a.memoizedState !== null || s === null || le || s.parentNode.removeChild(s), gi(
            a,
            l
          );
          break;
        case 22:
          a.memoizedState === null && gi(
            a,
            l
          );
          break;
        case 30:
          Qe(a, a.return), gi(
            a,
            l
          );
          break;
        case 7:
          Qe(a, a.return);
        default:
          gi(
            a,
            l
          );
      }
      t = t.sibling;
    }
  }
  function Zn(t, e, a) {
    for (a = (e.subtreeFlags & 8772) !== 0 ? a : a & -2, e = e.child; e !== null; ) {
      var l = e.alternate, s = t, f = e, x = f.flags, A = (a & 1) !== 0;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          Zn(
            s,
            f,
            a
          ), Io(4, f);
          break;
        case 1:
          if (Zn(
            s,
            f,
            a
          ), l = f, s = l.stateNode, typeof s.componentDidMount == "function")
            try {
              s.componentDidMount();
            } catch (lt) {
              oe(l, l.return, lt);
            }
          if (l = f, s = l.updateQueue, s !== null) {
            var Y = l.stateNode;
            try {
              var $ = s.shared.hiddenCallbacks;
              if ($ !== null)
                for (s.shared.hiddenCallbacks = null, s = 0; s < $.length; s++)
                  Kg($[s], Y);
            } catch (lt) {
              oe(l, l.return, lt);
            }
          }
          A && x & 64 && uy(f), ua(f, f.return);
          break;
        case 27:
          (a & 2) !== 0 && dy(f);
        case 5:
          f.tag !== 5 && f.tag !== 27 || cy(f), Zn(
            s,
            f,
            a
          ), A && l === null && x & 4 && Ad(f), ua(f, f.return);
          break;
        case 6:
          cy(f);
          break;
        case 26:
          Y = f.stateNode, f.memoizedState !== null || Y === null || Ve || Sh(
            eu(Y.ownerDocument),
            f.type,
            Y
          ), Zn(
            s,
            f,
            a
          ), A && l === null && x & 4 && Ad(f), ua(f, f.return);
          break;
        case 12:
          Zn(
            s,
            f,
            a
          );
          break;
        case 31:
          Zn(
            s,
            f,
            a
          ), A && x & 4 && Ey(s, f);
          break;
        case 13:
          Zn(
            s,
            f,
            a
          ), A && x & 4 && My(s, f);
          break;
        case 22:
          f.memoizedState === null && Zn(
            s,
            f,
            a
          ), ua(f, f.return);
          break;
        case 30:
          Zn(
            s,
            f,
            a
          ), ua(f, f.return);
          break;
        case 7:
          ua(f, f.return);
        default:
          Zn(
            s,
            f,
            a
          );
      }
      e = e.sibling;
    }
  }
  function Xd(t, e) {
    var a = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== a && (t != null && t.refCount++, a != null && zo(a));
  }
  function Vd(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && zo(t));
  }
  function Ln(t, e, a, l) {
    var s = (a & 335544064) === a;
    if (e.subtreeFlags & (s ? 10262 : 10256))
      for (e = e.child; e !== null; )
        Cy(
          t,
          e,
          a,
          l
        ), e = e.sibling;
    else s && yy(e);
  }
  function Cy(t, e, a, l) {
    var s = (a & 335544064) === a;
    s && e.alternate === null && e.return !== null && e.return.alternate !== null && ec(e);
    var f = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ln(
          t,
          e,
          a,
          l
        ), f & 2048 && Io(9, e);
        break;
      case 1:
        Ln(
          t,
          e,
          a,
          l
        );
        break;
      case 3:
        Ln(
          t,
          e,
          a,
          l
        ), s && Ud && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), f & 2048 && (f = null, e.alternate !== null && (f = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== f && (e.refCount++, f != null && zo(f)));
        break;
      case 12:
        if (f & 2048) {
          Ln(
            t,
            e,
            a,
            l
          ), f = e.stateNode;
          try {
            var x = e.memoizedProps, A = x.id, Y = x.onPostCommit;
            typeof Y == "function" && Y(
              A,
              e.alternate === null ? "mount" : "update",
              f.passiveEffectDuration,
              -0
            );
          } catch ($) {
            oe(e, e.return, $);
          }
        } else
          Ln(
            t,
            e,
            a,
            l
          );
        break;
      case 31:
        Ln(
          t,
          e,
          a,
          l
        );
        break;
      case 13:
        Ln(
          t,
          e,
          a,
          l
        );
        break;
      case 23:
        break;
      case 22:
        x = e.stateNode, A = e.alternate, e.memoizedState !== null ? (s && A !== null && A.memoizedState === null && ec(A), x._visibility & 2 ? Ln(
          t,
          e,
          a,
          l
        ) : Fo(
          t,
          e
        )) : (s && A !== null && A.memoizedState !== null && ec(e), x._visibility & 2 ? Ln(
          t,
          e,
          a,
          l
        ) : (x._visibility |= 2, hr(
          t,
          e,
          a,
          l,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), f & 2048 && Xd(A, e);
        break;
      case 24:
        Ln(
          t,
          e,
          a,
          l
        ), f & 2048 && Vd(e.alternate, e);
        break;
      case 30:
        s && (f = e.alternate, f !== null && (ca(f.child, !0), ca(e.child, !0))), Ln(
          t,
          e,
          a,
          l
        );
        break;
      default:
        Ln(
          t,
          e,
          a,
          l
        );
    }
  }
  function hr(t, e, a, l, s) {
    for (s = s && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var f = t, x = e, A = a, Y = l, $ = x.flags;
      switch (x.tag) {
        case 0:
        case 11:
        case 15:
          hr(
            f,
            x,
            A,
            Y,
            s
          ), Io(8, x);
          break;
        case 23:
          break;
        case 22:
          var lt = x.stateNode;
          x.memoizedState !== null ? lt._visibility & 2 ? hr(
            f,
            x,
            A,
            Y,
            s
          ) : Fo(
            f,
            x
          ) : (lt._visibility |= 2, hr(
            f,
            x,
            A,
            Y,
            s
          )), s && $ & 2048 && Xd(
            x.alternate,
            x
          );
          break;
        case 24:
          hr(
            f,
            x,
            A,
            Y,
            s
          ), s && $ & 2048 && Vd(x.alternate, x);
          break;
        default:
          hr(
            f,
            x,
            A,
            Y,
            s
          );
      }
      e = e.sibling;
    }
  }
  function Fo(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var a = t, l = e, s = l.flags;
        switch (l.tag) {
          case 22:
            Fo(a, l), s & 2048 && Xd(
              l.alternate,
              l
            );
            break;
          case 24:
            Fo(a, l), s & 2048 && Vd(l.alternate, l);
            break;
          default:
            Fo(a, l);
        }
        e = e.sibling;
      }
  }
  var ol = 8192;
  function ul(t, e, a) {
    if (t.subtreeFlags & ol)
      for (t = t.child; t !== null; )
        Ry(
          t,
          e,
          a
        ), t = t.sibling;
  }
  function Ry(t, e, a) {
    switch (t.tag) {
      case 26:
        ul(
          t,
          e,
          a
        ), t.flags & ol && (t.memoizedState !== null ? D6(
          a,
          Gn,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && U2(a, t)));
        break;
      case 5:
        ul(
          t,
          e,
          a
        ), t.flags & ol && (t = t.stateNode, (e & 335544128) === e && U2(a, t));
        break;
      case 3:
      case 4:
        var l = Gn;
        Gn = eu(t.stateNode.containerInfo), ul(
          t,
          e,
          a
        ), Gn = l;
        break;
      case 22:
        t.memoizedState === null && (l = t.alternate, l !== null && l.memoizedState !== null ? (l = ol, ol = 16777216, ul(
          t,
          e,
          a
        ), ol = l) : ul(
          t,
          e,
          a
        ));
        break;
      case 30:
        if ((t.flags & ol) !== 0 && (l = t.memoizedProps.name, l != null && l !== "auto")) {
          var s = t.stateNode;
          s.paired = null, bn === null && (bn = /* @__PURE__ */ new Map()), bn.set(l, s);
        }
        ul(
          t,
          e,
          a
        );
        break;
      default:
        ul(
          t,
          e,
          a
        );
    }
  }
  function zy(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function Qo(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var a = 0; a < e.length; a++) {
          var l = e[a];
          qe = l, Oy(
            l,
            t
          );
        }
      zy(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Dy(t), t = t.sibling;
  }
  function Dy(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Qo(t), t.flags & 2048 && mi(9, t, t.return);
        break;
      case 3:
        Qo(t);
        break;
      case 12:
        Qo(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, lc(t)) : Qo(t);
        break;
      default:
        Qo(t);
    }
  }
  function lc(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var a = 0; a < e.length; a++) {
          var l = e[a];
          qe = l, Oy(
            l,
            t
          );
        }
      zy(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          mi(8, e, e.return), lc(e);
          break;
        case 22:
          a = e.stateNode, a._visibility & 2 && (a._visibility &= -3, lc(e));
          break;
        default:
          lc(e);
      }
      t = t.sibling;
    }
  }
  function Oy(t, e) {
    for (; qe !== null; ) {
      var a = qe;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          mi(8, a, e);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var l = a.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          zo(a.memoizedState.cache);
      }
      if (l = a.child, l !== null) l.return = a, qe = l;
      else
        t: for (a = t; qe !== null; ) {
          l = qe;
          var s = l.sibling, f = l.return;
          if (wy(l), l === a) {
            qe = null;
            break t;
          }
          if (s !== null) {
            s.return = f, qe = s;
            break t;
          }
          qe = f;
        }
    }
  }
  var Ab = {
    getCacheForType: function(t) {
      var e = Ge(ze), a = e.data.get(t);
      return a === void 0 && (a = t(), e.data.set(t, a)), a;
    },
    cacheSignal: function() {
      return Ge(ze).controller.signal;
    }
  }, Nb = typeof WeakMap == "function" ? WeakMap : Map, ie = 0, fe = null, Gt = null, Ft = 0, re = 0, wn = null, pi = !1, mr = !1, qd = !1, Xa = 0, Me = 0, yi = 0, sl = 0, rc = 0, Sn = 0, gr = 0, $o = null, mn = null, kd = !1, oc = 0, By = 0, uc = 1 / 0, sc = null, vi = null, be = 0, Fn = null, cl = null, ma = 0, Id = 0, Gd = null, Hy = null, pr = null, yr = null, vr = null, Ko = 0, cc = null;
  function En() {
    return (ie & 2) !== 0 && Ft !== 0 ? Ft & -Ft : dt.T !== null ? eh() : ns();
  }
  function Ly() {
    if (Sn === 0)
      if ((Ft & 536870912) === 0 || It) {
        var t = Xl;
        Xl <<= 1, (Xl & 3932160) === 0 && (Xl = 262144), Sn = t;
      } else Sn = 536870912;
    return t = Ze.current, t !== null && (t.flags |= 32), Sn;
  }
  function xr(t, e) {
    if (e != null) {
      var a = t.stateNode, l = a.ref;
      l === null && (l = a.ref = p2(
        Ra(t.memoizedProps, a)
      )), yr === null && (yr = []), yr.push(e.bind(null, l));
    }
  }
  function gn(t, e, a) {
    (t === fe && (re === 2 || re === 9) || t.cancelPendingCommit !== null) && (_r(t, 0), xi(
      t,
      Ft,
      Sn,
      !1
    )), ki(t, a), ((ie & 2) === 0 || t !== fe) && (t === fe && ((ie & 2) === 0 && (sl |= a), Me === 4 && xi(
      t,
      Ft,
      Sn,
      !1
    )), ga(t));
  }
  function Uy(t, e, a) {
    if ((ie & 6) !== 0) throw Error(o(327));
    var l = !a && (e & 127) === 0 && (e & t.expiredLanes) === 0 || qi(t, e), s = l ? zb(t, e) : Fd(t, e, !0), f = l;
    do {
      if (s === 0) {
        mr && !l && xi(t, e, 0, !1);
        break;
      } else {
        if (a = t.current.alternate, f && !Cb(a)) {
          s = Fd(t, e, !1), f = !1;
          continue;
        }
        if (s === 2) {
          if (f = e, t.errorRecoveryDisabledLanes & f)
            var x = 0;
          else
            x = t.pendingLanes & -536870913, x = x !== 0 ? x : x & 536870912 ? 536870912 : 0;
          if (x !== 0) {
            e = x;
            t: {
              var A = t;
              s = $o;
              var Y = A.current.memoizedState.isDehydrated;
              if (Y && (_r(A, x).flags |= 256), x = Fd(
                A,
                x,
                !1
              ), x !== 2 && x !== 6) {
                if (qd && !Y) {
                  A.errorRecoveryDisabledLanes |= f, sl |= f, s = 4;
                  break t;
                }
                f = mn, mn = s, f !== null && (mn === null ? mn = f : mn.push.apply(
                  mn,
                  f
                ));
              }
              s = x;
            }
            if (f = !1, s !== 2) continue;
          }
        }
        if (s === 1) {
          _r(t, 0), xi(t, e, 0, !0);
          break;
        }
        t: {
          switch (l = t, f = s, f) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              xi(
                l,
                e,
                Sn,
                !pi
              );
              break t;
            case 2:
              mn = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((e & 62914560) === e && (s = oc + 300 - Kt(), 10 < s)) {
            if (xi(
              l,
              e,
              Sn,
              !pi
            ), ql(l, 0, !0) !== 0) break t;
            ma = e, l.timeoutHandle = dh(
              jy.bind(
                null,
                l,
                a,
                mn,
                sc,
                kd,
                e,
                Sn,
                sl,
                gr,
                pi,
                f,
                "Throttled",
                -0,
                0
              ),
              s
            );
            break t;
          }
          jy(
            l,
            a,
            mn,
            sc,
            kd,
            e,
            Sn,
            sl,
            gr,
            pi,
            f,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    ga(t);
  }
  function jy(t, e, a, l, s, f, x, A, Y, $, lt, ft, F, et) {
    t.timeoutHandle = -1;
    var _t = e.subtreeFlags, Mt = (f & 335544064) === f;
    if (ft = null, (Mt || _t & 8192 || (_t & 16785408) === 16785408) && (ft = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: la
    }, bn = null, Ry(
      e,
      f,
      ft
    ), Mt && (_t = ft, Mt = t.containerInfo, Mt = (Mt.nodeType === 9 ? Mt : Mt.ownerDocument).__reactViewTransition, Mt != null && (_t.count++, _t.waitingForViewTransition = !0, _t = iu.bind(_t), Mt.finished.then(_t, _t))), _t = (f & 62914560) === f ? oc - Kt() : (f & 4194048) === f ? By - Kt() : 0, _t = O6(
      ft,
      _t
    ), _t !== null)) {
      ma = f, t.cancelPendingCommit = _t(
        Zy.bind(
          null,
          t,
          e,
          f,
          a,
          l,
          s,
          x,
          A,
          Y,
          $,
          lt,
          ft,
          null,
          F,
          et
        )
      ), xi(t, f, x, !$);
      return;
    }
    Zy(
      t,
      e,
      f,
      a,
      l,
      s,
      x,
      A,
      Y,
      $,
      lt,
      ft
    );
  }
  function Cb(t) {
    for (var e = t; ; ) {
      var a = e.tag;
      if ((a === 0 || a === 11 || a === 15) && e.flags & 16384 && (a = e.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var l = 0; l < a.length; l++) {
          var s = a[l], f = s.getSnapshot;
          s = s.value;
          try {
            if (!xn(f(), s)) return !1;
          } catch {
            return !1;
          }
        }
      if (a = e.child, e.subtreeFlags & 16384 && a !== null)
        a.return = e, e = a;
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    }
    return !0;
  }
  function xi(t, e, a, l) {
    e = mo(t, e), e &= ~rc, e &= ~sl, t.suspendedLanes |= e, t.pingedLanes &= ~e, l && (t.warmLanes |= e), l = t.expirationTimes;
    for (var s = e; 0 < s; ) {
      var f = 31 - ln(s), x = 1 << f;
      l[f] = -1, s &= ~x;
    }
    a !== 0 && Wu(t, a, e);
  }
  function fc() {
    return (ie & 6) === 0 ? (Po(0), !1) : !0;
  }
  function Zd() {
    if (Gt !== null) {
      if (re === 0)
        var t = Gt.return;
      else
        t = Gt, Ba = Pi = null, td(t), rr = null, Bo = 0, t = Gt;
      for (; t !== null; )
        oy(t.alternate, t), t = t.return;
      Gt = null;
    }
  }
  function _r(t, e) {
    var a = t.timeoutHandle;
    return a !== -1 && (t.timeoutHandle = -1, Wb(a)), a = t.cancelPendingCommit, a !== null && (t.cancelPendingCommit = null, a()), ma = 0, Zd(), fe = t, Gt = a = Da(t.current, null), Ft = e, re = 0, wn = null, pi = !1, mr = qi(t, e), qd = !1, gr = Sn = rc = sl = yi = Me = 0, mn = $o = null, kd = !1, Xa = mo(t, e), xs(), a;
  }
  function Yy(t, e) {
    Vt = null, dt.H = Is, e === lr || e === Rs ? (e = Zg(), re = 3) : e === V0 ? (e = Zg(), re = 4) : re = e === gd ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, wn = e, Gt === null && (Me = 1, Gs(
      t,
      Dn(e, t.current)
    ));
  }
  function Xy() {
    var t = Ze.current;
    return t === null ? !0 : (Ft & 4194048) === Ft ? tn === null : (Ft & 62914560) === Ft || (Ft & 536870912) !== 0 ? t === tn : !1;
  }
  function Vy() {
    var t = dt.H;
    return dt.H = Is, t === null ? Is : t;
  }
  function qy() {
    var t = dt.A;
    return dt.A = Ab, t;
  }
  function dc() {
    Me = 4, pi || (Ft & 4194048) !== Ft && Ze.current !== null || (mr = !0), (yi & 134217727) === 0 && (sl & 134217727) === 0 || fe === null || xi(
      fe,
      Ft,
      Sn,
      !1
    );
  }
  function Fd(t, e, a) {
    var l = ie;
    ie |= 2;
    var s = Vy(), f = qy();
    (fe !== t || Ft !== e) && (sc = null, _r(t, e)), e = !1;
    var x = Me;
    t: do
      try {
        if (re !== 0 && Gt !== null) {
          var A = Gt, Y = wn;
          switch (re) {
            case 8:
              Zd(), x = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Ze.current === null && (e = !0);
              var $ = re;
              if (re = 0, wn = null, br(t, A, Y, $), a && mr) {
                x = 0;
                break t;
              }
              break;
            default:
              $ = re, re = 0, wn = null, br(t, A, Y, $);
          }
        }
        Rb(), x = Me;
        break;
      } catch (lt) {
        Yy(t, lt);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Ba = Pi = null, ie = l, dt.H = s, dt.A = f, Gt === null && (fe = null, Ft = 0, xs()), x;
  }
  function Rb() {
    for (; Gt !== null; ) ky(Gt);
  }
  function zb(t, e) {
    var a = ie;
    ie |= 2;
    var l = Vy(), s = qy();
    fe !== t || Ft !== e ? (sc = null, uc = Kt() + 500, _r(t, e)) : mr = qi(
      t,
      e
    );
    t: do
      try {
        if (re !== 0 && Gt !== null) {
          e = Gt;
          var f = wn;
          e: switch (re) {
            case 1:
              re = 0, wn = null, br(t, e, f, 1);
              break;
            case 2:
            case 9:
              if (Ig(f)) {
                re = 0, wn = null, Iy(e);
                break;
              }
              e = function() {
                re !== 2 && re !== 9 || fe !== t || (re = 7), ga(t);
              }, f.then(e, e);
              break t;
            case 3:
              re = 7;
              break t;
            case 4:
              re = 5;
              break t;
            case 7:
              Ig(f) ? (re = 0, wn = null, Iy(e)) : (re = 0, wn = null, br(t, e, f, 7));
              break;
            case 5:
              var x = null;
              switch (Gt.tag) {
                case 26:
                  x = Gt.memoizedState;
                case 5:
                case 27:
                  var A = Gt;
                  if (x ? H2(x) : A.stateNode.complete) {
                    re = 0, wn = null;
                    var Y = A.sibling;
                    if (Y !== null) Gt = Y;
                    else {
                      var $ = A.return;
                      $ !== null ? (Gt = $, hc($)) : Gt = null;
                    }
                    break e;
                  }
              }
              re = 0, wn = null, br(t, e, f, 5);
              break;
            case 6:
              re = 0, wn = null, br(t, e, f, 6);
              break;
            case 8:
              Zd(), Me = 6;
              break t;
            default:
              throw Error(o(462));
          }
        }
        Db();
        break;
      } catch (lt) {
        Yy(t, lt);
      }
    while (!0);
    return Ba = Pi = null, dt.H = l, dt.A = s, ie = a, Gt !== null ? 0 : (fe = null, Ft = 0, xs(), Me);
  }
  function Db() {
    for (; Gt !== null && !Se(); )
      ky(Gt);
  }
  function ky(t) {
    var e = ly(t.alternate, t, Xa);
    t.memoizedProps = t.pendingProps, e === null ? hc(t) : Gt = e;
  }
  function Iy(t) {
    var e = t, a = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Jp(
          a,
          e,
          e.pendingProps,
          e.type,
          void 0,
          Ft
        );
        break;
      case 11:
        e = Jp(
          a,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          Ft
        );
        break;
      case 5:
        td(e);
        var l = e;
        l === Xe && (It ? (Ms(l), l.tag === 5 && l.stateNode != null && (he = l.stateNode)) : (Ms(l), It = !0));
      default:
        oy(a, e), e = Gt = Og(e, Xa), e = ly(a, e, Xa);
    }
    t.memoizedProps = t.pendingProps, e === null ? hc(t) : Gt = e;
  }
  function br(t, e, a, l) {
    Ba = Pi = null, td(e), rr = null, Bo = 0;
    var s = e.return;
    try {
      if (xb(
        t,
        s,
        e,
        a,
        Ft
      )) {
        Me = 1, Gs(
          t,
          Dn(a, t.current)
        ), Gt = null;
        return;
      }
    } catch (f) {
      if (s !== null) throw Gt = s, f;
      Me = 1, Gs(
        t,
        Dn(a, t.current)
      ), Gt = null;
      return;
    }
    e.flags & 32768 ? (It || l === 1 ? t = !0 : mr || (Ft & 536870912) !== 0 ? t = !1 : (pi = t = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = Ze.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Gy(e, t)) : hc(e);
  }
  function hc(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        Gy(
          e,
          pi
        );
        return;
      }
      t = e.return;
      var a = Sb(
        e.alternate,
        e,
        Xa
      );
      if (a !== null) {
        Gt = a;
        return;
      }
      if (e = e.sibling, e !== null) {
        Gt = e;
        return;
      }
      Gt = e = t;
    } while (e !== null);
    Me === 0 && (Me = 5);
  }
  function Gy(t, e) {
    do {
      var a = Eb(t.alternate, t);
      if (a !== null) {
        a.flags &= 32767, Gt = a;
        return;
      }
      if (a = t.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !e && (t = t.sibling, t !== null)) {
        Gt = t;
        return;
      }
      Gt = t = a;
    } while (t !== null);
    Me = 6, Gt = null;
  }
  function Zy(t, e, a, l, s, f, x, A, Y, $, lt, ft) {
    t.cancelPendingCommit = null;
    do
      mc();
    while (be !== 0);
    if ((ie & 6) !== 0) throw Error(o(327));
    if (e !== null) {
      if (e === t.current) throw Error(o(177));
      t === fe && (Gt = fe = null, Ft = 0), cl = e, Fn = t, ma = a, Gd = s, Hy = l, Ob(
        t,
        e,
        a,
        x,
        A,
        Y,
        ft
      );
    }
  }
  function Ob(t, e, a, l, s, f, x) {
    var A = e.lanes | e.childLanes;
    if (Id = A, A |= N0, a0(
      t,
      a,
      A,
      l,
      s,
      f
    ), yr = null, (a & 335544064) === a ? (vr = ob(t), l = 10262) : (vr = null, l = 10256), (e.subtreeFlags & l) !== 0 || (e.flags & l) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Yb(jl, function() {
      return Pd(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), Ws = !1, l = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || l) {
      l = dt.T, dt.T = null, s = ht.p, ht.p = 2, f = ie, ie |= 4;
      try {
        Mb(t, e, a);
      } finally {
        ie = f, ht.p = s, dt.T = l;
      }
    }
    be = 1, Ws ? pr = l6(
      x,
      t.containerInfo,
      vr,
      Qd,
      $d,
      Hb,
      Kd,
      Pd,
      Bb
    ) : (Qd(), $d(), Kd());
  }
  function Bb(t) {
    if (be !== 0) {
      var e = Fn.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function Hb() {
    be === 3 && (be = 0, Ny(cl, Fn), be = 4);
  }
  function Qd() {
    if (be === 1) {
      be = 0;
      var t = Fn, e = cl, a = ma, l = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || l) {
        l = dt.T, dt.T = null;
        var s = ht.p;
        ht.p = 2;
        var f = ie;
        ie |= 4;
        try {
          Zo = nc = !1, Ty(e, t, a), a = sh;
          var x = Sg(t.containerInfo), A = a.focusedElem, Y = a.selectionRange;
          if (x !== A && A && A.ownerDocument && wg(
            A.ownerDocument.documentElement,
            A
          )) {
            if (Y !== null && S0(A)) {
              var $ = Y.start, lt = Y.end;
              if (lt === void 0 && (lt = $), "selectionStart" in A)
                A.selectionStart = $, A.selectionEnd = Math.min(
                  lt,
                  A.value.length
                );
              else {
                var ft = A.ownerDocument || document, F = ft && ft.defaultView || window;
                if (F.getSelection) {
                  var et = F.getSelection(), _t = A.textContent.length, Mt = Math.min(Y.start, _t), qt = Y.end === void 0 ? Mt : Math.min(Y.end, _t);
                  !et.extend && Mt > qt && (x = qt, qt = Mt, Mt = x);
                  var Q = bg(
                    A,
                    Mt
                  ), I = bg(
                    A,
                    qt
                  );
                  if (Q && I && (et.rangeCount !== 1 || et.anchorNode !== Q.node || et.anchorOffset !== Q.offset || et.focusNode !== I.node || et.focusOffset !== I.offset)) {
                    var J = ft.createRange();
                    J.setStart(Q.node, Q.offset), et.removeAllRanges(), Mt > qt ? (et.addRange(J), et.extend(I.node, I.offset)) : (J.setEnd(I.node, I.offset), et.addRange(J));
                  }
                }
              }
            }
            for (ft = [], et = A; et = et.parentNode; )
              et.nodeType === 1 && ft.push({
                element: et,
                left: et.scrollLeft,
                top: et.scrollTop
              });
            for (typeof A.focus == "function" && A.focus(), A = 0; A < ft.length; A++) {
              var ct = ft[A];
              ct.element.scrollLeft = ct.left, ct.element.scrollTop = ct.top;
            }
          }
          Cr = !!uh, sh = uh = null;
        } finally {
          ie = f, ht.p = s, dt.T = l;
        }
      }
      t.current = e, be = 2;
    }
  }
  function $d() {
    if (be === 2) {
      be = 0;
      var t = Fn, e = cl, a = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || a) {
        a = dt.T, dt.T = null;
        var l = ht.p;
        ht.p = 2;
        var s = ie;
        ie |= 4;
        try {
          _y(t, e.alternate, e);
        } finally {
          ie = s, ht.p = l, dt.T = a;
        }
      }
      be = 3;
    }
  }
  function Kd() {
    if (be === 4 || be === 3) {
      be = 0;
      var t = pr;
      pr = null, Xt();
      var e = Fn, a = cl, l = ma, s = Hy, f = (l & 335544064) === l ? 10262 : 10256;
      if ((a.subtreeFlags & f) !== 0 || (a.flags & f) !== 0 ? be = 5 : (be = 0, cl = Fn = null, Fy(e, e.pendingLanes)), f = e.pendingLanes, f === 0 && (vi = null), yo(l), a = a.stateNode, an && typeof an.onCommitFiberRoot == "function")
        try {
          an.onCommitFiberRoot(
            Vi,
            a,
            void 0,
            (a.current.flags & 128) === 128
          );
        } catch {
        }
      if (s !== null) {
        a = dt.T, f = ht.p, ht.p = 2, dt.T = null;
        try {
          for (var x = e.onRecoverableError, A = 0; A < s.length; A++) {
            var Y = s[A];
            x(Y.value, {
              componentStack: Y.stack
            });
          }
        } finally {
          dt.T = a, ht.p = f;
        }
      }
      if (s = yr, x = vr, vr = null, s !== null && (yr = null, x === null && (x = []), t !== null))
        for (Y = 0; Y < s.length; Y++)
          a = (0, s[Y])(
            x
          ), a !== void 0 && t.finished.finally(a);
      (ma & 3) !== 0 && mc(), ga(e), f = e.pendingLanes, (l & 261930) !== 0 && (f & 42) !== 0 ? e === cc ? Ko++ : (Ko = 0, cc = e) : (Ko = 0, cc = null), Po(0);
    }
  }
  function Fy(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, zo(e)));
  }
  function mc() {
    return pr !== null && (pr.skipTransition(), pr = null), Qd(), $d(), Kd(), Pd();
  }
  function Pd() {
    if (be !== 5) return !1;
    var t = Fn, e = Id;
    Id = 0;
    var a = yo(ma), l = dt.T, s = ht.p;
    try {
      ht.p = 32 > a ? 32 : a, dt.T = null, a = Gd, Gd = null;
      var f = Fn, x = ma;
      if (be = 0, cl = Fn = null, ma = 0, (ie & 6) !== 0) throw Error(o(331));
      var A = ie;
      if (ie |= 4, Dy(f.current), Cy(
        f,
        f.current,
        x,
        a
      ), ie = A, Po(0, !1), an && typeof an.onPostCommitFiberRoot == "function")
        try {
          an.onPostCommitFiberRoot(Vi, f);
        } catch {
        }
      return !0;
    } finally {
      ht.p = s, dt.T = l, Fy(t, e);
    }
  }
  function Qy(t, e, a) {
    e = Dn(a, e), e = md(t.stateNode, e, 2), t = ci(t, e, 2), t !== null && (ki(t, 2), ga(t));
  }
  function oe(t, e, a) {
    if (t.tag === 3)
      Qy(t, t, a);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          Qy(
            e,
            t,
            a
          );
          break;
        } else if (e.tag === 1) {
          var l = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (vi === null || !vi.has(l))) {
            t = Dn(a, t), a = Ip(2), l = ci(e, a, 2), l !== null && (Gp(
              a,
              l,
              e,
              t
            ), ki(l, 2), ga(l));
            break;
          }
        }
        e = e.return;
      }
  }
  function Jd(t, e, a) {
    var l = t.pingCache;
    if (l === null) {
      l = t.pingCache = new Nb();
      var s = /* @__PURE__ */ new Set();
      l.set(e, s);
    } else
      s = l.get(e), s === void 0 && (s = /* @__PURE__ */ new Set(), l.set(e, s));
    s.has(a) || (qd = !0, s.add(a), t = Lb.bind(null, t, e, a), e.then(t, t));
  }
  function Lb(t, e, a) {
    var l = t.pingCache;
    l !== null && l.delete(e), t.pingedLanes |= t.suspendedLanes & a, t.warmLanes &= ~a, fe === t && (Ft & a) === a && ((Me === 4 || Me === 3 && (Ft & 62914560) === Ft && 300 > Kt() - oc) && (ie & 2) === 0 ? _r(t, 0) : rc |= a, gr === Ft && (gr = 0)), ga(t);
  }
  function $y(t, e) {
    e === 0 && (e = go()), t = Qi(t, e), t !== null && (ki(t, e), ga(t));
  }
  function Ub(t) {
    var e = t.memoizedState, a = 0;
    e !== null && (a = e.retryLane), $y(t, a);
  }
  function jb(t, e) {
    var a = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var l = t.stateNode, s = t.memoizedState;
        s !== null && (a = s.retryLane);
        break;
      case 19:
        l = t.stateNode;
        break;
      case 22:
        l = t.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    l !== null && l.delete(e), $y(t, a);
  }
  function Yb(t, e) {
    return Nt(t, e);
  }
  var wr = null, Sr = null, Wd = !1, gc = !1, th = !1, _i = 0;
  function ga(t) {
    t !== Sr && t.next === null && (Sr === null ? wr = Sr = t : Sr = Sr.next = t), gc = !0, Wd || (Wd = !0, Vb());
  }
  function Po(t, e) {
    if (!th && gc) {
      th = !0;
      do
        for (var a = !1, l = wr; l !== null; ) {
          if (t !== 0) {
            var s = l.pendingLanes;
            if (s === 0) var f = 0;
            else {
              var x = l.suspendedLanes, A = l.pingedLanes;
              f = (1 << 31 - ln(42 | t) + 1) - 1, f &= s & ~(x & ~A), f = f & 201326741 ? f & 201326741 | 1 : f ? f | 2 : 0;
            }
            f !== 0 && (a = !0, Wy(l, f));
          } else
            f = Ft, f = ql(
              l,
              l === fe ? f : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (f & 3) === 0 || qi(l, f) || (a = !0, Wy(l, f));
          l = l.next;
        }
      while (a);
      th = !1;
    }
  }
  function Xb() {
    Ky();
  }
  function Ky() {
    gc = Wd = !1;
    var t = 0;
    _i !== 0 && Jb() && (t = _i);
    for (var e = Kt(), a = null, l = wr; l !== null; ) {
      var s = l.next, f = Py(l, e);
      f === 0 ? (l.next = null, a === null ? wr = s : a.next = s, s === null && (Sr = a)) : (a = l, (t !== 0 || (f & 3) !== 0) && (gc = !0)), l = s;
    }
    be !== 0 && be !== 5 || Po(t), _i !== 0 && (_i = 0);
  }
  function Py(t, e) {
    for (var a = t.suspendedLanes, l = t.pingedLanes, s = t.expirationTimes, f = t.pendingLanes & -62914561; 0 < f; ) {
      var x = 31 - ln(f), A = 1 << x, Y = s[x];
      Y === -1 ? ((A & a) === 0 || (A & l) !== 0) && (s[x] = Ju(A, e)) : Y <= e && (t.expiredLanes |= A), f &= ~A;
    }
    if (e = fe, a = Ft, a = ql(
      t,
      t === e ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), l = t.callbackNode, a === 0 || t === e && (re === 2 || re === 9) || t.cancelPendingCommit !== null)
      return l !== null && l !== null && Dt(l), t.callbackNode = null, t.callbackPriority = 0;
    if ((a & 3) === 0 || qi(t, a)) {
      if (e = a & -a, e === t.callbackPriority) return e;
      switch (l !== null && Dt(l), yo(a)) {
        case 2:
        case 8:
          a = Ul;
          break;
        case 32:
          a = jl;
          break;
        case 268435456:
          a = Pu;
          break;
        default:
          a = jl;
      }
      return l = Jy.bind(null, t), a = Nt(a, l), t.callbackPriority = e, t.callbackNode = a, e;
    }
    return l !== null && l !== null && Dt(l), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Jy(t, e) {
    if (be !== 0 && be !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var a = t.callbackNode;
    if (mc() && t.callbackNode !== a)
      return null;
    var l = Ft;
    return l = ql(
      t,
      t === fe ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), l === 0 ? null : (Uy(t, l, e), Py(t, Kt()), t.callbackNode != null && t.callbackNode === a ? Jy.bind(null, t) : null);
  }
  function Wy(t, e) {
    if (mc()) return null;
    Uy(t, e, !0);
  }
  function Vb() {
    t6(function() {
      (ie & 6) !== 0 ? Nt(
        Cn,
        Xb
      ) : Ky();
    });
  }
  function eh() {
    if (_i === 0) {
      var t = tl;
      t === 0 && (t = Yl, Yl <<= 1, (Yl & 261888) === 0 && (Yl = 256)), _i = t;
    }
    return _i;
  }
  function t2(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : fs(t);
  }
  function qb(t, e, a, l, s) {
    if (e === "submit" && a && a.stateNode === s) {
      var f = t2(
        (s[We] || null).action
      ), x = l.submitter;
      x && (e = (e = x[We] || null) ? t2(e.formAction) : x.getAttribute("formAction"), e !== null && (f = e, x = null));
      var A = new gs(
        "action",
        "action",
        null,
        l,
        s
      );
      t.push({
        event: A,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (_i !== 0) {
                  var Y = new FormData(s, x);
                  sd(
                    a,
                    {
                      pending: !0,
                      data: Y,
                      method: s.method,
                      action: f
                    },
                    null,
                    Y
                  );
                }
              } else
                typeof f == "function" && (A.preventDefault(), Y = new FormData(s, x), sd(
                  a,
                  {
                    pending: !0,
                    data: Y,
                    method: s.method,
                    action: f
                  },
                  f,
                  Y
                ));
            },
            currentTarget: s
          }
        ]
      });
    }
  }
  for (var nh = 0; nh < A0.length; nh++) {
    var ah = A0[nh], kb = ah.toLowerCase(), Ib = ah[0].toUpperCase() + ah.slice(1);
    kn(
      kb,
      "on" + Ib
    );
  }
  kn(Tg, "onAnimationEnd"), kn(Ag, "onAnimationIteration"), kn(Ng, "onAnimationStart"), kn("dblclick", "onDoubleClick"), kn("focusin", "onFocus"), kn("focusout", "onBlur"), kn(W_, "onTransitionRun"), kn(tb, "onTransitionStart"), kn(eb, "onTransitionCancel"), kn(Cg, "onTransitionEnd"), ti("onMouseEnter", ["mouseout", "mouseover"]), ti("onMouseLeave", ["mouseout", "mouseover"]), ti("onPointerEnter", ["pointerout", "pointerover"]), ti("onPointerLeave", ["pointerout", "pointerover"]), qn(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), qn(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), qn("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), qn(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), qn(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), qn(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Jo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Gb = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Jo)
  );
  function e2(t, e) {
    e = (e & 4) !== 0;
    for (var a = 0; a < t.length; a++) {
      var l = t[a], s = l.event;
      l = l.listeners;
      t: {
        var f = void 0;
        if (e)
          for (var x = l.length - 1; 0 <= x; x--) {
            var A = l[x], Y = A.instance, $ = A.currentTarget;
            if (A = A.listener, Y !== f && s.isPropagationStopped())
              break t;
            f = A, s.currentTarget = $;
            try {
              f(s);
            } catch (lt) {
              vs(lt);
            }
            s.currentTarget = null, f = Y;
          }
        else
          for (x = 0; x < l.length; x++) {
            if (A = l[x], Y = A.instance, $ = A.currentTarget, A = A.listener, Y !== f && s.isPropagationStopped())
              break t;
            f = A, s.currentTarget = $;
            try {
              f(s);
            } catch (lt) {
              vs(lt);
            }
            s.currentTarget = null, f = Y;
          }
      }
    }
  }
  function Zt(t, e) {
    var a = e[is];
    a === void 0 && (a = e[is] = /* @__PURE__ */ new Set());
    var l = t + "__bubble";
    a.has(l) || (n2(e, t, 2, !1), a.add(l));
  }
  function ih(t, e, a) {
    var l = 0;
    e && (l |= 4), n2(
      a,
      t,
      l,
      e
    );
  }
  var pc = "_reactListening" + Math.random().toString(36).slice(2);
  function lh(t) {
    if (!t[pc]) {
      t[pc] = !0, os.forEach(function(a) {
        a !== "selectionchange" && (Gb.has(a) || ih(a, !1, t), ih(a, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[pc] || (e[pc] = !0, ih("selectionchange", !1, e));
    }
  }
  function n2(t, e, a, l) {
    switch (G2(e)) {
      case 2:
        var s = U6;
        break;
      case 8:
        s = j6;
        break;
      default:
        s = Mh;
    }
    a = s.bind(
      null,
      e,
      a,
      t
    ), s = void 0, !h0 || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (s = !0), l ? s !== void 0 ? t.addEventListener(e, a, {
      capture: !0,
      passive: s
    }) : t.addEventListener(e, a, !0) : s !== void 0 ? t.addEventListener(e, a, {
      passive: s
    }) : t.addEventListener(e, a, !1);
  }
  function rh(t, e, a, l, s) {
    var f = l;
    if ((e & 1) === 0 && (e & 2) === 0 && l !== null)
      t: for (; ; ) {
        if (l === null) return;
        var x = l.tag;
        if (x === 3 || x === 4) {
          var A = l.stateNode.containerInfo;
          if (A === s) break;
          if (x === 4)
            for (x = l.return; x !== null; ) {
              var Y = x.tag;
              if ((Y === 3 || Y === 4) && x.stateNode.containerInfo === s)
                return;
              x = x.return;
            }
          for (; A !== null; ) {
            if (x = Ta(A), x === null) return;
            if (Y = x.tag, Y === 5 || Y === 6 || Y === 26 || Y === 27) {
              l = f = x;
              continue t;
            }
            A = A.parentNode;
          }
        }
        l = l.return;
      }
    ng(function() {
      var $ = f, lt = f0(a), ft = [];
      t: {
        var F = Rg.get(t);
        if (F !== void 0) {
          var et = gs, _t = t;
          switch (t) {
            case "keypress":
              if (hs(a) === 0) break t;
            case "keydown":
            case "keyup":
              et = C_;
              break;
            case "focusin":
              _t = "focus", et = y0;
              break;
            case "focusout":
              _t = "blur", et = y0;
              break;
            case "beforeblur":
            case "afterblur":
              et = y0;
              break;
            case "click":
              if (a.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              et = lg;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              et = y_;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              et = B_;
              break;
            case Tg:
            case Ag:
            case Ng:
              et = __;
              break;
            case Cg:
              et = L_;
              break;
            case "scroll":
            case "scrollend":
              et = g_;
              break;
            case "wheel":
              et = j_;
              break;
            case "copy":
            case "cut":
            case "paste":
              et = w_;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              et = og;
              break;
            case "submit":
              et = D_;
              break;
            case "toggle":
            case "beforetoggle":
              et = X_;
          }
          var Mt = (e & 4) !== 0, qt = !Mt && (t === "scroll" || t === "scrollend"), Q = Mt ? F !== null ? F + "Capture" : null : F;
          Mt = [];
          for (var I = $, J; I !== null; ) {
            var ct = I;
            if (J = ct.stateNode, ct = ct.tag, ct !== 5 && ct !== 26 && ct !== 27 || J === null || Q === null || (ct = _o(I, Q), ct != null && Mt.push(
              Wo(I, ct, J)
            )), qt) break;
            I = I.return;
          }
          0 < Mt.length && (F = new et(
            F,
            _t,
            null,
            a,
            lt
          ), ft.push({ event: F, listeners: Mt }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (et = t === "mouseover" || t === "pointerover", F = t === "mouseout" || t === "pointerout", et && a !== c0 && (_t = a.relatedTarget || a.fromElement) && (Ta(_t) || _t[Ja]))
            break t;
          (F || et) && (_t = lt.window === lt ? lt : (et = lt.ownerDocument) ? et.defaultView || et.parentWindow : window, F ? (et = a.relatedTarget || a.toElement, F = $, et = et ? Ta(et) : null, et !== null && (qt = c(et), Mt = et.tag, et !== qt || Mt !== 5 && Mt !== 27 && Mt !== 6) && (et = null)) : (F = null, et = $), F !== et && (Mt = lg, ct = "onMouseLeave", Q = "onMouseEnter", I = "mouse", (t === "pointerout" || t === "pointerover") && (Mt = og, ct = "onPointerLeave", Q = "onPointerEnter", I = "pointer"), qt = F == null ? _t : Gi(F), J = et == null ? _t : Gi(et), _t = new Mt(
            ct,
            I + "leave",
            F,
            a,
            lt
          ), _t.target = qt, _t.relatedTarget = J, ct = null, Ta(lt) === $ && (Mt = new Mt(
            Q,
            I + "enter",
            et,
            a,
            lt
          ), Mt.target = J, Mt.relatedTarget = qt, ct = Mt), qt = ct, Mt = F && et ? O(
            F,
            et,
            Zb
          ) : null, F !== null && a2(
            ft,
            _t,
            F,
            Mt,
            !1
          ), et !== null && qt !== null && a2(
            ft,
            qt,
            et,
            Mt,
            !0
          )));
        }
        t: {
          if (F = $ ? Gi($) : window, et = F.nodeName && F.nodeName.toLowerCase(), et === "select" || et === "input" && F.type === "file")
            var wt = gg;
          else if (hg(F))
            if (pg)
              wt = K_;
            else {
              wt = Q_;
              var Qt = F_;
            }
          else
            et = F.nodeName, !et || et.toLowerCase() !== "input" || F.type !== "checkbox" && F.type !== "radio" ? $ && s0($.elementType) && (wt = gg) : wt = $_;
          if (wt && (wt = wt(t, $))) {
            mg(
              ft,
              wt,
              a,
              lt
            );
            break t;
          }
          Qt && Qt(t, F, $);
        }
        switch (Qt = $ ? Gi($) : window, t) {
          case "focusin":
            (hg(Qt) || Qt.contentEditable === "true") && (Pl = Qt, E0 = $, No = null);
            break;
          case "focusout":
            No = E0 = Pl = null;
            break;
          case "mousedown":
            M0 = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            M0 = !1, Eg(ft, a, lt);
            break;
          case "selectionchange":
            if (J_) break;
          case "keydown":
          case "keyup":
            Eg(ft, a, lt);
        }
        var Rt;
        if (x0)
          t: {
            switch (t) {
              case "compositionstart":
                var Ht = "onCompositionStart";
                break t;
              case "compositionend":
                Ht = "onCompositionEnd";
                break t;
              case "compositionupdate":
                Ht = "onCompositionUpdate";
                break t;
            }
            Ht = void 0;
          }
        else
          Kl ? fg(t, a) && (Ht = "onCompositionEnd") : t === "keydown" && a.keyCode === 229 && (Ht = "onCompositionStart");
        Ht && (ug && a.locale !== "ko" && (Kl || Ht !== "onCompositionStart" ? Ht === "onCompositionEnd" && Kl && (Rt = ag()) : (ei = lt, m0 = "value" in ei ? ei.value : ei.textContent, Kl = !0)), Qt = yc($, Ht), 0 < Qt.length && (Ht = new rg(
          Ht,
          t,
          null,
          a,
          lt
        ), ft.push({ event: Ht, listeners: Qt }), Rt ? Ht.data = Rt : (Rt = dg(a), Rt !== null && (Ht.data = Rt)))), (Rt = q_ ? k_(t, a) : I_(t, a)) && (Ht = yc($, "onBeforeInput"), 0 < Ht.length && (Qt = new rg(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          lt
        ), ft.push({
          event: Qt,
          listeners: Ht
        }), Qt.data = Rt)), qb(
          ft,
          t,
          $,
          a,
          lt
        );
      }
      e2(ft, e);
    });
  }
  function Wo(t, e, a) {
    return {
      instance: t,
      listener: e,
      currentTarget: a
    };
  }
  function yc(t, e) {
    for (var a = e + "Capture", l = []; t !== null; ) {
      var s = t, f = s.stateNode;
      if (s = s.tag, s !== 5 && s !== 26 && s !== 27 || f === null || (s = _o(t, a), s != null && l.unshift(
        Wo(t, s, f)
      ), s = _o(t, e), s != null && l.push(
        Wo(t, s, f)
      )), t.tag === 3) return l;
      t = t.return;
    }
    return [];
  }
  function Zb(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function a2(t, e, a, l, s) {
    for (var f = e._reactName, x = []; a !== null && a !== l; ) {
      var A = a, Y = A.alternate, $ = A.stateNode;
      if (A = A.tag, Y !== null && Y === l) break;
      A !== 5 && A !== 26 && A !== 27 || $ === null || (Y = $, s ? ($ = _o(a, f), $ != null && x.unshift(
        Wo(a, $, Y)
      )) : s || ($ = _o(a, f), $ != null && x.push(
        Wo(a, $, Y)
      ))), a = a.return;
    }
    x.length !== 0 && t.push({ event: e, listeners: x });
  }
  var Fb = /\r\n?/g, Qb = /\u0000|\uFFFD/g;
  function i2(t) {
    return (typeof t == "string" ? t : "" + t).replace(Fb, `
`).replace(Qb, "");
  }
  function l2(t, e) {
    return e = i2(e), i2(t) === e;
  }
  function ue(t, e, a, l, s, f) {
    switch (a) {
      case "children":
        if (typeof l == "string")
          e === "body" || e === "textarea" && l === "" || Fl(t, l);
        else if (typeof l == "number" || typeof l == "bigint")
          e !== "body" && Fl(t, "" + l);
        else return;
        break;
      case "className":
        cs(t, "class", l);
        break;
      case "tabIndex":
        cs(t, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        cs(t, a, l);
        break;
      case "style":
        tg(t, l, f);
        return;
      case "data":
        if (e !== "object") {
          cs(t, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (e !== "a" || a !== "href")) {
          t.removeAttribute(a);
          break;
        }
        if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
          t.removeAttribute(a);
          break;
        }
        l = fs(l), t.setAttribute(a, l);
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          t.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof f == "function" && (a === "formAction" ? (e !== "input" && ue(t, e, "name", s.name, s, null), ue(
            t,
            e,
            "formEncType",
            s.formEncType,
            s,
            null
          ), ue(
            t,
            e,
            "formMethod",
            s.formMethod,
            s,
            null
          ), ue(
            t,
            e,
            "formTarget",
            s.formTarget,
            s,
            null
          )) : (ue(t, e, "encType", s.encType, s, null), ue(t, e, "method", s.method, s, null), ue(t, e, "target", s.target, s, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          t.removeAttribute(a);
          break;
        }
        l = fs(l), t.setAttribute(a, l);
        break;
      case "onClick":
        l != null && (t.onclick = la);
        return;
      case "onScroll":
        l != null && Zt("scroll", t);
        return;
      case "onScrollEnd":
        l != null && Zt("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(o(61));
          if (a = l.__html, a != null) {
            if (s.children != null) throw Error(o(60));
            f?.__html !== a && (t.innerHTML = a);
          }
        }
        break;
      case "multiple":
        t.multiple = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "muted":
        t.muted = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        a = fs(l), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          a
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        l != null && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(a, l) : t.removeAttribute(a);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        l && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(a, "") : t.removeAttribute(a);
        break;
      case "capture":
      case "download":
        l === !0 ? t.setAttribute(a, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(a, l) : t.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? t.setAttribute(a, l) : t.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? t.removeAttribute(a) : t.setAttribute(a, l);
        break;
      case "popover":
        Zt("beforetoggle", t), Zt("toggle", t), ss(t, "popover", l);
        break;
      case "xlinkActuate":
        Na(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        Na(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        Na(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        Na(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        Na(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        Na(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        Na(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        Na(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        Na(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        ss(t, "is", l);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N")
          a = h_.get(a) || a, ss(t, a, l);
        else return;
    }
    ee = !0;
  }
  function oh(t, e, a, l, s, f) {
    switch (a) {
      case "style":
        tg(t, l, f);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(o(61));
          if (a = l.__html, a != null) {
            if (s.children != null) throw Error(o(60));
            f?.__html !== a && (t.innerHTML = a);
          }
        }
        break;
      case "children":
        if (typeof l == "string") Fl(t, l);
        else if (typeof l == "number" || typeof l == "bigint")
          Fl(t, "" + l);
        else return;
        break;
      case "onScroll":
        l != null && Zt("scroll", t);
        return;
      case "onScrollEnd":
        l != null && Zt("scrollend", t);
        return;
      case "onClick":
        l != null && (t.onclick = la);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!us.hasOwnProperty(a))
          t: {
            if (a[0] === "o" && a[1] === "n" && (s = a.endsWith("Capture"), f = a.slice(2, s ? a.length - 7 : void 0), e = t[We] || null, e = e != null ? e[a] : null, typeof e == "function" && t.removeEventListener(f, e, s), typeof l == "function")) {
              typeof e != "function" && e !== null && (a in t ? t[a] = null : t.hasAttribute(a) && t.removeAttribute(a)), t.addEventListener(f, l, s);
              break t;
            }
            ee = !0, a in t ? t[a] = l : l === !0 ? t.setAttribute(a, "") : ss(t, a, l);
          }
        return;
    }
    ee = !0;
  }
  function $e(t, e, a) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        Zt("error", t), Zt("load", t);
        var l = !1, s = !1, f;
        for (f in a)
          if (a.hasOwnProperty(f)) {
            var x = a[f];
            if (x != null)
              switch (f) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  s = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, e));
                default:
                  ue(t, e, f, x, a, null);
              }
          }
        s && ue(t, e, "srcSet", a.srcSet, a, null), l && ue(t, e, "src", a.src, a, null);
        return;
      case "input":
        Zt("invalid", t);
        var A = f = x = s = null, Y = null, $ = null;
        for (l in a)
          if (a.hasOwnProperty(l)) {
            var lt = a[l];
            if (lt != null)
              switch (l) {
                case "name":
                  s = lt;
                  break;
                case "type":
                  x = lt;
                  break;
                case "checked":
                  Y = lt;
                  break;
                case "defaultChecked":
                  $ = lt;
                  break;
                case "value":
                  f = lt;
                  break;
                case "defaultValue":
                  A = lt;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (lt != null)
                    throw Error(o(137, e));
                  break;
                default:
                  ue(t, e, l, lt, a, null);
              }
          }
        K1(
          t,
          f,
          A,
          Y,
          $,
          x,
          s,
          !1
        );
        return;
      case "select":
        Zt("invalid", t), l = x = f = null;
        for (s in a)
          if (a.hasOwnProperty(s) && (A = a[s], A != null))
            switch (s) {
              case "value":
                f = A;
                break;
              case "defaultValue":
                x = A;
                break;
              case "multiple":
                l = A;
              default:
                ue(t, e, s, A, a, null);
            }
        e = f, a = x, t.multiple = !!l, e != null ? Zl(t, !!l, e, !1) : a != null && Zl(t, !!l, a, !0);
        return;
      case "textarea":
        Zt("invalid", t), f = s = l = null;
        for (x in a)
          if (a.hasOwnProperty(x) && (A = a[x], A != null))
            switch (x) {
              case "value":
                l = A;
                break;
              case "defaultValue":
                s = A;
                break;
              case "children":
                f = A;
                break;
              case "dangerouslySetInnerHTML":
                if (A != null) throw Error(o(91));
                break;
              default:
                ue(t, e, x, A, a, null);
            }
        J1(t, l, s, f);
        return;
      case "option":
        for (Y in a)
          a.hasOwnProperty(Y) && (l = a[Y], l != null) && (Y === "selected" ? t.selected = l && typeof l != "function" && typeof l != "symbol" : ue(t, e, Y, l, a, null));
        return;
      case "dialog":
        Zt("beforetoggle", t), Zt("toggle", t), Zt("cancel", t), Zt("close", t);
        break;
      case "iframe":
      case "object":
        Zt("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Jo.length; l++)
          Zt(Jo[l], t);
        break;
      case "image":
        Zt("error", t), Zt("load", t);
        break;
      case "details":
        Zt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        Zt("error", t), Zt("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for ($ in a)
          if (a.hasOwnProperty($) && (l = a[$], l != null))
            switch ($) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, e));
              default:
                ue(t, e, $, l, a, null);
            }
        return;
      default:
        if (s0(e)) {
          for (lt in a)
            a.hasOwnProperty(lt) && (l = a[lt], l !== void 0 && oh(
              t,
              e,
              lt,
              l,
              a,
              void 0
            ));
          return;
        }
    }
    for (A in a)
      a.hasOwnProperty(A) && (l = a[A], l != null && ue(t, e, A, l, a, null));
  }
  var $b = {};
  function Kb(t, e, a, l) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var s = null, f = null, x = null, A = null, Y = null, $ = null, lt = null;
        for (et in a) {
          var ft = a[et];
          if (a.hasOwnProperty(et) && ft != null)
            switch (et) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                Y = ft;
              default:
                l.hasOwnProperty(et) || ue(t, e, et, null, l, ft);
            }
        }
        for (var F in l) {
          var et = l[F];
          if (ft = a[F], l.hasOwnProperty(F) && (et != null || ft != null))
            switch (F) {
              case "type":
                et !== ft && (ee = !0), f = et;
                break;
              case "name":
                et !== ft && (ee = !0), s = et;
                break;
              case "checked":
                et !== ft && (ee = !0), $ = et;
                break;
              case "defaultChecked":
                et !== ft && (ee = !0), lt = et;
                break;
              case "value":
                et !== ft && (ee = !0), x = et;
                break;
              case "defaultValue":
                et !== ft && (ee = !0), A = et;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (et != null)
                  throw Error(o(137, e));
                break;
              default:
                et !== ft && ue(
                  t,
                  e,
                  F,
                  et,
                  l,
                  ft
                );
            }
        }
        o0(
          t,
          x,
          A,
          Y,
          $,
          lt,
          f,
          s
        );
        return;
      case "select":
        et = x = A = F = null;
        for (f in a)
          if (Y = a[f], a.hasOwnProperty(f) && Y != null)
            switch (f) {
              case "value":
                break;
              case "multiple":
                et = Y;
              default:
                l.hasOwnProperty(f) || ue(
                  t,
                  e,
                  f,
                  null,
                  l,
                  Y
                );
            }
        for (s in l)
          if (f = l[s], Y = a[s], l.hasOwnProperty(s) && (f != null || Y != null))
            switch (s) {
              case "value":
                f !== Y && (ee = !0), F = f;
                break;
              case "defaultValue":
                f !== Y && (ee = !0), A = f;
                break;
              case "multiple":
                f !== Y && (ee = !0), x = f;
              default:
                f !== Y && ue(
                  t,
                  e,
                  s,
                  f,
                  l,
                  Y
                );
            }
        e = A, a = x, l = et, F != null ? Zl(t, !!a, F, !1) : !!l != !!a && (e != null ? Zl(t, !!a, e, !0) : Zl(t, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        et = F = null;
        for (A in a)
          if (s = a[A], a.hasOwnProperty(A) && s != null && !l.hasOwnProperty(A))
            switch (A) {
              case "value":
                break;
              case "children":
                break;
              default:
                ue(t, e, A, null, l, s);
            }
        for (x in l)
          if (s = l[x], f = a[x], l.hasOwnProperty(x) && (s != null || f != null))
            switch (x) {
              case "value":
                s !== f && (ee = !0), F = s;
                break;
              case "defaultValue":
                s !== f && (ee = !0), et = s;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(o(91));
                break;
              default:
                s !== f && ue(t, e, x, s, l, f);
            }
        P1(t, F, et);
        return;
      case "option":
        for (var _t in a)
          F = a[_t], a.hasOwnProperty(_t) && F != null && !l.hasOwnProperty(_t) && (_t === "selected" ? t.selected = !1 : ue(
            t,
            e,
            _t,
            null,
            l,
            F
          ));
        for (Y in l)
          F = l[Y], et = a[Y], l.hasOwnProperty(Y) && F !== et && (F != null || et != null) && (Y === "selected" ? (F !== et && (ee = !0), t.selected = F && typeof F != "function" && typeof F != "symbol") : ue(
            t,
            e,
            Y,
            F,
            l,
            et
          ));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var Mt in a)
          F = a[Mt], a.hasOwnProperty(Mt) && F != null && !l.hasOwnProperty(Mt) && ue(t, e, Mt, null, l, F);
        for ($ in l)
          if (F = l[$], et = a[$], l.hasOwnProperty($) && F !== et && (F != null || et != null))
            switch ($) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (F != null)
                  throw Error(o(137, e));
                break;
              default:
                ue(
                  t,
                  e,
                  $,
                  F,
                  l,
                  et
                );
            }
        return;
      default:
        if (s0(e)) {
          for (var qt in a)
            F = a[qt], a.hasOwnProperty(qt) && F !== void 0 && !l.hasOwnProperty(qt) && oh(
              t,
              e,
              qt,
              void 0,
              l,
              F
            );
          for (lt in l)
            F = l[lt], et = a[lt], !l.hasOwnProperty(lt) || F === et || F === void 0 && et === void 0 || oh(
              t,
              e,
              lt,
              F,
              l,
              et
            );
          return;
        }
    }
    for (var Q in a)
      F = a[Q], a.hasOwnProperty(Q) && F != null && !l.hasOwnProperty(Q) && ue(t, e, Q, null, l, F);
    for (ft in l)
      F = l[ft], et = a[ft], !l.hasOwnProperty(ft) || F === et || F == null && et == null || ue(t, e, ft, F, l, et);
  }
  function r2(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function Pb() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
        var s = a[l], f = s.transferSize, x = s.initiatorType, A = s.duration;
        if (f && A && r2(x)) {
          for (x = 0, A = s.responseEnd, l += 1; l < a.length; l++) {
            var Y = a[l], $ = Y.startTime;
            if ($ > A) break;
            var lt = Y.transferSize, ft = Y.initiatorType;
            lt && r2(ft) && (Y = Y.responseEnd, x += lt * (Y < A ? 1 : (A - $) / (Y - $)));
          }
          if (--l, e += 8 * (f + x) / (s.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var uh = null, sh = null;
  function tu(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function o2(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function u2(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function s2(t, e, a, l) {
    return a = tu(
      a
    ).createElement(t), a[Le] = l, a[We] = e, $e(a, t, e), Re(a), a;
  }
  function ch(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var fh = null;
  function Jb() {
    var t = window.event;
    return t && t.type === "popstate" ? t === fh ? !1 : (fh = t, !0) : (fh = null, !1);
  }
  var dh = typeof setTimeout == "function" ? setTimeout : void 0, Wb = typeof clearTimeout == "function" ? clearTimeout : void 0, c2 = typeof Promise == "function" ? Promise : void 0, f2 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : dh, t6 = typeof queueMicrotask == "function" ? queueMicrotask : typeof c2 < "u" ? function(t) {
    return c2.resolve(null).then(t).catch(e6);
  } : dh;
  function e6(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function bi(t) {
    return t === "head";
  }
  function d2(t, e) {
    var a = e, l = 0;
    do {
      var s = a.nextSibling;
      if (t.removeChild(a), s && s.nodeType === 8)
        if (a = s.data, a === "/$" || a === "/&") {
          if (l === 0) {
            t.removeChild(s), Rr(e);
            return;
          }
          l--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          l++;
        else if (a === "html")
          _h(
            t.ownerDocument.documentElement
          );
        else if (a === "head") {
          a = t.ownerDocument.head, _h(a);
          for (var f = a.firstChild; f; ) {
            var x = f.nextSibling, A = f.nodeName;
            f[Ii] || A === "SCRIPT" || A === "STYLE" || A === "LINK" && f.rel.toLowerCase() === "stylesheet" || a.removeChild(f), f = x;
          }
        } else
          a === "body" && _h(t.ownerDocument.body);
      a = s;
    } while (a);
    Rr(e);
  }
  function h2(t, e) {
    var a = t;
    t = 0;
    do {
      var l = a.nextSibling;
      if (a.nodeType === 1 ? e ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (e ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), l && l.nodeType === 8)
        if (a = l.data, a === "/$") {
          if (t === 0) break;
          t--;
        } else
          a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || t++;
      a = l;
    } while (a);
  }
  function m2(t, e, a) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, a != null && (t.style.viewTransitionClass = a), a = getComputedStyle(t), a.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var l = 1;
      else
        for (var s = l = 0; s < e.length; s++) {
          var f = e[s];
          0 < f.width && 0 < f.height && l++;
        }
      l === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + a.paddingTop, t.marginBottom = "-" + a.paddingBottom);
    }
  }
  function g2(t, e) {
    t = t.style, e = e.style;
    var a = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), a = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (a = e.display, t.display = a == null || typeof a == "boolean" ? "" : a, a = e.margin, a != null ? t.margin = a : (a = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = a == null || typeof a == "boolean" ? "" : a, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function n6(t, e, a) {
    return a = a.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= a.innerHeight && t.left <= a.innerWidth
    };
  }
  function hh(t) {
    var e = t.getBoundingClientRect(), a = getComputedStyle(t);
    return n6(e, a, t);
  }
  function a6(t) {
    return t.documentElement.clientHeight;
  }
  function i6(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function l6(t, e, a, l, s, f, x, A, Y) {
    var $ = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var lt = $.startViewTransition({
        update: function() {
          var F = $.defaultView, et = F.navigation && F.navigation.transition, _t = $.fonts.status;
          l();
          var Mt = [];
          if (_t === "loaded" && (a6($), $.fonts.status === "loading" && Mt.push($.fonts.ready)), _t = Mt.length, t !== null)
            for (var qt = t.suspenseyImages, Q = 0, I = 0; I < qt.length; I++) {
              var J = qt[I];
              if (!J.complete) {
                var ct = J.getBoundingClientRect();
                if (0 < ct.bottom && 0 < ct.right && ct.top < F.innerHeight && ct.left < F.innerWidth) {
                  if (Q += L2(J), Q > _c) {
                    Mt.length = _t;
                    break;
                  }
                  J = new Promise(
                    i6.bind(J)
                  ), Mt.push(J);
                }
              }
            }
          if (0 < Mt.length)
            return F = Promise.race([
              Promise.all(Mt),
              new Promise(function(wt) {
                return setTimeout(wt, 500);
              })
            ]).then(s, s), (et ? Promise.allSettled([et.finished, F]) : F).then(f, f);
          if (s(), et)
            return et.finished.then(
              f,
              f
            );
          f();
        },
        types: a
      });
      $.__reactViewTransition = lt;
      var ft = [];
      return lt.ready.then(
        function() {
          for (var F = $.documentElement.getAnimations({
            subtree: !0
          }), et = 0; et < F.length; et++) {
            var _t = F[et], Mt = _t.effect, qt = Mt.pseudoElement;
            if (qt != null && qt.startsWith("::view-transition")) {
              ft.push(_t), _t = Mt.getKeyframes();
              for (var Q = qt = void 0, I = !0, J = 0; J < _t.length; J++) {
                var ct = _t[J], wt = ct.width;
                if (qt === void 0) qt = wt;
                else if (qt !== wt) {
                  I = !1;
                  break;
                }
                if (wt = ct.height, Q === void 0) Q = wt;
                else if (Q !== wt) {
                  I = !1;
                  break;
                }
                delete ct.width, delete ct.height, ct.transform === "none" && delete ct.transform;
              }
              I && qt !== void 0 && Q !== void 0 && (Mt.setKeyframes(_t), I = getComputedStyle(
                Mt.target,
                Mt.pseudoElement
              ), I.width !== qt || I.height !== Q) && (I = _t[0], I.width = qt, I.height = Q, I = _t[_t.length - 1], I.width = qt, I.height = Q, Mt.setKeyframes(_t));
            }
          }
          x();
        },
        function(F) {
          $.__reactViewTransition === lt && ($.__reactViewTransition = null);
          try {
            typeof F == "object" && F !== null && F.name === "InvalidStateError" && (F.message === "View transition was skipped because document visibility state is hidden." || F.message === "Skipping view transition because document visibility state has become hidden." || F.message === "Skipping view transition because viewport size changed." || F.message === "Transition was aborted because of invalid state") && (F = null), F !== null && Y(F);
          } finally {
            l(), s(), x();
          }
        }
      ), lt.finished.finally(function() {
        for (var F = 0; F < ft.length; F++)
          ft[F].cancel();
        $.__reactViewTransition === lt && ($.__reactViewTransition = null), A();
      }), lt;
    } catch {
      return l(), s(), x(), null;
    }
  }
  function fl(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  fl.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : C({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, fl.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, a = t.getAnimations({ subtree: !0 }), l = [], s = 0; s < a.length; s++) {
      var f = a[s].effect;
      f !== null && f.target === t && f.pseudoElement === e && l.push(a[s]);
    }
    return l;
  }, fl.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function p2(t) {
    return {
      name: t,
      group: new fl("group", t),
      imagePair: new fl("image-pair", t),
      old: new fl("old", t),
      new: new fl("new", t)
    };
  }
  function Mn(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Mn.prototype.addEventListener = function(t, e, a) {
    var l = null, s = null;
    if (!(a != null && typeof a != "boolean" && (l = a.signal || null, l !== null && l.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var f = this._eventListeners;
      if (v2(f, t, e, a) === -1) {
        var x = this, A = e;
        a != null && typeof a != "boolean" && a.once === !0 && (A = function(Y) {
          x.removeEventListener(
            t,
            e,
            a
          ), typeof e == "function" ? e.call(this, Y) : e.handleEvent(Y);
        }), l !== null && (s = x.removeEventListener.bind(
          x,
          t,
          e,
          a
        ), l.addEventListener("abort", s, { once: !0 }), s = l.removeEventListener.bind(l, "abort", s)), l = Er(a), f.push({
          type: t,
          listener: e,
          optionsOrUseCapture: a,
          attachedListener: A,
          cleanup: s
        }), y(
          this._fragmentFiber.child,
          !1,
          r6,
          t,
          A,
          l
        );
      }
      this._eventListeners = f;
    }
  };
  function r6(t, e, a, l) {
    return S(t).addEventListener(
      e,
      a,
      l
    ), !1;
  }
  Mn.prototype.removeEventListener = function(t, e, a) {
    var l = this._eventListeners;
    if (l !== null && (e = v2(
      l,
      t,
      e,
      a
    ), e !== -1)) {
      var s = l[e];
      a = s.attachedListener;
      var f = s.cleanup;
      s = Er(s.optionsOrUseCapture), y(
        this._fragmentFiber.child,
        !1,
        o6,
        t,
        a,
        s
      ), l.splice(e, 1), f !== null && f();
    }
  };
  function o6(t, e, a, l) {
    return S(t).removeEventListener(
      e,
      a,
      l
    ), !1;
  }
  function Er(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function y2(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function v2(t, e, a, l) {
    if (t.length === 0) return -1;
    l = y2(l);
    for (var s = 0; s < t.length; s++) {
      var f = t[s];
      if (f.type === e && f.listener === a && y2(f.optionsOrUseCapture) === l)
        return s;
    }
    return -1;
  }
  Mn.prototype.dispatchEvent = function(t) {
    var e = v(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = S(e);
    var a = this._eventListeners;
    if (a !== null && 0 < a.length || !t.bubbles) {
      var l = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (a)
        for (var s = 0; s < a.length; s++) {
          var f = a[s];
          l.addEventListener(
            f.type,
            f.attachedListener,
            Er(f.optionsOrUseCapture)
          );
        }
      if (e.appendChild(l), t = l.dispatchEvent(t), a)
        for (s = 0; s < a.length; s++)
          f = a[s], l.removeEventListener(
            f.type,
            f.attachedListener,
            Er(f.optionsOrUseCapture)
          );
      return e.removeChild(l), t;
    }
    return e.dispatchEvent(t);
  }, Mn.prototype.focus = function(t) {
    y(
      this._fragmentFiber.child,
      !0,
      x2,
      t,
      void 0,
      void 0
    );
  };
  function x2(t, e) {
    return t.tag === 6 ? !1 : (t = S(t), x6(t, e));
  }
  Mn.prototype.focusLast = function(t) {
    var e = [];
    y(
      this._fragmentFiber.child,
      !0,
      mh,
      e,
      void 0,
      void 0
    );
    for (var a = e.length - 1; 0 <= a && !x2(e[a], t); a--) ;
  };
  function mh(t, e) {
    return e.push(t), !1;
  }
  Mn.prototype.blur = function() {
    var t = v(
      this._fragmentFiber
    );
    t !== null && (t = S(t), t = tu(t).activeElement, t !== null && y(
      this._fragmentFiber.child,
      !1,
      u6,
      t,
      void 0,
      void 0
    ));
  };
  function u6(t, e) {
    return t.tag === 6 ? !1 : (t = S(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Mn.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), y(
      this._fragmentFiber.child,
      !1,
      s6,
      t,
      void 0,
      void 0
    );
  };
  function s6(t, e) {
    return t.tag === 6 || (t = S(t), e.observe(t)), !1;
  }
  Mn.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), y(
        this._fragmentFiber.child,
        !1,
        c6,
        t,
        void 0,
        void 0
      );
      for (var a = e = 0; a < Qn.length; a++) {
        var l = Qn[a];
        l.fragmentInstance === this && l.observer === t ? t.unobserve(l.instance) : Qn[e++] = l;
      }
      Qn.length = e;
    }
  };
  function c6(t, e) {
    return t.tag === 6 || (t = S(t), e.unobserve(t)), !1;
  }
  var Qn = [], gh = !1;
  function f6(t, e, a) {
    Qn.push({
      fragmentInstance: t,
      observer: e,
      instance: a
    }), gh || (gh = !0, _6(function() {
      gh = !1;
      var l = Qn;
      Qn = [];
      for (var s = 0; s < l.length; s++) {
        var f = l[s];
        f.observer.unobserve(f.instance);
      }
    }));
  }
  Mn.prototype.getClientRects = function() {
    var t = [];
    return y(
      this._fragmentFiber.child,
      !1,
      d6,
      t,
      void 0,
      void 0
    ), t;
  };
  function d6(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var a = t.ownerDocument.createRange();
      a.selectNodeContents(t), e.push.apply(e, a.getClientRects());
    } else
      t = S(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Mn.prototype.getRootNode = function(t) {
    var e = v(
      this._fragmentFiber
    );
    return e === null ? this : S(e).getRootNode(t);
  }, Mn.prototype.compareDocumentPosition = function(t) {
    var e = v(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var a = [];
    y(
      this._fragmentFiber.child,
      !1,
      mh,
      a,
      void 0,
      void 0
    );
    var l = S(e);
    if (a.length === 0) {
      if (a = l, _(this._fragmentFiber)) {
        t: {
          for (e = this._fragmentFiber.return; e !== null; ) {
            if (e.tag === 4) {
              e = e.stateNode.containerInfo;
              break t;
            }
            if (e.tag === 3 || e.tag === 5 || e.tag === 27)
              break;
            e = e.return;
          }
          e = null;
        }
        e != null && (a = e);
      }
      e = this._fragmentFiber;
      var s = l = a.compareDocumentPosition(t);
      return a === t ? s = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (a = b(e)[1], a === null ? s = Node.DOCUMENT_POSITION_PRECEDING : (t = S(a).compareDocumentPosition(
        t
      ), s = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), s |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = S(a[0]), s = S(a[a.length - 1]);
    var f = _(this._fragmentFiber) ? e.parentElement : l;
    if (f == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = f.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, f = f.compareDocumentPosition(s) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var x = e.compareDocumentPosition(t), A = s.compareDocumentPosition(t), Y = x & Node.DOCUMENT_POSITION_CONTAINED_BY || A & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return A = l && f && x & Node.DOCUMENT_POSITION_FOLLOWING && A & Node.DOCUMENT_POSITION_PRECEDING, e = l && e === t || f && s === t || Y || A ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && e === t || !f && s === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : x, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || h6(
      e,
      this._fragmentFiber,
      a[0],
      a[a.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function h6(t, e, a, l, s) {
    var f = Ta(s);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (a = !!f)
        t: {
          for (; f !== null; ) {
            if (f.tag === 7 && (f === e || f.alternate === e)) {
              a = !0;
              break t;
            }
            f = f.return;
          }
          a = !1;
        }
      return a;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (f === null)
        return f = s.ownerDocument, s === f || s === f.documentElement || s === f.body;
      t: {
        for (f = e, e = v(e); f !== null; ) {
          if (!(f.tag !== 5 && f.tag !== 3 && f.tag !== 27 || f !== e && f.alternate !== e)) {
            f = !0;
            break t;
          }
          f = f.return;
        }
        f = !1;
      }
      return f;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!f) && !(e = f === a) && (e = O(
      a,
      f,
      z
    ), e === null ? e = !1 : (y(
      e,
      !0,
      T,
      f,
      a
    ), f = E, E = null, e = f !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!f) && !(e = f === l) && (e = O(
      l,
      f,
      z
    ), e === null ? e = !1 : (y(
      e,
      !0,
      M,
      f,
      l
    ), f = E, R = E = null, e = f !== null)), e) : !1;
  }
  function _2(t, e) {
    var a = t.ownerDocument.createRange();
    a.selectNodeContents(t), t = a.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Mn.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(o(566));
    var e = [];
    y(
      this._fragmentFiber.child,
      !1,
      mh,
      e,
      void 0,
      void 0
    );
    var a = t !== !1;
    if (e.length === 0) {
      var l = b(
        this._fragmentFiber
      );
      if (l = a ? l[1] || l[0] || v(this._fragmentFiber) : l[0] || l[1], l === null) return;
      if (l.tag === 6) {
        t = S(l), _2(t, a);
        return;
      }
      if (l = S(l), l.nodeType !== 9) {
        if (l.nodeType === 11) {
          a = "host" in l ? l.host : null, a !== null && a.scrollIntoView(t);
          return;
        }
        l.scrollIntoView(t);
      }
    }
    for (l = a ? e.length - 1 : 0; l !== (a ? -1 : e.length); ) {
      var s = e[l];
      s.tag === 6 ? (s = S(s), _2(s, a)) : S(s).scrollIntoView(t), l += a ? -1 : 1;
    }
  };
  function m6(t, e) {
    return t = S(t), b2(t, e), !1;
  }
  function b2(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function w2(t, e) {
    var a = e._eventListeners;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var s = a[l];
        t.addEventListener(
          s.type,
          s.attachedListener,
          Er(s.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (a = e._observers, a !== null && a.forEach(function(f) {
      for (var x = 0, A = 0; A < Qn.length; A++) {
        var Y = Qn[A];
        (Y.fragmentInstance !== e || Y.observer !== f || Y.instance !== t) && (Qn[x++] = Y);
      }
      Qn.length = x, f.observe(t);
    }), b2(t, e));
  }
  function g6(t, e) {
    var a = e._eventListeners;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var s = a[l];
        t.removeEventListener(
          s.type,
          s.attachedListener,
          Er(s.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (a = e._observers, a !== null && a.forEach(function(f) {
      typeof f.rootMargin == "string" ? f6(
        e,
        f,
        t
      ) : f.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function ph(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var a = e;
      switch (e = e.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          ph(a), Gl(a);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(a);
    }
  }
  function p6(t, e, a, l) {
    for (; t.nodeType === 1; ) {
      var s = a;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!l && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (l) {
        if (!t[Ii])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (f = t.getAttribute("rel"), f === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (f !== s.rel || t.getAttribute("href") !== (s.href == null || s.href === "" ? null : s.href) || t.getAttribute("crossorigin") !== (s.crossOrigin == null ? null : s.crossOrigin) || t.getAttribute("title") !== (s.title == null ? null : s.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (f = t.getAttribute("src"), (f !== (s.src == null ? null : s.src) || t.getAttribute("type") !== (s.type == null ? null : s.type) || t.getAttribute("crossorigin") !== (s.crossOrigin == null ? null : s.crossOrigin)) && f && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var f = s.name == null ? null : "" + s.name;
        if (s.type === "hidden" && t.getAttribute("name") === f)
          return t;
      } else return t;
      if (t = Un(t.nextSibling), t === null) break;
    }
    return null;
  }
  function y6(t, e, a) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !a || (t = Un(t.nextSibling), t === null)) return null;
    return t;
  }
  function S2(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Un(t.nextSibling), t === null)) return null;
    return t;
  }
  function yh(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function vh(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function v6(t, e) {
    var a = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || a.readyState !== "loading")
      e();
    else {
      var l = function() {
        e(), a.removeEventListener("DOMContentLoaded", l);
      };
      a.addEventListener("DOMContentLoaded", l), t._reactRetry = l;
    }
  }
  function Un(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F")
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var xh = null;
  function E2(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var a = t.data;
        if (a === "/$" || a === "/&") {
          if (e === 0)
            return Un(t.nextSibling);
          e--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function M2(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var a = t.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (e === 0) return t;
          e--;
        } else a !== "/$" && a !== "/&" || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function x6(t, e) {
    function a() {
      l = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var l = !1;
    try {
      t.ownerDocument.addEventListener("focus", a, !0), (t.focus || HTMLElement.prototype.focus).call(t, e);
    } finally {
      t.ownerDocument.removeEventListener("focus", a, !0);
    }
    return l;
  }
  function _6(t) {
    f2(function() {
      f2(function(e) {
        return t(e);
      });
    });
  }
  function T2(t, e, a) {
    switch (e = tu(a), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(o(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(o(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(o(454));
        return t;
      default:
        throw Error(o(451));
    }
  }
  function A2(t, e, a) {
    for (var l in a) {
      var s = a[l];
      a.hasOwnProperty(l) && s != null && ue(t, e, l, null, $b, s);
    }
    a.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === la && (t.onclick = null), Gl(t);
  }
  function _h(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Gl(t);
  }
  var jn = /* @__PURE__ */ new Map(), N2 = /* @__PURE__ */ new Set();
  function eu(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Va = ht.d;
  ht.d = {
    f: b6,
    r: w6,
    D: S6,
    C: E6,
    L: M6,
    m: T6,
    X: N6,
    S: A6,
    M: C6
  };
  function b6() {
    var t = Va.f(), e = fc();
    return t || e;
  }
  function w6(t) {
    var e = Wa(t);
    e !== null && e.tag === 5 && e.type === "form" ? Rp(e) : Va.r(t);
  }
  var Mr = typeof document > "u" ? null : document;
  function C2(t, e, a) {
    var l = Mr;
    if (l && typeof e == "string" && e) {
      var s = Rn(e);
      s = 'link[rel="' + t + '"][href="' + s + '"]', typeof a == "string" && (s += '[crossorigin="' + a + '"]'), N2.has(s) || (N2.add(s), t = { rel: t, crossOrigin: a, href: e }, l.querySelector(s) === null && (e = l.createElement("link"), $e(e, "link", t), Re(e), l.head.appendChild(e)));
    }
  }
  function S6(t) {
    Va.D(t), C2("dns-prefetch", t, null);
  }
  function E6(t, e) {
    Va.C(t, e), C2("preconnect", t, e);
  }
  function M6(t, e, a) {
    Va.L(t, e, a);
    var l = Mr;
    if (l && t && e) {
      var s = 'link[rel="preload"][as="' + Rn(e) + '"]';
      e === "image" && a && a.imageSrcSet ? (s += '[imagesrcset="' + Rn(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (s += '[imagesizes="' + Rn(
        a.imageSizes
      ) + '"]')) : s += '[href="' + Rn(t) + '"]';
      var f = s;
      switch (e) {
        case "style":
          f = Tr(t);
          break;
        case "script":
          f = Ar(t);
      }
      if (!(jn.has(f) || (t = C(
        {
          rel: "preload",
          href: e === "image" && a && a.imageSrcSet ? void 0 : t,
          as: e
        },
        a
      ), jn.set(f, t), l.querySelector(s) !== null || e === "style" && l.querySelector(nu(f)) || e === "script" && l.querySelector(au(f))))) {
        var x = l.createElement("link");
        $e(x, "link", t), e === "style" && (x[Il] = !0, x.onload = x.onerror = function() {
          vo(x);
        }), Re(x), l.head.appendChild(x);
      }
    }
  }
  function T6(t, e) {
    Va.m(t, e);
    var a = Mr;
    if (a && t) {
      var l = e && typeof e.as == "string" ? e.as : "script", s = 'link[rel="modulepreload"][as="' + Rn(l) + '"][href="' + Rn(t) + '"]', f = s;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          f = Ar(t);
      }
      if (!jn.has(f) && (t = C({ rel: "modulepreload", href: t }, e), jn.set(f, t), a.querySelector(s) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(au(f)))
              return;
        }
        l = a.createElement("link"), $e(l, "link", t), Re(l), a.head.appendChild(l);
      }
    }
  }
  function A6(t, e, a) {
    Va.S(t, e, a);
    var l = Mr;
    if (l && t) {
      var s = Aa(l).hoistableStyles, f = Tr(t);
      e = e || "default";
      var x = s.get(f);
      if (!x) {
        var A = { loading: 0, preload: null };
        if (x = l.querySelector(
          nu(f)
        ))
          A.loading = 5;
        else {
          t = C(
            { rel: "stylesheet", href: t, "data-precedence": e },
            a
          ), (a = jn.get(f)) && bh(t, a);
          var Y = x = l.createElement("link");
          Re(Y), $e(Y, "link", t), Y._p = new Promise(function($, lt) {
            Y.onload = $, Y.onerror = lt;
          }), Y.addEventListener("load", function() {
            A.loading |= 1;
          }), Y.addEventListener("error", function() {
            A.loading |= 2;
          }), A.loading |= 4, vc(x, e, l);
        }
        x = {
          type: "stylesheet",
          instance: x,
          count: 1,
          state: A
        }, s.set(f, x);
      }
    }
  }
  function N6(t, e) {
    Va.X(t, e);
    var a = Mr;
    if (a && t) {
      var l = Aa(a).hoistableScripts, s = Ar(t), f = l.get(s);
      f || (f = a.querySelector(au(s)), f || (t = C({ src: t, async: !0 }, e), (e = jn.get(s)) && wh(t, e), f = a.createElement("script"), Re(f), $e(f, "link", t), a.head.appendChild(f)), f = {
        type: "script",
        instance: f,
        count: 1,
        state: null
      }, l.set(s, f));
    }
  }
  function C6(t, e) {
    Va.M(t, e);
    var a = Mr;
    if (a && t) {
      var l = Aa(a).hoistableScripts, s = Ar(t), f = l.get(s);
      f || (f = a.querySelector(au(s)), f || (t = C({ src: t, async: !0, type: "module" }, e), (e = jn.get(s)) && wh(t, e), f = a.createElement("script"), Re(f), $e(f, "link", t), a.head.appendChild(f)), f = {
        type: "script",
        instance: f,
        count: 1,
        state: null
      }, l.set(s, f));
    }
  }
  function R2(t, e, a, l) {
    var s = (s = ye.current) ? eu(s) : null;
    if (!s) throw Error(o(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (a = Tr(a.href), e = Aa(
          s
        ).hoistableStyles, l = e.get(a), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          t = Tr(a.href);
          var f = Aa(
            s
          ).hoistableStyles, x = f.get(t);
          if (x || (s = s.ownerDocument || s, x = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, f.set(t, x), (f = s.querySelector(
            nu(t)
          )) ? f._p || (x.instance = f, x.state.loading = 5) : (f = jn.get(t), f || (f = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, jn.set(t, f)), R6(
            s,
            t,
            f,
            x.state
          ))), e && l === null)
            throw Error(o(528, ""));
          return x;
        }
        if (e && l !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return e = a.async, a = a.src, typeof a == "string" && e && typeof e != "function" && typeof e != "symbol" ? (a = Ar(a), e = Aa(
          s
        ).hoistableScripts, l = e.get(a), l || (l = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, t));
    }
  }
  function Tr(t) {
    return 'href="' + Rn(t) + '"';
  }
  function nu(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function z2(t) {
    return C({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function R6(t, e, a, l) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[Il] !== !0) {
        l.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[Il] = !0, e.onload = e.onerror = vo.bind(null, e), $e(e, "link", a), Re(e), t.head.appendChild(e);
    l.preload = e, e.addEventListener("load", function() {
      return l.loading |= 1;
    }), e.addEventListener("error", function() {
      return l.loading |= 2;
    });
  }
  function Ar(t) {
    return '[src="' + Rn(t) + '"]';
  }
  function au(t) {
    return "script[async]" + t;
  }
  function D2(t, e, a) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var l = t.querySelector(
            'style[data-href~="' + Rn(a.href) + '"]'
          );
          if (l)
            return e.instance = l, Re(l), l;
          var s = C({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return l = (t.ownerDocument || t).createElement(
            "style"
          ), Re(l), $e(l, "style", s), vc(l, a.precedence, t), e.instance = l;
        case "stylesheet":
          s = Tr(a.href);
          var f = t.querySelector(
            nu(s)
          );
          if (f)
            return e.state.loading |= 4, e.instance = f, Re(f), f;
          l = z2(a), (s = jn.get(s)) && bh(l, s), f = (t.ownerDocument || t).createElement("link"), Re(f);
          var x = f;
          return x._p = new Promise(function(A, Y) {
            x.onload = A, x.onerror = Y;
          }), $e(f, "link", l), e.state.loading |= 4, vc(f, a.precedence, t), e.instance = f;
        case "script":
          return f = Ar(a.src), (s = t.querySelector(
            au(f)
          )) ? (e.instance = s, Re(s), s) : (l = a, (s = jn.get(f)) && (l = C({}, a), wh(l, s)), t = t.ownerDocument || t, s = t.createElement("script"), Re(s), $e(s, "link", l), t.head.appendChild(s), e.instance = s);
        case "void":
          return null;
        default:
          throw Error(o(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (l = e.instance, e.state.loading |= 4, vc(l, a.precedence, t));
    return e.instance;
  }
  function vc(t, e, a) {
    for (var l = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), s = l.length ? l[l.length - 1] : null, f = s, x = 0; x < l.length; x++) {
      var A = l[x];
      if (A.dataset.precedence === e) f = A;
      else if (f !== s) break;
    }
    f ? f.parentNode.insertBefore(t, f.nextSibling) : (e = a.nodeType === 9 ? a.head : a, e.insertBefore(t, e.firstChild));
  }
  function bh(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function wh(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var xc = null;
  function O2(t, e, a) {
    if (xc === null) {
      var l = /* @__PURE__ */ new Map(), s = xc = /* @__PURE__ */ new Map();
      s.set(a, l);
    } else
      s = xc, l = s.get(a), l || (l = /* @__PURE__ */ new Map(), s.set(a, l));
    if (l.has(t)) return l;
    for (l.set(t, null), a = a.getElementsByTagName(t), s = 0; s < a.length; s++) {
      var f = a[s];
      if (!(f[Ii] || f[Le] || t === "link" && f.getAttribute("rel") === "stylesheet") && f.namespaceURI !== "http://www.w3.org/2000/svg") {
        var x = f.getAttribute(e) || "";
        x = t + x;
        var A = l.get(x);
        A ? A.push(f) : l.set(x, [f]);
      }
    }
    return l;
  }
  function Sh(t, e, a) {
    t = t.ownerDocument || t, t.head.insertBefore(
      a,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function z6(t, e, a) {
    if (a === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
          break;
        return !0;
      case "link":
        if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
          break;
        return e.rel === "stylesheet" ? (t = e.disabled, typeof e.precedence == "string" && t == null) : !0;
      case "script":
        if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
          return !0;
    }
    return !1;
  }
  function B2(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function H2(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function L2(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function U2(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += L2(e), t.suspenseyImages.push(e)), t = B6.bind(t), e.decode().then(t, t));
  }
  function D6(t, e, a, l) {
    if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var s = Tr(l.href), f = e.querySelector(
          nu(s)
        );
        if (f) {
          e = f._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = iu.bind(t), e.then(t, t)), a.state.loading |= 4, a.instance = f, Re(f);
          return;
        }
        f = e.ownerDocument || e, l = z2(l), (s = jn.get(s)) && bh(l, s), f = f.createElement("link"), Re(f);
        var x = f;
        x._p = new Promise(function(A, Y) {
          x.onload = A, x.onerror = Y;
        }), $e(f, "link", l), a.instance = f;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(a, e), (e = a.state.preload) && (a.state.loading & 3) === 0 && (t.count++, a = iu.bind(t), e.addEventListener("load", a), e.addEventListener("error", a));
    }
  }
  var _c = 0;
  function O6(t, e) {
    return t.stylesheets && t.count === 0 && wc(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(a) {
      var l = setTimeout(function() {
        if (t.stylesheets && wc(t, t.stylesheets), t.unsuspend) {
          var f = t.unsuspend;
          t.unsuspend = null, f();
        }
      }, 6e4 + e);
      0 < t.imgBytes && _c === 0 && (_c = 62500 * Pb());
      var s = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && wc(t, t.stylesheets), t.unsuspend)) {
            var f = t.unsuspend;
            t.unsuspend = null, f();
          }
        },
        (t.imgBytes > _c ? 50 : 800) + e
      );
      return t.unsuspend = a, function() {
        t.unsuspend = null, clearTimeout(l), clearTimeout(s);
      };
    } : null;
  }
  function j2(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) wc(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function iu() {
    this.count--, j2(this);
  }
  function B6() {
    this.imgCount--, j2(this);
  }
  var bc = null;
  function wc(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, bc = /* @__PURE__ */ new Map(), e.forEach(H6, t), bc = null, iu.call(t));
  }
  function H6(t, e) {
    if (!(e.state.loading & 4)) {
      var a = bc.get(t);
      if (a) var l = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), bc.set(t, a);
        for (var s = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), f = 0; f < s.length; f++) {
          var x = s[f];
          (x.nodeName === "LINK" || x.getAttribute("media") !== "not all") && (a.set(x.dataset.precedence, x), l = x);
        }
        l && a.set(null, l);
      }
      s = e.instance, x = s.getAttribute("data-precedence"), f = a.get(x) || l, f === l && a.set(null, s), a.set(x, s), this.count++, l = iu.bind(this), s.addEventListener("load", l), s.addEventListener("error", l), f ? f.parentNode.insertBefore(s, f.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(s, t.firstChild)), e.state.loading |= 4;
    }
  }
  var Nr = {
    $$typeof: q,
    Provider: null,
    Consumer: null,
    _currentValue: St,
    _currentValue2: St,
    _threadCount: 0
  };
  function L6(t, e, a, l, s, f, x, A, Y) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = po(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = po(0), this.hiddenUpdates = po(null), this.identifierPrefix = l, this.onUncaughtError = s, this.onCaughtError = f, this.onRecoverableError = x, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = Y, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Y2(t, e, a, l, s, f, x, A, Y, $, lt, ft) {
    return t = new L6(
      t,
      e,
      a,
      x,
      Y,
      $,
      lt,
      ft,
      A
    ), e = 1, f === !0 && (e |= 24), f = fn(3, null, null, e), t.current = f, f.stateNode = t, e = j0(), e.refCount++, t.pooledCache = e, e.refCount++, f.memoizedState = {
      element: l,
      isDehydrated: a,
      cache: e
    }, q0(f), t;
  }
  function X2(t) {
    return t ? (t = tr, t) : tr;
  }
  function V2(t, e, a, l, s, f) {
    s = X2(s), l.context === null ? l.context = s : l.pendingContext = s, l = si(e), l.payload = { element: a }, f = f === void 0 ? null : f, f !== null && (l.callback = f), a = ci(t, l, e), a !== null && (gn(a, t, e), Ho(a, t, e));
  }
  function q2(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var a = t.retryLane;
      t.retryLane = a !== 0 && a < e ? a : e;
    }
  }
  function Eh(t, e) {
    q2(t, e), (t = t.alternate) && q2(t, e);
  }
  function k2(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Qi(t, 67108864);
      e !== null && gn(e, t, 67108864), Eh(t, 67108864);
    }
  }
  function I2(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = En();
      e = kl(e);
      var a = Qi(t, e);
      a !== null && gn(a, t, e), Eh(t, e);
    }
  }
  var Cr = !0;
  function U6(t, e, a, l) {
    var s = dt.T;
    dt.T = null;
    var f = ht.p;
    try {
      ht.p = 2, Mh(t, e, a, l);
    } finally {
      ht.p = f, dt.T = s;
    }
  }
  function j6(t, e, a, l) {
    var s = dt.T;
    dt.T = null;
    var f = ht.p;
    try {
      ht.p = 8, Mh(t, e, a, l);
    } finally {
      ht.p = f, dt.T = s;
    }
  }
  function Mh(t, e, a, l) {
    if (Cr) {
      var s = Th(l);
      if (s === null)
        rh(
          t,
          e,
          l,
          Sc,
          a
        ), Z2(t, l);
      else if (X6(
        s,
        t,
        e,
        a,
        l
      ))
        l.stopPropagation();
      else if (Z2(t, l), e & 4 && -1 < Y6.indexOf(t)) {
        for (; s !== null; ) {
          var f = Wa(s);
          if (f !== null)
            switch (f.tag) {
              case 3:
                if (f = f.stateNode, f.current.memoizedState.isDehydrated) {
                  var x = Ma(f.pendingLanes);
                  if (x !== 0) {
                    var A = f;
                    for (A.pendingLanes |= 2, A.entangledLanes |= 2; x; ) {
                      var Y = 1 << 31 - ln(x);
                      A.entanglements[1] |= Y, x &= ~Y;
                    }
                    ga(f), (ie & 6) === 0 && (uc = Kt() + 500, Po(0));
                  }
                }
                break;
              case 31:
              case 13:
                A = Qi(f, 2), A !== null && gn(A, f, 2), fc(), Eh(f, 2);
            }
          if (f = Th(l), f === null && rh(
            t,
            e,
            l,
            Sc,
            a
          ), f === s) break;
          s = f;
        }
        s !== null && l.stopPropagation();
      } else
        rh(
          t,
          e,
          l,
          null,
          a
        );
    }
  }
  function Th(t) {
    return t = f0(t), Ah(t);
  }
  var Sc = null;
  function Ah(t) {
    if (Sc = null, t = Ta(t), t !== null) {
      var e = c(t);
      if (e === null) t = null;
      else {
        var a = e.tag;
        if (a === 13) {
          if (t = d(e), t !== null) return t;
          t = null;
        } else if (a === 31) {
          if (t = h(e), t !== null) return t;
          t = null;
        } else if (a === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return Sc = t, null;
  }
  function G2(t) {
    switch (t) {
      case "beforetoggle":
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
      case "seeked":
      case "submit":
      case "toggle":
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
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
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
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (_e()) {
          case Cn:
            return 2;
          case Ul:
            return 8;
          case jl:
          case Pf:
            return 32;
          case Pu:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Nh = !1, wi = null, Si = null, Ei = null, lu = /* @__PURE__ */ new Map(), ru = /* @__PURE__ */ new Map(), Mi = [], Y6 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Z2(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        wi = null;
        break;
      case "dragenter":
      case "dragleave":
        Si = null;
        break;
      case "mouseover":
      case "mouseout":
        Ei = null;
        break;
      case "pointerover":
      case "pointerout":
        lu.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        ru.delete(e.pointerId);
    }
  }
  function ou(t, e, a, l, s, f) {
    return t === null || t.nativeEvent !== f ? (t = {
      blockedOn: e,
      domEventName: a,
      eventSystemFlags: l,
      nativeEvent: f,
      targetContainers: [s]
    }, e !== null && (e = Wa(e), e !== null && k2(e)), t) : (t.eventSystemFlags |= l, e = t.targetContainers, s !== null && e.indexOf(s) === -1 && e.push(s), t);
  }
  function X6(t, e, a, l, s) {
    switch (e) {
      case "focusin":
        return wi = ou(
          wi,
          t,
          e,
          a,
          l,
          s
        ), !0;
      case "dragenter":
        return Si = ou(
          Si,
          t,
          e,
          a,
          l,
          s
        ), !0;
      case "mouseover":
        return Ei = ou(
          Ei,
          t,
          e,
          a,
          l,
          s
        ), !0;
      case "pointerover":
        var f = s.pointerId;
        return lu.set(
          f,
          ou(
            lu.get(f) || null,
            t,
            e,
            a,
            l,
            s
          )
        ), !0;
      case "gotpointercapture":
        return f = s.pointerId, ru.set(
          f,
          ou(
            ru.get(f) || null,
            t,
            e,
            a,
            l,
            s
          )
        ), !0;
    }
    return !1;
  }
  function F2(t) {
    var e = Ta(t.target);
    if (e !== null) {
      var a = c(e);
      if (a !== null) {
        if (e = a.tag, e === 13) {
          if (e = d(a), e !== null) {
            t.blockedOn = e, as(t.priority, function() {
              I2(a);
            });
            return;
          }
        } else if (e === 31) {
          if (e = h(a), e !== null) {
            t.blockedOn = e, as(t.priority, function() {
              I2(a);
            });
            return;
          }
        } else if (e === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Ec(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var a = Th(t.nativeEvent);
      if (a === null) {
        a = t.nativeEvent;
        var l = new a.constructor(
          a.type,
          a
        );
        c0 = l, a.target.dispatchEvent(l), c0 = null;
      } else
        return e = Wa(a), e !== null && k2(e), t.blockedOn = a, !1;
      e.shift();
    }
    return !0;
  }
  function Q2(t, e, a) {
    Ec(t) && a.delete(e);
  }
  function V6() {
    Nh = !1, wi !== null && Ec(wi) && (wi = null), Si !== null && Ec(Si) && (Si = null), Ei !== null && Ec(Ei) && (Ei = null), lu.forEach(Q2), ru.forEach(Q2);
  }
  function Mc(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Nh || (Nh = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      V6
    )));
  }
  var Tc = null;
  function $2(t) {
    Tc !== t && (Tc = t, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        Tc === t && (Tc = null);
        for (var e = 0; e < t.length; e += 3) {
          var a = t[e], l = t[e + 1], s = t[e + 2];
          if (typeof l != "function") {
            if (Ah(l || a) === null)
              continue;
            break;
          }
          var f = Wa(a);
          f !== null && (t.splice(e, 3), e -= 3, sd(
            f,
            {
              pending: !0,
              data: s,
              method: a.method,
              action: l
            },
            l,
            s
          ));
        }
      }
    ));
  }
  function Rr(t) {
    function e(Y) {
      return Mc(Y, t);
    }
    wi !== null && Mc(wi, t), Si !== null && Mc(Si, t), Ei !== null && Mc(Ei, t), lu.forEach(e), ru.forEach(e);
    for (var a = 0; a < Mi.length; a++) {
      var l = Mi[a];
      l.blockedOn === t && (l.blockedOn = null);
    }
    for (; 0 < Mi.length && (a = Mi[0], a.blockedOn === null); )
      F2(a), a.blockedOn === null && Mi.shift();
    if (a = (t.ownerDocument || t).$$reactFormReplay, a != null)
      for (l = 0; l < a.length; l += 3) {
        var s = a[l], f = a[l + 1], x = s[We] || null;
        if (typeof f == "function")
          x || $2(a);
        else if (x) {
          var A = null;
          if (f && f.hasAttribute("formAction")) {
            if (s = f, x = f[We] || null)
              A = x.formAction;
            else if (Ah(s) !== null) continue;
          } else A = x.action;
          typeof A == "function" ? a[l + 1] = A : (a.splice(l, 3), l -= 3), $2(a);
        }
      }
  }
  function K2() {
    function t(f) {
      f.canIntercept && f.info === "react-transition" && f.intercept({
        handler: function() {
          return new Promise(function(x) {
            return s = x;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      s !== null && (s(), s = null), l || setTimeout(a, 20);
    }
    function a() {
      if (!l && !navigation.transition) {
        var f = navigation.currentEntry;
        f && f.url != null && navigation.navigate(f.url, {
          state: f.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var l = !1, s = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(a, 100), function() {
        l = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), s !== null && (s(), s = null);
      };
    }
  }
  function Ch(t) {
    this._internalRoot = t;
  }
  Ac.prototype.render = Ch.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(o(409));
    var a = e.current, l = En();
    V2(a, l, t, e, null, null);
  }, Ac.prototype.unmount = Ch.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      V2(t.current, 2, null, t, null, null), fc(), e[Ja] = null;
    }
  };
  function Ac(t) {
    this._internalRoot = t;
  }
  Ac.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = ns();
      t = { blockedOn: null, target: t, priority: e };
      for (var a = 0; a < Mi.length && e !== 0 && e < Mi[a].priority; a++) ;
      Mi.splice(a, 0, t), a === 0 && F2(t);
    }
  };
  var P2 = i.version;
  if (P2 !== "19.3.1")
    throw Error(
      o(
        527,
        P2,
        "19.3.1"
      )
    );
  ht.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(o(188)) : (t = Object.keys(t).join(","), Error(o(268, t)));
    return t = g(e), t = t !== null ? p(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var q6 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: dt,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Nc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Nc.isDisabled && Nc.supportsFiber)
      try {
        Vi = Nc.inject(
          q6
        ), an = Nc;
      } catch {
      }
  }
  return su.createRoot = function(t, e) {
    if (!u(t)) throw Error(o(299));
    var a = !1, l = "", s = Xp, f = Vp, x = qp;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (l = e.identifierPrefix), e.onUncaughtError !== void 0 && (s = e.onUncaughtError), e.onCaughtError !== void 0 && (f = e.onCaughtError), e.onRecoverableError !== void 0 && (x = e.onRecoverableError)), e = Y2(
      t,
      1,
      !1,
      null,
      null,
      a,
      l,
      null,
      s,
      f,
      x,
      K2
    ), t[Ja] = e.current, lh(t), new Ch(e);
  }, su.hydrateRoot = function(t, e, a) {
    if (!u(t)) throw Error(o(299));
    var l = !1, s = "", f = Xp, x = Vp, A = qp, Y = null;
    return a != null && (a.unstable_strictMode === !0 && (l = !0), a.identifierPrefix !== void 0 && (s = a.identifierPrefix), a.onUncaughtError !== void 0 && (f = a.onUncaughtError), a.onCaughtError !== void 0 && (x = a.onCaughtError), a.onRecoverableError !== void 0 && (A = a.onRecoverableError), a.formState !== void 0 && (Y = a.formState)), e = Y2(
      t,
      1,
      !0,
      e,
      a ?? null,
      l,
      s,
      Y,
      f,
      x,
      A,
      K2
    ), e.context = X2(null), a = e.current, l = En(), l = kl(l), s = si(l), s.callback = null, ci(a, s, l), a = l, e.current.lanes = a, ki(e, a), ga(e), t[Ja] = e.current, lh(t), new Ac(e);
  }, su.version = "19.3.1", su;
}
var ov;
function P6() {
  if (ov) return zh.exports;
  ov = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (i) {
        console.error(i);
      }
  }
  return n(), zh.exports = K6(), zh.exports;
}
var J6 = P6(), at = Iu();
const W6 = /* @__PURE__ */ g3(at);
function He(n) {
  if (typeof n == "string" || typeof n == "number") return "" + n;
  let i = "";
  if (Array.isArray(n))
    for (let r = 0, o; r < n.length; r++)
      (o = He(n[r])) !== "" && (i += (i && " ") + o);
  else
    for (let r in n)
      n[r] && (i += (i && " ") + r);
  return i;
}
var tw = { value: () => {
} };
function Df() {
  for (var n = 0, i = arguments.length, r = {}, o; n < i; ++n) {
    if (!(o = arguments[n] + "") || o in r || /[\s.]/.test(o)) throw new Error("illegal type: " + o);
    r[o] = [];
  }
  return new Zc(r);
}
function Zc(n) {
  this._ = n;
}
function ew(n, i) {
  return n.trim().split(/^|\s+/).map(function(r) {
    var o = "", u = r.indexOf(".");
    if (u >= 0 && (o = r.slice(u + 1), r = r.slice(0, u)), r && !i.hasOwnProperty(r)) throw new Error("unknown type: " + r);
    return { type: r, name: o };
  });
}
Zc.prototype = Df.prototype = {
  constructor: Zc,
  on: function(n, i) {
    var r = this._, o = ew(n + "", r), u, c = -1, d = o.length;
    if (arguments.length < 2) {
      for (; ++c < d; ) if ((u = (n = o[c]).type) && (u = nw(r[u], n.name))) return u;
      return;
    }
    if (i != null && typeof i != "function") throw new Error("invalid callback: " + i);
    for (; ++c < d; )
      if (u = (n = o[c]).type) r[u] = uv(r[u], n.name, i);
      else if (i == null) for (u in r) r[u] = uv(r[u], n.name, null);
    return this;
  },
  copy: function() {
    var n = {}, i = this._;
    for (var r in i) n[r] = i[r].slice();
    return new Zc(n);
  },
  call: function(n, i) {
    if ((u = arguments.length - 2) > 0) for (var r = new Array(u), o = 0, u, c; o < u; ++o) r[o] = arguments[o + 2];
    if (!this._.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    for (c = this._[n], o = 0, u = c.length; o < u; ++o) c[o].value.apply(i, r);
  },
  apply: function(n, i, r) {
    if (!this._.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    for (var o = this._[n], u = 0, c = o.length; u < c; ++u) o[u].value.apply(i, r);
  }
};
function nw(n, i) {
  for (var r = 0, o = n.length, u; r < o; ++r)
    if ((u = n[r]).name === i)
      return u.value;
}
function uv(n, i, r) {
  for (var o = 0, u = n.length; o < u; ++o)
    if (n[o].name === i) {
      n[o] = tw, n = n.slice(0, o).concat(n.slice(o + 1));
      break;
    }
  return r != null && n.push({ name: i, value: r }), n;
}
var wm = "http://www.w3.org/1999/xhtml", sv = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: wm,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function Of(n) {
  var i = n += "", r = i.indexOf(":");
  return r >= 0 && (i = n.slice(0, r)) !== "xmlns" && (n = n.slice(r + 1)), sv.hasOwnProperty(i) ? { space: sv[i], local: n } : n;
}
function aw(n) {
  return function() {
    var i = this.ownerDocument, r = this.namespaceURI;
    return r === wm && i.documentElement.namespaceURI === wm ? i.createElement(n) : i.createElementNS(r, n);
  };
}
function iw(n) {
  return function() {
    return this.ownerDocument.createElementNS(n.space, n.local);
  };
}
function y3(n) {
  var i = Of(n);
  return (i.local ? iw : aw)(i);
}
function lw() {
}
function u1(n) {
  return n == null ? lw : function() {
    return this.querySelector(n);
  };
}
function rw(n) {
  typeof n != "function" && (n = u1(n));
  for (var i = this._groups, r = i.length, o = new Array(r), u = 0; u < r; ++u)
    for (var c = i[u], d = c.length, h = o[u] = new Array(d), m, g, p = 0; p < d; ++p)
      (m = c[p]) && (g = n.call(m, m.__data__, p, c)) && ("__data__" in m && (g.__data__ = m.__data__), h[p] = g);
  return new Nn(o, this._parents);
}
function ow(n) {
  return n == null ? [] : Array.isArray(n) ? n : Array.from(n);
}
function uw() {
  return [];
}
function v3(n) {
  return n == null ? uw : function() {
    return this.querySelectorAll(n);
  };
}
function sw(n) {
  return function() {
    return ow(n.apply(this, arguments));
  };
}
function cw(n) {
  typeof n == "function" ? n = sw(n) : n = v3(n);
  for (var i = this._groups, r = i.length, o = [], u = [], c = 0; c < r; ++c)
    for (var d = i[c], h = d.length, m, g = 0; g < h; ++g)
      (m = d[g]) && (o.push(n.call(m, m.__data__, g, d)), u.push(m));
  return new Nn(o, u);
}
function x3(n) {
  return function() {
    return this.matches(n);
  };
}
function _3(n) {
  return function(i) {
    return i.matches(n);
  };
}
var fw = Array.prototype.find;
function dw(n) {
  return function() {
    return fw.call(this.children, n);
  };
}
function hw() {
  return this.firstElementChild;
}
function mw(n) {
  return this.select(n == null ? hw : dw(typeof n == "function" ? n : _3(n)));
}
var gw = Array.prototype.filter;
function pw() {
  return Array.from(this.children);
}
function yw(n) {
  return function() {
    return gw.call(this.children, n);
  };
}
function vw(n) {
  return this.selectAll(n == null ? pw : yw(typeof n == "function" ? n : _3(n)));
}
function xw(n) {
  typeof n != "function" && (n = x3(n));
  for (var i = this._groups, r = i.length, o = new Array(r), u = 0; u < r; ++u)
    for (var c = i[u], d = c.length, h = o[u] = [], m, g = 0; g < d; ++g)
      (m = c[g]) && n.call(m, m.__data__, g, c) && h.push(m);
  return new Nn(o, this._parents);
}
function b3(n) {
  return new Array(n.length);
}
function _w() {
  return new Nn(this._enter || this._groups.map(b3), this._parents);
}
function uf(n, i) {
  this.ownerDocument = n.ownerDocument, this.namespaceURI = n.namespaceURI, this._next = null, this._parent = n, this.__data__ = i;
}
uf.prototype = {
  constructor: uf,
  appendChild: function(n) {
    return this._parent.insertBefore(n, this._next);
  },
  insertBefore: function(n, i) {
    return this._parent.insertBefore(n, i);
  },
  querySelector: function(n) {
    return this._parent.querySelector(n);
  },
  querySelectorAll: function(n) {
    return this._parent.querySelectorAll(n);
  }
};
function bw(n) {
  return function() {
    return n;
  };
}
function ww(n, i, r, o, u, c) {
  for (var d = 0, h, m = i.length, g = c.length; d < g; ++d)
    (h = i[d]) ? (h.__data__ = c[d], o[d] = h) : r[d] = new uf(n, c[d]);
  for (; d < m; ++d)
    (h = i[d]) && (u[d] = h);
}
function Sw(n, i, r, o, u, c, d) {
  var h, m, g = /* @__PURE__ */ new Map(), p = i.length, y = c.length, v = new Array(p), _;
  for (h = 0; h < p; ++h)
    (m = i[h]) && (v[h] = _ = d.call(m, m.__data__, h, i) + "", g.has(_) ? u[h] = m : g.set(_, m));
  for (h = 0; h < y; ++h)
    _ = d.call(n, c[h], h, c) + "", (m = g.get(_)) ? (o[h] = m, m.__data__ = c[h], g.delete(_)) : r[h] = new uf(n, c[h]);
  for (h = 0; h < p; ++h)
    (m = i[h]) && g.get(v[h]) === m && (u[h] = m);
}
function Ew(n) {
  return n.__data__;
}
function Mw(n, i) {
  if (!arguments.length) return Array.from(this, Ew);
  var r = i ? Sw : ww, o = this._parents, u = this._groups;
  typeof n != "function" && (n = bw(n));
  for (var c = u.length, d = new Array(c), h = new Array(c), m = new Array(c), g = 0; g < c; ++g) {
    var p = o[g], y = u[g], v = y.length, _ = Tw(n.call(p, p && p.__data__, g, o)), b = _.length, w = h[g] = new Array(b), S = d[g] = new Array(b), E = m[g] = new Array(v);
    r(p, y, w, S, E, _, i);
    for (var R = 0, T = 0, M, z; R < b; ++R)
      if (M = w[R]) {
        for (R >= T && (T = R + 1); !(z = S[T]) && ++T < b; ) ;
        M._next = z || null;
      }
  }
  return d = new Nn(d, o), d._enter = h, d._exit = m, d;
}
function Tw(n) {
  return typeof n == "object" && "length" in n ? n : Array.from(n);
}
function Aw() {
  return new Nn(this._exit || this._groups.map(b3), this._parents);
}
function Nw(n, i, r) {
  var o = this.enter(), u = this, c = this.exit();
  return typeof n == "function" ? (o = n(o), o && (o = o.selection())) : o = o.append(n + ""), i != null && (u = i(u), u && (u = u.selection())), r == null ? c.remove() : r(c), o && u ? o.merge(u).order() : u;
}
function Cw(n) {
  for (var i = n.selection ? n.selection() : n, r = this._groups, o = i._groups, u = r.length, c = o.length, d = Math.min(u, c), h = new Array(u), m = 0; m < d; ++m)
    for (var g = r[m], p = o[m], y = g.length, v = h[m] = new Array(y), _, b = 0; b < y; ++b)
      (_ = g[b] || p[b]) && (v[b] = _);
  for (; m < u; ++m)
    h[m] = r[m];
  return new Nn(h, this._parents);
}
function Rw() {
  for (var n = this._groups, i = -1, r = n.length; ++i < r; )
    for (var o = n[i], u = o.length - 1, c = o[u], d; --u >= 0; )
      (d = o[u]) && (c && d.compareDocumentPosition(c) ^ 4 && c.parentNode.insertBefore(d, c), c = d);
  return this;
}
function zw(n) {
  n || (n = Dw);
  function i(y, v) {
    return y && v ? n(y.__data__, v.__data__) : !y - !v;
  }
  for (var r = this._groups, o = r.length, u = new Array(o), c = 0; c < o; ++c) {
    for (var d = r[c], h = d.length, m = u[c] = new Array(h), g, p = 0; p < h; ++p)
      (g = d[p]) && (m[p] = g);
    m.sort(i);
  }
  return new Nn(u, this._parents).order();
}
function Dw(n, i) {
  return n < i ? -1 : n > i ? 1 : n >= i ? 0 : NaN;
}
function Ow() {
  var n = arguments[0];
  return arguments[0] = this, n.apply(null, arguments), this;
}
function Bw() {
  return Array.from(this);
}
function Hw() {
  for (var n = this._groups, i = 0, r = n.length; i < r; ++i)
    for (var o = n[i], u = 0, c = o.length; u < c; ++u) {
      var d = o[u];
      if (d) return d;
    }
  return null;
}
function Lw() {
  let n = 0;
  for (const i of this) ++n;
  return n;
}
function Uw() {
  return !this.node();
}
function jw(n) {
  for (var i = this._groups, r = 0, o = i.length; r < o; ++r)
    for (var u = i[r], c = 0, d = u.length, h; c < d; ++c)
      (h = u[c]) && n.call(h, h.__data__, c, u);
  return this;
}
function Yw(n) {
  return function() {
    this.removeAttribute(n);
  };
}
function Xw(n) {
  return function() {
    this.removeAttributeNS(n.space, n.local);
  };
}
function Vw(n, i) {
  return function() {
    this.setAttribute(n, i);
  };
}
function qw(n, i) {
  return function() {
    this.setAttributeNS(n.space, n.local, i);
  };
}
function kw(n, i) {
  return function() {
    var r = i.apply(this, arguments);
    r == null ? this.removeAttribute(n) : this.setAttribute(n, r);
  };
}
function Iw(n, i) {
  return function() {
    var r = i.apply(this, arguments);
    r == null ? this.removeAttributeNS(n.space, n.local) : this.setAttributeNS(n.space, n.local, r);
  };
}
function Gw(n, i) {
  var r = Of(n);
  if (arguments.length < 2) {
    var o = this.node();
    return r.local ? o.getAttributeNS(r.space, r.local) : o.getAttribute(r);
  }
  return this.each((i == null ? r.local ? Xw : Yw : typeof i == "function" ? r.local ? Iw : kw : r.local ? qw : Vw)(r, i));
}
function w3(n) {
  return n.ownerDocument && n.ownerDocument.defaultView || n.document && n || n.defaultView;
}
function Zw(n) {
  return function() {
    this.style.removeProperty(n);
  };
}
function Fw(n, i, r) {
  return function() {
    this.style.setProperty(n, i, r);
  };
}
function Qw(n, i, r) {
  return function() {
    var o = i.apply(this, arguments);
    o == null ? this.style.removeProperty(n) : this.style.setProperty(n, o, r);
  };
}
function $w(n, i, r) {
  return arguments.length > 1 ? this.each((i == null ? Zw : typeof i == "function" ? Qw : Fw)(n, i, r ?? "")) : Wr(this.node(), n);
}
function Wr(n, i) {
  return n.style.getPropertyValue(i) || w3(n).getComputedStyle(n, null).getPropertyValue(i);
}
function Kw(n) {
  return function() {
    delete this[n];
  };
}
function Pw(n, i) {
  return function() {
    this[n] = i;
  };
}
function Jw(n, i) {
  return function() {
    var r = i.apply(this, arguments);
    r == null ? delete this[n] : this[n] = r;
  };
}
function Ww(n, i) {
  return arguments.length > 1 ? this.each((i == null ? Kw : typeof i == "function" ? Jw : Pw)(n, i)) : this.node()[n];
}
function S3(n) {
  return n.trim().split(/^|\s+/);
}
function s1(n) {
  return n.classList || new E3(n);
}
function E3(n) {
  this._node = n, this._names = S3(n.getAttribute("class") || "");
}
E3.prototype = {
  add: function(n) {
    var i = this._names.indexOf(n);
    i < 0 && (this._names.push(n), this._node.setAttribute("class", this._names.join(" ")));
  },
  remove: function(n) {
    var i = this._names.indexOf(n);
    i >= 0 && (this._names.splice(i, 1), this._node.setAttribute("class", this._names.join(" ")));
  },
  contains: function(n) {
    return this._names.indexOf(n) >= 0;
  }
};
function M3(n, i) {
  for (var r = s1(n), o = -1, u = i.length; ++o < u; ) r.add(i[o]);
}
function T3(n, i) {
  for (var r = s1(n), o = -1, u = i.length; ++o < u; ) r.remove(i[o]);
}
function t9(n) {
  return function() {
    M3(this, n);
  };
}
function e9(n) {
  return function() {
    T3(this, n);
  };
}
function n9(n, i) {
  return function() {
    (i.apply(this, arguments) ? M3 : T3)(this, n);
  };
}
function a9(n, i) {
  var r = S3(n + "");
  if (arguments.length < 2) {
    for (var o = s1(this.node()), u = -1, c = r.length; ++u < c; ) if (!o.contains(r[u])) return !1;
    return !0;
  }
  return this.each((typeof i == "function" ? n9 : i ? t9 : e9)(r, i));
}
function i9() {
  this.textContent = "";
}
function l9(n) {
  return function() {
    this.textContent = n;
  };
}
function r9(n) {
  return function() {
    var i = n.apply(this, arguments);
    this.textContent = i ?? "";
  };
}
function o9(n) {
  return arguments.length ? this.each(n == null ? i9 : (typeof n == "function" ? r9 : l9)(n)) : this.node().textContent;
}
function u9() {
  this.innerHTML = "";
}
function s9(n) {
  return function() {
    this.innerHTML = n;
  };
}
function c9(n) {
  return function() {
    var i = n.apply(this, arguments);
    this.innerHTML = i ?? "";
  };
}
function f9(n) {
  return arguments.length ? this.each(n == null ? u9 : (typeof n == "function" ? c9 : s9)(n)) : this.node().innerHTML;
}
function d9() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function h9() {
  return this.each(d9);
}
function m9() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function g9() {
  return this.each(m9);
}
function p9(n) {
  var i = typeof n == "function" ? n : y3(n);
  return this.select(function() {
    return this.appendChild(i.apply(this, arguments));
  });
}
function y9() {
  return null;
}
function v9(n, i) {
  var r = typeof n == "function" ? n : y3(n), o = i == null ? y9 : typeof i == "function" ? i : u1(i);
  return this.select(function() {
    return this.insertBefore(r.apply(this, arguments), o.apply(this, arguments) || null);
  });
}
function x9() {
  var n = this.parentNode;
  n && n.removeChild(this);
}
function _9() {
  return this.each(x9);
}
function b9() {
  var n = this.cloneNode(!1), i = this.parentNode;
  return i ? i.insertBefore(n, this.nextSibling) : n;
}
function w9() {
  var n = this.cloneNode(!0), i = this.parentNode;
  return i ? i.insertBefore(n, this.nextSibling) : n;
}
function S9(n) {
  return this.select(n ? w9 : b9);
}
function E9(n) {
  return arguments.length ? this.property("__data__", n) : this.node().__data__;
}
function M9(n) {
  return function(i) {
    n.call(this, i, this.__data__);
  };
}
function T9(n) {
  return n.trim().split(/^|\s+/).map(function(i) {
    var r = "", o = i.indexOf(".");
    return o >= 0 && (r = i.slice(o + 1), i = i.slice(0, o)), { type: i, name: r };
  });
}
function A9(n) {
  return function() {
    var i = this.__on;
    if (i) {
      for (var r = 0, o = -1, u = i.length, c; r < u; ++r)
        c = i[r], (!n.type || c.type === n.type) && c.name === n.name ? this.removeEventListener(c.type, c.listener, c.options) : i[++o] = c;
      ++o ? i.length = o : delete this.__on;
    }
  };
}
function N9(n, i, r) {
  return function() {
    var o = this.__on, u, c = M9(i);
    if (o) {
      for (var d = 0, h = o.length; d < h; ++d)
        if ((u = o[d]).type === n.type && u.name === n.name) {
          this.removeEventListener(u.type, u.listener, u.options), this.addEventListener(u.type, u.listener = c, u.options = r), u.value = i;
          return;
        }
    }
    this.addEventListener(n.type, c, r), u = { type: n.type, name: n.name, value: i, listener: c, options: r }, o ? o.push(u) : this.__on = [u];
  };
}
function C9(n, i, r) {
  var o = T9(n + ""), u, c = o.length, d;
  if (arguments.length < 2) {
    var h = this.node().__on;
    if (h) {
      for (var m = 0, g = h.length, p; m < g; ++m)
        for (u = 0, p = h[m]; u < c; ++u)
          if ((d = o[u]).type === p.type && d.name === p.name)
            return p.value;
    }
    return;
  }
  for (h = i ? N9 : A9, u = 0; u < c; ++u) this.each(h(o[u], i, r));
  return this;
}
function A3(n, i, r) {
  var o = w3(n), u = o.CustomEvent;
  typeof u == "function" ? u = new u(i, r) : (u = o.document.createEvent("Event"), r ? (u.initEvent(i, r.bubbles, r.cancelable), u.detail = r.detail) : u.initEvent(i, !1, !1)), n.dispatchEvent(u);
}
function R9(n, i) {
  return function() {
    return A3(this, n, i);
  };
}
function z9(n, i) {
  return function() {
    return A3(this, n, i.apply(this, arguments));
  };
}
function D9(n, i) {
  return this.each((typeof i == "function" ? z9 : R9)(n, i));
}
function* O9() {
  for (var n = this._groups, i = 0, r = n.length; i < r; ++i)
    for (var o = n[i], u = 0, c = o.length, d; u < c; ++u)
      (d = o[u]) && (yield d);
}
var N3 = [null];
function Nn(n, i) {
  this._groups = n, this._parents = i;
}
function Gu() {
  return new Nn([[document.documentElement]], N3);
}
function B9() {
  return this;
}
Nn.prototype = Gu.prototype = {
  constructor: Nn,
  select: rw,
  selectAll: cw,
  selectChild: mw,
  selectChildren: vw,
  filter: xw,
  data: Mw,
  enter: _w,
  exit: Aw,
  join: Nw,
  merge: Cw,
  selection: B9,
  order: Rw,
  sort: zw,
  call: Ow,
  nodes: Bw,
  node: Hw,
  size: Lw,
  empty: Uw,
  each: jw,
  attr: Gw,
  style: $w,
  property: Ww,
  classed: a9,
  text: o9,
  html: f9,
  raise: h9,
  lower: g9,
  append: p9,
  insert: v9,
  remove: _9,
  clone: S9,
  datum: E9,
  on: C9,
  dispatch: D9,
  [Symbol.iterator]: O9
};
function An(n) {
  return typeof n == "string" ? new Nn([[document.querySelector(n)]], [document.documentElement]) : new Nn([[n]], N3);
}
var H9 = 0;
function cv() {
  this._ = "@" + (++H9).toString(36);
}
cv.prototype = {
  constructor: cv,
  get: function(n) {
    for (var i = this._; !(i in n); ) if (!(n = n.parentNode)) return;
    return n[i];
  },
  set: function(n, i) {
    return n[this._] = i;
  },
  remove: function(n) {
    return this._ in n && delete n[this._];
  },
  toString: function() {
    return this._;
  }
};
function L9(n) {
  let i;
  for (; i = n.sourceEvent; ) n = i;
  return n;
}
function Kn(n, i) {
  if (n = L9(n), i === void 0 && (i = n.currentTarget), i) {
    var r = i.ownerSVGElement || i;
    if (r.createSVGPoint) {
      var o = r.createSVGPoint();
      return o.x = n.clientX, o.y = n.clientY, o = o.matrixTransform(i.getScreenCTM().inverse()), [o.x, o.y];
    }
    if (i.getBoundingClientRect) {
      var u = i.getBoundingClientRect();
      return [n.clientX - u.left - i.clientLeft, n.clientY - u.top - i.clientTop];
    }
  }
  return [n.pageX, n.pageY];
}
const U9 = { passive: !1 }, Ru = { capture: !0, passive: !1 };
function Lh(n) {
  n.stopImmediatePropagation();
}
function Ir(n) {
  n.preventDefault(), n.stopImmediatePropagation();
}
function C3(n) {
  var i = n.document.documentElement, r = An(n).on("dragstart.drag", Ir, Ru);
  "onselectstart" in i ? r.on("selectstart.drag", Ir, Ru) : (i.__noselect = i.style.MozUserSelect, i.style.MozUserSelect = "none");
}
function R3(n, i) {
  var r = n.document.documentElement, o = An(n).on("dragstart.drag", null);
  i && (o.on("click.drag", Ir, Ru), setTimeout(function() {
    o.on("click.drag", null);
  }, 0)), "onselectstart" in r ? o.on("selectstart.drag", null) : (r.style.MozUserSelect = r.__noselect, delete r.__noselect);
}
var Cc = (n) => () => n;
function Sm(n, {
  sourceEvent: i,
  subject: r,
  target: o,
  identifier: u,
  active: c,
  x: d,
  y: h,
  dx: m,
  dy: g,
  dispatch: p
}) {
  Object.defineProperties(this, {
    type: { value: n, enumerable: !0, configurable: !0 },
    sourceEvent: { value: i, enumerable: !0, configurable: !0 },
    subject: { value: r, enumerable: !0, configurable: !0 },
    target: { value: o, enumerable: !0, configurable: !0 },
    identifier: { value: u, enumerable: !0, configurable: !0 },
    active: { value: c, enumerable: !0, configurable: !0 },
    x: { value: d, enumerable: !0, configurable: !0 },
    y: { value: h, enumerable: !0, configurable: !0 },
    dx: { value: m, enumerable: !0, configurable: !0 },
    dy: { value: g, enumerable: !0, configurable: !0 },
    _: { value: p }
  });
}
Sm.prototype.on = function() {
  var n = this._.on.apply(this._, arguments);
  return n === this._ ? this : n;
};
function j9(n) {
  return !n.ctrlKey && !n.button;
}
function Y9() {
  return this.parentNode;
}
function X9(n, i) {
  return i ?? { x: n.x, y: n.y };
}
function V9() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function z3() {
  var n = j9, i = Y9, r = X9, o = V9, u = {}, c = Df("start", "drag", "end"), d = 0, h, m, g, p, y = 0;
  function v(M) {
    M.on("mousedown.drag", _).filter(o).on("touchstart.drag", S).on("touchmove.drag", E, U9).on("touchend.drag touchcancel.drag", R).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function _(M, z) {
    if (!(p || !n.call(this, M, z))) {
      var O = T(this, i.call(this, M, z), M, z, "mouse");
      O && (An(M.view).on("mousemove.drag", b, Ru).on("mouseup.drag", w, Ru), C3(M.view), Lh(M), g = !1, h = M.clientX, m = M.clientY, O("start", M));
    }
  }
  function b(M) {
    if (Ir(M), !g) {
      var z = M.clientX - h, O = M.clientY - m;
      g = z * z + O * O > y;
    }
    u.mouse("drag", M);
  }
  function w(M) {
    An(M.view).on("mousemove.drag mouseup.drag", null), R3(M.view, g), Ir(M), u.mouse("end", M);
  }
  function S(M, z) {
    if (n.call(this, M, z)) {
      var O = M.changedTouches, C = i.call(this, M, z), H = O.length, U, j;
      for (U = 0; U < H; ++U)
        (j = T(this, C, M, z, O[U].identifier, O[U])) && (Lh(M), j("start", M, O[U]));
    }
  }
  function E(M) {
    var z = M.changedTouches, O = z.length, C, H;
    for (C = 0; C < O; ++C)
      (H = u[z[C].identifier]) && (Ir(M), H("drag", M, z[C]));
  }
  function R(M) {
    var z = M.changedTouches, O = z.length, C, H;
    for (p && clearTimeout(p), p = setTimeout(function() {
      p = null;
    }, 500), C = 0; C < O; ++C)
      (H = u[z[C].identifier]) && (Lh(M), H("end", M, z[C]));
  }
  function T(M, z, O, C, H, U) {
    var j = c.copy(), X = Kn(U || O, z), K, P, D;
    if ((D = r.call(M, new Sm("beforestart", {
      sourceEvent: O,
      target: v,
      identifier: H,
      active: d,
      x: X[0],
      y: X[1],
      dx: 0,
      dy: 0,
      dispatch: j
    }), C)) != null)
      return K = D.x - X[0] || 0, P = D.y - X[1] || 0, function q(L, V, k) {
        var Z = X, W;
        switch (L) {
          case "start":
            u[H] = q, W = d++;
            break;
          case "end":
            delete u[H], --d;
          // falls through
          case "drag":
            X = Kn(k || V, z), W = d;
            break;
        }
        j.call(
          L,
          M,
          new Sm(L, {
            sourceEvent: V,
            subject: D,
            target: v,
            identifier: H,
            active: W,
            x: X[0] + K,
            y: X[1] + P,
            dx: X[0] - Z[0],
            dy: X[1] - Z[1],
            dispatch: j
          }),
          C
        );
      };
  }
  return v.filter = function(M) {
    return arguments.length ? (n = typeof M == "function" ? M : Cc(!!M), v) : n;
  }, v.container = function(M) {
    return arguments.length ? (i = typeof M == "function" ? M : Cc(M), v) : i;
  }, v.subject = function(M) {
    return arguments.length ? (r = typeof M == "function" ? M : Cc(M), v) : r;
  }, v.touchable = function(M) {
    return arguments.length ? (o = typeof M == "function" ? M : Cc(!!M), v) : o;
  }, v.on = function() {
    var M = c.on.apply(c, arguments);
    return M === c ? v : M;
  }, v.clickDistance = function(M) {
    return arguments.length ? (y = (M = +M) * M, v) : Math.sqrt(y);
  }, v;
}
function fo(n, i, r) {
  n.prototype = i.prototype = r, r.constructor = n;
}
function Zu(n, i) {
  var r = Object.create(n.prototype);
  for (var o in i) r[o] = i[o];
  return r;
}
function Yi() {
}
var Nl = 0.7, to = 1 / Nl, Gr = "\\s*([+-]?\\d+)\\s*", zu = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", _a = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", q9 = /^#([0-9a-f]{3,8})$/, k9 = new RegExp(`^rgb\\(${Gr},${Gr},${Gr}\\)$`), I9 = new RegExp(`^rgb\\(${_a},${_a},${_a}\\)$`), G9 = new RegExp(`^rgba\\(${Gr},${Gr},${Gr},${zu}\\)$`), Z9 = new RegExp(`^rgba\\(${_a},${_a},${_a},${zu}\\)$`), F9 = new RegExp(`^hsl\\(${zu},${_a},${_a}\\)$`), Q9 = new RegExp(`^hsla\\(${zu},${_a},${_a},${zu}\\)$`), fv = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
};
fo(Yi, Cl, {
  copy(n) {
    return Object.assign(new this.constructor(), this, n);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: dv,
  // Deprecated! Use color.formatHex.
  formatHex: dv,
  formatHex8: $9,
  formatHsl: K9,
  formatRgb: hv,
  toString: hv
});
function dv() {
  return this.rgb().formatHex();
}
function $9() {
  return this.rgb().formatHex8();
}
function K9() {
  return D3(this).formatHsl();
}
function hv() {
  return this.rgb().formatRgb();
}
function Cl(n) {
  var i, r;
  return n = (n + "").trim().toLowerCase(), (i = q9.exec(n)) ? (r = i[1].length, i = parseInt(i[1], 16), r === 6 ? mv(i) : r === 3 ? new ke(i >> 8 & 15 | i >> 4 & 240, i >> 4 & 15 | i & 240, (i & 15) << 4 | i & 15, 1) : r === 8 ? Rc(i >> 24 & 255, i >> 16 & 255, i >> 8 & 255, (i & 255) / 255) : r === 4 ? Rc(i >> 12 & 15 | i >> 8 & 240, i >> 8 & 15 | i >> 4 & 240, i >> 4 & 15 | i & 240, ((i & 15) << 4 | i & 15) / 255) : null) : (i = k9.exec(n)) ? new ke(i[1], i[2], i[3], 1) : (i = I9.exec(n)) ? new ke(i[1] * 255 / 100, i[2] * 255 / 100, i[3] * 255 / 100, 1) : (i = G9.exec(n)) ? Rc(i[1], i[2], i[3], i[4]) : (i = Z9.exec(n)) ? Rc(i[1] * 255 / 100, i[2] * 255 / 100, i[3] * 255 / 100, i[4]) : (i = F9.exec(n)) ? yv(i[1], i[2] / 100, i[3] / 100, 1) : (i = Q9.exec(n)) ? yv(i[1], i[2] / 100, i[3] / 100, i[4]) : fv.hasOwnProperty(n) ? mv(fv[n]) : n === "transparent" ? new ke(NaN, NaN, NaN, 0) : null;
}
function mv(n) {
  return new ke(n >> 16 & 255, n >> 8 & 255, n & 255, 1);
}
function Rc(n, i, r, o) {
  return o <= 0 && (n = i = r = NaN), new ke(n, i, r, o);
}
function c1(n) {
  return n instanceof Yi || (n = Cl(n)), n ? (n = n.rgb(), new ke(n.r, n.g, n.b, n.opacity)) : new ke();
}
function Em(n, i, r, o) {
  return arguments.length === 1 ? c1(n) : new ke(n, i, r, o ?? 1);
}
function ke(n, i, r, o) {
  this.r = +n, this.g = +i, this.b = +r, this.opacity = +o;
}
fo(ke, Em, Zu(Yi, {
  brighter(n) {
    return n = n == null ? to : Math.pow(to, n), new ke(this.r * n, this.g * n, this.b * n, this.opacity);
  },
  darker(n) {
    return n = n == null ? Nl : Math.pow(Nl, n), new ke(this.r * n, this.g * n, this.b * n, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new ke(wl(this.r), wl(this.g), wl(this.b), sf(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: gv,
  // Deprecated! Use color.formatHex.
  formatHex: gv,
  formatHex8: P9,
  formatRgb: pv,
  toString: pv
}));
function gv() {
  return `#${_l(this.r)}${_l(this.g)}${_l(this.b)}`;
}
function P9() {
  return `#${_l(this.r)}${_l(this.g)}${_l(this.b)}${_l((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function pv() {
  const n = sf(this.opacity);
  return `${n === 1 ? "rgb(" : "rgba("}${wl(this.r)}, ${wl(this.g)}, ${wl(this.b)}${n === 1 ? ")" : `, ${n})`}`;
}
function sf(n) {
  return isNaN(n) ? 1 : Math.max(0, Math.min(1, n));
}
function wl(n) {
  return Math.max(0, Math.min(255, Math.round(n) || 0));
}
function _l(n) {
  return n = wl(n), (n < 16 ? "0" : "") + n.toString(16);
}
function yv(n, i, r, o) {
  return o <= 0 ? n = i = r = NaN : r <= 0 || r >= 1 ? n = i = NaN : i <= 0 && (n = NaN), new Jn(n, i, r, o);
}
function D3(n) {
  if (n instanceof Jn) return new Jn(n.h, n.s, n.l, n.opacity);
  if (n instanceof Yi || (n = Cl(n)), !n) return new Jn();
  if (n instanceof Jn) return n;
  n = n.rgb();
  var i = n.r / 255, r = n.g / 255, o = n.b / 255, u = Math.min(i, r, o), c = Math.max(i, r, o), d = NaN, h = c - u, m = (c + u) / 2;
  return h ? (i === c ? d = (r - o) / h + (r < o) * 6 : r === c ? d = (o - i) / h + 2 : d = (i - r) / h + 4, h /= m < 0.5 ? c + u : 2 - c - u, d *= 60) : h = m > 0 && m < 1 ? 0 : d, new Jn(d, h, m, n.opacity);
}
function J9(n, i, r, o) {
  return arguments.length === 1 ? D3(n) : new Jn(n, i, r, o ?? 1);
}
function Jn(n, i, r, o) {
  this.h = +n, this.s = +i, this.l = +r, this.opacity = +o;
}
fo(Jn, J9, Zu(Yi, {
  brighter(n) {
    return n = n == null ? to : Math.pow(to, n), new Jn(this.h, this.s, this.l * n, this.opacity);
  },
  darker(n) {
    return n = n == null ? Nl : Math.pow(Nl, n), new Jn(this.h, this.s, this.l * n, this.opacity);
  },
  rgb() {
    var n = this.h % 360 + (this.h < 0) * 360, i = isNaN(n) || isNaN(this.s) ? 0 : this.s, r = this.l, o = r + (r < 0.5 ? r : 1 - r) * i, u = 2 * r - o;
    return new ke(
      Uh(n >= 240 ? n - 240 : n + 120, u, o),
      Uh(n, u, o),
      Uh(n < 120 ? n + 240 : n - 120, u, o),
      this.opacity
    );
  },
  clamp() {
    return new Jn(vv(this.h), zc(this.s), zc(this.l), sf(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const n = sf(this.opacity);
    return `${n === 1 ? "hsl(" : "hsla("}${vv(this.h)}, ${zc(this.s) * 100}%, ${zc(this.l) * 100}%${n === 1 ? ")" : `, ${n})`}`;
  }
}));
function vv(n) {
  return n = (n || 0) % 360, n < 0 ? n + 360 : n;
}
function zc(n) {
  return Math.max(0, Math.min(1, n || 0));
}
function Uh(n, i, r) {
  return (n < 60 ? i + (r - i) * n / 60 : n < 180 ? r : n < 240 ? i + (r - i) * (240 - n) / 60 : i) * 255;
}
const O3 = Math.PI / 180, B3 = 180 / Math.PI, cf = 18, H3 = 0.96422, L3 = 1, U3 = 0.82521, j3 = 4 / 29, Zr = 6 / 29, Y3 = 3 * Zr * Zr, W9 = Zr * Zr * Zr;
function X3(n) {
  if (n instanceof ba) return new ba(n.l, n.a, n.b, n.opacity);
  if (n instanceof Ga) return V3(n);
  n instanceof ke || (n = c1(n));
  var i = Vh(n.r), r = Vh(n.g), o = Vh(n.b), u = jh((0.2225045 * i + 0.7168786 * r + 0.0606169 * o) / L3), c, d;
  return i === r && r === o ? c = d = u : (c = jh((0.4360747 * i + 0.3850649 * r + 0.1430804 * o) / H3), d = jh((0.0139322 * i + 0.0971045 * r + 0.7141733 * o) / U3)), new ba(116 * u - 16, 500 * (c - u), 200 * (u - d), n.opacity);
}
function tS(n, i, r, o) {
  return arguments.length === 1 ? X3(n) : new ba(n, i, r, o ?? 1);
}
function ba(n, i, r, o) {
  this.l = +n, this.a = +i, this.b = +r, this.opacity = +o;
}
fo(ba, tS, Zu(Yi, {
  brighter(n) {
    return new ba(this.l + cf * (n ?? 1), this.a, this.b, this.opacity);
  },
  darker(n) {
    return new ba(this.l - cf * (n ?? 1), this.a, this.b, this.opacity);
  },
  rgb() {
    var n = (this.l + 16) / 116, i = isNaN(this.a) ? n : n + this.a / 500, r = isNaN(this.b) ? n : n - this.b / 200;
    return i = H3 * Yh(i), n = L3 * Yh(n), r = U3 * Yh(r), new ke(
      Xh(3.1338561 * i - 1.6168667 * n - 0.4906146 * r),
      Xh(-0.9787684 * i + 1.9161415 * n + 0.033454 * r),
      Xh(0.0719453 * i - 0.2289914 * n + 1.4052427 * r),
      this.opacity
    );
  }
}));
function jh(n) {
  return n > W9 ? Math.pow(n, 1 / 3) : n / Y3 + j3;
}
function Yh(n) {
  return n > Zr ? n * n * n : Y3 * (n - j3);
}
function Xh(n) {
  return 255 * (n <= 31308e-7 ? 12.92 * n : 1.055 * Math.pow(n, 1 / 2.4) - 0.055);
}
function Vh(n) {
  return (n /= 255) <= 0.04045 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
}
function eS(n) {
  if (n instanceof Ga) return new Ga(n.h, n.c, n.l, n.opacity);
  if (n instanceof ba || (n = X3(n)), n.a === 0 && n.b === 0) return new Ga(NaN, 0 < n.l && n.l < 100 ? 0 : NaN, n.l, n.opacity);
  var i = Math.atan2(n.b, n.a) * B3;
  return new Ga(i < 0 ? i + 360 : i, Math.sqrt(n.a * n.a + n.b * n.b), n.l, n.opacity);
}
function nS(n, i, r, o) {
  return arguments.length === 1 ? eS(n) : new Ga(n, i, r, o ?? 1);
}
function Ga(n, i, r, o) {
  this.h = +n, this.c = +i, this.l = +r, this.opacity = +o;
}
function V3(n) {
  if (isNaN(n.h)) return new ba(n.l, 0, 0, n.opacity);
  var i = n.h * O3;
  return new ba(n.l, Math.cos(i) * n.c, Math.sin(i) * n.c, n.opacity);
}
fo(Ga, nS, Zu(Yi, {
  brighter(n) {
    return new Ga(this.h, this.c, this.l + cf * (n ?? 1), this.opacity);
  },
  darker(n) {
    return new Ga(this.h, this.c, this.l - cf * (n ?? 1), this.opacity);
  },
  rgb() {
    return V3(this).rgb();
  }
}));
var q3 = -0.14861, f1 = 1.78277, d1 = -0.29227, Bf = -0.90649, Du = 1.97294, xv = Du * Bf, _v = Du * f1, bv = f1 * d1 - Bf * q3;
function aS(n) {
  if (n instanceof Sl) return new Sl(n.h, n.s, n.l, n.opacity);
  n instanceof ke || (n = c1(n));
  var i = n.r / 255, r = n.g / 255, o = n.b / 255, u = (bv * o + xv * i - _v * r) / (bv + xv - _v), c = o - u, d = (Du * (r - u) - d1 * c) / Bf, h = Math.sqrt(d * d + c * c) / (Du * u * (1 - u)), m = h ? Math.atan2(d, c) * B3 - 120 : NaN;
  return new Sl(m < 0 ? m + 360 : m, h, u, n.opacity);
}
function Mm(n, i, r, o) {
  return arguments.length === 1 ? aS(n) : new Sl(n, i, r, o ?? 1);
}
function Sl(n, i, r, o) {
  this.h = +n, this.s = +i, this.l = +r, this.opacity = +o;
}
fo(Sl, Mm, Zu(Yi, {
  brighter(n) {
    return n = n == null ? to : Math.pow(to, n), new Sl(this.h, this.s, this.l * n, this.opacity);
  },
  darker(n) {
    return n = n == null ? Nl : Math.pow(Nl, n), new Sl(this.h, this.s, this.l * n, this.opacity);
  },
  rgb() {
    var n = isNaN(this.h) ? 0 : (this.h + 120) * O3, i = +this.l, r = isNaN(this.s) ? 0 : this.s * i * (1 - i), o = Math.cos(n), u = Math.sin(n);
    return new ke(
      255 * (i + r * (q3 * o + f1 * u)),
      255 * (i + r * (d1 * o + Bf * u)),
      255 * (i + r * (Du * o)),
      this.opacity
    );
  }
}));
var Hf = (n) => () => n;
function k3(n, i) {
  return function(r) {
    return n + r * i;
  };
}
function iS(n, i, r) {
  return n = Math.pow(n, r), i = Math.pow(i, r) - n, r = 1 / r, function(o) {
    return Math.pow(n + o * i, r);
  };
}
function lS(n, i) {
  var r = i - n;
  return r ? k3(n, r > 180 || r < -180 ? r - 360 * Math.round(r / 360) : r) : Hf(isNaN(n) ? i : n);
}
function rS(n) {
  return (n = +n) == 1 ? Fr : function(i, r) {
    return r - i ? iS(i, r, n) : Hf(isNaN(i) ? r : i);
  };
}
function Fr(n, i) {
  var r = i - n;
  return r ? k3(n, r) : Hf(isNaN(n) ? i : n);
}
var ff = (function n(i) {
  var r = rS(i);
  function o(u, c) {
    var d = r((u = Em(u)).r, (c = Em(c)).r), h = r(u.g, c.g), m = r(u.b, c.b), g = Fr(u.opacity, c.opacity);
    return function(p) {
      return u.r = d(p), u.g = h(p), u.b = m(p), u.opacity = g(p), u + "";
    };
  }
  return o.gamma = n, o;
})(1);
function oS(n, i) {
  i || (i = []);
  var r = n ? Math.min(i.length, n.length) : 0, o = i.slice(), u;
  return function(c) {
    for (u = 0; u < r; ++u) o[u] = n[u] * (1 - c) + i[u] * c;
    return o;
  };
}
function uS(n) {
  return ArrayBuffer.isView(n) && !(n instanceof DataView);
}
function sS(n, i) {
  var r = i ? i.length : 0, o = n ? Math.min(r, n.length) : 0, u = new Array(o), c = new Array(r), d;
  for (d = 0; d < o; ++d) u[d] = wu(n[d], i[d]);
  for (; d < r; ++d) c[d] = i[d];
  return function(h) {
    for (d = 0; d < o; ++d) c[d] = u[d](h);
    return c;
  };
}
function cS(n, i) {
  var r = /* @__PURE__ */ new Date();
  return n = +n, i = +i, function(o) {
    return r.setTime(n * (1 - o) + i * o), r;
  };
}
function xa(n, i) {
  return n = +n, i = +i, function(r) {
    return n * (1 - r) + i * r;
  };
}
function fS(n, i) {
  var r = {}, o = {}, u;
  (n === null || typeof n != "object") && (n = {}), (i === null || typeof i != "object") && (i = {});
  for (u in i)
    u in n ? r[u] = wu(n[u], i[u]) : o[u] = i[u];
  return function(c) {
    for (u in r) o[u] = r[u](c);
    return o;
  };
}
var Tm = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, qh = new RegExp(Tm.source, "g");
function dS(n) {
  return function() {
    return n;
  };
}
function hS(n) {
  return function(i) {
    return n(i) + "";
  };
}
function I3(n, i) {
  var r = Tm.lastIndex = qh.lastIndex = 0, o, u, c, d = -1, h = [], m = [];
  for (n = n + "", i = i + ""; (o = Tm.exec(n)) && (u = qh.exec(i)); )
    (c = u.index) > r && (c = i.slice(r, c), h[d] ? h[d] += c : h[++d] = c), (o = o[0]) === (u = u[0]) ? h[d] ? h[d] += u : h[++d] = u : (h[++d] = null, m.push({ i: d, x: xa(o, u) })), r = qh.lastIndex;
  return r < i.length && (c = i.slice(r), h[d] ? h[d] += c : h[++d] = c), h.length < 2 ? m[0] ? hS(m[0].x) : dS(i) : (i = m.length, function(g) {
    for (var p = 0, y; p < i; ++p) h[(y = m[p]).i] = y.x(g);
    return h.join("");
  });
}
function wu(n, i) {
  var r = typeof i, o;
  return i == null || r === "boolean" ? Hf(i) : (r === "number" ? xa : r === "string" ? (o = Cl(i)) ? (i = o, ff) : I3 : i instanceof Cl ? ff : i instanceof Date ? cS : uS(i) ? oS : Array.isArray(i) ? sS : typeof i.valueOf != "function" && typeof i.toString != "function" || isNaN(i) ? fS : xa)(n, i);
}
var wv = 180 / Math.PI, Am = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function G3(n, i, r, o, u, c) {
  var d, h, m;
  return (d = Math.sqrt(n * n + i * i)) && (n /= d, i /= d), (m = n * r + i * o) && (r -= n * m, o -= i * m), (h = Math.sqrt(r * r + o * o)) && (r /= h, o /= h, m /= h), n * o < i * r && (n = -n, i = -i, m = -m, d = -d), {
    translateX: u,
    translateY: c,
    rotate: Math.atan2(i, n) * wv,
    skewX: Math.atan(m) * wv,
    scaleX: d,
    scaleY: h
  };
}
var Dc;
function mS(n) {
  const i = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(n + "");
  return i.isIdentity ? Am : G3(i.a, i.b, i.c, i.d, i.e, i.f);
}
function gS(n) {
  return n == null || (Dc || (Dc = document.createElementNS("http://www.w3.org/2000/svg", "g")), Dc.setAttribute("transform", n), !(n = Dc.transform.baseVal.consolidate())) ? Am : (n = n.matrix, G3(n.a, n.b, n.c, n.d, n.e, n.f));
}
function Z3(n, i, r, o) {
  function u(g) {
    return g.length ? g.pop() + " " : "";
  }
  function c(g, p, y, v, _, b) {
    if (g !== y || p !== v) {
      var w = _.push("translate(", null, i, null, r);
      b.push({ i: w - 4, x: xa(g, y) }, { i: w - 2, x: xa(p, v) });
    } else (y || v) && _.push("translate(" + y + i + v + r);
  }
  function d(g, p, y, v) {
    g !== p ? (g - p > 180 ? p += 360 : p - g > 180 && (g += 360), v.push({ i: y.push(u(y) + "rotate(", null, o) - 2, x: xa(g, p) })) : p && y.push(u(y) + "rotate(" + p + o);
  }
  function h(g, p, y, v) {
    g !== p ? v.push({ i: y.push(u(y) + "skewX(", null, o) - 2, x: xa(g, p) }) : p && y.push(u(y) + "skewX(" + p + o);
  }
  function m(g, p, y, v, _, b) {
    if (g !== y || p !== v) {
      var w = _.push(u(_) + "scale(", null, ",", null, ")");
      b.push({ i: w - 4, x: xa(g, y) }, { i: w - 2, x: xa(p, v) });
    } else (y !== 1 || v !== 1) && _.push(u(_) + "scale(" + y + "," + v + ")");
  }
  return function(g, p) {
    var y = [], v = [];
    return g = n(g), p = n(p), c(g.translateX, g.translateY, p.translateX, p.translateY, y, v), d(g.rotate, p.rotate, y, v), h(g.skewX, p.skewX, y, v), m(g.scaleX, g.scaleY, p.scaleX, p.scaleY, y, v), g = p = null, function(_) {
      for (var b = -1, w = v.length, S; ++b < w; ) y[(S = v[b]).i] = S.x(_);
      return y.join("");
    };
  };
}
var pS = Z3(mS, "px, ", "px)", "deg)"), yS = Z3(gS, ", ", ")", ")"), vS = 1e-12;
function Sv(n) {
  return ((n = Math.exp(n)) + 1 / n) / 2;
}
function xS(n) {
  return ((n = Math.exp(n)) - 1 / n) / 2;
}
function _S(n) {
  return ((n = Math.exp(2 * n)) - 1) / (n + 1);
}
var Fc = (function n(i, r, o) {
  function u(c, d) {
    var h = c[0], m = c[1], g = c[2], p = d[0], y = d[1], v = d[2], _ = p - h, b = y - m, w = _ * _ + b * b, S, E;
    if (w < vS)
      E = Math.log(v / g) / i, S = function(C) {
        return [
          h + C * _,
          m + C * b,
          g * Math.exp(i * C * E)
        ];
      };
    else {
      var R = Math.sqrt(w), T = (v * v - g * g + o * w) / (2 * g * r * R), M = (v * v - g * g - o * w) / (2 * v * r * R), z = Math.log(Math.sqrt(T * T + 1) - T), O = Math.log(Math.sqrt(M * M + 1) - M);
      E = (O - z) / i, S = function(C) {
        var H = C * E, U = Sv(z), j = g / (r * R) * (U * _S(i * H + z) - xS(z));
        return [
          h + j * _,
          m + j * b,
          g * U / Sv(i * H + z)
        ];
      };
    }
    return S.duration = Math.abs(E) * 1e3 * i / Math.SQRT2, S;
  }
  return u.rho = function(c) {
    var d = Math.max(1e-3, +c), h = d * d, m = h * h;
    return n(d, h, m);
  }, u;
})(Math.SQRT2, 2, 4);
function F3(n) {
  return (function i(r) {
    r = +r;
    function o(u, c) {
      var d = n((u = Mm(u)).h, (c = Mm(c)).h), h = Fr(u.s, c.s), m = Fr(u.l, c.l), g = Fr(u.opacity, c.opacity);
      return function(p) {
        return u.h = d(p), u.s = h(p), u.l = m(Math.pow(p, r)), u.opacity = g(p), u + "";
      };
    }
    return o.gamma = i, o;
  })(1);
}
F3(lS);
F3(Fr);
var eo = 0, yu = 0, cu = 0, Q3 = 1e3, df, vu, hf = 0, Rl = 0, Lf = 0, Ou = typeof performance == "object" && performance.now ? performance : Date, $3 = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(n) {
  setTimeout(n, 17);
};
function h1() {
  return Rl || ($3(bS), Rl = Ou.now() + Lf);
}
function bS() {
  Rl = 0;
}
function mf() {
  this._call = this._time = this._next = null;
}
mf.prototype = K3.prototype = {
  constructor: mf,
  restart: function(n, i, r) {
    if (typeof n != "function") throw new TypeError("callback is not a function");
    r = (r == null ? h1() : +r) + (i == null ? 0 : +i), !this._next && vu !== this && (vu ? vu._next = this : df = this, vu = this), this._call = n, this._time = r, Nm();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Nm());
  }
};
function K3(n, i, r) {
  var o = new mf();
  return o.restart(n, i, r), o;
}
function wS() {
  h1(), ++eo;
  for (var n = df, i; n; )
    (i = Rl - n._time) >= 0 && n._call.call(void 0, i), n = n._next;
  --eo;
}
function Ev() {
  Rl = (hf = Ou.now()) + Lf, eo = yu = 0;
  try {
    wS();
  } finally {
    eo = 0, ES(), Rl = 0;
  }
}
function SS() {
  var n = Ou.now(), i = n - hf;
  i > Q3 && (Lf -= i, hf = n);
}
function ES() {
  for (var n, i = df, r, o = 1 / 0; i; )
    i._call ? (o > i._time && (o = i._time), n = i, i = i._next) : (r = i._next, i._next = null, i = n ? n._next = r : df = r);
  vu = n, Nm(o);
}
function Nm(n) {
  if (!eo) {
    yu && (yu = clearTimeout(yu));
    var i = n - Rl;
    i > 24 ? (n < 1 / 0 && (yu = setTimeout(Ev, Math.ceil(n - Ou.now() - Lf) + 1)), cu && (cu = clearInterval(cu))) : (cu || (hf = Ou.now(), cu = setInterval(SS, Q3)), eo = 1, $3(Ev));
  }
}
function Mv(n, i, r) {
  var o = new mf();
  return i = i == null ? 0 : +i, o.restart((u) => {
    o.stop(), n(u + i);
  }, i, r), o;
}
function MS(n) {
  return ((n *= 2) <= 1 ? n * n * n : (n -= 2) * n * n + 2) / 2;
}
var m1 = 3;
(function n(i) {
  i = +i;
  function r(o) {
    return Math.pow(o, i);
  }
  return r.exponent = n, r;
})(m1);
(function n(i) {
  i = +i;
  function r(o) {
    return 1 - Math.pow(1 - o, i);
  }
  return r.exponent = n, r;
})(m1);
(function n(i) {
  i = +i;
  function r(o) {
    return ((o *= 2) <= 1 ? Math.pow(o, i) : 2 - Math.pow(2 - o, i)) / 2;
  }
  return r.exponent = n, r;
})(m1);
function gf(n) {
  return (Math.pow(2, -10 * n) - 9765625e-10) * 1.0009775171065494;
}
var g1 = 1.70158;
(function n(i) {
  i = +i;
  function r(o) {
    return (o = +o) * o * (i * (o - 1) + o);
  }
  return r.overshoot = n, r;
})(g1);
(function n(i) {
  i = +i;
  function r(o) {
    return --o * o * ((o + 1) * i + o) + 1;
  }
  return r.overshoot = n, r;
})(g1);
(function n(i) {
  i = +i;
  function r(o) {
    return ((o *= 2) < 1 ? o * o * ((i + 1) * o - i) : (o -= 2) * o * ((i + 1) * o + i) + 2) / 2;
  }
  return r.overshoot = n, r;
})(g1);
var no = 2 * Math.PI, p1 = 1, y1 = 0.3;
(function n(i, r) {
  var o = Math.asin(1 / (i = Math.max(1, i))) * (r /= no);
  function u(c) {
    return i * gf(- --c) * Math.sin((o - c) / r);
  }
  return u.amplitude = function(c) {
    return n(c, r * no);
  }, u.period = function(c) {
    return n(i, c);
  }, u;
})(p1, y1);
(function n(i, r) {
  var o = Math.asin(1 / (i = Math.max(1, i))) * (r /= no);
  function u(c) {
    return 1 - i * gf(c = +c) * Math.sin((c + o) / r);
  }
  return u.amplitude = function(c) {
    return n(c, r * no);
  }, u.period = function(c) {
    return n(i, c);
  }, u;
})(p1, y1);
(function n(i, r) {
  var o = Math.asin(1 / (i = Math.max(1, i))) * (r /= no);
  function u(c) {
    return ((c = c * 2 - 1) < 0 ? i * gf(-c) * Math.sin((o - c) / r) : 2 - i * gf(c) * Math.sin((o + c) / r)) / 2;
  }
  return u.amplitude = function(c) {
    return n(c, r * no);
  }, u.period = function(c) {
    return n(i, c);
  }, u;
})(p1, y1);
var TS = Df("start", "end", "cancel", "interrupt"), AS = [], P3 = 0, Tv = 1, Cm = 2, Qc = 3, Av = 4, Rm = 5, $c = 6;
function Uf(n, i, r, o, u, c) {
  var d = n.__transition;
  if (!d) n.__transition = {};
  else if (r in d) return;
  NS(n, r, {
    name: i,
    index: o,
    // For context during callback.
    group: u,
    // For context during callback.
    on: TS,
    tween: AS,
    time: c.time,
    delay: c.delay,
    duration: c.duration,
    ease: c.ease,
    timer: null,
    state: P3
  });
}
function v1(n, i) {
  var r = na(n, i);
  if (r.state > P3) throw new Error("too late; already scheduled");
  return r;
}
function Sa(n, i) {
  var r = na(n, i);
  if (r.state > Qc) throw new Error("too late; already running");
  return r;
}
function na(n, i) {
  var r = n.__transition;
  if (!r || !(r = r[i])) throw new Error("transition not found");
  return r;
}
function NS(n, i, r) {
  var o = n.__transition, u;
  o[i] = r, r.timer = K3(c, 0, r.time);
  function c(g) {
    r.state = Tv, r.timer.restart(d, r.delay, r.time), r.delay <= g && d(g - r.delay);
  }
  function d(g) {
    var p, y, v, _;
    if (r.state !== Tv) return m();
    for (p in o)
      if (_ = o[p], _.name === r.name) {
        if (_.state === Qc) return Mv(d);
        _.state === Av ? (_.state = $c, _.timer.stop(), _.on.call("interrupt", n, n.__data__, _.index, _.group), delete o[p]) : +p < i && (_.state = $c, _.timer.stop(), _.on.call("cancel", n, n.__data__, _.index, _.group), delete o[p]);
      }
    if (Mv(function() {
      r.state === Qc && (r.state = Av, r.timer.restart(h, r.delay, r.time), h(g));
    }), r.state = Cm, r.on.call("start", n, n.__data__, r.index, r.group), r.state === Cm) {
      for (r.state = Qc, u = new Array(v = r.tween.length), p = 0, y = -1; p < v; ++p)
        (_ = r.tween[p].value.call(n, n.__data__, r.index, r.group)) && (u[++y] = _);
      u.length = y + 1;
    }
  }
  function h(g) {
    for (var p = g < r.duration ? r.ease.call(null, g / r.duration) : (r.timer.restart(m), r.state = Rm, 1), y = -1, v = u.length; ++y < v; )
      u[y].call(n, p);
    r.state === Rm && (r.on.call("end", n, n.__data__, r.index, r.group), m());
  }
  function m() {
    r.state = $c, r.timer.stop(), delete o[i];
    for (var g in o) return;
    delete n.__transition;
  }
}
function Kc(n, i) {
  var r = n.__transition, o, u, c = !0, d;
  if (r) {
    i = i == null ? null : i + "";
    for (d in r) {
      if ((o = r[d]).name !== i) {
        c = !1;
        continue;
      }
      u = o.state > Cm && o.state < Rm, o.state = $c, o.timer.stop(), o.on.call(u ? "interrupt" : "cancel", n, n.__data__, o.index, o.group), delete r[d];
    }
    c && delete n.__transition;
  }
}
function CS(n) {
  return this.each(function() {
    Kc(this, n);
  });
}
function RS(n, i) {
  var r, o;
  return function() {
    var u = Sa(this, n), c = u.tween;
    if (c !== r) {
      o = r = c;
      for (var d = 0, h = o.length; d < h; ++d)
        if (o[d].name === i) {
          o = o.slice(), o.splice(d, 1);
          break;
        }
    }
    u.tween = o;
  };
}
function zS(n, i, r) {
  var o, u;
  if (typeof r != "function") throw new Error();
  return function() {
    var c = Sa(this, n), d = c.tween;
    if (d !== o) {
      u = (o = d).slice();
      for (var h = { name: i, value: r }, m = 0, g = u.length; m < g; ++m)
        if (u[m].name === i) {
          u[m] = h;
          break;
        }
      m === g && u.push(h);
    }
    c.tween = u;
  };
}
function DS(n, i) {
  var r = this._id;
  if (n += "", arguments.length < 2) {
    for (var o = na(this.node(), r).tween, u = 0, c = o.length, d; u < c; ++u)
      if ((d = o[u]).name === n)
        return d.value;
    return null;
  }
  return this.each((i == null ? RS : zS)(r, n, i));
}
function x1(n, i, r) {
  var o = n._id;
  return n.each(function() {
    var u = Sa(this, o);
    (u.value || (u.value = {}))[i] = r.apply(this, arguments);
  }), function(u) {
    return na(u, o).value[i];
  };
}
function J3(n, i) {
  var r;
  return (typeof i == "number" ? xa : i instanceof Cl ? ff : (r = Cl(i)) ? (i = r, ff) : I3)(n, i);
}
function OS(n) {
  return function() {
    this.removeAttribute(n);
  };
}
function BS(n) {
  return function() {
    this.removeAttributeNS(n.space, n.local);
  };
}
function HS(n, i, r) {
  var o, u = r + "", c;
  return function() {
    var d = this.getAttribute(n);
    return d === u ? null : d === o ? c : c = i(o = d, r);
  };
}
function LS(n, i, r) {
  var o, u = r + "", c;
  return function() {
    var d = this.getAttributeNS(n.space, n.local);
    return d === u ? null : d === o ? c : c = i(o = d, r);
  };
}
function US(n, i, r) {
  var o, u, c;
  return function() {
    var d, h = r(this), m;
    return h == null ? void this.removeAttribute(n) : (d = this.getAttribute(n), m = h + "", d === m ? null : d === o && m === u ? c : (u = m, c = i(o = d, h)));
  };
}
function jS(n, i, r) {
  var o, u, c;
  return function() {
    var d, h = r(this), m;
    return h == null ? void this.removeAttributeNS(n.space, n.local) : (d = this.getAttributeNS(n.space, n.local), m = h + "", d === m ? null : d === o && m === u ? c : (u = m, c = i(o = d, h)));
  };
}
function YS(n, i) {
  var r = Of(n), o = r === "transform" ? yS : J3;
  return this.attrTween(n, typeof i == "function" ? (r.local ? jS : US)(r, o, x1(this, "attr." + n, i)) : i == null ? (r.local ? BS : OS)(r) : (r.local ? LS : HS)(r, o, i));
}
function XS(n, i) {
  return function(r) {
    this.setAttribute(n, i.call(this, r));
  };
}
function VS(n, i) {
  return function(r) {
    this.setAttributeNS(n.space, n.local, i.call(this, r));
  };
}
function qS(n, i) {
  var r, o;
  function u() {
    var c = i.apply(this, arguments);
    return c !== o && (r = (o = c) && VS(n, c)), r;
  }
  return u._value = i, u;
}
function kS(n, i) {
  var r, o;
  function u() {
    var c = i.apply(this, arguments);
    return c !== o && (r = (o = c) && XS(n, c)), r;
  }
  return u._value = i, u;
}
function IS(n, i) {
  var r = "attr." + n;
  if (arguments.length < 2) return (r = this.tween(r)) && r._value;
  if (i == null) return this.tween(r, null);
  if (typeof i != "function") throw new Error();
  var o = Of(n);
  return this.tween(r, (o.local ? qS : kS)(o, i));
}
function GS(n, i) {
  return function() {
    v1(this, n).delay = +i.apply(this, arguments);
  };
}
function ZS(n, i) {
  return i = +i, function() {
    v1(this, n).delay = i;
  };
}
function FS(n) {
  var i = this._id;
  return arguments.length ? this.each((typeof n == "function" ? GS : ZS)(i, n)) : na(this.node(), i).delay;
}
function QS(n, i) {
  return function() {
    Sa(this, n).duration = +i.apply(this, arguments);
  };
}
function $S(n, i) {
  return i = +i, function() {
    Sa(this, n).duration = i;
  };
}
function KS(n) {
  var i = this._id;
  return arguments.length ? this.each((typeof n == "function" ? QS : $S)(i, n)) : na(this.node(), i).duration;
}
function PS(n, i) {
  if (typeof i != "function") throw new Error();
  return function() {
    Sa(this, n).ease = i;
  };
}
function JS(n) {
  var i = this._id;
  return arguments.length ? this.each(PS(i, n)) : na(this.node(), i).ease;
}
function WS(n, i) {
  return function() {
    var r = i.apply(this, arguments);
    if (typeof r != "function") throw new Error();
    Sa(this, n).ease = r;
  };
}
function t8(n) {
  if (typeof n != "function") throw new Error();
  return this.each(WS(this._id, n));
}
function e8(n) {
  typeof n != "function" && (n = x3(n));
  for (var i = this._groups, r = i.length, o = new Array(r), u = 0; u < r; ++u)
    for (var c = i[u], d = c.length, h = o[u] = [], m, g = 0; g < d; ++g)
      (m = c[g]) && n.call(m, m.__data__, g, c) && h.push(m);
  return new Ka(o, this._parents, this._name, this._id);
}
function n8(n) {
  if (n._id !== this._id) throw new Error();
  for (var i = this._groups, r = n._groups, o = i.length, u = r.length, c = Math.min(o, u), d = new Array(o), h = 0; h < c; ++h)
    for (var m = i[h], g = r[h], p = m.length, y = d[h] = new Array(p), v, _ = 0; _ < p; ++_)
      (v = m[_] || g[_]) && (y[_] = v);
  for (; h < o; ++h)
    d[h] = i[h];
  return new Ka(d, this._parents, this._name, this._id);
}
function a8(n) {
  return (n + "").trim().split(/^|\s+/).every(function(i) {
    var r = i.indexOf(".");
    return r >= 0 && (i = i.slice(0, r)), !i || i === "start";
  });
}
function i8(n, i, r) {
  var o, u, c = a8(i) ? v1 : Sa;
  return function() {
    var d = c(this, n), h = d.on;
    h !== o && (u = (o = h).copy()).on(i, r), d.on = u;
  };
}
function l8(n, i) {
  var r = this._id;
  return arguments.length < 2 ? na(this.node(), r).on.on(n) : this.each(i8(r, n, i));
}
function r8(n) {
  return function() {
    var i = this.parentNode;
    for (var r in this.__transition) if (+r !== n) return;
    i && i.removeChild(this);
  };
}
function o8() {
  return this.on("end.remove", r8(this._id));
}
function u8(n) {
  var i = this._name, r = this._id;
  typeof n != "function" && (n = u1(n));
  for (var o = this._groups, u = o.length, c = new Array(u), d = 0; d < u; ++d)
    for (var h = o[d], m = h.length, g = c[d] = new Array(m), p, y, v = 0; v < m; ++v)
      (p = h[v]) && (y = n.call(p, p.__data__, v, h)) && ("__data__" in p && (y.__data__ = p.__data__), g[v] = y, Uf(g[v], i, r, v, g, na(p, r)));
  return new Ka(c, this._parents, i, r);
}
function s8(n) {
  var i = this._name, r = this._id;
  typeof n != "function" && (n = v3(n));
  for (var o = this._groups, u = o.length, c = [], d = [], h = 0; h < u; ++h)
    for (var m = o[h], g = m.length, p, y = 0; y < g; ++y)
      if (p = m[y]) {
        for (var v = n.call(p, p.__data__, y, m), _, b = na(p, r), w = 0, S = v.length; w < S; ++w)
          (_ = v[w]) && Uf(_, i, r, w, v, b);
        c.push(v), d.push(p);
      }
  return new Ka(c, d, i, r);
}
var c8 = Gu.prototype.constructor;
function f8() {
  return new c8(this._groups, this._parents);
}
function d8(n, i) {
  var r, o, u;
  return function() {
    var c = Wr(this, n), d = (this.style.removeProperty(n), Wr(this, n));
    return c === d ? null : c === r && d === o ? u : u = i(r = c, o = d);
  };
}
function W3(n) {
  return function() {
    this.style.removeProperty(n);
  };
}
function h8(n, i, r) {
  var o, u = r + "", c;
  return function() {
    var d = Wr(this, n);
    return d === u ? null : d === o ? c : c = i(o = d, r);
  };
}
function m8(n, i, r) {
  var o, u, c;
  return function() {
    var d = Wr(this, n), h = r(this), m = h + "";
    return h == null && (m = h = (this.style.removeProperty(n), Wr(this, n))), d === m ? null : d === o && m === u ? c : (u = m, c = i(o = d, h));
  };
}
function g8(n, i) {
  var r, o, u, c = "style." + i, d = "end." + c, h;
  return function() {
    var m = Sa(this, n), g = m.on, p = m.value[c] == null ? h || (h = W3(i)) : void 0;
    (g !== r || u !== p) && (o = (r = g).copy()).on(d, u = p), m.on = o;
  };
}
function p8(n, i, r) {
  var o = (n += "") == "transform" ? pS : J3;
  return i == null ? this.styleTween(n, d8(n, o)).on("end.style." + n, W3(n)) : typeof i == "function" ? this.styleTween(n, m8(n, o, x1(this, "style." + n, i))).each(g8(this._id, n)) : this.styleTween(n, h8(n, o, i), r).on("end.style." + n, null);
}
function y8(n, i, r) {
  return function(o) {
    this.style.setProperty(n, i.call(this, o), r);
  };
}
function v8(n, i, r) {
  var o, u;
  function c() {
    var d = i.apply(this, arguments);
    return d !== u && (o = (u = d) && y8(n, d, r)), o;
  }
  return c._value = i, c;
}
function x8(n, i, r) {
  var o = "style." + (n += "");
  if (arguments.length < 2) return (o = this.tween(o)) && o._value;
  if (i == null) return this.tween(o, null);
  if (typeof i != "function") throw new Error();
  return this.tween(o, v8(n, i, r ?? ""));
}
function _8(n) {
  return function() {
    this.textContent = n;
  };
}
function b8(n) {
  return function() {
    var i = n(this);
    this.textContent = i ?? "";
  };
}
function w8(n) {
  return this.tween("text", typeof n == "function" ? b8(x1(this, "text", n)) : _8(n == null ? "" : n + ""));
}
function S8(n) {
  return function(i) {
    this.textContent = n.call(this, i);
  };
}
function E8(n) {
  var i, r;
  function o() {
    var u = n.apply(this, arguments);
    return u !== r && (i = (r = u) && S8(u)), i;
  }
  return o._value = n, o;
}
function M8(n) {
  var i = "text";
  if (arguments.length < 1) return (i = this.tween(i)) && i._value;
  if (n == null) return this.tween(i, null);
  if (typeof n != "function") throw new Error();
  return this.tween(i, E8(n));
}
function T8() {
  for (var n = this._name, i = this._id, r = t5(), o = this._groups, u = o.length, c = 0; c < u; ++c)
    for (var d = o[c], h = d.length, m, g = 0; g < h; ++g)
      if (m = d[g]) {
        var p = na(m, i);
        Uf(m, n, r, g, d, {
          time: p.time + p.delay + p.duration,
          delay: 0,
          duration: p.duration,
          ease: p.ease
        });
      }
  return new Ka(o, this._parents, n, r);
}
function A8() {
  var n, i, r = this, o = r._id, u = r.size();
  return new Promise(function(c, d) {
    var h = { value: d }, m = { value: function() {
      --u === 0 && c();
    } };
    r.each(function() {
      var g = Sa(this, o), p = g.on;
      p !== n && (i = (n = p).copy(), i._.cancel.push(h), i._.interrupt.push(h), i._.end.push(m)), g.on = i;
    }), u === 0 && c();
  });
}
var N8 = 0;
function Ka(n, i, r, o) {
  this._groups = n, this._parents = i, this._name = r, this._id = o;
}
function t5() {
  return ++N8;
}
var qa = Gu.prototype;
Ka.prototype = {
  constructor: Ka,
  select: u8,
  selectAll: s8,
  selectChild: qa.selectChild,
  selectChildren: qa.selectChildren,
  filter: e8,
  merge: n8,
  selection: f8,
  transition: T8,
  call: qa.call,
  nodes: qa.nodes,
  node: qa.node,
  size: qa.size,
  empty: qa.empty,
  each: qa.each,
  on: l8,
  attr: YS,
  attrTween: IS,
  style: p8,
  styleTween: x8,
  text: w8,
  textTween: M8,
  remove: o8,
  tween: DS,
  delay: FS,
  duration: KS,
  ease: JS,
  easeVarying: t8,
  end: A8,
  [Symbol.iterator]: qa[Symbol.iterator]
};
var C8 = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: MS
};
function R8(n, i) {
  for (var r; !(r = n.__transition) || !(r = r[i]); )
    if (!(n = n.parentNode))
      throw new Error(`transition ${i} not found`);
  return r;
}
function z8(n) {
  var i, r;
  n instanceof Ka ? (i = n._id, n = n._name) : (i = t5(), (r = C8).time = h1(), n = n == null ? null : n + "");
  for (var o = this._groups, u = o.length, c = 0; c < u; ++c)
    for (var d = o[c], h = d.length, m, g = 0; g < h; ++g)
      (m = d[g]) && Uf(m, n, i, g, d, r || R8(m, i));
  return new Ka(o, this._parents, n, i);
}
Gu.prototype.interrupt = CS;
Gu.prototype.transition = z8;
var Oc = (n) => () => n;
function D8(n, {
  sourceEvent: i,
  target: r,
  transform: o,
  dispatch: u
}) {
  Object.defineProperties(this, {
    type: { value: n, enumerable: !0, configurable: !0 },
    sourceEvent: { value: i, enumerable: !0, configurable: !0 },
    target: { value: r, enumerable: !0, configurable: !0 },
    transform: { value: o, enumerable: !0, configurable: !0 },
    _: { value: u }
  });
}
function Za(n, i, r) {
  this.k = n, this.x = i, this.y = r;
}
Za.prototype = {
  constructor: Za,
  scale: function(n) {
    return n === 1 ? this : new Za(this.k * n, this.x, this.y);
  },
  translate: function(n, i) {
    return n === 0 & i === 0 ? this : new Za(this.k, this.x + this.k * n, this.y + this.k * i);
  },
  apply: function(n) {
    return [n[0] * this.k + this.x, n[1] * this.k + this.y];
  },
  applyX: function(n) {
    return n * this.k + this.x;
  },
  applyY: function(n) {
    return n * this.k + this.y;
  },
  invert: function(n) {
    return [(n[0] - this.x) / this.k, (n[1] - this.y) / this.k];
  },
  invertX: function(n) {
    return (n - this.x) / this.k;
  },
  invertY: function(n) {
    return (n - this.y) / this.k;
  },
  rescaleX: function(n) {
    return n.copy().domain(n.range().map(this.invertX, this).map(n.invert, n));
  },
  rescaleY: function(n) {
    return n.copy().domain(n.range().map(this.invertY, this).map(n.invert, n));
  },
  toString: function() {
    return "translate(" + this.x + "," + this.y + ") scale(" + this.k + ")";
  }
};
var jf = new Za(1, 0, 0);
e5.prototype = Za.prototype;
function e5(n) {
  for (; !n.__zoom; ) if (!(n = n.parentNode)) return jf;
  return n.__zoom;
}
function kh(n) {
  n.stopImmediatePropagation();
}
function fu(n) {
  n.preventDefault(), n.stopImmediatePropagation();
}
function O8(n) {
  return (!n.ctrlKey || n.type === "wheel") && !n.button;
}
function B8() {
  var n = this;
  return n instanceof SVGElement ? (n = n.ownerSVGElement || n, n.hasAttribute("viewBox") ? (n = n.viewBox.baseVal, [[n.x, n.y], [n.x + n.width, n.y + n.height]]) : [[0, 0], [n.width.baseVal.value, n.height.baseVal.value]]) : [[0, 0], [n.clientWidth, n.clientHeight]];
}
function Nv() {
  return this.__zoom || jf;
}
function H8(n) {
  return -n.deltaY * (n.deltaMode === 1 ? 0.05 : n.deltaMode ? 1 : 2e-3) * (n.ctrlKey ? 10 : 1);
}
function L8() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function U8(n, i, r) {
  var o = n.invertX(i[0][0]) - r[0][0], u = n.invertX(i[1][0]) - r[1][0], c = n.invertY(i[0][1]) - r[0][1], d = n.invertY(i[1][1]) - r[1][1];
  return n.translate(
    u > o ? (o + u) / 2 : Math.min(0, o) || Math.max(0, u),
    d > c ? (c + d) / 2 : Math.min(0, c) || Math.max(0, d)
  );
}
function n5() {
  var n = O8, i = B8, r = U8, o = H8, u = L8, c = [0, 1 / 0], d = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], h = 250, m = Fc, g = Df("start", "zoom", "end"), p, y, v, _ = 500, b = 150, w = 0, S = 10;
  function E(D) {
    D.property("__zoom", Nv).on("wheel.zoom", H, { passive: !1 }).on("mousedown.zoom", U).on("dblclick.zoom", j).filter(u).on("touchstart.zoom", X).on("touchmove.zoom", K).on("touchend.zoom touchcancel.zoom", P).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  E.transform = function(D, q, L, V) {
    var k = D.selection ? D.selection() : D;
    k.property("__zoom", Nv), D !== k ? z(D, q, L, V) : k.interrupt().each(function() {
      O(this, arguments).event(V).start().zoom(null, typeof q == "function" ? q.apply(this, arguments) : q).end();
    });
  }, E.scaleBy = function(D, q, L, V) {
    E.scaleTo(D, function() {
      var k = this.__zoom.k, Z = typeof q == "function" ? q.apply(this, arguments) : q;
      return k * Z;
    }, L, V);
  }, E.scaleTo = function(D, q, L, V) {
    E.transform(D, function() {
      var k = i.apply(this, arguments), Z = this.__zoom, W = L == null ? M(k) : typeof L == "function" ? L.apply(this, arguments) : L, st = Z.invert(W), pt = typeof q == "function" ? q.apply(this, arguments) : q;
      return r(T(R(Z, pt), W, st), k, d);
    }, L, V);
  }, E.translateBy = function(D, q, L, V) {
    E.transform(D, function() {
      return r(this.__zoom.translate(
        typeof q == "function" ? q.apply(this, arguments) : q,
        typeof L == "function" ? L.apply(this, arguments) : L
      ), i.apply(this, arguments), d);
    }, null, V);
  }, E.translateTo = function(D, q, L, V, k) {
    E.transform(D, function() {
      var Z = i.apply(this, arguments), W = this.__zoom, st = V == null ? M(Z) : typeof V == "function" ? V.apply(this, arguments) : V;
      return r(jf.translate(st[0], st[1]).scale(W.k).translate(
        typeof q == "function" ? -q.apply(this, arguments) : -q,
        typeof L == "function" ? -L.apply(this, arguments) : -L
      ), Z, d);
    }, V, k);
  };
  function R(D, q) {
    return q = Math.max(c[0], Math.min(c[1], q)), q === D.k ? D : new Za(q, D.x, D.y);
  }
  function T(D, q, L) {
    var V = q[0] - L[0] * D.k, k = q[1] - L[1] * D.k;
    return V === D.x && k === D.y ? D : new Za(D.k, V, k);
  }
  function M(D) {
    return [(+D[0][0] + +D[1][0]) / 2, (+D[0][1] + +D[1][1]) / 2];
  }
  function z(D, q, L, V) {
    D.on("start.zoom", function() {
      O(this, arguments).event(V).start();
    }).on("interrupt.zoom end.zoom", function() {
      O(this, arguments).event(V).end();
    }).tween("zoom", function() {
      var k = this, Z = arguments, W = O(k, Z).event(V), st = i.apply(k, Z), pt = L == null ? M(st) : typeof L == "function" ? L.apply(k, Z) : L, vt = Math.max(st[1][0] - st[0][0], st[1][1] - st[0][1]), B = k.__zoom, nt = typeof q == "function" ? q.apply(k, Z) : q, mt = m(B.invert(pt).concat(vt / B.k), nt.invert(pt).concat(vt / nt.k));
      return function(ut) {
        if (ut === 1) ut = nt;
        else {
          var tt = mt(ut), gt = vt / tt[2];
          ut = new Za(gt, pt[0] - tt[0] * gt, pt[1] - tt[1] * gt);
        }
        W.zoom(null, ut);
      };
    });
  }
  function O(D, q, L) {
    return !L && D.__zooming || new C(D, q);
  }
  function C(D, q) {
    this.that = D, this.args = q, this.active = 0, this.sourceEvent = null, this.extent = i.apply(D, q), this.taps = 0;
  }
  C.prototype = {
    event: function(D) {
      return D && (this.sourceEvent = D), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(D, q) {
      return this.mouse && D !== "mouse" && (this.mouse[1] = q.invert(this.mouse[0])), this.touch0 && D !== "touch" && (this.touch0[1] = q.invert(this.touch0[0])), this.touch1 && D !== "touch" && (this.touch1[1] = q.invert(this.touch1[0])), this.that.__zoom = q, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(D) {
      var q = An(this.that).datum();
      g.call(
        D,
        this.that,
        new D8(D, {
          sourceEvent: this.sourceEvent,
          target: E,
          transform: this.that.__zoom,
          dispatch: g
        }),
        q
      );
    }
  };
  function H(D, ...q) {
    if (!n.apply(this, arguments)) return;
    var L = O(this, q).event(D), V = this.__zoom, k = Math.max(c[0], Math.min(c[1], V.k * Math.pow(2, o.apply(this, arguments)))), Z = Kn(D);
    if (L.wheel)
      (L.mouse[0][0] !== Z[0] || L.mouse[0][1] !== Z[1]) && (L.mouse[1] = V.invert(L.mouse[0] = Z)), clearTimeout(L.wheel);
    else {
      if (V.k === k) return;
      L.mouse = [Z, V.invert(Z)], Kc(this), L.start();
    }
    fu(D), L.wheel = setTimeout(W, b), L.zoom("mouse", r(T(R(V, k), L.mouse[0], L.mouse[1]), L.extent, d));
    function W() {
      L.wheel = null, L.end();
    }
  }
  function U(D, ...q) {
    if (v || !n.apply(this, arguments)) return;
    var L = D.currentTarget, V = O(this, q, !0).event(D), k = An(D.view).on("mousemove.zoom", pt, !0).on("mouseup.zoom", vt, !0), Z = Kn(D, L), W = D.clientX, st = D.clientY;
    C3(D.view), kh(D), V.mouse = [Z, this.__zoom.invert(Z)], Kc(this), V.start();
    function pt(B) {
      if (fu(B), !V.moved) {
        var nt = B.clientX - W, mt = B.clientY - st;
        V.moved = nt * nt + mt * mt > w;
      }
      V.event(B).zoom("mouse", r(T(V.that.__zoom, V.mouse[0] = Kn(B, L), V.mouse[1]), V.extent, d));
    }
    function vt(B) {
      k.on("mousemove.zoom mouseup.zoom", null), R3(B.view, V.moved), fu(B), V.event(B).end();
    }
  }
  function j(D, ...q) {
    if (n.apply(this, arguments)) {
      var L = this.__zoom, V = Kn(D.changedTouches ? D.changedTouches[0] : D, this), k = L.invert(V), Z = L.k * (D.shiftKey ? 0.5 : 2), W = r(T(R(L, Z), V, k), i.apply(this, q), d);
      fu(D), h > 0 ? An(this).transition().duration(h).call(z, W, V, D) : An(this).call(E.transform, W, V, D);
    }
  }
  function X(D, ...q) {
    if (n.apply(this, arguments)) {
      var L = D.touches, V = L.length, k = O(this, q, D.changedTouches.length === V).event(D), Z, W, st, pt;
      for (kh(D), W = 0; W < V; ++W)
        st = L[W], pt = Kn(st, this), pt = [pt, this.__zoom.invert(pt), st.identifier], k.touch0 ? !k.touch1 && k.touch0[2] !== pt[2] && (k.touch1 = pt, k.taps = 0) : (k.touch0 = pt, Z = !0, k.taps = 1 + !!p);
      p && (p = clearTimeout(p)), Z && (k.taps < 2 && (y = pt[0], p = setTimeout(function() {
        p = null;
      }, _)), Kc(this), k.start());
    }
  }
  function K(D, ...q) {
    if (this.__zooming) {
      var L = O(this, q).event(D), V = D.changedTouches, k = V.length, Z, W, st, pt;
      for (fu(D), Z = 0; Z < k; ++Z)
        W = V[Z], st = Kn(W, this), L.touch0 && L.touch0[2] === W.identifier ? L.touch0[0] = st : L.touch1 && L.touch1[2] === W.identifier && (L.touch1[0] = st);
      if (W = L.that.__zoom, L.touch1) {
        var vt = L.touch0[0], B = L.touch0[1], nt = L.touch1[0], mt = L.touch1[1], ut = (ut = nt[0] - vt[0]) * ut + (ut = nt[1] - vt[1]) * ut, tt = (tt = mt[0] - B[0]) * tt + (tt = mt[1] - B[1]) * tt;
        W = R(W, Math.sqrt(ut / tt)), st = [(vt[0] + nt[0]) / 2, (vt[1] + nt[1]) / 2], pt = [(B[0] + mt[0]) / 2, (B[1] + mt[1]) / 2];
      } else if (L.touch0) st = L.touch0[0], pt = L.touch0[1];
      else return;
      L.zoom("touch", r(T(W, st, pt), L.extent, d));
    }
  }
  function P(D, ...q) {
    if (this.__zooming) {
      var L = O(this, q).event(D), V = D.changedTouches, k = V.length, Z, W;
      for (kh(D), v && clearTimeout(v), v = setTimeout(function() {
        v = null;
      }, _), Z = 0; Z < k; ++Z)
        W = V[Z], L.touch0 && L.touch0[2] === W.identifier ? delete L.touch0 : L.touch1 && L.touch1[2] === W.identifier && delete L.touch1;
      if (L.touch1 && !L.touch0 && (L.touch0 = L.touch1, delete L.touch1), L.touch0) L.touch0[1] = this.__zoom.invert(L.touch0[0]);
      else if (L.end(), L.taps === 2 && (W = Kn(W, this), Math.hypot(y[0] - W[0], y[1] - W[1]) < S)) {
        var st = An(this).on("dblclick.zoom");
        st && st.apply(this, arguments);
      }
    }
  }
  return E.wheelDelta = function(D) {
    return arguments.length ? (o = typeof D == "function" ? D : Oc(+D), E) : o;
  }, E.filter = function(D) {
    return arguments.length ? (n = typeof D == "function" ? D : Oc(!!D), E) : n;
  }, E.touchable = function(D) {
    return arguments.length ? (u = typeof D == "function" ? D : Oc(!!D), E) : u;
  }, E.extent = function(D) {
    return arguments.length ? (i = typeof D == "function" ? D : Oc([[+D[0][0], +D[0][1]], [+D[1][0], +D[1][1]]]), E) : i;
  }, E.scaleExtent = function(D) {
    return arguments.length ? (c[0] = +D[0], c[1] = +D[1], E) : [c[0], c[1]];
  }, E.translateExtent = function(D) {
    return arguments.length ? (d[0][0] = +D[0][0], d[1][0] = +D[1][0], d[0][1] = +D[0][1], d[1][1] = +D[1][1], E) : [[d[0][0], d[0][1]], [d[1][0], d[1][1]]];
  }, E.constrain = function(D) {
    return arguments.length ? (r = D, E) : r;
  }, E.duration = function(D) {
    return arguments.length ? (h = +D, E) : h;
  }, E.interpolate = function(D) {
    return arguments.length ? (m = D, E) : m;
  }, E.on = function() {
    var D = g.on.apply(g, arguments);
    return D === g ? E : D;
  }, E.clickDistance = function(D) {
    return arguments.length ? (w = (D = +D) * D, E) : Math.sqrt(w);
  }, E.tapDistance = function(D) {
    return arguments.length ? (S = +D, E) : S;
  }, E;
}
const ea = {
  error001: (n = "react") => `Seems like you have not used ${n === "svelte" ? "SvelteFlowProvider" : "ReactFlowProvider"} as an ancestor. Help: https://${n}flow.dev/error#001`,
  error002: () => "It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",
  error003: (n) => `Node type "${n}" not found. Using fallback type "default".`,
  error004: () => "The parent container needs a width and a height to render the graph.",
  error005: () => "Only child nodes can use a parent extent.",
  error006: () => "Can't create edge. An edge needs a source and a target.",
  error007: (n) => `The old edge with id=${n} does not exist.`,
  error009: (n) => `Marker type "${n}" doesn't exist.`,
  error008: (n, { id: i, sourceHandle: r, targetHandle: o }) => `Couldn't create edge for ${n} handle id: "${n === "source" ? r : o}", edge id: ${i}.`,
  error010: () => "Handle: No node id found. Make sure to only use a Handle inside a custom Node.",
  error011: (n) => `Edge type "${n}" not found. Using fallback type "default".`,
  error012: (n) => `Node with id "${n}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,
  error013: (n = "react") => `It seems that you haven't loaded the styles. Please import '@xyflow/${n}/dist/style.css' or base.css to make sure everything is working properly.`,
  error014: () => "useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",
  error015: () => "It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",
  error016: (n) => `Edge with id "${n}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`
}, Bu = [
  [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY],
  [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY]
], a5 = ["Enter", " ", "Escape"], i5 = {
  "node.a11yDescription.default": "Press enter or space to select a node. Press delete to remove it and escape to cancel.",
  "node.a11yDescription.keyboardDisabled": "Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.",
  "node.a11yDescription.ariaLiveMessage": ({ direction: n, x: i, y: r }) => `Moved selected node ${n}. New position, x: ${i}, y: ${r}`,
  "edge.a11yDescription.default": "Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.",
  // Control elements
  "controls.ariaLabel": "Control Panel",
  "controls.zoomIn.ariaLabel": "Zoom In",
  "controls.zoomOut.ariaLabel": "Zoom Out",
  "controls.fitView.ariaLabel": "Fit View",
  "controls.interactive.ariaLabel": "Toggle Interactivity",
  // Mini map
  "minimap.ariaLabel": "Mini Map",
  // Handle
  "handle.ariaLabel": "Handle"
};
var ao;
(function(n) {
  n.Strict = "strict", n.Loose = "loose";
})(ao || (ao = {}));
var El;
(function(n) {
  n.Free = "free", n.Vertical = "vertical", n.Horizontal = "horizontal";
})(El || (El = {}));
var Hu;
(function(n) {
  n.Partial = "partial", n.Full = "full";
})(Hu || (Hu = {}));
const l5 = {
  inProgress: !1,
  isValid: null,
  from: null,
  fromHandle: null,
  fromPosition: null,
  fromNode: null,
  to: null,
  toHandle: null,
  toPosition: null,
  toNode: null,
  pointer: null
};
var Hi;
(function(n) {
  n.Bezier = "default", n.Straight = "straight", n.Step = "step", n.SmoothStep = "smoothstep", n.SimpleBezier = "simplebezier";
})(Hi || (Hi = {}));
var pf;
(function(n) {
  n.Arrow = "arrow", n.ArrowClosed = "arrowclosed";
})(pf || (pf = {}));
var zt;
(function(n) {
  n.Left = "left", n.Top = "top", n.Right = "right", n.Bottom = "bottom";
})(zt || (zt = {}));
const Cv = {
  [zt.Left]: zt.Right,
  [zt.Right]: zt.Left,
  [zt.Top]: zt.Bottom,
  [zt.Bottom]: zt.Top
}, r5 = (n) => !!n && typeof n == "object" && "id" in n && "source" in n && "target" in n, j8 = (n) => !!n && typeof n == "object" && "id" in n && "position" in n && !("source" in n) && !("target" in n), _1 = (n) => !!n && typeof n == "object" && "id" in n && "internals" in n && !("source" in n) && !("target" in n), Fu = (n, i = [0, 0]) => {
  const { width: r, height: o } = aa(n), u = n.origin ?? i, c = r * u[0], d = o * u[1];
  return {
    x: n.position.x - c,
    y: n.position.y - d
  };
}, Y8 = (n, i = { nodeOrigin: [0, 0] }) => {
  if (n.length === 0)
    return { x: 0, y: 0, width: 0, height: 0 };
  let r = !1;
  const o = n.reduce((u, c) => {
    const d = typeof c == "string";
    let h = !i.nodeLookup && !d ? c : void 0;
    return i.nodeLookup && (h = d ? i.nodeLookup.get(c) : _1(c) ? c : i.nodeLookup.get(c.id)), h ? (r = !0, Yf(u, yf(h, i.nodeOrigin))) : u;
  }, { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 });
  return r ? Xf(o) : { x: 0, y: 0, width: 0, height: 0 };
}, Qu = (n, i = {}) => {
  let r = { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 }, o = !1;
  return n.forEach((u) => {
    (i.filter === void 0 || i.filter(u)) && (r = Yf(r, yf(u)), o = !0);
  }), o ? Xf(r) : { x: 0, y: 0, width: 0, height: 0 };
}, b1 = (n, i, [r, o, u] = [0, 0, 1], c = !1, d = !1) => {
  const h = (i.x - r) / u, m = (i.y - o) / u, g = i.width / u, p = i.height / u, y = [];
  for (const v of n.values()) {
    const { measured: _, selectable: b = !0, hidden: w = !1 } = v;
    if (d && !b || w)
      continue;
    const S = _.width ?? v.width ?? v.initialWidth ?? 0, E = _.height ?? v.height ?? v.initialHeight ?? 0, { x: R, y: T } = v.internals.positionAbsolute, M = c5(h, m, g, p, R, T, S, E), z = S * E, O = c && M > 0;
    (!v.internals.handleBounds || O || M >= z || v.dragging) && y.push(v);
  }
  return y;
}, X8 = (n, i) => {
  const r = /* @__PURE__ */ new Set();
  return n.forEach((o) => {
    r.add(o.id);
  }), i.filter((o) => r.has(o.source) || r.has(o.target));
};
function V8(n, i) {
  const r = /* @__PURE__ */ new Map(), o = i?.nodes ? new Set(i.nodes.map((u) => u.id)) : null;
  return n.forEach((u) => {
    let c;
    if (i?.includeHiddenNodes) {
      const { width: d, height: h } = aa(u);
      c = d > 0 && h > 0;
    } else
      c = !!(u.measured.width && u.measured.height && !u.hidden);
    c && (!o || o.has(u.id)) && r.set(u.id, u);
  }), r;
}
async function q8({ nodes: n, width: i, height: r, panZoom: o, minZoom: u, maxZoom: c }, d) {
  if (n.size === 0)
    return !0;
  const h = V8(n, d), m = Qu(h), g = S1(m, i, r, d?.minZoom ?? u, d?.maxZoom ?? c, d?.padding ?? 0.1);
  return await o.setViewport(g, {
    duration: d?.duration,
    ease: d?.ease,
    interpolate: d?.interpolate
  }), !0;
}
function o5({ nodeId: n, nextPosition: i, nodeLookup: r, nodeOrigin: o = [0, 0], nodeExtent: u, onError: c }) {
  const d = r.get(n), h = d.parentId ? r.get(d.parentId) : void 0, { x: m, y: g } = h ? h.internals.positionAbsolute : { x: 0, y: 0 }, p = d.origin ?? o;
  let y = d.extent || u;
  if (d.extent === "parent" && !d.expandParent)
    if (!h)
      c?.("005", ea.error005());
    else {
      const { width: _, height: b } = aa(h);
      _ && b && (y = [
        [m, g],
        [m + _, g + b]
      ]);
    }
  else h && Dl(d.extent) && (y = [
    [d.extent[0][0] + m, d.extent[0][1] + g],
    [d.extent[1][0] + m, d.extent[1][1] + g]
  ]);
  const v = Dl(y) ? zl(i, y, d.measured) : i;
  return (d.measured.width === void 0 || d.measured.height === void 0) && c?.("015", ea.error015()), {
    position: {
      x: v.x - m + (d.measured.width ?? 0) * p[0],
      y: v.y - g + (d.measured.height ?? 0) * p[1]
    },
    positionAbsolute: v
  };
}
async function k8({ nodesToRemove: n = [], edgesToRemove: i = [], nodes: r, edges: o, onBeforeDelete: u }) {
  const c = new Set(n.map((v) => v.id)), d = [];
  for (const v of r) {
    if (v.deletable === !1)
      continue;
    const _ = c.has(v.id), b = !_ && v.parentId && d.find((w) => w.id === v.parentId);
    (_ || b) && d.push(v);
  }
  const h = new Set(i.map((v) => v.id)), m = o.filter((v) => v.deletable !== !1), p = X8(d, m);
  for (const v of m)
    h.has(v.id) && !p.find((b) => b.id === v.id) && p.push(v);
  if (!u)
    return {
      edges: p,
      nodes: d
    };
  const y = await u({
    nodes: d,
    edges: p
  });
  return typeof y == "boolean" ? y ? { edges: p, nodes: d } : { edges: [], nodes: [] } : y;
}
const io = (n, i = 0, r = 1) => Math.min(Math.max(n, i), r), zl = (n = { x: 0, y: 0 }, i, r) => ({
  x: io(n.x, i[0][0], i[1][0] - (r?.width ?? 0)),
  y: io(n.y, i[0][1], i[1][1] - (r?.height ?? 0))
});
function u5(n, i, r) {
  const { width: o, height: u } = aa(r), { x: c, y: d } = r.internals.positionAbsolute;
  return zl(n, [
    [c, d],
    [c + o, d + u]
  ], i);
}
const Rv = (n, i, r) => n < i ? io(Math.abs(n - i), 1, i) / i : n > r ? -io(Math.abs(n - r), 1, i) / i : 0, w1 = (n, i, r = 15, o = 40) => {
  const u = Rv(n.x, o, i.width - o) * r, c = Rv(n.y, o, i.height - o) * r;
  return [u, c];
}, Yf = (n, i) => ({
  x: Math.min(n.x, i.x),
  y: Math.min(n.y, i.y),
  x2: Math.max(n.x2, i.x2),
  y2: Math.max(n.y2, i.y2)
}), zm = ({ x: n, y: i, width: r, height: o }) => ({
  x: n,
  y: i,
  x2: n + r,
  y2: i + o
}), Xf = ({ x: n, y: i, x2: r, y2: o }) => ({
  x: n,
  y: i,
  width: r - n,
  height: o - i
}), Lu = (n, i = [0, 0]) => {
  const { x: r, y: o } = _1(n) ? n.internals.positionAbsolute : Fu(n, i);
  return {
    x: r,
    y: o,
    width: n.measured?.width ?? n.width ?? n.initialWidth ?? 0,
    height: n.measured?.height ?? n.height ?? n.initialHeight ?? 0
  };
}, yf = (n, i = [0, 0]) => {
  const { x: r, y: o } = _1(n) ? n.internals.positionAbsolute : Fu(n, i);
  return {
    x: r,
    y: o,
    x2: r + (n.measured?.width ?? n.width ?? n.initialWidth ?? 0),
    y2: o + (n.measured?.height ?? n.height ?? n.initialHeight ?? 0)
  };
}, s5 = (n, i) => Xf(Yf(zm(n), zm(i))), c5 = (n, i, r, o, u, c, d, h) => {
  const m = Math.max(0, Math.min(n + r, u + d) - Math.max(n, u)), g = Math.max(0, Math.min(i + o, c + h) - Math.max(i, c));
  return Math.ceil(m * g);
}, vf = (n, i) => c5(n.x, n.y, n.width, n.height, i.x, i.y, i.width, i.height), zv = (n) => Wn(n.width) && Wn(n.height) && Wn(n.x) && Wn(n.y), Wn = (n) => !isNaN(n) && isFinite(n), f5 = (n, i) => (r, o) => {
}, $u = (n, i = [1, 1]) => ({
  x: i[0] * Math.round(n.x / i[0]),
  y: i[1] * Math.round(n.y / i[1])
}), Ku = ({ x: n, y: i }, [r, o, u], c = !1, d = [1, 1]) => {
  const h = {
    x: (n - r) / u,
    y: (i - o) / u
  };
  return c ? $u(h, d) : h;
}, lo = ({ x: n, y: i }, [r, o, u]) => ({
  x: n * u + r,
  y: i * u + o
});
function zr(n, i) {
  if (typeof n == "number")
    return Math.floor((i - i / (1 + n)) * 0.5);
  if (typeof n == "string" && n.endsWith("px")) {
    const r = parseFloat(n);
    if (!Number.isNaN(r))
      return Math.floor(r);
  }
  if (typeof n == "string" && n.endsWith("%")) {
    const r = parseFloat(n);
    if (!Number.isNaN(r))
      return Math.floor(i * r * 0.01);
  }
  return console.error(`The padding value "${n}" is invalid. Please provide a number or a string with a valid unit (px or %).`), 0;
}
function I8(n, i, r) {
  if (typeof n == "string" || typeof n == "number") {
    const o = zr(n, r), u = zr(n, i);
    return {
      top: o,
      right: u,
      bottom: o,
      left: u,
      x: u * 2,
      y: o * 2
    };
  }
  if (typeof n == "object") {
    const o = zr(n.top ?? n.y ?? 0, r), u = zr(n.bottom ?? n.y ?? 0, r), c = zr(n.left ?? n.x ?? 0, i), d = zr(n.right ?? n.x ?? 0, i);
    return { top: o, right: d, bottom: u, left: c, x: c + d, y: o + u };
  }
  return { top: 0, right: 0, bottom: 0, left: 0, x: 0, y: 0 };
}
function G8(n, i, r, o, u, c) {
  const { x: d, y: h } = lo(n, [i, r, o]), { x: m, y: g } = lo({ x: n.x + n.width, y: n.y + n.height }, [i, r, o]), p = u - m, y = c - g;
  return {
    left: Math.floor(d),
    top: Math.floor(h),
    right: Math.floor(p),
    bottom: Math.floor(y)
  };
}
const S1 = (n, i, r, o, u, c) => {
  const d = I8(c, i, r), h = (i - d.x) / n.width, m = (r - d.y) / n.height, g = Math.min(h, m), p = io(g, o, u), y = n.x + n.width / 2, v = n.y + n.height / 2, _ = i / 2 - y * p, b = r / 2 - v * p, w = G8(n, _, b, p, i, r), S = {
    left: Math.min(w.left - d.left, 0),
    top: Math.min(w.top - d.top, 0),
    right: Math.min(w.right - d.right, 0),
    bottom: Math.min(w.bottom - d.bottom, 0)
  };
  return {
    x: _ - S.left + S.right,
    y: b - S.top + S.bottom,
    zoom: p
  };
}, Uu = () => typeof navigator < "u" && navigator?.userAgent?.indexOf("Mac") >= 0;
function Dl(n) {
  return n != null && n !== "parent";
}
function aa(n) {
  return {
    width: n.measured?.width ?? n.width ?? n.initialWidth ?? 0,
    height: n.measured?.height ?? n.height ?? n.initialHeight ?? 0
  };
}
function d5(n) {
  return (n.measured?.width ?? n.width ?? n.initialWidth) !== void 0 && (n.measured?.height ?? n.height ?? n.initialHeight) !== void 0;
}
function h5(n, i = { width: 0, height: 0 }, r, o, u) {
  const c = { ...n }, d = o.get(r);
  if (d) {
    const h = d.origin || u;
    c.x += d.internals.positionAbsolute.x - (i.width ?? 0) * h[0], c.y += d.internals.positionAbsolute.y - (i.height ?? 0) * h[1];
  }
  return c;
}
function Dv(n, i) {
  if (n.size !== i.size)
    return !1;
  for (const r of n)
    if (!i.has(r))
      return !1;
  return !0;
}
function Z8() {
  let n, i;
  return { promise: new Promise((o, u) => {
    n = o, i = u;
  }), resolve: n, reject: i };
}
function F8(n) {
  return { ...i5, ...n || {} };
}
function m5(n) {
  return n === null ? null : n ? "valid" : "invalid";
}
function Su(n, { snapGrid: i = [0, 0], snapToGrid: r = !1, transform: o, containerBounds: u }) {
  const { x: c, y: d } = ta(n), h = Ku({ x: c - (u?.left ?? 0), y: d - (u?.top ?? 0) }, o), { x: m, y: g } = r ? $u(h, i) : h;
  return {
    xSnapped: m,
    ySnapped: g,
    ...h
  };
}
const E1 = (n) => ({
  width: n.offsetWidth,
  height: n.offsetHeight
}), g5 = (n) => n?.getRootNode?.() || window?.document, Q8 = ["INPUT", "SELECT", "TEXTAREA"];
function p5(n) {
  const i = n.composedPath?.()?.[0] || n.target;
  return i?.nodeType !== 1 ? !1 : Q8.includes(i.nodeName) || i.hasAttribute("contenteditable") || !!i.closest(".nokey");
}
const y5 = (n) => "clientX" in n, ta = (n, i) => {
  const r = y5(n), o = r ? n.clientX : n.touches?.[0].clientX, u = r ? n.clientY : n.touches?.[0].clientY;
  return {
    x: o - (i?.left ?? 0),
    y: u - (i?.top ?? 0)
  };
}, Ov = (n, i, r, o, u) => {
  const c = i.querySelectorAll(`.${n}`);
  return !c || !c.length ? null : Array.from(c).map((d) => {
    const h = d.getBoundingClientRect();
    return {
      id: d.getAttribute("data-handleid"),
      type: n,
      nodeId: u,
      position: d.getAttribute("data-handlepos"),
      x: (h.left - r.left) / o,
      y: (h.top - r.top) / o,
      ...E1(d)
    };
  });
};
function v5({ sourceX: n, sourceY: i, targetX: r, targetY: o, sourceControlX: u, sourceControlY: c, targetControlX: d, targetControlY: h }) {
  const m = n * 0.125 + u * 0.375 + d * 0.375 + r * 0.125, g = i * 0.125 + c * 0.375 + h * 0.375 + o * 0.125, p = Math.abs(m - n), y = Math.abs(g - i);
  return [m, g, p, y];
}
function Bc(n, i) {
  return n >= 0 ? 0.5 * n : i * 25 * Math.sqrt(-n);
}
function Bv({ pos: n, x1: i, y1: r, x2: o, y2: u, c }) {
  switch (n) {
    case zt.Left:
      return [i - Bc(i - o, c), r];
    case zt.Right:
      return [i + Bc(o - i, c), r];
    case zt.Top:
      return [i, r - Bc(r - u, c)];
    case zt.Bottom:
      return [i, r + Bc(u - r, c)];
  }
}
function x5({ sourceX: n, sourceY: i, sourcePosition: r = zt.Bottom, targetX: o, targetY: u, targetPosition: c = zt.Top, curvature: d = 0.25 }) {
  const [h, m] = Bv({
    pos: r,
    x1: n,
    y1: i,
    x2: o,
    y2: u,
    c: d
  }), [g, p] = Bv({
    pos: c,
    x1: o,
    y1: u,
    x2: n,
    y2: i,
    c: d
  }), [y, v, _, b] = v5({
    sourceX: n,
    sourceY: i,
    targetX: o,
    targetY: u,
    sourceControlX: h,
    sourceControlY: m,
    targetControlX: g,
    targetControlY: p
  });
  return [
    `M${n},${i} C${h},${m} ${g},${p} ${o},${u}`,
    y,
    v,
    _,
    b
  ];
}
function _5({ sourceX: n, sourceY: i, targetX: r, targetY: o }) {
  const u = Math.abs(r - n) / 2, c = r < n ? r + u : r - u, d = Math.abs(o - i) / 2, h = o < i ? o + d : o - d;
  return [c, h, u, d];
}
function $8({ sourceNode: n, targetNode: i, selected: r = !1, zIndex: o = 0, elevateOnSelect: u = !1, zIndexMode: c = "basic" }) {
  if (c === "manual")
    return o;
  const d = u && r ? o + 1e3 : o, h = Math.max(n.parentId || u && n.selected ? n.internals.z : 0, i.parentId || u && i.selected ? i.internals.z : 0);
  return d + h;
}
function K8({ sourceNode: n, targetNode: i, width: r, height: o, transform: u }) {
  const c = Yf(yf(n), yf(i));
  c.x === c.x2 && (c.x2 += 1), c.y === c.y2 && (c.y2 += 1);
  const d = {
    x: -u[0] / u[2],
    y: -u[1] / u[2],
    width: r / u[2],
    height: o / u[2]
  };
  return vf(d, Xf(c)) > 0;
}
const P8 = ({ source: n, sourceHandle: i, target: r, targetHandle: o }) => `xy-edge__${n}${i || ""}-${r}${o || ""}`, J8 = (n, i) => i.some((r) => r.source === n.source && r.target === n.target && (r.sourceHandle === n.sourceHandle || !r.sourceHandle && !n.sourceHandle) && (r.targetHandle === n.targetHandle || !r.targetHandle && !n.targetHandle)), W8 = (n, i, r = {}) => {
  if (!n.source || !n.target)
    return r.onError?.("006", ea.error006()), i;
  const o = r.getEdgeId || P8;
  let u;
  return r5(n) ? u = { ...n } : u = {
    ...n,
    id: o(n)
  }, J8(u, i) ? i : (u.sourceHandle === null && delete u.sourceHandle, u.targetHandle === null && delete u.targetHandle, i.concat(u));
};
function b5({ sourceX: n, sourceY: i, targetX: r, targetY: o }) {
  const [u, c, d, h] = _5({
    sourceX: n,
    sourceY: i,
    targetX: r,
    targetY: o
  });
  return [`M ${n},${i}L ${r},${o}`, u, c, d, h];
}
const Hv = {
  [zt.Left]: { x: -1, y: 0 },
  [zt.Right]: { x: 1, y: 0 },
  [zt.Top]: { x: 0, y: -1 },
  [zt.Bottom]: { x: 0, y: 1 }
}, tE = ({ source: n, sourcePosition: i = zt.Bottom, target: r }) => i === zt.Left || i === zt.Right ? n.x < r.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : n.y < r.y ? { x: 0, y: 1 } : { x: 0, y: -1 }, Lv = (n, i) => Math.sqrt(Math.pow(i.x - n.x, 2) + Math.pow(i.y - n.y, 2)), eE = (n, i, r) => n.x === i.x && i.x === r.x && (i.y - n.y) * (r.y - i.y) >= 0 || n.y === i.y && i.y === r.y && (i.x - n.x) * (r.x - i.x) >= 0;
function nE({ source: n, sourcePosition: i = zt.Bottom, target: r, targetPosition: o = zt.Top, center: u, offset: c, stepPosition: d }) {
  const h = Hv[i], m = Hv[o], g = { x: n.x + h.x * c, y: n.y + h.y * c }, p = { x: r.x + m.x * c, y: r.y + m.y * c }, y = tE({
    source: g,
    sourcePosition: i,
    target: p
  }), v = y.x !== 0 ? "x" : "y", _ = y[v];
  let b = [], w, S;
  const E = { x: 0, y: 0 }, R = { x: 0, y: 0 }, [, , T, M] = _5({
    sourceX: n.x,
    sourceY: n.y,
    targetX: r.x,
    targetY: r.y
  });
  if (h[v] * m[v] === -1) {
    v === "x" ? (w = u.x ?? g.x + (p.x - g.x) * d, S = u.y ?? (g.y + p.y) / 2) : (w = u.x ?? (g.x + p.x) / 2, S = u.y ?? g.y + (p.y - g.y) * d);
    const H = [
      { x: w, y: g.y },
      { x: w, y: p.y }
    ], U = [
      { x: g.x, y: S },
      { x: p.x, y: S }
    ];
    h[v] === _ ? b = v === "x" ? H : U : b = v === "x" ? U : H;
  } else {
    const H = [{ x: g.x, y: p.y }], U = [{ x: p.x, y: g.y }];
    if (v === "x" ? b = h.x === _ ? U : H : b = h.y === _ ? H : U, i === o) {
      const D = Math.abs(n[v] - r[v]);
      if (D <= c) {
        const q = Math.min(c - 1, c - D);
        h[v] === _ ? E[v] = (g[v] > n[v] ? -1 : 1) * q : R[v] = (p[v] > r[v] ? -1 : 1) * q;
      }
    }
    if (i !== o) {
      const D = v === "x" ? "y" : "x", q = h[v] === m[D], L = g[D] > p[D], V = g[D] < p[D];
      (h[v] === 1 && (!q && L || q && V) || h[v] !== 1 && (!q && V || q && L)) && (b = v === "x" ? H : U);
    }
    const j = { x: g.x + E.x, y: g.y + E.y }, X = { x: p.x + R.x, y: p.y + R.y }, K = Math.max(Math.abs(j.x - b[0].x), Math.abs(X.x - b[0].x)), P = Math.max(Math.abs(j.y - b[0].y), Math.abs(X.y - b[0].y));
    K >= P ? (w = (j.x + X.x) / 2, S = b[0].y) : (w = b[0].x, S = (j.y + X.y) / 2);
  }
  const z = { x: g.x + E.x, y: g.y + E.y }, O = { x: p.x + R.x, y: p.y + R.y }, C = [];
  for (const H of [n, z, ...b, O, r]) {
    const [U, j] = C.slice(-2);
    j && eE(U, j, H) && C.pop(), C.push(H);
  }
  return [C, w, S, T, M];
}
function aE(n, i, r, o) {
  const u = Math.min(Lv(n, i) / 2, Lv(i, r) / 2, o), { x: c, y: d } = i;
  if (n.x === c && c === r.x || n.y === d && d === r.y)
    return `L${c} ${d}`;
  if (n.y === d) {
    const g = n.x < r.x ? -1 : 1, p = n.y < r.y ? 1 : -1;
    return `L ${c + u * g},${d}Q ${c},${d} ${c},${d + u * p}`;
  }
  const h = n.x < r.x ? 1 : -1, m = n.y < r.y ? -1 : 1;
  return `L ${c},${d + u * m}Q ${c},${d} ${c + u * h},${d}`;
}
function Dm({ sourceX: n, sourceY: i, sourcePosition: r = zt.Bottom, targetX: o, targetY: u, targetPosition: c = zt.Top, borderRadius: d = 5, centerX: h, centerY: m, offset: g = 20, stepPosition: p = 0.5 }) {
  const [y, v, _, b, w] = nE({
    source: { x: n, y: i },
    sourcePosition: r,
    target: { x: o, y: u },
    targetPosition: c,
    center: { x: h, y: m },
    offset: g,
    stepPosition: p
  });
  let S = `M${y[0].x} ${y[0].y}`;
  for (let E = 1; E < y.length - 1; E++)
    S += aE(y[E - 1], y[E], y[E + 1], d);
  return S += `L${y[y.length - 1].x} ${y[y.length - 1].y}`, [S, v, _, b, w];
}
function Uv(n) {
  return n && !!(n.internals.handleBounds || n.handles?.length) && !!(n.measured.width || n.width || n.initialWidth);
}
function iE(n) {
  const { sourceNode: i, targetNode: r } = n;
  if (!Uv(i) || !Uv(r))
    return null;
  const o = i.internals.handleBounds || jv(i.handles), u = r.internals.handleBounds || jv(r.handles), c = Yv(o?.source ?? [], n.sourceHandle), d = Yv(
    // when connection type is loose we can define all handles as sources and connect source -> source
    n.connectionMode === ao.Strict ? u?.target ?? [] : (u?.target ?? []).concat(u?.source ?? []),
    n.targetHandle
  );
  if (!c || !d)
    return n.onError?.("008", ea.error008(c ? "target" : "source", {
      id: n.id,
      sourceHandle: n.sourceHandle,
      targetHandle: n.targetHandle
    })), null;
  const h = c?.position || zt.Bottom, m = d?.position || zt.Top, g = Ol(i, c, h), p = Ol(r, d, m);
  return {
    sourceX: g.x,
    sourceY: g.y,
    targetX: p.x,
    targetY: p.y,
    sourcePosition: h,
    targetPosition: m
  };
}
function jv(n) {
  if (!n)
    return null;
  const i = [], r = [];
  for (const o of n)
    o.width = o.width ?? 1, o.height = o.height ?? 1, o.type === "source" ? i.push(o) : o.type === "target" && r.push(o);
  return {
    source: i,
    target: r
  };
}
function Ol(n, i, r = zt.Left, o = !1) {
  const u = (i?.x ?? 0) + n.internals.positionAbsolute.x, c = (i?.y ?? 0) + n.internals.positionAbsolute.y, { width: d, height: h } = i ?? aa(n);
  if (o)
    return { x: u + d / 2, y: c + h / 2 };
  switch (i?.position ?? r) {
    case zt.Top:
      return { x: u + d / 2, y: c };
    case zt.Right:
      return { x: u + d, y: c + h / 2 };
    case zt.Bottom:
      return { x: u + d / 2, y: c + h };
    case zt.Left:
      return { x: u, y: c + h / 2 };
  }
}
function Yv(n, i) {
  return n && (i ? n.find((r) => r.id === i) : n[0]) || null;
}
function Om(n, i) {
  return n ? typeof n == "string" ? n : `${i ? `${i}__` : ""}${Object.keys(n).sort().map((o) => `${o}=${n[o]}`).join("&")}` : "";
}
function lE(n, { id: i, defaultColor: r, defaultMarkerStart: o, defaultMarkerEnd: u }) {
  const c = /* @__PURE__ */ new Set();
  return n.reduce((d, h) => ([h.markerStart || o, h.markerEnd || u].forEach((m) => {
    if (m && typeof m == "object") {
      const g = Om(m, i);
      c.has(g) || (d.push({ id: g, color: m.color || r, ...m }), c.add(g));
    }
  }), d), []).sort((d, h) => d.id.localeCompare(h.id));
}
const w5 = 1e3, rE = 10, M1 = {
  nodeOrigin: [0, 0],
  nodeExtent: Bu,
  elevateNodesOnSelect: !0,
  zIndexMode: "basic",
  defaults: {}
}, oE = {
  ...M1,
  checkEquality: !0
};
function T1(n, i) {
  const r = { ...n };
  for (const o in i)
    i[o] !== void 0 && (r[o] = i[o]);
  return r;
}
function uE(n, i, r) {
  const o = T1(M1, r);
  for (const u of n.values())
    if (u.parentId)
      N1(u, n, i, o);
    else {
      const c = Fu(u, o.nodeOrigin), d = Dl(u.extent) ? u.extent : o.nodeExtent, h = zl(c, d, aa(u));
      u.internals.positionAbsolute = h;
    }
}
function sE(n, i) {
  if (!n.handles)
    return n.measured ? i?.internals.handleBounds : void 0;
  const r = [], o = [];
  for (const u of n.handles) {
    const c = {
      id: u.id,
      width: u.width ?? 1,
      height: u.height ?? 1,
      nodeId: n.id,
      x: u.x,
      y: u.y,
      position: u.position,
      type: u.type
    };
    u.type === "source" ? r.push(c) : u.type === "target" && o.push(c);
  }
  return {
    source: r,
    target: o
  };
}
function A1(n) {
  return n === "manual";
}
function Bm(n, i, r, o = {}) {
  const u = T1(oE, o), c = { i: 0 }, d = new Map(i), h = u?.elevateNodesOnSelect && !A1(u.zIndexMode) ? w5 : 0;
  let m = n.length > 0, g = !1;
  i.clear(), r.clear();
  for (const p of n) {
    let y = d.get(p.id);
    if (u.checkEquality && p === y?.internals.userNode)
      i.set(p.id, y);
    else {
      const v = Fu(p, u.nodeOrigin), _ = Dl(p.extent) ? p.extent : u.nodeExtent, b = zl(v, _, aa(p));
      y = {
        ...u.defaults,
        ...p,
        measured: {
          width: p.measured?.width,
          height: p.measured?.height
        },
        internals: {
          positionAbsolute: b,
          // if user re-initializes the node or removes `measured` for whatever reason, we reset the handleBounds so that the node gets re-measured
          handleBounds: sE(p, y),
          z: S5(p, h, u.zIndexMode),
          userNode: p
        }
      }, i.set(p.id, y);
    }
    (y.measured === void 0 || y.measured.width === void 0 || y.measured.height === void 0) && !y.hidden && (m = !1), p.parentId && N1(y, i, r, o, c), g ||= p.selected ?? !1;
  }
  return { nodesInitialized: m, hasSelectedNodes: g };
}
function cE(n, i) {
  if (!n.parentId)
    return;
  const r = i.get(n.parentId);
  r ? r.set(n.id, n) : i.set(n.parentId, /* @__PURE__ */ new Map([[n.id, n]]));
}
function N1(n, i, r, o, u) {
  const { elevateNodesOnSelect: c, nodeOrigin: d, nodeExtent: h, zIndexMode: m } = T1(M1, o), g = n.parentId, p = i.get(g);
  if (!p) {
    console.warn(`Parent node ${g} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);
    return;
  }
  cE(n, r), u && !p.parentId && p.internals.rootParentIndex === void 0 && m === "auto" && (p.internals.rootParentIndex = ++u.i, p.internals.z = p.internals.z + u.i * rE), u && p.internals.rootParentIndex !== void 0 && (u.i = p.internals.rootParentIndex);
  const y = c && !A1(m) ? w5 : 0, { x: v, y: _, z: b } = fE(n, p, d, h, y, m), { positionAbsolute: w } = n.internals, S = v !== w.x || _ !== w.y;
  (S || b !== n.internals.z) && i.set(n.id, {
    ...n,
    internals: {
      ...n.internals,
      positionAbsolute: S ? { x: v, y: _ } : w,
      z: b
    }
  });
}
function S5(n, i, r) {
  const o = Wn(n.zIndex) ? n.zIndex : 0;
  return A1(r) ? o : o + (n.selected ? i : 0);
}
function fE(n, i, r, o, u, c) {
  const { x: d, y: h } = i.internals.positionAbsolute, m = aa(n), g = Fu(n, r), p = Dl(n.extent) ? zl(g, n.extent, m) : g;
  let y = zl({ x: d + p.x, y: h + p.y }, o, m);
  n.extent === "parent" && (y = u5(y, m, i));
  const v = S5(n, u, c), _ = i.internals.z ?? 0;
  return {
    x: y.x,
    y: y.y,
    z: _ >= v ? _ + 1 : v
  };
}
function C1(n, i, r, o = [0, 0]) {
  const u = [], c = /* @__PURE__ */ new Map();
  for (const d of n) {
    const h = i.get(d.parentId);
    if (!h)
      continue;
    const m = c.get(d.parentId)?.expandedRect ?? Lu(h), g = s5(m, d.rect);
    c.set(d.parentId, { expandedRect: g, parent: h });
  }
  return c.size > 0 && c.forEach(({ expandedRect: d, parent: h }, m) => {
    const g = h.internals.positionAbsolute, p = aa(h), y = h.origin ?? o, v = d.x < g.x ? Math.round(Math.abs(g.x - d.x)) : 0, _ = d.y < g.y ? Math.round(Math.abs(g.y - d.y)) : 0, b = Math.max(p.width, Math.round(d.width)), w = Math.max(p.height, Math.round(d.height)), S = (b - p.width) * y[0], E = (w - p.height) * y[1];
    (v > 0 || _ > 0 || S || E) && (u.push({
      id: m,
      type: "position",
      position: {
        x: h.position.x - v + S,
        y: h.position.y - _ + E
      }
    }), r.get(m)?.forEach((R) => {
      n.some((T) => T.id === R.id) || u.push({
        id: R.id,
        type: "position",
        position: {
          x: R.position.x + v,
          y: R.position.y + _
        }
      });
    })), (p.width < d.width || p.height < d.height || v || _) && u.push({
      id: m,
      type: "dimensions",
      setAttributes: !0,
      dimensions: {
        width: b + (v ? y[0] * v - S : 0),
        height: w + (_ ? y[1] * _ - E : 0)
      }
    });
  }), u;
}
function dE(n, i, r, o, u, c, d) {
  const h = o?.querySelector(".xyflow__viewport");
  let m = !1;
  if (!h)
    return { changes: [], updatedInternals: m };
  const g = [], p = window.getComputedStyle(h), { m22: y } = new window.DOMMatrixReadOnly(p.transform), v = [];
  for (const _ of n.values()) {
    const b = i.get(_.id);
    if (!b)
      continue;
    if (b.hidden) {
      i.set(b.id, {
        ...b,
        internals: {
          ...b.internals,
          handleBounds: void 0
        }
      }), m = !0;
      continue;
    }
    const w = E1(_.nodeElement), S = b.measured.width !== w.width || b.measured.height !== w.height;
    if (!!(w.width && w.height && (S || !b.internals.handleBounds || _.force))) {
      const R = _.nodeElement.getBoundingClientRect(), T = Dl(b.extent) ? b.extent : c;
      let { positionAbsolute: M } = b.internals;
      if (b.parentId && b.extent === "parent") {
        const O = i.get(b.parentId);
        O && (M = u5(M, w, O));
      } else T && (M = zl(M, T, w));
      const z = {
        ...b,
        measured: w,
        internals: {
          ...b.internals,
          positionAbsolute: M,
          handleBounds: {
            source: Ov("source", _.nodeElement, R, y, b.id),
            target: Ov("target", _.nodeElement, R, y, b.id)
          }
        }
      };
      i.set(b.id, z), b.parentId && N1(z, i, r, { nodeOrigin: u, zIndexMode: d }), m = !0, S && (g.push({
        id: b.id,
        type: "dimensions",
        dimensions: w
      }), b.expandParent && b.parentId && v.push({
        id: b.id,
        parentId: b.parentId,
        rect: Lu(z, u)
      }));
    }
  }
  if (v.length > 0) {
    const _ = C1(v, i, r, u);
    g.push(..._);
  }
  return { changes: g, updatedInternals: m };
}
async function hE({ delta: n, panZoom: i, transform: r, translateExtent: o, width: u, height: c }) {
  if (!i || !n.x && !n.y)
    return !1;
  const d = await i.setViewportConstrained({
    x: r[0] + n.x,
    y: r[1] + n.y,
    zoom: r[2]
  }, [
    [0, 0],
    [u, c]
  ], o);
  return !!d && (d.x !== r[0] || d.y !== r[1] || d.k !== r[2]);
}
function Xv(n, i, r, o, u, c) {
  let d = u;
  const h = o.get(d) || /* @__PURE__ */ new Map();
  o.set(d, h.set(r, i)), d = `${u}-${n}`;
  const m = o.get(d) || /* @__PURE__ */ new Map();
  if (o.set(d, m.set(r, i)), c) {
    d = `${u}-${n}-${c}`;
    const g = o.get(d) || /* @__PURE__ */ new Map();
    o.set(d, g.set(r, i));
  }
}
function E5(n, i, r) {
  n.clear(), i.clear();
  for (const o of r) {
    const { source: u, target: c, sourceHandle: d = null, targetHandle: h = null } = o, m = { edgeId: o.id, source: u, target: c, sourceHandle: d, targetHandle: h }, g = `${u}-${d}--${c}-${h}`, p = `${c}-${h}--${u}-${d}`;
    Xv("source", m, p, n, u, d), Xv("target", m, g, n, c, h), i.set(o.id, o);
  }
}
function M5(n, i) {
  if (!n.parentId)
    return !1;
  const r = i.get(n.parentId);
  return r ? r.selected ? !0 : M5(r, i) : !1;
}
function Vv(n, i, r) {
  let o = n;
  do {
    if (o?.matches?.(i))
      return !0;
    if (o === r)
      return !1;
    o = o?.parentElement;
  } while (o);
  return !1;
}
function mE(n, i, r, o, u) {
  const c = /* @__PURE__ */ new Map();
  for (const [d, h] of n)
    if ((u ? h.id === o : h.selected || h.id === o) && (u || !h.parentId || !M5(h, n)) && (h.draggable || i && typeof h.draggable > "u")) {
      const g = n.get(d);
      g && c.set(d, {
        id: d,
        position: g.position || { x: 0, y: 0 },
        distance: {
          x: r.x - g.internals.positionAbsolute.x,
          y: r.y - g.internals.positionAbsolute.y
        },
        extent: g.extent,
        parentId: g.parentId,
        origin: g.origin,
        expandParent: g.expandParent,
        internals: {
          positionAbsolute: g.internals.positionAbsolute || { x: 0, y: 0 }
        },
        measured: {
          width: g.measured.width ?? 0,
          height: g.measured.height ?? 0
        }
      });
    }
  return c;
}
function Ih({ nodeId: n, dragItems: i, nodeLookup: r, dragging: o = !0 }) {
  const u = [];
  for (const [d, h] of i) {
    const m = r.get(d)?.internals.userNode;
    m && u.push({
      ...m,
      position: h.position,
      dragging: o
    });
  }
  if (!n)
    return [u[0], u];
  const c = r.get(n)?.internals.userNode;
  return [
    c ? {
      ...c,
      position: i.get(n)?.position || c.position,
      dragging: o
    } : u[0],
    u
  ];
}
function gE({ dragItems: n, snapGrid: i, x: r, y: o }) {
  const u = n.values().next().value;
  if (!u)
    return null;
  const c = {
    x: r - u.distance.x,
    y: o - u.distance.y
  }, d = $u(c, i);
  return {
    x: d.x - c.x,
    y: d.y - c.y
  };
}
function pE({ onNodeMouseDown: n, getStoreItems: i, onDragStart: r, onDrag: o, onDragStop: u }) {
  let c = { x: null, y: null }, d = 0, h = /* @__PURE__ */ new Map(), m = !1, g = { x: 0, y: 0 }, p = null, y = !1, v = null, _ = !1, b = !1, w = null;
  function S({ noDragClassName: R, handleSelector: T, domNode: M, isSelectable: z, nodeId: O, nodeClickDistance: C = 0 }) {
    v = An(M);
    function H({ x: K, y: P }) {
      const { nodeLookup: D, nodeExtent: q, snapGrid: L, snapToGrid: V, nodeOrigin: k, onNodeDrag: Z, onSelectionDrag: W, onError: st, updateNodePositions: pt } = i();
      c = { x: K, y: P };
      let vt = !1;
      const B = h.size > 1, nt = B && q ? zm(Qu(h)) : null, mt = B && V ? gE({
        dragItems: h,
        snapGrid: L,
        x: K,
        y: P
      }) : null;
      for (const [ut, tt] of h) {
        if (!D.has(ut))
          continue;
        let gt = { x: K - tt.distance.x, y: P - tt.distance.y };
        V && (gt = mt ? {
          x: Math.round(gt.x + mt.x),
          y: Math.round(gt.y + mt.y)
        } : $u(gt, L));
        let xt = null;
        if (B && q && !tt.extent && nt) {
          const { positionAbsolute: St } = tt.internals, Bt = St.x - nt.x + q[0][0], Et = St.x + tt.measured.width - nt.x2 + q[1][0], Ut = St.y - nt.y + q[0][1], jt = St.y + tt.measured.height - nt.y2 + q[1][1];
          xt = [
            [Bt, Ut],
            [Et, jt]
          ];
        }
        const { position: dt, positionAbsolute: ht } = o5({
          nodeId: ut,
          nextPosition: gt,
          nodeLookup: D,
          nodeExtent: xt || q,
          nodeOrigin: k,
          onError: st
        });
        vt = vt || tt.position.x !== dt.x || tt.position.y !== dt.y, tt.position = dt, tt.internals.positionAbsolute = ht;
      }
      if (b = b || vt, !!vt && (pt(h, !0), w && (o || Z || !O && W))) {
        const [ut, tt] = Ih({
          nodeId: O,
          dragItems: h,
          nodeLookup: D
        });
        o?.(w, h, ut, tt), Z?.(w, ut, tt), O || W?.(w, tt);
      }
    }
    async function U() {
      if (!p)
        return;
      const { transform: K, panBy: P, autoPanSpeed: D, autoPanOnNodeDrag: q } = i();
      if (!q) {
        m = !1, cancelAnimationFrame(d);
        return;
      }
      const [L, V] = w1(g, p, D);
      (L !== 0 || V !== 0) && (c.x = (c.x ?? 0) - L / K[2], c.y = (c.y ?? 0) - V / K[2], await P({ x: L, y: V }) && H(c)), d = requestAnimationFrame(U);
    }
    function j(K) {
      const { nodeLookup: P, multiSelectionActive: D, nodesDraggable: q, transform: L, snapGrid: V, snapToGrid: k, selectNodesOnDrag: Z, onNodeDragStart: W, onSelectionDragStart: st, unselectNodesAndEdges: pt } = i();
      y = !0;
      const vt = !!O && !D && !P.get(O)?.selected;
      (!Z || !z) && !D && O && (P.get(O)?.selected || pt()), z && Z && O && n?.(O);
      const B = Su(K.sourceEvent, { transform: L, snapGrid: V, snapToGrid: k, containerBounds: p });
      if (c = B, h = mE(P, q, B, O, vt), h.size > 0 && (r || W || !O && st)) {
        const [nt, mt] = Ih({
          nodeId: O,
          dragItems: h,
          nodeLookup: P
        });
        r?.(K.sourceEvent, h, nt, mt), W?.(K.sourceEvent, nt, mt), O || st?.(K.sourceEvent, mt);
      }
    }
    const X = z3().clickDistance(C).on("start", (K) => {
      const { domNode: P, nodeDragThreshold: D, transform: q, snapGrid: L, snapToGrid: V } = i();
      p = P?.getBoundingClientRect() || null, _ = !1, b = !1, w = K.sourceEvent, D === 0 && j(K), c = Su(K.sourceEvent, { transform: q, snapGrid: L, snapToGrid: V, containerBounds: p }), g = ta(K.sourceEvent, p);
    }).on("drag", (K) => {
      const { autoPanOnNodeDrag: P, transform: D, snapGrid: q, snapToGrid: L, nodeDragThreshold: V, nodeLookup: k } = i(), Z = Su(K.sourceEvent, { transform: D, snapGrid: q, snapToGrid: L, containerBounds: p });
      if (w = K.sourceEvent, (K.sourceEvent.type === "touchmove" && K.sourceEvent.touches.length > 1 || // if user deletes a node while dragging, we need to abort the drag to prevent errors
      O && !k.has(O)) && (_ = !0), !_) {
        if (!m && P && y && (m = !0, U()), !y) {
          const W = ta(K.sourceEvent, p), st = W.x - g.x, pt = W.y - g.y;
          Math.sqrt(st * st + pt * pt) > V && j(K);
        }
        (c.x !== Z.xSnapped || c.y !== Z.ySnapped) && h && y && (g = ta(K.sourceEvent, p), H(Z));
      }
    }).on("end", (K) => {
      if (!y || _) {
        _ && h.size > 0 && i().updateNodePositions(h, !1);
        return;
      }
      if (m = !1, y = !1, cancelAnimationFrame(d), h.size > 0) {
        const { nodeLookup: P, updateNodePositions: D, onNodeDragStop: q, onSelectionDragStop: L } = i();
        if (b && (D(h, !1), b = !1), u || q || !O && L) {
          const [V, k] = Ih({
            nodeId: O,
            dragItems: h,
            nodeLookup: P,
            dragging: !1
          });
          u?.(K.sourceEvent, h, V, k), q?.(K.sourceEvent, V, k), O || L?.(K.sourceEvent, k);
        }
      }
    }).filter((K) => {
      const P = K.target;
      return !K.button && (!R || !Vv(P, `.${R}`, M)) && (!T || Vv(P, T, M));
    });
    v.call(X);
  }
  function E() {
    v?.on(".drag", null);
  }
  return {
    update: S,
    destroy: E
  };
}
function yE(n, i, r) {
  const o = [], u = {
    x: n.x - r,
    y: n.y - r,
    width: r * 2,
    height: r * 2
  };
  for (const c of i.values())
    vf(u, Lu(c)) > 0 && o.push(c);
  return o;
}
const vE = 250;
function xE(n, i, r, o) {
  let u = [], c = 1 / 0;
  const d = yE(n, r, i + vE);
  for (const h of d) {
    const m = [...h.internals.handleBounds?.source ?? [], ...h.internals.handleBounds?.target ?? []];
    for (const g of m) {
      if (o.nodeId === g.nodeId && o.type === g.type && o.id === g.id)
        continue;
      const { x: p, y } = Ol(h, g, g.position, !0), v = Math.sqrt(Math.pow(p - n.x, 2) + Math.pow(y - n.y, 2));
      v > i || (v < c ? (u = [{ ...g, x: p, y }], c = v) : v === c && u.push({ ...g, x: p, y }));
    }
  }
  if (!u.length)
    return null;
  if (u.length > 1) {
    const h = o.type === "source" ? "target" : "source";
    return u.find((m) => m.type === h) ?? u[0];
  }
  return u[0];
}
function T5(n, i, r, o, u, c = !1) {
  const d = o.get(n);
  if (!d)
    return null;
  const h = u === "strict" ? d.internals.handleBounds?.[i] : [...d.internals.handleBounds?.source ?? [], ...d.internals.handleBounds?.target ?? []], m = (r ? h?.find((g) => g.id === r) : h?.[0]) ?? null;
  return m && c ? { ...m, ...Ol(d, m, m.position, !0) } : m;
}
function A5(n, i) {
  return n || (i?.classList.contains("target") ? "target" : i?.classList.contains("source") ? "source" : null);
}
function _E(n, i) {
  let r = null;
  return i ? r = !0 : n && !i && (r = !1), r;
}
const N5 = () => !0;
function bE(n, { connectionMode: i, connectionRadius: r, handleId: o, nodeId: u, edgeUpdaterType: c, isTarget: d, domNode: h, nodeLookup: m, lib: g, autoPanOnConnect: p, flowId: y, panBy: v, cancelConnection: _, onConnectStart: b, onConnect: w, onConnectEnd: S, isValidConnection: E = N5, onReconnectEnd: R, updateConnection: T, getTransform: M, getFromHandle: z, autoPanSpeed: O, dragThreshold: C = 1, handleDomNode: H }) {
  const U = g5(n.target);
  let j = 0, X;
  const { x: K, y: P } = ta(n), D = A5(c, H), q = h?.getBoundingClientRect();
  let L = !1;
  if (!q || !D)
    return;
  const V = T5(u, D, o, m, i);
  if (!V)
    return;
  let k = ta(n, q), Z = !1, W = null, st = !1, pt = null;
  function vt() {
    if (!p || !q)
      return;
    const [dt, ht] = w1(k, q, O);
    v({ x: dt, y: ht }), j = requestAnimationFrame(vt);
  }
  const B = {
    ...V,
    nodeId: u,
    type: D,
    position: V.position
  }, nt = m.get(u);
  let ut = {
    inProgress: !0,
    isValid: null,
    from: Ol(nt, B, zt.Left, !0),
    fromHandle: B,
    fromPosition: B.position,
    fromNode: nt,
    to: k,
    toHandle: null,
    toPosition: Cv[B.position],
    toNode: null,
    pointer: k
  };
  function tt() {
    L = !0, T(ut), b?.(n, { nodeId: u, handleId: o, handleType: D });
  }
  C === 0 && tt();
  function gt(dt) {
    if (!L) {
      const { x: jt, y: Lt } = ta(dt), ae = jt - K, ge = Lt - P;
      if (!(ae * ae + ge * ge > C * C))
        return;
      tt();
    }
    if (!z() || !B) {
      xt(dt);
      return;
    }
    const ht = M();
    k = ta(dt, q), X = xE(Ku(k, ht, !1, [1, 1]), r, m, B), Z || (vt(), Z = !0);
    const St = C5(dt, {
      handle: X,
      connectionMode: i,
      fromNodeId: u,
      fromHandleId: o,
      fromType: d ? "target" : "source",
      isValidConnection: E,
      doc: U,
      lib: g,
      flowId: y,
      nodeLookup: m
    });
    pt = St.handleDomNode, W = St.connection, st = _E(!!X, St.isValid);
    const Bt = m.get(u), Et = Bt ? Ol(Bt, B, zt.Left, !0) : ut.from, Ut = {
      ...ut,
      from: Et,
      isValid: st,
      to: St.toHandle && st ? lo({ x: St.toHandle.x, y: St.toHandle.y }, ht) : k,
      toHandle: St.toHandle,
      toPosition: st && St.toHandle ? St.toHandle.position : Cv[B.position],
      toNode: St.toHandle ? m.get(St.toHandle.nodeId) : null,
      pointer: k
    };
    T(Ut), ut = Ut;
  }
  function xt(dt) {
    if (!("touches" in dt && dt.touches.length > 0)) {
      if (L) {
        (X || pt) && W && st && w?.(W);
        const { inProgress: ht, ...St } = ut, Bt = {
          ...St,
          toPosition: ut.toHandle ? ut.toPosition : null
        };
        S?.(dt, Bt), c && R?.(dt, Bt);
      }
      _(), cancelAnimationFrame(j), Z = !1, st = !1, W = null, pt = null, U.removeEventListener("mousemove", gt), U.removeEventListener("mouseup", xt), U.removeEventListener("touchmove", gt), U.removeEventListener("touchend", xt);
    }
  }
  U.addEventListener("mousemove", gt), U.addEventListener("mouseup", xt), U.addEventListener("touchmove", gt), U.addEventListener("touchend", xt);
}
function C5(n, { handle: i, connectionMode: r, fromNodeId: o, fromHandleId: u, fromType: c, doc: d, lib: h, flowId: m, isValidConnection: g = N5, nodeLookup: p }) {
  const y = c === "target", v = i ? d.querySelector(`.${h}-flow__handle[data-id="${m}-${i?.nodeId}-${i?.id}-${i?.type}"]`) : null, { x: _, y: b } = ta(n), w = d.elementFromPoint(_, b), S = w?.classList.contains(`${h}-flow__handle`) ? w : v, E = {
    handleDomNode: S,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if (S) {
    const R = A5(void 0, S), T = S.getAttribute("data-nodeid"), M = S.getAttribute("data-handleid"), z = S.classList.contains("connectable"), O = S.classList.contains("connectableend");
    if (!T || !R)
      return E;
    const C = {
      source: y ? T : o,
      sourceHandle: y ? M : u,
      target: y ? o : T,
      targetHandle: y ? u : M
    };
    E.connection = C;
    const U = z && O && (r === ao.Strict ? y && R === "source" || !y && R === "target" : T !== o || M !== u);
    E.isValid = U && g(C), E.toHandle = T5(T, R, M, p, r, !0);
  }
  return E;
}
const Hm = {
  onPointerDown: bE,
  isValid: C5
};
function wE({ domNode: n, panZoom: i, getTransform: r, getViewScale: o }) {
  const u = An(n);
  function c({ translateExtent: h, width: m, height: g, zoomStep: p = 1, pannable: y = !0, zoomable: v = !0, inversePan: _ = !1 }) {
    const b = (T) => {
      if (T.sourceEvent.type !== "wheel" || !i)
        return;
      const M = r(), z = T.sourceEvent.ctrlKey && Uu() ? 10 : 1, O = -T.sourceEvent.deltaY * (T.sourceEvent.deltaMode === 1 ? 0.05 : T.sourceEvent.deltaMode ? 1 : 2e-3) * p, C = M[2] * Math.pow(2, O * z);
      i.scaleTo(C);
    };
    let w = [0, 0];
    const S = (T) => {
      (T.sourceEvent.type === "mousedown" || T.sourceEvent.type === "touchstart") && (w = [
        T.sourceEvent.clientX ?? T.sourceEvent.touches[0].clientX,
        T.sourceEvent.clientY ?? T.sourceEvent.touches[0].clientY
      ]);
    }, E = (T) => {
      const M = r();
      if (T.sourceEvent.type !== "mousemove" && T.sourceEvent.type !== "touchmove" || !i)
        return;
      const z = [
        T.sourceEvent.clientX ?? T.sourceEvent.touches[0].clientX,
        T.sourceEvent.clientY ?? T.sourceEvent.touches[0].clientY
      ], O = [z[0] - w[0], z[1] - w[1]];
      w = z;
      const C = o() * Math.max(M[2], Math.log(M[2])) * (_ ? -1 : 1), H = {
        x: M[0] - O[0] * C,
        y: M[1] - O[1] * C
      }, U = [
        [0, 0],
        [m, g]
      ];
      i.setViewportConstrained({
        x: H.x,
        y: H.y,
        zoom: M[2]
      }, U, h);
    }, R = n5().on("start", S).on("zoom", y ? E : null).on("zoom.wheel", v ? b : null);
    u.call(R, {});
  }
  function d() {
    u.on("zoom", null);
  }
  return {
    update: c,
    destroy: d,
    pointer: Kn
  };
}
const Vf = (n) => ({
  x: n.x,
  y: n.y,
  zoom: n.k
}), Gh = ({ x: n, y: i, zoom: r }) => jf.translate(n, i).scale(r), Oi = (n, i) => n.target.closest(`.${i}`), R5 = (n, i) => i === 2 && Array.isArray(n) && n.includes(2), SE = (n) => ((n *= 2) <= 1 ? n * n * n : (n -= 2) * n * n + 2) / 2, Zh = (n, i = 0, r = SE, o = () => {
}) => {
  const u = typeof i == "number" && i > 0;
  return u || o(), u ? n.transition().duration(i).ease(r).on("end", o) : n;
}, z5 = (n) => {
  const i = n.ctrlKey && Uu() ? 10 : 1;
  return -n.deltaY * (n.deltaMode === 1 ? 0.05 : n.deltaMode ? 1 : 2e-3) * i;
};
function EE({ zoomPanValues: n, noWheelClassName: i, d3Selection: r, d3Zoom: o, panOnScrollMode: u, panOnScrollSpeed: c, zoomOnPinch: d, onPanZoomStart: h, onPanZoom: m, onPanZoomEnd: g }) {
  return (p) => {
    if (Oi(p, i))
      return p.ctrlKey && p.preventDefault(), !1;
    p.preventDefault(), p.stopImmediatePropagation();
    const y = r.property("__zoom").k || 1;
    if (p.ctrlKey && d) {
      const S = Kn(p), E = z5(p), R = y * Math.pow(2, E);
      o.scaleTo(r, R, S, p);
      return;
    }
    const v = p.deltaMode === 1 ? 20 : 1;
    let _ = u === El.Vertical ? 0 : p.deltaX * v, b = u === El.Horizontal ? 0 : p.deltaY * v;
    !Uu() && p.shiftKey && u !== El.Vertical && (_ = p.deltaY * v, b = 0), o.translateBy(
      r,
      -(_ / y) * c,
      -(b / y) * c,
      // @ts-ignore
      { internal: !0 }
    );
    const w = Vf(r.property("__zoom"));
    clearTimeout(n.panScrollTimeout), n.isPanScrolling ? m?.(p, w) : (n.isPanScrolling = !0, h?.(p, w)), n.panScrollTimeout = setTimeout(() => {
      g?.(p, w), n.isPanScrolling = !1;
    }, 150);
  };
}
function ME({ noWheelClassName: n, preventScrolling: i, d3ZoomHandler: r }) {
  return function(o, u) {
    const c = o.type === "wheel", d = !i && c && !o.ctrlKey, h = Oi(o, n);
    if (o.ctrlKey && c && h && o.preventDefault(), d || h)
      return null;
    o.preventDefault(), r.call(this, o, u);
  };
}
function TE({ zoomPanValues: n, onDraggingChange: i, onPanZoomStart: r }) {
  return (o) => {
    if (o.sourceEvent?.internal)
      return;
    const u = Vf(o.transform);
    n.mouseButton = o.sourceEvent?.button || 0, n.isZoomingOrPanning = !0, n.prevViewport = u, o.sourceEvent?.type === "mousedown" && i(!0), r && r?.(o.sourceEvent, u);
  };
}
function AE({ zoomPanValues: n, panOnDrag: i, onPaneContextMenu: r, onTransformChange: o, onPanZoom: u }) {
  return (c) => {
    n.usedRightMouseButton = !!(r && R5(i, n.mouseButton ?? 0)), c.sourceEvent?.sync || o([c.transform.x, c.transform.y, c.transform.k]), u && !c.sourceEvent?.internal && u?.(c.sourceEvent, Vf(c.transform));
  };
}
function NE({ zoomPanValues: n, panOnDrag: i, panOnScroll: r, onDraggingChange: o, onPanZoomEnd: u, onPaneContextMenu: c }) {
  return (d) => {
    if (!d.sourceEvent?.internal && (n.isZoomingOrPanning = !1, c && R5(i, n.mouseButton ?? 0) && !n.usedRightMouseButton && d.sourceEvent && c(d.sourceEvent), n.usedRightMouseButton = !1, o(!1), u)) {
      const h = Vf(d.transform);
      n.prevViewport = h, clearTimeout(n.timerId), n.timerId = setTimeout(
        () => {
          u?.(d.sourceEvent, h);
        },
        // we need a setTimeout for panOnScroll to suppress multiple end events fired during scroll
        r ? 150 : 0
      );
    }
  };
}
function CE({ panActivationKeyPressed: n, zoomActivationKeyPressed: i, zoomOnScroll: r, zoomOnPinch: o, panOnDrag: u, panOnScroll: c, zoomOnDoubleClick: d, userSelectionActive: h, noWheelClassName: m, noPanClassName: g, lib: p, connectionInProgress: y }) {
  return (v) => {
    const _ = i || r, b = o && v.ctrlKey, w = v.type === "wheel";
    if (v.button === 1 && v.type === "mousedown" && (Oi(v, `${p}-flow__node`) || Oi(v, `${p}-flow__edge`) || Oi(v, `${p}-flow__selection`) || Oi(v, `${p}-flow__nodesselection`)))
      return !0;
    if (!u && !_ && !c && !d && !o || h || y && !w || Oi(v, m) && w || Oi(v, g) && (!w || c && w && !i) || !o && v.ctrlKey && w)
      return !1;
    if (!o && v.type === "touchstart" && v.touches?.length > 1)
      return v.preventDefault(), !1;
    if (!_ && !c && !b && w || !u && (v.type === "mousedown" || v.type === "touchstart") || Array.isArray(u) && !u.includes(v.button) && v.type === "mousedown")
      return !1;
    const S = Array.isArray(u) && u.includes(v.button) || !v.button || v.button <= 1;
    return (!v.ctrlKey || w || n) && S;
  };
}
function RE({ domNode: n, minZoom: i, maxZoom: r, translateExtent: o, viewport: u, onPanZoom: c, onPanZoomStart: d, onPanZoomEnd: h, onDraggingChange: m }) {
  const g = {
    isZoomingOrPanning: !1,
    usedRightMouseButton: !1,
    prevViewport: {},
    mouseButton: 0,
    timerId: void 0,
    panScrollTimeout: void 0,
    isPanScrolling: !1
  }, p = n.getBoundingClientRect();
  let y = [
    [0, 0],
    [p.width, p.height]
  ];
  const v = typeof ResizeObserver < "u" ? new ResizeObserver((P) => {
    const D = P[0];
    D?.contentRect && (y = [
      [0, 0],
      [D.contentRect.width, D.contentRect.height]
    ]);
  }) : null;
  v?.observe(n);
  const _ = n5().extent(() => y).scaleExtent([i, r]).translateExtent(o), b = An(n).call(_);
  M({
    x: u.x,
    y: u.y,
    zoom: io(u.zoom, i, r)
  }, [
    [0, 0],
    [p.width, p.height]
  ], o);
  const w = b.on("wheel.zoom"), S = b.on("dblclick.zoom");
  _.wheelDelta(z5);
  async function E(P, D) {
    return b ? new Promise((q) => {
      _?.interpolate(D?.interpolate === "linear" ? wu : Fc).transform(Zh(b, D?.duration, D?.ease, () => q(!0)), P);
    }) : !1;
  }
  function R({ noWheelClassName: P, noPanClassName: D, onPaneContextMenu: q, userSelectionActive: L, panOnScroll: V, panOnDrag: k, panOnScrollMode: Z, panOnScrollSpeed: W, preventScrolling: st, zoomOnPinch: pt, zoomOnScroll: vt, zoomOnDoubleClick: B, panActivationKeyPressed: nt = !1, zoomActivationKeyPressed: mt, lib: ut, onTransformChange: tt, connectionInProgress: gt, paneClickDistance: xt, selectionOnDrag: dt }) {
    L && !g.isZoomingOrPanning && _.on("zoom", null);
    const ht = V && !mt && !L;
    _.clickDistance(dt ? 1 / 0 : !Wn(xt) || xt < 0 ? 0 : xt);
    const St = ht ? EE({
      zoomPanValues: g,
      noWheelClassName: P,
      d3Selection: b,
      d3Zoom: _,
      panOnScrollMode: Z,
      panOnScrollSpeed: W,
      zoomOnPinch: pt,
      onPanZoomStart: d,
      onPanZoom: c,
      onPanZoomEnd: h
    }) : ME({
      noWheelClassName: P,
      preventScrolling: st,
      d3ZoomHandler: w
    });
    b.on("wheel.zoom", St, { passive: !1 });
    const Bt = TE({
      zoomPanValues: g,
      onDraggingChange: m,
      onPanZoomStart: d
    });
    _.on("start", Bt);
    const Et = AE({
      zoomPanValues: g,
      panOnDrag: k,
      onPaneContextMenu: !!q,
      onPanZoom: c,
      onTransformChange: tt
    });
    _.on("zoom", Et);
    const Ut = NE({
      zoomPanValues: g,
      panOnDrag: k,
      panOnScroll: V,
      onPaneContextMenu: q,
      onPanZoomEnd: h,
      onDraggingChange: m
    });
    _.on("end", Ut);
    const jt = CE({
      panActivationKeyPressed: nt,
      zoomActivationKeyPressed: mt,
      panOnDrag: k,
      zoomOnScroll: vt,
      panOnScroll: V,
      zoomOnDoubleClick: B,
      zoomOnPinch: pt,
      userSelectionActive: L,
      noPanClassName: D,
      noWheelClassName: P,
      lib: ut,
      connectionInProgress: gt
    });
    _.filter(jt), B ? b.on("dblclick.zoom", S) : b.on("dblclick.zoom", null);
  }
  function T() {
    _.on("zoom", null), v?.disconnect();
  }
  async function M(P, D, q) {
    const L = Gh(P), V = _?.constrain()(L, D, q);
    return V && await E(V), V;
  }
  async function z(P, D) {
    const q = Gh(P);
    return await E(q, D), q;
  }
  function O(P) {
    if (b) {
      const D = Gh(P), q = b.property("__zoom");
      (q.k !== P.zoom || q.x !== P.x || q.y !== P.y) && _?.transform(b, D, null, { sync: !0 });
    }
  }
  function C() {
    const P = b ? e5(b.node()) : { x: 0, y: 0, k: 1 };
    return { x: P.x, y: P.y, zoom: P.k };
  }
  async function H(P, D) {
    return b ? new Promise((q) => {
      _?.interpolate(D?.interpolate === "linear" ? wu : Fc).scaleTo(Zh(b, D?.duration, D?.ease, () => q(!0)), P);
    }) : !1;
  }
  async function U(P, D) {
    return b ? new Promise((q) => {
      _?.interpolate(D?.interpolate === "linear" ? wu : Fc).scaleBy(Zh(b, D?.duration, D?.ease, () => q(!0)), P);
    }) : !1;
  }
  function j(P) {
    _?.scaleExtent(P);
  }
  function X(P) {
    _?.translateExtent(P);
  }
  function K(P) {
    const D = !Wn(P) || P < 0 ? 0 : P;
    _?.clickDistance(D);
  }
  return {
    update: R,
    destroy: T,
    setViewport: z,
    setViewportConstrained: M,
    getViewport: C,
    scaleTo: H,
    scaleBy: U,
    setScaleExtent: j,
    setTranslateExtent: X,
    syncViewport: O,
    setClickDistance: K
  };
}
var ro;
(function(n) {
  n.Line = "line", n.Handle = "handle";
})(ro || (ro = {}));
function zE({ width: n, prevWidth: i, height: r, prevHeight: o, affectsX: u, affectsY: c }) {
  const d = n - i, h = r - o, m = [d > 0 ? 1 : d < 0 ? -1 : 0, h > 0 ? 1 : h < 0 ? -1 : 0];
  return d && u && (m[0] = m[0] * -1), h && c && (m[1] = m[1] * -1), m;
}
function qv(n) {
  const i = n.includes("right") || n.includes("left"), r = n.includes("bottom") || n.includes("top"), o = n.includes("left"), u = n.includes("top");
  return {
    isHorizontal: i,
    isVertical: r,
    affectsX: o,
    affectsY: u
  };
}
function Ai(n, i) {
  return Math.max(0, i - n);
}
function Ni(n, i) {
  return Math.max(0, n - i);
}
function Hc(n, i, r) {
  return Math.max(0, i - n, n - r);
}
function kv(n, i) {
  return n ? !i : i;
}
function DE(n, i, r, o, u, c, d, h) {
  let { affectsX: m, affectsY: g } = i;
  const { isHorizontal: p, isVertical: y } = i, v = p && y, { xSnapped: _, ySnapped: b } = r, { minWidth: w, maxWidth: S, minHeight: E, maxHeight: R } = o, { x: T, y: M, width: z, height: O, aspectRatio: C } = n;
  let H = Math.floor(p ? _ - n.pointerX : 0), U = Math.floor(y ? b - n.pointerY : 0);
  const j = z + (m ? -H : H), X = O + (g ? -U : U), K = -c[0] * z, P = -c[1] * O;
  let D = Hc(j, w, S), q = Hc(X, E, R);
  if (d) {
    let k = 0, Z = 0;
    m && H < 0 ? k = Ai(T + H + K, d[0][0]) : !m && H > 0 && (k = Ni(T + j + K, d[1][0])), g && U < 0 ? Z = Ai(M + U + P, d[0][1]) : !g && U > 0 && (Z = Ni(M + X + P, d[1][1])), D = Math.max(D, k), q = Math.max(q, Z);
  }
  if (h) {
    let k = 0, Z = 0;
    m && H > 0 ? k = Ni(T + H, h[0][0]) : !m && H < 0 && (k = Ai(T + j, h[1][0])), g && U > 0 ? Z = Ni(M + U, h[0][1]) : !g && U < 0 && (Z = Ai(M + X, h[1][1])), D = Math.max(D, k), q = Math.max(q, Z);
  }
  if (u) {
    if (p) {
      const k = Hc(j / C, E, R) * C;
      if (D = Math.max(D, k), d) {
        let Z = 0;
        !m && !g || m && !g && v ? Z = Ni(M + P + j / C, d[1][1]) * C : Z = Ai(M + P + (m ? H : -H) / C, d[0][1]) * C, D = Math.max(D, Z);
      }
      if (h) {
        let Z = 0;
        !m && !g || m && !g && v ? Z = Ai(M + j / C, h[1][1]) * C : Z = Ni(M + (m ? H : -H) / C, h[0][1]) * C, D = Math.max(D, Z);
      }
    }
    if (y) {
      const k = Hc(X * C, w, S) / C;
      if (q = Math.max(q, k), d) {
        let Z = 0;
        !m && !g || g && !m && v ? Z = Ni(T + X * C + K, d[1][0]) / C : Z = Ai(T + (g ? U : -U) * C + K, d[0][0]) / C, q = Math.max(q, Z);
      }
      if (h) {
        let Z = 0;
        !m && !g || g && !m && v ? Z = Ai(T + X * C, h[1][0]) / C : Z = Ni(T + (g ? U : -U) * C, h[0][0]) / C, q = Math.max(q, Z);
      }
    }
  }
  U = U + (U < 0 ? q : -q), H = H + (H < 0 ? D : -D), u && (v ? j > X * C ? U = (kv(m, g) ? -H : H) / C : H = (kv(m, g) ? -U : U) * C : p ? (U = H / C, g = m) : (H = U * C, m = g));
  const L = m ? T + H : T, V = g ? M + U : M;
  return {
    width: z + (m ? -H : H),
    height: O + (g ? -U : U),
    x: c[0] * H * (m ? -1 : 1) + L,
    y: c[1] * U * (g ? -1 : 1) + V
  };
}
const D5 = { width: 0, height: 0, x: 0, y: 0 }, OE = {
  ...D5,
  pointerX: 0,
  pointerY: 0,
  aspectRatio: 1
};
function BE(n, i, r) {
  const o = i.position.x + n.position.x, u = i.position.y + n.position.y, c = n.measured.width ?? 0, d = n.measured.height ?? 0, h = r[0] * c, m = r[1] * d;
  return [
    [o - h, u - m],
    [o + c - h, u + d - m]
  ];
}
function HE({ domNode: n, nodeId: i, getStoreItems: r, onChange: o, onEnd: u }) {
  const c = An(n);
  let d = {
    controlDirection: qv("bottom-right"),
    boundaries: {
      minWidth: 0,
      minHeight: 0,
      maxWidth: Number.MAX_VALUE,
      maxHeight: Number.MAX_VALUE
    },
    resizeDirection: void 0,
    keepAspectRatio: !1
  };
  function h({ controlPosition: g, boundaries: p, keepAspectRatio: y, resizeDirection: v, onResizeStart: _, onResize: b, onResizeEnd: w, shouldResize: S }) {
    let E = { ...D5 }, R = { ...OE };
    d = {
      boundaries: p,
      resizeDirection: v,
      keepAspectRatio: y,
      controlDirection: qv(g)
    };
    let T, M = null, z = [], O, C, H;
    const U = z3().on("start", (j) => {
      const { nodeLookup: X, transform: K, snapGrid: P, snapToGrid: D, nodeOrigin: q, paneDomNode: L } = r();
      if (T = X.get(i), !T)
        return;
      M = L?.getBoundingClientRect() ?? null;
      const { xSnapped: V, ySnapped: k } = Su(j.sourceEvent, {
        transform: K,
        snapGrid: P,
        snapToGrid: D,
        containerBounds: M
      });
      E = {
        width: T.measured.width ?? 0,
        height: T.measured.height ?? 0,
        x: T.position.x ?? 0,
        y: T.position.y ?? 0
      }, R = {
        ...E,
        pointerX: V,
        pointerY: k,
        aspectRatio: E.width / E.height
      }, O = void 0, C = Dl(T.extent) ? T.extent : void 0, T.parentId && (T.extent === "parent" || T.expandParent) && (O = X.get(T.parentId)), O && T.extent === "parent" && (C = [
        [0, 0],
        [O.measured.width, O.measured.height]
      ]), z = [], H = void 0;
      for (const [Z, W] of X)
        if (W.parentId === i && (z.push({
          id: Z,
          position: { ...W.position },
          extent: W.extent
        }), W.extent === "parent" || W.expandParent)) {
          const st = BE(W, T, W.origin ?? q);
          H ? H = [
            [Math.min(st[0][0], H[0][0]), Math.min(st[0][1], H[0][1])],
            [Math.max(st[1][0], H[1][0]), Math.max(st[1][1], H[1][1])]
          ] : H = st;
        }
      _?.(j, { ...E });
    }).on("drag", (j) => {
      const { transform: X, snapGrid: K, snapToGrid: P, nodeOrigin: D } = r(), q = Su(j.sourceEvent, {
        transform: X,
        snapGrid: K,
        snapToGrid: P,
        containerBounds: M
      }), L = [];
      if (!T)
        return;
      const { x: V, y: k, width: Z, height: W } = E, st = {}, pt = T.origin ?? D, { width: vt, height: B, x: nt, y: mt } = DE(R, d.controlDirection, q, d.boundaries, d.keepAspectRatio, pt, C, H), ut = vt !== Z, tt = B !== W, gt = nt !== V && ut, xt = mt !== k && tt;
      if (!gt && !xt && !ut && !tt)
        return;
      const dt = {
        prevValues: { ...E },
        startX: R.x,
        startY: R.y,
        childNodes: z.map((Et) => ({
          ...Et,
          position: { ...Et.position }
        }))
      };
      if ((gt || xt || pt[0] === 1 || pt[1] === 1) && (st.x = gt ? nt : E.x, st.y = xt ? mt : E.y, E.x = st.x, E.y = st.y, z.length > 0)) {
        const Et = nt - V, Ut = mt - k;
        for (const jt of z)
          jt.position = {
            x: jt.position.x - Et + pt[0] * (vt - Z),
            y: jt.position.y - Ut + pt[1] * (B - W)
          }, L.push(jt);
      }
      if ((ut || tt) && (st.width = ut && (!d.resizeDirection || d.resizeDirection === "horizontal") ? vt : E.width, st.height = tt && (!d.resizeDirection || d.resizeDirection === "vertical") ? B : E.height, E.width = st.width, E.height = st.height), O && T.expandParent) {
        const Et = pt[0] * (st.width ?? 0);
        st.x && st.x < Et && (E.x = Et, R.x = R.x - (st.x - Et));
        const Ut = pt[1] * (st.height ?? 0);
        st.y && st.y < Ut && (E.y = Ut, R.y = R.y - (st.y - Ut));
      }
      const ht = zE({
        width: E.width,
        prevWidth: Z,
        height: E.height,
        prevHeight: W,
        affectsX: d.controlDirection.affectsX,
        affectsY: d.controlDirection.affectsY
      }), St = { ...E, direction: ht };
      if (S?.(j, St) === !1) {
        E = dt.prevValues, R.x = dt.startX, R.y = dt.startY, z.forEach((Et, Ut) => {
          Et.position = dt.childNodes[Ut].position;
        });
        return;
      }
      b?.(j, St), o(st, L);
    }).on("end", (j) => {
      w?.(j, { ...E }), u?.({ ...E });
    });
    c.call(U);
  }
  function m() {
    c.on(".drag", null);
  }
  return {
    update: h,
    destroy: m
  };
}
var Fh = { exports: {} }, Qh = {}, $h = { exports: {} }, Kh = {};
var Iv;
function LE() {
  if (Iv) return Kh;
  Iv = 1;
  var n = Iu();
  function i(y, v) {
    return y === v && (y !== 0 || 1 / y === 1 / v) || y !== y && v !== v;
  }
  var r = typeof Object.is == "function" ? Object.is : i, o = n.useState, u = n.useEffect, c = n.useLayoutEffect, d = n.useDebugValue;
  function h(y, v) {
    var _ = v(), b = o({ inst: { value: _, getSnapshot: v } }), w = b[0].inst, S = b[1];
    return c(
      function() {
        w.value = _, w.getSnapshot = v, m(w) && S({ inst: w });
      },
      [y, _, v]
    ), u(
      function() {
        return m(w) && S({ inst: w }), y(function() {
          m(w) && S({ inst: w });
        });
      },
      [y]
    ), d(_), _;
  }
  function m(y) {
    var v = y.getSnapshot;
    y = y.value;
    try {
      var _ = v();
      return !r(y, _);
    } catch {
      return !0;
    }
  }
  function g(y, v) {
    return v();
  }
  var p = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? g : h;
  return Kh.useSyncExternalStore = n.useSyncExternalStore !== void 0 ? n.useSyncExternalStore : p, Kh;
}
var Gv;
function UE() {
  return Gv || (Gv = 1, $h.exports = LE()), $h.exports;
}
var Zv;
function jE() {
  if (Zv) return Qh;
  Zv = 1;
  var n = Iu(), i = UE();
  function r(g, p) {
    return g === p && (g !== 0 || 1 / g === 1 / p) || g !== g && p !== p;
  }
  var o = typeof Object.is == "function" ? Object.is : r, u = i.useSyncExternalStore, c = n.useRef, d = n.useEffect, h = n.useMemo, m = n.useDebugValue;
  return Qh.useSyncExternalStoreWithSelector = function(g, p, y, v, _) {
    var b = c(null);
    if (b.current === null) {
      var w = { hasValue: !1, value: null };
      b.current = w;
    } else w = b.current;
    b = h(
      function() {
        function E(O) {
          if (!R) {
            if (R = !0, T = O, O = v(O), _ !== void 0 && w.hasValue) {
              var C = w.value;
              if (_(C, O))
                return M = C;
            }
            return M = O;
          }
          if (C = M, o(T, O)) return C;
          var H = v(O);
          return _ !== void 0 && _(C, H) ? (T = O, C) : (T = O, M = H);
        }
        var R = !1, T, M, z = y === void 0 ? null : y;
        return [
          function() {
            return E(p());
          },
          z === null ? void 0 : function() {
            return E(z());
          }
        ];
      },
      [p, y, v, _]
    );
    var S = u(g, b[0], b[1]);
    return d(
      function() {
        w.hasValue = !0, w.value = S;
      },
      [S]
    ), m(S), S;
  }, Qh;
}
var Fv;
function YE() {
  return Fv || (Fv = 1, Fh.exports = jE()), Fh.exports;
}
var XE = YE();
const VE = /* @__PURE__ */ g3(XE), qE = {}, Qv = (n) => {
  let i;
  const r = /* @__PURE__ */ new Set(), o = (p, y) => {
    const v = typeof p == "function" ? p(i) : p;
    if (!Object.is(v, i)) {
      const _ = i;
      i = y ?? (typeof v != "object" || v === null) ? v : Object.assign({}, i, v), r.forEach((b) => b(i, _));
    }
  }, u = () => i, m = { setState: o, getState: u, getInitialState: () => g, subscribe: (p) => (r.add(p), () => r.delete(p)), destroy: () => {
    (qE ? "production" : void 0) !== "production" && console.warn(
      "[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."
    ), r.clear();
  } }, g = i = n(o, u, m);
  return m;
}, kE = (n) => n ? Qv(n) : Qv, { useDebugValue: IE } = W6, { useSyncExternalStoreWithSelector: GE } = VE, ZE = (n) => n;
function O5(n, i = ZE, r) {
  const o = GE(
    n.subscribe,
    n.getState,
    n.getServerState || n.getInitialState,
    i,
    r
  );
  return IE(o), o;
}
const $v = (n, i) => {
  const r = kE(n), o = (u, c = i) => O5(r, u, c);
  return Object.assign(o, r), o;
}, FE = (n, i) => n ? $v(n, i) : $v;
function we(n, i) {
  if (Object.is(n, i))
    return !0;
  if (typeof n != "object" || n === null || typeof i != "object" || i === null)
    return !1;
  if (n instanceof Map && i instanceof Map) {
    if (n.size !== i.size) return !1;
    for (const [o, u] of n)
      if (!Object.is(u, i.get(o)))
        return !1;
    return !0;
  }
  if (n instanceof Set && i instanceof Set) {
    if (n.size !== i.size) return !1;
    for (const o of n)
      if (!i.has(o))
        return !1;
    return !0;
  }
  const r = Object.keys(n);
  if (r.length !== Object.keys(i).length)
    return !1;
  for (const o of r)
    if (!Object.prototype.hasOwnProperty.call(i, o) || !Object.is(n[o], i[o]))
      return !1;
  return !0;
}
p3();
const qf = at.createContext(null), QE = qf.Provider, B5 = ea.error001("react");
function Wt(n, i) {
  const r = at.useContext(qf);
  if (r === null)
    throw new Error(B5);
  return O5(r, n, i);
}
function pe() {
  const n = at.useContext(qf);
  if (n === null)
    throw new Error(B5);
  return at.useMemo(() => ({
    getState: n.getState,
    setState: n.setState,
    subscribe: n.subscribe
  }), [n]);
}
const Kv = { display: "none" }, $E = {
  position: "absolute",
  width: 1,
  height: 1,
  margin: -1,
  border: 0,
  padding: 0,
  overflow: "hidden",
  clip: "rect(0px, 0px, 0px, 0px)",
  clipPath: "inset(100%)"
}, H5 = "react-flow__node-desc", L5 = "react-flow__edge-desc", KE = "react-flow__aria-live", PE = (n) => n.ariaLiveMessage, JE = (n) => n.ariaLabelConfig;
function WE({ rfId: n }) {
  const i = Wt(PE);
  return N.jsx("div", { id: `${KE}-${n}`, "aria-live": "assertive", "aria-atomic": "true", style: $E, children: i });
}
function t7({ rfId: n, disableKeyboardA11y: i }) {
  const r = Wt(JE);
  return N.jsxs(N.Fragment, { children: [N.jsx("div", { id: `${H5}-${n}`, style: Kv, children: i ? r["node.a11yDescription.default"] : r["node.a11yDescription.keyboardDisabled"] }), N.jsx("div", { id: `${L5}-${n}`, style: Kv, children: r["edge.a11yDescription.default"] }), !i && N.jsx(WE, { rfId: n })] });
}
const kf = at.forwardRef(({ position: n = "top-left", children: i, className: r, style: o, ...u }, c) => {
  const d = `${n}`.split("-");
  return N.jsx("div", { className: He(["react-flow__panel", r, ...d]), style: o, ref: c, ...u, children: i });
});
kf.displayName = "Panel";
const Pv = "https://reactflow.dev?utm_source=attribution";
function e7({ proOptions: n, position: i = "bottom-right" }) {
  return at.useEffect(() => {
  }, []), n?.hideAttribution ? null : N.jsx(kf, { position: i, className: "react-flow__attribution", "data-message": `Please only hide this attribution when you are subscribed to React Flow Pro: ${Pv}`, children: N.jsx("a", { href: Pv, target: "_blank", rel: "noopener noreferrer", "aria-label": "React Flow attribution", children: "React Flow" }) });
}
const n7 = (n) => {
  const i = [], r = [];
  for (const [, o] of n.nodeLookup)
    o.selected && i.push(o.internals.userNode);
  for (const [, o] of n.edgeLookup)
    o.selected && r.push(o);
  return { selectedNodes: i, selectedEdges: r };
}, Lc = (n) => n.id;
function a7(n, i) {
  return we(n.selectedNodes.map(Lc), i.selectedNodes.map(Lc)) && we(n.selectedEdges.map(Lc), i.selectedEdges.map(Lc));
}
function i7({ onSelectionChange: n }) {
  const i = pe(), { selectedNodes: r, selectedEdges: o } = Wt(n7, a7);
  return at.useEffect(() => {
    const u = { nodes: r, edges: o };
    n?.(u), i.getState().onSelectionChangeHandlers.forEach((c) => c(u));
  }, [r, o, n]), null;
}
const l7 = (n) => !!n.onSelectionChangeHandlers;
function r7({ onSelectionChange: n }) {
  const i = Wt(l7);
  return n || i ? N.jsx(i7, { onSelectionChange: n }) : null;
}
const U5 = [0, 0], o7 = { x: 0, y: 0, zoom: 1 }, u7 = [
  "nodes",
  "edges",
  "defaultNodes",
  "defaultEdges",
  "onConnect",
  "onConnectStart",
  "onConnectEnd",
  "onClickConnectStart",
  "onClickConnectEnd",
  "nodesDraggable",
  "autoPanOnNodeFocus",
  "nodesConnectable",
  "nodesFocusable",
  "edgesFocusable",
  "edgesReconnectable",
  "elevateNodesOnSelect",
  "elevateEdgesOnSelect",
  "minZoom",
  "maxZoom",
  "nodeExtent",
  "onNodesChange",
  "onEdgesChange",
  "elementsSelectable",
  "connectionMode",
  "snapGrid",
  "snapToGrid",
  "translateExtent",
  "connectOnClick",
  "defaultEdgeOptions",
  "fitView",
  "fitViewOptions",
  "onNodesDelete",
  "onEdgesDelete",
  "onDelete",
  "onNodeDrag",
  "onNodeDragStart",
  "onNodeDragStop",
  "onSelectionDrag",
  "onSelectionDragStart",
  "onSelectionDragStop",
  "onMoveStart",
  "onMove",
  "onMoveEnd",
  "noPanClassName",
  "nodeOrigin",
  "autoPanOnConnect",
  "autoPanOnNodeDrag",
  "onError",
  "connectionRadius",
  "isValidConnection",
  "selectNodesOnDrag",
  "nodeDragThreshold",
  "connectionDragThreshold",
  "onBeforeDelete",
  "debug",
  "autoPanSpeed",
  "ariaLabelConfig",
  "zIndexMode"
], Jv = [...u7, "rfId"], s7 = (n) => ({
  setNodes: n.setNodes,
  setEdges: n.setEdges,
  setMinZoom: n.setMinZoom,
  setMaxZoom: n.setMaxZoom,
  setTranslateExtent: n.setTranslateExtent,
  setNodeExtent: n.setNodeExtent,
  reset: n.reset,
  setDefaultNodesAndEdges: n.setDefaultNodesAndEdges
}), Wv = {
  /*
   * these are values that are also passed directly to other components
   * than the StoreUpdater. We can reduce the number of setStore calls
   * by setting the same values here as prev fields.
   */
  translateExtent: Bu,
  nodeOrigin: U5,
  minZoom: 0.5,
  maxZoom: 2,
  elementsSelectable: !0,
  noPanClassName: "nopan",
  rfId: "1"
};
function c7(n) {
  const { setNodes: i, setEdges: r, setMinZoom: o, setMaxZoom: u, setTranslateExtent: c, setNodeExtent: d, reset: h, setDefaultNodesAndEdges: m } = Wt(s7, we), g = pe();
  at.useEffect(() => (m(n.defaultNodes, n.defaultEdges), () => {
    p.current = Wv, h();
  }), []);
  const p = at.useRef(Wv);
  return at.useEffect(
    () => {
      for (const y of Jv) {
        const v = n[y], _ = p.current[y];
        v !== _ && (typeof n[y] > "u" || (y === "nodes" ? i(v) : y === "edges" ? r(v) : y === "minZoom" ? o(v) : y === "maxZoom" ? u(v) : y === "translateExtent" ? c(v) : y === "nodeExtent" ? d(v) : y === "ariaLabelConfig" ? g.setState({ ariaLabelConfig: F8(v) }) : y === "fitView" ? g.setState({ fitViewQueued: v }) : y === "fitViewOptions" ? g.setState({ fitViewOptions: v }) : g.setState({ [y]: v })));
      }
      p.current = n;
    },
    // Only re-run the effect if one of the fields we track changes
    Jv.map((y) => n[y])
  ), null;
}
function tx() {
  return typeof window > "u" || !window.matchMedia ? null : window.matchMedia("(prefers-color-scheme: dark)");
}
function f7(n) {
  const [i, r] = at.useState(n === "system" ? null : n);
  return at.useEffect(() => {
    if (n !== "system") {
      r(n);
      return;
    }
    const o = tx(), u = () => r(o?.matches ? "dark" : "light");
    return u(), o?.addEventListener("change", u), () => {
      o?.removeEventListener("change", u);
    };
  }, [n]), i !== null ? i : tx()?.matches ? "dark" : "light";
}
const ex = typeof document < "u" ? document : null;
function ju(n = null, i = { target: ex, actInsideInputWithModifier: !0 }) {
  const [r, o] = at.useState(!1), u = at.useRef(!1), c = at.useRef(/* @__PURE__ */ new Set([])), [d, h] = at.useMemo(() => {
    if (n !== null) {
      const g = (Array.isArray(n) ? n : [n]).filter((y) => typeof y == "string").map((y) => y.replace(/\+/g, `
`).replace(`

`, `
+`).split(`
`)), p = g.reduce((y, v) => y.concat(...v), []);
      return [g, p];
    }
    return [[], []];
  }, [n]);
  return at.useEffect(() => {
    const m = i?.target ?? ex, g = i?.actInsideInputWithModifier ?? !0;
    if (n !== null) {
      const p = (_) => {
        if (u.current = _.ctrlKey || _.metaKey || _.shiftKey || _.altKey, (!u.current || u.current && !g) && p5(_))
          return !1;
        const w = ax(_.code, h);
        if (c.current.add(_[w]), nx(d, c.current, !1)) {
          const S = _.composedPath?.()?.[0] || _.target, E = S?.nodeName === "BUTTON" || S?.nodeName === "A";
          i.preventDefault !== !1 && (u.current || !E) && _.preventDefault(), o(!0);
        }
      }, y = (_) => {
        const b = ax(_.code, h);
        nx(d, c.current, !0) ? (o(!1), c.current.clear()) : c.current.delete(_[b]), _.key === "Meta" && c.current.clear(), u.current = !1;
      }, v = () => {
        c.current.clear(), o(!1);
      };
      return m?.addEventListener("keydown", p), m?.addEventListener("keyup", y), window.addEventListener("blur", v), window.addEventListener("contextmenu", v), () => {
        m?.removeEventListener("keydown", p), m?.removeEventListener("keyup", y), window.removeEventListener("blur", v), window.removeEventListener("contextmenu", v);
      };
    }
  }, [n, o]), r;
}
function nx(n, i, r) {
  return n.filter((o) => r || o.length === i.size).some((o) => o.every((u) => i.has(u)));
}
function ax(n, i) {
  return i.includes(n) ? "code" : "key";
}
const d7 = () => {
  const n = pe();
  return at.useMemo(() => ({
    zoomIn: async (i) => {
      const { panZoom: r } = n.getState();
      return r ? r.scaleBy(1.2, i) : !1;
    },
    zoomOut: async (i) => {
      const { panZoom: r } = n.getState();
      return r ? r.scaleBy(1 / 1.2, i) : !1;
    },
    zoomTo: async (i, r) => {
      const { panZoom: o } = n.getState();
      return o ? o.scaleTo(i, r) : !1;
    },
    getZoom: () => n.getState().transform[2],
    setViewport: async (i, r) => {
      const { transform: [o, u, c], panZoom: d } = n.getState();
      return d ? (await d.setViewport({
        x: i.x ?? o,
        y: i.y ?? u,
        zoom: i.zoom ?? c
      }, r), !0) : !1;
    },
    getViewport: () => {
      const [i, r, o] = n.getState().transform;
      return { x: i, y: r, zoom: o };
    },
    setCenter: async (i, r, o) => n.getState().setCenter(i, r, o),
    fitBounds: async (i, r) => {
      const { width: o, height: u, minZoom: c, maxZoom: d, panZoom: h } = n.getState(), m = S1(i, o, u, c, d, r?.padding ?? 0.1);
      return h ? (await h.setViewport(m, {
        duration: r?.duration,
        ease: r?.ease,
        interpolate: r?.interpolate
      }), !0) : !1;
    },
    screenToFlowPosition: (i, r = {}) => {
      const { transform: o, snapGrid: u, snapToGrid: c, domNode: d } = n.getState();
      if (!d)
        return i;
      const { x: h, y: m } = d.getBoundingClientRect(), g = {
        x: i.x - h,
        y: i.y - m
      }, p = r.snapGrid ?? u, y = r.snapToGrid ?? c;
      return Ku(g, o, y, p);
    },
    flowToScreenPosition: (i) => {
      const { transform: r, domNode: o } = n.getState();
      if (!o)
        return i;
      const { x: u, y: c } = o.getBoundingClientRect(), d = lo(i, r);
      return {
        x: d.x + u,
        y: d.y + c
      };
    }
  }), []);
};
function j5(n, i) {
  const r = [], o = /* @__PURE__ */ new Map(), u = [];
  for (const c of n)
    if (c.type === "add") {
      u.push(c);
      continue;
    } else if (c.type === "remove" || c.type === "replace")
      o.set(c.id, [c]);
    else {
      const d = o.get(c.id);
      d ? d.push(c) : o.set(c.id, [c]);
    }
  for (const c of i) {
    const d = o.get(c.id);
    if (!d) {
      r.push(c);
      continue;
    }
    if (d[0].type === "remove")
      continue;
    if (d[0].type === "replace") {
      r.push({ ...d[0].item });
      continue;
    }
    const h = { ...c };
    for (const m of d)
      h7(m, h);
    r.push(h);
  }
  return u.length && u.forEach((c) => {
    c.index !== void 0 ? r.splice(c.index, 0, { ...c.item }) : r.push({ ...c.item });
  }), r;
}
function h7(n, i) {
  switch (n.type) {
    case "select": {
      i.selected = n.selected;
      break;
    }
    case "position": {
      typeof n.position < "u" && (i.position = n.position), typeof n.dragging < "u" && (i.dragging = n.dragging);
      break;
    }
    case "dimensions": {
      typeof n.dimensions < "u" && (i.measured = {
        ...n.dimensions
      }, n.setAttributes && ((n.setAttributes === !0 || n.setAttributes === "width") && (i.width = n.dimensions.width), (n.setAttributes === !0 || n.setAttributes === "height") && (i.height = n.dimensions.height))), typeof n.resizing == "boolean" && (i.resizing = n.resizing);
      break;
    }
  }
}
function Y5(n, i) {
  return j5(n, i);
}
function X5(n, i) {
  return j5(n, i);
}
function pl(n, i) {
  return {
    id: n,
    type: "select",
    selected: i
  };
}
function Hr(n, i = /* @__PURE__ */ new Set()) {
  const r = [];
  for (const [o, u] of n) {
    const c = i.has(o);
    !(u.selected === void 0 && !c) && u.selected !== c && r.push(pl(u.id, c));
  }
  return r;
}
function ix({ items: n = [], lookup: i }) {
  const r = [], o = new Map(n.map((u) => [u.id, u]));
  for (const [u, c] of n.entries()) {
    const d = i.get(c.id), h = d?.internals?.userNode ?? d;
    h !== void 0 && h !== c && r.push({ id: c.id, item: c, type: "replace" }), h === void 0 && r.push({ item: c, type: "add", index: u });
  }
  for (const [u] of i)
    o.get(u) === void 0 && r.push({ id: u, type: "remove" });
  return r;
}
function lx(n) {
  return {
    id: n.id,
    type: "remove"
  };
}
const m7 = f5();
function V5(n, i, r = {}) {
  return W8(n, i, {
    ...r,
    onError: r.onError ?? m7
  });
}
const rx = (n) => j8(n), g7 = (n) => r5(n);
function q5(n) {
  return at.forwardRef(n);
}
const k5 = typeof window < "u" ? at.useLayoutEffect : at.useEffect;
function ox(n) {
  const [i, r] = at.useState(BigInt(0)), [o] = at.useState(() => p7(() => r((u) => u + BigInt(1))));
  return k5(() => {
    const u = o.get();
    u.length && (n(u), o.reset());
  }, [i]), o;
}
function p7(n) {
  let i = [];
  return {
    get: () => i,
    reset: () => {
      i = [];
    },
    push: (r) => {
      i.push(r), n();
    }
  };
}
const I5 = at.createContext(null);
function y7({ children: n }) {
  const i = pe(), r = at.useCallback((h) => {
    const { nodes: m = [], setNodes: g, hasDefaultNodes: p, onNodesChange: y, nodeLookup: v, fitViewQueued: _, onNodesChangeMiddlewareMap: b } = i.getState();
    let w = m;
    for (const E of h)
      w = typeof E == "function" ? E(w) : E;
    let S = ix({
      items: w,
      lookup: v
    });
    for (const E of b.values())
      S = E(S);
    p && g(w), S.length > 0 ? y?.(S) : _ && window.requestAnimationFrame(() => {
      const { fitViewQueued: E, nodes: R, setNodes: T } = i.getState();
      E && T(R);
    });
  }, []), o = ox(r), u = at.useCallback((h) => {
    const { edges: m = [], setEdges: g, hasDefaultEdges: p, onEdgesChange: y, edgeLookup: v } = i.getState();
    let _ = m;
    for (const b of h)
      _ = typeof b == "function" ? b(_) : b;
    p ? g(_) : y && y(ix({
      items: _,
      lookup: v
    }));
  }, []), c = ox(u), d = at.useMemo(() => ({ nodeQueue: o, edgeQueue: c }), []);
  return N.jsx(I5.Provider, { value: d, children: n });
}
function v7() {
  const n = at.useContext(I5);
  if (!n)
    throw new Error("useBatchContext must be used within a BatchProvider");
  return n;
}
const x7 = (n) => !!n.panZoom;
function R1() {
  const n = d7(), i = pe(), r = v7(), o = Wt(x7), u = at.useMemo(() => {
    const c = (y) => i.getState().nodeLookup.get(y), d = (y) => {
      r.nodeQueue.push(y);
    }, h = (y) => {
      r.edgeQueue.push(y);
    }, m = (y) => {
      const { nodeLookup: v, nodeOrigin: _ } = i.getState(), b = rx(y) ? y : v.get(y.id), w = b.parentId ? h5(b.position, b.measured, b.parentId, v, _) : b.position, S = {
        ...b,
        position: w,
        width: b.measured?.width ?? b.width,
        height: b.measured?.height ?? b.height
      };
      return Lu(S, b.parentId ? void 0 : _);
    }, g = (y, v, _ = { replace: !1 }) => {
      d((b) => b.map((w) => {
        if (w.id === y) {
          const S = typeof v == "function" ? v(w) : v;
          return _.replace && rx(S) ? S : { ...w, ...S };
        }
        return w;
      }));
    }, p = (y, v, _ = { replace: !1 }) => {
      h((b) => b.map((w) => {
        if (w.id === y) {
          const S = typeof v == "function" ? v(w) : v;
          return _.replace && g7(S) ? S : { ...w, ...S };
        }
        return w;
      }));
    };
    return {
      getNodes: () => i.getState().nodes.map((y) => ({ ...y })),
      getNode: (y) => c(y)?.internals.userNode,
      getInternalNode: c,
      getEdges: () => {
        const { edges: y = [] } = i.getState();
        return y.map((v) => ({ ...v }));
      },
      getEdge: (y) => i.getState().edgeLookup.get(y),
      setNodes: d,
      setEdges: h,
      addNodes: (y) => {
        const v = Array.isArray(y) ? y : [y];
        r.nodeQueue.push((_) => [..._, ...v]);
      },
      addEdges: (y) => {
        const v = Array.isArray(y) ? y : [y];
        r.edgeQueue.push((_) => [..._, ...v]);
      },
      toObject: () => {
        const { nodes: y = [], edges: v = [], transform: _ } = i.getState(), [b, w, S] = _;
        return {
          nodes: y.map((E) => ({ ...E })),
          edges: v.map((E) => ({ ...E })),
          viewport: {
            x: b,
            y: w,
            zoom: S
          }
        };
      },
      deleteElements: async ({ nodes: y = [], edges: v = [] }) => {
        const { nodes: _, edges: b, onNodesDelete: w, onEdgesDelete: S, triggerNodeChanges: E, triggerEdgeChanges: R, onDelete: T, onBeforeDelete: M } = i.getState(), { nodes: z, edges: O } = await k8({
          nodesToRemove: y,
          edgesToRemove: v,
          nodes: _,
          edges: b,
          onBeforeDelete: M
        }), C = O.length > 0, H = z.length > 0;
        if (C) {
          const U = O.map(lx);
          S?.(O), R(U);
        }
        if (H) {
          const U = z.map(lx);
          w?.(z), E(U);
        }
        return (H || C) && T?.({ nodes: z, edges: O }), { deletedNodes: z, deletedEdges: O };
      },
      /**
       * Partial is defined as "the 2 nodes/areas are intersecting partially".
       * If a is contained in b or b is contained in a, they are both
       * considered fully intersecting.
       */
      getIntersectingNodes: (y, v = !0, _) => {
        const b = zv(y), w = b ? y : m(y), S = _ !== void 0;
        if (!w)
          return [];
        const { nodeOrigin: E } = i.getState();
        return (_ || i.getState().nodes).filter((R) => {
          const T = i.getState().nodeLookup.get(R.id);
          if (T && !b && (R.id === y.id || !T.internals.positionAbsolute))
            return !1;
          const M = Lu(S ? R : T, E), z = vf(M, w);
          return v && z > 0 || z >= M.width * M.height || z >= w.width * w.height;
        });
      },
      isNodeIntersecting: (y, v, _ = !0) => {
        const w = zv(y) ? y : m(y);
        if (!w)
          return !1;
        const S = vf(w, v);
        return _ && S > 0 || S >= v.width * v.height || S >= w.width * w.height;
      },
      updateNode: g,
      updateNodeData: (y, v, _ = { replace: !1 }) => {
        g(y, (b) => {
          const w = typeof v == "function" ? v(b) : v;
          return _.replace ? { ...b, data: w } : { ...b, data: { ...b.data, ...w } };
        }, _);
      },
      updateEdge: p,
      updateEdgeData: (y, v, _ = { replace: !1 }) => {
        p(y, (b) => {
          const w = typeof v == "function" ? v(b) : v;
          return _.replace ? { ...b, data: w } : { ...b, data: { ...b.data, ...w } };
        }, _);
      },
      getNodesBounds: (y) => {
        const { nodeLookup: v, nodeOrigin: _ } = i.getState();
        return Y8(y, { nodeLookup: v, nodeOrigin: _ });
      },
      getHandleConnections: ({ type: y, id: v, nodeId: _ }) => Array.from(i.getState().connectionLookup.get(`${_}-${y}${v ? `-${v}` : ""}`)?.values() ?? []),
      getNodeConnections: ({ type: y, handleId: v, nodeId: _ }) => Array.from(i.getState().connectionLookup.get(`${_}${y ? v ? `-${y}-${v}` : `-${y}` : ""}`)?.values() ?? []),
      fitView: async (y) => {
        const v = i.getState().fitViewResolver ?? Z8();
        return i.setState({ fitViewQueued: !0, fitViewOptions: y, fitViewResolver: v }), r.nodeQueue.push((_) => [..._]), v.promise;
      }
    };
  }, []);
  return at.useMemo(() => ({
    ...u,
    ...n,
    viewportInitialized: o
  }), [o]);
}
const ux = (n) => n.selected, _7 = typeof window < "u" ? window : void 0;
function b7({ deleteKeyCode: n, multiSelectionKeyCode: i }) {
  const r = pe(), { deleteElements: o } = R1(), u = ju(n, { actInsideInputWithModifier: !1 }), c = ju(i, { target: _7 });
  at.useEffect(() => {
    if (u) {
      const { edges: d, nodes: h } = r.getState();
      o({ nodes: h.filter(ux), edges: d.filter(ux) }), r.setState({ nodesSelectionActive: !1 });
    }
  }, [u]), at.useEffect(() => {
    r.setState({ multiSelectionActive: c });
  }, [c]);
}
function w7(n) {
  const i = pe();
  at.useEffect(() => {
    const r = () => {
      if (!n.current || !(n.current.checkVisibility?.() ?? !0))
        return !1;
      const o = E1(n.current);
      (o.height === 0 || o.width === 0) && i.getState().onError?.("004", ea.error004()), i.setState({ width: o.width || 500, height: o.height || 500 });
    };
    if (n.current) {
      r(), window.addEventListener("resize", r);
      const o = new ResizeObserver(() => r());
      return o.observe(n.current), () => {
        window.removeEventListener("resize", r), o.disconnect();
      };
    }
  }, []);
}
const If = {
  position: "absolute",
  width: "100%",
  height: "100%",
  top: 0,
  left: 0
}, S7 = (n) => ({
  userSelectionActive: n.userSelectionActive,
  lib: n.lib,
  connectionInProgress: n.connection.inProgress
});
function E7({ onPaneContextMenu: n, zoomOnScroll: i = !0, zoomOnPinch: r = !0, panOnScroll: o = !1, panActivationKeyPressed: u, panOnScrollSpeed: c = 0.5, panOnScrollMode: d = El.Free, zoomOnDoubleClick: h = !0, panOnDrag: m = !0, defaultViewport: g, translateExtent: p, minZoom: y, maxZoom: v, zoomActivationKeyCode: _, preventScrolling: b = !0, children: w, noWheelClassName: S, noPanClassName: E, onViewportChange: R, isControlledViewport: T, paneClickDistance: M, selectionOnDrag: z }) {
  const O = pe(), C = at.useRef(null), { userSelectionActive: H, lib: U, connectionInProgress: j } = Wt(S7, we), X = ju(_), K = at.useRef();
  w7(C);
  const P = at.useCallback((D) => {
    R?.({ x: D[0], y: D[1], zoom: D[2] }), T || O.setState({ transform: D });
  }, [R, T]);
  return at.useEffect(() => {
    if (C.current) {
      K.current = RE({
        domNode: C.current,
        minZoom: y,
        maxZoom: v,
        translateExtent: p,
        viewport: g,
        onDraggingChange: (V) => O.setState((k) => k.paneDragging === V ? k : { paneDragging: V }),
        onPanZoomStart: (V, k) => {
          const { onViewportChangeStart: Z, onMoveStart: W } = O.getState();
          W?.(V, k), Z?.(k);
        },
        onPanZoom: (V, k) => {
          const { onViewportChange: Z, onMove: W } = O.getState();
          W?.(V, k), Z?.(k);
        },
        onPanZoomEnd: (V, k) => {
          const { onViewportChangeEnd: Z, onMoveEnd: W } = O.getState();
          W?.(V, k), Z?.(k);
        }
      });
      const { x: D, y: q, zoom: L } = K.current.getViewport();
      return O.setState({
        panZoom: K.current,
        transform: [D, q, L],
        domNode: C.current.closest(".react-flow")
      }), () => {
        K.current?.destroy();
      };
    }
  }, []), at.useEffect(() => {
    K.current?.update({
      onPaneContextMenu: n,
      zoomOnScroll: i,
      zoomOnPinch: r,
      panOnScroll: o,
      panActivationKeyPressed: u,
      panOnScrollSpeed: c,
      panOnScrollMode: d,
      zoomOnDoubleClick: h,
      panOnDrag: m,
      zoomActivationKeyPressed: X,
      preventScrolling: b,
      noPanClassName: E,
      userSelectionActive: H,
      noWheelClassName: S,
      lib: U,
      onTransformChange: P,
      connectionInProgress: j,
      selectionOnDrag: z,
      paneClickDistance: M
    });
  }, [
    n,
    i,
    r,
    o,
    u,
    c,
    d,
    h,
    m,
    X,
    b,
    E,
    H,
    S,
    U,
    P,
    j,
    z,
    M
  ]), N.jsx("div", { className: "react-flow__renderer", ref: C, style: If, children: w });
}
const M7 = (n) => ({
  userSelectionActive: n.userSelectionActive,
  userSelectionRect: n.userSelectionRect
});
function T7() {
  const { userSelectionActive: n, userSelectionRect: i } = Wt(M7, we);
  return n && i ? N.jsx("div", { className: "react-flow__selection react-flow__container", style: {
    width: i.width,
    height: i.height,
    transform: `translate(${i.x}px, ${i.y}px)`
  } }) : null;
}
const Ph = (n, i) => (r) => {
  r.target === i.current && n?.(r);
}, A7 = (n) => ({
  userSelectionActive: n.userSelectionActive,
  elementsSelectable: n.elementsSelectable,
  dragging: n.paneDragging,
  panBy: n.panBy,
  autoPanSpeed: n.autoPanSpeed
});
function N7({ isSelecting: n, selectionKeyPressed: i, selectionMode: r = Hu.Full, panOnDrag: o, autoPanOnSelection: u, paneClickDistance: c, selectionOnDrag: d, onSelectionStart: h, onSelectionEnd: m, onPaneClick: g, onPaneContextMenu: p, onPaneScroll: y, onPaneMouseEnter: v, onPaneMouseMove: _, onPaneMouseLeave: b, children: w }) {
  const S = at.useRef(0), E = pe(), { userSelectionActive: R, elementsSelectable: T, dragging: M, panBy: z, autoPanSpeed: O } = Wt(A7, we), C = T && (n || R), H = at.useRef(null), U = at.useRef(), j = at.useRef(/* @__PURE__ */ new Set()), X = at.useRef(/* @__PURE__ */ new Set()), K = at.useRef(!1), P = at.useRef(!1), D = at.useRef({ x: 0, y: 0 }), q = at.useRef(!1), L = (tt) => {
    if (P.current || K.current || E.getState().connection.inProgress) {
      P.current = !1, K.current = !1;
      return;
    }
    const { connectionClickStartHandle: gt, connection: xt, onClickConnectEnd: dt, resetSelectedElements: ht } = E.getState();
    if (gt) {
      const St = structuredClone(xt);
      delete St.inProgress, St.toPosition = St.toHandle ? St.toHandle.position : null, dt?.(tt.nativeEvent, St), E.setState({ connectionClickStartHandle: null });
    }
    g?.(tt), ht(), E.setState({ nodesSelectionActive: !1 });
  }, V = (tt) => {
    if (Array.isArray(o) && o?.includes(2)) {
      tt.preventDefault();
      return;
    }
    p?.(tt);
  }, k = y ? (tt) => y(tt) : void 0, Z = (tt) => {
    P.current && (tt.stopPropagation(), P.current = !1);
  }, W = (tt) => {
    if (tt.pointerType === "touch" && o !== !1 && !i)
      return;
    const { domNode: gt, transform: xt } = E.getState();
    if (U.current = gt?.getBoundingClientRect(), !U.current)
      return;
    const dt = tt.target === H.current;
    if (!dt && !!tt.target.closest(".nokey") || !n || !(d && dt || i) || tt.button !== 0 || !tt.isPrimary)
      return;
    tt.target?.setPointerCapture?.(tt.pointerId), P.current = !1;
    const { x: Bt, y: Et } = ta(tt.nativeEvent, U.current), Ut = Ku({ x: Bt, y: Et }, xt);
    E.setState({
      userSelectionRect: {
        width: 0,
        height: 0,
        startX: Ut.x,
        startY: Ut.y,
        x: Bt,
        y: Et
      }
    }), dt || (tt.stopPropagation(), tt.preventDefault());
  };
  function st(tt, gt) {
    const { userSelectionRect: xt } = E.getState();
    if (!xt)
      return;
    const { transform: dt, nodeLookup: ht, edgeLookup: St, connectionLookup: Bt, triggerNodeChanges: Et, triggerEdgeChanges: Ut, defaultEdgeOptions: jt } = E.getState(), Lt = { x: xt.startX, y: xt.startY }, { x: ae, y: ge } = lo(Lt, dt), ye = {
      startX: Lt.x,
      startY: Lt.y,
      x: tt < ae ? tt : ae,
      y: gt < ge ? gt : ge,
      width: Math.abs(tt - ae),
      height: Math.abs(gt - ge)
    }, nn = j.current, Ie = X.current;
    j.current = new Set(b1(ht, ye, dt, r === Hu.Partial, !0).map((Te) => Te.id)), X.current = /* @__PURE__ */ new Set();
    const Ce = jt?.selectable ?? !0;
    for (const Te of j.current) {
      const $t = Bt.get(Te);
      if ($t)
        for (const { edgeId: te } of $t.values()) {
          const Ae = St.get(te);
          Ae && (Ae.selectable ?? Ce) && X.current.add(te);
        }
    }
    if (!Dv(nn, j.current)) {
      const Te = Hr(ht, j.current);
      Et(Te);
    }
    if (!Dv(Ie, X.current)) {
      const Te = Hr(St, X.current);
      Ut(Te);
    }
    E.setState({
      userSelectionRect: ye,
      userSelectionActive: !0,
      nodesSelectionActive: !1
    });
  }
  function pt() {
    if (!u || !U.current)
      return;
    const [tt, gt] = w1(D.current, U.current, O);
    z({ x: tt, y: gt }).then((xt) => {
      if (!P.current || !xt) {
        S.current = requestAnimationFrame(pt);
        return;
      }
      const { x: dt, y: ht } = D.current;
      st(dt, ht), S.current = requestAnimationFrame(pt);
    });
  }
  const vt = () => {
    cancelAnimationFrame(S.current), S.current = 0, q.current = !1;
  };
  at.useEffect(() => () => vt(), []);
  const B = (tt) => {
    const { userSelectionRect: gt, transform: xt, resetSelectedElements: dt } = E.getState();
    if (!U.current || !gt)
      return;
    const { x: ht, y: St } = ta(tt.nativeEvent, U.current);
    D.current = { x: ht, y: St };
    const Bt = lo({ x: gt.startX, y: gt.startY }, xt);
    if (!P.current) {
      const Et = i ? 0 : c;
      if (Math.hypot(ht - Bt.x, St - Bt.y) <= Et)
        return;
      dt(), h?.(tt);
    }
    P.current = !0, q.current || (pt(), q.current = !0), st(ht, St);
  }, nt = (tt) => {
    if (!C) {
      tt.target === H.current && E.getState().connection.inProgress && (K.current = !0);
      return;
    }
    tt.button === 0 && (tt.target?.releasePointerCapture?.(tt.pointerId), !R && tt.target === H.current && E.getState().userSelectionRect && L?.(tt), E.setState({
      userSelectionActive: !1,
      userSelectionRect: null
    }), P.current && (m?.(tt), E.setState({
      nodesSelectionActive: j.current.size > 0
    })), vt());
  }, mt = (tt) => {
    tt.target?.releasePointerCapture?.(tt.pointerId), vt();
  }, ut = o === !0 || Array.isArray(o) && o.includes(0);
  return N.jsxs("div", { className: He(["react-flow__pane", { draggable: ut, dragging: M, selection: n }]), onClick: C ? void 0 : Ph(L, H), onContextMenu: Ph(V, H), onWheel: Ph(k, H), onPointerEnter: C ? void 0 : v, onPointerMove: C ? B : _, onPointerUp: nt, onPointerCancel: C ? mt : void 0, onPointerDownCapture: C ? W : void 0, onClickCapture: C ? Z : void 0, onPointerLeave: b, ref: H, style: If, children: [w, N.jsx(T7, {})] });
}
function Lm({ id: n, store: i, unselect: r = !1, nodeRef: o }) {
  const { addSelectedNodes: u, unselectNodesAndEdges: c, multiSelectionActive: d, nodeLookup: h, onError: m } = i.getState(), g = h.get(n);
  if (!g) {
    m?.("012", ea.error012(n));
    return;
  }
  i.setState({ nodesSelectionActive: !1 }), g.selected ? (r || g.selected && d) && (c({ nodes: [g], edges: [] }), requestAnimationFrame(() => o?.current?.blur())) : u([n]);
}
function G5({ nodeRef: n, disabled: i = !1, noDragClassName: r, handleSelector: o, nodeId: u, isSelectable: c, nodeClickDistance: d }) {
  const h = pe(), [m, g] = at.useState(!1), p = at.useRef();
  return at.useEffect(() => {
    if (!i)
      return p.current = pE({
        getStoreItems: () => h.getState(),
        onNodeMouseDown: (y) => {
          Lm({
            id: y,
            store: h,
            nodeRef: n
          });
        },
        onDragStart: () => {
          g(!0);
        },
        onDragStop: () => {
          g(!1);
        }
      }), () => {
        p.current?.destroy(), p.current = void 0;
      };
  }, [i, h, n]), at.useEffect(() => {
    i || !n.current || !p.current || p.current.update({
      noDragClassName: r,
      handleSelector: o,
      domNode: n.current,
      isSelectable: c,
      nodeId: u,
      nodeClickDistance: d
    });
  }, [r, o, i, c, n, u, d]), m;
}
const C7 = (n) => (i) => i.selected && (i.draggable || n && typeof i.draggable > "u");
function Z5() {
  const n = pe();
  return at.useCallback((r) => {
    const { nodeExtent: o, snapToGrid: u, snapGrid: c, nodesDraggable: d, onError: h, updateNodePositions: m, nodeLookup: g, nodeOrigin: p } = n.getState(), y = /* @__PURE__ */ new Map(), v = C7(d), _ = u ? c[0] : 5, b = u ? c[1] : 5, w = r.direction.x * _ * r.factor, S = r.direction.y * b * r.factor;
    for (const [, E] of g) {
      if (!v(E))
        continue;
      let R = {
        x: E.internals.positionAbsolute.x + w,
        y: E.internals.positionAbsolute.y + S
      };
      u && (R = $u(R, c));
      const { position: T, positionAbsolute: M } = o5({
        nodeId: E.id,
        nextPosition: R,
        nodeLookup: g,
        nodeExtent: o,
        nodeOrigin: p,
        onError: h
      });
      E.position = T, E.internals.positionAbsolute = M, y.set(E.id, E);
    }
    m(y);
  }, []);
}
const z1 = at.createContext(null), R7 = z1.Provider;
z1.Consumer;
const F5 = () => at.useContext(z1), z7 = (n) => ({
  connectOnClick: n.connectOnClick,
  noPanClassName: n.noPanClassName,
  rfId: n.rfId
}), Q5 = at.createContext(null);
function D7({ children: n }) {
  const i = Wt(z7, we);
  return N.jsx(Q5.Provider, { value: i, children: n });
}
function O7() {
  const n = at.useContext(Q5);
  if (!n)
    throw new Error("useHandleConfig must be used within a HandleConfigProvider");
  return n;
}
const B7 = {
  connectingFrom: !1,
  connectingTo: !1,
  clickConnecting: !1,
  isPossibleEndHandle: !0,
  connectionInProcess: !1,
  clickConnectionInProcess: !1,
  valid: !1
}, H7 = (n, i, r) => (o) => {
  const { connectionClickStartHandle: u, connectionMode: c, connection: d } = o, { fromHandle: h, toHandle: m, isValid: g } = d;
  if (!h && !u)
    return B7;
  const p = m?.nodeId === n && m?.id === i && m?.type === r;
  return {
    connectingFrom: h?.nodeId === n && h?.id === i && h?.type === r,
    connectingTo: p,
    clickConnecting: u?.nodeId === n && u?.id === i && u?.type === r,
    isPossibleEndHandle: c === ao.Strict ? h?.type !== r : n !== h?.nodeId || i !== h?.id,
    connectionInProcess: !!h,
    clickConnectionInProcess: !!u,
    valid: p && g
  };
};
function L7({ type: n = "source", position: i = zt.Top, isValidConnection: r, isConnectable: o = !0, isConnectableStart: u = !0, isConnectableEnd: c = !0, id: d, onConnect: h, children: m, className: g, onMouseDown: p, onTouchStart: y, ...v }, _) {
  const b = d || null, w = n === "target", S = pe(), E = F5(), { connectOnClick: R, noPanClassName: T, rfId: M } = O7(), { connectingFrom: z, connectingTo: O, clickConnecting: C, isPossibleEndHandle: H, connectionInProcess: U, clickConnectionInProcess: j, valid: X } = Wt(H7(E, b, n), we);
  E || S.getState().onError?.("010", ea.error010());
  const K = (q) => {
    const { defaultEdgeOptions: L, onConnect: V, hasDefaultEdges: k } = S.getState(), Z = {
      ...L,
      ...q
    };
    if (k) {
      const { edges: W, setEdges: st, onError: pt } = S.getState();
      st(V5(Z, W, { onError: pt }));
    }
    V?.(Z), h?.(Z);
  }, P = (q) => {
    if (!E)
      return;
    const L = y5(q.nativeEvent);
    if (u && (L && q.button === 0 || !L)) {
      const V = S.getState();
      Hm.onPointerDown(q.nativeEvent, {
        handleDomNode: q.currentTarget,
        autoPanOnConnect: V.autoPanOnConnect,
        connectionMode: V.connectionMode,
        connectionRadius: V.connectionRadius,
        domNode: V.domNode,
        nodeLookup: V.nodeLookup,
        lib: V.lib,
        isTarget: w,
        handleId: b,
        nodeId: E,
        flowId: V.rfId,
        panBy: V.panBy,
        cancelConnection: V.cancelConnection,
        onConnectStart: V.onConnectStart,
        onConnectEnd: (...k) => S.getState().onConnectEnd?.(...k),
        updateConnection: V.updateConnection,
        onConnect: K,
        isValidConnection: r || ((...k) => S.getState().isValidConnection?.(...k) ?? !0),
        getTransform: () => S.getState().transform,
        getFromHandle: () => S.getState().connection.fromHandle,
        autoPanSpeed: V.autoPanSpeed,
        dragThreshold: V.connectionDragThreshold
      });
    }
    L ? p?.(q) : y?.(q);
  }, D = (q) => {
    const { onClickConnectStart: L, onClickConnectEnd: V, connectionClickStartHandle: k, connectionMode: Z, isValidConnection: W, lib: st, rfId: pt, nodeLookup: vt, connection: B } = S.getState();
    if (!E || !k && !u)
      return;
    if (!k) {
      L?.(q.nativeEvent, { nodeId: E, handleId: b, handleType: n }), S.setState({ connectionClickStartHandle: { nodeId: E, type: n, id: b } });
      return;
    }
    const nt = g5(q.target), mt = r || W, { connection: ut, isValid: tt } = Hm.isValid(q.nativeEvent, {
      handle: {
        nodeId: E,
        id: b,
        type: n
      },
      connectionMode: Z,
      fromNodeId: k.nodeId,
      fromHandleId: k.id || null,
      fromType: k.type,
      isValidConnection: mt,
      flowId: pt,
      doc: nt,
      lib: st,
      nodeLookup: vt
    });
    tt && ut && K(ut);
    const gt = structuredClone(B);
    delete gt.inProgress, gt.toPosition = gt.toHandle ? gt.toHandle.position : null, V?.(q, gt), S.setState({ connectionClickStartHandle: null });
  };
  return N.jsx("div", { "data-handleid": b, "data-nodeid": E, "data-handlepos": i, "data-id": `${M}-${E}-${b}-${n}`, className: He([
    "react-flow__handle",
    `react-flow__handle-${i}`,
    "nodrag",
    T,
    g,
    {
      source: !w,
      target: w,
      connectable: o,
      connectablestart: u,
      connectableend: c,
      clickconnecting: C,
      connectingfrom: z,
      connectingto: O,
      valid: X,
      /*
       * shows where you can start a connection from
       * and where you can end it while connecting
       */
      connectionindicator: o && (!U || H) && (U || j ? c : u)
    }
  ]), onMouseDown: P, onTouchStart: P, onClick: R ? D : void 0, ref: _, ...v, children: m });
}
const oo = at.memo(q5(L7));
function U7({ data: n, isConnectable: i, sourcePosition: r = zt.Bottom }) {
  return N.jsxs(N.Fragment, { children: [n?.label, N.jsx(oo, { type: "source", position: r, isConnectable: i })] });
}
function j7({ data: n, isConnectable: i, targetPosition: r = zt.Top, sourcePosition: o = zt.Bottom }) {
  return N.jsxs(N.Fragment, { children: [N.jsx(oo, { type: "target", position: r, isConnectable: i }), n?.label, N.jsx(oo, { type: "source", position: o, isConnectable: i })] });
}
function Y7() {
  return null;
}
function X7({ data: n, isConnectable: i, targetPosition: r = zt.Top }) {
  return N.jsxs(N.Fragment, { children: [N.jsx(oo, { type: "target", position: r, isConnectable: i }), n?.label] });
}
const xf = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
}, sx = {
  input: U7,
  default: j7,
  output: X7,
  group: Y7
};
function V7(n) {
  return n.internals.handleBounds === void 0 ? {
    width: n.width ?? n.initialWidth ?? n.style?.width,
    height: n.height ?? n.initialHeight ?? n.style?.height
  } : {
    width: n.width ?? n.style?.width,
    height: n.height ?? n.style?.height
  };
}
const q7 = (n) => {
  const { width: i, height: r, x: o, y: u } = Qu(n.nodeLookup, {
    filter: (c) => !!c.selected
  });
  return {
    width: Wn(i) ? i : null,
    height: Wn(r) ? r : null,
    userSelectionActive: n.userSelectionActive,
    transformString: `translate(${n.transform[0]}px,${n.transform[1]}px) scale(${n.transform[2]}) translate(${o}px,${u}px)`
  };
};
function k7({ onSelectionContextMenu: n, noPanClassName: i, disableKeyboardA11y: r }) {
  const o = pe(), { width: u, height: c, transformString: d, userSelectionActive: h } = Wt(q7, we), m = Z5(), g = at.useRef(null);
  at.useEffect(() => {
    r || g.current?.focus({
      preventScroll: !0
    });
  }, [r]);
  const p = !h && u !== null && c !== null;
  if (G5({
    nodeRef: g,
    disabled: !p
  }), !p)
    return null;
  const y = n ? (_) => {
    const b = o.getState().nodes.filter((w) => w.selected);
    n(_, b);
  } : void 0, v = (_) => {
    Object.prototype.hasOwnProperty.call(xf, _.key) && (_.preventDefault(), m({
      direction: xf[_.key],
      factor: _.shiftKey ? 4 : 1
    }));
  };
  return N.jsx("div", { className: He(["react-flow__nodesselection", "react-flow__container", i]), style: {
    transform: d
  }, children: N.jsx("div", { ref: g, className: "react-flow__nodesselection-rect", onContextMenu: y, tabIndex: r ? void 0 : -1, onKeyDown: r ? void 0 : v, style: {
    width: u,
    height: c
  } }) });
}
const cx = typeof window < "u" ? window : void 0, I7 = (n) => ({ nodesSelectionActive: n.nodesSelectionActive, userSelectionActive: n.userSelectionActive });
function $5({ children: n, onPaneClick: i, onPaneMouseEnter: r, onPaneMouseMove: o, onPaneMouseLeave: u, onPaneContextMenu: c, onPaneScroll: d, paneClickDistance: h, deleteKeyCode: m, selectionKeyCode: g, selectionOnDrag: p, selectionMode: y, onSelectionStart: v, onSelectionEnd: _, multiSelectionKeyCode: b, panActivationKeyCode: w, zoomActivationKeyCode: S, elementsSelectable: E, zoomOnScroll: R, zoomOnPinch: T, panOnScroll: M, panOnScrollSpeed: z, panOnScrollMode: O, zoomOnDoubleClick: C, panOnDrag: H, autoPanOnSelection: U, defaultViewport: j, translateExtent: X, minZoom: K, maxZoom: P, preventScrolling: D, onSelectionContextMenu: q, noWheelClassName: L, noPanClassName: V, disableKeyboardA11y: k, onViewportChange: Z, isControlledViewport: W }) {
  const { nodesSelectionActive: st, userSelectionActive: pt } = Wt(I7, we), vt = ju(g, { target: cx }), B = ju(w, { target: cx }), nt = B || H, mt = B || M, ut = p && nt !== !0, tt = vt || pt || ut;
  return b7({ deleteKeyCode: m, multiSelectionKeyCode: b }), N.jsx(E7, { onPaneContextMenu: c, elementsSelectable: E, zoomOnScroll: R, zoomOnPinch: T, panOnScroll: mt, panActivationKeyPressed: B, panOnScrollSpeed: z, panOnScrollMode: O, zoomOnDoubleClick: C, panOnDrag: !vt && nt, defaultViewport: j, translateExtent: X, minZoom: K, maxZoom: P, zoomActivationKeyCode: S, preventScrolling: D, noWheelClassName: L, noPanClassName: V, onViewportChange: Z, isControlledViewport: W, paneClickDistance: h, selectionOnDrag: ut, children: N.jsxs(N7, { onSelectionStart: v, onSelectionEnd: _, onPaneClick: i, onPaneMouseEnter: r, onPaneMouseMove: o, onPaneMouseLeave: u, onPaneContextMenu: c, onPaneScroll: d, panOnDrag: nt, autoPanOnSelection: U, isSelecting: !!tt, selectionMode: y, selectionKeyPressed: vt, paneClickDistance: h, selectionOnDrag: ut, children: [n, st && N.jsx(k7, { onSelectionContextMenu: q, noPanClassName: V, disableKeyboardA11y: k })] }) });
}
$5.displayName = "FlowRenderer";
const G7 = at.memo($5), Z7 = (n) => (i) => n ? b1(i.nodeLookup, { x: 0, y: 0, width: i.width, height: i.height }, i.transform, !0).map((r) => r.id) : Array.from(i.nodeLookup.keys());
function F7(n) {
  return Wt(at.useCallback(Z7(n), [n]), we);
}
const Q7 = (n) => n.updateNodeInternals;
function $7() {
  const n = Wt(Q7), [i] = at.useState(() => typeof ResizeObserver > "u" ? null : new ResizeObserver((r) => {
    const o = /* @__PURE__ */ new Map();
    r.forEach((u) => {
      const c = u.target.getAttribute("data-id");
      o.set(c, {
        id: c,
        nodeElement: u.target,
        force: !0
      });
    }), n(o);
  }));
  return at.useEffect(() => () => {
    i?.disconnect();
  }, [i]), i;
}
function K7({ node: n, nodeType: i, hasDimensions: r, resizeObserver: o }) {
  const u = pe(), c = at.useRef(null), d = at.useRef(null), h = at.useRef(n.sourcePosition), m = at.useRef(n.targetPosition), g = at.useRef(i), p = r && !!n.internals.handleBounds;
  return at.useEffect(() => {
    c.current && !n.hidden && (!p || d.current !== c.current) && (d.current && o?.unobserve(d.current), o?.observe(c.current), d.current = c.current);
  }, [p, n.hidden]), at.useEffect(() => () => {
    d.current && (o?.unobserve(d.current), d.current = null);
  }, []), at.useEffect(() => {
    if (c.current) {
      const y = g.current !== i, v = h.current !== n.sourcePosition, _ = m.current !== n.targetPosition;
      (y || v || _) && (g.current = i, h.current = n.sourcePosition, m.current = n.targetPosition, u.getState().updateNodeInternals(/* @__PURE__ */ new Map([[n.id, { id: n.id, nodeElement: c.current, force: !0 }]])));
    }
  }, [n.id, i, n.sourcePosition, n.targetPosition]), c;
}
function P7({ id: n, onClick: i, onMouseEnter: r, onMouseMove: o, onMouseLeave: u, onContextMenu: c, onDoubleClick: d, nodesDraggable: h, elementsSelectable: m, nodesConnectable: g, nodesFocusable: p, resizeObserver: y, noDragClassName: v, noPanClassName: _, disableKeyboardA11y: b, rfId: w, nodeTypes: S, nodeClickDistance: E, onError: R }) {
  const { node: T, internals: M, isParent: z } = Wt((tt) => {
    const gt = tt.nodeLookup.get(n), xt = tt.parentLookup.has(n);
    return {
      node: gt,
      internals: gt.internals,
      isParent: xt
    };
  }, we);
  let O = T.type || "default", C = S?.[O] || sx[O];
  C === void 0 && (R?.("003", ea.error003(O)), O = "default", C = S?.default || sx.default);
  const H = !!(T.draggable || h && typeof T.draggable > "u"), U = !!(T.selectable || m && typeof T.selectable > "u"), j = !!(T.connectable || g && typeof T.connectable > "u"), X = !!(T.focusable || p && typeof T.focusable > "u"), K = pe(), P = d5(T), D = K7({ node: T, nodeType: O, hasDimensions: P, resizeObserver: y }), q = G5({
    nodeRef: D,
    disabled: T.hidden || !H,
    noDragClassName: v,
    handleSelector: T.dragHandle,
    nodeId: n,
    isSelectable: U,
    nodeClickDistance: E
  }), L = Z5();
  if (T.hidden)
    return null;
  const V = aa(T), k = V7(T), Z = U || H || i || r || o || u, W = r ? (tt) => r(tt, { ...M.userNode }) : void 0, st = o ? (tt) => o(tt, { ...M.userNode }) : void 0, pt = u ? (tt) => u(tt, { ...M.userNode }) : void 0, vt = c ? (tt) => c(tt, { ...M.userNode }) : void 0, B = d ? (tt) => d(tt, { ...M.userNode }) : void 0, nt = (tt) => {
    const { selectNodesOnDrag: gt, nodeDragThreshold: xt } = K.getState();
    U && (!gt || !H || xt > 0) && Lm({
      id: n,
      store: K,
      nodeRef: D
    }), i && i(tt, { ...M.userNode });
  }, mt = (tt) => {
    if (!(p5(tt.nativeEvent) || b)) {
      if (a5.includes(tt.key) && U) {
        const gt = tt.key === "Escape";
        Lm({
          id: n,
          store: K,
          unselect: gt,
          nodeRef: D
        });
      } else if (H && T.selected && Object.prototype.hasOwnProperty.call(xf, tt.key)) {
        tt.preventDefault();
        const { ariaLabelConfig: gt } = K.getState();
        K.setState({
          ariaLiveMessage: gt["node.a11yDescription.ariaLiveMessage"]({
            direction: tt.key.replace("Arrow", "").toLowerCase(),
            x: ~~M.positionAbsolute.x,
            y: ~~M.positionAbsolute.y
          })
        }), L({
          direction: xf[tt.key],
          factor: tt.shiftKey ? 4 : 1
        });
      }
    }
  }, ut = () => {
    if (b || !D.current?.matches(":focus-visible"))
      return;
    const { transform: tt, width: gt, height: xt, autoPanOnNodeFocus: dt, setCenter: ht } = K.getState();
    if (!dt)
      return;
    b1(/* @__PURE__ */ new Map([[n, T]]), { x: 0, y: 0, width: gt, height: xt }, tt, !0).length > 0 || ht(T.position.x + V.width / 2, T.position.y + V.height / 2, {
      zoom: tt[2]
    });
  };
  return N.jsx("div", { className: He([
    "react-flow__node",
    `react-flow__node-${O}`,
    {
      // this is overwritable by passing `nopan` as a class name
      [_]: H
    },
    T.className,
    {
      selected: T.selected,
      selectable: U,
      parent: z,
      draggable: H,
      dragging: q
    }
  ]), ref: D, style: {
    zIndex: M.z,
    transform: `translate(${M.positionAbsolute.x}px,${M.positionAbsolute.y}px)`,
    pointerEvents: Z ? "all" : "none",
    visibility: P ? "visible" : "hidden",
    ...T.style,
    ...k
  }, "data-id": n, "data-testid": `rf__node-${n}`, onMouseEnter: W, onMouseMove: st, onMouseLeave: pt, onContextMenu: vt, onClick: nt, onDoubleClick: B, onKeyDown: X ? mt : void 0, tabIndex: X ? 0 : void 0, onFocus: X ? ut : void 0, role: T.ariaRole ?? (X ? "group" : void 0), "aria-roledescription": "node", "aria-describedby": b ? void 0 : `${H5}-${w}`, "aria-label": T.ariaLabel, ...T.domAttributes, children: N.jsx(R7, { value: n, children: N.jsx(C, { id: n, data: T.data, type: O, positionAbsoluteX: M.positionAbsolute.x, positionAbsoluteY: M.positionAbsolute.y, selected: T.selected ?? !1, selectable: U, draggable: H, deletable: T.deletable ?? !0, isConnectable: j, sourcePosition: T.sourcePosition, targetPosition: T.targetPosition, dragging: q, dragHandle: T.dragHandle, zIndex: M.z, parentId: T.parentId, ...V }) }) });
}
var J7 = at.memo(P7);
const W7 = (n) => ({
  nodesConnectable: n.nodesConnectable,
  nodesFocusable: n.nodesFocusable,
  elementsSelectable: n.elementsSelectable,
  onError: n.onError
});
function K5(n) {
  const { nodesConnectable: i, nodesFocusable: r, elementsSelectable: o, onError: u } = Wt(W7, we), c = F7(n.onlyRenderVisibleElements), d = $7();
  return N.jsx("div", { className: "react-flow__nodes", style: If, children: c.map((h) => (
    /*
     * The split of responsibilities between NodeRenderer and
     * NodeComponentWrapper may appear weird. However, it’s designed to
     * minimize the cost of updates when individual nodes change.
     *
     * For example, when you’re dragging a single node, that node gets
     * updated multiple times per second. If `NodeRenderer` were to update
     * every time, it would have to re-run the `nodes.map()` loop every
     * time. This gets pricey with hundreds of nodes, especially if every
     * loop cycle does more than just rendering a JSX element!
     *
     * As a result of this choice, we took the following implementation
     * decisions:
     * - NodeRenderer subscribes *only* to node IDs – and therefore
     *   rerender *only* when visible nodes are added or removed.
     * - NodeRenderer performs all operations the result of which can be
     *   shared between nodes (such as creating the `ResizeObserver`
     *   instance, or subscribing to `selector`). This means extra prop
     *   drilling into `NodeComponentWrapper`, but it means we need to run
     *   these operations only once – instead of once per node.
     * - Any operations that you’d normally write inside `nodes.map` are
     *   moved into `NodeComponentWrapper`. This ensures they are
     *   memorized – so if `NodeRenderer` *has* to rerender, it only
     *   needs to regenerate the list of nodes, nothing else.
     */
    N.jsx(J7, { id: h, nodeTypes: n.nodeTypes, nodeExtent: n.nodeExtent, onClick: n.onNodeClick, onMouseEnter: n.onNodeMouseEnter, onMouseMove: n.onNodeMouseMove, onMouseLeave: n.onNodeMouseLeave, onContextMenu: n.onNodeContextMenu, onDoubleClick: n.onNodeDoubleClick, noDragClassName: n.noDragClassName, noPanClassName: n.noPanClassName, rfId: n.rfId, disableKeyboardA11y: n.disableKeyboardA11y, resizeObserver: d, nodesDraggable: n.nodesDraggable ?? !0, nodesConnectable: i, nodesFocusable: r, elementsSelectable: o, nodeClickDistance: n.nodeClickDistance, onError: u }, h)
  )) });
}
K5.displayName = "NodeRenderer";
const tM = at.memo(K5);
function eM(n) {
  return Wt(at.useCallback((r) => {
    if (!n)
      return r.edges.map((u) => u.id);
    const o = [];
    if (r.width && r.height)
      for (const u of r.edges) {
        const c = r.nodeLookup.get(u.source), d = r.nodeLookup.get(u.target);
        c && d && K8({
          sourceNode: c,
          targetNode: d,
          width: r.width,
          height: r.height,
          transform: r.transform
        }) && o.push(u.id);
      }
    return o;
  }, [n]), we);
}
const nM = ({ color: n = "none", strokeWidth: i = 1 }) => {
  const r = {
    strokeWidth: i,
    ...n && { stroke: n }
  };
  return N.jsx("polyline", { className: "arrow", style: r, strokeLinecap: "round", fill: "none", strokeLinejoin: "round", points: "-5,-4 0,0 -5,4" });
}, aM = ({ color: n = "none", strokeWidth: i = 1 }) => {
  const r = {
    strokeWidth: i,
    ...n && { stroke: n, fill: n }
  };
  return N.jsx("polyline", { className: "arrowclosed", style: r, strokeLinecap: "round", strokeLinejoin: "round", points: "-5,-4 0,0 -5,4 -5,-4" });
}, fx = {
  [pf.Arrow]: nM,
  [pf.ArrowClosed]: aM
};
function iM(n) {
  const i = pe();
  return at.useMemo(() => Object.prototype.hasOwnProperty.call(fx, n) ? fx[n] : (i.getState().onError?.("009", ea.error009(n)), null), [n]);
}
const lM = ({ id: n, type: i, color: r, width: o = 12.5, height: u = 12.5, markerUnits: c = "strokeWidth", strokeWidth: d, orient: h = "auto-start-reverse" }) => {
  const m = iM(i);
  return m ? N.jsx("marker", { className: "react-flow__arrowhead", id: n, markerWidth: `${o}`, markerHeight: `${u}`, viewBox: "-10 -10 20 20", markerUnits: c, orient: h, refX: "0", refY: "0", children: N.jsx(m, { color: r, strokeWidth: d }) }) : null;
}, P5 = ({ defaultColor: n, rfId: i }) => {
  const r = Wt((c) => c.edges), o = Wt((c) => c.defaultEdgeOptions), u = at.useMemo(() => lE(r, {
    id: i,
    defaultColor: n,
    defaultMarkerStart: o?.markerStart,
    defaultMarkerEnd: o?.markerEnd
  }), [r, o, i, n]);
  return u.length ? N.jsx("svg", { className: "react-flow__marker", "aria-hidden": "true", children: N.jsx("defs", { children: u.map((c) => N.jsx(lM, { id: c.id, type: c.type, color: c.color, width: c.width, height: c.height, markerUnits: c.markerUnits, strokeWidth: c.strokeWidth, orient: c.orient }, c.id)) }) }) : null;
};
P5.displayName = "MarkerDefinitions";
var rM = at.memo(P5);
function J5({ x: n, y: i, label: r, labelStyle: o, labelShowBg: u = !0, labelBgStyle: c, labelBgPadding: d = [2, 4], labelBgBorderRadius: h = 2, children: m, className: g, ...p }) {
  const [y, v] = at.useState({ x: 1, y: 0, width: 0, height: 0 }), _ = He(["react-flow__edge-textwrapper", g]), b = at.useRef(null);
  return at.useEffect(() => {
    if (b.current) {
      const w = b.current.getBBox();
      v({
        x: w.x,
        y: w.y,
        width: w.width,
        height: w.height
      });
    }
  }, [r]), r ? N.jsxs("g", { transform: `translate(${n - y.width / 2} ${i - y.height / 2})`, className: _, visibility: y.width ? "visible" : "hidden", ...p, children: [u && N.jsx("rect", { width: y.width + 2 * d[0], x: -d[0], y: -d[1], height: y.height + 2 * d[1], className: "react-flow__edge-textbg", style: c, rx: h, ry: h }), N.jsx("text", { className: "react-flow__edge-text", y: y.height / 2, dy: "0.3em", ref: b, style: o, children: r }), m] }) : null;
}
J5.displayName = "EdgeText";
const oM = at.memo(J5);
function Gf({ path: n, labelX: i, labelY: r, label: o, labelStyle: u, labelShowBg: c, labelBgStyle: d, labelBgPadding: h, labelBgBorderRadius: m, interactionWidth: g = 20, ...p }) {
  return N.jsxs(N.Fragment, { children: [N.jsx("path", { ...p, d: n, fill: "none", className: He(["react-flow__edge-path", p.className]) }), g ? N.jsx("path", { d: n, fill: "none", strokeOpacity: 0, strokeWidth: g, className: "react-flow__edge-interaction" }) : null, o && Wn(i) && Wn(r) ? N.jsx(oM, { x: i, y: r, label: o, labelStyle: u, labelShowBg: c, labelBgStyle: d, labelBgPadding: h, labelBgBorderRadius: m }) : null] });
}
function dx({ pos: n, x1: i, y1: r, x2: o, y2: u }) {
  return n === zt.Left || n === zt.Right ? [0.5 * (i + o), r] : [i, 0.5 * (r + u)];
}
function W5({ sourceX: n, sourceY: i, sourcePosition: r = zt.Bottom, targetX: o, targetY: u, targetPosition: c = zt.Top }) {
  const [d, h] = dx({
    pos: r,
    x1: n,
    y1: i,
    x2: o,
    y2: u
  }), [m, g] = dx({
    pos: c,
    x1: o,
    y1: u,
    x2: n,
    y2: i
  }), [p, y, v, _] = v5({
    sourceX: n,
    sourceY: i,
    targetX: o,
    targetY: u,
    sourceControlX: d,
    sourceControlY: h,
    targetControlX: m,
    targetControlY: g
  });
  return [
    `M${n},${i} C${d},${h} ${m},${g} ${o},${u}`,
    p,
    y,
    v,
    _
  ];
}
function t4(n) {
  return at.memo(({ id: i, sourceX: r, sourceY: o, targetX: u, targetY: c, sourcePosition: d, targetPosition: h, label: m, labelStyle: g, labelShowBg: p, labelBgStyle: y, labelBgPadding: v, labelBgBorderRadius: _, style: b, markerEnd: w, markerStart: S, interactionWidth: E }) => {
    const [R, T, M] = W5({
      sourceX: r,
      sourceY: o,
      sourcePosition: d,
      targetX: u,
      targetY: c,
      targetPosition: h
    }), z = n.isInternal ? void 0 : i;
    return N.jsx(Gf, { id: z, path: R, labelX: T, labelY: M, label: m, labelStyle: g, labelShowBg: p, labelBgStyle: y, labelBgPadding: v, labelBgBorderRadius: _, style: b, markerEnd: w, markerStart: S, interactionWidth: E });
  });
}
const uM = t4({ isInternal: !1 }), e4 = t4({ isInternal: !0 });
uM.displayName = "SimpleBezierEdge";
e4.displayName = "SimpleBezierEdgeInternal";
function n4(n) {
  return at.memo(({ id: i, sourceX: r, sourceY: o, targetX: u, targetY: c, label: d, labelStyle: h, labelShowBg: m, labelBgStyle: g, labelBgPadding: p, labelBgBorderRadius: y, style: v, sourcePosition: _ = zt.Bottom, targetPosition: b = zt.Top, markerEnd: w, markerStart: S, pathOptions: E, interactionWidth: R }) => {
    const [T, M, z] = Dm({
      sourceX: r,
      sourceY: o,
      sourcePosition: _,
      targetX: u,
      targetY: c,
      targetPosition: b,
      borderRadius: E?.borderRadius,
      offset: E?.offset,
      stepPosition: E?.stepPosition
    }), O = n.isInternal ? void 0 : i;
    return N.jsx(Gf, { id: O, path: T, labelX: M, labelY: z, label: d, labelStyle: h, labelShowBg: m, labelBgStyle: g, labelBgPadding: p, labelBgBorderRadius: y, style: v, markerEnd: w, markerStart: S, interactionWidth: R });
  });
}
const a4 = n4({ isInternal: !1 }), i4 = n4({ isInternal: !0 });
a4.displayName = "SmoothStepEdge";
i4.displayName = "SmoothStepEdgeInternal";
function l4(n) {
  return at.memo(({ id: i, ...r }) => {
    const o = n.isInternal ? void 0 : i;
    return N.jsx(a4, { ...r, id: o, pathOptions: at.useMemo(() => ({ borderRadius: 0, offset: r.pathOptions?.offset }), [r.pathOptions?.offset]) });
  });
}
const sM = l4({ isInternal: !1 }), r4 = l4({ isInternal: !0 });
sM.displayName = "StepEdge";
r4.displayName = "StepEdgeInternal";
function o4(n) {
  return at.memo(({ id: i, sourceX: r, sourceY: o, targetX: u, targetY: c, label: d, labelStyle: h, labelShowBg: m, labelBgStyle: g, labelBgPadding: p, labelBgBorderRadius: y, style: v, markerEnd: _, markerStart: b, interactionWidth: w }) => {
    const [S, E, R] = b5({ sourceX: r, sourceY: o, targetX: u, targetY: c }), T = n.isInternal ? void 0 : i;
    return N.jsx(Gf, { id: T, path: S, labelX: E, labelY: R, label: d, labelStyle: h, labelShowBg: m, labelBgStyle: g, labelBgPadding: p, labelBgBorderRadius: y, style: v, markerEnd: _, markerStart: b, interactionWidth: w });
  });
}
const cM = o4({ isInternal: !1 }), u4 = o4({ isInternal: !0 });
cM.displayName = "StraightEdge";
u4.displayName = "StraightEdgeInternal";
function s4(n) {
  return at.memo(({ id: i, sourceX: r, sourceY: o, targetX: u, targetY: c, sourcePosition: d = zt.Bottom, targetPosition: h = zt.Top, label: m, labelStyle: g, labelShowBg: p, labelBgStyle: y, labelBgPadding: v, labelBgBorderRadius: _, style: b, markerEnd: w, markerStart: S, pathOptions: E, interactionWidth: R }) => {
    const [T, M, z] = x5({
      sourceX: r,
      sourceY: o,
      sourcePosition: d,
      targetX: u,
      targetY: c,
      targetPosition: h,
      curvature: E?.curvature
    }), O = n.isInternal ? void 0 : i;
    return N.jsx(Gf, { id: O, path: T, labelX: M, labelY: z, label: m, labelStyle: g, labelShowBg: p, labelBgStyle: y, labelBgPadding: v, labelBgBorderRadius: _, style: b, markerEnd: w, markerStart: S, interactionWidth: R });
  });
}
const fM = s4({ isInternal: !1 }), c4 = s4({ isInternal: !0 });
fM.displayName = "BezierEdge";
c4.displayName = "BezierEdgeInternal";
const hx = {
  default: c4,
  straight: u4,
  step: r4,
  smoothstep: i4,
  simplebezier: e4
}, mx = {
  sourceX: null,
  sourceY: null,
  targetX: null,
  targetY: null,
  sourcePosition: null,
  targetPosition: null,
  zIndex: void 0
}, dM = (n, i, r) => r === zt.Left ? n - i : r === zt.Right ? n + i : n, hM = (n, i, r) => r === zt.Top ? n - i : r === zt.Bottom ? n + i : n, gx = "react-flow__edgeupdater";
function px({ position: n, centerX: i, centerY: r, radius: o = 10, onMouseDown: u, onMouseEnter: c, onMouseOut: d, type: h }) {
  return N.jsx("circle", { onMouseDown: u, onMouseEnter: c, onMouseOut: d, className: He([gx, `${gx}-${h}`]), cx: dM(i, o, n), cy: hM(r, o, n), r: o, stroke: "transparent", fill: "transparent" });
}
function mM({ isReconnectable: n, reconnectRadius: i, edge: r, sourceX: o, sourceY: u, targetX: c, targetY: d, sourcePosition: h, targetPosition: m, onReconnect: g, onReconnectStart: p, onReconnectEnd: y, setReconnecting: v, setUpdateHover: _ }) {
  const b = pe(), w = (M, z) => {
    if (M.button !== 0)
      return;
    const { autoPanOnConnect: O, domNode: C, connectionMode: H, connectionRadius: U, lib: j, onConnectStart: X, cancelConnection: K, nodeLookup: P, rfId: D, panBy: q, updateConnection: L } = b.getState(), V = z.type === "target", k = (st, pt) => {
      v(!1), y?.(st, r, z.type, pt);
    }, Z = (st) => g?.(r, st), W = (st, pt) => {
      v(!0), p?.(M, r, z.type), X?.(st, pt);
    };
    Hm.onPointerDown(M.nativeEvent, {
      autoPanOnConnect: O,
      connectionMode: H,
      connectionRadius: U,
      domNode: C,
      handleId: z.id,
      nodeId: z.nodeId,
      nodeLookup: P,
      isTarget: V,
      edgeUpdaterType: z.type,
      lib: j,
      flowId: D,
      cancelConnection: K,
      panBy: q,
      isValidConnection: (...st) => b.getState().isValidConnection?.(...st) ?? !0,
      onConnect: Z,
      onConnectStart: W,
      onConnectEnd: (...st) => b.getState().onConnectEnd?.(...st),
      onReconnectEnd: k,
      updateConnection: L,
      getTransform: () => b.getState().transform,
      getFromHandle: () => b.getState().connection.fromHandle,
      dragThreshold: b.getState().connectionDragThreshold,
      handleDomNode: M.currentTarget
    });
  }, S = (M) => w(M, { nodeId: r.target, id: r.targetHandle ?? null, type: "target" }), E = (M) => w(M, { nodeId: r.source, id: r.sourceHandle ?? null, type: "source" }), R = () => _(!0), T = () => _(!1);
  return N.jsxs(N.Fragment, { children: [(n === !0 || n === "source") && N.jsx(px, { position: h, centerX: o, centerY: u, radius: i, onMouseDown: S, onMouseEnter: R, onMouseOut: T, type: "source" }), (n === !0 || n === "target") && N.jsx(px, { position: m, centerX: c, centerY: d, radius: i, onMouseDown: E, onMouseEnter: R, onMouseOut: T, type: "target" })] });
}
function gM({ id: n, edgesFocusable: i, edgesReconnectable: r, elementsSelectable: o, onClick: u, onDoubleClick: c, onContextMenu: d, onMouseEnter: h, onMouseMove: m, onMouseLeave: g, reconnectRadius: p, onReconnect: y, onReconnectStart: v, onReconnectEnd: _, rfId: b, edgeTypes: w, noPanClassName: S, onError: E, disableKeyboardA11y: R }) {
  let T = Wt((ht) => ht.edgeLookup.get(n));
  const M = Wt((ht) => ht.defaultEdgeOptions);
  T = M ? { ...M, ...T } : T;
  let z = T.type || "default", O = w?.[z] || hx[z];
  O === void 0 && (E?.("011", ea.error011(z)), z = "default", O = w?.default || hx.default);
  const C = !!(T.focusable || i && typeof T.focusable > "u"), H = typeof y < "u" && (T.reconnectable || r && typeof T.reconnectable > "u"), U = !!(T.selectable || o && typeof T.selectable > "u"), j = at.useRef(null), [X, K] = at.useState(!1), [P, D] = at.useState(!1), q = pe(), { zIndex: L = T.zIndex, sourceX: V, sourceY: k, targetX: Z, targetY: W, sourcePosition: st, targetPosition: pt } = Wt(at.useCallback((ht) => {
    const St = ht.nodeLookup.get(T.source), Bt = ht.nodeLookup.get(T.target);
    if (!St || !Bt)
      return mx;
    const Et = iE({
      id: n,
      sourceNode: St,
      targetNode: Bt,
      sourceHandle: T.sourceHandle || null,
      targetHandle: T.targetHandle || null,
      connectionMode: ht.connectionMode,
      onError: E
    }), Ut = $8({
      selected: T.selected,
      zIndex: T.zIndex,
      sourceNode: St,
      targetNode: Bt,
      elevateOnSelect: ht.elevateEdgesOnSelect,
      zIndexMode: ht.zIndexMode
    });
    return {
      ...Et || mx,
      zIndex: Ut
    };
  }, [T.source, T.target, T.sourceHandle, T.targetHandle, T.selected, T.zIndex, E]), we), vt = at.useMemo(() => T.markerStart ? `url('#${Om(T.markerStart, b)}')` : void 0, [T.markerStart, b]), B = at.useMemo(() => T.markerEnd ? `url('#${Om(T.markerEnd, b)}')` : void 0, [T.markerEnd, b]);
  if (T.hidden || V === null || k === null || Z === null || W === null)
    return null;
  const nt = (ht) => {
    const { addSelectedEdges: St, unselectNodesAndEdges: Bt, multiSelectionActive: Et } = q.getState();
    U && (q.setState({ nodesSelectionActive: !1 }), T.selected && Et ? (Bt({ nodes: [], edges: [T] }), j.current?.blur()) : St([n])), u && u(ht, T);
  }, mt = c ? (ht) => {
    c(ht, { ...T });
  } : void 0, ut = d ? (ht) => {
    d(ht, { ...T });
  } : void 0, tt = h ? (ht) => {
    h(ht, { ...T });
  } : void 0, gt = m ? (ht) => {
    m(ht, { ...T });
  } : void 0, xt = g ? (ht) => {
    g(ht, { ...T });
  } : void 0, dt = (ht) => {
    if (!R && a5.includes(ht.key) && U) {
      const { unselectNodesAndEdges: St, addSelectedEdges: Bt } = q.getState();
      ht.key === "Escape" ? (j.current?.blur(), St({ edges: [T] })) : Bt([n]);
    }
  };
  return N.jsx("svg", { style: { zIndex: L }, children: N.jsxs("g", { className: He([
    "react-flow__edge",
    `react-flow__edge-${z}`,
    T.className,
    S,
    {
      selected: T.selected,
      animated: T.animated,
      inactive: !U && !u,
      updating: X,
      selectable: U
    }
  ]), onClick: nt, onDoubleClick: mt, onContextMenu: ut, onMouseEnter: tt, onMouseMove: gt, onMouseLeave: xt, onKeyDown: C ? dt : void 0, tabIndex: C ? 0 : void 0, role: T.ariaRole ?? (C ? "group" : "img"), "aria-roledescription": "edge", "data-id": n, "data-testid": `rf__edge-${n}`, "aria-label": T.ariaLabel === null ? void 0 : T.ariaLabel || `Edge from ${T.source} to ${T.target}`, "aria-describedby": C ? `${L5}-${b}` : void 0, ref: j, ...T.domAttributes, children: [!P && N.jsx(O, { id: n, source: T.source, target: T.target, type: T.type, selected: T.selected, animated: T.animated, selectable: U, deletable: T.deletable ?? !0, label: T.label, labelStyle: T.labelStyle, labelShowBg: T.labelShowBg, labelBgStyle: T.labelBgStyle, labelBgPadding: T.labelBgPadding, labelBgBorderRadius: T.labelBgBorderRadius, sourceX: V, sourceY: k, targetX: Z, targetY: W, sourcePosition: st, targetPosition: pt, data: T.data, style: T.style, sourceHandleId: T.sourceHandle, targetHandleId: T.targetHandle, markerStart: vt, markerEnd: B, pathOptions: "pathOptions" in T ? T.pathOptions : void 0, interactionWidth: T.interactionWidth }), H && N.jsx(mM, { edge: T, isReconnectable: H, reconnectRadius: p, onReconnect: y, onReconnectStart: v, onReconnectEnd: _, sourceX: V, sourceY: k, targetX: Z, targetY: W, sourcePosition: st, targetPosition: pt, setUpdateHover: K, setReconnecting: D })] }) });
}
var pM = at.memo(gM);
const yM = (n) => ({
  edgesFocusable: n.edgesFocusable,
  edgesReconnectable: n.edgesReconnectable,
  elementsSelectable: n.elementsSelectable,
  connectionMode: n.connectionMode,
  onError: n.onError
});
function f4({ defaultMarkerColor: n, onlyRenderVisibleElements: i, rfId: r, edgeTypes: o, noPanClassName: u, onReconnect: c, onEdgeContextMenu: d, onEdgeMouseEnter: h, onEdgeMouseMove: m, onEdgeMouseLeave: g, onEdgeClick: p, reconnectRadius: y, onEdgeDoubleClick: v, onReconnectStart: _, onReconnectEnd: b, disableKeyboardA11y: w }) {
  const { edgesFocusable: S, edgesReconnectable: E, elementsSelectable: R, onError: T } = Wt(yM, we), M = eM(i);
  return N.jsxs("div", { className: "react-flow__edges", children: [N.jsx(rM, { defaultColor: n, rfId: r }), M.map((z) => N.jsx(pM, { id: z, edgesFocusable: S, edgesReconnectable: E, elementsSelectable: R, noPanClassName: u, onReconnect: c, onContextMenu: d, onMouseEnter: h, onMouseMove: m, onMouseLeave: g, onClick: p, reconnectRadius: y, onDoubleClick: v, onReconnectStart: _, onReconnectEnd: b, rfId: r, onError: T, edgeTypes: o, disableKeyboardA11y: w }, z))] });
}
f4.displayName = "EdgeRenderer";
const vM = at.memo(f4), yx = (n) => `translate(${n[0]}px,${n[1]}px) scale(${n[2]})`;
function xM({ children: n }) {
  const i = pe(), r = at.useRef(null), [o] = at.useState(() => i.getState().transform);
  return k5(() => {
    let u = null;
    const c = () => {
      const d = i.getState().transform;
      u && d[0] === u[0] && d[1] === u[1] && d[2] === u[2] || (u = d, r.current && (r.current.style.transform = yx(d)));
    };
    return c(), i.subscribe(c);
  }, [i]), N.jsx("div", { ref: r, className: "react-flow__viewport xyflow__viewport react-flow__container", style: { transform: yx(o) }, children: n });
}
function _M(n) {
  const i = R1(), r = at.useRef(!1);
  at.useEffect(() => {
    !r.current && i.viewportInitialized && n && (setTimeout(() => n(i), 1), r.current = !0);
  }, [n, i.viewportInitialized]);
}
const bM = (n) => n.panZoom?.syncViewport;
function wM(n) {
  const i = Wt(bM), r = pe();
  return at.useEffect(() => {
    n && (i?.(n), r.setState({ transform: [n.x, n.y, n.zoom] }));
  }, [n, i]), null;
}
function SM(n) {
  return n.connection.inProgress ? { ...n.connection, to: Ku(n.connection.to, n.transform) } : { ...n.connection };
}
function EM(n) {
  return SM;
}
function MM(n) {
  const i = EM();
  return Wt(i, we);
}
const TM = (n) => ({
  nodesConnectable: n.nodesConnectable,
  isValid: n.connection.isValid,
  inProgress: n.connection.inProgress,
  width: n.width,
  height: n.height
});
function AM({ containerStyle: n, style: i, type: r, component: o }) {
  const { nodesConnectable: u, width: c, height: d, isValid: h, inProgress: m } = Wt(TM, we);
  return !(c && u && m) ? null : N.jsx("svg", { style: n, width: c, height: d, className: "react-flow__connectionline react-flow__container", children: N.jsx("g", { className: He(["react-flow__connection", m5(h)]), children: N.jsx(d4, { style: i, type: r, CustomComponent: o, isValid: h }) }) });
}
const d4 = ({ style: n, type: i = Hi.Bezier, CustomComponent: r, isValid: o }) => {
  const { inProgress: u, from: c, fromNode: d, fromHandle: h, fromPosition: m, to: g, toNode: p, toHandle: y, toPosition: v, pointer: _ } = MM();
  if (!u)
    return;
  if (r)
    return N.jsx(r, { connectionLineType: i, connectionLineStyle: n, fromNode: d, fromHandle: h, fromX: c.x, fromY: c.y, toX: g.x, toY: g.y, fromPosition: m, toPosition: v, connectionStatus: m5(o), toNode: p, toHandle: y, pointer: _ });
  let b = "";
  const w = {
    sourceX: c.x,
    sourceY: c.y,
    sourcePosition: m,
    targetX: g.x,
    targetY: g.y,
    targetPosition: v
  };
  switch (i) {
    case Hi.Bezier:
      [b] = x5(w);
      break;
    case Hi.SimpleBezier:
      [b] = W5(w);
      break;
    case Hi.Step:
      [b] = Dm({
        ...w,
        borderRadius: 0
      });
      break;
    case Hi.SmoothStep:
      [b] = Dm(w);
      break;
    default:
      [b] = b5(w);
  }
  return N.jsx("path", { d: b, fill: "none", className: "react-flow__connection-path", style: n });
};
d4.displayName = "ConnectionLine";
const NM = {};
function vx(n = NM) {
  at.useRef(n), pe(), at.useEffect(() => {
  }, [n]);
}
function CM() {
  pe(), at.useRef(!1), at.useEffect(() => {
  }, []);
}
function h4({ nodeTypes: n, edgeTypes: i, onInit: r, onNodeClick: o, onEdgeClick: u, onNodeDoubleClick: c, onEdgeDoubleClick: d, onNodeMouseEnter: h, onNodeMouseMove: m, onNodeMouseLeave: g, onNodeContextMenu: p, onSelectionContextMenu: y, onSelectionStart: v, onSelectionEnd: _, connectionLineType: b, connectionLineStyle: w, connectionLineComponent: S, connectionLineContainerStyle: E, selectionKeyCode: R, selectionOnDrag: T, selectionMode: M, multiSelectionKeyCode: z, panActivationKeyCode: O, zoomActivationKeyCode: C, deleteKeyCode: H, onlyRenderVisibleElements: U, elementsSelectable: j, defaultViewport: X, translateExtent: K, minZoom: P, maxZoom: D, preventScrolling: q, defaultMarkerColor: L, zoomOnScroll: V, zoomOnPinch: k, panOnScroll: Z, panOnScrollSpeed: W, panOnScrollMode: st, zoomOnDoubleClick: pt, panOnDrag: vt, autoPanOnSelection: B, onPaneClick: nt, onPaneMouseEnter: mt, onPaneMouseMove: ut, onPaneMouseLeave: tt, onPaneScroll: gt, onPaneContextMenu: xt, paneClickDistance: dt, nodeClickDistance: ht, onEdgeContextMenu: St, onEdgeMouseEnter: Bt, onEdgeMouseMove: Et, onEdgeMouseLeave: Ut, reconnectRadius: jt, onReconnect: Lt, onReconnectStart: ae, onReconnectEnd: ge, noDragClassName: ye, noWheelClassName: nn, noPanClassName: Ie, disableKeyboardA11y: Ce, nodeExtent: Te, rfId: $t, viewport: te, onViewportChange: Ae, nodesDraggable: Ye }) {
  return vx(n), vx(i), CM(), _M(r), wM(te), N.jsx(G7, { onPaneClick: nt, onPaneMouseEnter: mt, onPaneMouseMove: ut, onPaneMouseLeave: tt, onPaneContextMenu: xt, onPaneScroll: gt, paneClickDistance: dt, deleteKeyCode: H, selectionKeyCode: R, selectionOnDrag: T, selectionMode: M, onSelectionStart: v, onSelectionEnd: _, multiSelectionKeyCode: z, panActivationKeyCode: O, zoomActivationKeyCode: C, elementsSelectable: j, zoomOnScroll: V, zoomOnPinch: k, zoomOnDoubleClick: pt, panOnScroll: Z, panOnScrollSpeed: W, panOnScrollMode: st, panOnDrag: vt, autoPanOnSelection: B, defaultViewport: X, translateExtent: K, minZoom: P, maxZoom: D, onSelectionContextMenu: y, preventScrolling: q, noDragClassName: ye, noWheelClassName: nn, noPanClassName: Ie, disableKeyboardA11y: Ce, onViewportChange: Ae, isControlledViewport: !!te, children: N.jsxs(xM, { children: [N.jsx(vM, { edgeTypes: i, onEdgeClick: u, onEdgeDoubleClick: d, onReconnect: Lt, onReconnectStart: ae, onReconnectEnd: ge, onlyRenderVisibleElements: U, onEdgeContextMenu: St, onEdgeMouseEnter: Bt, onEdgeMouseMove: Et, onEdgeMouseLeave: Ut, reconnectRadius: jt, defaultMarkerColor: L, noPanClassName: Ie, disableKeyboardA11y: Ce, rfId: $t }), N.jsx(AM, { style: w, type: b, component: S, containerStyle: E }), N.jsx("div", { className: "react-flow__edgelabel-renderer" }), N.jsx(tM, { nodeTypes: n, onNodeClick: o, onNodeDoubleClick: c, onNodeMouseEnter: h, onNodeMouseMove: m, onNodeMouseLeave: g, onNodeContextMenu: p, nodeClickDistance: ht, onlyRenderVisibleElements: U, noPanClassName: Ie, noDragClassName: ye, disableKeyboardA11y: Ce, nodeExtent: Te, rfId: $t, nodesDraggable: Ye }), N.jsx("div", { className: "react-flow__viewport-portal" })] }) });
}
h4.displayName = "GraphView";
const RM = at.memo(h4), zM = f5(), xx = ({ nodes: n, edges: i, defaultNodes: r, defaultEdges: o, width: u, height: c, fitView: d, fitViewOptions: h, minZoom: m = 0.5, maxZoom: g = 2, nodeOrigin: p, nodeExtent: y, zIndexMode: v = "basic" } = {}) => {
  const _ = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Map(), E = o ?? i ?? [], R = r ?? n ?? [], T = p ?? [0, 0], M = y ?? Bu;
  E5(w, S, E);
  const { nodesInitialized: z } = Bm(R, _, b, {
    nodeOrigin: T,
    nodeExtent: M,
    zIndexMode: v
  });
  let O = [0, 0, 1];
  if (d && u && c) {
    const C = Qu(_, {
      filter: (X) => !!((X.width || X.initialWidth) && (X.height || X.initialHeight))
    }), { x: H, y: U, zoom: j } = S1(C, u, c, m, g, h?.padding ?? 0.1);
    O = [H, U, j];
  }
  return {
    rfId: "1",
    width: u ?? 0,
    height: c ?? 0,
    transform: O,
    nodes: R,
    nodesInitialized: z,
    nodeLookup: _,
    parentLookup: b,
    edges: E,
    edgeLookup: S,
    connectionLookup: w,
    onNodesChange: null,
    onEdgesChange: null,
    hasDefaultNodes: r !== void 0,
    hasDefaultEdges: o !== void 0,
    panZoom: null,
    minZoom: m,
    maxZoom: g,
    translateExtent: Bu,
    nodeExtent: M,
    nodesSelectionActive: !1,
    userSelectionActive: !1,
    userSelectionRect: null,
    connectionMode: ao.Strict,
    domNode: null,
    paneDragging: !1,
    noPanClassName: "nopan",
    nodeOrigin: T,
    nodeDragThreshold: 1,
    connectionDragThreshold: 1,
    snapGrid: [15, 15],
    snapToGrid: !1,
    nodesDraggable: !0,
    nodesConnectable: !0,
    nodesFocusable: !0,
    edgesFocusable: !0,
    edgesReconnectable: !0,
    elementsSelectable: !0,
    elevateNodesOnSelect: !0,
    elevateEdgesOnSelect: !0,
    selectNodesOnDrag: !0,
    multiSelectionActive: !1,
    fitViewQueued: d ?? !1,
    fitViewOptions: h,
    fitViewResolver: null,
    connection: { ...l5 },
    connectionClickStartHandle: null,
    connectOnClick: !0,
    ariaLiveMessage: "",
    autoPanOnConnect: !0,
    autoPanOnNodeDrag: !0,
    autoPanOnNodeFocus: !0,
    autoPanSpeed: 15,
    connectionRadius: 20,
    onError: zM,
    isValidConnection: void 0,
    onSelectionChangeHandlers: [],
    lib: "react",
    debug: !1,
    ariaLabelConfig: i5,
    zIndexMode: v,
    defaultEdgeOptions: void 0,
    onNodesChangeMiddlewareMap: /* @__PURE__ */ new Map(),
    onEdgesChangeMiddlewareMap: /* @__PURE__ */ new Map(),
    onNodesDelete: void 0,
    onEdgesDelete: void 0,
    onDelete: void 0,
    onBeforeDelete: void 0,
    onViewportChangeStart: void 0,
    onViewportChange: void 0,
    onViewportChangeEnd: void 0,
    onNodeDragStart: void 0,
    onNodeDrag: void 0,
    onNodeDragStop: void 0,
    onSelectionDragStart: void 0,
    onSelectionDrag: void 0,
    onSelectionDragStop: void 0,
    onMoveStart: void 0,
    onMove: void 0,
    onMoveEnd: void 0,
    onConnect: void 0,
    onConnectStart: void 0,
    onConnectEnd: void 0,
    onClickConnectStart: void 0,
    onClickConnectEnd: void 0
  };
}, DM = ({ nodes: n, edges: i, defaultNodes: r, defaultEdges: o, width: u, height: c, fitView: d, fitViewOptions: h, minZoom: m, maxZoom: g, nodeOrigin: p, nodeExtent: y, zIndexMode: v }) => FE((_, b) => {
  async function w() {
    const { nodeLookup: S, panZoom: E, fitViewOptions: R, fitViewResolver: T, width: M, height: z, minZoom: O, maxZoom: C } = b();
    E && (await q8({
      nodes: S,
      width: M,
      height: z,
      panZoom: E,
      minZoom: O,
      maxZoom: C
    }, R), T?.resolve(!0), _({ fitViewResolver: null }));
  }
  return {
    ...xx({
      nodes: n,
      edges: i,
      width: u,
      height: c,
      fitView: d,
      fitViewOptions: h,
      minZoom: m,
      maxZoom: g,
      nodeOrigin: p,
      nodeExtent: y,
      defaultNodes: r,
      defaultEdges: o,
      zIndexMode: v
    }),
    setNodes: (S) => {
      const { nodeLookup: E, parentLookup: R, nodeOrigin: T, nodeExtent: M, elevateNodesOnSelect: z, fitViewQueued: O, zIndexMode: C, nodesSelectionActive: H } = b(), { nodesInitialized: U, hasSelectedNodes: j } = Bm(S, E, R, {
        nodeOrigin: T,
        nodeExtent: M,
        elevateNodesOnSelect: z,
        checkEquality: !0,
        zIndexMode: C
      }), X = H && j;
      O && U ? (w(), _({
        nodes: S,
        nodesInitialized: U,
        fitViewQueued: !1,
        fitViewOptions: void 0,
        nodesSelectionActive: X
      })) : _({ nodes: S, nodesInitialized: U, nodesSelectionActive: X });
    },
    setEdges: (S) => {
      const { connectionLookup: E, edgeLookup: R } = b();
      E5(E, R, S), _({ edges: S });
    },
    setDefaultNodesAndEdges: (S, E) => {
      if (S) {
        const { setNodes: R } = b();
        R(S), _({ hasDefaultNodes: !0 });
      }
      if (E) {
        const { setEdges: R } = b();
        R(E), _({ hasDefaultEdges: !0 });
      }
    },
    /*
     * Every node gets registered at a ResizeObserver. Whenever a node
     * changes its dimensions, this function is called to measure the
     * new dimensions and update the nodes.
     */
    updateNodeInternals: (S) => {
      const { triggerNodeChanges: E, nodeLookup: R, parentLookup: T, domNode: M, nodeOrigin: z, nodeExtent: O, debug: C, fitViewQueued: H, zIndexMode: U } = b(), { changes: j, updatedInternals: X } = dE(S, R, T, M, z, O, U);
      X && (uE(R, T, { nodeOrigin: z, nodeExtent: O, zIndexMode: U }), H ? (w(), _({ fitViewQueued: !1, fitViewOptions: void 0 })) : _({}), j?.length > 0 && (C && console.log("React Flow: trigger node changes", j), E?.(j)));
    },
    updateNodePositions: (S, E = !1) => {
      const R = [];
      let T = [];
      const { nodeLookup: M, triggerNodeChanges: z, connection: O, updateConnection: C, onNodesChangeMiddlewareMap: H } = b();
      for (const [U, j] of S) {
        const X = M.get(U), K = !!(X?.expandParent && X?.parentId && j?.position), P = {
          id: U,
          type: "position",
          position: K ? {
            x: Math.max(0, j.position.x),
            y: Math.max(0, j.position.y)
          } : j.position,
          dragging: E
        };
        if (X && O.inProgress && O.fromNode.id === X.id) {
          const D = Ol(X, O.fromHandle, zt.Left, !0);
          C({ ...O, from: D });
        }
        K && X.parentId && R.push({
          id: U,
          parentId: X.parentId,
          rect: {
            ...j.internals.positionAbsolute,
            width: j.measured.width ?? 0,
            height: j.measured.height ?? 0
          }
        }), T.push(P);
      }
      if (R.length > 0) {
        const { parentLookup: U, nodeOrigin: j } = b(), X = C1(R, M, U, j);
        T.push(...X);
      }
      for (const U of H.values())
        T = U(T);
      z(T);
    },
    triggerNodeChanges: (S) => {
      const { onNodesChange: E, setNodes: R, nodes: T, hasDefaultNodes: M, debug: z } = b();
      if (S?.length) {
        if (M) {
          const O = Y5(S, T);
          R(O);
        }
        z && console.log("React Flow: trigger node changes", S), E?.(S);
      }
    },
    triggerEdgeChanges: (S) => {
      const { onEdgesChange: E, setEdges: R, edges: T, hasDefaultEdges: M, debug: z } = b();
      if (S?.length) {
        if (M) {
          const O = X5(S, T);
          R(O);
        }
        z && console.log("React Flow: trigger edge changes", S), E?.(S);
      }
    },
    addSelectedNodes: (S) => {
      const { multiSelectionActive: E, edgeLookup: R, nodeLookup: T, triggerNodeChanges: M, triggerEdgeChanges: z } = b();
      if (E) {
        const O = S.map((C) => pl(C, !0));
        M(O);
        return;
      }
      M(Hr(T, /* @__PURE__ */ new Set([...S]))), z(Hr(R));
    },
    addSelectedEdges: (S) => {
      const { multiSelectionActive: E, edgeLookup: R, nodeLookup: T, triggerNodeChanges: M, triggerEdgeChanges: z } = b();
      if (E) {
        const O = S.map((C) => pl(C, !0));
        z(O);
        return;
      }
      z(Hr(R, /* @__PURE__ */ new Set([...S]))), M(Hr(T, /* @__PURE__ */ new Set()));
    },
    unselectNodesAndEdges: ({ nodes: S, edges: E } = {}) => {
      const { edges: R, nodes: T, nodeLookup: M, triggerNodeChanges: z, triggerEdgeChanges: O } = b(), C = S || T, H = E || R, U = [];
      for (const X of C)
        X.selected && U.push(pl(X.id, !1));
      const j = [];
      for (const X of H)
        X.selected && j.push(pl(X.id, !1));
      z(U), O(j);
    },
    setMinZoom: (S) => {
      const { panZoom: E, maxZoom: R } = b();
      E?.setScaleExtent([S, R]), _({ minZoom: S });
    },
    setMaxZoom: (S) => {
      const { panZoom: E, minZoom: R } = b();
      E?.setScaleExtent([R, S]), _({ maxZoom: S });
    },
    setTranslateExtent: (S) => {
      b().panZoom?.setTranslateExtent(S), _({ translateExtent: S });
    },
    resetSelectedElements: () => {
      const { edges: S, nodes: E, triggerNodeChanges: R, triggerEdgeChanges: T, elementsSelectable: M } = b();
      if (!M)
        return;
      const z = E.reduce((C, H) => H.selected ? [...C, pl(H.id, !1)] : C, []), O = S.reduce((C, H) => H.selected ? [...C, pl(H.id, !1)] : C, []);
      R(z), T(O);
    },
    setNodeExtent: (S) => {
      const { nodes: E, nodeLookup: R, parentLookup: T, nodeOrigin: M, elevateNodesOnSelect: z, nodeExtent: O, zIndexMode: C } = b();
      S[0][0] === O[0][0] && S[0][1] === O[0][1] && S[1][0] === O[1][0] && S[1][1] === O[1][1] || (Bm(E, R, T, {
        nodeOrigin: M,
        nodeExtent: S,
        elevateNodesOnSelect: z,
        checkEquality: !1,
        zIndexMode: C
      }), _({ nodeExtent: S }));
    },
    panBy: (S) => {
      const { transform: E, width: R, height: T, panZoom: M, translateExtent: z } = b();
      return hE({ delta: S, panZoom: M, transform: E, translateExtent: z, width: R, height: T });
    },
    setCenter: async (S, E, R) => {
      const { width: T, height: M, maxZoom: z, panZoom: O } = b();
      if (!O)
        return !1;
      const C = typeof R?.zoom < "u" ? R.zoom : z;
      return await O.setViewport({
        x: T / 2 - S * C,
        y: M / 2 - E * C,
        zoom: C
      }, { duration: R?.duration, ease: R?.ease, interpolate: R?.interpolate }), !0;
    },
    cancelConnection: () => {
      _({
        connection: { ...l5 }
      });
    },
    updateConnection: (S) => {
      _({ connection: S });
    },
    reset: () => _({ ...xx() })
  };
}, Object.is);
function OM({ initialNodes: n, initialEdges: i, defaultNodes: r, defaultEdges: o, initialWidth: u, initialHeight: c, initialMinZoom: d, initialMaxZoom: h, initialFitViewOptions: m, fitView: g, nodeOrigin: p, nodeExtent: y, zIndexMode: v, children: _ }) {
  const [b] = at.useState(() => DM({
    nodes: n,
    edges: i,
    defaultNodes: r,
    defaultEdges: o,
    width: u,
    height: c,
    fitView: g,
    minZoom: d,
    maxZoom: h,
    fitViewOptions: m,
    nodeOrigin: p,
    nodeExtent: y,
    zIndexMode: v
  }));
  return N.jsx(QE, { value: b, children: N.jsx(y7, { children: N.jsx(D7, { children: _ }) }) });
}
function BM({ children: n, nodes: i, edges: r, defaultNodes: o, defaultEdges: u, width: c, height: d, fitView: h, fitViewOptions: m, minZoom: g, maxZoom: p, nodeOrigin: y, nodeExtent: v, zIndexMode: _ }) {
  return at.useContext(qf) ? N.jsx(N.Fragment, { children: n }) : N.jsx(OM, { initialNodes: i, initialEdges: r, defaultNodes: o, defaultEdges: u, initialWidth: c, initialHeight: d, fitView: h, initialFitViewOptions: m, initialMinZoom: g, initialMaxZoom: p, nodeOrigin: y, nodeExtent: v, zIndexMode: _, children: n });
}
const HM = {
  width: "100%",
  height: "100%",
  overflow: "hidden",
  position: "relative",
  zIndex: 0
};
function LM({ nodes: n, edges: i, defaultNodes: r, defaultEdges: o, className: u, nodeTypes: c, edgeTypes: d, onNodeClick: h, onEdgeClick: m, onInit: g, onMove: p, onMoveStart: y, onMoveEnd: v, onConnect: _, onConnectStart: b, onConnectEnd: w, onClickConnectStart: S, onClickConnectEnd: E, onNodeMouseEnter: R, onNodeMouseMove: T, onNodeMouseLeave: M, onNodeContextMenu: z, onNodeDoubleClick: O, onNodeDragStart: C, onNodeDrag: H, onNodeDragStop: U, onNodesDelete: j, onEdgesDelete: X, onDelete: K, onSelectionChange: P, onSelectionDragStart: D, onSelectionDrag: q, onSelectionDragStop: L, onSelectionContextMenu: V, onSelectionStart: k, onSelectionEnd: Z, onBeforeDelete: W, connectionMode: st, connectionLineType: pt = Hi.Bezier, connectionLineStyle: vt, connectionLineComponent: B, connectionLineContainerStyle: nt, deleteKeyCode: mt = "Backspace", selectionKeyCode: ut = "Shift", selectionOnDrag: tt = !1, selectionMode: gt = Hu.Full, panActivationKeyCode: xt = "Space", multiSelectionKeyCode: dt = Uu() ? "Meta" : "Control", zoomActivationKeyCode: ht = Uu() ? "Meta" : "Control", snapToGrid: St, snapGrid: Bt, onlyRenderVisibleElements: Et = !1, selectNodesOnDrag: Ut, nodesDraggable: jt, autoPanOnNodeFocus: Lt, nodesConnectable: ae, nodesFocusable: ge, nodeOrigin: ye = U5, edgesFocusable: nn, edgesReconnectable: Ie, elementsSelectable: Ce = !0, defaultViewport: Te = o7, minZoom: $t = 0.5, maxZoom: te = 2, translateExtent: Ae = Bu, preventScrolling: Ye = !0, nodeExtent: Ea, defaultMarkerColor: Xi = "#b1b1b7", zoomOnScroll: G = !0, zoomOnPinch: yt = !0, panOnScroll: bt = !1, panOnScrollSpeed: Nt = 0.5, panOnScrollMode: Dt = El.Free, zoomOnDoubleClick: Se = !0, panOnDrag: Xt = !0, onPaneClick: Kt, onPaneMouseEnter: _e, onPaneMouseMove: Cn, onPaneMouseLeave: Ul, onPaneScroll: jl, onPaneContextMenu: Pf, paneClickDistance: Pu = 1, nodeClickDistance: Jf = 0, children: Wf, onReconnect: Vi, onReconnectStart: an, onReconnectEnd: ia, onEdgeContextMenu: ln, onEdgeDoubleClick: t0, onEdgeMouseEnter: e0, onEdgeMouseMove: n0, onEdgeMouseLeave: Yl, reconnectRadius: Xl = 10, onNodesChange: Vl, onEdgesChange: Ma, noDragClassName: ql = "nodrag", noWheelClassName: qi = "nowheel", noPanClassName: mo = "nopan", fitView: Ju, fitViewOptions: go, connectOnClick: po, attributionPosition: ki, proOptions: a0, defaultEdgeOptions: Wu, elevateNodesOnSelect: ts = !0, elevateEdgesOnSelect: es = !1, disableKeyboardA11y: kl = !1, autoPanOnConnect: yo, autoPanOnNodeDrag: ns, autoPanOnSelection: as = !0, autoPanSpeed: Vn, connectionRadius: Le, isValidConnection: We, onError: Ja, style: is, id: ls, nodeDragThreshold: i0, connectionDragThreshold: rs, viewport: Ii, onViewportChange: Il, width: Gl, height: Ta, colorMode: Wa = "light", debug: Gi, onScroll: Aa, ariaLabelConfig: Re, zIndexMode: vo = "basic", ...os }, us) {
  const qn = ls || "1", ti = f7(Wa), l0 = at.useCallback((xo) => {
    xo.currentTarget.scrollTo({ top: 0, left: 0, behavior: "instant" }), Aa?.(xo);
  }, [Aa]);
  return N.jsx("div", { "data-testid": "rf__wrapper", ...os, onScroll: l0, style: { ...is, ...HM }, ref: us, className: He(["react-flow", u, ti]), id: ls, role: "application", children: N.jsxs(BM, { nodes: n, edges: i, width: Gl, height: Ta, fitView: Ju, fitViewOptions: go, minZoom: $t, maxZoom: te, nodeOrigin: ye, nodeExtent: Ea, zIndexMode: vo, children: [N.jsx(c7, { nodes: n, edges: i, defaultNodes: r, defaultEdges: o, onConnect: _, onConnectStart: b, onConnectEnd: w, onClickConnectStart: S, onClickConnectEnd: E, nodesDraggable: jt, autoPanOnNodeFocus: Lt, nodesConnectable: ae, nodesFocusable: ge, edgesFocusable: nn, edgesReconnectable: Ie, elementsSelectable: Ce, elevateNodesOnSelect: ts, elevateEdgesOnSelect: es, minZoom: $t, maxZoom: te, nodeExtent: Ea, onNodesChange: Vl, onEdgesChange: Ma, snapToGrid: St, snapGrid: Bt, connectionMode: st, translateExtent: Ae, connectOnClick: po, defaultEdgeOptions: Wu, fitView: Ju, fitViewOptions: go, onNodesDelete: j, onEdgesDelete: X, onDelete: K, onNodeDragStart: C, onNodeDrag: H, onNodeDragStop: U, onSelectionDrag: q, onSelectionDragStart: D, onSelectionDragStop: L, onMove: p, onMoveStart: y, onMoveEnd: v, noPanClassName: mo, nodeOrigin: ye, rfId: qn, autoPanOnConnect: yo, autoPanOnNodeDrag: ns, autoPanSpeed: Vn, onError: Ja, connectionRadius: Le, isValidConnection: We, selectNodesOnDrag: Ut, nodeDragThreshold: i0, connectionDragThreshold: rs, onBeforeDelete: W, debug: Gi, ariaLabelConfig: Re, zIndexMode: vo }), N.jsx(RM, { onInit: g, onNodeClick: h, onEdgeClick: m, onNodeMouseEnter: R, onNodeMouseMove: T, onNodeMouseLeave: M, onNodeContextMenu: z, onNodeDoubleClick: O, nodeTypes: c, edgeTypes: d, connectionLineType: pt, connectionLineStyle: vt, connectionLineComponent: B, connectionLineContainerStyle: nt, selectionKeyCode: ut, selectionOnDrag: tt, selectionMode: gt, deleteKeyCode: mt, multiSelectionKeyCode: dt, panActivationKeyCode: xt, zoomActivationKeyCode: ht, onlyRenderVisibleElements: Et, defaultViewport: Te, translateExtent: Ae, minZoom: $t, maxZoom: te, preventScrolling: Ye, zoomOnScroll: G, zoomOnPinch: yt, zoomOnDoubleClick: Se, panOnScroll: bt, panOnScrollSpeed: Nt, panOnScrollMode: Dt, panOnDrag: Xt, autoPanOnSelection: as, onPaneClick: Kt, onPaneMouseEnter: _e, onPaneMouseMove: Cn, onPaneMouseLeave: Ul, onPaneScroll: jl, onPaneContextMenu: Pf, paneClickDistance: Pu, nodeClickDistance: Jf, onSelectionContextMenu: V, onSelectionStart: k, onSelectionEnd: Z, onReconnect: Vi, onReconnectStart: an, onReconnectEnd: ia, onEdgeContextMenu: ln, onEdgeDoubleClick: t0, onEdgeMouseEnter: e0, onEdgeMouseMove: n0, onEdgeMouseLeave: Yl, reconnectRadius: Xl, defaultMarkerColor: Xi, noDragClassName: ql, noWheelClassName: qi, noPanClassName: mo, rfId: qn, disableKeyboardA11y: kl, nodeExtent: Ea, viewport: Ii, onViewportChange: Il, nodesDraggable: jt }), N.jsx(r7, { onSelectionChange: P }), Wf, N.jsx(e7, { proOptions: a0, position: ki }), N.jsx(t7, { rfId: qn, disableKeyboardA11y: kl })] }) });
}
var UM = q5(LM);
function jM(n) {
  const [i, r] = at.useState(n), o = at.useCallback((u) => r((c) => Y5(u, c)), []);
  return [i, r, o];
}
function YM(n) {
  const [i, r] = at.useState(n), o = at.useCallback((u) => r((c) => X5(u, c)), []);
  return [i, r, o];
}
function XM({ dimensions: n, lineWidth: i, variant: r, className: o }) {
  return N.jsx("path", { strokeWidth: i, d: `M${n[0] / 2} 0 V${n[1]} M0 ${n[1] / 2} H${n[0]}`, className: He(["react-flow__background-pattern", r, o]) });
}
function VM({ radius: n, className: i }) {
  return N.jsx("circle", { cx: n, cy: n, r: n, className: He(["react-flow__background-pattern", "dots", i]) });
}
var Qa;
(function(n) {
  n.Lines = "lines", n.Dots = "dots", n.Cross = "cross";
})(Qa || (Qa = {}));
const qM = {
  [Qa.Dots]: 1,
  [Qa.Lines]: 1,
  [Qa.Cross]: 6
}, kM = (n) => ({ transform: n.transform, patternId: `pattern-${n.rfId}` });
function m4({
  id: n,
  variant: i = Qa.Dots,
  // only used for dots and cross
  gap: r = 20,
  // only used for lines and cross
  size: o,
  lineWidth: u = 1,
  offset: c = 0,
  color: d,
  bgColor: h,
  style: m,
  className: g,
  patternClassName: p
}) {
  const y = at.useRef(null), { transform: v, patternId: _ } = Wt(kM, we), b = o || qM[i], w = i === Qa.Dots, S = i === Qa.Cross, E = Array.isArray(r) ? r : [r, r], R = [E[0] * v[2] || 1, E[1] * v[2] || 1], T = b * v[2], M = Array.isArray(c) ? c : [c, c], z = S ? [T, T] : R, O = [
    M[0] * v[2] + z[0] / 2,
    M[1] * v[2] + z[1] / 2
  ], C = `${_}${n || ""}`;
  return N.jsxs("svg", { className: He(["react-flow__background", g]), style: {
    ...m,
    ...If,
    "--xy-background-color-props": h,
    "--xy-background-pattern-color-props": d
  }, ref: y, "data-testid": "rf__background", children: [N.jsx("pattern", { id: C, x: v[0] % R[0], y: v[1] % R[1], width: R[0], height: R[1], patternUnits: "userSpaceOnUse", patternTransform: `translate(-${O[0]},-${O[1]})`, children: w ? N.jsx(VM, { radius: T / 2, className: p }) : N.jsx(XM, { dimensions: z, lineWidth: u, variant: i, className: p }) }), N.jsx("rect", { x: "0", y: "0", width: "100%", height: "100%", fill: `url(#${C})` })] });
}
m4.displayName = "Background";
const IM = at.memo(m4);
function GM() {
  return N.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 32", children: N.jsx("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }) });
}
function ZM() {
  return N.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 5", children: N.jsx("path", { d: "M0 0h32v4.2H0z" }) });
}
function FM() {
  return N.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 30", children: N.jsx("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }) });
}
function QM() {
  return N.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 25 32", children: N.jsx("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }) });
}
function $M() {
  return N.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 25 32", children: N.jsx("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z" }) });
}
function Uc({ children: n, className: i, ...r }) {
  return N.jsx("button", { type: "button", className: He(["react-flow__controls-button", i]), ...r, children: n });
}
const KM = (n) => ({
  isInteractive: n.nodesDraggable || n.nodesConnectable || n.elementsSelectable,
  minZoomReached: n.transform[2] <= n.minZoom,
  maxZoomReached: n.transform[2] >= n.maxZoom,
  ariaLabelConfig: n.ariaLabelConfig
});
function g4({ style: n, showZoom: i = !0, showFitView: r = !0, showInteractive: o = !0, fitViewOptions: u, onZoomIn: c, onZoomOut: d, onFitView: h, onInteractiveChange: m, className: g, children: p, position: y = "bottom-left", orientation: v = "vertical", "aria-label": _ }) {
  const b = pe(), { isInteractive: w, minZoomReached: S, maxZoomReached: E, ariaLabelConfig: R } = Wt(KM, we), { zoomIn: T, zoomOut: M, fitView: z } = R1(), O = () => {
    T(), c?.();
  }, C = () => {
    M(), d?.();
  }, H = () => {
    z(u), h?.();
  }, U = () => {
    b.setState({
      nodesDraggable: !w,
      nodesConnectable: !w,
      elementsSelectable: !w
    }), m?.(!w);
  }, j = v === "horizontal" ? "horizontal" : "vertical";
  return N.jsxs(kf, { className: He(["react-flow__controls", j, g]), position: y, style: n, "data-testid": "rf__controls", "aria-label": _ ?? R["controls.ariaLabel"], children: [i && N.jsxs(N.Fragment, { children: [N.jsx(Uc, { onClick: O, className: "react-flow__controls-zoomin", title: R["controls.zoomIn.ariaLabel"], "aria-label": R["controls.zoomIn.ariaLabel"], disabled: E, children: N.jsx(GM, {}) }), N.jsx(Uc, { onClick: C, className: "react-flow__controls-zoomout", title: R["controls.zoomOut.ariaLabel"], "aria-label": R["controls.zoomOut.ariaLabel"], disabled: S, children: N.jsx(ZM, {}) })] }), r && N.jsx(Uc, { className: "react-flow__controls-fitview", onClick: H, title: R["controls.fitView.ariaLabel"], "aria-label": R["controls.fitView.ariaLabel"], children: N.jsx(FM, {}) }), o && N.jsx(Uc, { className: "react-flow__controls-interactive", onClick: U, title: R["controls.interactive.ariaLabel"], "aria-label": R["controls.interactive.ariaLabel"], children: w ? N.jsx($M, {}) : N.jsx(QM, {}) }), p] });
}
g4.displayName = "Controls";
const PM = at.memo(g4);
function JM({ id: n, x: i, y: r, width: o, height: u, style: c, color: d, strokeColor: h, strokeWidth: m, className: g, borderRadius: p, shapeRendering: y, selected: v, onClick: _ }) {
  const { background: b, backgroundColor: w } = c || {}, S = d || b || w;
  return N.jsx("rect", { className: He(["react-flow__minimap-node", { selected: v }, g]), x: i, y: r, rx: p, ry: p, width: o, height: u, style: {
    fill: S,
    stroke: h,
    strokeWidth: m
  }, shapeRendering: y, onClick: _ ? (E) => _(E, n) : void 0 });
}
const WM = at.memo(JM), tT = (n) => n.nodes.map((i) => i.id), Jh = (n) => n instanceof Function ? n : () => n;
function eT({
  nodeStrokeColor: n,
  nodeColor: i,
  nodeClassName: r = "",
  nodeBorderRadius: o = 5,
  nodeStrokeWidth: u,
  /*
   * We need to rename the prop to be `CapitalCase` so that JSX will render it as
   * a component properly.
   */
  nodeComponent: c = WM,
  onClick: d
}) {
  const h = Wt(tT, we), m = Jh(i), g = Jh(n), p = Jh(r), y = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision";
  return N.jsx(N.Fragment, { children: h.map((v) => (
    /*
     * The split of responsibilities between MiniMapNodes and
     * NodeComponentWrapper may appear weird. However, it’s designed to
     * minimize the cost of updates when individual nodes change.
     *
     * For more details, see a similar commit in `NodeRenderer/index.tsx`.
     */
    N.jsx(aT, { id: v, nodeColorFunc: m, nodeStrokeColorFunc: g, nodeClassNameFunc: p, nodeBorderRadius: o, nodeStrokeWidth: u, NodeComponent: c, onClick: d, shapeRendering: y }, v)
  )) });
}
function nT({ id: n, nodeColorFunc: i, nodeStrokeColorFunc: r, nodeClassNameFunc: o, nodeBorderRadius: u, nodeStrokeWidth: c, shapeRendering: d, NodeComponent: h, onClick: m }) {
  const { node: g, x: p, y, width: v, height: _ } = Wt((b) => {
    const w = b.nodeLookup.get(n);
    if (!w)
      return { node: void 0, x: 0, y: 0, width: 0, height: 0 };
    const S = w.internals.userNode, { x: E, y: R } = w.internals.positionAbsolute, { width: T, height: M } = aa(S);
    return {
      node: S,
      x: E,
      y: R,
      width: T,
      height: M
    };
  }, we);
  return !g || g.hidden || !d5(g) ? null : N.jsx(h, { x: p, y, width: v, height: _, style: g.style, selected: !!g.selected, className: o(g), color: i(g), borderRadius: u, strokeColor: r(g), strokeWidth: c, shapeRendering: d, onClick: m, id: g.id });
}
const aT = at.memo(nT);
var iT = at.memo(eT);
const lT = 200, rT = 150, oT = (n) => !n.hidden, uT = (n) => {
  const i = {
    x: -n.transform[0] / n.transform[2],
    y: -n.transform[1] / n.transform[2],
    width: n.width / n.transform[2],
    height: n.height / n.transform[2]
  };
  let r = !1;
  for (const o of n.nodeLookup.values())
    if (!o.hidden) {
      r = !0;
      break;
    }
  return {
    viewBB: i,
    boundingRect: r ? s5(Qu(n.nodeLookup, { filter: oT }), i) : i,
    rfId: n.rfId,
    panZoom: n.panZoom,
    translateExtent: n.translateExtent,
    flowWidth: n.width,
    flowHeight: n.height,
    ariaLabelConfig: n.ariaLabelConfig
  };
}, _x = (n, i) => n.x === i.x && n.y === i.y && n.width === i.width && n.height === i.height, sT = (n, i) => _x(n.viewBB, i.viewBB) && _x(n.boundingRect, i.boundingRect) && n.rfId === i.rfId && n.panZoom === i.panZoom && n.translateExtent === i.translateExtent && n.flowWidth === i.flowWidth && n.flowHeight === i.flowHeight && n.ariaLabelConfig === i.ariaLabelConfig, cT = "react-flow__minimap-desc";
function p4({
  style: n,
  className: i,
  nodeStrokeColor: r,
  nodeColor: o,
  nodeClassName: u = "",
  nodeBorderRadius: c = 5,
  nodeStrokeWidth: d,
  /*
   * We need to rename the prop to be `CapitalCase` so that JSX will render it as
   * a component properly.
   */
  nodeComponent: h,
  bgColor: m,
  maskColor: g,
  maskStrokeColor: p,
  maskStrokeWidth: y,
  position: v = "bottom-right",
  onClick: _,
  onNodeClick: b,
  pannable: w = !1,
  zoomable: S = !1,
  ariaLabel: E,
  inversePan: R,
  zoomStep: T = 1,
  offsetScale: M = 5
}) {
  const z = pe(), O = at.useRef(null), { boundingRect: C, panZoom: H, viewBB: U, rfId: j, translateExtent: X, flowWidth: K, flowHeight: P, ariaLabelConfig: D } = Wt(uT, sT), q = n?.width ?? lT, L = n?.height ?? rT, V = C.width / q, k = C.height / L, Z = Math.max(V, k), W = Z * q, st = Z * L, pt = M * Z, vt = C.x - (W - C.width) / 2 - pt, B = C.y - (st - C.height) / 2 - pt, nt = W + pt * 2, mt = st + pt * 2, ut = `${cT}-${j}`, tt = at.useRef(0), gt = at.useRef();
  tt.current = Z, at.useEffect(() => {
    const Bt = z.getState().panZoom;
    if (O.current && Bt)
      return gt.current = wE({
        domNode: O.current,
        panZoom: Bt,
        getTransform: () => z.getState().transform,
        getViewScale: () => tt.current
      }), () => {
        gt.current?.destroy();
      };
  }, [H]), at.useEffect(() => {
    gt.current?.update({
      translateExtent: X,
      width: K,
      height: P,
      inversePan: R,
      pannable: w,
      zoomStep: T,
      zoomable: S
    });
  }, [w, S, R, T, X, K, P]);
  const xt = _ ? (Bt) => {
    const [Et, Ut] = gt.current?.pointer(Bt) || [0, 0];
    _(Bt, { x: Et, y: Ut });
  } : void 0, dt = at.useCallback((Bt, Et) => {
    const Ut = z.getState().nodeLookup.get(Et).internals.userNode;
    b?.(Bt, Ut);
  }, [b]), ht = b ? dt : void 0, St = E ?? D["minimap.ariaLabel"];
  return N.jsx(kf, { position: v, style: {
    ...n,
    "--xy-minimap-background-color-props": typeof m == "string" ? m : void 0,
    "--xy-minimap-mask-background-color-props": typeof g == "string" ? g : void 0,
    "--xy-minimap-mask-stroke-color-props": typeof p == "string" ? p : void 0,
    "--xy-minimap-mask-stroke-width-props": typeof y == "number" ? y * Z : void 0,
    "--xy-minimap-node-background-color-props": typeof o == "string" ? o : void 0,
    "--xy-minimap-node-stroke-color-props": typeof r == "string" ? r : void 0,
    "--xy-minimap-node-stroke-width-props": typeof d == "number" ? d : void 0
  }, className: He(["react-flow__minimap", i]), "data-testid": "rf__minimap", children: N.jsxs("svg", { width: q, height: L, viewBox: `${vt} ${B} ${nt} ${mt}`, className: "react-flow__minimap-svg", role: "img", "aria-labelledby": ut, ref: O, onClick: xt, children: [St && N.jsx("title", { id: ut, children: St }), N.jsx(iT, { onClick: ht, nodeColor: o, nodeStrokeColor: r, nodeBorderRadius: c, nodeClassName: u, nodeStrokeWidth: d, nodeComponent: h }), N.jsx("path", { className: "react-flow__minimap-mask", d: `M${vt - pt},${B - pt}h${nt + pt * 2}v${mt + pt * 2}h${-nt - pt * 2}z
        M${U.x},${U.y}h${U.width}v${U.height}h${-U.width}z`, fillRule: "evenodd", pointerEvents: "none" })] }) });
}
p4.displayName = "MiniMap";
at.memo(p4);
const fT = (n) => (i) => n ? `${Math.max(1 / i.transform[2], 1)}` : void 0, dT = {
  [ro.Line]: "right",
  [ro.Handle]: "bottom-right"
};
function hT({ nodeId: n, position: i, variant: r = ro.Handle, className: o, style: u = void 0, children: c, color: d, minWidth: h = 10, minHeight: m = 10, maxWidth: g = Number.MAX_VALUE, maxHeight: p = Number.MAX_VALUE, keepAspectRatio: y = !1, resizeDirection: v, autoScale: _ = !0, shouldResize: b, onResizeStart: w, onResize: S, onResizeEnd: E }) {
  const R = F5(), T = typeof n == "string" ? n : R, M = pe(), z = at.useRef(null), O = r === ro.Handle, C = Wt(at.useCallback(fT(O && _), [O, _]), we), H = at.useRef(null), U = i ?? dT[r];
  at.useEffect(() => {
    if (!(!z.current || !T))
      return H.current || (H.current = HE({
        domNode: z.current,
        nodeId: T,
        getStoreItems: () => {
          const { nodeLookup: X, transform: K, snapGrid: P, snapToGrid: D, nodeOrigin: q, domNode: L } = M.getState();
          return {
            nodeLookup: X,
            transform: K,
            snapGrid: P,
            snapToGrid: D,
            nodeOrigin: q,
            paneDomNode: L
          };
        },
        onChange: (X, K) => {
          const { triggerNodeChanges: P, nodeLookup: D, parentLookup: q, nodeOrigin: L } = M.getState(), V = [], k = { x: X.x, y: X.y }, Z = D.get(T);
          if (Z && Z.expandParent && Z.parentId) {
            const W = Z.origin ?? L, st = X.width ?? Z.measured.width ?? 0, pt = X.height ?? Z.measured.height ?? 0, vt = {
              id: Z.id,
              parentId: Z.parentId,
              rect: {
                width: st,
                height: pt,
                ...h5({
                  x: X.x ?? Z.position.x,
                  y: X.y ?? Z.position.y
                }, { width: st, height: pt }, Z.parentId, D, W)
              }
            }, B = C1([vt], D, q, L);
            V.push(...B), k.x = X.x ? Math.max(W[0] * st, X.x) : void 0, k.y = X.y ? Math.max(W[1] * pt, X.y) : void 0;
          }
          if (k.x !== void 0 && k.y !== void 0) {
            const W = {
              id: T,
              type: "position",
              position: { ...k }
            };
            V.push(W);
          }
          if (X.width !== void 0 && X.height !== void 0) {
            const st = {
              id: T,
              type: "dimensions",
              resizing: !0,
              setAttributes: v ? v === "horizontal" ? "width" : "height" : !0,
              dimensions: {
                width: X.width,
                height: X.height
              }
            };
            V.push(st);
          }
          for (const W of K) {
            const st = {
              ...W,
              type: "position"
            };
            V.push(st);
          }
          P(V);
        },
        onEnd: ({ width: X, height: K }) => {
          const P = {
            id: T,
            type: "dimensions",
            resizing: !1,
            dimensions: {
              width: X,
              height: K
            }
          };
          M.getState().triggerNodeChanges([P]);
        }
      })), H.current.update({
        controlPosition: U,
        boundaries: {
          minWidth: h,
          minHeight: m,
          maxWidth: g,
          maxHeight: p
        },
        keepAspectRatio: y,
        resizeDirection: v,
        onResizeStart: w,
        onResize: S,
        onResizeEnd: E,
        shouldResize: b
      }), () => {
        H.current?.destroy();
      };
  }, [
    U,
    h,
    m,
    g,
    p,
    y,
    w,
    S,
    E,
    b
  ]);
  const j = U.split("-");
  return N.jsx("div", { className: He(["react-flow__resize-control", "nodrag", ...j, r, o]), ref: z, style: {
    ...u,
    scale: C,
    ...d && { [O ? "backgroundColor" : "borderColor"]: d }
  }, children: c });
}
at.memo(hT);
const y4 = () => window.OM, mT = { a: 1, b: 0, c: 0, d: 1, x: 0, y: 0 };
let ce, de, Ct, Jt, Yu = () => !1, Pc = (n) => n, Bl = () => {
  throw new Error("No runtime color adapter registered.");
}, Ml = () => mT, v4 = () => {
};
function x4(n) {
  n.usesRadians && (Yu = n.usesRadians), n.fromDegrees && (Pc = n.fromDegrees), n.createColor && (Bl = n.createColor), n.getAffineMatrix && (Ml = n.getAffineMatrix), n.notifyDraw && (v4 = n.notifyDraw);
}
let uo = { load: () => {
  throw new Error("No target runtime adapter registered.");
}, syncDensity: () => Jt, isCanvasReady: () => {
  throw new Error("No target runtime adapter registered.");
}, instance: (n) => {
}, activateInstance: (n) => {
}, deactivateInstance: () => {
}, getActiveFramebuffer: () => null, isFramebufferTarget: () => !1 };
function _4(n) {
  "Cwidth" in n && (ce = n.Cwidth), "Cheight" in n && (de = n.Cheight), "Instance" in n && n.Instance, "Renderer" in n && (Ct = n.Renderer), "Density" in n && (Jt = n.Density);
}
const Zf = () => uo.isCanvasReady(), Um = () => uo.getActiveFramebuffer(), b4 = (n) => uo.isFramebufferTarget(n), gT = (n, i = 0) => n ? { minX: n.minX - i, minY: n.minY - i, maxX: n.maxX + i, maxY: n.maxY + i } : null, w4 = (n, i, r = !1) => {
  const o = typeof OffscreenCanvas < "u" ? new OffscreenCanvas(n, i) : (() => {
    const u = document.createElement("canvas");
    return u.width = n, u.height = i, u;
  })();
  return o.drawingContext = o.getContext("2d", r ? { willReadFrequently: !0 } : void 0), o;
};
let Li = { clearTarget: () => {
  throw new Error("No compositor runtime adapter registered.");
}, ensureBlendShaderProgram: () => {
  throw new Error("No compositor runtime adapter registered.");
}, ensureBlendSourceFramebuffer: () => {
  throw new Error("No compositor runtime adapter registered.");
}, createFramebuffer: () => {
  throw new Error("No compositor runtime adapter registered.");
}, runBlendShaderPass: () => {
  throw new Error("No compositor runtime adapter registered.");
}, blitSourceToFramebuffer: () => {
  throw new Error("No compositor runtime adapter registered.");
} };
const D1 = (...n) => Li.createFramebuffer(...n);
var jm = `#version 300 es
#define GLSLIFY 1
out vec2 p;void main(){vec3 v=vec3(-1);v[gl_VertexID]=3.;p=v.xy;gl_Position=vec4(v.x,-v.y,0,1);}`, O1 = `#version 300 es
precision highp float;
#define GLSLIFY 1
uniform bool u_targetIsFramebuffer;uniform sampler2D u_source;uniform sampler2D u_mask;uniform vec3 u_color;uniform float u_pigmentKS[38];uniform float u_pigmentLuminance;in vec2 p;out vec4 outColor;const int SPECTRAL_SIZE=38;const float SPECTRAL_GAMMA=2.4;const float SPECTRAL_EPSILON=0.0001;float spectral_uncompand(float x){return(x<0.04045)? x/12.92 : pow((x+0.055)/1.055,SPECTRAL_GAMMA);}float spectral_compand(float x){return(x<0.0031308)? x*12.92 : 1.055*pow(x,1.0/SPECTRAL_GAMMA)-0.055;}vec3 spectral_srgb_to_linear(vec3 srgb){return vec3(spectral_uncompand(srgb[0]),spectral_uncompand(srgb[1]),spectral_uncompand(srgb[2]));}vec3 spectral_linear_to_srgb(vec3 lrgb){return clamp(vec3(spectral_compand(lrgb[0]),spectral_compand(lrgb[1]),spectral_compand(lrgb[2])),0.,1.);}void spectral_linear_to_reflectance(vec3 lrgb,inout float R[SPECTRAL_SIZE]){float w=min(lrgb.r,min(lrgb.g,lrgb.b));lrgb-=w;float c=min(lrgb.g,lrgb.b);float m=min(lrgb.r,lrgb.b);float y=min(lrgb.r,lrgb.g);float r=min(max(0.0,lrgb.r-lrgb.b),max(0.0,lrgb.r-lrgb.g));float g=min(max(0.0,lrgb.g-lrgb.b),max(0.0,lrgb.g-lrgb.r));float b=min(max(0.0,lrgb.b-lrgb.g),max(0.0,lrgb.b-lrgb.r));R[0]=max(SPECTRAL_EPSILON,w*1.0011607271876400+c*0.9705850013229620+m*0.9906735573199880+y*0.0210523371789306+r*0.0315605737777207+g*0.0095560747554212+b*0.9794047525020140);R[1]=max(SPECTRAL_EPSILON,w*1.0011606515972800+c*0.9705924981434250+m*0.9906715249619790+y*0.0210564627517414+r*0.0315520718330149+g*0.0095581580120851+b*0.9794007068431300);R[2]=max(SPECTRAL_EPSILON,w*1.0011603192274700+c*0.9706253487298910+m*0.9906625823534210+y*0.0210746178695038+r*0.0315148215513658+g*0.0095673245444588+b*0.9793829034702610);R[3]=max(SPECTRAL_EPSILON,w*1.0011586727078900+c*0.9707868061190170+m*0.9906181076447950+y*0.0211649058448753+r*0.0313318044982702+g*0.0096129126297349+b*0.9792943649455940);R[4]=max(SPECTRAL_EPSILON,w*1.0011525984455200+c*0.9713686732282480+m*0.9904514808787100+y*0.0215027957272504+r*0.0306729857725527+g*0.0097837090401843+b*0.9789630146085700);R[5]=max(SPECTRAL_EPSILON,w*1.0011325252899800+c*0.9731632306212520+m*0.9898710814002040+y*0.0226738799041561+r*0.0286480476989607+g*0.0103786227058710+b*0.9778144666940430);R[6]=max(SPECTRAL_EPSILON,w*1.0010850066332700+c*0.9767402231587650+m*0.9882866087596400+y*0.0258235649693629+r*0.0246450407045709+g*0.0120026452378567+b*0.9747243211338360);R[7]=max(SPECTRAL_EPSILON,w*1.0009968788945300+c*0.9815876054913770+m*0.9842906927975040+y*0.0334879385639851+r*0.0192960753663651+g*0.0160977721473922+b*0.9671984823439730);R[8]=max(SPECTRAL_EPSILON,w*1.0008652515227400+c*0.9862802656529490+m*0.9739349056253060+y*0.0519069663740307+r*0.0142066612220556+g*0.0267061902231680+b*0.9490796575305750);R[9]=max(SPECTRAL_EPSILON,w*1.0006962900094000+c*0.9899491476891340+m*0.9418178384601450+y*0.1007490148334730+r*0.0102942608878609+g*0.0595555440185881+b*0.9008501289409770);R[10]=max(SPECTRAL_EPSILON,w*1.0005049611488800+c*0.9924927015384200+m*0.8173903261951560+y*0.2391298997068470+r*0.0076191460521811+g*0.1860398265328260+b*0.7631504454622400);R[11]=max(SPECTRAL_EPSILON,w*1.0003080818799200+c*0.9941456804052560+m*0.4324728050657290+y*0.5348043122727480+r*0.0058980410835420+g*0.5705798201161590+b*0.4659221716493190);R[12]=max(SPECTRAL_EPSILON,w*1.0001196660201300+c*0.9951839750332120+m*0.1384539782588700+y*0.7978075786430300+r*0.0048233247781713+g*0.8614677684002920+b*0.2012632804510050);R[13]=max(SPECTRAL_EPSILON,w*0.9999527659684070+c*0.9957567501108180+m*0.0537347216940033+y*0.9114498940673840+r*0.0042298748350633+g*0.9458790897676580+b*0.0877524413419623);R[14]=max(SPECTRAL_EPSILON,w*0.9998218368992970+c*0.9959128182867100+m*0.0292174996673231+y*0.9537979630045070+r*0.0040599171299341+g*0.9704654864743050+b*0.0457176793291679);R[15]=max(SPECTRAL_EPSILON,w*0.9997386095575930+c*0.9956061578345280+m*0.0213136517508590+y*0.9712416154654290+r*0.0043533695594676+g*0.9784136302844500+b*0.0284706050521843);R[16]=max(SPECTRAL_EPSILON,w*0.9997095516396120+c*0.9945976009618540+m*0.0201349530181136+y*0.9793031238075880+r*0.0053434425970201+g*0.9795890314112240+b*0.0205271767569850);R[17]=max(SPECTRAL_EPSILON,w*0.9997319302106270+c*0.9922157154923700+m*0.0241323096280662+y*0.9833801195075750+r*0.0076917201010463+g*0.9755335369086320+b*0.0165302792310211);R[18]=max(SPECTRAL_EPSILON,w*0.9997994363461950+c*0.9862364527832490+m*0.0372236145223627+y*0.9854612465677550+r*0.0135969795736536+g*0.9622887553978130+b*0.0145135107212858);R[19]=max(SPECTRAL_EPSILON,w*0.9999003303166710+c*0.9679433372645410+m*0.0760506552706601+y*0.9864350469766050+r*0.0316975442661115+g*0.9231215745131200+b*0.0136003508637687);R[20]=max(SPECTRAL_EPSILON,w*1.0000204065261100+c*0.8912850042449430+m*0.2053754719423990+y*0.9867382506701410+r*0.1078611963552490+g*0.7934340189431110+b*0.0133604258769571);R[21]=max(SPECTRAL_EPSILON,w*1.0001447879365800+c*0.5362024778620530+m*0.5412689034604390+y*0.9866178824450320+r*0.4638126031687040+g*0.4592701359024290+b*0.0135488943145680);R[22]=max(SPECTRAL_EPSILON,w*1.0002599790341200+c*0.1541081190018780+m*0.8158416850864860+y*0.9862777767586430+r*0.8470554052720110+g*0.1855741036663030+b*0.0139594356366992);R[23]=max(SPECTRAL_EPSILON,w*1.0003557969708900+c*0.0574575093228929+m*0.9128177041239760+y*0.9858605924440560+r*0.9431854093939180+g*0.0881774959955372+b*0.0144434255753570);R[24]=max(SPECTRAL_EPSILON,w*1.0004275378026900+c*0.0315349873107007+m*0.9463398301669620+y*0.9854749276762100+r*0.9688621506965580+g*0.0543630228766700+b*0.0148854440621406);R[25]=max(SPECTRAL_EPSILON,w*1.0004762334488800+c*0.0222633920086335+m*0.9599276963319910+y*0.9851769347655580+r*0.9780306674736030+g*0.0406288447060719+b*0.0152254296999746);R[26]=max(SPECTRAL_EPSILON,w*1.0005072096750800+c*0.0182022841492439+m*0.9662605952303120+y*0.9849715740141810+r*0.9820436438543060+g*0.0342215204316970+b*0.0154592848180209);R[27]=max(SPECTRAL_EPSILON,w*1.0005251915637300+c*0.0162990559732640+m*0.9693259700584240+y*0.9848463034157120+r*0.9839236237187070+g*0.0311185790956966+b*0.0156018026485961);R[28]=max(SPECTRAL_EPSILON,w*1.0005350960689600+c*0.0153656239334613+m*0.9708545367213990+y*0.9847753518111990+r*0.9848454841543820+g*0.0295708898336134+b*0.0156824871281936);R[29]=max(SPECTRAL_EPSILON,w*1.0005402209748200+c*0.0149111568733976+m*0.9716050665281280+y*0.9847380666252650+r*0.9852942758145960+g*0.0288108739348928+b*0.0157248764360615);R[30]=max(SPECTRAL_EPSILON,w*1.0005427281678400+c*0.0146954339898235+m*0.9719627697573920+y*0.9847196483117650+r*0.9855072952198250+g*0.0284486271324597+b*0.0157458108784121);R[31]=max(SPECTRAL_EPSILON,w*1.0005438956908700+c*0.0145964146717719+m*0.9721272722745090+y*0.9847110233919390+r*0.9856050715398370+g*0.0282820301724731+b*0.0157556123350225);R[32]=max(SPECTRAL_EPSILON,w*1.0005444821215100+c*0.0145470156699655+m*0.9722094177458120+y*0.9847066833006760+r*0.9856538499335780+g*0.0281988376490237+b*0.0157605443964911);R[33]=max(SPECTRAL_EPSILON,w*1.0005447695999200+c*0.0145228771899495+m*0.9722495776784240+y*0.9847045543930910+r*0.9856776850338830+g*0.0281581655342037+b*0.0157629637515278);R[34]=max(SPECTRAL_EPSILON,w*1.0005448988776200+c*0.0145120341118965+m*0.9722676219987420+y*0.9847035963093700+r*0.9856883918061220+g*0.0281398910216386+b*0.0157640525629106);R[35]=max(SPECTRAL_EPSILON,w*1.0005449625468900+c*0.0145066940939832+m*0.9722765094621500+y*0.9847031240775520+r*0.9856936646900310+g*0.0281308901665811+b*0.0157645892329510);R[36]=max(SPECTRAL_EPSILON,w*1.0005449892705800+c*0.0145044507314479+m*0.9722802433068740+y*0.9847029256150900+r*0.9856958798482050+g*0.0281271086805816+b*0.0157648147772649);R[37]=max(SPECTRAL_EPSILON,w*1.0005449969930000+c*0.0145038009464639+m*0.9722813248265600+y*0.9847028681227950+r*0.9856965214637620+g*0.0281260133612096+b*0.0157648801149616);}vec3 spectral_xyz_to_srgb(vec3 xyz){mat3 XYZ_RGB;XYZ_RGB[0]=vec3(3.2409699419045200,-1.537383177570090,-0.4986107602930030);XYZ_RGB[1]=vec3(-0.9692436362808790,1.875967501507720,0.0415550574071756);XYZ_RGB[2]=vec3(0.0556300796969936,-0.203976958888976,1.0569715142428700);float r=dot(XYZ_RGB[0],xyz);float g=dot(XYZ_RGB[1],xyz);float b=dot(XYZ_RGB[2],xyz);return spectral_linear_to_srgb(vec3(r,g,b));}vec3 spectral_reflectance_to_xyz(float R[SPECTRAL_SIZE]){vec3 xyz=vec3(0.);xyz+=R[0]*vec3(0.0000646919989576,0.0000018442894440,0.0003050171476380);xyz+=R[1]*vec3(0.0002194098998132,0.0000062053235865,0.0010368066663574);xyz+=R[2]*vec3(0.0011205743509343,0.0000310096046799,0.0053131363323992);xyz+=R[3]*vec3(0.0037666134117111,0.0001047483849269,0.0179543925899536);xyz+=R[4]*vec3(0.0118805536037990,0.0003536405299538,0.0570775815345485);xyz+=R[5]*vec3(0.0232864424191771,0.0009514714056444,0.1136516189362870);xyz+=R[6]*vec3(0.0345594181969747,0.0022822631748318,0.1733587261835500);xyz+=R[7]*vec3(0.0372237901162006,0.0042073290434730,0.1962065755586570);xyz+=R[8]*vec3(0.0324183761091486,0.0066887983719014,0.1860823707062960);xyz+=R[9]*vec3(0.0212332056093810,0.0098883960193565,0.1399504753832070);xyz+=R[10]*vec3(0.0104909907685421,0.0152494514496311,0.0891745294268649);xyz+=R[11]*vec3(0.0032958375797931,0.0214183109449723,0.0478962113517075);xyz+=R[12]*vec3(0.0005070351633801,0.0334229301575068,0.0281456253957952);xyz+=R[13]*vec3(0.0009486742057141,0.0513100134918512,0.0161376622950514);xyz+=R[14]*vec3(0.0062737180998318,0.0704020839399490,0.0077591019215214);xyz+=R[15]*vec3(0.0168646241897775,0.0878387072603517,0.0042961483736618);xyz+=R[16]*vec3(0.0286896490259810,0.0942490536184085,0.0020055092122156);xyz+=R[17]*vec3(0.0426748124691731,0.0979566702718931,0.0008614711098802);xyz+=R[18]*vec3(0.0562547481311377,0.0941521856862608,0.0003690387177652);xyz+=R[19]*vec3(0.0694703972677158,0.0867810237486753,0.0001914287288574);xyz+=R[20]*vec3(0.0830531516998291,0.0788565338632013,0.0001495555858975);xyz+=R[21]*vec3(0.0861260963002257,0.0635267026203555,0.0000923109285104);xyz+=R[22]*vec3(0.0904661376847769,0.0537414167568200,0.0000681349182337);xyz+=R[23]*vec3(0.0850038650591277,0.0426460643574120,0.0000288263655696);xyz+=R[24]*vec3(0.0709066691074488,0.0316173492792708,0.0000157671820553);xyz+=R[25]*vec3(0.0506288916373645,0.0208852059213910,0.0000039406041027);xyz+=R[26]*vec3(0.0354739618852640,0.0138601101360152,0.0000015840125870);xyz+=R[27]*vec3(0.0214682102597065,0.0081026402038399,0.0000000000000000);xyz+=R[28]*vec3(0.0125164567619117,0.0046301022588030,0.0000000000000000);xyz+=R[29]*vec3(0.0068045816390165,0.0024913800051319,0.0000000000000000);xyz+=R[30]*vec3(0.0034645657946526,0.0012593033677378,0.0000000000000000);xyz+=R[31]*vec3(0.0014976097506959,0.0005416465221680,0.0000000000000000);xyz+=R[32]*vec3(0.0007697004809280,0.0002779528920067,0.0000000000000000);xyz+=R[33]*vec3(0.0004073680581315,0.0001471080673854,0.0000000000000000);xyz+=R[34]*vec3(0.0001690104031614,0.0000610327472927,0.0000000000000000);xyz+=R[35]*vec3(0.0000952245150365,0.0000343873229523,0.0000000000000000);xyz+=R[36]*vec3(0.0000490309872958,0.0000177059860053,0.0000000000000000);xyz+=R[37]*vec3(0.0000199961492222,0.0000072209749130,0.0000000000000000);return xyz;}float KS(float R){return pow(1.0-R,2.0)/(2.0*R);}float KM(float KS){return 1.0+KS-sqrt(pow(KS,2.0)+2.0*KS);}vec3 spectral_mix(vec3 color1,float tintingStrength1,float factor1,vec3 color2,float tintingStrength2,float factor2){vec3 lrgb1=spectral_srgb_to_linear(color1);vec3 lrgb2=spectral_srgb_to_linear(color2);float R1[SPECTRAL_SIZE];float R2[SPECTRAL_SIZE];spectral_linear_to_reflectance(lrgb1,R1);spectral_linear_to_reflectance(lrgb2,R2);float luminance1=spectral_reflectance_to_xyz(R1)[1];float luminance2=spectral_reflectance_to_xyz(R2)[1];float R[SPECTRAL_SIZE];for(int i=0;i<SPECTRAL_SIZE;i++){float concentration1=pow(factor1,2.)*pow(tintingStrength1,2.)*luminance1;float concentration2=pow(factor2,2.)*pow(tintingStrength2,2.)*luminance2;float totalConcentration=concentration1+concentration2;float ksMix=0.;ksMix+=KS(R1[i])*concentration1;ksMix+=KS(R2[i])*concentration2;R[i]=KM(ksMix/totalConcentration);}return spectral_xyz_to_srgb(spectral_reflectance_to_xyz(R));}vec3 spectral_mix(vec3 color1,vec3 color2,float factor){return spectral_mix(color1,1.,1.-factor,color2,1.,factor);}vec3 spectral_mix(vec3 color1,float factor1,vec3 color2,float factor2){return spectral_mix(color1,1.,factor1,color2,1.,factor2);}vec3 spectral_mix_pigment(vec3 color1,float factor,float strength){float R1[SPECTRAL_SIZE];spectral_linear_to_reflectance(spectral_srgb_to_linear(color1),R1);float luminance1=spectral_reflectance_to_xyz(R1)[1];float concentration1=pow(1.-factor,2.)*luminance1;float concentration2=pow(factor,2.)*u_pigmentLuminance;float totalConcentration=concentration1+concentration2;float R[SPECTRAL_SIZE];for(int i=0;i<SPECTRAL_SIZE;i++){float ksMix=KS(R1[i])*concentration1+u_pigmentKS[i]*strength*concentration2;R[i]=KM(ksMix/totalConcentration);}return spectral_xyz_to_srgb(spectral_reflectance_to_xyz(R));}vec3 spectral_mix_pigment(vec3 color1,float factor){return spectral_mix_pigment(color1,factor,1.0);}
#ifdef WATERCOLOR
uniform float u_wcPigmentB[38];uniform float u_wcLuminanceB;vec3 spectral_mix_pigments(vec3 color1,float factor,float strength,float ratio){float R1[SPECTRAL_SIZE];spectral_linear_to_reflectance(spectral_srgb_to_linear(color1),R1);float luminance1=spectral_reflectance_to_xyz(R1)[1];float concentration1=pow(1.-factor,2.)*luminance1;float concentration2=pow(factor,2.)*mix(u_pigmentLuminance,u_wcLuminanceB,ratio);float totalConcentration=concentration1+concentration2;float R[SPECTRAL_SIZE];for(int i=0;i<SPECTRAL_SIZE;i++){float pigment=mix(u_pigmentKS[i],u_wcPigmentB[i],ratio)*strength;R[i]=KM((KS(R1[i])*concentration1+pigment*concentration2)/totalConcentration);}return spectral_xyz_to_srgb(spectral_reflectance_to_xyz(R));}
#endif
const float GAMMA=2.4,EPSILON=0.0001;const float DARKEN_THRESHOLD=0.7;const float EDGE_MIN=0.05,EDGE_MAX=0.35;
#ifdef BRUSH
const bool IS_BRUSH=true;
#else
const bool IS_BRUSH=false;
#endif
float fillCoverage(vec4 m){return 1.0-exp(-max(m.r,0.0));}float readMask(vec2 uv){vec4 m=texture(u_mask,uv);
#ifdef BRUSH
return m.a;
#else
return fillCoverage(m);
#endif
}
#ifdef WATERCOLOR
uint paperPcg_0(uint v){uint state=v*uint(747796405)+uint(-1403630843);uint word=((state>>((state>>28)+uint(4)))^ state)*uint(277803737);return(word>>22)^ word;}float paperCell_0(ivec2 c,uint seed){return float(paperPcg_0(uint(c.x)*uint(1597334677)^ paperPcg_0(uint(c.y)^ seed))>>8)*(1.0/16777216.0);}float paperNoise_0(vec2 p,uint seed){ivec2 i=ivec2(floor(p));vec2 f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(paperCell_0(i,seed),paperCell_0(i+ivec2(1,0),seed),f.x),mix(paperCell_0(i+ivec2(0,1),seed),paperCell_0(i+ivec2(1,1),seed),f.x),f.y);}uint paperPcg_1(uint v){uint state=v*uint(747796405)+uint(-1403630843);uint word=((state>>((state>>28)+uint(4)))^ state)*uint(277803737);return(word>>22)^ word;}float paperCell_1(ivec2 c,uint seed){return float(paperPcg_1(uint(c.x)*uint(1597334677)^ paperPcg_1(uint(c.y)^ seed))>>8)*(1.0/16777216.0);}float paperNoise_1(vec2 p,uint seed){ivec2 i=ivec2(floor(p));vec2 f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(paperCell_1(i,seed),paperCell_1(i+ivec2(1,0),seed),f.x),mix(paperCell_1(i+ivec2(0,1),seed),paperCell_1(i+ivec2(1,1),seed),f.x),f.y);}float paperHeight(vec2 q,uint seed){float h=0.55*paperNoise_1(q,seed)+0.25*paperNoise_1(q*2.1+31.7,seed+uint(1))+0.20*paperNoise_1(mat2(0.94,0.34,-0.34,0.94)*q*vec2(0.18,1.6)+7.3,seed+uint(2));return clamp((h-0.5)*2.2+0.5,0.0,1.0);}uniform vec3 u_wcPaper;uniform vec4 u_wcShape;uniform float u_wcSoft;uniform vec4 u_wcLook;uniform vec4 u_wcFlow;uniform sampler2D u_blur;uniform sampler2D u_wet;uniform vec4 u_wetInfo;uniform vec4 u_wcBloom;uniform vec4 u_wcDrop;uniform vec4 u_wcPool;uniform float u_wcPigment;uint latticePcg(uint v){uint state=v*uint(747796405)+uint(-1403630843);uint word=((state>>((state>>28)+uint(4)))^ state)*uint(277803737);return(word>>22)^ word;}float latticeHash(vec2 c,uint seed){ivec2 i=ivec2(floor(c));return float(latticePcg(uint(i.x)*uint(1597334677)^ latticePcg(uint(i.y)^ seed))>>8)*(1.0/16777216.0);}float fbm(vec2 q,uint seed){return(0.5*paperNoise_0(q,seed)+0.25*paperNoise_0(q*2.03+17.1,seed+1u)+0.125*paperNoise_0(q*4.01+3.7,seed+2u)+0.0625*paperNoise_0(q*8.07+9.2,seed+3u))/0.9375;}float cellWalls(vec2 p,uint seed){vec2 i=floor(p);float f1=9.0,f2=9.0;for(int y=-1;y<=1;y++){for(int x=-1;x<=1;x++){vec2 c=i+vec2(float(x),float(y));vec2 o=vec2(latticeHash(c,seed),latticeHash(c,seed+1u));float d=length(c+0.15+0.7*o-p);if(d<f1){f2=f1;f1=d;}else if(d<f2)f2=d;}}return 1.0-smoothstep(0.0,0.35,f2-f1);}vec3 watercolor(vec2 uv,float coverage){vec2 size=vec2(textureSize(u_mask,0));vec2 px=uv*size;float density=u_wcPaper.y;float level=u_wcFlow.z;uint seed=uint(u_wcShape.w);vec2 q=(px-u_wcShape.xy)/max(u_wcShape.z,1.0);vec4 blurred=texture(u_blur,uv);float wobble=1.0+0.3*(fbm(px/(density*7.0),seed+29u)-0.5)+0.45*(fbm(q*3.0+41.0,seed+73u)-0.5);float field=blurred.b-level*wobble;float dist=field/max(length(vec2(dFdx(field),dFdy(field))),1e-5);vec4 wetTexel=texture(u_wet,uv);float age=u_wetInfo.x-wetTexel.g/max(wetTexel.r,1e-4);float wet=wetTexel.r>1e-3 ? wetTexel.r*pow(u_wetInfo.z,max(age-1.0,0.0)): 0.0;float wetEdge=smoothstep(0.1,0.5,wet);float lost=max(u_wcFlow.w*smoothstep(0.45,0.75,fbm(q*1.8+23.0,seed+67u)),wetEdge);lost=max(lost,u_wcSoft);float grain=density*u_wcPaper.x;float hill=paperHeight(px/(grain*3.0),uint(u_wcPaper.z))-0.5;float rough=0.4+0.9*smoothstep(0.45,0.7,fbm(q*2.5+11.0,seed+59u));float edgeDist=dist-hill*rough*2.5*density;float hard=clamp(edgeDist+0.5,0.0,1.0);float soft=smoothstep(mix(0.1,0.01,u_wcSoft)*level,2.5*level,blurred.b);float fingers=fbm(px/(density*3.0),seed+71u)-0.5;float creep=smoothstep(0.05,0.9,blurred.b/level+0.8*fingers);float inside=mix(hard,mix(soft*soft,creep,wetEdge),lost);if(inside<=0.0)return vec3(0.0);float along=fbm(q*2.2+3.0,seed+83u);float downstream=dot(q/max(length(q),1e-3),u_wcFlow.xy);float bandStrength=(0.3+0.7*smoothstep(0.3,0.7,along))*max(0.0,1.0+0.8*downstream);float outside=clamp(2.0*(1.0-blurred.a),0.0,1.0);float band=pow(outside,mix(4.0,1.2,along));float pinned=1.0-smoothstep(0.0,1.2*density,max(edgeDist,0.0));float rim=bandStrength*(0.8*band+0.2*pinned*bandStrength)*(1.0-lost);float depleted=bandStrength*smoothstep(0.05,0.25,outside)*(1.0-smoothstep(0.3,0.6,outside))*(1.0-lost);float body0=blurred.a>1e-3 ? 1.0-exp(-blurred.r/blurred.a): coverage;float nearEdge=1.0-smoothstep(0.0,4.0*density,edgeDist);float paint=-log(max(1.0-mix(coverage,body0,max(0.8,nearEdge)),1e-4));float body=0.6*max(paint,0.2*u_wcPigment);float thick=1.0;float drift=fbm(q*1.1+5.3,seed+7u)-0.5;thick*=1.0+u_wcLook.w*(1.1*drift+0.45*dot(q,u_wcFlow.xy));float pooled=0.0;if(u_wcPool.w>0.0){float reach=length(q+u_wcPool.xy*1.2)-1.2-u_wcPool.z+0.3*(fbm(q*2.2,seed+31u)-0.5);pooled=smoothstep(-0.2,0.15,reach);thick*=1.0+u_wcPool.w*pooled;}float drop=0.0;if(u_wcDrop.w>0.0){vec2 dq=(q-u_wcDrop.xy)/u_wcDrop.z;float lr=length(dq);float branch=fbm(dq*4.0+3.1,seed+37u)-0.5;float twig=fbm(dq*13.0,seed+39u)-0.5;float d=lr+(0.3+0.7*smoothstep(0.3,1.2,lr))*branch+0.25*twig*lr;float core=1.0-smoothstep(0.3,1.0,d);drop=core;thick*=1.0+u_wcDrop.w*core*sqrt(core);}if(u_wcBloom.w>0.0){vec2 bq=(q-u_wcBloom.xy)/u_wcBloom.z;float warp=fbm(bq*1.6,seed+11u)-0.5;float lace=fbm(bq*7.0,seed+13u)-0.5;float d=length(bq*vec2(1.0,0.75))+0.9*warp+0.3*lace;float fw=0.03;float pale=(1.0-smoothstep(0.9,1.0,d))*(0.55+0.45*fbm(bq*3.0,seed+17u));float front=smoothstep(1.0-fw,1.0,d)*(1.0-smoothstep(1.0,1.0+fw,d));front*=smoothstep(0.35,0.6,fbm(bq*6.0,seed+19u));pale*=1.0-rim;thick*=1.0-0.5*u_wcBloom.w*pale;thick*=1.0+0.9*u_wcBloom.w*front;}thick*=(1.0+u_wcLook.x*1.8*rim)*(1.0-0.15*u_wcLook.x*depleted);float factor=1.0-exp(-body*thick);if(u_wcLook.y>0.0){float h=paperHeight(px/(grain*1.3),uint(u_wcPaper.z));float clumps=fbm(mat2(0.8,0.6,-0.6,0.8)*px/(grain*9.0),seed+23u);float settle=(0.5-h)*0.7+(clumps-0.5)*1.1;float patches=u_wcLook.z>0.0 ? smoothstep(0.45,0.75,fbm(q*2.0,seed+53u)): 0.0;if(patches>0.0){vec2 cq=px/(grain*7.0);cq+=1.8*vec2(fbm(cq*0.25,seed+43u),fbm(cq*0.25+5.0,seed+47u));float walls=cellWalls(cq,seed+41u)*(0.5+fbm(cq*0.7,seed+79u));settle+=0.7*u_wcLook.z*patches*(walls-0.4);}thick*=max(0.0,1.0+u_wcLook.y*settle*(1.3-factor)*(1.0-0.7*rim)*(1.0-drop));factor=1.0-exp(-body*thick);}float zones=0.75*paperNoise_0(q*1.2+61.0,seed+89u)+0.25*paperNoise_0(q*2.7+13.0,seed+97u)-0.5;float ratio=0.5+zones*1.8+0.3*(rim-0.3)+0.2*pooled;ratio=clamp(mix(ratio,0.5,drop),0.0,1.0);float strength=1.0+u_wcLook.x*1.1*rim;return vec3(factor*inside,strength,ratio);}
#endif
void main(void){vec2 uv=0.5*p+0.5;vec2 sourceUV=vec2(uv.x,1.0-uv.y);vec2 maskUV=u_targetIsFramebuffer ? vec2(uv.x,1.0-uv.y): uv;vec4 source=texture(u_source,sourceUV);float maskAlpha=readMask(maskUV);
#ifdef WATERCOLOR
vec3 wc=watercolor(maskUV,maskAlpha);if(wc.x<=0.0){outColor=source;return;}outColor=vec4(spectral_mix_pigments(mix(vec3(1.0),source.rgb,source.a),wc.x,wc.y,wc.z),1.);return;
#endif
if(maskAlpha==0.0){outColor=source;return;}float mixIntensity=min(maskAlpha,1.0);if(!IS_BRUSH){vec2 texelSize=1.0/vec2(textureSize(u_mask,0));float blurEdge=0.0;for(int i=-2;i<=2;i+=2){for(int j=-2;j<=2;j+=2){vec2 neighborUV=maskUV+vec2(float(i),float(j))*texelSize;float neighborAlpha=readMask(neighborUV)*15.0;blurEdge+=smoothstep(EDGE_MIN,EDGE_MAX,length(vec2(dFdx(neighborAlpha),dFdy(neighborAlpha))));}}blurEdge/=9.0;mixIntensity=clamp(maskAlpha+blurEdge*0.1,0.0,1.0);}vec3 bgColor=mix(vec3(1.0),source.rgb,source.a);
#ifdef BRUSH
float extraInk=min(texture(u_mask,maskUV).r,1.0);if(maskAlpha>DARKEN_THRESHOLD||extraInk>0.0){mixIntensity=min(mixIntensity*(1.0+0.4*extraInk),1.0);float blacken=0.5*max(min(maskAlpha,1.0)-DARKEN_THRESHOLD,0.0)+0.05*extraInk;vec3 pigment=max(u_color*(1.0-blacken)-vec3(0.5)*blacken,vec3(0.0));outColor=vec4(spectral_mix(bgColor,pigment,mixIntensity),1.);return;}
#endif
outColor=vec4(spectral_mix_pigment(bgColor,mixIntensity),1.);}`;
const dl = [1.00116072718764, 0.970585001322962, 0.990673557319988, 0.0210523371789306, 0.0315605737777207, 0.0095560747554212, 0.979404752502014, 1.00116065159728, 0.970592498143425, 0.990671524961979, 0.0210564627517414, 0.0315520718330149, 0.0095581580120851, 0.97940070684313, 1.00116031922747, 0.970625348729891, 0.990662582353421, 0.0210746178695038, 0.0315148215513658, 0.0095673245444588, 0.979382903470261, 1.00115867270789, 0.970786806119017, 0.990618107644795, 0.0211649058448753, 0.0313318044982702, 0.0096129126297349, 0.979294364945594, 1.00115259844552, 0.971368673228248, 0.99045148087871, 0.0215027957272504, 0.0306729857725527, 0.0097837090401843, 0.97896301460857, 1.00113252528998, 0.973163230621252, 0.989871081400204, 0.0226738799041561, 0.0286480476989607, 0.010378622705871, 0.977814466694043, 1.00108500663327, 0.976740223158765, 0.98828660875964, 0.0258235649693629, 0.0246450407045709, 0.0120026452378567, 0.974724321133836, 1.00099687889453, 0.981587605491377, 0.984290692797504, 0.0334879385639851, 0.0192960753663651, 0.0160977721473922, 0.967198482343973, 1.00086525152274, 0.986280265652949, 0.973934905625306, 0.0519069663740307, 0.0142066612220556, 0.026706190223168, 0.949079657530575, 1.0006962900094, 0.989949147689134, 0.941817838460145, 0.100749014833473, 0.0102942608878609, 0.0595555440185881, 0.900850128940977, 1.00050496114888, 0.99249270153842, 0.817390326195156, 0.239129899706847, 0.0076191460521811, 0.186039826532826, 0.76315044546224, 1.00030808187992, 0.994145680405256, 0.432472805065729, 0.534804312272748, 0.005898041083542, 0.570579820116159, 0.465922171649319, 1.00011966602013, 0.995183975033212, 0.13845397825887, 0.79780757864303, 0.0048233247781713, 0.861467768400292, 0.201263280451005, 0.999952765968407, 0.995756750110818, 0.0537347216940033, 0.911449894067384, 0.0042298748350633, 0.945879089767658, 0.0877524413419623, 0.999821836899297, 0.99591281828671, 0.0292174996673231, 0.953797963004507, 0.0040599171299341, 0.970465486474305, 0.0457176793291679, 0.999738609557593, 0.995606157834528, 0.021313651750859, 0.971241615465429, 0.0043533695594676, 0.97841363028445, 0.0284706050521843, 0.999709551639612, 0.994597600961854, 0.0201349530181136, 0.979303123807588, 0.0053434425970201, 0.979589031411224, 0.020527176756985, 0.999731930210627, 0.99221571549237, 0.0241323096280662, 0.983380119507575, 0.0076917201010463, 0.975533536908632, 0.0165302792310211, 0.999799436346195, 0.986236452783249, 0.0372236145223627, 0.985461246567755, 0.0135969795736536, 0.962288755397813, 0.0145135107212858, 0.999900330316671, 0.967943337264541, 0.0760506552706601, 0.986435046976605, 0.0316975442661115, 0.92312157451312, 0.0136003508637687, 1.00002040652611, 0.891285004244943, 0.205375471942399, 0.986738250670141, 0.107861196355249, 0.793434018943111, 0.0133604258769571, 1.00014478793658, 0.536202477862053, 0.541268903460439, 0.986617882445032, 0.463812603168704, 0.459270135902429, 0.013548894314568, 1.00025997903412, 0.154108119001878, 0.815841685086486, 0.986277776758643, 0.847055405272011, 0.185574103666303, 0.0139594356366992, 1.00035579697089, 0.0574575093228929, 0.912817704123976, 0.985860592444056, 0.943185409393918, 0.0881774959955372, 0.014443425575357, 1.00042753780269, 0.0315349873107007, 0.946339830166962, 0.98547492767621, 0.968862150696558, 0.05436302287667, 0.0148854440621406, 1.00047623344888, 0.0222633920086335, 0.959927696331991, 0.985176934765558, 0.978030667473603, 0.0406288447060719, 0.0152254296999746, 1.00050720967508, 0.0182022841492439, 0.966260595230312, 0.984971574014181, 0.982043643854306, 0.034221520431697, 0.0154592848180209, 1.00052519156373, 0.016299055973264, 0.969325970058424, 0.984846303415712, 0.983923623718707, 0.0311185790956966, 0.0156018026485961, 1.00053509606896, 0.0153656239334613, 0.970854536721399, 0.984775351811199, 0.984845484154382, 0.0295708898336134, 0.0156824871281936, 1.00054022097482, 0.0149111568733976, 0.971605066528128, 0.984738066625265, 0.985294275814596, 0.0288108739348928, 0.0157248764360615, 1.00054272816784, 0.0146954339898235, 0.971962769757392, 0.984719648311765, 0.985507295219825, 0.0284486271324597, 0.0157458108784121, 1.00054389569087, 0.0145964146717719, 0.972127272274509, 0.984711023391939, 0.985605071539837, 0.0282820301724731, 0.0157556123350225, 1.00054448212151, 0.0145470156699655, 0.972209417745812, 0.984706683300676, 0.985653849933578, 0.0281988376490237, 0.0157605443964911, 1.00054476959992, 0.0145228771899495, 0.972249577678424, 0.984704554393091, 0.985677685033883, 0.0281581655342037, 0.0157629637515278, 1.00054489887762, 0.0145120341118965, 0.972267621998742, 0.98470359630937, 0.985688391806122, 0.0281398910216386, 0.0157640525629106, 1.00054496254689, 0.0145066940939832, 0.97227650946215, 0.984703124077552, 0.985693664690031, 0.0281308901665811, 0.015764589232951, 1.00054498927058, 0.0145044507314479, 0.972280243306874, 0.98470292561509, 0.985695879848205, 0.0281271086805816, 0.0157648147772649, 1.000544996993, 0.0145038009464639, 0.97228132482656, 0.984702868122795, 0.985696521463762, 0.0281260133612096, 0.0157648801149616], pT = [1844289444e-15, 62053235865e-16, 310096046799e-16, 1047483849269e-16, 3536405299538e-16, 9514714056444e-16, 0.0022822631748318, 0.004207329043473, 0.0066887983719014, 0.0098883960193565, 0.0152494514496311, 0.0214183109449723, 0.0334229301575068, 0.0513100134918512, 0.070402083939949, 0.0878387072603517, 0.0942490536184085, 0.0979566702718931, 0.0941521856862608, 0.0867810237486753, 0.0788565338632013, 0.0635267026203555, 0.05374141675682, 0.042646064357412, 0.0316173492792708, 0.020885205921391, 0.0138601101360152, 0.0081026402038399, 0.004630102258803, 0.0024913800051319, 0.0012593033677378, 541646522168e-15, 2779528920067e-16, 1471080673854e-16, 610327472927e-16, 343873229523e-16, 177059860053e-16, 7220974913e-15], Jc = (n) => n < 0.04045 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4), S4 = new Float32Array(38), bx = { ks: S4, luminance: 0 };
function Ym(n) {
  let i = Jc(n[0]), r = Jc(n[1]), o = Jc(n[2]);
  const u = Math.min(i, r, o);
  i -= u, r -= u, o -= u;
  const c = Math.min(r, o), d = Math.min(i, o), h = Math.min(i, r), m = Math.min(Math.max(0, i - o), Math.max(0, i - r)), g = Math.min(Math.max(0, r - o), Math.max(0, r - i)), p = Math.min(Math.max(0, o - r), Math.max(0, o - i));
  let y = 0;
  for (let v = 0, _ = 0; v < 38; v++, _ += 7) {
    const b = Math.max(1e-4, u * dl[_] + c * dl[_ + 1] + d * dl[_ + 2] + h * dl[_ + 3] + m * dl[_ + 4] + g * dl[_ + 5] + p * dl[_ + 6]);
    y += b * pT[v], S4[v] = (1 - b) * (1 - b) / (2 * b);
  }
  return bx.luminance = y, bx;
}
const yT = O1.replace("#version 300 es", `#version 300 es
#define BRUSH`), vT = O1.replace("#version 300 es", `#version 300 es
#define WATERCOLOR`);
let xu = null, _u = null;
const wx = (n, i = null) => {
  ((...r) => {
    Li.clearTarget(...r);
  })(Ct, n, b4, i);
}, Ff = () => ({ width: Math.max(1, Math.round(ce * Jt)), height: Math.max(1, Math.round(de * Jt)) }), Xm = (n) => {
  if (!n) return null;
  const { width: i, height: r } = Ff();
  return ((o, u, c) => {
    if (!o) return null;
    const d = Math.max(0, Math.floor(Math.min(o.minX, o.maxX))), h = Math.max(0, Math.floor(Math.min(o.minY, o.maxY))), m = Math.min(u, Math.ceil(Math.max(o.minX, o.maxX))), g = Math.min(c, Math.ceil(Math.max(o.minY, o.maxY)));
    return m <= d || g <= h ? null : { minX: d, minY: h, maxX: m, maxY: g };
  })(n, i, r);
}, Sx = () => {
  const { width: n, height: i } = Ff();
  return /* @__PURE__ */ ((r, o) => ({ minX: 0, minY: 0, maxX: r, maxY: o }))(n, i);
}, E4 = (n, i = !0) => {
  const r = Xm(n);
  if (!r) return null;
  const { height: o } = Ff();
  return { x: r.minX, y: i ? o - r.maxY : r.minY, width: r.maxX - r.minX, height: r.maxY - r.minY };
}, Ex = (n, i, r, o = !0) => {
  const u = E4(i, o);
  if (u) {
    n.enable(n.SCISSOR_TEST), n.scissor(u.x, u.y, u.width, u.height);
    try {
      r();
    } finally {
      n.disable(n.SCISSOR_TEST);
    }
  } else r();
}, it = {}, B1 = () => {
  Ct?.loaded || (Zf(), Tt.load());
}, Tt = { isBlending: !1, cachedColor: null, watercolor: null, markDirtyRect(n, i) {
  const r = Xm(i);
  var o, u;
  n && r && (n.dirtyRect = (u = r, (o = n.dirtyRect) ? u ? { minX: Math.min(o.minX, u.minX), minY: Math.min(o.minY, u.minY), maxX: Math.max(o.maxX, u.maxX), maxY: Math.max(o.maxY, u.maxY) } : o : u), n.isDrawn = !0);
}, clearMask(n) {
  if (n && n === this.glMask && this.beforeBrushMaskAccess?.(), n && n === this.mask && this.beforeFillMaskAccess?.(), !n || n.isDrawn === !1 && !n.dirtyRect) return;
  (n === this.glMask ? xu : _u)?.clearMask?.(n, wx);
}, getCompositeRect(n, i) {
  return (i ? xu : _u)?.getCompositeRect?.(n, Um, Sx, gT, Xm);
}, load() {
  uo.syncDensity();
  const n = !Ct.blendSourceFramebuffer || Ct.blendSourceFramebuffer.width !== ce || Ct.blendSourceFramebuffer.height !== de || typeof Ct.blendSourceFramebuffer.pixelDensity == "function" && Ct.blendSourceFramebuffer.pixelDensity() !== Jt;
  ((...r) => {
    Li.ensureBlendShaderProgram(...r);
  })(Ct, jm, O1, yT, vT), this.glMask = xu?.ensureResources?.(Ct, ce, de, Jt);
  const i = _u?.ensureResources?.(Ct, ce, de, Jt) ?? { mask: null };
  n && (Ct.blendSourceFramebuffer = ((...r) => Li.ensureBlendSourceFramebuffer(...r))(Ct, Ct.blendSourceFramebuffer, ce, de, Jt)), this.mask = i.mask;
}, blend(n = !1, i = !1) {
  B1();
  const r = this.isBrush === !0, o = r ? this.glMask : this.mask, u = r ? this.mask : this.glMask, c = n?._array, d = !!c && (this.cachedColor?.[0] !== c[0] || this.cachedColor?.[1] !== c[1] || this.cachedColor?.[2] !== c[2] || this.cachedColor?.[3] !== c[3]);
  !this.isBlending && c && (this.isBlending = !0, this.cachedColor = c, v4(), this.clearMask(this.glMask)), (i || d) && (this.justChanged && (this.applyShader(u, !r), this.justChanged = !1), this.isBlending && this.applyShader(o, r), c && (this.cachedColor = c), i && (this.isBlending = !1, this.cachedColor = null));
}, applyShader(n, i) {
  if (n && n === this.glMask && this.beforeBrushMaskAccess?.(), n && n === this.mask && this.beforeFillMaskAccess?.(), !n?.isDrawn) return;
  const r = this.getCompositeRect(n, i);
  if (!r) return void this.clearMask(n);
  Ct.drawingContext;
  const o = !i && this.watercolor?.uniforms, u = i ? Ct.brushShaderProgram : o ? Ct.watercolorShaderProgram : Ct.shaderProgram, c = Um(), d = ((...g) => Li.blitSourceToFramebuffer(...g))({ renderer: Ct, sourceTarget: c ?? Ct, sourceFramebuffer: Ct.blendSourceFramebuffer, dirtyRect: r, isFramebufferTarget: b4, Cwidth: ce, Cheight: de, getTargetPixelSize: Ff, toScissorBox: E4, withScissor: Ex }), h = !!c, m = (i ? xu : _u).getShaderMask(Ct, n, r, Sx, wx);
  ((...g) => {
    Li.runBlendShaderPass(...g);
  })({ renderer: Ct, shader: u, source: d, mask: m, color: this.cachedColor, pigment: Ym(this.cachedColor), uniforms: o || null, Cwidth: ce, Cheight: de, dirtyRect: r, targetIsFramebuffer: h, withScissor: Ex }), this.clearMask(n);
} }, M4 = () => {
  Tt.afterFlush?.(), (Tt.isBlending || Tt.justChanged) && (Tt.blend(!1, !0), Tt.clearMask(Tt.glMask), Tt.clearMask(Tt.mask), Tt.justChanged = !1, Tt.isBlending = !1, Tt.isBrush = null, Tt.cachedColor = null);
}, Vm = /* @__PURE__ */ new WeakMap(), Ci = (n, i, r) => Math.max(i, Math.min(n, r)), xT = "radians";
let Dr = null, _T = xT;
const qm = [];
let Xu = { a: 1, b: 0, c: 0, d: 1, x: 0, y: 0 };
function Mx() {
  if (Dr) return Dr;
  if (typeof document < "u") return Dr = document.createElement("canvas").getContext("2d"), Dr;
  if (typeof OffscreenCanvas < "u") return Dr = new OffscreenCanvas(1, 1).getContext("2d"), Dr;
  throw new Error("Standalone color parsing requires CanvasRenderingContext2D support.");
}
function bT(n, i) {
  return { a: n.a * i.a + n.c * i.b, b: n.b * i.a + n.d * i.b, c: n.a * i.c + n.c * i.d, d: n.b * i.c + n.d * i.d, x: n.a * i.x + n.c * i.y + n.x, y: n.b * i.x + n.d * i.y + n.y };
}
class wT {
  constructor(i, r, o) {
    const u = i;
    let c = 1;
    if (i?._array) return this.r = Math.round(255 * i._array[0]), this.g = Math.round(255 * i._array[1]), this.b = Math.round(255 * i._array[2]), this.hex = this.rgbToHex(this.r, this.g, this.b), this._array = [...i._array], void (this.gl = this._array);
    if (typeof i == "string") {
      const d = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+))?\s*\)$/i.exec(i);
      if (d) {
        this.r = Ci(parseInt(d[1]), 0, 255), this.g = Ci(parseInt(d[2]), 0, 255), this.b = Ci(parseInt(d[3]), 0, 255), this.hex = this.rgbToHex(this.r, this.g, this.b);
        const m = d[4] !== void 0 ? Ci(parseFloat(d[4]), 0, 1) : 1;
        return this._array = [this.r / 255, this.g / 255, this.b / 255, m], void (this.gl = this._array);
      }
      const h = this.standardize(i);
      if (h.startsWith("#")) {
        const m = this.hexToRgb(h);
        this.r = m.r, this.g = m.g, this.b = m.b;
      } else {
        const m = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+))?\s*\)$/i.exec(h);
        if (m) [this.r, this.g, this.b] = m.slice(1, 4).map(Number), c = m[4] === void 0 ? 1 : Number(m[4]);
        else {
          const g = Mx();
          g.clearRect(0, 0, 1, 1), g.fillStyle = h, g.fillRect(0, 0, 1, 1);
          const p = g.getImageData(0, 0, 1, 1).data;
          [this.r, this.g, this.b] = p, c = p[3] / 255;
        }
      }
      this.hex = this.rgbToHex(this.r, this.g, this.b);
    } else Array.isArray(i) && ([i, r, o, c = 1] = i), this.r = Ci(i ?? 0, 0, 255), this.g = Ci(r ?? i ?? 0, 0, 255), this.b = Ci(o ?? i ?? 0, 0, 255), this.hex = this.rgbToHex(this.r, this.g, this.b);
    if (!Number.isFinite(this.r) || !Number.isFinite(this.g) || !Number.isFinite(this.b)) throw new Error(`Invalid color value "${u}".`);
    this._array = [this.r / 255, this.g / 255, this.b / 255, Ci(c, 0, 1)], this.gl = this._array;
  }
  rgbToHex(i, r, o) {
    return `#${(1 << 24 | i << 16 | r << 8 | o).toString(16).slice(1)}`;
  }
  hexToRgb(i) {
    i = i.replace(/^#?([a-f\d])([a-f\d])([a-f\d])$/i, (o, u, c, d) => u + u + c + c + d + d);
    const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(i);
    if (!r) throw new Error(`Invalid color value "${i}".`);
    return { r: parseInt(r[1], 16), g: parseInt(r[2], 16), b: parseInt(r[3], 16) };
  }
  standardize(i) {
    const r = Mx();
    r.fillStyle = "#000000", r.fillStyle = i;
    const o = r.fillStyle;
    if (r.fillStyle = "#ffffff", r.fillStyle = i, o !== r.fillStyle) throw new Error(`Invalid color value "${i}".`);
    return o;
  }
  _getRed() {
    return this.r;
  }
  _getGreen() {
    return this.g;
  }
  _getBlue() {
    return this.b;
  }
}
function ST() {
  (function(n = it) {
    let i = Vm.get(n);
    i || (i = [], Vm.set(n, i)), i.push({ fill: { ...it.fill }, wash: it.wash ? { ...it.wash } : null, stroke: { ...it.stroke }, hatch: { ...it.hatch }, mass: it.mass ? { ...it.mass } : null, field: { ...it.field } });
  })(), qm.push({ ...Xu });
}
function ET() {
  qm.length !== 0 && (Xu = qm.pop(), (function(n = it) {
    const i = Vm.get(n)?.pop();
    i && (it.stroke = i.stroke, it.field = i.field, it.hatch = i.hatch, it.fill = i.fill, i.wash && (it.wash = i.wash), i.mass ? it.mass = i.mass : it.mass && (it.mass = { ...it.mass, isActive: !1, brush: null, color: null, options: {} }));
  })());
}
function MT(n, i) {
  Xu = bT(Xu, { a: 1, b: 0, c: 0, d: 1, x: n, y: i });
}
function TT() {
  x4({ usesRadians: () => _T === "radians", fromDegrees: (n) => n * Math.PI / 180, createColor: (...n) => n.length === 1 && n[0]?._array ? n[0] : new wT(...n), getAffineMatrix: () => Xu });
}
let km = !1, Wh = !1;
function AT() {
  km = !1, M4();
}
function NT(...n) {
  Zf(), Tt.glMask && Tt.clearMask(Tt.glMask), Tt.mask && Tt.clearMask(Tt.mask), Tt.justChanged = !1, Tt.isBlending = !1, Tt.isBrush = null, Tt.cachedColor = null;
  const i = Ct.drawingContext, r = n.length === 0 ? [1, 1, 1, 0] : [...Bl(...n)._array.slice(0, 3), 1];
  i.bindFramebuffer(i.FRAMEBUFFER, null), i.disable(i.SCISSOR_TEST), i.clearColor(r[0], r[1], r[2], r[3]), i.clear(i.COLOR_BUFFER_BIT | i.DEPTH_BUFFER_BIT);
}
x4({ notifyDraw: function() {
  Wh || (Wh = !0, km = !0, requestAnimationFrame(() => {
    Wh = !1, km && console.warn("[p5.brush] Drawing calls were made but brush.render() was never called. Call brush.render() after your drawing code to flush to the canvas.");
  }));
} });
const Eu = (n, i, r) => {
  const o = n.createProgram(), u = [];
  try {
    for (const [c, d] of [[n.VERTEX_SHADER, i], [n.FRAGMENT_SHADER, r]]) {
      const h = n.createShader(c);
      if (u.push(h), n.shaderSource(h, d), n.compileShader(h), !n.getShaderParameter(h, n.COMPILE_STATUS)) throw new Error(`Brush shader compilation failed: ${n.getShaderInfoLog(h)}`);
      n.attachShader(o, h);
    }
    if (n.linkProgram(o), !n.getProgramParameter(o, n.LINK_STATUS)) throw new Error(`Brush shader linking failed: ${n.getProgramInfoLog(o)}`);
    for (const c of u) n.detachShader(o, c);
    return o;
  } catch (c) {
    throw n.deleteProgram(o), c;
  } finally {
    for (const c of u) n.deleteShader(c);
  }
}, Im = /* @__PURE__ */ new WeakMap();
let Gm = null, Zm = !1, Fm = 1, T4 = 0, A4 = 0;
function N4(n, i, r, o) {
  const u = Im.get(n) ?? (function(c, d, h, m) {
    const g = (function(p) {
      return p.getContext("webgl2", { premultipliedAlpha: !0, preserveDrawingBuffer: !0, antialias: !1 }) ?? p.getContext("webgl2", { preserveDrawingBuffer: !0, antialias: !1 });
    })(c);
    if (!g) throw new Error("brush.load(target) requires a canvas with a WebGL2 context.");
    return { canvas: c, drawingContext: g, width: d, height: h, density: m, pixelDensity() {
      return this.density;
    } };
  })(n, i, r, o);
  Zm && M4(), u.width = i, u.height = r, u.density = o, Im.set(n, u), Gm = n, T4 = i, A4 = r, Fm = o, _4({ Renderer: u, Cwidth: i, Cheight: r, Density: o }), Zm = !0, Tt.isBrush = null, Tt.justChanged = !1, Tt.load();
}
function CT(n, i, r = {}) {
  if (typeof document > "u") throw new Error("brush.createCanvas() requires a browser document.");
  const o = Math.max(1, Math.round(n)), u = Math.max(1, Math.round(i)), c = Math.max(1, Number(r.pixelDensity) || 1), d = document.createElement("canvas");
  d.width = Math.max(1, Math.round(o * c)), d.height = Math.max(1, Math.round(u * c)), d.style.width = `${o}px`, d.style.height = `${u}px`, d.id = r.id ?? "brush-canvas";
  const h = r.parent !== void 0 ? r.parent : document.body;
  if (h) {
    const m = typeof h == "string" ? document.querySelector(h) : h;
    if (!m) throw new Error(`Could not find parent "${r.parent}" for brush.createCanvas().`);
    m.appendChild(d);
  }
  return N4(d, o, u, c), d;
}
const C4 = Math.sqrt(3), RT = 0.5 * (C4 - 1), du = (3 - C4) / 6, Tx = (n) => 0 | Math.floor(n), Ax = new Float64Array([1, 1, -1, 1, 1, -1, -1, -1, 1, 0, -1, 0, 1, 0, -1, 0, 0, 1, 0, -1, 0, 1, 0, -1]);
function _f(n = Math.random) {
  const i = (function(u) {
    const c = new Uint8Array(512);
    for (let d = 0; d < 256; d++) c[d] = d;
    for (let d = 0; d < 255; d++) {
      const h = d + ~~(u() * (256 - d)), m = c[d];
      c[d] = c[h], c[h] = m;
    }
    for (let d = 256; d < 512; d++) c[d] = c[d - 256];
    return c;
  })(n), r = new Float64Array(i).map((u) => Ax[u % 12 * 2]), o = new Float64Array(i).map((u) => Ax[u % 12 * 2 + 1]);
  return function(u, c) {
    let d = 0, h = 0, m = 0;
    const g = (u + c) * RT, p = Tx(u + g), y = Tx(c + g), v = (p + y) * du, _ = u - (p - v), b = c - (y - v);
    let w, S;
    _ > b ? (w = 1, S = 0) : (w = 0, S = 1);
    const E = _ - w + du, R = b - S + du, T = _ - 1 + 2 * du, M = b - 1 + 2 * du, z = 255 & p, O = 255 & y;
    let C = 0.5 - _ * _ - b * b;
    if (C >= 0) {
      const j = z + i[O];
      C *= C, d = C * C * (r[j] * _ + o[j] * b);
    }
    let H = 0.5 - E * E - R * R;
    if (H >= 0) {
      const j = z + w + i[O + S];
      H *= H, h = H * H * (r[j] * E + o[j] * R);
    }
    let U = 0.5 - T * T - M * M;
    if (U >= 0) {
      const j = z + 1 + i[O + 1];
      U *= U, m = U * U * (r[j] * T + o[j] * M);
    }
    return 70 * (d + h + m);
  };
}
function H1(n) {
  let i = 0;
  const r = String(n);
  for (let o = 0; o < r.length; o++) i = 0 | Math.imul(i ^ r.charCodeAt(o), 2654435769), i ^= i >>> 15;
  return i = 0 | Math.imul(i ^ i >>> 16, 2246822507), i = 0 | Math.imul(i ^ i >>> 13, 3266489909), (i ^ i >>> 16) >>> 0 || 1;
}
function Pa(n) {
  let i = H1(n);
  return () => {
    i = i + 1831565813 | 0;
    let r = Math.imul(i ^ i >>> 15, 1 | i);
    return r ^= r + Math.imul(r ^ r >>> 7, 61 | r), 23283064365386963e-26 * ((r ^ r >>> 14) >>> 0);
  };
}
let L1 = Pa(Math.random()), R4 = Pa(Math.random() + ":2");
const z4 = [];
let D4 = H1(Math.random());
const Qm = () => D4, zT = (n) => {
  D4 = H1(n), L1 = Pa(n), R4 = Pa(`${n}:2`), H4.reset();
  for (const i of z4) i();
};
let yl = _f(Pa(Math.random())), $m = _f(Pa(Math.random() + ":2"));
const DT = (n) => {
  yl = _f(Pa(n)), $m = _f(Pa(`${n}:2`));
  for (const i of O4) i();
}, O4 = [], Ot = (n = 0, i = 1) => n + L1() * (i - n), ne = (n = 0, i = 1) => n + R4() * (i - n), Pe = (n, i) => Math.floor(ne(n, i));
function B4(n) {
  let i = !1, r = 0;
  const o = (u = 0, c = 1) => {
    if (i) return i = !1, r * c + u;
    const d = Math.sqrt(-2 * Math.log(1 - n())), h = 360 * n();
    return r = d * Bi(h), i = !0, d * Lr(h) * c + u;
  };
  return o.reset = () => {
    i = !1;
  }, o;
}
const H4 = B4(() => L1());
function Nx(n, i, r = 0, o = 1) {
  const u = B4(Pa(n)), c = new Float64Array(i);
  for (let d = 0; d < i; d++) c[d] = u(r, o);
  return c;
}
const Hl = (n, i, r, o, u, c = !1) => {
  let d = o + (n - i) / (r - i) * (u - o);
  return c ? o < u ? wa(d, o, u) : wa(d, u, o) : d;
}, wa = (n, i, r) => Math.max(Math.min(n, r), i), Qf = 1440, Cx = 2 * Math.PI / Qf, U1 = new Float32Array(Qf), j1 = new Float32Array(Qf);
for (let n = 0; n < Qf; n++) U1[n] = Math.cos(n * Cx), j1[n] = Math.sin(n * Cx);
const Y1 = (n) => n < 0 ? n >= -360 ? ~~(4 * (n + 360)) : ~~(4 * ((n %= 360) < 0 ? n + 360 : n)) : n < 360 ? ~~(4 * n) : n < 720 ? ~~(4 * (n - 360)) : n < 1080 ? ~~(4 * (n - 720)) : ~~(4 * ((n %= 360) < 0 ? n + 360 : n)), Lr = (n) => U1[Y1(n)], Bi = (n) => j1[Y1(n)], tm = new Float32Array(2), Ia = (n) => {
  const i = Y1(n);
  return tm[0] = U1[i], tm[1] = j1[i], tm;
}, Wc = (n, i = !1) => {
  if (i || Yu()) {
    let r = 180 * n / Math.PI % 360;
    return r < 0 ? r + 360 : r;
  }
  return n;
}, so = (n, i = !1) => i || Yu() ? 180 * n / Math.PI : n, OT = (n, i, r, o, u) => {
  const c = Ia(u), d = c[0], h = c[1];
  return { x: d * (r - n) + h * (o - i) + n, y: d * (o - i) - h * (r - n) + i };
}, X1 = (n, i, r, o) => Math.hypot(r - n, o - i), Vu = (n, i, r, o) => Wc(Math.atan2(-(o - i), r - n), !0), BT = (n, i, r, o, u = !1) => {
  const c = n.x, d = n.y, h = i.x, m = i.y, g = r.x, p = r.y, y = h - c, v = m - d, _ = o.x - g, b = o.y - p, w = b * y - _ * v;
  if (w === 0) return !1;
  const S = d - p, E = c - g, R = (_ * S - b * E) / w, T = (y * S - v * E) / w;
  return !(!u && (T < 0 || T > 1)) && { x: c + R * y, y: d + R * v };
};
let em = !1, Rx = 0, zx = 0;
function ho() {
  if (!em || Rx !== ce || zx !== de) {
    if (B1(), bl = 0.01 * ce, Km = -0.5 * ce, Pm = -0.5 * de, Qr = Math.round(2 * ce / bl), $r = Math.round(2 * de / bl), em) for (const i of Ui.values()) i.field = null;
    else hl("hand", (i, r) => {
      const o = ne(0.2, 0.8), u = Pe(5, 10);
      return Or(r, (c, d) => 0.5 * u * Bi(o * d * c + Pe(15, 25)) * 0.2 * Lr(i) + $m(c, d) * u * 0.7);
    }), hl("curved", (i, r) => {
      let o = Pe(-10, 10);
      return Pe(0, 100) % 2 == 0 && (o *= -1), Or(r, (u, c) => 3 * Hl($m(0.02 * u + 0.03 * i, 0.02 * c + 0.03 * i), 0, 1, -o, o));
    }), hl("zigzag", (i, r) => {
      let o = Pe(-30, -15) + Math.abs(44 * Bi(i));
      Pe(0, 100) % 2 == 0 && (o *= -1);
      let u = o, c = 0;
      for (let d = 0; d < Qr; d++) {
        for (let h = 0; h < $r; h++) r[d][h] = c, c += u, u *= -1;
        c += u, u *= -1;
      }
      return r;
    }), hl("waves", (i, r) => {
      const o = Pe(10, 15) + 5 * Bi(i), u = Pe(3, 6) + 3 * Lr(i), c = Pe(20, 35);
      return Or(r, (d, h) => Bi(o * d) * c * Lr(h * u) + Pe(-3, 3));
    }), hl("seabed", (i, r) => {
      const o = ne(0.4, 0.8), u = Pe(18, 26);
      return Or(r, (c, d) => 1.1 * u * Bi(o * d * c + Pe(15, 20)) * Lr(i));
    }), hl("spiral", (i, r) => {
      const o = Pe(5, 10), u = 2 * Pe(0, 2) - 1, c = Pe(65, 80), d = Array.from({ length: o }, () => ({ x: ne(0.1, 0.9) * Qr, y: ne(0.1, 0.9) * $r }));
      return Or(r, (h, m) => {
        let g = 0, p = 0;
        for (const y of d) {
          const v = h - y.x, _ = m - y.y, b = 1 / (v * v + _ * _ + 1), w = Math.atan2(_, v) * (180 / Math.PI), S = u * (w + c) * Math.PI / 180;
          g += b * Math.cos(S), p += b * Math.sin(S);
        }
        return Math.atan2(p, g) * (180 / Math.PI);
      });
    }), hl("columns", (i, r) => {
      const o = Pe(3, 8), u = Pe(25, 45);
      return Or(r, (c, d) => Bi(c * o) * u);
    });
    Rx = ce, zx = de, em = !0;
    const n = Ui.get(it.field.current);
    it.field.isActive && n && !n.field && (n.field = V1(n, 0));
  }
}
class $f {
  constructor(i, r) {
    ho();
    const o = Ml();
    this.mx = o.x, this.my = o.y, this.update(i, r), this.plotted = 0;
  }
  update(i, r) {
    this.x = i, this.y = r, it.field.isActive && (this.colIdx = Math.round((i + this.mx - Km) / bl), this.rowIdx = Math.round((r + this.my - Pm) / bl));
  }
  reset() {
    this.plotted = 0;
  }
  isIn() {
    return it.field.isActive ? $f.isIn(this.colIdx, this.rowIdx) : this.isInCanvas(this.x, this.y);
  }
  isInCanvas() {
    const i = ce, r = de, o = this.x + this.mx, u = this.y + this.my;
    return o >= -0.5 * i && o <= 1.5 * i && u >= -0.5 * r && u <= 1.5 * r;
  }
  angle(i = !1) {
    return it.field.isActive && (i || this.isIn()) ? (function() {
      const r = Ui.get(it.field.current);
      return r.field || (r.field = V1(r, 0)), r.field;
    })()[this.colIdx][this.rowIdx] * it.field.wiggle : 0;
  }
  moveTo(i, r, o = 1) {
    if (![i, r, o].every(Number.isFinite) || r < 0 || o <= 0 || r / o > 1e7) throw new Error("Position movement requires finite values, a non-negative length and a positive step.");
    const u = so(i);
    it.field.isActive ? this.movePos(u, r, o) : this._moveConstant(u, r, o);
  }
  _moveToDegrees(i, r, o = 1) {
    it.field.isActive ? this.movePos(i, r, o) : this._moveConstant(i, r, o);
  }
  _moveConstant(i, r, o) {
    const u = r / o, c = Ia(-i), d = o * c[0], h = o * c[1];
    for (let m = 0; m < u; m++) this.x += d, this.y += h, this.plotted += o;
  }
  plotTo(i, r, o, u = 1, c = void 0) {
    this.movePos(i, r, o, u, c);
  }
  movePos(i, r, o, u = !1, c = void 0) {
    const d = u || 1, h = r / o, m = it.field.isActive, g = !!u;
    for (let p = 0; p < h; p++) {
      const y = g && c !== void 0 && p === 0 ? c : g ? i.angle(this.plotted) : i, v = (m ? this.angle() : 0) - y, _ = Ia(v);
      this.update(this.x + o * _[0], this.y + o * _[1]), this.plotted += o / d;
    }
  }
  static getRowIndex(i, r = 1) {
    const o = i + Ml().y - Pm;
    return Math.round(o / bl / r);
  }
  static getColIndex(i, r = 1) {
    const o = i + Ml().x - Km;
    return Math.round(o / bl / r);
  }
  static isIn(i, r) {
    return i >= 0 && r >= 0 && i < Qr && r < $r;
  }
}
it.field = { isActive: !1, current: null, wiggle: 1 };
let bl, Km, Pm, Qr, $r, Ui = /* @__PURE__ */ new Map();
const HT = /* @__PURE__ */ new Set(["degrees", "radians"]);
function Dx() {
  for (const n of Ui.values()) n.field = null;
}
var Ox;
function LT(n = {}) {
  const i = (typeof n == "string" ? { angleMode: n } : n || {}).angleMode ?? "degrees";
  if (!HT.has(i)) throw new Error(`Invalid field angle mode "${i}". Use "degrees" or "radians".`);
  return i;
}
function V1(n, i) {
  return (function(r, o) {
    if (o !== "radians") return r;
    for (let u = 0; u < r.length; u++) for (let c = 0; c < r[u].length; c++) r[u][c] = so(r[u][c], !0);
    return r;
  })(n.gen(i, new Array(Qr).fill(null).map(() => new Float32Array($r))), n.angleMode);
}
function UT(n) {
  if (it.field.wiggle || (it.field.wiggle = 1), ho(), !Ui.has(n)) throw new Error(`Field "${n}" does not exist. Available fields: ${Array.from(Ui.keys()).join(", ")}.`);
  it.field.isActive = !0, it.field.current = n;
  const i = Ui.get(n);
  i.field || (i.field = V1(i, 0));
}
function hl(n, i, r = {}) {
  Ui.set(n, { gen: i, field: null, angleMode: LT(r) });
}
function jT(n = 1) {
  UT("hand"), it.field.wiggle = n;
}
function Or(n, i) {
  for (let r = 0; r < Qr; r++) for (let o = 0; o < $r; o++) n[r][o] = i(r, o);
  return n;
}
Ox = Dx, z4.push(Ox), ((n) => {
  O4.push(n);
})(Dx);
class ji {
  constructor(i, r = !1) {
    this.a = i, this.vertices = r ? i : i.map(([o, u]) => ({ x: o, y: u })), this.sides = this.vertices.map((o, u, c) => [o, c[(u + 1) % c.length]]), this._intersectionCache = {};
  }
  intersect(i) {
    const r = `${i.point1.x},${i.point1.y}-${i.point2.x},${i.point2.y}`;
    if (this._intersectionCache[r]) return this._intersectionCache[r];
    const o = [], u = this.sides, c = u.length;
    for (let d = 0; d < c; d++) {
      const h = BT(i.point1, i.point2, u[d][0], u[d][1]);
      h && o.push(h);
    }
    return this._intersectionCache[r] = o, o;
  }
  show() {
    it.wash && this.wash(), it.fill && this.fill(), it.mass && this.mass(), it.hatch && this.hatch(), it.stroke && this.draw();
  }
}
function q1(n, i) {
  const r = 0.5 * n.turn * i, o = Math.abs(r) < 1e-3 ? 1 - r * r / 6 : Math.sin(r) / r, u = n.heading + r;
  return [n.x + i * o * Math.cos(u), n.y - i * o * Math.sin(u)];
}
class Ll {
  constructor(i) {
    this.segments = [], this.angles = [], this.pres = [], this.type = i, this.dir = 0, this._cumLen = [], this.length = 0, this.index = 0, this.suma = 0, this.pol = !1;
  }
  addSegment(i = 0, r = 0, o = 1, u = !1) {
    this.angles.length > 0 && this.angles.pop(), i = u ? (i % 360 + 360) % 360 : Wc(i), this.angles.push(i, i), this.pres.push(o), this._cumLen.push(this.length), this.segments.push(r), this.length += r;
  }
  endPlot(i = 0, r = 1, o = !1) {
    i = o ? (i % 360 + 360) % 360 : Wc(i), this.angles[this.angles.length - 1] = i, this.pres.push(r);
  }
  rotate(i) {
    this.dir = Wc(i);
  }
  pressure(i) {
    if (i > this.length) return this.pres[this.pres.length - 1];
    this.calcIndex(i);
    const r = this.pres[this.index], o = this.pres[this.index + 1], u = this.segments[this.index];
    return u === 0 ? r : r + (i - this.suma) / u * (o - r);
  }
  angle(i) {
    if (i > this.length) return this.angles[this.angles.length - 1];
    if (this.calcIndex(i), this.type !== "curve") return this.angles[this.index] + this.dir;
    let r = this.angles[this.index], o = this.angles[this.index + 1];
    Math.abs(o - r) > 180 && (o > r ? o = -(360 - o) : r = -(360 - r));
    const u = this.segments[this.index];
    return r + (u === 0 ? 0 : (i - this.suma) / u) * (o - r) + this.dir;
  }
  calcIndex(i) {
    const r = this._cumLen, o = r.length;
    if (o === 0) return this.index = 0, this.suma = 0, 0;
    let u = this.index < o ? this.index : o - 1;
    for (; u + 1 < o && r[u + 1] <= i; ) u++;
    if (r[u] > i) {
      let c = 0, d = u - 1;
      for (; c < d; ) {
        const h = c + d + 1 >> 1;
        r[h] <= i ? c = h : d = h - 1;
      }
      u = c;
    }
    return this.index = u, this.suma = r[u], u;
  }
  pieces(i, r, o) {
    const u = [];
    let c = 0;
    for (let d = 0; d < this.segments.length; d++) {
      const h = this.segments[d] * o;
      if (h === 0 && u.length > 0) continue;
      let m = this.angles[d], g = this.type === "curve" ? this.angles[d + 1] : m;
      Math.abs(g - m) > 180 && (g > m ? g = -(360 - g) : m = -(360 - m));
      const p = { x: i, y: r, heading: (m + this.dir) * Math.PI / 180, turn: h > 0 ? (g - m) * Math.PI / 180 / h : 0, start: c, length: h, pressure: this.pres[d], pressureSlope: h > 0 ? (this.pres[d + 1] - this.pres[d]) / h : 0 };
      u.push(p), [i, r] = q1(p, h), c += h;
    }
    return u;
  }
  genPol(i, r, o = 1, u) {
    ho();
    const c = u < 0 ? 4 : 1, d = [];
    if (!Number.isFinite(o) || o <= 0) throw new Error("Plot scale must be finite and greater than zero.");
    const h = Math.round(this.length * o / c);
    if (!Number.isFinite(h) || h > 1e7) throw new Error("Plot is too large to sample safely.");
    const m = new $f(i + ce / 2, r + de / 2);
    let g = 0, p = 0;
    for (let y = 0; y < h; y++) {
      m.plotTo(this, c, c, o);
      const v = this.index;
      g += c, (g >= (u <= 0 ? 8 : Math.max(this.segments[v] * o * u * ne(0.7, 1.3), 20)) || v >= p) && m.x && (d.push([m.x - ce / 2, m.y - de / 2]), g = 0, v >= p && p++);
    }
    return new ji(d);
  }
  show(i, r, o = 1) {
    it.wash && this.wash(i, r, o), it.fill && this.fill(i, r, o), it.mass && this.mass(i, r, o), it.hatch && this.hatch(i, r, o), it.stroke && this.draw(i, r, o);
  }
}
function Bx(n) {
  const i = new ji(n);
  return i.show(), i;
}
function YT(n, i, r, o, u) {
  const c = so(o), d = ((so(u) - c) % 360 + 360) % 360;
  if (d === 0) return null;
  const h = new Ll("curve"), m = Math.max(1, Math.ceil(d / 90)), g = d / m, p = Math.PI * r * g / 180;
  for (let _ = 0; _ < m; _++) h.addSegment(c + _ * g + 90, p, 1, !0);
  h.endPlot(c + d + 90, 1, !0);
  const y = n + r * Lr(c), v = i - r * Bi(c);
  return h.draw(y, v, 1), h;
}
let bf = { createTipSurface: () => {
  throw new Error("No stroke runtime adapter registered.");
}, loadImageTip: () => {
  throw new Error("No stroke runtime adapter registered.");
} };
const Hx = (n, i) => bf.createTipSurface(n, i);
let Lx = !1, qu = { beginDirectMaskDraw: () => {
  throw new Error("No renderer runtime adapter registered.");
}, endDirectMaskDraw: () => {
  throw new Error("No renderer runtime adapter registered.");
}, resetDirectShaderTracking: () => {
} };
const Kr = (n, i, r) => qu.beginDirectMaskDraw(n, i, r), Pr = (n, i, r) => qu.endDirectMaskDraw(n, i, r), wf = (n, i) => qu.resetDirectShaderTracking(n, i), Ux = ["u_clipEnabled", "u_clipMatrix", "u_clipBounds"], Jm = (n) => n < 8 ? 8 * (n + 1) : 64 * (n - 6), L4 = (n, i) => i ? L4(i, n % i) : n, jx = Array.from({ length: 23 }, (n, i) => (function(r) {
  let o = 1 | Math.round(0.618 * r);
  for (; L4(o, r) !== 1; ) o += 2;
  return o;
})(Jm(i))), Mu = 257, XT = { default: 0, spray: 1, marker: 2 }, VT = { random: 1, natural: 2 };
let ot, nm, Yx = !1, Xx = 0, Vx = 0;
const Tu = { program: null, vao: null, attributes: [], uni: {} }, Au = { program: null, vao: null, attributes: [], uni: {} };
let vl = null, Sf = 0;
const Tl = /* @__PURE__ */ new Map();
let jc = !1;
const am = new Float32Array([1, 0, 0, 1]);
let pa = 1, ya = 0, Ri = 0, zi = 1, im = 0, lm = 0, rm = 0, om = 0, $n = 1, Yc = 1;
const xl = 29, qT = [["a_path", 4, 0], ["a_steps", 4, 16], ["a_press", 4, 32], ["a_shape", 4, 48], ["a_plot", 4, 64], ["a_misc", 4, 80], ["a_seed", 1, 96], ["a_brush", 4, 100]];
let kt = new Float32Array(29696), U4 = new Uint32Array(kt.buffer), Ur = new Uint8Array(1024), Je = 0, Xc = new Float32Array(kt.length), jr = 1 / 0, Yr = 1 / 0, Xr = -1 / 0, Vr = -1 / 0, Ef = 0, ku = 1;
const Nu = /* @__PURE__ */ new Map();
let Jr = null, Mf = !0;
const en = { seed: 0, alpha: 0, hash: 0, start: 0, param: null, weight: 1, overscan: 0 };
let Tf = null;
function qx(n, i, r, o) {
  n.program = Eu(ot, i, r);
  for (const u of o) n.uni[u] = ot.getUniformLocation(n.program, u);
  n.attributes = [];
  for (const [u, c, d] of qT) {
    const h = ot.getAttribLocation(n.program, u);
    h >= 0 && n.attributes.push({ loc: h, size: c, offset: d, integer: u === "a_seed" });
  }
  n.vao = ot.createVertexArray(), ot.bindVertexArray(n.vao);
  for (const { loc: u } of n.attributes) ot.enableVertexAttribArray(u), ot.vertexAttribDivisor(u, 1);
  Wm(n, 0), ot.bindVertexArray(null);
}
function Wm(n, i) {
  ot.bindBuffer(ot.ARRAY_BUFFER, vl);
  for (const { loc: r, size: o, offset: u, integer: c } of n.attributes) {
    const d = 116 * i + u;
    c ? ot.vertexAttribIPointer(r, o, ot.UNSIGNED_INT, 116, d) : ot.vertexAttribPointer(r, o, ot.FLOAT, !1, 116, d);
  }
}
function kx(n, i) {
  for (let r = 0; r < n.length; r++) if (n[r] !== i[r]) return !1;
  return !0;
}
function j4(n, i, r, o, u, c = 1) {
  if ($n === 0 || r <= 0 || u.max <= 0) return;
  const d = en.param;
  d.type === "spray" && (function(_, b) {
    const w = Math.ceil(_ / b);
    if (!Number.isFinite(w) || w > 1e6) throw new Error("Spray pressure/grain must produce a bounded number of dots.");
    w > ku && (ku = w);
  })(d.grain, u.minPositive);
  const h = u.table ? (function(_) {
    let b = Nu.get(_);
    return b === void 0 && (b = Nu.size, Nu.set(_, b), Mf = !0), b;
  })(u.table) : 0, m = Math.cos(n.heading), g = Math.sin(n.heading);
  for (let _ = 0; _ < r; _ += 1024) {
    const b = Math.min(1024, r - _), w = (i + _) * o, S = kT(b);
    kt[S] = n.x, kt[S + 1] = n.y, kt[S + 2] = m, kt[S + 3] = g, kt[S + 4] = w - n.start, kt[S + 5] = o, kt[S + 6] = b, kt[S + 7] = w, kt[S + 8] = u.from, kt[S + 9] = u.to, kt[S + 10] = u.model, kt[S + 11] = h, kt[S + 12] = u.shape[0], kt[S + 13] = u.shape[1], kt[S + 14] = u.shape[2], kt[S + 15] = u.shape[3], kt[S + 16] = n.pressure, kt[S + 17] = n.pressureSlope, kt[S + 18] = u.length, kt[S + 19] = en.alpha * c, kt[S + 20] = en.hash, en.hash += b, kt[S + 21] = n.turn, kt[S + 22] = -n.heading, kt[S + 23] = en.weight, U4[S + 24] = en.seed, kt[S + 25] = d.weight, kt[S + 26] = d.scatter, kt[S + 27] = d.sharpness ?? 0, kt[S + 28] = d.grain ?? 0;
  }
  const p = i * o - n.start, y = p + (r - 1) * o, v = (function(_, b, w) {
    const S = en.weight;
    if (_.type === "spray") return 1.1 * S * _.scatter * (w + 2) + 0.55 * _.weight;
    if (_.type === "marker") return S * _.scatter * 1.5 + S * _.weight * w * 0.5;
    if (_.type === "image" || _.type === "custom") return S * _.scatter * 1.5 + S * _.weight * w * 0.75 + en.overscan;
    const E = Math.max(b, 1e-3);
    return S * _.scatter * (_.sharpness + 6 * (1 - _.sharpness) / E) * 1.05 + w * w * _.weight * 1.15 * S;
  })(d, u.min, u.max);
  if (n.turn === 0) Ix(n.x + p * m, n.y - p * g, n.x + y * m, n.y - y * g, v);
  else {
    const [_, b] = q1(n, (p + y) / 2), w = (y - p) / 2;
    Ix(_ - w, b - w, _ + w, b + w, v);
  }
}
function kT(n) {
  if ((Je + 1) * xl > kt.length) {
    const i = new Float32Array(2 * kt.length);
    i.set(kt), kt = i, U4 = new Uint32Array(kt.buffer);
    const r = new Uint8Array(2 * Ur.length);
    r.set(Ur), Ur = r;
  }
  return Ur[Je] = ((i) => i <= 64 ? Math.ceil(i / 8) - 1 : 6 + Math.ceil(i / 64))(n), Je++ * xl;
}
function Ix(n, i, r, o, u) {
  u > Ef && (Ef = u), n < jr && (jr = n), n > Xr && (Xr = n), r < jr && (jr = r), r > Xr && (Xr = r), i < Yr && (Yr = i), i > Vr && (Vr = i), o < Yr && (Yr = o), o > Vr && (Vr = o);
}
function Gx() {
  Je = 0, ku = 1, jr = Yr = 1 / 0, Xr = Vr = -1 / 0, Ef = 0;
}
function Af() {
  if (Je === 0) return;
  const n = Tf;
  if (!ot || ot.isContextLost?.() || !Tt.glMask || !n) return void Gx();
  Tt.glMask.isDrawn = !0;
  const i = Kr(Ct, ot, Tt.glMask), r = n.param.type === "image" || n.param.type === "custom", o = r ? Au : Tu, u = o.uni;
  ot.useProgram(o.program), ot.enable(ot.BLEND), ot.blendFuncSeparate(ot.ONE, ot.ONE, ot.ONE_MINUS_DST_ALPHA, ot.ONE), ot.bindVertexArray(o.vao), ot.bindBuffer(ot.ARRAY_BUFFER, vl);
  const { data: c, groups: d } = (function() {
    const m = new Array(23).fill(0);
    for (let w = 0; w < Je; w++) m[Ur[w]]++;
    const g = m.findIndex((w) => w === Je);
    if (g >= 0) return { data: kt, groups: [{ first: 0, count: Je, steps: Jm(g), stride: jx[g] }] };
    Xc.length < kt.length && (Xc = new Float32Array(kt.length));
    const p = [], y = [];
    let v = 0;
    for (let w = 0; w < 23; w++) y.push(v), m[w] && p.push({ first: v, count: m[w], steps: Jm(w), stride: jx[w] }), v += m[w];
    const _ = new Uint32Array(kt.buffer), b = new Uint32Array(Xc.buffer);
    for (let w = 0; w < Je; w++) {
      const S = y[Ur[w]]++ * xl, E = w * xl;
      for (let R = 0; R < xl; R++) b[S + R] = _[E + R];
    }
    return { data: Xc, groups: p };
  })();
  Je * xl * 4 > Sf ? (ot.bufferData(ot.ARRAY_BUFFER, c, ot.DYNAMIC_DRAW), Sf = c.byteLength) : ot.bufferSubData(ot.ARRAY_BUFFER, 0, c.subarray(0, Je * xl)), (function() {
    if (ot.activeTexture(ot.TEXTURE1), Jr || (Jr = ot.createTexture()), ot.bindTexture(ot.TEXTURE_2D, Jr), Mf) {
      const m = Math.max(1, Nu.size), g = new Float32Array(Mu * m);
      for (const [p, y] of Nu) g.set(p, y * Mu);
      ot.texImage2D(ot.TEXTURE_2D, 0, ot.R32F, Mu, m, 0, ot.RED, ot.FLOAT, g), ot.texParameteri(ot.TEXTURE_2D, ot.TEXTURE_MIN_FILTER, ot.NEAREST), ot.texParameteri(ot.TEXTURE_2D, ot.TEXTURE_MAG_FILTER, ot.NEAREST), Mf = !1;
    }
  })(), ot.uniform1i(u.u_pressureTable, 1), ot.uniform4f(u.u_color, ...n.color), ot.uniform2f(u.u_translate, ...n.translate), ot.uniform2f(u.u_half, ...n.half);
  const h = it.stroke.clip;
  if (it.stroke.clip = n.clip, (function(m, g) {
    const p = it.stroke.clip;
    if (m.uniform1i(g.u_clipEnabled, !!p), !p) return;
    const { a: y, b: v, c: _, d: b, x: w, y: S } = p.matrix, E = y * b - v * _;
    if (!E) return m.uniformMatrix3fv(g.u_clipMatrix, !1, [1, 0, 0, 0, 1, 0, 0, 0, 1]), void m.uniform4f(g.u_clipBounds, 1, 1, 0, 0);
    const R = b / E, T = -v / E, M = -_ / E, z = y / E, O = w + ce / 2, C = S + de / 2;
    m.uniformMatrix3fv(g.u_clipMatrix, !1, [R / Jt, T / Jt, 0, M / Jt, z / Jt, 0, -R * O - M * C, -T * O - z * C, 1]), m.uniform4fv(g.u_clipBounds, p.bounds);
  })(ot, u), it.stroke.clip = h, r) {
    ot.activeTexture(ot.TEXTURE0), ot.bindTexture(ot.TEXTURE_2D, (function(m) {
      let g = Tl.get(m.key);
      return g || (g = ot.createTexture(), ot.bindTexture(ot.TEXTURE_2D, g), ot.texImage2D(ot.TEXTURE_2D, 0, ot.RGBA, ot.RGBA, ot.UNSIGNED_BYTE, m.image.canvas), ot.texParameteri(ot.TEXTURE_2D, ot.TEXTURE_MIN_FILTER, ot.LINEAR), ot.texParameteri(ot.TEXTURE_2D, ot.TEXTURE_MAG_FILTER, ot.LINEAR), ot.texParameteri(ot.TEXTURE_2D, ot.TEXTURE_WRAP_S, ot.CLAMP_TO_EDGE), ot.texParameteri(ot.TEXTURE_2D, ot.TEXTURE_WRAP_T, ot.CLAMP_TO_EDGE), Tl.set(m.key, g)), g;
    })(n.tip)), ot.uniform1i(u.u_tex, 0), ot.uniformMatrix4fv(u.u_proj, !1, n.projection), ot.uniformMatrix2fv(u.u_tipLinear, !1, n.affine), ot.uniform1i(u.u_rotate, VT[n.param.rotate] ?? 0);
    for (const m of d) Wm(Au, m.first), ot.uniform1i(u.u_groupSteps, m.steps), ot.uniform1i(u.u_stride, m.stride), ot.drawArraysInstanced(ot.TRIANGLES, 0, 6 * m.steps, m.count);
    ot.bindTexture(ot.TEXTURE_2D, null);
  } else {
    ot.uniformMatrix4fv(u.u_matrix, !1, n.projection), ot.uniform4f(u.u_affine, ...n.affine), ot.uniform1f(u.u_sizeScale, n.sizeScale), ot.uniform1f(u.u_density, n.density), ot.uniform1i(u.u_type, XT[n.param.type] ?? 0), ot.uniform1i(u.u_perStep, ku), ot.uniform1i(u.u_affineCircle, n.affineCircle), ot.uniformMatrix2fv(u.u_tipInverse, !1, n.tipInverse), ot.uniform1f(u.u_specks, n.param.type === "marker" ? 1 : 0);
    const m = n.param.type === "marker" ? n.param.nib : null, g = (m?.angle ?? 0) * Math.PI / 180;
    ot.uniform3f(u.u_nib, Math.cos(g), Math.sin(g), m ? Math.min(Math.max(m.thickness ?? 0.25, 0.05), 1) : 1), ot.uniform1ui(u.u_paperSeed, Qm() % 65536), n.param.type === "marker" && (function(p, y) {
      const [v, _, b, w] = y.affine, S = v * w - _ * b, E = y.density;
      if (!S) return ot.uniformMatrix3fv(p.u_paperInverse, !1, [1 / E, 0, 0, 0, 1 / E, 0, 0, 0, 1]), void ot.uniform1f(p.u_paperPx, 1 / E);
      const R = w / S, T = -_ / S, M = -b / S, z = v / S, O = y.translate[0] + y.half[0], C = y.translate[1] + y.half[1];
      ot.uniformMatrix3fv(p.u_paperInverse, !1, [R / E, T / E, 0, M / E, z / E, 0, -R * O - M * C + y.half[0], -T * O - z * C + y.half[1], 1]), ot.uniform1f(p.u_paperPx, 1 / (E * Math.sqrt(Math.abs(S))));
    })(u, n);
    for (const p of d) Wm(Tu, p.first), ot.uniform1i(u.u_groupSteps, p.steps), ot.uniform1i(u.u_stride, p.stride), ot.drawArraysInstanced(ot.POINTS, 0, p.steps * ku, p.count);
  }
  ot.activeTexture(ot.TEXTURE1), ot.bindTexture(ot.TEXTURE_2D, null), ot.activeTexture(ot.TEXTURE0), ot.bindVertexArray(null), Pr(Ct, ot, i), Tt.markDirtyRect(Tt.glMask, (function(m) {
    const [g, p, y, v] = m.affine, [_, b] = m.translate, [w, S] = m.half;
    let E = 1 / 0, R = 1 / 0, T = -1 / 0, M = -1 / 0;
    for (const O of [jr, Xr]) for (const C of [Yr, Vr]) {
      const H = (g * (O - w) + y * (C - S) + _ + w) * m.density, U = (p * (O - w) + v * (C - S) + b + S) * m.density;
      H < E && (E = H), H > T && (T = H), U < R && (R = U), U > M && (M = U);
    }
    const z = Ef * m.scale * m.density + 1;
    return { minX: E - z, minY: R - z, maxX: T + z, maxY: M + z };
  })(n)), Gx(), wf(Ct, ot);
}
Tt.beforeBrushMaskAccess = () => Af(), Lx || (xu = { ensureResources: function(n, i, r, o) {
  return (function(u, c, d, h) {
    return !u.glMask || u.glMask.width !== c || u.glMask.height !== d || typeof u.glMask.pixelDensity == "function" && u.glMask.pixelDensity() !== h;
  })(n, i, r, o) && (n.glMask?.remove && n.glMask.remove(), n.glMask = D1(n, { width: i, height: r, density: o, antialias: !1, depth: !1, stencil: !1 })), n.glMask.dirtyRect ??= null, n.glMask.isDrawn ??= !1, n.glMask;
}, clearMask: function(n, i) {
  n && (i(n), n.isDrawn = !1, n.dirtyRect = null);
}, getCompositeRect: function(n, i, r, o, u) {
  return n ? n.dirtyRect ? i() ? r() : u(o(n.dirtyRect, 2)) : r() : null;
}, getShaderMask: function(n, i) {
  return i;
} }, Lx = !0), it.stroke = { color: null, weight: 1, type: "HB", isActive: !1, opacity: 1, clip: null };
let $a = /* @__PURE__ */ new Map();
const tf = { offset: 0.08, scale: 0.08, warp: 0.06, tilt: 0.06 };
function Nf() {
  return { ...it.stroke };
}
function k1(n) {
  it.stroke = { ...n };
}
function IT(n, i) {
  if (i.spacing !== void 0 && (!Number.isFinite(i.spacing) || i.spacing <= 0)) throw new Error(`Brush "${n}" spacing must be finite and greater than zero.`);
  if (i.type = ["marker", "custom", "image", "spray"].includes(i.type) ? i.type : "default", i.markerTip === void 0 && (i.markerTip = !0), i.noise === void 0 && (i.noise = 0.3), i.noise = Math.max(0, Math.min(1, i.noise)), i.vibration !== void 0 && i.scatter === void 0 && (i.scatter = i.vibration), i.definition !== void 0 && i.sharpness === void 0 && (i.sharpness = i.definition), i.quality !== void 0 && i.grain === void 0 && (i.grain = i.quality), i.pressure = (function(r) {
    if (!r) return r;
    if (typeof r == "function") return { type: "custom", min_max: [0, 1], curve: r, variation: { ...tf } };
    if (typeof r == "object" && !Array.isArray(r)) {
      if (r.type === "custom" || r.mode === "custom") {
        const { mode: o, ...u } = r;
        return { ...u, type: "custom", variation: { ...tf, ...u.variation ?? {} } };
      }
      return r.type === "gaussian" || r.mode === "gaussian" || Array.isArray(r.curve) && Array.isArray(r.min_max) ? { ...r, type: "gaussian", curve: r.curve, min_max: r.min_max } : r;
    }
    if (Array.isArray(r)) {
      const [o, u, c] = r.length === 2 ? [r[0], (r[0] + r[1]) / 2, r[1]] : r, d = Math.min(o, u, c), h = Math.max(o, u, c), m = h - d || 1, [g, p, y] = [(o - d) / m, (u - d) / m, (c - d) / m];
      return { type: "custom", min_max: [d, h], variation: { ...tf }, curve: (v) => v < 0.5 ? g + (p - g) * v * 2 : p + (y - p) * (v - 0.5) * 2 };
    }
  })(i.pressure), i.type === "custom") {
    if (typeof i.tip != "function") throw new Error(`Brush "${n}" is type "custom" but is missing a tip function.`);
    const r = `custom::${n}`;
    (function(h) {
      Tf?.tip?.key === h && Af();
      const m = Tl.get(h);
      m && ot && ot.deleteTexture(m), Tl.delete(h);
    })(r);
    const o = Hx(500, 500);
    o.pixelDensity(1), o.background(255), o.noSmooth(), o.push(), o.translate(250, 250), o.scale(5), o.noStroke(), o.fill(0);
    try {
      i.tip(o);
    } finally {
      o.pop();
    }
    qr.imageToWhite(o);
    let u = 0;
    for (let h = 0; h < 500; h++) for (let m = 0; m < 500; m++) o.pixels[4 * (500 * h + m) + 3] > 2 && (u = Math.max(u, Math.abs(m + 0.5 - 250), Math.abs(h + 0.5 - 250)));
    const c = Math.min(250, Math.ceil(u + 1)), d = Hx(2 * c, 2 * c);
    return d.pixelDensity(1), d.drawingContext.setTransform(1, 0, 0, 1, 0, 0), d.drawingContext.drawImage(o.canvas, 250 - c, 250 - c, 2 * c, 2 * c, 0, 0, 2 * c, 2 * c), i.weight = u > 0 ? 2 * c / 5 : 0, qr.tips.set(r, d), i.tipKey = r, void $a.set(n, { param: i, colors: [], buffers: [] });
  }
  if (i.type === "image") {
    if (!i.image || !i.image.src) throw new Error(`Brush "${n}" is type "image" but is missing params.image.src. Example: image: { src: "./tip.jpg" }`);
    return qr.add(i.image.src), $a.set(n, { param: i, colors: [], buffers: [] }), qr.load();
  }
  $a.set(n, { param: i, colors: [], buffers: [] });
}
function Zx(n) {
  return $a.get(n)?.param ?? null;
}
function GT(n) {
  if (!Number.isFinite(n) || n <= 0) throw new Error("scaleBrushes() factor must be finite and greater than zero.");
  for (const { param: i } of $a.values()) i && (i.weight *= n, i.scatter *= n, i.spacing *= n);
}
function Y4(n) {
  if (!$a.has(n)) throw new Error(`Brush "${n}" not found. Available brushes: ${[...$a.keys()].join(", ")}.`);
  it.stroke.type = n;
}
function X4(n, i, r) {
  Zf(), it.stroke.color = Bl(...arguments), it.stroke.isActive = !0;
}
function V4(n) {
  it.stroke.weight = n;
}
function I1(n, i, r = 1) {
  Y4(n), X4(i), V4(r);
}
function Fx() {
  it.stroke.isActive = !1;
}
let je, Br, yn, ef;
const At = {}, q4 = (n) => ({ model: n, from: 0, to: 0, shape: [0, 0, 0, 0], length: 0, table: null, min: 0, max: 0, minPositive: 0 }), Qx = [{ x: 0, y: 0, heading: 0, turn: 0, start: 0, length: 0, pressure: 1, pressureSlope: 0 }], Vc = { x: 0, y: 0, heading: 0, turn: 0, start: 0, pressure: 1, pressureSlope: 0 }, ZT = q4(1), FT = q4(0);
function k4(n, i, r, o, u, c) {
  if (![n, i, r, o].every(Number.isFinite) || r < 0) throw new Error("Stroke coordinates, direction and length must be finite, with a non-negative length.");
  if (!Number.isFinite(c) || c <= 0) throw new Error("Plot scale must be finite and greater than zero.");
  const d = $a.get(it.stroke.type)?.param.spacing ?? 1, h = Math.round(r * c / d);
  if (!Number.isFinite(d) || d <= 0 || !Number.isFinite(h) || h > 1e7) throw new Error("Stroke spacing must be positive and produce a bounded number of steps.");
  (function() {
    const m = Ml();
    pa = m.a, ya = m.b, Ri = m.c, zi = m.d, im = m.x, lm = m.y, rm = ce / 2, om = de / 2, $n = Math.sqrt(pa * pa + ya * ya);
    const g = pa * pa + ya * ya, p = Ri * Ri + zi * zi, y = pa * Ri + ya * zi;
    if (jc = Math.abs(g - p) > 1e-10 * Math.max(1, g, p) || Math.abs(y) > 1e-10 * Math.max(1, g, p), jc) {
      $n = Math.sqrt((g + p + Math.hypot(g - p, 2 * y)) / 2);
      const v = pa * zi - ya * Ri;
      v ? am.set([$n * zi / v, -$n * ya / v, -$n * Ri / v, $n * pa / v]) : $n = 0;
    }
    Yc = Jt;
  })(), je = new $f(n + ce / 2, i + de / 2), Br = r, yn = u, ef = o, u && u.calcIndex(0);
  try {
    (function() {
      At.seed = 999999 * Ot();
      const { param: m } = $a.get(it.stroke.type) ?? {};
      if (!m) throw new Error(`Brush "${it.stroke.type}" is not registered.`);
      At.p = m;
      const { pressure: g } = m;
      if (At.isCustomPressure = g.type === "custom", At.isCustomPressure) {
        const w = g.variation ?? tf;
        At.offset = Ot(-w.offset, w.offset), At.warp = Ot(-w.warp, w.warp), At.stretch = Ot(1 - w.scale, 1 + w.scale), At.tilt = Ot(-w.tilt, w.tilt);
      } else {
        const w = Ot(-1, 1), S = Ot(1, 1.5);
        At.exponent = 2 * Ot(3, 3.5);
        const E = 1 - g.curve[1] * S;
        At.peak = (0.5 + g.curve[0] * w) * Br, At.halfBefore = 1.2 * E * (Br / 2), At.halfAfter = 0.8 * E * (Br / 2);
      }
      [At.min, At.max] = g.min_max, (function() {
        Je > 0 && ot && Ct.drawingContext !== ot && Af(), B1(), (function() {
          const E = Ct?.glMask;
          E && (E.dirtyRect ??= null, E.isDrawn ??= !1, Tt.glMask = E);
        })();
        const w = Ct.drawingContext, S = !Yx || ot !== w;
        (S || Xx !== ce || Vx !== de) && (nm = new Float32Array([2 / ce, 0, 0, 0, 0, 2 / de, 0, 0, 0, 0, 1, 0, -1, -1, 0, 1]), Xx = ce, Vx = de), S && ((function() {
          if (!ot || ot.isContextLost?.()) return void Tl.clear();
          const E = ot.getParameter(ot.CURRENT_PROGRAM);
          E !== Tu.program && E !== Au.program || ot.useProgram(null);
          for (const R of Tl.values()) ot.deleteTexture(R);
          Tl.clear(), Jr && ot.deleteTexture(Jr), Jr = null, Mf = !0;
          for (const R of [Tu, Au]) R.program && ot.deleteProgram(R.program), R.vao && ot.deleteVertexArray(R.vao), R.program = R.vao = null;
          vl && ot.deleteBuffer(vl), vl = null, Sf = 0;
        })(), ot = w, vl = ot.createBuffer(), ot.bindBuffer(ot.ARRAY_BUFFER, vl), ot.bufferData(ot.ARRAY_BUFFER, kt.byteLength, ot.DYNAMIC_DRAW), Sf = kt.byteLength, qx(Tu, `#version 300 es
#define GLSLIFY 1
in vec4 a_path;in vec4 a_steps;in vec4 a_press;in vec4 a_shape;in vec4 a_plot;in vec4 a_misc;in uint a_seed;in vec4 a_brush;uniform mat4 u_matrix;uniform vec4 u_affine;uniform vec2 u_translate;uniform vec2 u_half;uniform float u_sizeScale;uniform float u_density;uniform int u_type;uniform int u_perStep;uniform int u_groupSteps;uniform int u_stride;uniform vec3 u_nib;uniform sampler2D u_pressureTable;out float v_alpha;out float v_rest;out vec2 v_dir;flat out uint v_seed;uint pcg(uint v){uint state=v*747796405u+2891336453u;uint word=((state>>((state>>28u)+4u))^ state)*277803737u;return(word>>22u)^ word;}float rand(inout uint s){s=pcg(s);return float(s>>8u)*(1.0/16777216.0);}float gauss(inout uint s){float u1=1.0-rand(s);float u2=rand(s);return sqrt(-2.0*log(u1))*cos(6.283185307179586*u2);}void cull(){gl_Position=vec4(2.0,2.0,2.0,1.0);gl_PointSize=0.0;v_alpha=0.0;v_rest=0.0;v_seed=0u;}vec2 pathAt(vec4 path,float turn,float s,out vec2 dir){if(turn==0.0){dir=path.zw;return path.xy+s*vec2(path.z,-path.w);}float half_turn=0.5*turn*s;float c=cos(half_turn),sn=sin(half_turn);float chord=abs(half_turn)<1e-3 ? 1.0-half_turn*half_turn/6.0 : sn/half_turn;vec2 chordDir=vec2(path.z*c-path.w*sn,path.w*c+path.z*sn);dir=vec2(chordDir.x*c-chordDir.y*sn,chordDir.y*c+chordDir.x*sn);return path.xy+s*chord*vec2(chordDir.x,-chordDir.y);}float strokePressure(vec4 press,vec4 shape,vec4 plot,float j,float count,float c,float s,sampler2D table){if(press.z==0.0)return mix(press.x,press.y,j/count);float v;if(press.z==1.0){float d=c-shape.x;float halfWidth=d<0.0 ? shape.y : shape.z;v=1.0/(1.0+pow(max(abs(d/halfWidth),1e-20),shape.w));}else{float t=c/plot.z;float x=clamp(0.5+(t-0.5+shape.x)*shape.y,0.0,1.0)*256.0;int i=min(int(x),255);int row=int(press.w);float curve=mix(texelFetch(table,ivec2(i,row),0).r,texelFetch(table,ivec2(i+1,row),0).r,x-float(i));v=curve+shape.z+shape.w*(t-0.5);}float p=mix(press.x,press.y,v);if(press.z==2.0)p=clamp(p,min(press.x,press.y),max(press.x,press.y));return p*(plot.x+plot.y*s);}void main(){int slot=gl_VertexID % u_groupSteps;int dot=gl_VertexID/u_groupSteps;int step=slot*u_stride % u_groupSteps;float j=float(step);float count=a_steps.z;if(j>=count){cull();return;}float along=a_steps.x+j*a_steps.y;float fromStart=a_steps.w+j*a_steps.y;float p=strokePressure(a_press,a_shape,a_plot,j,count,fromStart,along,u_pressureTable);if(p<=0.0){cull();return;}vec2 dir;vec2 point=pathAt(a_path,a_misc.y,along,dir);float weight=a_brush.x,scatter=a_brush.y,sharpness=a_brush.z,grain=a_brush.w;float sw=a_misc.w;float alpha=a_plot.w;uint s=pcg(a_seed ^ pcg(uint(a_misc.x)+uint(step)));vec2 offset;float diameter;if(u_type==1){if(float(dot)>=ceil(grain/p)){cull();return;}float vibration=sw*scatter*p+sw*gauss(s)*scatter/3.0;diameter=weight*(0.9+0.2*rand(s));uint d=pcg(s ^(uint(dot)*2654435769u+1u));float r=(0.9+0.2*rand(d))*vibration;float rx=r*(rand(d)*2.0-1.0);float ry=(rand(d)*2.0-1.0)*sqrt(max(0.0,r*r-rx*rx));offset=vec2(rx,ry);}else if(u_type==2){float vibration=sw*scatter;offset=vibration*vec2(rand(s)*2.0-1.0,rand(s)*2.0-1.0);vec2 axis=u_nib.xy;vec2 across=vec2(-axis.y,axis.x);offset=axis*(offset.x*axis.x+offset.y*axis.y)+across*(offset.x*across.x+offset.y*across.y)*u_nib.z;diameter=sw*weight*p;alpha*=max(0.8,p)*(0.9+0.2*rand(s));}else{if(rand(s)>=grain*p){cull();return;}float vibration=sw*scatter*(sharpness+(1.0-sharpness)*gauss(s)/p);float perp=vibration*(rand(s)*2.0-1.0);float lengthwise=0.3*vibration*(rand(s)*2.0-1.0);offset=vec2(perp*dir.y+lengthwise*dir.x,perp*dir.x-lengthwise*dir.y);diameter=p*p*weight*(0.85+0.3*rand(s))*sw;alpha*=max(0.9,p)*(0.75+0.35*rand(s));}if(diameter<=0.0){cull();return;}vec2 local=point+offset-u_half;vec2 screen=vec2(u_affine.x*local.x+u_affine.z*local.y,u_affine.y*local.x+u_affine.w*local.y)+u_translate+u_half;float footprint=max(u_sizeScale*diameter,0.5*u_density);float raster=max(footprint,1.0);float coverage=(footprint*footprint)/(raster*raster);if(u_type==1)coverage=1.0;gl_Position=u_matrix*vec4(screen,0.0,1.0);gl_PointSize=raster;v_alpha=alpha/255.0*coverage;v_rest=(u_type==2&&a_steps.y==0.0)? 1.0 : 0.0;v_seed=pcg(s ^ 0x9e3779b9u);vec2 travel=vec2(dir.x,-dir.y);v_dir=normalize(travel+1e-6);}`, `#version 300 es
precision highp float;
#define GLSLIFY 1
in float v_alpha;in float v_rest;in vec2 v_dir;flat in uint v_seed;out vec4 outColor;uniform vec4 u_color;uniform bool u_affineCircle;uniform mat2 u_tipInverse;uniform vec3 u_nib;uniform float u_specks;uniform uint u_paperSeed;uniform float u_density;uniform mat3 u_paperInverse;uniform float u_paperPx;uniform bool u_clipEnabled;uniform mat3 u_clipMatrix;uniform vec4 u_clipBounds;uint pcg(uint v){uint state=v*747796405u+2891336453u;uint word=((state>>((state>>28u)+4u))^ state)*277803737u;return(word>>22u)^ word;}float cellHash(ivec2 c,uint s){return float(pcg(uint(c.x)*1597334677u ^ pcg(uint(c.y)^ s))>>8)*(1.0/16777216.0);}float paperSpeck(){const float CELL=2.0;vec2 q=(u_paperInverse*vec3(gl_FragCoord.xy,1.0)).xy/CELL;ivec2 id=ivec2(floor(q));if(cellHash(id,u_paperSeed+21u)>0.08)return 0.0;vec2 centre=vec2(id)+0.3+0.4*vec2(cellHash(id,u_paperSeed+22u),cellHash(id,u_paperSeed+23u));float size=cellHash(id,u_paperSeed+24u);float radius=mix(0.25,0.7,size*size);float stretch=mix(1.2,2.8,cellHash(id,u_paperSeed+26u));float depth=pow(cellHash(id,u_paperSeed+25u),2.0);vec2 rel=(q-centre)*CELL;vec2 dir=v_dir;float d=length(vec2(dot(rel,dir)/stretch,dot(rel,vec2(-dir.y,dir.x))));float core=1.0-smoothstep(0.0,radius+0.7*u_paperPx,d);float shrink=1.0/(u_paperPx*u_density);float fade=smoothstep(0.5,1.0,max(2.0*radius/u_paperPx,shrink));return core*core*mix(0.15,1.0,depth)*fade;}void main(){if(u_clipEnabled){vec2 p=(u_clipMatrix*vec3(gl_FragCoord.xy,1.0)).xy;if(p.x<u_clipBounds.x||p.y<u_clipBounds.y||p.x>u_clipBounds.z||p.y>u_clipBounds.w)discard;}vec2 v=gl_PointCoord-vec2(0.5);if(u_affineCircle)v=u_tipInverse*vec2(v.x,-v.y);float f=length(v);if(u_nib.z<1.0){vec2 n=vec2(u_nib.x*v.x+u_nib.y*v.y,-u_nib.y*v.x+u_nib.x*v.y);float half_t=0.5*u_nib.z;f=length(vec2(max(abs(n.x)-(0.5-half_t),0.0),n.y))-half_t+0.5;}float a=fwidth(f);f=1.0-smoothstep(0.5-a,0.5+a,f);if(f<0.01){discard;}float dome=clamp(1.0-dot(v,v)*4.0,0.0,1.0);float extra=u_specks>0.0 ? v_alpha*f*(3.0*v_rest*dome*dome+1.4*paperSpeck()): 0.0;if(extra>0.0){uint h=pcg(v_seed ^(uint(gl_FragCoord.x)*73856093u)^(uint(gl_FragCoord.y)*19349663u));float e=extra*255.0;extra=(floor(e)+step(float(h>>8)*(1.0/16777216.0),fract(e)))/255.0;}outColor=vec4(extra,0.0,0.0,v_alpha*f);}`, ["u_matrix", "u_affine", "u_translate", "u_half", "u_sizeScale", "u_density", "u_type", "u_perStep", "u_pressureTable", "u_groupSteps", "u_stride", "u_color", "u_affineCircle", "u_tipInverse", "u_specks", "u_paperSeed", "u_paperInverse", "u_paperPx", "u_nib", ...Ux]), qx(Au, `#version 300 es
#define GLSLIFY 1
in vec4 a_path;in vec4 a_steps;in vec4 a_press;in vec4 a_shape;in vec4 a_plot;in vec4 a_misc;in uint a_seed;in vec4 a_brush;uniform mat4 u_proj;uniform mat2 u_tipLinear;uniform vec2 u_translate;uniform vec2 u_half;uniform int u_rotate;uniform int u_groupSteps;uniform int u_stride;uniform sampler2D u_pressureTable;out vec2 v_uv;out float v_alpha;uint pcg(uint v){uint state=v*747796405u+2891336453u;uint word=((state>>((state>>28u)+4u))^ state)*277803737u;return(word>>22u)^ word;}float rand(inout uint s){s=pcg(s);return float(s>>8u)*(1.0/16777216.0);}vec2 pathAt(vec4 path,float turn,float s,out vec2 dir){if(turn==0.0){dir=path.zw;return path.xy+s*vec2(path.z,-path.w);}float half_turn=0.5*turn*s;float c=cos(half_turn),sn=sin(half_turn);float chord=abs(half_turn)<1e-3 ? 1.0-half_turn*half_turn/6.0 : sn/half_turn;vec2 chordDir=vec2(path.z*c-path.w*sn,path.w*c+path.z*sn);dir=vec2(chordDir.x*c-chordDir.y*sn,chordDir.y*c+chordDir.x*sn);return path.xy+s*chord*vec2(chordDir.x,-chordDir.y);}float strokePressure(vec4 press,vec4 shape,vec4 plot,float j,float count,float c,float s,sampler2D table){if(press.z==0.0)return mix(press.x,press.y,j/count);float v;if(press.z==1.0){float d=c-shape.x;float halfWidth=d<0.0 ? shape.y : shape.z;v=1.0/(1.0+pow(max(abs(d/halfWidth),1e-20),shape.w));}else{float t=c/plot.z;float x=clamp(0.5+(t-0.5+shape.x)*shape.y,0.0,1.0)*256.0;int i=min(int(x),255);int row=int(press.w);float curve=mix(texelFetch(table,ivec2(i,row),0).r,texelFetch(table,ivec2(i+1,row),0).r,x-float(i));v=curve+shape.z+shape.w*(t-0.5);}float p=mix(press.x,press.y,v);if(press.z==2.0)p=clamp(p,min(press.x,press.y),max(press.x,press.y));return p*(plot.x+plot.y*s);}const int CORNERS[6]=int[6](0,1,2,2,1,3);void main(){int slot=gl_VertexID/6;int step=slot*u_stride % u_groupSteps;float j=float(step);float count=a_steps.z;float along=a_steps.x+j*a_steps.y;float fromStart=a_steps.w+j*a_steps.y;float p=j<count? strokePressure(a_press,a_shape,a_plot,j,count,fromStart,along,u_pressureTable): 0.0;float size=a_brush.x*a_misc.w*p;if(size<=0.0){gl_Position=vec4(2.0,2.0,2.0,1.0);v_uv=vec2(0.0);v_alpha=0.0;return;}uint s=pcg(a_seed ^ pcg(uint(a_misc.x)+uint(step)));float vibration=a_misc.w*a_brush.y;vec2 offset=vibration*vec2(rand(s)*2.0-1.0,rand(s)*2.0-1.0);float angle=u_rotate==1 ? floor(rand(s)*360.0)*0.017453292519943295: u_rotate==2 ? a_misc.z-a_misc.y*along: 0.0;float alpha=a_plot.w*max(0.8,p)*(0.9+0.2*rand(s));vec2 heading;vec2 local=pathAt(a_path,a_misc.y,along,heading)+offset-u_half;vec2 centre=u_tipLinear*local+u_translate+u_half;int index=CORNERS[gl_VertexID-slot*6];vec2 corner=vec2(float(index&1)*2.0-1.0,float(index>>1)*2.0-1.0);float c=cos(angle),sn=sin(angle);vec2 rotated=vec2(c*corner.x-sn*corner.y,sn*corner.x+c*corner.y);gl_Position=u_proj*vec4(centre+u_tipLinear*(rotated*size*0.5),0.0,1.0);v_uv=corner*0.5+0.5;v_alpha=alpha/255.0;}`, `#version 300 es
precision highp float;
#define GLSLIFY 1
in vec2 v_uv;in float v_alpha;uniform sampler2D u_tex;uniform vec4 u_color;out vec4 outColor;uniform bool u_clipEnabled;uniform mat3 u_clipMatrix;uniform vec4 u_clipBounds;void main(){if(u_clipEnabled){vec2 p=(u_clipMatrix*vec3(gl_FragCoord.xy,1.0)).xy;if(p.x<u_clipBounds.x||p.y<u_clipBounds.y||p.x>u_clipBounds.z||p.y>u_clipBounds.w)discard;}float inkAlpha=texture(u_tex,v_uv).a;if(inkAlpha<0.01)discard;outColor=vec4(0.0,0.0,0.0,inkAlpha*v_alpha);}`, ["u_proj", "u_tipLinear", "u_translate", "u_half", "u_rotate", "u_color", "u_tex", "u_pressureTable", "u_groupSteps", "u_stride", ...Ux]), Yx = !0);
      })();
      const p = Tt.isBrush !== !0;
      Tt.isBrush = !0, p && (Tt.justChanged = !0), Tt.blend(it.stroke.color);
      const y = (function() {
        const w = At.p.type;
        return w === "default" || w === "spray" ? At.p.opacity : At.p.opacity / Math.min(it.stroke.weight, 1.3);
      })(), v = 0.1 * (At.p.noise ?? 0);
      At.alpha = v > 0 ? Math.max(0, y * (1 + H4(0, v))) : y;
      const _ = m.type === "image" ? m.image.src : m.type === "custom" ? m.tipKey : null;
      var b;
      (function(w, S, E, R = null) {
        const T = it.stroke.color._array;
        Je > 0 && !(function(M, z, O, C) {
          if (!M) return !1;
          const H = M.gl === ot && M.mask === Tt.glMask && M.projection === nm && M.clip === it.stroke.clip, U = kx(M.color, C), j = M.affine[0] === pa && M.affine[1] === ya && M.affine[2] === Ri && M.affine[3] === zi && M.translate[0] === im && M.translate[1] === lm && M.half[0] === rm && M.half[1] === om && M.density === Yc && M.scale === $n && M.affineCircle === jc && kx(M.tipInverse, am), X = M.param, K = X.type === z.type && M.tip?.key === O?.key && X.rotate === z.rotate && X.nib?.angle === z.nib?.angle && X.nib?.thickness === z.nib?.thickness;
          return H && U && j && K;
        })(Tf, E, R, T) && Af(), Je === 0 && (Tf = { gl: ot, mask: Tt.glMask, tip: R, projection: nm, color: [...T], clip: it.stroke.clip, affine: [pa, ya, Ri, zi], translate: [im, lm], half: [rm, om], scale: $n, sizeScale: Yc * $n, density: Yc, affineCircle: jc, tipInverse: new Float32Array(am), param: E }), en.seed = Math.floor(4294.967 * w) >>> 0, en.alpha = S, en.hash = 0, en.start = Je, en.param = E, en.weight = it.stroke.weight;
      })(At.seed, At.alpha, m, _ ? { key: _, image: qr.tips.get(_) } : null), _ && (b = (function() {
        const w = Math.max(1, At.max ?? 1), S = it.stroke.weight * At.p.scatter, E = it.stroke.weight * At.p.weight * w;
        return Math.max(8, 1.5 * S + 0.75 * E);
      })(), en.overscan = b);
    })(), $x(), (function(m, g, p) {
      const y = m * g;
      let v = Qx;
      if (it.field.isActive) v = (function(S, E, R) {
        const T = Math.max(1, Math.min(40, Math.round(4 / E))), M = () => yn ? yn.pressure(je.plotted) : 1, z = [];
        let O = M();
        for (let C = 0; C < S; C += T) {
          const H = E * Math.min(T, S - C), U = je.x, j = je.y;
          if (yn) {
            const K = yn.angle(je.plotted + H / R / 2);
            je.plotTo(yn, H, H, R, K);
          } else je._moveToDegrees(ef, H, H);
          const X = M();
          z.push({ x: U, y: j, heading: Math.atan2(j - je.y, je.x - U), turn: 0, start: C * E, length: H, pressure: O, pressureSlope: (X - O) / H }), O = X;
        }
        return z;
      })(m, g, p);
      else if (yn) v = yn.pieces(je.x, je.y, p);
      else {
        const S = Qx[0];
        S.x = je.x, S.y = je.y, S.heading = ef * Math.PI / 180, S.length = y;
      }
      if (v.length === 0) return;
      const _ = (function(S, E, R) {
        const T = ZT, M = T.shape;
        return T.from = At.min, T.to = At.max, T.length = Br * S, At.isCustomPressure ? (T.model = 2, M[0] = At.warp, M[1] = At.stretch, M[2] = At.offset, M[3] = At.tilt, T.table = At.p.pressure.table ??= (function(z) {
          const O = new Float32Array(Mu);
          for (let C = 0; C < Mu; C++) O[C] = z(C / 256);
          return O;
        })(At.p.pressure.curve)) : (T.model = 1, M[0] = At.peak * S, M[1] = At.halfBefore * S, M[2] = At.halfAfter * S, M[3] = At.exponent, T.table = null), (function(z, O) {
          let C = 1 / 0, H = -1 / 0, U = 1 / 0;
          const j = (X) => {
            X < C && (C = X), X > H && (H = X), X > 0 && X < U && (U = X);
          };
          if (At.isCustomPressure) for (let X = 0; X <= 32; X++) j(bu(O * X / 32));
          else j(bu(0)), j(bu(O)), At.peak > 0 && At.peak < O && j(bu(At.peak));
          if (yn) {
            let X = 1 / 0, K = -1 / 0, P = 1 / 0;
            for (const D of yn.pres) D < X && (X = D), D > K && (K = D), D > 0 && D < P && (P = D);
            C *= X, H *= K, U *= P;
          }
          if (!Number.isFinite(C) || !Number.isFinite(H)) throw new Error("Brush pressure must be finite.");
          z.min = C, z.max = H, z.minPositive = U;
        })(T, (E - 1) * R / S), T;
      })(p, m, g), b = (S) => Math.ceil(S / g - 1e-6);
      for (let S = 0; S < v.length; S++) {
        const E = v[S], R = b(E.start);
        j4(E, R, (S === v.length - 1 ? m : Math.min(m, b(E.start + E.length))) - R, g, _);
      }
      const w = v[v.length - 1];
      [je.x, je.y] = q1(w, y - w.start), je.plotted = y / p;
    })(h, d, c), $x();
  } catch (m) {
    throw Je = Math.min(Je, en.start), m;
  }
}
function bu(n) {
  return At.isCustomPressure ? (function(i) {
    const r = i / Br, o = Math.max(0, Math.min(1, 0.5 + (r - 0.5 + At.warp) * At.stretch));
    return Hl(At.p.pressure.curve(o) + At.offset + At.tilt * (r - 0.5), 0, 1, At.min, At.max, !0);
  })(n) : (function(i) {
    const r = i - At.peak, o = i < At.peak ? At.halfBefore : At.halfAfter;
    return Hl(1 / (1 + Math.pow(Math.abs(r / o), At.exponent)), 0, 1, At.min, At.max);
  })(n);
}
function $x() {
  if (At.p.markerTip === !1) return;
  const n = At.p.type === "marker";
  if (!n && At.p.type !== "custom" && At.p.type !== "image") return;
  const i = je.plotted, r = bu(i) * (yn ? yn.pressure(i) : 1);
  if (!Number.isFinite(r)) throw new Error("Brush pressure must be finite.");
  const o = n ? 9 : 4;
  Vc.x = je.x, Vc.y = je.y, Vc.heading = (yn ? yn.angle(i) : ef) * Math.PI / 180;
  const u = FT;
  u.from = u.min = u.minPositive = n ? 0.85 * r : 0.1 * r, u.to = u.max = n ? 1.15 * r : 0.1 * r * (o + 1), j4(Vc, 0, o, 0, u, n ? 8 : 2);
}
function QT() {
  if (!it.stroke.isActive || !it.stroke.color) throw new Error("No brush or color set. Call brush.set('brushName', color) before drawing.");
}
function I4(n, i, r, o) {
  QT(), ho();
  const u = X1(n, i, r, o);
  u != 0 && k4(n, i, u, Vu(n, i, r, o), null, 1);
}
const $T = ["weight", "scatter", "sharpness", "grain", "opacity", "spacing", "pressure", "type", "tip", "rotate", "markerTip", "noise"], KT = [["pen", [0.3, 0.15, 0.9, 0.7, 150, 0.1, { curve: [0.15, 0.2], min_max: [1.2, 1] }]], ["rotring", [0.15, 0.05, 0.7, 0.9, 210, 0.1, { curve: [0.35, 0.2], min_max: [1.3, 1] }]], ["2B", [0.3, 0.75, 0.45, 0.8, 180, 0.1, { curve: [0.1, 0.3], min_max: [1.1, 0.9] }]], ["HB", [0.3, 0.6, 0.3, 0.7, 170, 0.1, { curve: [0.15, 0.2], min_max: [1.1, 0.9] }]], ["2H", [0.2, 0.6, 0.3, 0.75, 120, 0.1, { curve: [0.15, 0.2], min_max: [1.1, 0.9] }]], ["cpencil", [0.35, 0.55, 0.8, 0.7, 75, 0.1, { curve: [0.15, 0.2], min_max: [0.95, 1.1] }]], ["pastel", [0.7, 5, 0.91, 1, 30, 0.085 / 3, { mode: "gaussian", curve: [0.4, 0.05], min_max: [1.09, 0.93] }, "default", void 0, "natural", !0, 1]], ["crayon", [0.33, 1.9, 0.75, 2, 159, 0.07, [1.1, 0.9], "default", void 0, "natural", !0, 1]], ["charcoal", [0.35, 1.5, 0.68, 2, 120, 0.03, { curve: [0.15, 0.4], min_max: [1.1, 0.95] }]], ["spray", [0.2, 6, 15, 40, 90, 0.5, { curve: [0.2, 0.35], min_max: [0.7, 1] }, "spray"]], ["marker", [2, 0.2, null, null, 1, 0.03, { curve: [0.35, 0.25], min_max: [1.2, 0.85] }, "marker"]]];
for (let n of KT) {
  let i = {};
  for (let r = 0; r < n[1].length; r++) i[$T[r]] = n[1][r];
  IT(n[0], i);
}
ji.prototype.draw = function(n = !1, i, r) {
  let o = Nf();
  try {
    if (n && I1(n, i, r), it.stroke.isActive) for (let u of this.sides) I4(u[0].x, u[0].y, u[1].x, u[1].y);
  } finally {
    k1(o);
  }
  return this;
}, Ll.prototype.draw = function(n, i, r) {
  return Nf().isActive && (this.origin && (n = this.origin[0], i = this.origin[1], r = 1), ho(), k4(n, i, this.length, 0, this, r)), this;
};
const qr = { tips: /* @__PURE__ */ new Map(), add(n) {
  this.tips.has(n) || this.tips.set(n, !1);
}, imageToWhite(n) {
  n.loadPixels();
  for (let i = 0; i < 4 * n.width * n.height; i += 4) {
    let r = (n.pixels[i] + n.pixels[i + 1] + n.pixels[i + 2]) / 3;
    n.pixels[i] = n.pixels[i + 1] = n.pixels[i + 2] = 255, n.pixels[i + 3] = (255 - r) * (n.pixels[i + 3] / 255);
  }
  n.updatePixels();
}, async load() {
  const n = [...this.tips.keys()].filter((i) => !this.tips.get(i));
  await Promise.all(n.map((i) => ((r, o) => bf.loadImageTip(r, o))(i, qr.imageToWhite).then((r) => {
    this.tips.set(i, r);
  }).catch((r) => {
    throw this.tips.get(i) || this.tips.delete(i), r;
  })));
} };
function t1() {
  return { ...it.hatch };
}
function G4(n) {
  it.hatch = { ...n };
}
function Z4(n = 5, i = 45, r = { rand: !1, continuous: !1, gradient: !1 }) {
  if (!Number.isFinite(n) || n <= 0) throw new Error("hatch() distance must be finite and greater than zero.");
  if (!Number.isFinite(i)) throw new Error("hatch() angle must be finite.");
  let o = it.hatch;
  o.isActive = !0, o.dist = n, o.angle = so(i), o.options = r;
}
it.hatch = { isActive: !1, dist: 5, angle: 45, options: {}, hBrush: !1 };
let hu = new Float64Array(256), Di = new Float64Array(256), mu = new Float64Array(512), um = new Float64Array(512), sm = new Float64Array(512), cm = new Float64Array(512), fm = new Int8Array(512), gu = new Float64Array(512), dm = new Int32Array(512), qc = new Int32Array(512);
function PT(n, i, r, o, u) {
  const c = (function(d, h, m, g, p = "evenodd") {
    Array.isArray(d) || (d = [d]);
    const y = h * Math.PI / 180, v = Math.cos(y), _ = Math.sin(y), b = d.map((D) => D.a ?? D);
    let w = 0;
    for (const D of b) w += D.length;
    if (w === 0) return [];
    hu.length < w && (hu = new Float64Array(2 * w), Di = new Float64Array(2 * w));
    let S = 1 / 0, E = -1 / 0, R = 0, T = 0;
    mu.length < w && (mu = new Float64Array(2 * w), um = new Float64Array(2 * w), sm = new Float64Array(2 * w), cm = new Float64Array(2 * w), fm = new Int8Array(2 * w), gu = new Float64Array(2 * w), dm = new Int32Array(2 * w), qc = new Int32Array(2 * w));
    for (const D of b) {
      const q = D.length, L = T;
      for (let V = 0; V < q; V++) {
        const k = D[V][0], Z = D[V][1];
        hu[T] = k * v - Z * _, Di[T] = k * _ + Z * v, Di[T] < S && (S = Di[T]), Di[T] > E && (E = Di[T]), T++;
      }
      for (let V = 0; V < q; V++) {
        const k = L + V, Z = L + (V + 1 < q ? V + 1 : 0), W = Di[k], st = Di[Z];
        W !== st && (mu[R] = hu[k], um[R] = W, sm[R] = hu[Z], cm[R] = st, fm[R] = W < st ? 1 : -1, gu[R] = W < st ? W : st, dm[R] = R, R++);
      }
    }
    const M = dm.subarray(0, R).sort((D, q) => gu[D] - gu[q]);
    let z = 0, O = 0;
    const C = [], H = [], U = p === "nonzero" ? (D) => D !== 0 : (D) => !!(1 & D);
    let j = S + 0.5 * m, X = m;
    const K = g !== 1;
    let P = 0;
    for (; j < E; ) {
      if (++P > 1e6 || !(j + X > j)) throw new Error("Hatch spacing is too small to advance safely.");
      for (; z < R && gu[M[z]] <= j; ) qc[O++] = M[z++];
      H.length = 0;
      let D = 0;
      for (let V = 0; V < O; V++) {
        const k = qc[V], Z = um[k], W = cm[k];
        (Z > W ? Z : W) <= j || (qc[D++] = k, H.push({ x: mu[k] + (j - Z) / (W - Z) * (sm[k] - mu[k]), dir: fm[k], i: k }));
      }
      O = D, H.sort((V, k) => V.x - k.x || V.i - k.i);
      let q = 0, L = 0;
      for (const V of H) {
        const k = U(q);
        q += V.dir, !k && U(q) ? L = V.x : k && !U(q) && C.push({ scanY: j, x1: L * v + j * _, y1: -L * _ + j * v, x2: V.x * v + j * _, y2: -V.x * _ + j * v });
      }
      j += X, K && (X *= g);
    }
    return C;
  })(n, r, i, o, u);
  return c.sort((d, h) => d.scanY === h.scanY ? d.x1 - h.x1 : d.scanY - h.scanY), c;
}
function F4(n, i = "evenodd") {
  const { dist: r, options: o, segs: u } = (function(h, m) {
    const g = it.hatch.dist, p = (it.hatch.angle % 180 + 180) % 180, y = it.hatch.options;
    return { dist: g, options: y, segs: PT(h, g, p, y.gradient ? Hl(y.gradient, 0, 1, 1, 1.1, !0) : 1, m) };
  })(n, i), c = o.rand || 0, d = [];
  for (let h = 0; h < u.length; h++) {
    const m = u[h];
    let g = m.x1, p = m.y1, y = m.x2, v = m.y2;
    c && (g += 2 * c * r * Ot(-1, 1), p += 2 * c * r * Ot(-1, 1), y += 2 * c * r * Ot(-1, 1), v += 2 * c * r * Ot(-1, 1));
    const _ = o.continuous && h % 2 == 1 ? { x1: y, y1: v, x2: g, y2: p, scanY: m.scanY, isConnector: !1 } : { x1: g, y1: p, x2: y, y2: v, scanY: m.scanY, isConnector: !1 };
    if (d.push(_), h > 0 && o.continuous) {
      const b = d[d.length - 2];
      d.push({ x1: b.x2, y1: b.y2, x2: _.x1, y2: _.y1, scanY: m.scanY, isConnector: !0 });
    }
  }
  return d;
}
function JT(n) {
  return "evenodd";
}
function WT(n, i) {
  (function(r, o, u) {
    const c = F4(r, u);
    c.length !== 0 && (function() {
      const d = Nf();
      try {
        const h = it.hatch.hBrush;
        h && (Y4(h.brush), X4(h.color)), (() => {
          for (let m = 0; m < c.length; m++) {
            const g = c[m];
            o(g.x1, g.y1, g.x2, g.y2, m, c);
          }
        })();
      } finally {
        k1(d);
      }
    })();
  })(n, (r, o, u, c) => {
    it.hatch.hBrush && V4(it.hatch.hBrush.weight * Ot(0.9, 1.1)), I4(r, o, u, c);
  }, JT());
}
function e1(n, i, r) {
  return new ji(n.vertices.map((o) => [o.x + i, o.y + r]));
}
function Kx(n, i, r) {
  return n.map((o) => e1(o, i, r));
}
function Q4(n) {
  const i = Array.isArray(n) ? n : [n];
  let r = 1 / 0, o = 1 / 0, u = -1 / 0, c = -1 / 0;
  for (const d of i) for (const [h, m] of d?.a ?? []) h < r && (r = h), m < o && (o = m), h > u && (u = h), m > c && (c = m);
  return { minX: r, minY: o, maxX: u, maxY: c, cx: (r + u) / 2, cy: (o + c) / 2, size: Math.hypot(u - r, c - o) };
}
function tA(n, i, r, o, u) {
  const c = (i + o) / 2, d = (r + u) / 2, h = o - i, m = u - r, g = Math.hypot(h, m);
  if (!g) return null;
  const p = -m / g, y = h / g, v = (n.x - c) * p + (n.y - d) * y;
  return { x: c + p * v, y: d + y * v };
}
function eA(n, i, r, o, u, c, d) {
  if (!Array.isArray(n)) return r;
  const h = (o + c) / 2, m = (u + d) / 2, g = Math.hypot(c - o, d - u), p = Math.max(i, g, 1), y = 0.08 + 0.18 * (1 - Math.min(1, g / (0.42 * p)));
  return { x: r.x + (h - r.x) * y, y: r.y + (m - r.y) * y };
}
ji.prototype.hatch = function(n = !1, i, r) {
  let o = t1();
  try {
    n !== !1 && Z4(n, i, r), it.hatch.isActive && WT(this);
  } finally {
    G4(o);
  }
  return this;
}, Ll.prototype.hatch = function(n, i, r) {
  t1().isActive && (this.origin && (n = this.origin[0], i = this.origin[1], r = 1), this.pol = this.genPol(n, i, r, 0.3), this.pol.hatch());
}, it.mass = { isActive: !1, brush: null, color: null, options: {} };
let Cf = "evenodd";
function nA(n, i, r) {
  let o = 0;
  for (let u = 0, c = n.length - 1; u < n.length; c = u++) {
    const d = n[u][0], h = n[u][1], m = n[c][0], g = n[c][1];
    h > r != g > r && i < (m - d) * (r - h) / (g - h || Number.EPSILON) + d && (o += g > h ? 1 : -1);
  }
  return o;
}
function n1(n, i, r) {
  let o = 0;
  for (const u of Array.isArray(n) ? n : [n]) o += nA(u.a, i, r);
  return Cf === "nonzero" ? o !== 0 : !!(1 & o);
}
function aA(n, i, r, o, u, c, d) {
  const h = c(o), m = (h + ((c(u) - h) % 360 + 360) % 360 * d) * Math.PI / 180;
  return { x: n + r * Math.cos(m), y: i - r * Math.sin(m) };
}
function Px(n, i, r, o, u, c, d) {
  for (const h of [0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875]) {
    const m = aA(i, r, o, u, c, d, h);
    if (!n1(n, m.x, m.y)) return !1;
  }
  return !0;
}
function iA(n, i, r, o, u, c, d, h, m, g) {
  const p = (function(b, w, S, E, R, T, M) {
    let z = Vu(b, w, S, E), O = Vu(b, w, R, T);
    return ((O - z) % 360 + 360) % 360 > 180 && ([z, O] = [O, z]), [M(z), M(O)];
  })(i, r, u, c, d, h, m), y = [p[1], p[0]], v = Px(n, i, r, o, p[0], p[1], g), _ = Px(n, i, r, o, y[0], y[1], g);
  return v && !_ ? p : _ && !v ? y : v ? p : _ ? y : null;
}
function lA(n) {
  const i = ne(0.35, 0.65), r = n.x1 + (n.x2 - n.x1) * i, o = n.y1 + (n.y2 - n.y1) * i, u = n.x2 - n.x1, c = n.y2 - n.y1, d = Math.hypot(u, c) || 1, h = ne(0.04, 0.1) * d, m = u / d * h * 0.5, g = c / d * h * 0.5;
  return [{ x1: n.x1, y1: n.y1, x2: r - m, y2: o - g }, { x1: r + m, y1: o + g, x2: n.x2, y2: n.y2 }];
}
function rA(n, i, r, o) {
  const u = Q4(n), c = (function(d, h) {
    const m = d.size * ne(0.6, 1.4), [g, p] = h;
    return { x: d.cx + g * m, y: d.cy + p * m };
  })(u, i);
  for (const d of F4(n, Cf)) {
    const h = !d.isConnector && ne() < 0.35 ? lA(d) : [d];
    for (const m of h) {
      const g = tA(c, m.x1, m.y1, m.x2, m.y2), p = g ? eA(n, u.size, g, m.x1, m.y1, m.x2, m.y2) : null;
      if (!p) continue;
      const y = X1(p.x, p.y, m.x1, m.y1);
      if (!y) continue;
      const v = iA(n, p.x, p.y, y, m.x1, m.y1, m.x2, m.y2, r, o);
      if (!v) continue;
      const [_, b] = v;
      YT(p.x, p.y, y, _, b);
    }
  }
}
function oA(n, i, r) {
  const o = Array.isArray(n) ? n.map((h) => h.a) : [n.a];
  let u = 0, c = 0, d = 1 / 0;
  for (const h of o) for (let m = 0, g = h.length - 1; m < h.length; g = m++) {
    const [p, y] = h[g], [v, _] = h[m], b = v - p, w = _ - y, S = b * b + w * w;
    if (!S) continue;
    const E = Math.max(0, Math.min(1, ((i - p) * b + (r - y) * w) / S)), R = p + E * b - i, T = y + E * w - r, M = R * R + T * T;
    M < d && (d = M);
    const z = 1 / (M + 1), O = 2 * Math.atan2(w, b);
    u += z * Math.cos(O), c += z * Math.sin(O);
  }
  return { angle: Math.atan2(c, u) / 2, distance: Math.sqrt(d) };
}
function Jx(n) {
  if (n.length < 2) return;
  const i = new Ll("segments");
  for (let u = 0; u < n.length - 1; u++) {
    const [c, d, h] = n[u], [m, g] = n[u + 1];
    i.addSegment(Vu(c, d, m, g), X1(c, d, m, g), h, !0);
  }
  const r = n[n.length - 1], o = n[n.length - 2];
  i.endPlot(Vu(o[0], o[1], r[0], r[1]), r[2], !0), i.draw(n[0][0], n[0][1], 1);
}
function hm(n, i, r, o, u, c, d) {
  Z4(i, r, Array.isArray(n) ? { ...o, continuous: !1 } : o), rA(n, u, c, d);
}
function Wx(n) {
  if (Array.isArray(n)) for (const i of n) i.draw();
  else n.draw();
}
function t3(n, i, r, o, u = "evenodd") {
  const c = (function(M, z, O, C) {
    const H = z === !1, U = Zx(it.mass.brush)?.scatter ?? 0, j = H ? M : M.genPol(z, O, C, 0.15), X = Math.min(2 * U, 5), K = [[ne(-X, X), ne(-X, X)], [ne(-X, X), ne(-X, X)]];
    return Array.isArray(j) ? [j, Kx(j, K[0][0], K[0][1]), Kx(j, K[1][0], K[1][1])] : [j, e1(j, K[0][0], K[0][1]), e1(j, K[1][0], K[1][1])];
  })(n, i, r, o), d = t1(), h = Nf(), m = { ...it.field }, g = it.mass.options?.precision ?? 0.5, p = it.mass.options?.strength ?? 1, y = it.mass.options?.gradient ?? 0.1, v = it.mass.options?.outline ?? !1, _ = Zx(it.mass.brush)?.scatter ?? 0, b = 1.6 * ne(0.65 * _, 0.85 * _) - 0.4 * y, w = Number.isFinite(b) && b > 0 ? b : 0.1, S = ne(-90, 90), E = ((S + 90) % 180 + 180) % 180 - 90 >= 0 ? ne() < 0.5 ? [1, 1] : [-1, -1] : ne() < 0.5 ? [-1, 1] : [1, -1], R = Yu() ? (M) => M * Math.PI / 180 : (M) => M, T = Yu() ? (M) => 180 * M / Math.PI : (M) => M;
  try {
    if (Cf = u, I1(it.mass.brush, it.mass.color, 1), it.mass.options?.style === "scribble") return it.field = { ...it.field, isActive: !1 }, v && Wx(c[0]), void (function(M, z) {
      const O = Q4(M), C = Math.max(O.size, 1), H = -z.baseAngle * Math.PI / 180, U = z.gap, j = Math.max(2, U), X = z.maxLength > 0 ? z.maxLength : 1 / 0, K = Number.isFinite(X) ? 0.6 * X : Math.max(12 * U, 0.2 * C), P = 4 * U, D = 2 + 3 * z.strength, q = Math.sqrt(K * P / D), L = 2.5 / C;
      for (let V = O.minY; V <= O.maxY; V += q) for (let k = O.minX; k <= O.maxX; k += q) {
        const Z = k + ne(0, q), W = V + ne(0, q);
        if (!n1(M, Z, W)) continue;
        const st = ((Z - O.cx) * -Math.sin(H) + (W - O.cy) * Math.cos(H)) / C + 0.5, pt = Math.min(1, Math.max(0, 1.5 * z.gradient * st));
        if (ne() < 0.35 * pt) continue;
        const vt = yl(Z * L, W * L), B = yl(Z * L + 40, W * L + 40);
        let nt = H + 0.6 * vt + ne(-0.12, 0.12);
        if (z.follow > 0) {
          const jt = oA(M, Z, W), Lt = z.follow * Math.exp(-jt.distance / (0.15 * C)), ae = (1 - Lt) * Math.cos(2 * nt) + Lt * Math.cos(2 * jt.angle), ge = (1 - Lt) * Math.sin(2 * nt) + Lt * Math.sin(2 * jt.angle);
          nt = Math.atan2(ge, ae) / 2;
        }
        const mt = Math.min(X, K * (0.5 + 1.2 * (0.5 * B + 0.5)) * ne(0.7, 1.3)) * (1 - 0.4 * pt), ut = ne() < 0.45 ? 1 : ne() < 0.7 ? 2 : 3, tt = ne(1.2, 3.5), gt = ut * Math.PI, xt = Math.max(8, Math.ceil(ut * mt / j)), dt = ne(0, 2 * Math.PI), ht = ne(-0.25, 0.25), St = ne(-0.1, 0.1) * mt, Bt = ne(0, 1e3), Et = (0.8 + 0.25 * (0.5 * vt + 0.5)) * (1 - 0.6 * pt);
        let Ut = [];
        for (let jt = 0; jt <= xt; jt++) {
          const Lt = jt / xt * gt, ae = Lt / gt, ge = Math.sin(Lt + dt), ye = mt / 2 * (0.75 + 0.25 * yl(Bt, ae * ut * 0.9)) * ge + 0.12 * mt * yl(Bt + 7, 1.5 * ae), nn = U * (tt * (Lt / Math.PI - ut / 2) + 0.8 * yl(Bt + 13, ae * ut * 0.6)) + St * (1 - ge * ge), Ie = 0.4 * U * yl(Bt + 21, 0.8 * Lt), Ce = nt + ht * (ae - 0.5), Te = Math.cos(Ce), $t = Math.sin(Ce), te = Z + Te * ye - $t * (nn + Ie), Ae = W + $t * ye + Te * (nn + Ie);
          if (n1(M, te, Ae)) {
            const Ye = 0.3 + 0.8 * Math.pow(Math.abs(Math.cos(Lt + dt)), 1.5);
            Ut.push([te, Ae, Ye * Et]);
          } else Jx(Ut), Ut = [];
        }
        Jx(Ut);
      }
    })(c[0], { gap: w, strength: p, gradient: y, follow: it.mass.options?.follow ?? 0.25, maxLength: it.mass.options?.length, baseAngle: S });
    jT(2 - g), v && Wx(c[0]), hm(c[0], 0.9 * w, Pc(S), { gradient: y, rand: 2 - 2 * g, continuous: !0 }, E, R, T), p > 0.33 && hm(c[1], w, Pc(S + 20 * ne(-1, 1)), { gradient: y, rand: 0.6 - 0.6 * g, continuous: !0 }, E, R, T), p > 0.66 && hm(c[2], 0.8 * w, Pc(S + 15 * ne(-1, 1)), { gradient: y, rand: 0.6 - 0.6 * g, continuous: !0 }, E, R, T);
  } finally {
    k1(h), G4(d), it.field = { ...m }, Cf = "evenodd";
  }
}
ji.prototype.mass = function() {
  return it.mass?.isActive && t3(this, !1), this;
}, Ll.prototype.mass = function(n, i, r) {
  return it.mass?.isActive && (this.origin && (n = this.origin[0], i = this.origin[1], r = 1), t3(this, n, i, r)), this;
};
const uA = { 2: [[0.25, 0.25], [-0.25, -0.25]], 4: [[0.125, 0.375], [0.375, -0.125], [-0.125, -0.375], [-0.375, 0.125]] };
let rt = null;
const va = { program: null, vao: null, buffer: null, uMatrix: null, uWeight: null, uJitter: null, uShape: null }, Yn = { program: null, vao: null }, Pn = { program: null, vao: null };
let Tn = new Float32Array(24576), Xn = 0, xe = [], kc = new Float32Array(24576);
const Rf = new Float64Array(6);
let cn = null;
function a1() {
  const n = Ct.drawingContext;
  if (rt !== n || !va.program) {
    (function() {
      if (rt && !rt.isContextLost?.()) for (const i of [va, Yn, Pn]) i.program && rt.deleteProgram(i.program), i.vao && rt.deleteVertexArray(i.vao), i.buffer && rt.deleteBuffer(i.buffer), i.program = i.vao = i.buffer = null;
    })(), rt = n, (function(i) {
      i.program = Eu(rt, `#version 300 es
#define GLSLIFY 1
in vec2 a_pos;uniform mat3 u_matrix;uniform vec2 u_jitter;void main(){gl_Position=vec4((u_matrix*vec3(a_pos,1.0)).xy+u_jitter,0.0,1.0);}`, `#version 300 es
precision highp float;
#define GLSLIFY 1
uniform float u_weight;uniform float u_shape;out vec4 outColor;void main(){outColor=vec4(u_weight,0.0,u_weight*u_shape,0.0);}`), i.uMatrix = rt.getUniformLocation(i.program, "u_matrix"), i.uWeight = rt.getUniformLocation(i.program, "u_weight"), i.uJitter = rt.getUniformLocation(i.program, "u_jitter"), i.uShape = rt.getUniformLocation(i.program, "u_shape"), i.buffer = rt.createBuffer(), i.vao = rt.createVertexArray(), rt.bindVertexArray(i.vao), rt.bindBuffer(rt.ARRAY_BUFFER, i.buffer);
      for (const [r, o, u] of [["a_pos", 2, 0]]) {
        const c = rt.getAttribLocation(i.program, r);
        c < 0 || (rt.enableVertexAttribArray(c), rt.vertexAttribPointer(c, o, rt.FLOAT, !1, 8, 4 * u), rt.vertexAttribDivisor(c, 0));
      }
      rt.bindVertexArray(null);
    })(va), Yn.program = Eu(rt, jm, `#version 300 es
precision highp float;
#define GLSLIFY 1
uniform sampler2D u_src;uniform vec2 u_dstSize;uniform vec2 u_step;uniform float u_ratio;uniform float u_level;out vec4 outColor;const int TAPS=12;vec4 tap(vec2 uv){vec4 t=texture(u_src,uv);if(u_level<=0.0)return t;float inside=smoothstep(u_level*0.7,u_level*1.4,t.b);return vec4(t.r*inside,t.g,t.b,inside);}void main(){vec2 uv=gl_FragCoord.xy/u_dstSize;vec4 sum=tap(uv);vec4 total=vec4(1.0);for(int i=1;i<=TAPS;i++){float x=float(i)/4.0;float wide=exp(-0.5*x*x);float narrow=exp(-0.5*x*x*u_ratio*u_ratio);vec4 w=vec4(wide,narrow,narrow,wide);sum+=w*(tap(uv+u_step*float(i))+tap(uv-u_step*float(i)));total+=2.0*w;}outColor=sum/total;}`), Yn.vao = rt.createVertexArray();
    for (const i of ["u_src", "u_dstSize", "u_step", "u_level", "u_ratio"]) Yn[i] = rt.getUniformLocation(Yn.program, i);
    Pn.program = Eu(rt, jm, `#version 300 es
precision highp float;
#define GLSLIFY 1
uniform sampler2D u_blur;uniform vec2 u_dstSize;uniform float u_level;uniform vec2 u_wet;out vec4 outColor;void main(){float inside=smoothstep(0.3*u_level,1.3*u_level,texture(u_blur,gl_FragCoord.xy/u_dstSize).b);if(inside<0.3)discard;float wetness=u_wet.x*inside;outColor=vec4(wetness,wetness*u_wet.y,0.0,1.0);}`), Pn.vao = rt.createVertexArray();
    for (const i of ["u_blur", "u_dstSize", "u_level", "u_wet"]) Pn[i] = rt.getUniformLocation(Pn.program, i);
  }
}
Tt.beforeFillMaskAccess = () => Cu();
const sA = Math.log(512);
function $4(n) {
  n.every((i, r) => i === Rf[r]) || (Cu(), Rf.set(n));
}
function K4(n, i, r = 2, o = !1) {
  const u = n.length;
  if (u < 3 || i <= 0) return;
  let c = 0, d = 0, h = 0, m = 1 / 0, g = 1 / 0, p = -1 / 0, y = -1 / 0;
  for (let b = 0; b < u; b++) {
    const w = n[b], S = n[b + 1 < u ? b + 1 : 0];
    c += w.x, d += w.y, h += w.x * S.y - S.x * w.y, w.x < m && (m = w.x), w.x > p && (p = w.x), w.y < g && (g = w.y), w.y > y && (y = w.y);
  }
  if (h === 0) return;
  c /= u, d /= u, (function(b) {
    if (6 * (Xn + b) <= Tn.length) return;
    let w = 2 * Tn.length;
    for (; w < 6 * (Xn + b); ) w *= 2;
    const S = new Float32Array(w);
    S.set(Tn), Tn = S;
  })(u), xe.push(Xn, u, ((b) => -Math.log1p(-Math.min(b, 0.9999)))(i), r, o ? 1 : 0, ...(function(b, w, S, E) {
    const [R, T, M, z, O, C] = Rf;
    let H = 1 / 0, U = 1 / 0, j = -1 / 0, X = -1 / 0;
    for (const [K, P] of [[b, w], [S, w], [b, E], [S, E]]) {
      const D = R * K + M * P + O, q = T * K + z * P + C;
      D < H && (H = D), D > j && (j = D), q < U && (U = q), q > X && (X = q);
    }
    return H -= 1, U -= 1, j += 1, X += 1, cn ? (H < cn.minX && (cn.minX = H), U < cn.minY && (cn.minY = U), j > cn.maxX && (cn.maxX = j), X > cn.maxY && (cn.maxY = X)) : cn = { minX: H, minY: U, maxX: j, maxY: X }, [H, U, j, X];
  })(m, g, p, y));
  const v = h < 0;
  let _ = 6 * Xn;
  for (let b = 0; b < u; b++, _ += 6) {
    const w = n[v ? b + 1 < u ? b + 1 : 0 : b], S = n[v ? b : b + 1 < u ? b + 1 : 0];
    Tn[_] = c, Tn[_ + 1] = d, Tn[_ + 2] = w.x, Tn[_ + 3] = w.y, Tn[_ + 4] = S.x, Tn[_ + 5] = S.y;
  }
  Xn += u;
}
function Cu() {
  if (Xn === 0) return;
  const n = Tt.mask;
  if (!n || !Ct?.drawingContext || Ct.drawingContext.isContextLost?.()) return Xn = 0, xe = [], void (cn = null);
  a1();
  const i = n.width * n.density, r = n.height * n.density, [o, u, c, d, h, m] = Rf, g = new Float32Array([2 * o / i, 2 * u / r, 0, 2 * c / i, 2 * d / r, 0, 2 * h / i - 1, 2 * m / r - 1, 1]);
  cn && Tt.markDirtyRect(n, cn), cn = null;
  const p = n.dirtyRect;
  if (!p) return Xn = 0, void (xe = []);
  const y = Kr(Ct, rt, n);
  rt.enable(rt.SCISSOR_TEST), rt.scissor(p.minX, p.minY, p.maxX - p.minX, p.maxY - p.minY);
  const v = rt.isEnabled(rt.CULL_FACE);
  if (v && rt.disable(rt.CULL_FACE), rt.enable(rt.BLEND), rt.blendEquation(rt.FUNC_ADD), rt.blendFunc(rt.ONE, rt.ONE), Xn > 0) {
    rt.useProgram(va.program), rt.uniformMatrix3fv(va.uMatrix, !1, g), rt.bindVertexArray(va.vao);
    const S = (function() {
      const E = xe.length / 9, R = new Int32Array(E), T = /* @__PURE__ */ new Map();
      for (let O = 0; O < E; O++) {
        const C = 9 * O, H = xe[C + 2] >= sA && xe[C + 4] === 0;
        let U = H ? -1 : 0;
        for (let K = 0; K < O && !H; K++) {
          const P = 9 * K;
          R[K] >= U && xe[C + 5] <= xe[P + 7] && xe[P + 5] <= xe[C + 7] && xe[C + 6] <= xe[P + 8] && xe[P + 6] <= xe[C + 8] && (U = R[K] + 1);
        }
        R[O] = U;
        const j = `${U}|${xe[C + 2]}|${xe[C + 3]}|${xe[C + 4]}`;
        let X = T.get(j);
        X || (X = { level: U, polys: [], weight: xe[C + 2], samples: xe[C + 3], shape: xe[C + 4] }, T.set(j, X)), X.polys.push(C);
      }
      kc.length < Tn.length && (kc = new Float32Array(Tn.length));
      const M = [...T.values()].sort((O, C) => O.level - C.level);
      let z = 0;
      for (const O of M) {
        O.first = z / 6;
        for (const C of O.polys) {
          const H = 6 * xe[C], U = 6 * xe[C + 1];
          kc.set(Tn.subarray(H, H + U), z), z += U;
        }
        O.count = z / 6 - O.first;
      }
      return M;
    })();
    _ = va, b = kc, w = Xn, rt.bindBuffer(rt.ARRAY_BUFFER, _.buffer), rt.bufferData(rt.ARRAY_BUFFER, b.subarray(0, 6 * w), rt.STREAM_DRAW), rt.enable(rt.STENCIL_TEST), rt.stencilMask(255);
    for (const E of S) {
      const R = 3 * E.first, T = 3 * E.count, M = uA[E.samples];
      for (const [z, O] of M) rt.uniform2f(va.uJitter, 2 * z / i, 2 * O / r), rt.colorMask(!1, !1, !1, !1), rt.stencilFunc(rt.ALWAYS, 0, 255), rt.stencilOpSeparate(rt.FRONT, rt.KEEP, rt.KEEP, rt.INCR_WRAP), rt.stencilOpSeparate(rt.BACK, rt.KEEP, rt.KEEP, rt.DECR_WRAP), rt.drawArrays(rt.TRIANGLES, R, T), rt.colorMask(!0, !0, !0, !0), rt.stencilFunc(rt.NOTEQUAL, 0, 255), rt.stencilOp(rt.KEEP, rt.KEEP, rt.ZERO), rt.uniform1f(va.uWeight, E.weight / M.length), rt.uniform1f(va.uShape, E.shape), rt.drawArrays(rt.TRIANGLES, R, T);
    }
    rt.disable(rt.STENCIL_TEST);
  }
  var _, b, w;
  v && rt.enable(rt.CULL_FACE), rt.bindVertexArray(null), rt.disable(rt.SCISSOR_TEST), Pr(Ct, rt, y), wf(Ct, rt), Xn = 0, xe = [];
}
function e3(n) {
  Xn = 0, xe = [], cn = null;
  const i = Ct.drawingContext, r = Kr(Ct, i, n);
  i.depthMask(!0), i.clearColor(0, 0, 0, 0), i.clearDepth(1), i.clearStencil(0), i.stencilMask(255);
  const o = n.dirtyRect;
  o && (i.enable(i.SCISSOR_TEST), i.scissor(o.minX, o.minY, o.maxX - o.minX, o.maxY - o.minY)), i.clear(i.COLOR_BUFFER_BIT | i.DEPTH_BUFFER_BIT | i.STENCIL_BUFFER_BIT), i.disable(i.SCISSOR_TEST), Pr(Ct, i, r);
}
const mm = () => D1(Ct, { width: ce, height: de, density: Jt / 2, format: "half-float", antialias: !1, depth: !1, stencil: !1 }), n3 = (n) => n.width === ce && n.height === de && (n.pixelDensity?.() ?? n.density) === Jt / 2, pn = { index: 0, target: null, dirty: !1 };
function P4() {
  pn.index = 0;
}
Tt.afterFlush = P4;
let a3 = !1;
a3 || (_u = { ensureResources: function(n, i, r, o) {
  (function(c, d, h, m) {
    return !c.fillMaskFramebuffer || c.fillMaskFramebuffer.width !== d || c.fillMaskFramebuffer.height !== h || typeof c.fillMaskFramebuffer.pixelDensity == "function" && c.fillMaskFramebuffer.pixelDensity() !== m;
  })(n, i, r, o) && (n.fillMaskFramebuffer?.remove && n.fillMaskFramebuffer.remove(), n.fillMaskFramebuffer = D1(n, { width: i, height: r, density: o, format: "half-float", antialias: !1, depth: !0, stencil: !0 }), e3(n.fillMaskFramebuffer));
  const u = n.fillMaskFramebuffer;
  return u.dirtyRect ??= null, u.isDrawn ??= !1, { mask: u };
}, clearMask: function(n) {
  n && (e3(n), n.isDrawn = !1, n.dirtyRect = null);
}, getCompositeRect: function(n, i, r, o, u) {
  return n ? n.dirtyRect ? u(o(n.dirtyRect, 4)) : r() : null;
}, getShaderMask: function(n, i) {
  return i;
} }, a3 = !0);
const cA = new Set(Array.from({ length: 7 }, (n, i) => Math.round(20 * i / 7)));
let ml, gm = [], i3 = [], pm = [], l3 = [];
it.fill = { opacity: 150, bleed_strength: 0.07, texture_strength: 0.8, border_strength: 0.5, direction: "out", angle: null, softness: 0.5, scatter: !0, split: 0.15, isActive: !1 };
const r3 = () => ({ ...it.fill });
function J4(n, i, r, o) {
  it.fill.opacity = (arguments.length < 4 ? i : o) ?? 150, it.fill.color = arguments.length < 3 ? Bl(n) : Bl(n, i, r), it.fill.isActive = !0;
}
function W4(n, i = "out", r = null, o = 0.5) {
  it.fill.bleed_strength = wa(n, 0, 1), it.fill.direction = i, it.fill.angle = r == null ? null : so(r), it.fill.softness = wa(o, 0, 1);
}
function t_(n = 0.4, i = 0.4, r = !0, o = 0.15) {
  it.fill.texture_strength = wa(n, 0, 1), it.fill.border_strength = wa(i, 0, 1), it.fill.scatter = r, it.fill.split = wa(o, 0, 1);
}
function fA() {
  it.fill.isActive = !1;
}
let i1, nf, af, lf, rf;
const Ic = 512;
let o3, u3, s3 = null;
class kr {
  constructor(i, r, o, u = [], c = !1, d, h) {
    if (this.v = i, this.m = r, this.dir = u, this.midP = o, c) {
      let m = 0, g = 0;
      const p = [];
      for (let b = 0; b < i.length; b++) {
        const w = Math.abs(o.x - i[b].x), S = Math.abs(o.y - i[b].y);
        m = Math.max(m, w), g = Math.max(g, S);
        const E = i[b], R = i[(b + 1) % i.length], T = { x: R.x - E.x, y: R.y - E.y }, M = OT(0, 0, T.x, T.y, 90), z = { x: E.x + T.x / 2, y: E.y + T.y / 2 };
        p.push({ v1: E, v2: R, ray: { point1: z, point2: { x: z.x + M.x, y: z.y + M.y } } });
      }
      this.sizeX = m, this.sizeY = g;
      const y = i1.sides;
      this.dir = Array(i.length);
      for (let b = 0; b < p.length; b++) {
        const w = p[b], S = w.ray.point1.x, E = w.ray.point1.y, R = w.ray.point2.x - S, T = w.ray.point2.y - E, M = w.v2.x - w.v1.x, z = w.v2.y - w.v1.y, O = -(M * M + z * z);
        let C = 0;
        for (let H = 0; H < y.length; H++) {
          const U = y[H][0], j = y[H][1], X = j.x - U.x, K = j.y - U.y, P = K * R - X * T;
          if (P === 0) continue;
          const D = (R * (E - U.y) - T * (S - U.x)) / P;
          D < 0 || D > 1 || (X * (E - U.y) - K * (S - U.x)) / P * O <= 0.01 || C++;
        }
        this.dir[b] = C % 2 == 0;
      }
      const v = Ot(-0.6, 0.6) * m, _ = Ot(-0.6, 0.6) * g;
      this.midP = { x: o.x + v, y: o.y + _ };
    } else this.sizeX = d, this.sizeY = h;
  }
  trim(i = 1) {
    if (i >= 1 || i < 0 || this.v.length <= 8) return { v: this.v, m: this.m, dir: this.dir };
    const r = this.v.length, o = ~~((1 - i) * r), u = ~~(r / 2 - o / 2), c = u, d = u + o, h = this.v[(c - 1 + r) % r], m = this.v[d % r], g = m.x - h.x, p = m.y - h.y, y = Math.hypot(g, p), v = u >= 2 ? ~~Ot(0, u - 1) : d < r - 1 ? d : 0, _ = this.v[v], b = this.v[(v + 1) % r], w = Math.max(1, Math.hypot(b.x - _.x, b.y - _.y)), S = Math.max(2, Math.ceil(y / w * 0.05)), E = r - o + S, R = new Array(E), T = new Array(E), M = new Array(E);
    let z = 0;
    for (let j = 0; j < u; j++, z++) R[z] = this.v[j], T[z] = this.m[j], M[z] = this.dir[j];
    const O = 0.06 * y, C = -p * (this.midP.x - h.x) + g * (this.midP.y - h.y), H = Ot(0, 0.2) * Math.sign(C), U = this.dir[c % this.dir.length];
    for (let j = 0; j < S; j++, z++) {
      const X = (j + 1) / (S + 1), K = H * Math.sin(Math.PI * X);
      R[z] = { x: h.x + g * X - p * K + Ot(-O, O), y: h.y + p * X + g * K + Ot(-O, O) }, T[z] = Ot(0.3, 0.5), M[z] = U;
    }
    for (let j = d; j < r; j++, z++) R[z] = this.v[j], T[z] = this.m[j], M[z] = this.dir[j];
    return { v: R, m: T, dir: M };
  }
  scatter(i = 0.3) {
    const r = this.v.length, o = Math.max(3, ~~(r * i)), u = r / o, c = 0.8 * u, d = [], h = [], m = [], g = this.midP, p = i1.sides;
    for (let y = 0; y < o; y++) {
      const v = ~~(y * u + Ot(0, c)) % r;
      let _ = this.v[v], b = !1;
      if (_.x < nf || _.x > lf || _.y < af || _.y > rf) b = !0;
      else {
        let w = 0;
        for (const [S, E] of p) {
          const R = S.y, T = E.y;
          if (R > _.y == T > _.y) continue;
          const M = (_.y - R) / (T - R);
          _.x < S.x + M * (E.x - S.x) && w++;
        }
        b = w % 2 == 0;
      }
      b && (_ = { x: g.x + (_.x - g.x) * Ot(0.3, 0.6), y: g.y + (_.y - g.y) * Ot(0.3, 0.6) }), d.push(_), h.push(this.m[v]), m.push(!this.dir[v]);
    }
    return new kr(d, h, this.midP, m, !1, this.sizeX, this.sizeY);
  }
  flipDirs() {
    return new kr(this.v, this.m, this.midP, this.dir.map((i) => !i), !1, this.sizeX, this.sizeY);
  }
  grow(i = 1) {
    const { v: r, m: o, dir: u } = this.trim(i), c = r.length, d = 2 * c;
    gm.length < c && (gm = new Array(c), i3 = new Array(c)), pm.length < d && (pm = new Array(d), l3 = new Array(d));
    const h = gm, m = i3, g = pm, p = l3, y = it.fill.direction === "out" ? -90 : 90;
    (function() {
      const M = Qm();
      M !== s3 && (s3 = M, o3 = Nx(`${M}:fill-reach`, Ic, 0.5, 0.2), u3 = Nx(`${M}:fill-drift`, Ic, 0, 0.02));
    })();
    const v = o3, _ = u3;
    let b, w, S, E = 0, R = 0, T = i === 999 ? Ot(0.6, 0.8) : it.fill.bleed_strength;
    if ((ml && 2 * c > ml ? Math.ceil(2 * c / ml) : 1) === 2) {
      for (let M = 0; M < c; M++) {
        const z = o[M];
        i < 997 && (T = z), T >= 0.05 && (Ot(-1, 1), Ot(0, 1), Ot(0.65, 1.35), Ot(0, 1));
      }
      return new kr(r, o, this.midP, u, !1, this.sizeX, this.sizeY);
    }
    for (let M = 0; M < c; M++) {
      const z = r[M], O = r[M + 1 < c ? M + 1 : 0], C = o[M], H = u[M];
      if (i < 997 && (T = C), T < 0.05) {
        g[E] = C, p[E] = H, E++, h[R] = (z.x + O.x) / 2, m[R] = (z.y + O.y) / 2, g[E] = C, p[E] = H, E++, R++;
        continue;
      }
      const U = (H ? y : -y) + 5 * Ot(-1, 1), j = Ia(U), X = j[0], K = j[1], P = O.x - z.x, D = O.y - z.y, q = X * P + K * D, L = X * D - K * P, V = v[~~(Ot(0, 1) * Ic)] * Ot(0.65, 1.35) * T, k = C + _[~~(Ot(0, 1) * Ic)];
      g[E] = C, p[E] = H, E++, h[R] = z.x + 0.5 * P + q * V, m[R] = z.y + 0.5 * D + L * V, g[E] = k, p[E] = H, E++, R++;
    }
    if (ml && E > ml) {
      const M = Math.ceil(E / ml), z = Math.ceil(E / M);
      b = new Array(z), w = new Array(z), S = new Array(z);
      let O = 0;
      for (let C = 0; C < E; C += M, O++) b[O] = C % 2 == 0 ? r[C >> 1] : { x: h[C >> 1], y: m[C >> 1] }, w[O] = g[C], S[O] = p[C];
    } else {
      b = new Array(E);
      for (let M = 0; M < E; M++) b[M] = M % 2 == 0 ? r[M >> 1] : { x: h[M >> 1], y: m[M >> 1] };
      w = g.slice(0, E), S = p.slice(0, E);
    }
    return new kr(b, w, this.midP, S, !1, this.sizeX, this.sizeY);
  }
  fill(i, r, o) {
    const u = 3 * o, c = 2 * r * (1 + o / 2) * (20 / 7), d = Tt.isBrush !== !1;
    Tt.isBrush = !1, d && (Tt.justChanged = !0), Tt.blend(i), Tt.blend(i, !0);
    const h = Ml(), m = [Jt * h.a, Jt * h.b, Jt * h.c, Jt * h.d, Jt * (h.x + ce / 2), Jt * (h.y + de / 2)];
    $4(m);
    try {
      ml = 2024 * Math.max(0.2, 2 * it.fill.bleed_strength);
      const g = Math.max(this.sizeX, this.sizeY), p = Ot(0.15, 0.7);
      let y = this.grow();
      const v = this.scatter(0.1).grow().scatter(0.75).flipDirs();
      let _;
      for (let z = 0; z < 20; z++) if (z % 4 == 0 && (y = y.grow()), z % 2 == 0 && (_ = [y.grow(1), y.grow(0.7 - 0.0125 * z), y.grow(0.4 - 0.0125 * z)]), cA.has(z)) {
        for (let O = 0; O < _.length; O++) _[O].grow(999).layer(c, O === 0);
        it.fill.scatter && v.grow(999).flipDirs().layer(c * u), y.grow(p).grow(999).layer(c);
      }
      Tt.watercolor = this.watercolorLook(m, g, c), Cu();
      const b = Tt.mask?.dirtyRect, w = Tt.watercolor.sigma, S = 3 * w + 2;
      b && Tt.markDirtyRect(Tt.mask, { minX: b.minX - S, minY: b.minY - S, maxX: b.maxX + S, maxY: b.maxY + S });
      const { uniforms: E } = Tt.watercolor, R = E.u_wcFlow[2];
      E.u_blur = (function(z, O) {
        Cu();
        const C = Tt.mask, H = C?.dirtyRect;
        if (!H || !Ct?.drawingContext || Ct.drawingContext.isContextLost?.()) return null;
        a1();
        const U = (function() {
          const W = Ct.fillBlurTargets;
          return W && W.every(n3) ? W : (W?.forEach((st) => st.remove?.()), Ct.fillBlurTargets = [mm(), mm()], Ct.fillBlurTargets);
        })(), j = C.width * C.density, X = C.height * C.density, K = Math.round(j / 2), P = Math.round(X / 2), D = Math.ceil(3 * z / 2) + 1, q = Math.max(0, Math.floor(H.minX / 2) - 6), L = Math.min(K, Math.ceil(H.maxX / 2) + 6), V = Math.max(0, Math.floor(H.minY / 2) - 6), k = Math.min(P, Math.ceil(H.maxY / 2) + 6), Z = [[C, U[0], [z / 4 / j, 0], O, Math.max(0, V - D), Math.min(P, k + D)], [U[0], U[1], [0, z / 4 / X], 0, V, k]];
        rt.disable(rt.BLEND), rt.enable(rt.SCISSOR_TEST), rt.useProgram(Yn.program), rt.bindVertexArray(Yn.vao), rt.uniform1i(Yn.u_src, 0), rt.uniform2f(Yn.u_dstSize, K, P), rt.uniform1f(Yn.u_ratio, 2), rt.activeTexture(rt.TEXTURE0);
        for (const [W, st, pt, vt, B, nt] of Z) {
          const mt = Kr(Ct, rt, st);
          rt.scissor(q, B, L - q, nt - B), rt.bindTexture(rt.TEXTURE_2D, W.colorTexture), rt.uniform2f(Yn.u_step, pt[0], pt[1]), rt.uniform1f(Yn.u_level, vt), rt.drawArrays(rt.TRIANGLES, 0, 3), rt.bindTexture(rt.TEXTURE_2D, null), Pr(Ct, rt, mt);
        }
        return rt.disable(rt.SCISSOR_TEST), rt.enable(rt.BLEND), rt.bindVertexArray(null), wf(Ct, rt), U[1];
      })(w, R);
      const T = (function(z) {
        a1(), pn.target !== z && (P4(), pn.target = z);
        const O = (function() {
          let C = Ct.fillWetTarget;
          return C && n3(C) || (C?.remove?.(), C = Ct.fillWetTarget = mm(), pn.dirty = !0, pn.index = 0), pn.index >= 1e3 && (pn.index = 0), pn.index === 0 && pn.dirty && (function(H) {
            const U = Kr(Ct, rt, H);
            rt.disable(rt.SCISSOR_TEST), rt.clearColor(0, 0, 0, 0), rt.clear(rt.COLOR_BUFFER_BIT), Pr(Ct, rt, U), pn.dirty = !1;
          })(C), C;
        })();
        return pn.index++, { texture: O, info: [pn.index, 0, 0.45, 0] };
      })(Um() ?? Ct);
      E.u_wet = T.texture, E.u_wetInfo = T.info;
      const M = Tt.mask?.dirtyRect && { ...Tt.mask.dirtyRect };
      Tt.blend(i, !0), (function(z, O, C) {
        const H = Ct.fillWetTarget, U = Ct.fillBlurTargets?.[1];
        if (!H || !U || !z || C <= 0) return;
        const j = Math.round(ce * Jt / 2), X = Math.round(de * Jt / 2), K = Math.max(0, Math.floor(z.minX / 2)), P = Math.max(0, Math.floor(z.minY / 2)), D = Math.min(j, Math.ceil(z.maxX / 2)), q = Math.min(X, Math.ceil(z.maxY / 2));
        if (D <= K || q <= P) return;
        const L = Kr(Ct, rt, H);
        rt.disable(rt.BLEND), rt.enable(rt.SCISSOR_TEST), rt.scissor(K, P, D - K, q - P), rt.useProgram(Pn.program), rt.bindVertexArray(Pn.vao), rt.activeTexture(rt.TEXTURE0), rt.bindTexture(rt.TEXTURE_2D, U.colorTexture), rt.uniform1i(Pn.u_blur, 0), rt.uniform2f(Pn.u_dstSize, j, X), rt.uniform1f(Pn.u_level, O), rt.uniform2f(Pn.u_wet, C, pn.index), rt.drawArrays(rt.TRIANGLES, 0, 3), rt.bindTexture(rt.TEXTURE_2D, null), rt.disable(rt.SCISSOR_TEST), rt.enable(rt.BLEND), rt.bindVertexArray(null), Pr(Ct, rt, L), wf(Ct, rt), pn.dirty = !0;
      })(M, R, wa(0.4 + 1.2 * it.fill.bleed_strength, 0, 1));
    } finally {
      Tt.watercolor = null, Cu();
    }
  }
  pigments() {
    const [i, r] = (function(h, m) {
      const [g, p, y] = h.slice(0, 3).map(Jc), v = Math.cbrt(0.4122214708 * g + 0.5363325363 * p + 0.0514459929 * y), _ = Math.cbrt(0.2119034982 * g + 0.6806995451 * p + 0.1073969566 * y), b = Math.cbrt(0.0883024619 * g + 0.2817188376 * p + 0.6299787005 * y), w = 0.2104542553 * v + 0.793617785 * _ - 0.0040720468 * b, S = 1.9779984951 * v - 2.428592205 * _ + 0.4505937099 * b, E = 0.0259040371 * v + 0.7827717662 * _ - 0.808675766 * b, R = m * Math.PI / 180, T = 1 / Math.max(Math.cos(R), 0.5);
      return [-R, R].map((M) => {
        const z = Math.cos(M), O = Math.sin(M), C = (S * z - E * O) * T, H = (S * O + E * z) * T, U = (w + 0.3963377774 * C + 0.2158037573 * H) ** 3, j = (w - 0.1055613458 * C - 0.0638541728 * H) ** 3, X = (w - 0.0894841775 * C - 1.291485548 * H) ** 3;
        return [4.0767416621 * U - 3.3077115913 * j + 0.2309699292 * X, -1.2684380046 * U + 2.6097574011 * j - 0.3413193965 * X, -0.0041960863 * U - 0.7034186147 * j + 1.707614701 * X].map((K) => {
          return (P = Math.min(Math.max(K, 0), 1)) <= 31308e-7 ? 12.92 * P : 1.055 * Math.pow(P, 0.4166666666666667) - 0.055;
          var P;
        });
      });
    })(it.fill.color._array, 30 * it.fill.split), o = Ym(i), u = Float32Array.from(o.ks), c = o.luminance, d = Ym(r);
    return { u_pigmentKS: u, u_pigmentLuminance: c, u_wcPigmentB: Float32Array.from(d.ks), u_wcLuminanceB: d.luminance };
  }
  watercolorLook(i, r, o) {
    const [u, c, d, h, m, g] = i, { x: p, y } = this.midP, v = it.fill.bleed_strength;
    let _, b, w;
    it.fill.angle != null ? ([_, b] = Ia(it.fill.angle), b = -b, w = 1) : ([_, b] = Ia(Ot(0, 360)), w = 0.4);
    const S = u * _ + d * b, E = c * _ + h * b, R = Math.hypot(S, E) || 1, T = -3.08 * Math.log1p(-Math.min(o / 100, 0.9999)), M = r * Math.sqrt(Math.abs(u * h - c * d)), z = wa(0.07 * M, 3 * Jt, 18 * Jt), O = wa(2 * v, 0.15, 1), C = it.fill.texture_strength, H = (D, q) => {
      const [L, V] = Ia(Ot(0, 360)), k = Ot(D, q);
      return [L * k, V * k];
    }, [U, j] = w === 1 ? [S / R, E / R] : Ia(Ot(0, 360)), X = Ot(0, 1) < 0.25 + 0.3 * O ? [U, j, Ot(0.1, 0.5), Ot(0.8, 2.5)] : [0, 0, 0, 0], K = Ot(0, 1) < 0.15 + 0.35 * O ? [...H(0, 0.5), Ot(0.15, 0.32), Ot(0.7, 1.8)] : [0, 0, 0, 0], P = Ot(0, 1) < 0.5 * (O - 0.15) ? [...H(0.2, 0.6), Ot(0.2, 0.4), Ot(0.5, 1)] : [0, 0, 0, 0];
    return { sigma: z, uniforms: { u_wcPaper: [1.26, Jt, Qm() % 65536], u_wcShape: [u * p + d * y + m, c * p + h * y + g, M, ~~Ot(0, 65536)], u_wcLook: [it.fill.border_strength, C, Ot(0, 1) < C * C ? Ot(0.4, 1) : 0, 0.3 + 0.4 * v], u_wcSoft: it.fill.softness, u_wcBloom: P, u_wcDrop: K, u_wcPool: X, u_wcPigment: Hl(it.fill.opacity, 0, 255, 0, 1, !0), ...this.pigments(), u_wcFlow: [w * S / R, w * E / R, T, Ot(0, 1) < 0.3 + 0.5 * O ? Ot(0.6, 1) : 0] } };
  }
  layer(i, r = !1) {
    K4(this.v, Math.min(i / 100, 1), 2, r);
  }
}
function dA(n, i, r, o) {
  Zf(), it.wash.opacity = (arguments.length < 4 ? i : o) ?? 150, it.wash.color = arguments.length < 3 ? Bl(n) : Bl(n, i, r), it.wash.isActive = !0;
}
function hA(n, i, r) {
  const o = i.isEnabled(i.DEPTH_TEST);
  return o && i.disable(i.DEPTH_TEST), i.bindFramebuffer(i.FRAMEBUFFER, r.framebuffer), i.viewport(0, 0, r.width * r.density, r.height * r.density), { hadDepthTest: o };
}
function mA(n, i, r) {
  r?.hadDepthTest && i.enable(i.DEPTH_TEST), i.bindFramebuffer(i.FRAMEBUFFER, null), i.viewport(0, 0, Math.max(1, Math.round(ce * Jt)), Math.max(1, Math.round(de * Jt)));
}
function gA(n, i) {
  i.activeTexture(i.TEXTURE0), i.bindTexture(i.TEXTURE_2D, null), i.blendEquation(i.FUNC_ADD), i.blendFunc(i.ONE, i.ONE_MINUS_SRC_ALPHA);
}
function pA(n, i, r, o = null) {
  if (!i) return;
  if (r(i)) {
    const c = n.drawingContext, d = c.getParameter(c.DRAW_FRAMEBUFFER_BINDING);
    c.bindFramebuffer(c.DRAW_FRAMEBUFFER, i.framebuffer);
    const h = o && c.isEnabled(c.SCISSOR_TEST), m = h ? c.getParameter(c.SCISSOR_BOX) : null;
    o && (c.enable(c.SCISSOR_TEST), c.scissor(o.minX, o.minY, o.maxX - o.minX, o.maxY - o.minY));
    try {
      c.clearColor(0, 0, 0, 0), c.clear(c.COLOR_BUFFER_BIT);
    } finally {
      o && (h ? c.scissor(...m) : c.disable(c.SCISSOR_TEST)), c.bindFramebuffer(c.DRAW_FRAMEBUFFER, d);
    }
    return;
  }
  const u = i.drawingContext;
  u.save(), u.setTransform(1, 0, 0, 1, 0, 0), u.clearRect(0, 0, i.width, i.height), u.restore();
}
function ym(n, i, r) {
  const o = Eu(n, i, r), u = /* @__PURE__ */ new Map(), c = n.createVertexArray(), d = /* @__PURE__ */ new Map(), h = n.getUniformLocation(o, "u_source"), m = n.getUniformLocation(o, "u_mask"), g = n.getUniformLocation(o, "u_color"), p = n.getUniformLocation(o, "u_pigmentKS"), y = n.getUniformLocation(o, "u_pigmentLuminance");
  return { program: o, quadVao: c, loc_source: h, loc_mask: m, loc_color: g, loc_pigmentKS: p, loc_pigmentLuminance: y, samplerUnits: d, setUniform(v, _) {
    const b = ((w) => (u.has(w) || u.set(w, n.getUniformLocation(o, w)), u.get(w)))(v);
    if (b) {
      if (_?.colorTexture) {
        d.has(v) || d.set(v, 2 + d.size);
        const w = d.get(v);
        return n.activeTexture(n.TEXTURE0 + w), n.bindTexture(n.TEXTURE_2D, _.colorTexture), n.uniform1i(b, w), void n.activeTexture(n.TEXTURE0);
      }
      typeof _ != "boolean" ? typeof _ != "number" ? _ instanceof Float32Array ? n.uniform1fv(b, _) : Array.isArray(_) && (_.length === 3 ? n.uniform3f(b, _[0], _[1], _[2]) : _.length === 4 && n.uniform4f(b, _[0], _[1], _[2], _[3])) : n.uniform1f(b, _) : n.uniform1i(b, _ ? 1 : 0);
    }
  } };
}
function yA(n, i, r, o, u) {
  n.shaderProgram ??= ym(n.drawingContext, i, r), n.brushShaderProgram ??= ym(n.drawingContext, i, o), n.watercolorShaderProgram ??= ym(n.drawingContext, i, u), n.loaded = !0;
}
function e_(n, i) {
  const r = n.drawingContext, o = i.density ?? 1, u = r.createFramebuffer(), c = Math.max(1, i.width), d = Math.max(1, i.height), h = Math.max(1, Math.round(c * o)), m = Math.max(1, Math.round(d * o)), g = i.format === "half-float";
  if (g && !r.getExtension("EXT_color_buffer_float")) throw new Error("p5.brush fills need WebGL2 with EXT_color_buffer_float.");
  const p = (function(v, _, b, w = !1) {
    const S = v.createTexture();
    return v.bindTexture(v.TEXTURE_2D, S), v.texImage2D(v.TEXTURE_2D, 0, w ? v.RGBA16F : v.RGBA, _, b, 0, v.RGBA, w ? v.HALF_FLOAT : v.UNSIGNED_BYTE, null), v.texParameteri(v.TEXTURE_2D, v.TEXTURE_MIN_FILTER, v.LINEAR), v.texParameteri(v.TEXTURE_2D, v.TEXTURE_MAG_FILTER, v.LINEAR), v.texParameteri(v.TEXTURE_2D, v.TEXTURE_WRAP_S, v.CLAMP_TO_EDGE), v.texParameteri(v.TEXTURE_2D, v.TEXTURE_WRAP_T, v.CLAMP_TO_EDGE), v.bindTexture(v.TEXTURE_2D, null), S;
  })(r, h, m, g);
  let y = null;
  if (r.bindFramebuffer(r.FRAMEBUFFER, u), r.framebufferTexture2D(r.FRAMEBUFFER, r.COLOR_ATTACHMENT0, r.TEXTURE_2D, p, 0), i.depth) {
    const v = !!i.stencil;
    y = r.createRenderbuffer(), r.bindRenderbuffer(r.RENDERBUFFER, y), r.renderbufferStorage(r.RENDERBUFFER, v ? r.DEPTH24_STENCIL8 : r.DEPTH_COMPONENT24, h, m), r.bindRenderbuffer(r.RENDERBUFFER, null), r.framebufferRenderbuffer(r.FRAMEBUFFER, v ? r.DEPTH_STENCIL_ATTACHMENT : r.DEPTH_ATTACHMENT, r.RENDERBUFFER, y);
  }
  return r.bindFramebuffer(r.FRAMEBUFFER, null), { __brushFramebuffer: !0, framebuffer: u, colorTexture: p, width: c, height: d, density: o, pixelDensity: () => o, remove() {
    r.deleteFramebuffer(u), r.deleteTexture(p), y && r.deleteRenderbuffer(y);
  } };
}
function vA(n, i, r, o, u) {
  return i?.remove?.(), e_(n, { width: r, height: o, density: u, depth: !1, stencil: !1 });
}
function xA({ renderer: n, shader: i, source: r, mask: o, color: u, pigment: c, uniforms: d, dirtyRect: h, targetIsFramebuffer: m, withScissor: g }) {
  const p = n.drawingContext, y = p.isEnabled(p.DEPTH_TEST), v = p.getParameter(p.FRAMEBUFFER_BINDING), _ = p.getParameter(p.CURRENT_PROGRAM), b = p.getParameter(p.VERTEX_ARRAY_BINDING);
  if (p.bindVertexArray(i.quadVao), p.useProgram(i.program), p.disable(p.DEPTH_TEST), p.enable(p.BLEND), p.blendEquation(p.FUNC_ADD), p.blendFunc(p.ONE, p.ONE_MINUS_SRC_ALPHA), p.activeTexture(p.TEXTURE0), p.bindTexture(p.TEXTURE_2D, r.colorTexture), p.uniform1i(i.loc_source, 0), p.activeTexture(p.TEXTURE1), p.bindTexture(p.TEXTURE_2D, o.colorTexture), p.uniform1i(i.loc_mask, 1), i.setUniform("u_targetIsFramebuffer", m), p.uniform3f(i.loc_color, u[0], u[1], u[2]), p.uniform1fv(i.loc_pigmentKS, c.ks), p.uniform1f(i.loc_pigmentLuminance, c.luminance), d) for (const w in d) i.setUniform(w, d[w]);
  p.bindFramebuffer(p.FRAMEBUFFER, null), g(p, h, () => {
    p.drawArrays(p.TRIANGLES, 0, 3);
  }, !m);
  for (let w = 1; w < 2 + i.samplerUnits.size; w++) p.activeTexture(p.TEXTURE0 + w), p.bindTexture(p.TEXTURE_2D, null);
  p.activeTexture(p.TEXTURE0), p.bindVertexArray(b), p.useProgram(_), p.bindFramebuffer(p.FRAMEBUFFER, v), y && p.enable(p.DEPTH_TEST);
}
function _A(n) {
  return (function({ renderer: i, sourceFramebuffer: r, dirtyRect: o, getTargetPixelSize: u, toScissorBox: c }) {
    const d = i.drawingContext, { width: h, height: m } = u(), g = o ? c(o) : null, p = d.getParameter(d.READ_FRAMEBUFFER_BINDING), y = d.getParameter(d.DRAW_FRAMEBUFFER_BINDING);
    return d.bindFramebuffer(d.READ_FRAMEBUFFER, null), d.bindFramebuffer(d.DRAW_FRAMEBUFFER, r.framebuffer), d.blitFramebuffer(g?.x ?? 0, g?.y ?? 0, g ? g.x + g.width : h, g ? g.y + g.height : m, g?.x ?? 0, g?.y ?? 0, g ? g.x + g.width : h, g ? g.y + g.height : m, d.COLOR_BUFFER_BIT, d.NEAREST), d.bindFramebuffer(d.READ_FRAMEBUFFER, p), d.bindFramebuffer(d.DRAW_FRAMEBUFFER, y), r;
  })(n);
}
function vm(n) {
  if (typeof n == "number") {
    const i = Math.max(0, Math.min(255, n));
    return `rgb(${i} ${i} ${i})`;
  }
  return n ?? "black";
}
function n_(n) {
  const i = ((u, c = !1) => (u.drawingContext ??= u.getContext("2d", c ? { willReadFrequently: !0 } : void 0), u.drawingContext))(n, !0), r = [], o = { canvas: n, drawingContext: i, width: n.width, height: n.height, pixels: null, _fillStyle: "#ffffff", _strokeStyle: "transparent", _lineWidth: 1, pixelDensity: () => 1, background(u) {
    i.save(), i.setTransform(1, 0, 0, 1, 0, 0), i.fillStyle = vm(u), i.fillRect(0, 0, n.width, n.height), i.restore();
  }, noSmooth() {
    i.imageSmoothingEnabled = !1;
  }, push() {
    i.save(), r.push([o._fillStyle, o._strokeStyle, o._lineWidth]);
  }, pop() {
    const u = r.pop();
    u && (i.restore(), [o._fillStyle, o._strokeStyle, o._lineWidth] = u);
  }, translate(u, c) {
    i.translate(u, c);
  }, scale(u, c = u) {
    i.scale(u, c);
  }, rotate(u) {
    i.rotate(u);
  }, noStroke() {
    o._strokeStyle = "transparent";
  }, stroke(u) {
    o._strokeStyle = vm(u);
  }, noFill() {
    o._fillStyle = "transparent";
  }, fill(u) {
    o._fillStyle = vm(u);
  }, strokeWeight(u) {
    o._lineWidth = u;
  }, rect(u, c, d, h) {
    i.beginPath(), i.rect(u, c, d, h), o._paint();
  }, circle(u, c, d) {
    i.beginPath(), i.arc(u, c, d / 2, 0, 2 * Math.PI), o._paint();
  }, ellipse(u, c, d, h) {
    i.beginPath(), i.ellipse(u, c, d / 2, h / 2, 0, 0, 2 * Math.PI), o._paint();
  }, line(u, c, d, h) {
    i.beginPath(), i.moveTo(u, c), i.lineTo(d, h), i.strokeStyle = o._strokeStyle, i.lineWidth = o._lineWidth, i.stroke();
  }, beginShape() {
    i.beginPath(), o._shapeStarted = !1;
  }, vertex(u, c) {
    o._shapeStarted ? i.lineTo(u, c) : (i.moveTo(u, c), o._shapeStarted = !0);
  }, endShape(u = !1) {
    u && i.closePath(), o._paint();
  }, loadPixels() {
    o.pixels = i.getImageData(0, 0, n.width, n.height).data;
  }, updatePixels() {
    const u = i.getImageData(0, 0, n.width, n.height);
    u.data.set(o.pixels), i.putImageData(u, 0, 0);
  }, _paint() {
    o._fillStyle !== "transparent" && (i.fillStyle = o._fillStyle, i.fill()), o._strokeStyle !== "transparent" && (i.strokeStyle = o._strokeStyle, i.lineWidth = o._lineWidth, i.stroke());
  } };
  return o;
}
function bA(n, i) {
  return n_(w4(n, i, !0));
}
function wA(n, i) {
  return new Promise((r, o) => {
    const u = globalThis.Image;
    if (!u) return void o(new Error("Standalone image brush loading requires Image support."));
    const c = new u();
    c.onload = () => {
      try {
        const d = n_(w4(c.naturalWidth, c.naturalHeight, !0));
        d.drawingContext.drawImage(c, 0, 0), i(d), r(d);
      } catch (d) {
        o(d);
      }
    }, c.onerror = () => o(new Error(`Failed to load image tip: ${n}`)), c.crossOrigin = "anonymous", c.src = n;
  });
}
var c3;
ji.prototype.fill = function(n = !1, i, r, o, u, c, d, h) {
  let m = r3();
  try {
    n !== !1 && (J4(n, i), r !== void 0 && W4(r, c, d, h), t_(o, u)), it.fill.isActive && (ho(), (function(g) {
      if (!it.fill.isActive || !it.fill.color) throw new Error("No fill color set. Call brush.fill(color) before drawing shapes.");
      if (g.vertices.length < 3 || it.fill.opacity === 0) return;
      i1 = g, nf = 1 / 0, af = 1 / 0, lf = -1 / 0, rf = -1 / 0;
      for (const [M] of g.sides) M.x < nf && (nf = M.x), M.x > lf && (lf = M.x), M.y < af && (af = M.y), M.y > rf && (rf = M.y);
      const p = [...g.vertices], y = Ot(0, 75), v = ~~(0.25 * p.length * (y < 5 ? 1 : y < 15 ? 2 : 3)), _ = it.fill.bleed_strength * (1 + it.fill.bleed_strength), b = p.map((M, z) => (z > v ? 1 : 0.3) * Ot(0.85, 1.4) * _), w = it.fill.angle == null ? (S = p.length, Math.floor(Ot(0, S))) : (function(M, z) {
        const O = Ia(z), C = O[0], H = -O[1];
        let U = 0, j = 1 / 0;
        for (let X = 0; X < M.length; X++) {
          const K = M[X].x * C + M[X].y * H;
          K < j && (j = K, U = X);
        }
        return U;
      })(p, it.fill.angle);
      var S;
      const E = p.length, R = new Array(E);
      for (let M = 0; M < E; M++) R[M] = p[(M + w) % E];
      const T = (function(M) {
        const z = M.length;
        if (z === 0) return { x: 0, y: 0 };
        if (z < 8) {
          let U = 0, j = 0;
          for (let X = 0; X < z; X++) U += M[X].x, j += M[X].y;
          return { x: U / z, y: j / z };
        }
        let O = 0, C = 0, H = 0;
        for (let U = 0; U < z; U++) {
          const j = U + 1 < z ? U + 1 : 0, X = M[U].x, K = M[U].y, P = M[j].x, D = M[j].y, q = X * D - P * K;
          O += q, C += (X + P) * q, H += (K + D) * q;
        }
        return O *= 0.5, O ? { x: C / (6 * O), y: H / (6 * O) } : { x: M[0].x, y: M[0].y };
      })(R);
      new kr(R, b, T, [], !0).fill(it.fill.color, Hl(it.fill.opacity, 0, 255, 0, 1, !0), it.fill.texture_strength);
    })(this));
  } finally {
    ((g) => {
      it.fill = { ...g };
    })(m);
  }
  return this;
}, Ll.prototype.fill = function(n, i, r) {
  r3().isActive && (this.origin && (n = this.origin[0], i = this.origin[1], r = 1), this.pol = this.genPol(n, i, r, it.fill.bleed_strength < 0.06 ? 0 : Hl(it.fill.bleed_strength, 0, 0.6, 0.2, 0.6, !0)), this.pol.fill());
}, it.wash = { color: null, opacity: 150, isActive: !1 }, ji.prototype.wash = function(n = !1, i) {
  const r = { ...it.wash };
  try {
    n !== !1 && dA(n, i), it.wash.isActive && (function(o) {
      if (!it.wash?.isActive || !it.wash.color || o.vertices.length < 3) return;
      const u = Tt.isBrush !== !1;
      Tt.isBrush = !1, u && (Tt.justChanged = !0), Tt.blend(it.wash.color);
      const c = Ml();
      $4([Jt * c.a, Jt * c.b, Jt * c.c, Jt * c.d, Jt * (c.x + ce / 2), Jt * (c.y + de / 2)]), K4(o.vertices, it.wash.opacity / 255, 4);
    })(this);
  } finally {
    it.wash = { ...r };
  }
  return this;
}, Ll.prototype.wash = function(n, i, r) {
  it.wash?.isActive && (this.origin && (n = this.origin[0], i = this.origin[1], r = 1), this.pol = this.genPol(n, i, r, 0, -1), this.pol.wash());
}, c3 = { load: function(n = Gm) {
  if (n === !1 && (n = Gm), !(function(o) {
    return (function(u) {
      return typeof HTMLCanvasElement < "u" && u instanceof HTMLCanvasElement;
    })(o) || (function(u) {
      return typeof OffscreenCanvas < "u" && u instanceof OffscreenCanvas;
    })(o);
  })(n)) throw new Error("Standalone brush.load(target) requires an HTMLCanvasElement or OffscreenCanvas.");
  const i = Im.get(n), r = i?.density ?? 1;
  N4(n, i && Math.round(i.width * r) === n.width ? i.width : n.width / r, i && Math.round(i.height * r) === n.height ? i.height : n.height / r, r);
}, syncDensity: function() {
  return _4({ Cwidth: T4, Cheight: A4, Density: Fm }), Fm;
}, isCanvasReady: function() {
  if (!Zm) throw new Error("No standalone target loaded. Call brush.load(canvasOrOffscreenCanvas) first.");
}, instance: function() {
}, activateInstance: function() {
}, deactivateInstance: function() {
}, getActiveFramebuffer: function() {
  return null;
}, isFramebufferTarget: function() {
  return arguments[0]?.__brushFramebuffer === !0;
} }, uo = { ...uo, ...c3 }, TT(), (function() {
  var n;
  n = { beginDirectMaskDraw: hA, endDirectMaskDraw: mA, resetDirectShaderTracking: gA }, qu = { ...qu, ...n };
})(), (function() {
  var n;
  n = { clearTarget: pA, ensureBlendShaderProgram: yA, ensureBlendSourceFramebuffer: vA, createFramebuffer: e_, runBlendShaderPass: xA, blitSourceToFramebuffer: _A }, Li = { ...Li, ...n };
})(), (function() {
  var n;
  n = { createTipSurface: bA, loadImageTip: wA }, bf = { ...bf, ...n };
})();
function of(n, i) {
  return n == null || i == null ? NaN : n < i ? -1 : n > i ? 1 : n >= i ? 0 : NaN;
}
function SA(n, i) {
  return n == null || i == null ? NaN : i < n ? -1 : i > n ? 1 : i >= n ? 0 : NaN;
}
function a_(n) {
  let i, r, o;
  n.length !== 2 ? (i = of, r = (h, m) => of(n(h), m), o = (h, m) => n(h) - m) : (i = n === of || n === SA ? n : EA, r = n, o = n);
  function u(h, m, g = 0, p = h.length) {
    if (g < p) {
      if (i(m, m) !== 0) return p;
      do {
        const y = g + p >>> 1;
        r(h[y], m) < 0 ? g = y + 1 : p = y;
      } while (g < p);
    }
    return g;
  }
  function c(h, m, g = 0, p = h.length) {
    if (g < p) {
      if (i(m, m) !== 0) return p;
      do {
        const y = g + p >>> 1;
        r(h[y], m) <= 0 ? g = y + 1 : p = y;
      } while (g < p);
    }
    return g;
  }
  function d(h, m, g = 0, p = h.length) {
    const y = u(h, m, g, p - 1);
    return y > g && o(h[y - 1], m) > -o(h[y], m) ? y - 1 : y;
  }
  return { left: u, center: d, right: c };
}
function EA() {
  return 0;
}
function MA(n) {
  return n === null ? NaN : +n;
}
a_(of);
a_(MA).center;
function TA(n, i) {
  let r = 0;
  for (let o of n)
    o != null && (o = +o) >= o && ++r;
  return r;
}
function AA(n, i) {
  let r, o;
  if (i === void 0)
    for (const u of n)
      u != null && (r === void 0 ? u >= u && (r = o = u) : (r > u && (r = u), o < u && (o = u)));
  else {
    let u = -1;
    for (let c of n)
      (c = i(c, ++u, n)) != null && (r === void 0 ? c >= c && (r = o = c) : (r > c && (r = c), o < c && (o = c)));
  }
  return [r, o];
}
const NA = Math.sqrt(50), CA = Math.sqrt(10), RA = Math.sqrt(2);
function zf(n, i, r) {
  const o = (i - n) / Math.max(0, r), u = Math.floor(Math.log10(o)), c = o / Math.pow(10, u), d = c >= NA ? 10 : c >= CA ? 5 : c >= RA ? 2 : 1;
  let h, m, g;
  return u < 0 ? (g = Math.pow(10, -u) / d, h = Math.round(n * g), m = Math.round(i * g), h / g < n && ++h, m / g > i && --m, g = -g) : (g = Math.pow(10, u) * d, h = Math.round(n / g), m = Math.round(i / g), h * g < n && ++h, m * g > i && --m), m < h && 0.5 <= r && r < 2 ? zf(n, i, r * 2) : [h, m, g];
}
function zA(n, i, r) {
  if (i = +i, n = +n, r = +r, !(r > 0)) return [];
  if (n === i) return [n];
  const o = i < n, [u, c, d] = o ? zf(i, n, r) : zf(n, i, r);
  if (!(c >= u)) return [];
  const h = c - u + 1, m = new Array(h);
  if (o)
    if (d < 0) for (let g = 0; g < h; ++g) m[g] = (c - g) / -d;
    else for (let g = 0; g < h; ++g) m[g] = (c - g) * d;
  else if (d < 0) for (let g = 0; g < h; ++g) m[g] = (u + g) / -d;
  else for (let g = 0; g < h; ++g) m[g] = (u + g) * d;
  return m;
}
function DA(n, i, r) {
  return i = +i, n = +n, r = +r, zf(n, i, r)[2];
}
function OA(n, i, r) {
  let o;
  for (; ; ) {
    const u = DA(n, i, r);
    if (u === o || u === 0 || !isFinite(u))
      return [n, i];
    if (u > 0) {
      const c = Math.ceil(n / u), d = Math.floor(i / u);
      n = (c - (c * u > n)) * u, i = (d + (d * u < i)) * u;
    } else if (u < 0) {
      const c = -u, d = Math.ceil(n * c), h = Math.floor(i * c);
      n = (d - (d / c > n)) / c, i = (h + (h / c < i)) / c;
    }
    o = u;
  }
}
function BA(n) {
  return Math.max(1, Math.ceil(Math.log(TA(n)) / Math.LN2) + 1);
}
var HA = Array.prototype, LA = HA.slice;
function UA(n, i) {
  return n - i;
}
function jA(n) {
  for (var i = 0, r = n.length, o = n[r - 1][1] * n[0][0] - n[r - 1][0] * n[0][1]; ++i < r; ) o += n[i - 1][1] * n[i][0] - n[i - 1][0] * n[i][1];
  return o;
}
var f3 = (n) => () => n;
function YA(n, i) {
  for (var r = -1, o = i.length, u; ++r < o; ) if (u = XA(n, i[r])) return u;
  return 0;
}
function XA(n, i) {
  for (var r = i[0], o = i[1], u = -1, c = 0, d = n.length, h = d - 1; c < d; h = c++) {
    var m = n[c], g = m[0], p = m[1], y = n[h], v = y[0], _ = y[1];
    if (VA(m, y, i)) return 0;
    p > o != _ > o && r < (v - g) * (o - p) / (_ - p) + g && (u = -u);
  }
  return u;
}
function VA(n, i, r) {
  var o;
  return qA(n, i, r) && kA(n[o = +(n[0] === i[0])], r[o], i[o]);
}
function qA(n, i, r) {
  return (i[0] - n[0]) * (r[1] - n[1]) === (r[0] - n[0]) * (i[1] - n[1]);
}
function kA(n, i, r) {
  return n <= i && i <= r || r <= i && i <= n;
}
function IA() {
}
var ka = [
  [],
  [[[1, 1.5], [0.5, 1]]],
  [[[1.5, 1], [1, 1.5]]],
  [[[1.5, 1], [0.5, 1]]],
  [[[1, 0.5], [1.5, 1]]],
  [[[1, 1.5], [0.5, 1]], [[1, 0.5], [1.5, 1]]],
  [[[1, 0.5], [1, 1.5]]],
  [[[1, 0.5], [0.5, 1]]],
  [[[0.5, 1], [1, 0.5]]],
  [[[1, 1.5], [1, 0.5]]],
  [[[0.5, 1], [1, 0.5]], [[1.5, 1], [1, 1.5]]],
  [[[1.5, 1], [1, 0.5]]],
  [[[0.5, 1], [1.5, 1]]],
  [[[1, 1.5], [1.5, 1]]],
  [[[0.5, 1], [1, 1.5]]],
  []
];
function GA() {
  var n = 1, i = 1, r = BA, o = m;
  function u(g) {
    var p = r(g);
    if (Array.isArray(p))
      p = p.slice().sort(UA);
    else {
      const y = AA(g, ZA);
      for (p = zA(...OA(y[0], y[1], p), p); p[p.length - 1] >= y[1]; ) p.pop();
      for (; p[1] < y[0]; ) p.shift();
    }
    return p.map((y) => c(g, y));
  }
  function c(g, p) {
    const y = p == null ? NaN : +p;
    if (isNaN(y)) throw new Error(`invalid value: ${p}`);
    var v = [], _ = [];
    return d(g, y, function(b) {
      o(b, g, y), jA(b) > 0 ? v.push([b]) : _.push(b);
    }), _.forEach(function(b) {
      for (var w = 0, S = v.length, E; w < S; ++w)
        if (YA((E = v[w])[0], b) !== -1) {
          E.push(b);
          return;
        }
    }), {
      type: "MultiPolygon",
      value: p,
      coordinates: v
    };
  }
  function d(g, p, y) {
    var v = new Array(), _ = new Array(), b, w, S, E, R, T;
    for (b = w = -1, E = gl(g[0], p), ka[E << 1].forEach(M); ++b < n - 1; )
      S = E, E = gl(g[b + 1], p), ka[S | E << 1].forEach(M);
    for (ka[E << 0].forEach(M); ++w < i - 1; ) {
      for (b = -1, E = gl(g[w * n + n], p), R = gl(g[w * n], p), ka[E << 1 | R << 2].forEach(M); ++b < n - 1; )
        S = E, E = gl(g[w * n + n + b + 1], p), T = R, R = gl(g[w * n + b + 1], p), ka[S | E << 1 | R << 2 | T << 3].forEach(M);
      ka[E | R << 3].forEach(M);
    }
    for (b = -1, R = g[w * n] >= p, ka[R << 2].forEach(M); ++b < n - 1; )
      T = R, R = gl(g[w * n + b + 1], p), ka[R << 2 | T << 3].forEach(M);
    ka[R << 3].forEach(M);
    function M(z) {
      var O = [z[0][0] + b, z[0][1] + w], C = [z[1][0] + b, z[1][1] + w], H = h(O), U = h(C), j, X;
      (j = _[H]) ? (X = v[U]) ? (delete _[j.end], delete v[X.start], j === X ? (j.ring.push(C), y(j.ring)) : v[j.start] = _[X.end] = { start: j.start, end: X.end, ring: j.ring.concat(X.ring) }) : (delete _[j.end], j.ring.push(C), _[j.end = U] = j) : (j = v[U]) ? (X = _[H]) ? (delete v[j.start], delete _[X.end], j === X ? (j.ring.push(C), y(j.ring)) : v[X.start] = _[j.end] = { start: X.start, end: j.end, ring: X.ring.concat(j.ring) }) : (delete v[j.start], j.ring.unshift(O), v[j.start = H] = j) : v[H] = _[U] = { start: H, end: U, ring: [O, C] };
    }
  }
  function h(g) {
    return g[0] * 2 + g[1] * (n + 1) * 4;
  }
  function m(g, p, y) {
    g.forEach(function(v) {
      var _ = v[0], b = v[1], w = _ | 0, S = b | 0, E = xm(p[S * n + w]);
      _ > 0 && _ < n && w === _ && (v[0] = d3(_, xm(p[S * n + w - 1]), E, y)), b > 0 && b < i && S === b && (v[1] = d3(b, xm(p[(S - 1) * n + w]), E, y));
    });
  }
  return u.contour = c, u.size = function(g) {
    if (!arguments.length) return [n, i];
    var p = Math.floor(g[0]), y = Math.floor(g[1]);
    if (!(p >= 0 && y >= 0)) throw new Error("invalid size");
    return n = p, i = y, u;
  }, u.thresholds = function(g) {
    return arguments.length ? (r = typeof g == "function" ? g : Array.isArray(g) ? f3(LA.call(g)) : f3(g), u) : r;
  }, u.smooth = function(g) {
    return arguments.length ? (o = g ? m : IA, u) : o === m;
  }, u;
}
function ZA(n) {
  return isFinite(n) ? n : NaN;
}
function gl(n, i) {
  return n == null ? !1 : +n >= i;
}
function xm(n) {
  return n == null || isNaN(n = +n) ? -1 / 0 : n;
}
function d3(n, i, r, o) {
  const u = o - i, c = r - i, d = isFinite(u) || isFinite(c) ? u / c : Math.sign(u) / Math.sign(c);
  return isNaN(d) ? n : n + d - 0.5;
}
const Al = (n) => {
  const i = parseInt(n.replace("#", ""), 16);
  return [i >> 16 & 255, i >> 8 & 255, i & 255];
}, i_ = (n) => "#" + n.map((i) => Math.round(Math.max(0, Math.min(255, i))).toString(16).padStart(2, "0")).join("");
function Fa([n, i, r]) {
  const o = (y) => (y /= 255, y > 0.04045 ? ((y + 0.055) / 1.055) ** 2.4 : y / 12.92), u = o(n), c = o(i), d = o(r), h = (y) => y > 8856e-6 ? Math.cbrt(y) : 7.787 * y + 16 / 116, m = h((u * 0.4124 + c * 0.3576 + d * 0.1805) / 0.95047), g = h(u * 0.2126 + c * 0.7152 + d * 0.0722), p = h((u * 0.0193 + c * 0.1192 + d * 0.9505) / 1.08883);
  return [116 * g - 16, 500 * (m - g), 200 * (g - p)];
}
const G1 = (n, i) => {
  const r = Fa(Al(n)), o = Fa(Al(i));
  return Math.hypot(r[0] - o[0], r[1] - o[1], r[2] - o[2]);
}, Gc = /* @__PURE__ */ new Map();
function Kf(n) {
  return Gc.has(n) || Gc.set(n, new Promise((i, r) => {
    const o = new Image();
    o.crossOrigin = "anonymous", o.onload = () => i(o), o.onerror = () => {
      Gc.delete(n), r(new Error("Image could not be read"));
    }, o.src = n;
  })), Gc.get(n);
}
function l_(n, i = { x: 0, y: 0, w: 1, h: 1 }, r = 64, o) {
  const u = o ?? Math.max(4, Math.round(r * i.h * n.naturalHeight / (i.w * n.naturalWidth))), c = document.createElement("canvas");
  c.width = r, c.height = u;
  const d = c.getContext("2d", { willReadFrequently: !0 });
  d.drawImage(n, i.x * n.naturalWidth, i.y * n.naturalHeight, i.w * n.naturalWidth, i.h * n.naturalHeight, 0, 0, r, u);
  const h = d.getImageData(0, 0, r, u).data, m = [];
  for (let g = 0; g < h.length; g += 4) m.push([h[g], h[g + 1], h[g + 2]]);
  return { px: m, w: r, h: u };
}
function r_(n, i = 5, r = 10) {
  if (!n.length) return [];
  const o = Math.max(1, Math.floor(n.length / i));
  let u = Array.from({ length: i }, (m, g) => n[Math.min(n.length - 1, g * o)]), c = [];
  for (let m = 0; m < r; m++) {
    c = n.map((p) => {
      let y = 0, v = 1 / 0;
      return u.forEach((_, b) => {
        const w = (p[0] - _[0]) ** 2 + (p[1] - _[1]) ** 2 + (p[2] - _[2]) ** 2;
        w < v && (v = w, y = b);
      }), y;
    });
    const g = u.map(() => [0, 0, 0, 0]);
    n.forEach((p, y) => {
      const v = g[c[y]];
      v[0] += p[0], v[1] += p[1], v[2] += p[2], v[3]++;
    }), u = g.map((p, y) => p[3] ? [p[0] / p[3], p[1] / p[3], p[2] / p[3]] : u[y]);
  }
  const d = u.map((m, g) => c.filter((p) => p === g).length), h = [];
  return u.map((m, g) => ({ hex: i_(m), share: d[g] / n.length })).sort((m, g) => g.share - m.share).forEach((m) => {
    if (m.share < 0.02) return;
    const g = h.find((p) => G1(p.hex, m.hex) < 9);
    g ? g.share += m.share : h.push(m);
  }), h.map((m) => m.hex);
}
const co = "#f6f1e7", h3 = 340;
let pu = null, _m = [0, 0], l1 = !1;
function FA(n, i) {
  if (l1) return null;
  if (pu && _m[0] === n && _m[1] === i) return pu;
  try {
    if (!document.createElement("canvas").getContext("webgl2")) throw new Error("WebGL2 is off");
    return pu?.remove(), pu = CT(n, i, { parent: null, id: "om-brush-" + n + "x" + i }), GT(1.2), _m = [n, i], pu;
  } catch {
    return l1 = !0, null;
  }
}
const QA = () => !l1;
async function $A(n, i, r, o) {
  const u = await Kf(n), c = h3, d = Math.round(h3 * 1.25), h = d / c, m = u.naturalHeight / u.naturalWidth, g = m > h ? { x: 0, y: (1 - h / m) / 2, w: 1, h: h / m } : { x: (1 - m / h) / 2, y: 0, w: m / h, h: 1 }, p = 72, y = Math.round(p * d / c), { px: v } = l_(u, g, p, y), _ = i.slice(0, 6), b = _.map((U) => Fa(Al(U))), w = Fa(Al(co)), S = v.map((U) => {
    const j = Fa(U), X = Math.hypot(j[0] - w[0], j[1] - w[1], j[2] - w[2]);
    let K = -1, P = X * 1.15;
    return b.forEach((D, q) => {
      const L = Math.hypot(j[0] - D[0], j[1] - D[1], j[2] - D[2]);
      L < P && (P = L, K = q);
    }), K;
  }), E = r.seed + [...o].reduce((U, j) => U * 31 + j.charCodeAt(0) >>> 0, 7) % 1e5, R = FA(c, d);
  if (!R) return KA(S, p, y, _, c, d, E);
  NT(co), zT(E), DT(E), ST(), MT(-c / 2, -d / 2), Fx();
  const T = Math.round(255 * (1 - r.transparency / 100 * 0.55)), M = 0.04 + r.softness / 100 * 0.3, z = 0.15 + r.detail / 100 * 0.75, O = (U) => U.map((j, X) => {
    const K = X % p, P = Math.floor(X / p);
    let D = 0, q = 0;
    for (let L = -1; L <= 1; L++) for (let V = -1; V <= 1; V++) {
      const k = K + L, Z = P + V;
      k >= 0 && Z >= 0 && k < p && Z < y && (D += U[Z * p + k], q++);
    }
    return D / q;
  }), C = _.map((U, j) => ({ c: U, i: j, L: Fa(Al(U))[0] })).sort((U, j) => j.L - U.L), H = [];
  for (const { c: U, i: j, L: X } of C) {
    const K = S.map((q) => q === j ? 1 : 0), P = r.softness > 40 ? O(K) : K;
    if (K.reduce((q, L) => q + L, 0) < 4) continue;
    const [D] = GA().size([p, y]).thresholds([0.5])(P);
    for (const q of D.coordinates) {
      const L = q[0];
      if (!L || L.length < 8) continue;
      const V = L.filter((k, Z) => Z % 2 === 0).map(([k, Z]) => [k / p * c, Z / y * d]);
      J4(U, T), W4(M, "out"), t_(z, 0.35), Bx(V), H.push({ c: U, L: X, pts: V });
    }
  }
  if (r.lines !== !1) {
    const U = Math.min(...H.map((j) => j.L));
    fA();
    for (const j of H) j.L < U + 18 && j.pts.length > 10 && (I1("HB", j.c, 0.7), Bx(j.pts));
    Fx();
  }
  return ET(), AT(), R.toDataURL("image/jpeg", 0.8);
}
function KA(n, i, r, o, u, c, d) {
  const h = document.createElement("canvas");
  h.width = u, h.height = c;
  const m = h.getContext("2d");
  let g = d;
  const p = () => (g = g * 16807 % 2147483647) / 2147483647;
  return m.fillStyle = co, m.fillRect(0, 0, u, c), n.forEach((y, v) => {
    y < 0 || (m.globalAlpha = 0.55 + p() * 0.2, m.fillStyle = o[y], m.fillRect(v % i / i * u - 2, Math.floor(v / i) / r * c - 2, u / i + 4, c / r + 4));
  }), h.toDataURL("image/jpeg", 0.8);
}
async function m3(n, i, r = 0.75) {
  const o = await Kf(n), u = document.createElement("canvas");
  u.width = o.naturalWidth, u.height = o.naturalHeight;
  const c = u.getContext("2d", { willReadFrequently: !0 });
  c.drawImage(o, 0, 0);
  const d = c.getImageData(0, 0, u.width, u.height), h = d.data, m = [...i, co].map(Al), g = m.map(Fa), p = /* @__PURE__ */ new Map();
  for (let y = 0; y < h.length; y += 4) {
    const v = h[y] >> 3 << 10 | h[y + 1] >> 3 << 5 | h[y + 2] >> 3;
    let _ = p.get(v);
    if (!_) {
      const b = Fa([h[y], h[y + 1], h[y + 2]]);
      let w = 0, S = 1 / 0;
      g.forEach((E, R) => {
        const T = (b[0] - E[0]) ** 2 + (b[1] - E[1]) ** 2 + (b[2] - E[2]) ** 2;
        T < S && (S = T, w = R);
      }), _ = m[w], p.set(v, _);
    }
    h[y] += (_[0] - h[y]) * r, h[y + 1] += (_[1] - h[y + 1]) * r, h[y + 2] += (_[2] - h[y + 2]) * r;
  }
  return c.putImageData(d, 0, 0), u.toDataURL("image/jpeg", 0.82);
}
async function PA(n) {
  const i = await Kf(n), { px: r } = l_(i, { x: 0.05, y: 0.05, w: 0.9, h: 0.9 }, 56), o = r.filter((h) => G1(i_(h), co) > 8), u = o.length > 20 ? o : r, c = u.reduce((h, m) => [h[0] + m[0] / u.length, h[1] + m[1] / u.length, h[2] + m[2] / u.length], [0, 0, 0]), d = Fa(c);
  return { palette: r_(u, 3), ab: [d[1], d[2]] };
}
const JA = { refs: "References", style: "Style file", prompt: "Prompt", brush: "Renderer A", model: "Renderer B", check: "Check", output: "Output" }, WA = { refs: [null, "image"], style: [null, "style"], prompt: ["text", "text"], brush: ["text", "image"], model: ["text", "image"], check: ["image", "image"], output: ["image", null] }, r1 = 0.04;
function tN(n) {
  const i = [
    { id: "refs", type: "om", position: { x: 0, y: 0 }, data: { kind: "refs", module: "references", count: 12 } },
    { id: "style", type: "om", position: { x: 300, y: 0 }, data: { kind: "style", styleId: n } },
    { id: "prompt", type: "om", position: { x: 150, y: 210 }, data: { kind: "prompt", text: "Loose watercolour on warm paper. Keep the subject readable." } },
    { id: "A", type: "om", position: { x: 0, y: 430 }, data: { kind: "brush", detail: 45, transparency: 60, softness: 35, seed: 1e3 + Math.floor(Math.random() * 9e3), locked: !0 } },
    { id: "B", type: "om", position: { x: 300, y: 430 }, data: { kind: "model" } },
    { id: "check", type: "om", position: { x: 150, y: 640 }, data: { kind: "check", threshold: 2.2 } },
    { id: "output", type: "om", position: { x: 150, y: 820 }, data: { kind: "output" } }
  ], r = [["refs", "prompt"], ["style", "prompt"], ["prompt", "A"], ["prompt", "B"], ["A", "check"], ["B", "check"], ["check", "output"]].map(([o, u]) => ({ id: `${o}-${u}`, source: o, target: u, type: "smoothstep" }));
  return { nodes: i, edges: r };
}
const o_ = at.createContext(null);
function o1({ colors: n }) {
  return n?.length ? /* @__PURE__ */ N.jsx("span", { className: "wf-sw", children: n.map((i) => /* @__PURE__ */ N.jsx("i", { style: { background: i }, title: i }, i)) }) : null;
}
function u_(n, i) {
  const r = n.filter((u) => u.photo && u.capture !== "Workflow output");
  return (i.ids?.length ? r.filter((u) => i.ids.includes(u.id)) : r.filter((u) => !i.module || u.moduleId === i.module)).slice(0, i.count ?? 12);
}
function eN({ id: n, data: i, selected: r }) {
  const o = i, u = o.kind, { refs: c, styles: d, outputs: h, patch: m, moduleName: g } = at.useContext(o_), [p, y] = WA[u];
  let v = "", _ = null;
  if (u === "refs") {
    const b = u_(c, o);
    v = o.ids?.length ? "Picked saves" : g(o.module), _ = /* @__PURE__ */ N.jsxs(N.Fragment, { children: [
      /* @__PURE__ */ N.jsx("div", { className: "wf-thumbs", children: b.slice(0, 5).map((w) => /* @__PURE__ */ N.jsx("img", { src: w.photo, alt: "", referrerPolicy: "no-referrer" }, w.id)) }),
      /* @__PURE__ */ N.jsxs("span", { className: "wf-muted", children: [
        b.length,
        " saves from your library"
      ] })
    ] });
  }
  if (u === "style") {
    const b = d.find((w) => w.id === o.styleId);
    v = b?.name ?? "No style file", _ = b ? /* @__PURE__ */ N.jsxs(N.Fragment, { children: [
      /* @__PURE__ */ N.jsx(o1, { colors: b.palette }),
      /* @__PURE__ */ N.jsx("span", { className: "wf-muted", children: b.avoid.length ? `Avoids ${b.avoid.slice(0, 2).join(", ").toLowerCase()}` : "No avoid list yet" })
    ] }) : /* @__PURE__ */ N.jsx("span", { className: "wf-muted", children: "Make one in Style files, or the palette comes from the saves." });
  }
  if (u === "prompt" && (v = "Prompt", _ = /* @__PURE__ */ N.jsx("textarea", { className: "nodrag wf-text", "aria-label": "Prompt text", value: o.text, onChange: (b) => m(n, { text: b.target.value }) })), u === "brush" && (v = "p5.brush watercolour", _ = /* @__PURE__ */ N.jsxs("span", { className: "wf-muted", children: [
    "Seed ",
    o.seed,
    o.locked ? " · locked" : "",
    " · detail ",
    o.detail,
    " · softness ",
    o.softness
  ] })), u === "model" && (v = "Watercolour, image model", _ = /* @__PURE__ */ N.jsx("span", { className: "wf-muted", children: "Gemini image model via Vercel AI Gateway. Varies run to run." })), u === "check" && (v = "Consistency check", _ = /* @__PURE__ */ N.jsx("span", { className: "wf-muted", children: "Flags outputs whose colours drift from the rest of the set." })), u === "output") {
    v = "Back to Library";
    const b = h.filter((w) => w.renderer === "A" && w.run === 0).slice(0, 5);
    _ = b.length ? /* @__PURE__ */ N.jsx("div", { className: "wf-thumbs", children: b.map((w) => /* @__PURE__ */ N.jsx("img", { src: w.url, alt: "" }, w.id)) }) : /* @__PURE__ */ N.jsx("span", { className: "wf-muted", children: "Kept outputs return to your Library with their trail." });
  }
  return /* @__PURE__ */ N.jsxs("div", { className: `wf-node ${r ? "is-selected" : ""}`, children: [
    p && /* @__PURE__ */ N.jsx(oo, { type: "target", position: zt.Top, className: `wf-port ${p}` }),
    /* @__PURE__ */ N.jsx("small", { children: JA[u] }),
    /* @__PURE__ */ N.jsx("strong", { children: v }),
    _,
    y && /* @__PURE__ */ N.jsx(oo, { type: "source", position: zt.Bottom, className: `wf-port ${y}` })
  ] });
}
const nN = { om: eN };
function aN() {
  const n = y4(), [i, r] = at.useState(0), o = () => r((y) => y + 1), u = n.db;
  Array.isArray(u.workflows) || (u.workflows = []);
  const c = u.refs, d = u.styles || [], [h, m] = at.useState(() => u.workflows[0]?.id || ""), g = u.workflows.find((y) => y.id === h), p = () => {
    const y = tN(d[0]?.id || ""), v = { id: n.uid(), name: "Watercolour set", nodes: y.nodes, edges: y.edges, version: 1, updated: (/* @__PURE__ */ new Date()).toISOString() };
    u.workflows.push(v), n.save(), m(v.id);
  };
  return g ? /* @__PURE__ */ N.jsx(iN, { wf: g, refs: c, styles: d, tick: i, refresh: o, all: u.workflows, onPick: m, onNew: p }, g.id) : /* @__PURE__ */ N.jsxs("div", { className: "wf-empty", children: [
    /* @__PURE__ */ N.jsx("h1", { children: "Workflows" }),
    /* @__PURE__ */ N.jsx("p", { children: "A workflow is a process you can see, change and run again: your saves, a style file, a prompt, a renderer and a check. Build it on the canvas or by talking." }),
    /* @__PURE__ */ N.jsx("button", { type: "button", className: "primary", onClick: p, children: "New workflow" }),
    !c.some((y) => y.photo) && /* @__PURE__ */ N.jsx("p", { className: "wf-muted", children: "Your Library has no images yet. Import from Pinterest first." })
  ] });
}
function iN({ wf: n, refs: i, styles: r, refresh: o, all: u, onPick: c, onNew: d }) {
  const h = y4(), [m, g, p] = jM(n.nodes), [y, v, _] = YM(n.edges), [b, w] = at.useState(null), [S, E] = at.useState("talk"), [R, T] = at.useState("outputs"), [M, z] = at.useState([]), O = at.useRef([]);
  at.useEffect(() => {
    O.current = M;
  }, [M]);
  const [C, H] = at.useState(""), [U, j] = at.useState(0), [X, K] = at.useState(null), [P, D] = at.useState(!1), [q, L] = at.useState(!1), [V, k] = at.useState([
    { me: !1, text: `This workflow paints your saves as watercolour. A is p5.brush: it uses only your locked colours and gives the same picture every run. B is an image model: more painterly, different every run.

Try "compare", "run all", "softer", "use style …", or describe a change.` }
  ]), [Z, W] = at.useState(""), st = at.useRef(null), pt = at.useRef(null);
  at.useEffect(() => {
    pt.current?.scrollIntoView({ block: "end" });
  }, [V]), at.useEffect(() => {
    n.nodes = m, n.edges = y, n.updated = (/* @__PURE__ */ new Date()).toISOString(), h.save();
  }, [m, y]);
  const vt = at.useCallback((G, yt) => g((bt) => bt.map((Nt) => Nt.id === G ? { ...Nt, data: { ...Nt.data, ...yt } } : Nt)), [g]), B = (G) => m.find((yt) => yt.data.kind === G), nt = (G) => B(G)?.data ?? {}, mt = at.useCallback((G) => v((yt) => V5({ ...G, type: "smoothstep" }, yt)), [v]), ut = r.find((G) => G.id === nt("style").styleId), tt = u_(i, nt("refs"));
  async function gt() {
    if (ut?.palette.length) return ut.palette;
    const G = [];
    for (const yt of tt.slice(0, 12)) for (const bt of await h.ensurePalette(yt)) G1(bt, co) > 12 && G.push(Al(bt));
    return r_(G, 5, 12);
  }
  const xt = () => {
    const G = nt("brush");
    return { detail: G.detail ?? 40, transparency: G.transparency ?? 70, softness: G.softness ?? 55, seed: G.locked ? G.seed : Math.floor(Math.random() * 1e6), lines: G.lines !== !1 && !ut?.avoid.some((yt) => /outline|line/i.test(yt)) };
  };
  async function dt(G) {
    const yt = await Kf(h.pixelSrc(G)), bt = Math.min(1, 640 / Math.max(yt.naturalWidth, yt.naturalHeight)), Nt = document.createElement("canvas");
    return Nt.width = Math.round(yt.naturalWidth * bt), Nt.height = Math.round(yt.naturalHeight * bt), Nt.getContext("2d").drawImage(yt, 0, 0, Nt.width, Nt.height), Nt.toDataURL("image/jpeg", 0.85);
  }
  async function ht(G, yt, bt) {
    let Nt = await $A(h.pixelSrc(G), yt, xt(), G.id);
    const Dt = !!ut?.snap?.includes(G.id);
    return Dt && (Nt = await m3(Nt, yt)), { id: `A-${G.id}-${bt}`, ref: G, url: Nt, renderer: "A", run: bt, fixed: Dt };
  }
  async function St(G, yt, bt) {
    const Nt = await fetch("/api/render", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ image: await dt(G), palette: yt, keep: ut?.keep, avoid: ut?.avoid, note: nt("prompt").text }) }), Dt = await Nt.json().catch(() => ({}));
    if (!Nt.ok) throw new Error(Dt.error || "The image model failed.");
    return { id: `B-${G.id}-${bt}`, ref: G, url: Dt.image, renderer: "B", run: bt };
  }
  async function Bt(G, yt, bt) {
    for (const Xt of G) {
      const Kt = await PA(Xt.url);
      Xt.palette = Kt.palette, Xt.ab = Kt.ab;
    }
    const Nt = (Xt) => {
      const Kt = [...Xt].sort((_e, Cn) => _e - Cn);
      return Kt[Math.floor(Kt.length / 2)] ?? 0;
    }, Dt = bt ?? [Nt(G.map((Xt) => Xt.ab[0])), Nt(G.map((Xt) => Xt.ab[1]))];
    bt || (st.current = Dt), G.forEach((Xt) => {
      Xt.drift = Math.hypot(Xt.ab[0] - Dt[0], Xt.ab[1] - Dt[1]);
    });
    const Se = Math.max(2, Nt(G.map((Xt) => Xt.drift ?? 0)));
    return G.forEach((Xt) => {
      Xt.flag = !Xt.fixed && (Xt.drift ?? 0) > Math.max(Se * yt, 9);
    }), G;
  }
  const Et = (G, yt = !1) => k((bt) => [...bt, { me: yt, text: G }]), Ut = () => nt("check").threshold ?? 2.2;
  async function jt(G, yt = !0) {
    if (!tt.length)
      return Et("There are no images in this input. Import from Pinterest, or change the References node."), [];
    const bt = await gt(), Nt = yt && !!B("model"), Dt = [];
    if (G === "few" && tt.slice(0, 3).forEach((_e) => Dt.push(() => ht(_e, bt, 0))), G === "all" && tt.forEach((_e) => Dt.push(() => ht(_e, bt, 0))), G === "compare") {
      for (const _e of [0, 1]) tt.slice(0, 3).forEach((Cn) => Dt.push(() => ht(Cn, bt, _e)));
      if (Nt) for (const _e of [0, 1]) tt.slice(0, 3).forEach((Cn) => Dt.push(() => St(Cn, bt, _e)));
    }
    H(G === "all" ? `Painting ${tt.length} saves` : G === "compare" ? "Comparing A and B" : "Painting 3 saves"), j(0), T(G === "compare" ? "compare" : G === "all" ? "batch" : "outputs");
    const Se = [], Xt = [];
    for (const [_e, Cn] of Dt.entries()) {
      try {
        Se.push(await Cn());
      } catch (Ul) {
        Xt.push(Ul.message);
      }
      j((_e + 1) / Dt.length), _e % 3 === 2 && z([...Se]);
    }
    const Kt = await Bt(Se, Ut());
    return z(Kt), O.current = Kt, H(""), Xt.length && Et(`${Xt.length} render${Xt.length === 1 ? "" : "s"} failed: ${[...new Set(Xt)].join(" ")}`), G === "compare" && L(!0), Kt;
  }
  function Lt(G) {
    if (!B("model")) return G(!1);
    K({ count: Math.min(3, tt.length) * 2, go: G });
  }
  const ae = (G, yt) => {
    const bt = /* @__PURE__ */ new Map();
    return G.filter((Nt) => Nt.renderer === yt).forEach((Nt) => bt.set(Nt.ref.id, [...bt.get(Nt.ref.id) ?? [], Nt.url])), [...bt.values()].length > 0 && [...bt.values()].every((Nt) => Nt.every((Dt) => Dt === Nt[0]));
  };
  async function ge() {
    Lt(async (G) => {
      const yt = await jt("compare", G), bt = ae(yt, "A"), Nt = ae(yt, "B");
      Et(`Done. A: ${bt ? "identical on both runs" : "runs differ"}. ${yt.some((Dt) => Dt.renderer === "B") ? `B: ${Nt ? "identical" : "different every run"}. ` : ""}${yt.filter((Dt) => Dt.flag).length} output(s) drifted from the set.`);
    });
  }
  async function ye() {
    const G = await jt("all"), yt = G.filter((bt) => bt.flag);
    Et(`${G.length - yt.length} of ${G.length} sit together as one set.${yt.length ? ` Drifted: ${yt.map((bt) => bt.ref.title).join(", ")}. Fix them in the Batch tab.` : ""}`);
  }
  async function nn(G) {
    const yt = await gt(), bt = await m3(G.url, yt), [Nt] = await Bt([{ ...G, url: bt, fixed: !0 }], 99, st.current ?? void 0);
    Nt.flag = !1, z((Dt) => Dt.map((Se) => Se.id === G.id ? Nt : Se)), ut && (ut.snap = [.../* @__PURE__ */ new Set([...ut.snap || [], G.ref.id])], h.bumpStyle(ut, `Snap “${G.ref.title}” to the locked palette on every run`)), h.show(ut ? "Fixed. The style file will apply this fix on every run." : "Fixed for this run."), o();
  }
  function Ie(G) {
    const yt = M.filter((Dt) => Dt.renderer === G && Dt.run === 0), bt = xt(), Nt = yt.map((Dt) => ({
      id: h.uid(),
      title: `${Dt.ref.title}, watercolour`,
      kind: "Image",
      photo: Dt.url,
      source: "OuterMind workflow",
      credit: `Painted from “${Dt.ref.title}”${Dt.ref.credit ? ` (${Dt.ref.credit})` : ""}`,
      sourceContext: `${n.name} · ${G === "A" ? `p5.brush, seed ${bt.seed}` : "image model"}${ut ? ` · ${ut.name} ${ut.versions.at(-1)?.v ?? ""}` : ""}`,
      sourceUrl: Dt.ref.sourceUrl,
      reason: "",
      capture: "Workflow output",
      linked: [Dt.ref.id],
      moduleId: "references",
      collectedAt: (/* @__PURE__ */ new Date()).toISOString(),
      palette: Dt.palette
    }));
    if (h.db.refs = [...Nt, ...h.db.refs], q && ut) {
      const Dt = G === "A" ? "Image-model renders: colours and layout change on every run" : "Procedural renders: too even and repetitive for this project";
      ut.avoid.includes(Dt) || (ut.avoid = [...ut.avoid, Dt], h.bumpStyle(ut, `Learned from your pick: avoid ${Dt.toLowerCase()}`));
    }
    if (n.version += 1, !h.save()) {
      h.show("Your browser storage is full, so the outputs were not kept.");
      return;
    }
    h.show(`Kept ${Nt.length} outputs in your Library, linked to the saves they came from.`), D(!1), o(), h.refresh();
  }
  async function Ce(G) {
    const yt = G.toLowerCase().trim();
    Et(G, !0);
    const bt = B("brush"), Nt = Number((yt.match(/(\d{1,3})/) ?? [])[1]), Dt = (Xt, Kt) => {
      bt && (vt(bt.id, { [Xt]: Math.max(0, Math.min(100, Kt)) }), w(bt.id));
    };
    if (/^(help|\?)/.test(yt)) return Et("Try: compare · run · run all · softer · more detail · transparency 60 · lock seed · new seed · use style <name> · only <n> saves · add image model · remove image model · explain. Anything else goes into the prompt.");
    if (/compare/.test(yt)) return ge();
    if (/run (all|everything|the set)|batch/.test(yt)) return ye();
    if (/^run|^go$|try it/.test(yt))
      return await jt("few"), Et('Painted the first 3. Say "run all" for the whole set.');
    if (/soft/.test(yt))
      return Dt("softness", Nt || bt?.data?.softness + 15), Et("Softer edges on A.");
    if (/detail|grain|texture/.test(yt))
      return Dt("detail", Nt || bt?.data?.detail + 15), Et("More paper grain and detail on A.");
    if (/transparen|lighter|wash/.test(yt))
      return Dt("transparency", Nt || bt?.data?.transparency + 10), Et("Lighter washes on A.");
    if (/unlock seed/.test(yt))
      return bt && vt(bt.id, { locked: !1 }), Et("Seed unlocked. A will now vary every run, like an image model.");
    if (/lock seed|same every/.test(yt))
      return bt && vt(bt.id, { locked: !0 }), Et("Seed locked. Same input, same picture.");
    if (/new seed|reroll/.test(yt))
      return bt && vt(bt.id, { seed: 1e3 + Math.floor(Math.random() * 9e3), locked: !0 }), Et("New seed, still locked.");
    if (/use style|style file/.test(yt)) {
      const Xt = r.find((_e) => yt.includes(_e.name.toLowerCase())) ?? r[0], Kt = B("style");
      return Xt ? (Kt && vt(Kt.id, { styleId: Xt.id }), Et(`Locked to ${Xt.name}: ${Xt.palette.length} colours, ${Xt.avoid.length} things to avoid.`)) : Et("You have no style files yet. Crop a few saves, then make one in Style files.");
    }
    if (/only (\d+)|(\d+) saves/.test(yt) && Nt) {
      const Xt = B("refs");
      return Xt && vt(Xt.id, { count: Nt }), Et(`Input set to ${Nt} saves.`);
    }
    if (/add .*(image|model|gemini)/.test(yt))
      return B("model") || Te("model"), Et("Added the image model as Renderer B.");
    if (/remove .*(image|model|b\b)/.test(yt)) {
      const Xt = B("model");
      return Xt && (g((Kt) => Kt.filter((_e) => _e.id !== Xt.id)), v((Kt) => Kt.filter((_e) => _e.source !== Xt.id && _e.target !== Xt.id))), Et("Removed Renderer B.");
    }
    if (/explain|what does/.test(yt)) return Et(`Takes ${tt.length} saves, locks colours to ${ut ? ut.name : "the saves’ own palette"}, paints them with ${[B("brush") && "p5.brush (A)", B("model") && "an image model (B)"].filter(Boolean).join(" and ")}, checks the set for colour drift, and keeps what you choose in the Library.`);
    const Se = B("prompt");
    Se && (vt(Se.id, { text: `${Se.data.text} ${G}`.trim() }), w(Se.id)), Et(`Added to the prompt: "${G}".`);
  }
  function Te(G) {
    const yt = B(G);
    if (yt && G !== "refs") {
      w(yt.id);
      return;
    }
    const bt = `${G}-${Date.now().toString(36)}`, Nt = { refs: { module: "references", count: 12 }, style: { styleId: r[0]?.id || "" }, prompt: { text: "" }, brush: { detail: 40, transparency: 60, softness: 35, seed: 4242, locked: !0 }, model: {}, check: { threshold: 2.2 }, output: {} };
    g((Se) => [...Se, { id: bt, type: "om", position: { x: 520, y: 300 + Se.length * 16 }, data: { kind: G, ...Nt[G] } }]);
    const Dt = B("prompt");
    Dt && (G === "brush" || G === "model") && v((Se) => [...Se, { id: `${Dt.id}-${bt}`, source: Dt.id, target: bt, type: "smoothstep" }]), w(bt);
  }
  const $t = m.find((G) => G.id === b), te = $t?.data ?? {}, Ae = te.kind, Ye = M.filter((G) => G.flag), Ea = [...new Set(i.filter((G) => G.photo).map((G) => G.moduleId || ""))].filter(Boolean), Xi = at.useMemo(() => ({ refs: i, styles: r, outputs: M, patch: vt, moduleName: h.moduleName }), [i, r, M, vt]);
  return /* @__PURE__ */ N.jsxs(o_.Provider, { value: Xi, children: [
    /* @__PURE__ */ N.jsxs("div", { className: "wf", children: [
      /* @__PURE__ */ N.jsxs("header", { className: "wf-bar", children: [
        /* @__PURE__ */ N.jsx("label", { className: "wf-visually-hidden", htmlFor: "wf-pick", children: "Workflow" }),
        /* @__PURE__ */ N.jsxs("select", { id: "wf-pick", value: n.id, onChange: (G) => G.target.value === "__new" ? d() : c(G.target.value), children: [
          u.map((G) => /* @__PURE__ */ N.jsx("option", { value: G.id, children: G.name }, G.id)),
          /* @__PURE__ */ N.jsx("option", { value: "__new", children: "+ New workflow" })
        ] }),
        /* @__PURE__ */ N.jsx("input", { className: "wf-name", "aria-label": "Workflow name", defaultValue: n.name, onBlur: (G) => {
          n.name = G.target.value.trim() || "Untitled workflow", h.save(), o();
        } }),
        /* @__PURE__ */ N.jsxs("span", { className: "wf-tag", children: [
          "v",
          n.version
        ] }),
        /* @__PURE__ */ N.jsx("span", { className: "wf-grow" }),
        /* @__PURE__ */ N.jsx("button", { type: "button", disabled: !!C, onClick: async () => {
          await jt("few");
        }, children: "Run on 3" }),
        /* @__PURE__ */ N.jsx("button", { type: "button", disabled: !!C, onClick: ge, children: "Compare A and B" }),
        /* @__PURE__ */ N.jsxs("button", { type: "button", disabled: !!C, onClick: ye, children: [
          "Run all ",
          tt.length
        ] }),
        /* @__PURE__ */ N.jsx("button", { type: "button", className: "primary", disabled: !!C || !M.length, onClick: () => D(!0), children: "Keep" })
      ] }),
      /* @__PURE__ */ N.jsxs("div", { className: "wf-body", children: [
        /* @__PURE__ */ N.jsxs("div", { className: "wf-left", role: "complementary", "aria-label": "Build", children: [
          /* @__PURE__ */ N.jsxs("div", { className: "wf-tabs", role: "tablist", children: [
            /* @__PURE__ */ N.jsx("button", { role: "tab", "aria-selected": S === "talk", onClick: () => E("talk"), children: "Build by talking" }),
            /* @__PURE__ */ N.jsx("button", { role: "tab", "aria-selected": S === "nodes", onClick: () => E("nodes"), children: "Nodes" })
          ] }),
          S === "talk" ? /* @__PURE__ */ N.jsxs(N.Fragment, { children: [
            /* @__PURE__ */ N.jsxs("div", { className: "wf-chat", "aria-live": "polite", children: [
              V.map((G, yt) => /* @__PURE__ */ N.jsx("p", { className: G.me ? "me" : "", children: G.text }, yt)),
              C && /* @__PURE__ */ N.jsxs("p", { children: [
                C,
                "…"
              ] }),
              /* @__PURE__ */ N.jsx("div", { ref: pt })
            ] }),
            /* @__PURE__ */ N.jsxs("form", { className: "wf-say", onSubmit: (G) => {
              G.preventDefault(), Z.trim() && !C && (Ce(Z.trim()), W(""));
            }, children: [
              /* @__PURE__ */ N.jsx("input", { "aria-label": "Describe a change", placeholder: 'Describe a change, or "help"', value: Z, onChange: (G) => W(G.target.value) }),
              /* @__PURE__ */ N.jsx("button", { type: "submit", disabled: !!C, children: "Send" })
            ] }),
            /* @__PURE__ */ N.jsx("div", { className: "wf-chips", children: ["compare", "softer", "more detail", "run all"].map((G) => /* @__PURE__ */ N.jsx("button", { type: "button", disabled: !!C, onClick: () => Ce(G), children: G }, G)) })
          ] }) : /* @__PURE__ */ N.jsx("div", { className: "wf-palette", children: [["Inputs", [["refs", "References from your Library"], ["style", "Style file"], ["prompt", "Prompt"]]], ["Renderers", [["brush", "p5.brush watercolour"], ["model", "Image model (AI Gateway)"]]], ["Checks", [["check", "Consistency check"], ["output", "Back to Library"]]]].map(([G, yt]) => /* @__PURE__ */ N.jsxs("div", { children: [
            /* @__PURE__ */ N.jsx("small", { children: G }),
            yt.map(([bt, Nt]) => /* @__PURE__ */ N.jsx("button", { type: "button", onClick: () => Te(bt), children: Nt }, bt))
          ] }, G)) })
        ] }),
        /* @__PURE__ */ N.jsxs("section", { className: "wf-canvas", children: [
          /* @__PURE__ */ N.jsxs(
            UM,
            {
              nodes: m,
              edges: y,
              nodeTypes: nN,
              onNodesChange: p,
              onEdgesChange: _,
              onConnect: mt,
              onNodeClick: (G, yt) => w(yt.id),
              onPaneClick: () => w(null),
              fitView: !0,
              fitViewOptions: { padding: 0.2 },
              minZoom: 0.3,
              maxZoom: 1.5,
              proOptions: { hideAttribution: !0 },
              children: [
                /* @__PURE__ */ N.jsx(IM, { variant: Qa.Dots, gap: 20, size: 1.2, color: "#d4d4d4" }),
                /* @__PURE__ */ N.jsx(PM, { showInteractive: !1, position: "bottom-left" })
              ]
            }
          ),
          (M.length > 0 || C) && /* @__PURE__ */ N.jsxs("div", { className: "wf-tray", children: [
            /* @__PURE__ */ N.jsxs("div", { className: "wf-tray-head", children: [
              /* @__PURE__ */ N.jsx("div", { className: "wf-tabs", children: ["outputs", "compare", "batch"].map((G) => /* @__PURE__ */ N.jsx("button", { type: "button", "aria-selected": R === G, onClick: () => T(G), children: G === "outputs" ? "Outputs" : G === "compare" ? "Compare" : `Batch${Ye.length ? ` · ${Ye.length} drifted` : ""}` }, G)) }),
              C ? /* @__PURE__ */ N.jsxs("div", { className: "wf-progress", children: [
                /* @__PURE__ */ N.jsx("span", { children: C }),
                /* @__PURE__ */ N.jsx("i", { style: { width: `${U * 100}%` } })
              ] }) : /* @__PURE__ */ N.jsx("span", { className: "wf-muted", children: QA() ? "p5.brush on WebGL2" : "WebGL2 is off: A uses a simple fallback" })
            ] }),
            R === "outputs" && /* @__PURE__ */ N.jsx("div", { className: "wf-grid", children: M.map((G) => /* @__PURE__ */ N.jsxs("figure", { className: G.flag ? "is-flagged" : "", children: [
              /* @__PURE__ */ N.jsx("img", { src: G.url, alt: `${G.ref.title}, renderer ${G.renderer}` }),
              /* @__PURE__ */ N.jsxs("figcaption", { children: [
                G.renderer,
                " · ",
                G.ref.title
              ] })
            ] }, G.id)) }),
            R === "compare" && /* @__PURE__ */ N.jsx(lN, { outputs: M }),
            R === "batch" && /* @__PURE__ */ N.jsxs("div", { className: "wf-batch", children: [
              /* @__PURE__ */ N.jsxs("p", { children: [
                M.filter((G) => !G.flag).length,
                " of ",
                M.length,
                " sit together as one set. Settings, seed and colours are locked."
              ] }),
              Ye.map((G) => /* @__PURE__ */ N.jsxs("div", { className: "wf-flag", children: [
                /* @__PURE__ */ N.jsx("img", { src: G.url, alt: "" }),
                /* @__PURE__ */ N.jsxs("div", { children: [
                  /* @__PURE__ */ N.jsxs("strong", { children: [
                    G.ref.title,
                    " drifted"
                  ] }),
                  /* @__PURE__ */ N.jsx("span", { className: "wf-muted", children: "Its colours sit outside the rest of the set." }),
                  /* @__PURE__ */ N.jsx(o1, { colors: G.palette })
                ] }),
                /* @__PURE__ */ N.jsx("button", { type: "button", className: "primary", onClick: () => nn(G), children: "Snap to palette" }),
                /* @__PURE__ */ N.jsx("button", { type: "button", onClick: () => z((yt) => yt.map((bt) => bt.id === G.id ? { ...bt, flag: !1 } : bt)), children: "Keep as is" })
              ] }, G.id)),
              /* @__PURE__ */ N.jsx("div", { className: "wf-grid", children: M.map((G) => /* @__PURE__ */ N.jsxs("figure", { className: G.flag ? "is-flagged" : "", children: [
                /* @__PURE__ */ N.jsx("img", { src: G.url, alt: G.ref.title }),
                /* @__PURE__ */ N.jsxs("figcaption", { children: [
                  G.fixed ? "Fixed · " : "",
                  G.ref.title
                ] })
              ] }, G.id)) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ N.jsxs("div", { className: "wf-right", role: "complementary", "aria-label": "Node settings", children: [
          !$t && /* @__PURE__ */ N.jsxs(N.Fragment, { children: [
            /* @__PURE__ */ N.jsx("small", { children: "Workflow" }),
            /* @__PURE__ */ N.jsx("strong", { children: n.name }),
            /* @__PURE__ */ N.jsxs("p", { className: "wf-muted", children: [
              m.length,
              " nodes. Select a node to change it, drag between ports to wire it, or describe a change on the left."
            ] })
          ] }),
          $t && Ae === "refs" && /* @__PURE__ */ N.jsxs(N.Fragment, { children: [
            /* @__PURE__ */ N.jsx("small", { children: "References" }),
            /* @__PURE__ */ N.jsx("strong", { children: "What goes in" }),
            /* @__PURE__ */ N.jsxs("label", { children: [
              "From",
              /* @__PURE__ */ N.jsx("select", { value: te.module, onChange: (G) => vt($t.id, { module: G.target.value, ids: [] }), children: Ea.map((G) => /* @__PURE__ */ N.jsx("option", { value: G, children: h.moduleName(G) }, G)) })
            ] }),
            /* @__PURE__ */ N.jsxs("label", { children: [
              "How many",
              /* @__PURE__ */ N.jsx("input", { type: "range", min: 1, max: Math.max(1, i.filter((G) => G.photo && G.moduleId === te.module).length), value: te.count, onChange: (G) => vt($t.id, { count: +G.target.value }) }),
              /* @__PURE__ */ N.jsx("span", { children: te.count })
            ] }),
            /* @__PURE__ */ N.jsx("div", { className: "wf-thumbs big", children: tt.map((G) => /* @__PURE__ */ N.jsx("img", { src: G.photo, alt: G.title, title: G.title, referrerPolicy: "no-referrer" }, G.id)) })
          ] }),
          $t && Ae === "style" && /* @__PURE__ */ N.jsxs(N.Fragment, { children: [
            /* @__PURE__ */ N.jsx("small", { children: "Style file" }),
            /* @__PURE__ */ N.jsxs("label", { children: [
              "Use",
              /* @__PURE__ */ N.jsxs("select", { value: te.styleId, onChange: (G) => vt($t.id, { styleId: G.target.value }), children: [
                /* @__PURE__ */ N.jsx("option", { value: "", children: "None: colours from the saves" }),
                r.map((G) => /* @__PURE__ */ N.jsx("option", { value: G.id, children: G.name }, G.id))
              ] })
            ] }),
            ut && /* @__PURE__ */ N.jsxs(N.Fragment, { children: [
              /* @__PURE__ */ N.jsx(o1, { colors: ut.palette }),
              /* @__PURE__ */ N.jsx("small", { children: "Keep" }),
              ut.keep.map((G) => /* @__PURE__ */ N.jsx("span", { children: G }, G)),
              /* @__PURE__ */ N.jsx("small", { children: "Avoid" }),
              ut.avoid.map((G) => /* @__PURE__ */ N.jsx("span", { children: G }, G)),
              /* @__PURE__ */ N.jsx("small", { children: "Versions" }),
              /* @__PURE__ */ N.jsxs("span", { children: [
                ut.versions.at(-1)?.v,
                ": ",
                ut.versions.at(-1)?.change
              ] })
            ] }),
            /* @__PURE__ */ N.jsx("button", { type: "button", onClick: () => h.goTo("Styles"), children: "Open Style files" })
          ] }),
          $t && Ae === "prompt" && /* @__PURE__ */ N.jsxs(N.Fragment, { children: [
            /* @__PURE__ */ N.jsx("small", { children: "Prompt" }),
            /* @__PURE__ */ N.jsxs("label", { children: [
              "Free text",
              /* @__PURE__ */ N.jsx("textarea", { value: te.text, onChange: (G) => vt($t.id, { text: G.target.value }), rows: 6 })
            ] }),
            /* @__PURE__ */ N.jsx("p", { className: "wf-muted", children: "Renderer B gets this text, the locked colours, and the style file’s keep and avoid lists. Renderer A gets the colours." })
          ] }),
          $t && Ae === "brush" && /* @__PURE__ */ N.jsxs(N.Fragment, { children: [
            /* @__PURE__ */ N.jsx("small", { children: "Renderer A" }),
            /* @__PURE__ */ N.jsx("strong", { children: "p5.brush watercolour" }),
            ["detail", "transparency", "softness"].map((G) => /* @__PURE__ */ N.jsxs("label", { children: [
              G[0].toUpperCase() + G.slice(1),
              " ",
              /* @__PURE__ */ N.jsx("span", { children: te[G] }),
              /* @__PURE__ */ N.jsx("input", { type: "range", min: 0, max: 100, value: te[G], onChange: (yt) => vt($t.id, { [G]: +yt.target.value }) })
            ] }, G)),
            /* @__PURE__ */ N.jsxs("label", { className: "wf-check", children: [
              /* @__PURE__ */ N.jsx("input", { type: "checkbox", checked: te.lines !== !1, onChange: (G) => vt($t.id, { lines: G.target.checked }) }),
              " Pencil lines on the darkest shapes"
            ] }),
            /* @__PURE__ */ N.jsxs("div", { className: "wf-seed", children: [
              /* @__PURE__ */ N.jsxs("span", { children: [
                "Seed ",
                te.seed
              ] }),
              /* @__PURE__ */ N.jsx("button", { type: "button", onClick: () => vt($t.id, { locked: !te.locked }), children: te.locked ? "Locked" : "Unlocked" })
            ] }),
            /* @__PURE__ */ N.jsx("p", { className: "wf-muted", children: "Same saves, settings and seed give the same pictures every time." }),
            /* @__PURE__ */ N.jsx("small", { children: "Credit" }),
            /* @__PURE__ */ N.jsx("span", { children: "p5.brush by Alejandro Campos Uribe, MIT licence" })
          ] }),
          $t && Ae === "model" && /* @__PURE__ */ N.jsxs(N.Fragment, { children: [
            /* @__PURE__ */ N.jsx("small", { children: "Renderer B" }),
            /* @__PURE__ */ N.jsx("strong", { children: "Watercolour, image model" }),
            /* @__PURE__ */ N.jsxs("p", { className: "wf-muted", children: [
              "Sends each save, your colours and your prompt to Google’s Gemini image model through Vercel AI Gateway. About $",
              r1.toFixed(2),
              " per image from your Gateway credits. You confirm before each run."
            ] })
          ] }),
          $t && Ae === "check" && /* @__PURE__ */ N.jsxs(N.Fragment, { children: [
            /* @__PURE__ */ N.jsx("small", { children: "Consistency check" }),
            /* @__PURE__ */ N.jsxs("label", { children: [
              "Sensitivity ",
              /* @__PURE__ */ N.jsxs("span", { children: [
                (te.threshold ?? 2.2).toFixed(1),
                "×"
              ] }),
              /* @__PURE__ */ N.jsx("input", { type: "range", min: 14, max: 40, value: Math.round((te.threshold ?? 2.2) * 10), onChange: (G) => vt($t.id, { threshold: +G.target.value / 10 }) })
            ] }),
            /* @__PURE__ */ N.jsx("p", { className: "wf-muted", children: "An output is flagged when its colours sit much further from the set than the typical output." })
          ] }),
          $t && Ae === "output" && /* @__PURE__ */ N.jsxs(N.Fragment, { children: [
            /* @__PURE__ */ N.jsx("small", { children: "Output" }),
            /* @__PURE__ */ N.jsx("p", { className: "wf-muted", children: "Kept outputs go to your Library with the workflow, seed and style file that made them, linked to their source saves." })
          ] })
        ] })
      ] })
    ] }),
    X && /* @__PURE__ */ N.jsx("div", { className: "wf-modal", role: "dialog", "aria-modal": "true", "aria-labelledby": "wf-confirm-title", children: /* @__PURE__ */ N.jsxs("div", { children: [
      /* @__PURE__ */ N.jsx("h2", { id: "wf-confirm-title", children: "Run the image model?" }),
      /* @__PURE__ */ N.jsxs("p", { children: [
        "Renderer B will make ",
        X.count,
        " images through Vercel AI Gateway, about $",
        (X.count * r1).toFixed(2),
        " from your Gateway credits. Renderer A runs in your browser at no cost."
      ] }),
      /* @__PURE__ */ N.jsxs("div", { className: "wf-row", children: [
        /* @__PURE__ */ N.jsx("button", { type: "button", className: "primary", onClick: () => {
          const G = X.go;
          K(null), G(!0);
        }, children: "Run both" }),
        /* @__PURE__ */ N.jsx("button", { type: "button", onClick: () => {
          const G = X.go;
          K(null), G(!1);
        }, children: "Only A" }),
        /* @__PURE__ */ N.jsx("button", { type: "button", onClick: () => K(null), children: "Cancel" })
      ] })
    ] }) }),
    P && /* @__PURE__ */ N.jsx("div", { className: "wf-modal", role: "dialog", "aria-modal": "true", "aria-labelledby": "wf-keep-title", children: /* @__PURE__ */ N.jsxs("div", { children: [
      /* @__PURE__ */ N.jsx("h2", { id: "wf-keep-title", children: "Keep which set?" }),
      /* @__PURE__ */ N.jsxs("p", { children: [
        "The outputs go to your Library, each linked to the save it came from, with the workflow, seed and style file noted.",
        q && ut ? " The option you don’t pick is added to the style file’s avoid list." : ""
      ] }),
      /* @__PURE__ */ N.jsx("div", { className: "wf-keep", children: ["A", "B"].filter((G) => M.some((yt) => yt.renderer === G && yt.run === 0)).map((G) => /* @__PURE__ */ N.jsxs("button", { type: "button", onClick: () => Ie(G), children: [
        /* @__PURE__ */ N.jsx("span", { className: "wf-thumbs", children: M.filter((yt) => yt.renderer === G && yt.run === 0).slice(0, 4).map((yt) => /* @__PURE__ */ N.jsx("img", { src: yt.url, alt: "" }, yt.id)) }),
        /* @__PURE__ */ N.jsxs("strong", { children: [
          "Keep ",
          G === "A" ? "p5.brush" : "image model",
          " (",
          M.filter((yt) => yt.renderer === G && yt.run === 0).length,
          ")"
        ] })
      ] }, G)) }),
      /* @__PURE__ */ N.jsx("button", { type: "button", onClick: () => D(!1), children: "Not now" })
    ] }) })
  ] });
}
function lN({ outputs: n }) {
  return /* @__PURE__ */ N.jsx("div", { className: "wf-compare", children: ["A", "B"].map((i) => {
    const r = n.filter((d) => d.renderer === i);
    if (!r.length) return /* @__PURE__ */ N.jsxs("div", { className: "wf-col", children: [
      /* @__PURE__ */ N.jsx("strong", { children: i === "A" ? "A · p5.brush" : "B · image model" }),
      /* @__PURE__ */ N.jsx("p", { className: "wf-muted", children: i === "B" ? "Not run. Add Renderer B and compare again." : "Not run." })
    ] }, i);
    const o = [...new Map(r.map((d) => [d.ref.id, d.ref])).values()], u = o.every((d) => {
      const h = r.filter((m) => m.ref.id === d.id).map((m) => m.url);
      return h.every((m) => m === h[0]);
    }), c = r.reduce((d, h) => d + (h.drift ?? 0), 0) / r.length;
    return /* @__PURE__ */ N.jsxs("div", { className: "wf-col", children: [
      /* @__PURE__ */ N.jsxs("div", { className: "wf-row", children: [
        /* @__PURE__ */ N.jsx("strong", { children: i === "A" ? "A · p5.brush" : "B · image model" }),
        /* @__PURE__ */ N.jsx("span", { className: "wf-tag", children: u ? "Identical across runs" : "Changes every run" })
      ] }),
      o.map((d) => /* @__PURE__ */ N.jsxs("div", { className: "wf-cmp-row", children: [
        /* @__PURE__ */ N.jsx("img", { src: d.photo, alt: "", referrerPolicy: "no-referrer", title: "Source" }),
        r.filter((h) => h.ref.id === d.id).map((h) => /* @__PURE__ */ N.jsx("img", { src: h.url, alt: `Run ${h.run + 1}`, className: h.flag ? "is-flagged" : "" }, h.id))
      ] }, d.id)),
      /* @__PURE__ */ N.jsx("table", { children: /* @__PURE__ */ N.jsxs("tbody", { children: [
        /* @__PURE__ */ N.jsxs("tr", { children: [
          /* @__PURE__ */ N.jsx("th", { children: "Same input, two runs" }),
          /* @__PURE__ */ N.jsx("td", { children: u ? "Identical" : "Different" })
        ] }),
        /* @__PURE__ */ N.jsxs("tr", { children: [
          /* @__PURE__ */ N.jsx("th", { children: "Colour spread in the set" }),
          /* @__PURE__ */ N.jsxs("td", { children: [
            c.toFixed(1),
            " ΔE"
          ] })
        ] }),
        /* @__PURE__ */ N.jsxs("tr", { children: [
          /* @__PURE__ */ N.jsx("th", { children: "Fixing one detail" }),
          /* @__PURE__ */ N.jsx("td", { children: i === "A" ? "Move a slider" : "Re-prompt and hope" })
        ] }),
        /* @__PURE__ */ N.jsxs("tr", { children: [
          /* @__PURE__ */ N.jsx("th", { children: "Running the whole set" }),
          /* @__PURE__ */ N.jsx("td", { children: i === "A" ? "Free, in your browser" : `About $${r1.toFixed(2)} per image` })
        ] })
      ] }) })
    ] }, i);
  }) });
}
let bm = null;
function rN(n) {
  bm || (bm = J6.createRoot(n)), bm.render(/* @__PURE__ */ N.jsx(aN, {}));
}
export {
  rN as mount
};
