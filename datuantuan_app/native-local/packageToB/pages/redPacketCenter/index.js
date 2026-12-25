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

var MY_STATUS = { unused: '未使用', used: '已使用', expired: '已过期' };
var CAMP_STATUS = { active: '进行中', paused: '已暂停', ended: '已结束' };
var TYPE = { cash: '现金红包', full_reduction: '满减红包', exclusive: '专属红包' };
Page({
  data: {
    isCaptain: false,
    tab: 'mine',
    status: '',
    loading: true,
    error: '',
    empty: false,
    overview: null,
    mine: [],
    square: [],
    campaigns: [],
    page: 1,
    hasMore: false,
    notice: '',
    redeemOrderId: '',
    redeemAmount: '',
    formOpen: false,
    formTitle: '',
    formType: 'cash',
    formAmount: '',
    formMin: '',
    formQty: '10',
    formLimit: '1'
  },
  onLoad: function () {
    var that = this;
    req('GET', '/api/auth/me').then(function (r) {
      var role = r.body && r.body.result && r.body.result.role;
      that.setData({ isCaptain: String(role || '') === 'captain' || String(role || '') === 'admin' });
      that.reload();
    });
  },
  onPullDownRefresh: function () { this.reload(); },
  onReachBottom: function () {
    if (this.data.hasMore && !this.data.loading) this.loadTab(this.data.page + 1);
  },
  switchTab: function (e) {
    this.setData({ tab: e.currentTarget.dataset.tab, notice: '', status: '' });
    this.reload();
  },
  filterStatus: function (e) {
    this.setData({ status: e.currentTarget.dataset.status || '' });
    this.reload();
  },
  onRedeemOrder: function (e) { this.setData({ redeemOrderId: e.detail.value }); },
  onRedeemAmount: function (e) { this.setData({ redeemAmount: e.detail.value }); },
  done: function (patch) {
    this.setData(Object.assign({ loading: false }, patch));
    wx.stopPullDownRefresh();
  },
  reload: function () {
    var that = this;
    that.setData({ loading: true, error: '', page: 1 });
    req('GET', '/api/red-packets/overview').then(function (r) {
      if (!isOk(r) || !r.body.result) {
        that.setData({ overview: null, error: errMsg(r, '红包总览加载失败') });
      } else {
        var o = r.body.result;
        var c = o.captainStats || {};
        that.setData({
          overview: {
            unusedCount: Number(o.unusedCount || 0),
            unusedText: yuan(o.unusedAmountFen),
            expiringText: yuan(o.expiringAmountFen),
            usedCount: Number(o.usedCount || 0),
            activeCampaigns: Number(c.activeCampaigns || 0),
            totalIssuedCount: Number(c.totalIssuedCount || 0),
            remainingText: yuan(c.remainingBudgetFen),
            claimedCount: Number(c.claimedCount || 0),
            redeemedCount: Number(c.redeemedCount || 0)
          }
        });
      }
      that.loadTab(1);
    });
  },
  loadTab: function (page) {
    var tab = this.data.tab;
    if (tab === 'square') this.loadSquare(page);
    else if (tab === 'captain') this.loadCampaigns(page);
    else this.loadMine(page);
  },
  decoratePacket: function (row) {
    return Object.assign({}, row, {
      amountText: yuan(row.amount_fen),
      minText: yuan(row.min_order_fen),
      statusText: MY_STATUS[row.status] || row.status || '',
      typeText: TYPE[row.packet_type] || row.packet_type || ''
    });
  },
  decorateCampaign: function (row) {
    return Object.assign({}, row, {
      amountText: yuan(row.amount_fen),
      minText: yuan(row.min_order_fen),
      statusText: CAMP_STATUS[row.status] || row.status || '',
      typeText: TYPE[row.packet_type] || row.packet_type || ''
    });
  },
  applyList: function (page, r, key, mapper, failText) {
    if (!isOk(r)) {
      var patch = { error: errMsg(r, failText), hasMore: false };
      if (page === 1) { patch[key] = []; patch.empty = true; }
      this.done(patch);
      return;
    }
    var rows = listOf(r).map(mapper.bind(this));
    var prev = this.data[key] || [];
    var list = page === 1 ? rows : prev.concat(rows);
    var result = (r.body && r.body.result) || {};
    var total = Number(result.total || list.length);
    var size = Number(result.pageSize || 20);
    var patch = { page: page, hasMore: page * size < total && rows.length > 0, empty: list.length === 0 };
    patch[key] = list;
    this.done(patch);
  },
  loadMine: function (page) {
    var that = this;
    var url = '/api/red-packets/my?page=' + page + '&pageSize=20';
    if (that.data.status) url += '&status=' + encodeURIComponent(that.data.status);
    req('GET', url).then(function (r) { that.applyList(page, r, 'mine', that.decoratePacket, '我的红包加载失败'); });
  },
  loadSquare: function (page) {
    var that = this;
    req('GET', '/api/red-packets/campaigns?scope=public&status=active&page=' + page + '&pageSize=20').then(function (r) {
      that.applyList(page, r, 'square', that.decorateCampaign, '领红包广场加载失败');
    });
  },
  loadCampaigns: function (page) {
    var that = this;
    req('GET', '/api/red-packets/campaigns?scope=captain&page=' + page + '&pageSize=20').then(function (r) {
      that.applyList(page, r, 'campaigns', that.decorateCampaign, '红包活动加载失败');
    });
  },
  claimCampaign: function (e) {
    var that = this;
    var id = e.currentTarget.dataset.id;
    req('POST', '/api/red-packets/campaigns/' + id + '/claim', {}).then(function (r) {
      if (!isOk(r)) {
        var msg = errMsg(r, '领取失败');
        that.setData({ notice: msg });
        wx.showToast({ title: msg, icon: 'none' });
        return;
      }
      that.setData({ notice: '红包已领取' });
      that.reload();
    });
  },
  redeemPacket: function (e) {
    var that = this;
    var id = Number(e.currentTarget.dataset.id);
    var orderId = Number(that.data.redeemOrderId);
    var amountFen = Math.round(Number(that.data.redeemAmount) * 100);
    if (!orderId || !amountFen) { wx.showToast({ title: '请填写订单 ID 和订单金额（元）', icon: 'none' }); return; }
    req('POST', '/api/red-packets/redeem', { redPacketId: id, orderId: orderId, orderAmountFen: amountFen }).then(function (r) {
      if (!isOk(r)) {
        var msg = errMsg(r, '抵扣失败');
        that.setData({ notice: msg });
        wx.showToast({ title: msg, icon: 'none' });
        return;
      }
      var discount = r.body.result && r.body.result.discountFen;
      that.setData({ notice: '抵扣成功 ' + yuan(discount) });
      that.reload();
    });
  },
  openCreate: function () {
    this.setData({ formOpen: true, formTitle: '', formType: 'cash', formAmount: '', formMin: '', formQty: '10', formLimit: '1' });
  },
  closeForm: function () { this.setData({ formOpen: false }); },
  pickType: function (e) { this.setData({ formType: e.currentTarget.dataset.type }); },
  onForm: function (e) {
    var patch = {};
    patch[e.currentTarget.dataset.key] = e.detail.value;
    this.setData(patch);
  },
  createCampaign: function () {
    var that = this;
    var title = String(that.data.formTitle || '').trim();
    var amountFen = Math.round(Number(that.data.formAmount) * 100);
    if (!title) { wx.showToast({ title: '请填写红包名称', icon: 'none' }); return; }
    if (!amountFen) { wx.showToast({ title: '请填写红包金额（元）', icon: 'none' }); return; }
    req('POST', '/api/red-packets/campaigns', {
      title: title,
      packetType: that.data.formType,
      amountFen: amountFen,
      minOrderFen: Math.round(Number(that.data.formMin || 0) * 100),
      totalQuantity: Number(that.data.formQty || 0),
      perUserLimit: Number(that.data.formLimit || 1)
    }).then(function (r) {
      if (!isOk(r)) {
        var msg = errMsg(r, '创建失败');
        that.setData({ notice: msg });
        wx.showToast({ title: msg, icon: 'none' });
        return;
      }
      that.setData({ formOpen: false, notice: '红包活动已创建' });
      that.reload();
    });
  },
  changeStatus: function (e) {
    var that = this;
    var id = e.currentTarget.dataset.id;
    var status = e.currentTarget.dataset.status;
    req('PATCH', '/api/red-packets/campaigns/' + id, { status: status }).then(function (r) {
      if (!isOk(r)) {
        var msg = errMsg(r, '更新失败');
        that.setData({ notice: msg });
        wx.showToast({ title: msg, icon: 'none' });
        return;
      }
      that.setData({ notice: '活动状态已更新' });
      that.reload();
    });
  }
});
