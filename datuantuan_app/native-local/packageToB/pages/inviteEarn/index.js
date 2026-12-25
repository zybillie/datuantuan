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

var STATUS = { bound: '已绑定', qualified: '已达标', settled: '已结算' };
Page({
  data: {
    tab: 'records',
    status: '',
    loading: true,
    error: '',
    summary: null,
    records: [],
    rewards: [],
    empty: false,
    page: 1,
    hasMore: false,
    bindCode: '',
    orderId: '',
    notice: ''
  },
  onLoad: function (query) {
    if (query && query.inviteCode) this.setData({ bindCode: query.inviteCode });
    this.reload();
  },
  onPullDownRefresh: function () { this.reload(); },
  onReachBottom: function () {
    if (this.data.hasMore && !this.data.loading) this.loadList(this.data.page + 1);
  },
  switchTab: function (e) {
    this.setData({ tab: e.currentTarget.dataset.tab, notice: '' });
    this.reload();
  },
  filterStatus: function (e) {
    this.setData({ status: e.currentTarget.dataset.status || '' });
    this.reload();
  },
  onBindCode: function (e) { this.setData({ bindCode: e.detail.value }); },
  onOrderId: function (e) { this.setData({ orderId: e.detail.value }); },
  done: function (patch) {
    this.setData(Object.assign({ loading: false }, patch));
    wx.stopPullDownRefresh();
  },
  reload: function () {
    var that = this;
    that.setData({ loading: true, error: '', page: 1 });
    req('GET', '/api/invite/summary').then(function (r) {
      if (!isOk(r) || !r.body.result) {
        that.setData({ summary: null, error: errMsg(r, '绑新汇总加载失败') });
      } else {
        var s = r.body.result;
        that.setData({
          summary: Object.assign({}, s, {
            totalText: yuan(s.totalRewardFen),
            settledText: yuan(s.settledRewardFen),
            pendingText: yuan(s.pendingRewardFen),
            ruleRewardText: yuan(s.rules && s.rules.firstOrderRewardFen),
            ruleText: (s.rules && s.rules.description) || ''
          }),
          error: ''
        });
      }
      that.loadList(1);
    });
  },
  loadList: function (page) {
    var that = this;
    var rewards = that.data.tab === 'rewards';
    var url = rewards ? '/api/invite/rewards?page=' + page + '&pageSize=20' : '/api/invite/records?page=' + page + '&pageSize=20';
    if (!rewards && that.data.status) url += '&status=' + encodeURIComponent(that.data.status);
    that.setData({ loading: true });
    req('GET', url).then(function (r) {
      if (!isOk(r)) {
        var patch = { error: errMsg(r, '列表加载失败'), hasMore: false };
        if (page === 1) {
          if (rewards) patch.rewards = []; else patch.records = [];
          patch.empty = true;
        }
        that.done(patch);
        return;
      }
      var rows = listOf(r).map(function (row) {
        return Object.assign({}, row, {
          statusText: STATUS[row.status] || row.status || '',
          amountText: yuan(row.amount_fen != null ? row.amount_fen : row.reward_fen),
          nameText: row.invitee_nickname || ('用户 ' + (row.invitee_id || ''))
        });
      });
      var prev = rewards ? that.data.rewards : that.data.records;
      var list = page === 1 ? rows : prev.concat(rows);
      var result = (r.body && r.body.result) || {};
      var total = Number(result.total || list.length);
      var size = Number(result.pageSize || 20);
      var patch = { page: page, hasMore: page * size < total && rows.length > 0, empty: list.length === 0 };
      if (rewards) patch.rewards = list; else patch.records = list;
      if (!that.data.summary && !that.data.error) patch.error = '';
      that.done(patch);
    });
  },
  copyField: function (e) {
    var text = e.currentTarget.dataset.text || '';
    if (!text) { wx.showToast({ title: '没有可复制的内容', icon: 'none' }); return; }
    wx.setClipboardData({ data: String(text) });
  },
  bindInvite: function () {
    var that = this;
    var code = String(that.data.bindCode || '').trim();
    if (!code) { wx.showToast({ title: '请输入邀请码', icon: 'none' }); return; }
    req('POST', '/api/invite/bind', { inviteCode: code }).then(function (r) {
      if (!isOk(r)) {
        var msg = errMsg(r, '绑定失败');
        that.setData({ notice: msg });
        wx.showToast({ title: msg, icon: 'none' });
        return;
      }
      that.setData({ notice: '邀请关系已绑定' });
      that.reload();
    });
  },
  settleOrder: function () {
    var that = this;
    var orderId = Number(that.data.orderId);
    if (!orderId) { wx.showToast({ title: '请输入订单 ID', icon: 'none' }); return; }
    req('POST', '/api/invite/settle-order', { orderId: orderId }).then(function (r) {
      if (!isOk(r)) {
        var msg = errMsg(r, '结算失败');
        that.setData({ notice: msg });
        wx.showToast({ title: msg, icon: 'none' });
        return;
      }
      var res = r.body.result || {};
      if (res.settled) that.setData({ notice: '已结算奖励 ' + yuan(res.amountFen) });
      else that.setData({ notice: res.reason === 'already_settled' ? '该订单奖励已结算' : (res.reason === 'no_relation' ? '该订单没有邀请关系' : '未产生新的结算') });
      that.reload();
    });
  }
});
