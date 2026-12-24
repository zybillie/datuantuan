// H5 运行时垫片：补齐快团团小程序代码依赖、但 H5 环境没有的小程序 API
// 只在浏览器环境生效
(function () {
  if (typeof window === 'undefined') return;
  var g = window;

  function patchUni() {
    var u = g.uni;
    if (!u || u.__wtu_wrapped) return;
    // 先补几个明确需要的
    if (!u.env) u.env = {};
    if (!u.env.USER_DATA_PATH) u.env.USER_DATA_PATH = 'file://tmp/uni-user-data';
    if (!u.getFileSystemManager) {
      var cb = function (opts, ok) {
        try {
          if (opts && typeof opts[ok ? 'success' : 'fail'] === 'function') {
            opts[ok ? 'success' : 'fail']({ errMsg: 'shim' });
          }
          if (opts && typeof opts.complete === 'function') opts.complete({});
        } catch (e) {}
      };
      u.getFileSystemManager = function () {
        return {
          rmdir: function (o) { cb(o, false); }, readFile: function (o) { cb(o, false); },
          writeFile: function (o) { cb(o, false); }, rename: function (o) { cb(o, false); },
          unlink: function (o) { cb(o, false); }, mkdir: function (o) { cb(o, true); },
          readdir: function (o) { cb(o, false); }, access: function (o) { cb(o, false); },
          stat: function (o) { cb(o, false); }, saveFile: function (o) { cb(o, true); }
        };
      };
    }
    var noop = function () { return undefined; };
    var proxy;
    try {
      proxy = new Proxy(u, {
        get: function (t, k) {
          if (k === 'getAccountInfoSync') return () => ({miniProgram:{appId:'wx0000000000000000',envVersion:'develop',version:'0.1.0'}});
          if (k === 'getMenuButtonBoundingClientRect') return () => ({top:6,bottom:38,height:32,width:88,left:g.innerWidth-96,right:g.innerWidth-8});
          if (k === 'getLaunchOptionsSync' || k === 'getEnterOptionsSync') return () => ({scene:1001,path:'packageMain/pages/index/index',query:{},referrerInfo:{}});
          if (k === 'request' && process.env.NODE_ENV === 'development') return opts => {
            const res = {statusCode:200,header:{},data:{success:true,result:{list:[],hasMore:false}}};
            setTimeout(() => { if(opts.success) opts.success(res); if(opts.complete) opts.complete(res); }, 20);
            return {abort:noop};
          };
          if (k in t) return t[k];
          if (typeof k === 'string') return noop;
          return undefined;
        }
      });
      Object.defineProperty(proxy, '__wtu_wrapped', { value: true });
    } catch (e) {
      proxy = u;
      try { u.__wtu_wrapped = true; } catch (e2) {}
    }
    g.uni = proxy;
    g.wx = proxy;
  }

  if (g.uni) {
    patchUni();
  } else {
    // 如果 uni 尚未挂载，等 DOMContentLoaded 前再试
    try {
      var t = setInterval(function () {
        if (g.uni) { clearInterval(t); patchUni(); }
      }, 10);
    } catch (e) {}
  }
})();
