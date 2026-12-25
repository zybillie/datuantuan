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

var STATUS_TEXT = { unused: '未使用', verified: '已核销', expired: '已过期', void: '已作废' };
Page({
  data: {
    isCaptain: true,
    tab: 'list',
    status: '',
    keyword: '',
    code: '',
    loading: true,
    error: '',
    empty: false,
    list: [],
    logs: [],
    page: 1,
    hasMore: false,
    notice: '',
    formOpen: false,
    formTitle: '',
    formType: 'exchange',
    formFace: '',
    formUserId: '',
    formExpires: ''
  },
  onLoad: function () {
    var that = this;
    req('GET', '/api/auth/me').then(function (r) {
      var role = r.body && r.body.result && r.body.result.role;
      that.setData({ isCaptain: String(role || '') === 'captain' || !role });
      that.reload();
    });
  },
  onPullDownRefresh: function () { this.reload(); },
  onReachBottom: function () {
    if (this.data.hasMore && !this.data.loading) this.load(this.data.page + 1);
  },
  switchTab: function (e) {
    this.setData({ tab: e.currentTarget.dataset.tab, notice: '', error: '' });
    this.reload();
  },
  filterStatus: function (e) {
    this.setData({ status: e.currentTarget.dataset.status || '' });
    this.reload();
  },
  onKeyword: function (e) { this.setData({ keyword: e.detail.value }); },
  search: function () { this.reload(); },
  onCode: function (e) { this.setData({ code: e.detail.value }); },
  reload: function () { this.load(1); },
  done: function (patch) {
    this.setData(Object.assign({ loading: false }, patch));
    wx.stopPullDownRefresh();
  },
  load: function (page) {
    if (this.data.tab === 'logs') this.loadLogs(page);
    else this.loadList(page);
  },
  loadList: function (page) {
    var that = this;
    var scope = that.data.isCaptain ? 'captain' : 'buyer';
    var qs = '?scope=' + scope + '&page=' + page + '&pageSize=20';
    if (that.data.status) qs += '&status=' + encodeURIComponent(that.data.status);
    if (that.data.keyword) qs += '&keyword=' + encodeURIComponent(that.data.keyword);
    that.setData({ loading: true, error: '' });
    req('GET', '/api/vouchers' + qs).then(function (r) {
      if (!isOk(r)) {
        that.done({ error: errMsg(r, '卡券加载失败'), list: page === 1 ? [] : that.data.list, empty: page === 1, hasMore: false });
        return;
      }
      var rows = listOf(r).map(function (row) {
        return Object.assign({}, row, {
          statusText: STATUS_TEXT[row.status] || row.status || '',
          faceText: (Number(row.face_value_fen || 0) / 100).toFixed(2)
        });
      });
      var list = page === 1 ? rows : that.data.list.concat(rows);
      var result = (r.body && r.body.result) || {};
      var total = Number(result.total || list.length);
      var size = Number(result.pageSize || 20);
      that.done({ list: list, page: page, hasMore: page * size < total && rows.length > 0, empty: list.length === 0, error: '' });
    });
  },
  loadLogs: function (page) {
    var that = this;
    that.setData({ loading: true, error: '' });
    req('GET', '/api/vouchers/logs?page=' + page + '&pageSize=20').then(function (r) {
      if (!isOk(r)) {
        that.done({ error: errMsg(r, '核销记录加载失败'), logs: page === 1 ? [] : that.data.logs, empty: page === 1, hasMore: false });
        return;
      }
      var rows = listOf(r);
      var logs = page === 1 ? rows : that.data.logs.concat(rows);
      var result = (r.body && r.body.result) || {};
      var total = Number(result.total || logs.length);
      var size = Number(result.pageSize || 20);
      that.done({ logs: logs, page: page, hasMore: page * size < total && rows.length > 0, empty: logs.length === 0, error: '' });
    });
  },
  scanCode: function () {
    var that = this;
    if (typeof wx.scanCode !== 'function') {
      wx.showToast({ title: '当前环境不支持扫码，请输入核销码', icon: 'none' });
      return;
    }
    wx.scanCode({
      success: function (res) {
        var code = String((res && (res.result || res.code)) || '').trim();
        that.setData({ code: code });
        if (code) that.verifyCode(code);
      },
      fail: function () { wx.showToast({ title: '扫码取消或失败', icon: 'none' }); }
    });
  },
  submitCode: function () { this.verifyCode(String(this.data.code || '').trim()); },
  verifyCode: function (code) {
    var that = this;
    if (!code) { wx.showToast({ title: '请输入卡券核销码', icon: 'none' }); return; }
    req('POST', '/api/vouchers/verify', { code: code }).then(function (r) {
      if (!isOk(r)) {
        var msg = errMsg(r, '核销失败');
        if (r.status === 403 && !((r.body || {}).error_msg || (r.body || {}).message)) msg = '无权核销其他团长发放的卡券';
        that.setData({ notice: msg });
        wx.showToast({ title: msg, icon: 'none' });
        return;
      }
      var voucher = r.body.result && r.body.result.voucher;
      that.setData({ notice: '核销成功' + (voucher && voucher.title ? '：' + voucher.title : ''), code: '' });
      that.reload();
    });
  },
  openCreate: function () {
    this.setData({ formOpen: true, formTitle: '', formType: 'exchange', formFace: '', formUserId: '', formExpires: '' });
  },
  closeForm: function () { this.setData({ formOpen: false }); },
  pickType: function (e) { this.setData({ formType: e.currentTarget.dataset.type }); },
  onForm: function (e) {
    var patch = {};
    patch[e.currentTarget.dataset.key] = e.detail.value;
    this.setData(patch);
  },
  createVoucher: function () {
    var that = this;
    var title = String(that.data.formTitle || '').trim();
    if (!title) { wx.showToast({ title: '请填写卡券名称', icon: 'none' }); return; }
    var payload = { title: title, voucherType: that.data.formType };
    if (that.data.formFace !== '') payload.faceValueFen = Number(that.data.formFace);
    if (that.data.formUserId !== '') payload.userId = Number(that.data.formUserId);
    if (that.data.formExpires) payload.expiresAt = that.data.formExpires;
    req('POST', '/api/vouchers', payload).then(function (r) {
      if (!isOk(r)) {
        var msg = errMsg(r, '发券失败');
        that.setData({ notice: msg });
        wx.showToast({ title: msg, icon: 'none' });
        return;
      }
      var code = r.body.result && r.body.result.code;
      that.setData({ formOpen: false, notice: '卡券已生成' + (code ? '，核销码 ' + code : '') });
      that.reload();
    });
  }
});
