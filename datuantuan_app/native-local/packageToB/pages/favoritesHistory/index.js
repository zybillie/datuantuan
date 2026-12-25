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
  var n = Number(fen || 0);
  return (n / 100).toFixed(2);
}

Page({
  data: {
    tab: 'favorites',
    targetType: '',
    loading: true,
    error: '',
    empty: false,
    list: [],
    page: 1,
    hasMore: false,
    notice: ''
  },
  onLoad: function () { this.reload(); },
  onPullDownRefresh: function () { this.reload(); },
  onReachBottom: function () {
    if (this.data.hasMore && !this.data.loading) this.load(this.data.page + 1);
  },
  switchTab: function (e) {
    this.setData({ tab: e.currentTarget.dataset.tab, notice: '', error: '' });
    this.reload();
  },
  filterType: function (e) {
    this.setData({ targetType: e.currentTarget.dataset.type || '' });
    this.reload();
  },
  reload: function () { this.load(1); },
  done: function (patch) {
    this.setData(Object.assign({ loading: false }, patch));
    wx.stopPullDownRefresh();
  },
  load: function (page) {
    var that = this;
    var base = that.data.tab === 'history' ? '/api/browse-history' : '/api/favorites';
    var qs = '?page=' + page + '&pageSize=20';
    if (that.data.targetType) qs += '&targetType=' + encodeURIComponent(that.data.targetType);
    that.setData({ loading: true, error: '' });
    req('GET', base + qs).then(function (r) {
      if (!isOk(r)) {
        that.done({ error: errMsg(r, '加载失败'), list: page === 1 ? [] : that.data.list, empty: page === 1, hasMore: false });
        return;
      }
      var rows = listOf(r).map(function (row) {
        return Object.assign({}, row, {
          priceText: yuan(row.price_fen),
          typeText: row.target_type === 'goods' ? '商品' : '活动',
          timeText: row.viewed_at || row.last_viewed_at || row.created_at || ''
        });
      });
      var list = page === 1 ? rows : that.data.list.concat(rows);
      var result = (r.body && r.body.result) || {};
      var total = Number(result.total || list.length);
      var size = Number(result.pageSize || result.page_size || 20);
      that.done({ list: list, page: page, hasMore: page * size < total && rows.length > 0, empty: list.length === 0, error: '' });
    });
  },
  removeItem: function (e) {
    var that = this;
    var id = e.currentTarget.dataset.id;
    var history = that.data.tab === 'history';
    wx.showModal({
      title: history ? '删除浏览记录' : '取消收藏',
      content: history ? '确认删除这条浏览记录？' : '确认取消收藏？',
      success: function (m) {
        if (!m.confirm) return;
        var url = history ? '/api/browse-history/' + id : '/api/favorites/' + id;
        req('DELETE', url).then(function (r) {
          if (!isOk(r)) {
            var msg = errMsg(r, history ? '删除失败' : '取消收藏失败');
            that.setData({ notice: msg });
            wx.showToast({ title: msg, icon: 'none' });
            return;
          }
          that.setData({ notice: history ? '已删除浏览记录' : '已取消收藏' });
          that.reload();
        });
      }
    });
  },
  clearHistory: function () {
    var that = this;
    wx.showModal({
      title: '清空浏览记录',
      content: '确认清空全部浏览记录？',
      success: function (m) {
        if (!m.confirm) return;
        req('DELETE', '/api/browse-history').then(function (r) {
          if (!isOk(r)) {
            var msg = errMsg(r, '清空失败');
            that.setData({ notice: msg });
            wx.showToast({ title: msg, icon: 'none' });
            return;
          }
          that.setData({ notice: '已清空浏览记录' });
          that.reload();
        });
      }
    });
  }
});
