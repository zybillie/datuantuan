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

Page({
  data: {
    loading: true, error: '', empty: false, list: [], page: 1, hasMore: false,
    formOpen: false, formName: '', formTag: '', formRemark: '', notice: ''
  },
  onLoad: function () { this.reload(); },
  onPullDownRefresh: function () { this.reload(); },
  onReachBottom: function () { if (this.data.hasMore && !this.data.loading) this.load(this.data.page + 1); },
  reload: function () { this.load(1); },
  done: function (patch) {
    this.setData(Object.assign({ loading: false }, patch));
    wx.stopPullDownRefresh();
  },
  load: function (page) {
    var that = this;
    that.setData({ loading: true, error: '' });
    req('GET', '/api/channel-codes?page=' + page + '&pageSize=20').then(function (r) {
      if (!isOk(r)) {
        that.done({ error: errMsg(r, '渠道订阅码加载失败'), list: page === 1 ? [] : that.data.list, empty: page === 1, hasMore: false });
        return;
      }
      var rows = listOf(r);
      var list = page === 1 ? rows : that.data.list.concat(rows);
      var result = (r.body && r.body.result) || {};
      var total = Number(result.total || list.length);
      var size = Number(result.pageSize || 20);
      that.done({ list: list, page: page, hasMore: page * size < total && rows.length > 0, empty: list.length === 0, error: '' });
    });
  },
  openCreate: function () { this.setData({ formOpen: true, formName: '', formTag: '', formRemark: '', notice: '' }); },
  closeForm: function () { this.setData({ formOpen: false }); },
  onForm: function (e) {
    var patch = {};
    patch[e.currentTarget.dataset.key] = e.detail.value;
    this.setData(patch);
  },
  createCode: function () {
    var that = this;
    var name = String(that.data.formName || '').trim();
    if (!name) { wx.showToast({ title: '请填写渠道名称', icon: 'none' }); return; }
    req('POST', '/api/channel-codes', {
      name: name,
      channelTag: String(that.data.formTag || '').trim(),
      remark: String(that.data.formRemark || '').trim()
    }).then(function (r) {
      if (!isOk(r)) {
        var msg = errMsg(r, '创建失败');
        that.setData({ notice: msg });
        wx.showToast({ title: msg, icon: 'none' });
        return;
      }
      that.setData({ formOpen: false, notice: '渠道订阅码已创建' });
      that.reload();
    });
  },
  copyField: function (e) {
    var text = e.currentTarget.dataset.text || '';
    if (!text) { wx.showToast({ title: '没有可复制的内容', icon: 'none' }); return; }
    wx.setClipboardData({ data: String(text) });
  },
  removeItem: function (e) {
    var that = this;
    var id = e.currentTarget.dataset.id;
    wx.showModal({
      title: '删除渠道订阅码',
      content: '确认删除该渠道订阅码？',
      success: function (m) {
        if (!m.confirm) return;
        req('DELETE', '/api/channel-codes/' + id).then(function (r) {
          if (!isOk(r)) {
            var msg = errMsg(r, '删除失败');
            that.setData({ notice: msg });
            wx.showToast({ title: msg, icon: 'none' });
            return;
          }
          that.setData({ notice: '已删除渠道订阅码' });
          that.reload();
        });
      }
    });
  }
});
