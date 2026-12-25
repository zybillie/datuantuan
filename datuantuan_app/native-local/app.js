(function(){
 // 大团团真实后端适配（devtools 与真机均可生效）：全部接口走自有后端 https://pf.ntmanong.cn，不再内置任何抓包假数据
 var __ADAPTER_MOD__=require("./api-adapter.js");
 // 清理历史版本写入的本地假登录态（uid 2757115208 / local-mock），真实登录态由 wx.login -> /api/auth/wx-login 建立
 try{ var __ui__=wx.getStorageSync("userinfo"); if(__ui__&&(__ui__.access_token==="local-mock"||String(__ui__.uid)==="2757115208")){ wx.removeStorageSync("userinfo"); } }catch(e){}
 var __NATIVE_REQUEST__=wx.request;
 var __NATIVE_UPLOAD_FILE__=wx.uploadFile;
 var __API_ADAPTER__=__ADAPTER_MOD__.createApiAdapter({
  nativeRequest:__NATIVE_REQUEST__,
  nativeUploadFile:__NATIVE_UPLOAD_FILE__
 });
 try{ wx.__dttApi=__API_ADAPTER__; }catch(e){}
 Object.defineProperty(wx,"request",{configurable:true,writable:true,value:function(opts){
  return __API_ADAPTER__.handleRequest(opts);
 }});
 // 图片上传拦截：wx.uploadFile -> 大团团真实后端 POST /api/upload/image（表单字段 file），非图片上传原样透传
 if(typeof __API_ADAPTER__.handleUploadFile==="function"&&typeof __NATIVE_UPLOAD_FILE__==="function"){
  try{ Object.defineProperty(wx,"uploadFile",{configurable:true,writable:true,value:function(opts){
   return __API_ADAPTER__.handleUploadFile(opts);
  }}); }catch(e){}
 }
 // 微信隐私保护指引授权：开启 __usePrivacyCheck__ 后，调用隐私接口前由微信触发 onNeedPrivacyAuthorization；
 // 这里注册兜底处理，弹出用户确认框并回传同意/拒绝结果（旧基础库无此 API 时自动跳过）。
 try{
  if(typeof wx.onNeedPrivacyAuthorization==="function"){
   wx.onNeedPrivacyAuthorization(function(resolve){
    try{
     wx.showModal({
      title:"用户隐私保护提示",
      content:"在使用位置、地址等功能前，请阅读并同意《大团团小程序隐私保护指引》。",
      confirmText:"同意",
      cancelText:"拒绝",
      success:function(res){
       if(res&&res.confirm){ resolve({event:"agree",buttonId:"dtt-privacy-agree"}); }
       else { resolve({event:"disagree"}); }
      },
      fail:function(){ resolve({event:"disagree"}); }
     });
    }catch(e){ try{ resolve({event:"disagree"}); }catch(e2){} }
   });
  }
 }catch(e){}
 try{ wx.__dttRequirePrivacyAuthorize=function(cb){
  if(typeof wx.requirePrivacyAuthorize!=="function"){ if(cb)cb(true); return; }
  wx.requirePrivacyAuthorize({success:function(){ if(cb)cb(true); },fail:function(){ if(cb)cb(false); }});
 }; }catch(e){}
 // 路由兼容：数据中心旧 H5 入口统一导向原生统计页 /packageToB/pages/newIncomeStatistic/index；
 // 其余原外部 H5 页面已改为原生空态提示页，直播相关入口已从菜单移除。
 var __wrapNav__=function(fnName){
  var __orig__=wx[fnName];
  if(typeof __orig__!=="function")return;
  Object.defineProperty(wx,fnName,{configurable:true,writable:true,value:function(opts){
   opts=opts||{};
   var url=String(opts.url||"");
   if(/(^|\/)packageCenter\/pages\/inviteToMakeMoneyV3\/inviteToMakeMoneyV3(\?|$)/.test(url)||/(^|\/)packageActivity\/pages\/newInviteToMakeMoneyFromC\/newInviteToMakeMoneyFromC(\?|$)/.test(url)){
    var inviteQuery=url.indexOf('?')>=0?url.slice(url.indexOf('?')):'';
    return __orig__.call(wx,Object.assign({},opts,{url:"/packageToB/pages/inviteEarn/index"+inviteQuery}));
   }
   if(/(^|\/)packageCenter\/pages\/(redPacket\/redPacket|newRedPacket\/newRedPacket)(\?|$)/.test(url)){
    return __orig__.call(wx,Object.assign({},opts,{url:"/packageToB/pages/redPacketCenter/index"}));
   }
   if(/(^|\/)packageCenter\/pages\/viewHistory\/viewHistory(\?|$)/.test(url)){
    return __orig__.call(wx,Object.assign({},opts,{url:"/packageToB/pages/favoritesHistory/index"}));
   }
   if(/(^|\/)packageCenter\/pages\/promoLink(Preview\/promoLinkPreview|Create\/promoLinkCreate|History\/promoLinkHistory)(\?|$)/.test(url)){
    return __orig__.call(wx,Object.assign({},opts,{url:"/packageToB/pages/promoLinks/index"}));
   }
   if(/(^|\/)packageOther\/pages\/channelSubscribe\/channelSubscribe(\?|$)/.test(url)){
    return __orig__.call(wx,Object.assign({},opts,{url:"/packageToB/pages/channelCodes/index"}));
   }
   if(/(^|\/)packageScan\/pages\/localLifeScan\/localLifeScan(\?|$)/.test(url)){
    return __orig__.call(wx,Object.assign({},opts,{url:"/packageToB/pages/voucherVerify/index"}));
   }
   if(/(^|\/)packageCenter\/pages\/memberDistributionList\/memberDistributionList(\?|$)/.test(url)){
    return __orig__.call(wx,Object.assign({},opts,{url:"/packageToB/pages/membershipManage/index"}));
   }
   if(/(^|\/)packageCenter\/pages\/dataCenter\/dataCenter(\?|$)/.test(url)){
    var dcOpts=Object.assign({},opts,{url:"/packageToB/pages/newIncomeStatistic/index"});
    return __orig__.call(wx,dcOpts);
   }
   if(/(^|\/)pages\/web\/web(\?|$)/.test(url)){
    var decoded="";
    try{ decoded=decodeURIComponent(url); }catch(e){ decoded=url; }
    try{ decoded=decodeURIComponent(decoded); }catch(e){}
    if(/ktt_data_center|data_center|dataCenter/.test(decoded)){
     var nextOpts=Object.assign({},opts,{url:"/packageToB/pages/newIncomeStatistic/index"});
     return __orig__.call(wx,nextOpts);
    }
    if(/ktt_violation_list/.test(decoded)){
     return __orig__.call(wx,Object.assign({},opts,{url:"/packageToB/pages/violationInfo/index"}));
    }
    if(/kttchat_package_center/.test(decoded)){
     return __orig__.call(wx,Object.assign({},opts,{url:"/packageToB/pages/parcelCenter/index"}));
    }
    if(/kttchat_chat_detail_QA/.test(decoded)){
     return __orig__.call(wx,Object.assign({},opts,{url:"/packageToB/pages/nativeContact/index"}));
    }
    if(/ktt_point_manage|ktt_point_mall/.test(decoded)){
     return __orig__.call(wx,Object.assign({},opts,{url:"/packageToB/pages/pointsMall/index"}));
    }
    if(/ktt_get_new_introduce/.test(decoded)){
     return __orig__.call(wx,Object.assign({},opts,{url:"/packageToB/pages/trafficTool/index"}));
    }
    if(/ktt_channel_subscribe_intro/.test(decoded)){
     return __orig__.call(wx,Object.assign({},opts,{url:"/packageToB/pages/channelCodes/index"}));
    }
   }
   return __orig__.call(wx,opts);
  }});
 };
 __wrapNav__("navigateTo");
 __wrapNav__("redirectTo");
 __wrapNav__("reLaunch");

 try{
  var __OrigPage__=Page;
  if(typeof __OrigPage__==="function"){
   Page=function(def){
    def=def||{};
    var __report__=function(query){
     try{
      var route=String(this.route||this.__route__||"");
      var q=query||{};
      function numId(v){
       var s=String(v||"");
       if(/^\d+$/.test(s)) return Number(s);
       var m=s.match(/dtt_act_(\d+)/);
       return m?Number(m[1]):0;
      }
      function pick(keys){
       for(var i=0;i<keys.length;i++){
        var n=numId(q[keys[i]]);
        if(n>0) return n;
       }
       return 0;
      }
      function send(targetType, targetId){
       if(!targetId) return;
       try{
        wx.request({
         url:"/api/browse-history",
         method:"POST",
         data:{targetType:targetType,targetId:targetId},
         success:function(){},
         fail:function(){}
        });
       }catch(e){}
      }
      var isActivity=/(^|\/)pages\/activity\/activity$/.test(route)||/(^|\/)packageDemo\/pages\/activity\/activity$/.test(route);
      var isGoods=/(^|\/)packageMall\/pages\/shopGoodsDetail\/shopGoodsDetail$/.test(route)||/(^|\/)packageSupply\/pages\/(officeGoodsDetail\/officeGoodsDetail|supplyHotGoodsDetail\/supplyHotGoodsDetail|purchaseSupplierGoodsDetail\/purchaseSupplierGoodsDetail)$/.test(route)||/(^|\/)packageOther\/pages\/pointGoodsDetail\/pointGoodsDetail$/.test(route);
      if(isActivity){
       send("activity", pick(["id","activityId","activity_id","collectionActivityNo","collection_activity_no","activity_no","activityNo"]));
       var gid=pick(["goodsId","goods_id"]);
       if(gid) send("goods", gid);
      } else if(isGoods){
       send("goods", pick(["id","goodsId","goods_id"]));
      }
     }catch(e){}
    };
    var __onLoad__=def.onLoad;
    def.onLoad=function(query){
     this.__dttBrowseQuery=query||{};
     __report__.call(this, query||{});
     if(typeof __onLoad__==="function") return __onLoad__.apply(this, arguments);
    };
    var __share__=def.onShareAppMessage;
    if(typeof __share__==="function"){
     def.onShareAppMessage=function(){
      try{
       var route=String(this.route||this.__route__||"");
       var q=this.__dttBrowseQuery||this.$query||{};
       function numId(v){
        var t=String(v||"");
        if(/^\d+$/.test(t)) return Number(t);
        var m=t.match(/dtt_act_(\d+)/);
        return m?Number(m[1]):0;
       }
       var isActivity=/(^|\/)pages\/activity\/activity$/.test(route)||/(^|\/)packageDemo\/pages\/activity\/activity$/.test(route);
       if(isActivity){
        var aid=numId(q.id)||numId(q.activityId)||numId(q.activity_id)||numId(q.collectionActivityNo)||numId(q.collection_activity_no)||numId(q.activity_no)||numId(q.activityNo);
        var gid=numId(q.goodsId)||numId(q.goods_id);
        var payload={eventType:"share",channel:"activity_share"};
        if(aid) payload.activityId=aid;
        if(gid) payload.goodsId=gid;
        if(aid||gid){
         try{ wx.request({url:"/api/traffic/events",method:"POST",data:payload,success:function(){},fail:function(){}}); }catch(e){}
        }
       }
      }catch(e){}
      return __share__.apply(this, arguments);
     };
    }
    return __OrigPage__(def);
   };
  }
 }catch(e){}
})();
require("./@babel/runtime/b");require("./@babel/runtime/v");require("./@babel/runtime/x");"use strict";var e=require("./@babel/runtime/o").default,a=require("./@babel/runtime/w"),r=require("./c");require("./n/bh/a");var t=e(require("./b/a")),n=["ktt_index","ktt_activity","ktt_orderCheckout"];class o extends r.au{constructor(){super(63522)}track(e){return(0,r.av)(e)}addPerformanceEntry(e){if(e.name!==r.aw.LAUNCH){var a=((0,r.ax)()||{}).pageProperties;if(!a)return;var{page_name:t}=a;if(!n.includes(t))return;if(!Object.values(r.aw).includes(e.name))return}super.addPerformanceEntry(e)}}var i,s=(i=null,function(){return i||(i=new o),i});function c(e){var{level:a=11}=e||{};if(a>10){var{effectNow:t,hasOverTotal:n}=(0,r.aA)("onMemoryWarning"+a,5,6e4,6e5);if(n)return;t&&((0,r.ay)(10)?(0,r.az)({name:"onMemoryWarning_"+a,errorCode:17726228,module:r.aD.ROUTE}):(0,r.aB)({name:"onMemoryWarning_"+a,msg:"onMemoryWarning_not_sampled_report",data:{level:a}}))}}"test"===r.aC.env&&(global.pageSet=new WeakSet,setInterval(()=>{var e=getCurrentPages().map(e=>JSON.stringify({id:e.__wxExparserNodeId__,route:e.route}));console.log("=============== Tracking Page ================="),console.log("pageList",e),console.log("pageSet",global.pageSet),console.log("================================")},4e3));var d=(0,r._)(function(){return(0,r.f)((0,r.aH)().catch(r.e),function(e){return(0,r.aE)(e=e||{})&&(e=(0,r.aF)(()=>wx.getStorageSync("30"),{}),(0,r.aG)(e)),e})}),u=(0,r._)(function(){return(0,r.o)(function(){if(wx.getStorageSync("18"))return(0,r.f)((0,r.aL)(r.aM.collectionActivityDraft),function(e){e&&wx.removeStorageSync("18")})},function(e){var a=e;(0,r.aB)({msg:"clearLegacyDraftStorage fail",data:{errMsg:(null==a?void 0:a.errMsg)||(null==a?void 0:a.message)||String(e)}})})}),l=["15","regionsStorage"];function p(){l.forEach(e=>{try{wx.removeStorageSync(e)}catch(t){var a=t;(0,r.aB)({msg:"clearLegacyRegionsStorage fail",data:{key:e,errMsg:(null==a?void 0:a.errMsg)||(null==a?void 0:a.message)||String(t),stack:null==a?void 0:a.stack}})}})}function g(e){var a=wx.requestIdleCallback;if("function"==typeof a)try{return void a.call(wx,e,{timeout:3e3})}catch(e){}setTimeout(e,0)}var v=wx.env.USER_DATA_PATH+"/demoData";function h(){try{wx.getFileSystemManager().rmdir({dirPath:v,recursive:!0,fail:r.e})}catch(e){}}(0,r.bx)(r.bz);var f=null,m=(()=>{var e;return function(){var{brand:a,model:t,language:n,system:o}=(0,r.b4)();e&&e(),e=(0,r.bt)(e=>{var{networkType:i}=e;(0,r.b)({url:"/api/ktt_rec/rec_feeds/set_user_env_info",$e:!0,data:{user_env_info:{manufacture:a,model:t,language:n,system:o,network:i}},noRequestLog:!0}).catch(r.e)}),(0,r.bu)()}})();r.aP.init(),(0,r.aQ)({store:r.aR,getServerTimeSync:r.am,$CMT_AMPLIFY_RATE:10,$appData:{},$ENV:"test"===r.aC.env?"hutaojie":"production",env:wx.getAccountInfoSync().miniProgram.envVersion||"release",$apiCategory:"default",$onLaunchOptions:{},$isBanAutoRedirect:!1,$isLoginRisk54002:!1,onLaunch(e){var a;r.aS.call(this),r.bv.initAttachLog(),"packageDemo/pages/activity/activity"===(null==e?void 0:e.path)&&(null===(a=null==e?void 0:e.query)||void 0===a?void 0:a.id)&&(0,r.aT)(e.query.id);var{scene:n,referrerInfo:o,apiCategory:i}=e||{};this.$onLaunchOptions=e,this.$referrerInfo=o,this.$apiCategory=i||"default";var s=(0,r.aU)();r.aV.setBasicParams({xcx_trace_id:s,referAppId:o&&(0,r.k)(o,"appid")||"unknow"}),function(){try{wx.onMemoryWarning(c)}catch(t){var{stack:e,message:a}=t||{};(0,r.ay)(10)&&(0,r.az)({name:"onMemoryWarning_catch",page:e||a,errorCode:17726228,module:r.aD.ROUTE})}}(),(()=>{if(wx.canIUse("getUpdateManager")){var e=wx.getUpdateManager();e&&(e.onCheckForUpdate(e=>{e.hasUpdate}),e.onUpdateReady((0,r._)(function(){(0,r.aB)({msg:"forceUpdate ready",data:{version:r.aI.version}});var a="";return(0,r.G)((0,r.o)(function(){return(0,r.f)((0,r.E)().getStore(),function(t){(function(e){void 0===e&&(e="");var a=r.aI.version,[t="",n=""]=e.split(",");if(!t&&!n)return!1;var o=/^\d+\.\d+\.\d+$/;return!(!o.test(t)||!o.test(n))&&(t?n?(0,r.aK)(a,t)>=0&&(0,r.aK)(a,n)<=0:(0,r.aK)(a,t)>=0:(0,r.aK)(a,n)<=0)})(a=(t=t||{}).luckyVersion)&&((0,r.aB)({name:"forceUpdate showModal",msg:"current version "+r.aI.version+", luckyVersion "+a}),wx.showModal({title:"更新提示",content:"新版本已经准备好，将为您重启应用",showCancel:!1,success:t=>{t.confirm&&((0,r.aB)({name:"forceUpdate apply",msg:"current version "+r.aI.version+", luckyVersion "+a}),e.applyUpdate())}}))})},function(e){(0,r.aJ)({name:"forceUpdate error",msg:"current version "+r.aI.version+", luckyVersion "+a,e:e})}))})),e.onUpdateFailed(()=>{(0,r.h)({title:"新版本下载失败",icon:"none"}),(0,r.aJ)({name:"forceUpdate fail",msg:"current version "+r.aI.version})}))}})(),this.$fingerSdk=(0,r.aW)(),this.$antiSdk=t.default.turtlemirror({serverTime:Date.now()}),(0,r.aX)().then(e=>{(0,r.aY)({serverTime:e}),this.updateAntiSkdServerTime(e)}),(0,r.aZ)().init(),r.J.listenOnce(14,()=>{(0,r.b)({url:"/api/ktt_gateway/message/inner_notice/trigger_history_pop",$e:!0,noRequestLog:!0}).catch(r.e)}),1154!==n&&((0,r.a_)({success:e=>{(0,r.bw)(e)},fail(){r.J.trigger("quietSignInComplete")}}),r.J.listen("bSignIn",e=>{var{hasMall:a,token:t,mallId:n,callback:o}=e;(0,r.aG)({token:t,hasMall:a,mallId:n}),d().catch(r.e),o&&o()}),(0,r.a$)().then(()=>{r.b0.init()}),(0,r.b1)(),(0,r.b2)({userNo:(0,r.ae)()})),this.addBasePerformanceLog(),this.addLazyImportLog(),this.getBaseInfo(),r.w.getStorage({key:"88"}).then(e=>{var{data:a}=e;this.$titanHttpLocalDisable=a}).catch(()=>{}),(0,r.b3)(),g(p),g(u),g(h)},updateAntiSkdServerTime(e){f&&clearTimeout(f),e||(e=(0,r.am)()||Date.now()),this.$antiSdk&&this.$antiSdk.updateServerTime(e),f=setTimeout(()=>{this.updateAntiSkdServerTime()},36e5)},getBaseInfo(){var e=(0,r.b4)();if(e){(0,r.b5)((0,r.b6)(e)),(0,r.b5)((0,r.b7)((0,r.b8)()));var a=e.platform&&"ios"===e.platform.toLowerCase(),t=e.platform&&"android"===e.platform.toLowerCase(),n=a||t,o=e.model&&-1!==e.model.toLowerCase().indexOf("ipad"),i=e.screenHeight>=812,s=a&&!o&&i?(0,r.ab)(34):0,c=(0,r.H)();Object.assign(this.$appData,{areaBottom:s,isIOS:a,isAndroid:t,isMobile:n,isIpad:o,headerInfo:c})}},addBasePerformanceLog(){if((0,r.K)({onceAppOnLaunch:!0,type:"app_launch"}),wx.canIUse("getPerformance")){var e=wx.getPerformance();if(!e.createObserver)return;var a=new s;this.perf=e.createObserver(e=>{var r=e.getEntries(),t=e.getEntriesByType("render"),n=e.getEntriesByType("navigation");(t.length||n.length)&&a.listenPerformanceEntryChange(e.getEntries()),this.reportBatch(r)});var t=(0,r.b9)("2.24.0");this.perf.observe({entryTypes:t?["render","navigation","script","loadPackage"]:["render","navigation","script"]})}},reportBatch(e){var t={},n={},o={},i={},s={},c={},d={},u={},l={},p={};e.forEach(e=>{var{name:a,duration:r,path:g,moduleName:v,navigationType:h,packageName:f,referrerPath:m}=e;if(r)switch(a){case"appLaunch":d.hasAppLaunch=!0,d.appLaunchPath=g,d.appLaunchNavigationType=h,u.appLaunchDuration=r;break;case"firstRender":o.hasFirstRender=!0,o.firstRenderPath=g,i.firstRenderDuration=r;break;case"route":s.hasRoute=!0,s.routePath=g,s.routeNavigationType=h,c.routeDuration=r,m&&(s.referrerPath=m),s.routeSwitchLevel=r>1e3?10:Math.floor(r/100);break;case"evaluateScript":t.hasEval=!0,"number"!=typeof n.evaluateDuration&&(n.evaluateDuration=0),t.moduleName&&v===t.moduleName?n.evaluateDuration+=r:t.moduleName||(t.moduleName=v,n.evaluateDuration+=r);break;case"downloadPackage":l.hasDownloadPackage=!0,l.downloadPackageName=f,p.downloadPackageDuration=r}});var g={type:"perf_batch_report",tags:a(a(a(a(a(a({},t),o),s),d),l),{},{env:this.env}),longFields:a(a(a(a(a({},n),i),c),u),p)};(t.hasEval||o.hasFirstRender||s.hasRoute||d.hasAppLaunch||l.hasDownloadPackage)&&(0,r.K)(g)},addLazyImportLog(){wx.canIUse("onLazyLoadError")&&(wx.offLazyLoadError(),wx.onLazyLoadError(e=>{if(!(Math.random()>.05)){var{type:a,subpackage:t}=e||{},n=(t||[]).join("__");(0,r.ba)({name:"onLazyLoadError-"+a,errorCode:19216238,error:e,staticUrl:n,pageUrl:(0,r.k)((0,r.ax)(),"$originUrl")||"",module:r.aD.LAZY_LOAD})}}))},onSign(e){void 0===e&&(e={});var{uid:a,uin:t}=e;!function(e){try{var{path:a,query:t}=e||{},n=(0,r.aN)(t||{});switch(a){case"packageMain/pages/index/index":case"pages/activity/activity":var{collection_activity_no:o}=n||{};o&&(0,r.aO)(n)}}catch(e){(0,r.aB)({msg:"launch preload error",data:e})}}(this.$onLaunchOptions),(0,r.bb)(e),r.aV.setBasicParams({uin:t,user_id:a}),(0,r.bc)({user_id:a}),(0,r.bd)({forceUpdate:!0}).then(()=>{(0,r.b2)({userNo:(0,r.ae)()})}).catch(r.e),(0,r.be)().catch(r.e),(0,r.bf)(),m(),(0,r.bg)().getConfig({forceUpdate:!0}).then(e=>{(0,r.bh)((0,r.k)(e,"pmmErrFilter"))})},onSignInComplete(){(0,r.bi)()},judgePrivateMessage(e){wx.authPrivateMessage&&"function"==typeof wx.authPrivateMessage&&wx.authPrivateMessage({shareTicket:e,success(a){(0,r.aB)({name:"app authPrivateMessage success",e:a,msg:e+" app authPrivateMessage success"})},fail(a){(0,r.aB)({name:"app authPrivateMessage fail",e:a,msg:e+" app authPrivateMessage fail"})}})},onShow(e){var a;null===(a=this.$fingerSdk)||void 0===a||a.appShow(),(0,r.bj)();var{path:t,scene:n,shareTicket:o="",referrerInfo:i,apiCategory:s}=e,c=(0,r.k)(i||{},"appId");if(this.$referrerInfo=i,this.$apiCategory=s||"default",r.aV.setBasicParams((0,r.r)({referAppId:c})),this.$isBanAutoRedirect=!1,1167!=+n&&1037!=+n||!c||"wx57849631bb367f52"===c||(0,r.bg)().getConfig().then(a=>{var t=(0,r.k)(a,"ban1167Appid.value")||[],n=t.find(e=>e.appid===c);t.find(e=>e.white_appid===c)||(n&&(null==n?void 0:n.no_log)||(0,r.aB)({msg:"app_onshow_ban_"+c,data:{options:e,ban1167Appid:t,referAppId:c,isBan:n?"baned":""}}),n&&(this.$isBanAutoRedirect=!0,(0,r.bk)({url:r.L.index,params:{show_ban_warning:1}})))}).catch(r.e),1043===n&&c&&-1===["wx5cbd018a2bc1c6e0","wx67252b464b11ae13"].indexOf(c)&&(0,r.bg)().getConfig().then(e=>{var a=(0,r.k)(e,"pass1043Appid.enable")||!1,t=(0,r.k)(e,"pass1043Appid.value")||[],n=(0,r.k)(e,"pass1043Appid.type")||0,o=-1===t.indexOf(c);a&&o&&(0,r.bk)(0===n?{url:r.L.index,params:{}}:{url:r.L.forbiddenVisit,params:{text:" "}})}).catch(r.e),o&&this.judgePrivateMessage(o),(0,r.bl)(e),"embedded"===this.$apiCategory&&(getCurrentPages()||[]).length<=1){var d="/"!==t.slice(0,1)?"/"+t:t;d!==r.L.captain&&d!==r.L.topicActivity&&(this.$blockPageOnLoad=!0,(0,r.bk)({url:r.L.forbiddenVisit}))}(0,r.bm)()},onHide(){var e;null===(e=this.$fingerSdk)||void 0===e||e.appHide(),(0,r.bn)(),(0,r.by)(),r.aR.dispatch((0,r.bo)(void 0)),r.aR.dispatch((0,r.bp)(void 0))},onError(e){(0,r.az)({errorCode:17726225,name:"app.onError",page:e,module:r.aD.JS_ERROR})},onUnhandledRejection(e){var{reason:a}=e||{};if(!(a instanceof r.bq)){var t=(0,r.aF)(()=>JSON.stringify({reason:a}),"unable_convert_json");(0,r.br)(a,t)||(0,r.bs)(a)||(0,r.az)({name:"onUnhandledRejection",error:a,page:t,errorCode:17726226,module:r.aD.GLOBAL_ERROR,data:{reason:t}})}},onPageNotFound(e){var a=(0,r.k)(e,"query")||{},t=(0,r.k)(e,"path")||"",n=(0,r.k)(e,"isEntryPage");(0,r.az)({data:{isEntryPage:n,path:t,query:a},name:"onPageNotFound",page:t,errorCode:17726227,module:r.aD.ROUTE}),"/"!==t.slice(0,1)&&(t="/"+t),Object.values(r.L).includes(t)?(0,r.bk)({url:t,params:a}):(0,r.bk)({url:r.L.index})},error:r.aJ});