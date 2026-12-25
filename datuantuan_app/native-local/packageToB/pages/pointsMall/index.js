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
var STATUS = { pending_ship: '待发货', shipped: '已发货', verified: '已核销', cancelled: '已取消' };
Page({
  data: {
    isCaptain: false,
    tab: 'goods',
    loading: true,
    error: '',
    empty: false,
    goods: [],
    orders: [],
    page: 1,
    hasMore: false,
    keyword: '',
    formOpen: false,
    formId: 0,
    formTitle: '',
    formPoints: '',
    formStock: '',
    formCover: '',
    formDesc: '',
    formLimit: '',
    formFulfill: 'express',
    redeemId: 0,
    redeemQty: '1',
    receiverName: '',
    receiverPhone: '',
    receiverAddress: '',
    notice: ''
  },
  onLoad: function () {
    var that = this;
    req('GET', '/api/auth/me').then(function (r) {
      var role = r.body && r.body.result && r.body.result.role;
      that.setData({ isCaptain: String(role || '') === 'captain' });
      that.reload();
    });
  },
  onPullDownRefresh: function () { this.reload(); },
  onReachBottom: function () {
    if (!this.data.hasMore || this.data.loading) return;
    if (this.data.tab === 'orders') this.loadOrders(this.data.page + 1);
    else this.loadGoods(this.data.page + 1);
  },
  switchTab: function (e) {
    this.setData({ tab: e.currentTarget.dataset.tab, notice: '' });
    this.reload();
  },
  onKeyword: function (e) { this.setData({ keyword: e.detail.value }); },
  search: function () { this.reload(); },
  reload: function () {
    this.setData({ loading: true, error: '', page: 1 });
    if (this.data.tab === 'orders') this.loadOrders(1);
    else this.loadGoods(1);
  },
  done: function (patch) {
    this.setData(Object.assign({ loading: false }, patch));
    wx.stopPullDownRefresh();
  },
  loadGoods: function (page) {
    var that = this;
    var qs = '?page=' + page + '&pageSize=20';
    if (that.data.keyword) qs += '&keyword=' + encodeURIComponent(that.data.keyword);
    req('GET', '/api/points-mall/goods' + qs).then(function (r) {
      if (!r.body.success || !r.body.result) {
        that.done({ error: r.body.error_msg || '积分商品加载失败', goods: page === 1 ? [] : that.data.goods, empty: page === 1, hasMore: false });
        return;
      }
      var rows = Array.isArray(r.body.result.list) ? r.body.result.list : [];
      var list = page === 1 ? rows : that.data.goods.concat(rows);
      var total = Number(r.body.result.total || 0);
      var size = Number(r.body.result.pageSize || 20);
      that.done({ goods: list, page: page, hasMore: page * size < total && rows.length > 0, empty: list.length === 0, error: '' });
    });
  },
  loadOrders: function (page) {
    var that = this;
    var qs = '?page=' + page + '&pageSize=20';
    if (that.data.keyword) qs += '&keyword=' + encodeURIComponent(that.data.keyword);
    req('GET', '/api/points-mall/orders' + qs).then(function (r) {
      if (!r.body.success || !r.body.result) {
        that.done({ error: r.body.error_msg || '兑换订单加载失败', orders: page === 1 ? [] : that.data.orders, empty: page === 1, hasMore: false });
        return;
      }
      var rows = (Array.isArray(r.body.result.list) ? r.body.result.list : []).map(function (o) {
        o.statusText = STATUS[o.status] || o.status;
        return o;
      });
      var list = page === 1 ? rows : that.data.orders.concat(rows);
      var total = Number(r.body.result.total || 0);
      var size = Number(r.body.result.pageSize || 20);
      that.done({ orders: list, page: page, hasMore: page * size < total && rows.length > 0, empty: list.length === 0, error: '' });
    });
  },
  onForm: function (e) {
    var patch = {};
    patch[e.currentTarget.dataset.key] = e.detail.value;
    this.setData(patch);
  },
  openCreate: function () {
    this.setData({ formOpen: true, formId: 0, formTitle: '', formPoints: '', formStock: '', formCover: '', formDesc: '', formLimit: '0', formFulfill: 'express' });
  },
  openEdit: function (e) {
    var item = this.data.goods[e.currentTarget.dataset.index] || {};
    this.setData({
      formOpen: true,
      formId: item.id,
      formTitle: item.title || '',
      formPoints: String(item.points_price || ''),
      formStock: String(item.stock || 0),
      formCover: item.cover_url || '',
      formDesc: item.description || '',
      formLimit: String(item.limit_per_user || 0),
      formFulfill: item.fulfill_type || 'express'
    });
  },
  closeForm: function () { this.setData({ formOpen: false }); },
  saveGoods: function () {
    var that = this;
    var title = String(that.data.formTitle || '').trim();
    if (!title) { wx.showToast({ title: '请填写商品标题', icon: 'none' }); return; }
    var payload = {
      title: title,
      pointsPrice: Number(that.data.formPoints || 0),
      stock: Number(that.data.formStock || 0),
      coverUrl: that.data.formCover || '',
      description: that.data.formDesc || '',
      limitPerUser: Number(that.data.formLimit || 0),
      fulfillType: that.data.formFulfill === 'verify' ? 'verify' : 'express'
    };
    var method = that.data.formId ? 'PUT' : 'POST';
    var url = that.data.formId ? '/api/points-mall/goods/' + that.data.formId : '/api/points-mall/goods';
    req(method, url, payload).then(function (r) {
      if (!r.body.success) {
        wx.showToast({ title: r.body.error_msg || '保存失败', icon: 'none' });
        return;
      }
      that.setData({ formOpen: false });
      that.loadGoods(1);
    });
  },
  toggleStatus: function (e) {
    var that = this;
    var item = that.data.goods[e.currentTarget.dataset.index];
    req('PUT', '/api/points-mall/goods/' + item.id, { status: Number(item.status) === 1 ? 0 : 1 }).then(function (r) {
      if (!r.body.success) wx.showToast({ title: r.body.error_msg || '上下架失败', icon: 'none' });
      else that.loadGoods(1);
    });
  },
  deleteGoods: function (e) {
    var that = this;
    var id = e.currentTarget.dataset.id;
    req('DELETE', '/api/points-mall/goods/' + id).then(function (r) {
      if (!r.body.success) wx.showToast({ title: r.body.error_msg || '删除失败', icon: 'none' });
      else that.loadGoods(1);
    });
  },
  openRedeem: function (e) {
    this.setData({ redeemId: Number(e.currentTarget.dataset.id), redeemQty: '1', receiverName: '', receiverPhone: '', receiverAddress: '' });
  },
  closeRedeem: function () { this.setData({ redeemId: 0 }); },
  submitRedeem: function () {
    var that = this;
    req('POST', '/api/points-mall/orders', {
      goodsId: that.data.redeemId,
      quantity: Number(that.data.redeemQty || 1),
      receiverName: that.data.receiverName || '',
      receiverPhone: that.data.receiverPhone || '',
      receiverAddress: that.data.receiverAddress || ''
    }).then(function (r) {
      if (!r.body.success) {
        var msg = r.body.error_msg || '兑换失败';
        that.setData({ notice: msg });
        wx.showToast({ title: msg, icon: 'none' });
        return;
      }
      var bal = r.body.result ? r.body.result.points_balance_after : '';
      that.setData({ redeemId: 0, notice: '兑换成功，剩余积分 ' + bal });
    });
  },
  shipOrder: function (e) {
    var that = this;
    var id = e.currentTarget.dataset.id;
    req('PUT', '/api/points-mall/orders/' + id + '/ship', {}).then(function (r) {
      if (!r.body.success) wx.showToast({ title: r.body.error_msg || '发货失败', icon: 'none' });
      else that.loadOrders(1);
    });
  },
  verifyOrder: function (e) {
    var that = this;
    var id = e.currentTarget.dataset.id;
    var code = e.currentTarget.dataset.code || '';
    req('PUT', '/api/points-mall/orders/' + id + '/verify', { verifyCode: code }).then(function (r) {
      if (!r.body.success) wx.showToast({ title: r.body.error_msg || '核销失败', icon: 'none' });
      else that.loadOrders(1);
    });
  },
  cancelOrder: function (e) {
    var that = this;
    var id = e.currentTarget.dataset.id;
    req('POST', '/api/points-mall/orders/' + id + '/cancel', { reason: '用户取消' }).then(function (r) {
      if (!r.body.success) wx.showToast({ title: r.body.error_msg || '取消失败', icon: 'none' });
      else {
        that.setData({ notice: '订单已取消，积分已退回' });
        that.loadOrders(1);
      }
    });
  },
  goMembership: function () {
    wx.navigateTo({ url: '/packageToB/pages/membershipManage/index' });
  }
});
