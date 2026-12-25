function req(method, url, data) {
  return new Promise(function (resolve) {
    wx.request({
      url: url,
      method: method,
      data: data,
      success: function (res) { resolve({ status: res.statusCode, body: res.data || {} }); },
      fail: function () { resolve({ status: 0, body: { success: false, error_msg: '网络异常，请下拉刷新重试' } }); }
    });
  });
}
function isOk(r) {
  var b = r && r.body;
  if (!b || typeof b !== 'object') return false;
  if (r.status && (r.status < 200 || r.status >= 300)) return false;
  if (b.success === true) return true;
  if (b.code === 0) return true;
  return false;
}
function errMsg(r, fallback) {
  var b = (r && r.body) || {};
  return b.error_msg || b.message || fallback;
}
function listOf(r) {
  var result = r && r.body && r.body.result;
  if (Array.isArray(result)) return result;
  if (result && Array.isArray(result.list)) return result.list;
  return [];
}
function yuan(fen) {
  return '¥' + (Number(fen || 0) / 100).toFixed(2);
}

var METRIC = { view: '浏览', share: '分享', click: '点击', order: '成交' };
var TASK_STATUS = { active: '进行中', completed: '已达成', claimed: '已领取' };
Page({
  data: {
    days: 7,
    loading: true,
    error: '',
    overview: null,
    tasks: [],
    tasksEmpty: false,
    notice: '',
    formOpen: false,
    formTitle: '',
    formMetric: 'share',
    formTarget: '3',
    formReward: '0',
    eventType: 'share'
  },
  onLoad: function () { this.reload(); },
  onPullDownRefresh: function () { this.reload(); },
  pickDays: function (e) {
    this.setData({ days: Number(e.currentTarget.dataset.days) || 7 });
    this.reload();
  },
  done: function (patch) {
    this.setData(Object.assign({ loading: false }, patch));
    wx.stopPullDownRefresh();
  },
  reload: function () {
    var that = this;
    that.setData({ loading: true, error: '' });
    Promise.all([
      req('GET', '/api/traffic/overview?days=' + that.data.days),
      req('GET', '/api/traffic/tasks')
    ]).then(function (pair) {
      var ov = pair[0];
      var tk = pair[1];
      var patch = {};
      if (!isOk(ov) || !ov.body.result) {
        patch.error = errMsg(ov, '流量总览加载失败');
        patch.overview = null;
      } else {
        var o = ov.body.result;
        var top = Array.isArray(o.topActivities) ? o.topActivities : [];
        var trend = Array.isArray(o.dailyTrend) ? o.dailyTrend : [];
        patch.overview = {
          days: o.days || that.data.days,
          views: Number(o.views || 0),
          shares: Number(o.shares || 0),
          clicks: Number(o.clicks || 0),
          uniqueVisitors: Number(o.uniqueVisitors || 0),
          orderCount: Number(o.orderCount || 0),
          gmvText: yuan(o.gmvFen),
          conversionText: (Number(o.conversionRateBp || 0) / 100).toFixed(2) + '%',
          promoCount: o.promoLinks ? Number(o.promoLinks.count || 0) : 0,
          promoClicks: o.promoLinks ? Number(o.promoLinks.clicks || 0) : 0,
          channelCount: o.channelCodes ? Number(o.channelCodes.count || 0) : 0,
          channelScans: o.channelCodes ? Number(o.channelCodes.scans || 0) : 0,
          channelSubscribes: o.channelCodes ? Number(o.channelCodes.subscribes || 0) : 0,
          topActivities: top.map(function (a) {
            return Object.assign({}, a, { gmvText: yuan(a.gmv_fen) });
          }),
          dailyTrend: trend
        };
        patch.error = '';
      }
      if (!isOk(tk)) {
        patch.tasks = [];
        patch.tasksEmpty = true;
        if (!patch.error) patch.error = errMsg(tk, '引流任务加载失败');
      } else {
        var list = listOf(tk).map(function (t) {
          return Object.assign({}, t, {
            metricText: METRIC[t.metric_type] || t.metric_type,
            statusText: TASK_STATUS[t.status] || t.status,
            canClaim: t.status !== 'claimed' && (t.status === 'completed' || Number(t.current_count) >= Number(t.target_count))
          });
        });
        patch.tasks = list;
        patch.tasksEmpty = list.length === 0;
      }
      that.done(patch);
    }, function () {
      that.done({ error: '网络异常，请下拉刷新重试', overview: null, tasks: [], tasksEmpty: true });
    });
  },
  pickEvent: function (e) { this.setData({ eventType: e.currentTarget.dataset.type }); },
  reportEvent: function () {
    var that = this;
    req('POST', '/api/traffic/events', { eventType: that.data.eventType, channel: 'traffic_tool' }).then(function (r) {
      if (!isOk(r)) {
        var msg = errMsg(r, '上报失败');
        that.setData({ notice: msg });
        wx.showToast({ title: msg, icon: 'none' });
        return;
      }
      that.setData({ notice: '已上报' + (METRIC[that.data.eventType] || '') + '事件' });
      that.reload();
    });
  },
  openCreate: function () { this.setData({ formOpen: true, formTitle: '', formMetric: 'share', formTarget: '3', formReward: '0' }); },
  closeForm: function () { this.setData({ formOpen: false }); },
  pickMetric: function (e) { this.setData({ formMetric: e.currentTarget.dataset.type }); },
  onForm: function (e) {
    var patch = {};
    patch[e.currentTarget.dataset.key] = e.detail.value;
    this.setData(patch);
  },
  createTask: function () {
    var that = this;
    var title = String(that.data.formTitle || '').trim();
    if (!title) { wx.showToast({ title: '请填写任务标题', icon: 'none' }); return; }
    req('POST', '/api/traffic/tasks', {
      title: title,
      metricType: that.data.formMetric,
      targetCount: Number(that.data.formTarget || 0),
      rewardPoints: Number(that.data.formReward || 0)
    }).then(function (r) {
      if (!isOk(r)) {
        var msg = errMsg(r, '创建任务失败');
        that.setData({ notice: msg });
        wx.showToast({ title: msg, icon: 'none' });
        return;
      }
      that.setData({ formOpen: false, notice: '引流任务已创建' });
      that.reload();
    });
  },
  claimTask: function (e) {
    var that = this;
    var id = e.currentTarget.dataset.id;
    req('POST', '/api/traffic/tasks/' + id + '/claim', {}).then(function (r) {
      if (!isOk(r)) {
        var msg = errMsg(r, '领取失败');
        that.setData({ notice: msg });
        wx.showToast({ title: msg, icon: 'none' });
        return;
      }
      that.setData({ notice: '奖励已领取' });
      that.reload();
    });
  }
});
