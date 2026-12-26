function parseBody(data) {
  if (typeof data === 'string') {
    try { data = JSON.parse(data); } catch (e) { data = null; }
  }
  return data && typeof data === 'object' ? data : {};
}
function req(method, url, data) {
  return new Promise(function (resolve) {
    wx.request({
      url: url,
      method: method,
      data: data,
      success: function (res) { resolve({ status: res.statusCode, body: parseBody(res.data) }); },
      fail: function () { resolve({ status: 0, body: { success: false, error_msg: '网络异常，请下拉刷新重试' } }); }
    });
  });
}
function isOk(r) {
  var b = r && r.body;
  if (!b || typeof b !== 'object') return false;
  if (!r.status || r.status < 200 || r.status >= 300) return false;
  return b.success === true;
}
function errMsg(r, fallback) {
  var b = (r && r.body) || {};
  return b.error_msg || b.errorMsg || b.message || fallback;
}
function pick(row, snake, camel) {
  if (!row) return '';
  if (row[snake] !== undefined && row[snake] !== null && row[snake] !== '') return row[snake];
  if (row[camel] !== undefined && row[camel] !== null && row[camel] !== '') return row[camel];
  return row[snake] !== undefined ? row[snake] : (row[camel] !== undefined ? row[camel] : '');
}
var STATUS = { pending_ship: '待发货', shipped: '已发货', verified: '已核销', cancelled: '已取消' };
function mapOrder(o) {
  o = o || {};
  var fulfill = String(pick(o, 'fulfill_type', 'fulfillType') || 'express');
  var status = String(o.status || 'pending_ship');
  return Object.assign({}, o, {
    status: status,
    statusText: STATUS[status] || status,
    fulfill_type: fulfill,
    fulfillText: fulfill === 'verify' ? '核销' : '快递',
    goods_title: pick(o, 'goods_title', 'goodsTitle') || '',
    total_points: pick(o, 'total_points', 'totalPoints') || 0,
    buyer_nickname: pick(o, 'buyer_nickname', 'buyerNickname') || '',
    buyer_phone: pick(o, 'buyer_phone', 'buyerPhone') || '',
    receiver_name: pick(o, 'receiver_name', 'receiverName') || '',
    receiver_phone: pick(o, 'receiver_phone', 'receiverPhone') || '',
    receiver_address: pick(o, 'receiver_address', 'receiverAddress') || '',
    express_company: pick(o, 'express_company', 'expressCompany') || '',
    express_no: pick(o, 'express_no', 'expressNo') || '',
    verify_code: pick(o, 'verify_code', 'verifyCode') || '',
    remark: o.remark || '',
    cancel_reason: pick(o, 'cancel_reason', 'cancelReason') || ''
  });
}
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
    redeemFulfill: 'express',
    redeemQty: '1',
    receiverName: '',
    receiverPhone: '',
    receiverAddress: '',
    shipId: 0,
    shipCompany: '',
    shipNo: '',
    verifyId: 0,
    verifyCodeInput: '',
    acting: false,
    notice: '',
    noticeOk: true
  },
  onLoad: function () {
    var that = this;
    req('GET', '/api/auth/me').then(function (r) {
      var role = isOk(r) && r.body.result ? r.body.result.role : '';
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
    this.setData({ tab: e.currentTarget.dataset.tab, notice: '', noticeOk: true });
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
  failNotice: function (msg) {
    this.setData({ notice: msg, noticeOk: false, acting: false });
    wx.showToast({ title: msg, icon: 'none' });
  },
  okNotice: function (msg) {
    this.setData({ notice: msg, noticeOk: true, acting: false });
  },
  loadGoods: function (page) {
    var that = this;
    var qs = '?page=' + page + '&pageSize=20';
    if (that.data.keyword) qs += '&keyword=' + encodeURIComponent(that.data.keyword);
    req('GET', '/api/points-mall/goods' + qs).then(function (r) {
      if (!isOk(r) || !r.body.result) {
        that.done({ error: errMsg(r, '积分商品加载失败'), goods: page === 1 ? [] : that.data.goods, empty: page === 1, hasMore: false });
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
      if (!isOk(r) || !r.body.result) {
        that.done({ error: errMsg(r, '兑换订单加载失败'), orders: page === 1 ? [] : that.data.orders, empty: page === 1, hasMore: false });
        return;
      }
      var rows = (Array.isArray(r.body.result.list) ? r.body.result.list : []).map(mapOrder);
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
    if (that.data.acting) return;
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
    that.setData({ acting: true, notice: '' });
    req(method, url, payload).then(function (r) {
      if (!isOk(r)) {
        that.failNotice(errMsg(r, '保存失败'));
        return;
      }
      that.setData({ formOpen: false, acting: false });
      that.loadGoods(1);
    });
  },
  toggleStatus: function (e) {
    var that = this;
    if (that.data.acting) return;
    var item = that.data.goods[e.currentTarget.dataset.index];
    that.setData({ acting: true, notice: '' });
    req('PUT', '/api/points-mall/goods/' + item.id, { status: Number(item.status) === 1 ? 0 : 1 }).then(function (r) {
      if (!isOk(r)) that.failNotice(errMsg(r, '上下架失败'));
      else {
        that.setData({ acting: false });
        that.loadGoods(1);
      }
    });
  },
  deleteGoods: function (e) {
    var that = this;
    if (that.data.acting) return;
    var id = e.currentTarget.dataset.id;
    that.setData({ acting: true, notice: '' });
    req('DELETE', '/api/points-mall/goods/' + id).then(function (r) {
      if (!isOk(r)) that.failNotice(errMsg(r, '删除失败'));
      else {
        that.setData({ acting: false });
        that.loadGoods(1);
      }
    });
  },
  openRedeem: function (e) {
    this.setData({
      redeemId: Number(e.currentTarget.dataset.id),
      redeemFulfill: e.currentTarget.dataset.fulfill === 'verify' ? 'verify' : 'express',
      redeemQty: '1',
      receiverName: '',
      receiverPhone: '',
      receiverAddress: '',
      notice: ''
    });
  },
  closeRedeem: function () { this.setData({ redeemId: 0 }); },
  submitRedeem: function () {
    var that = this;
    if (that.data.acting) return;
    var qty = Number(that.data.redeemQty || 1);
    if (!Number.isInteger(qty) || qty <= 0) {
      wx.showToast({ title: '兑换数量须为正整数', icon: 'none' });
      return;
    }
    var name = String(that.data.receiverName || '').trim();
    var phone = String(that.data.receiverPhone || '').trim();
    var address = String(that.data.receiverAddress || '').trim();
    if (that.data.redeemFulfill !== 'verify' && (!name || !phone || !address)) {
      wx.showToast({ title: '快递兑换请填写收货人、手机号和地址', icon: 'none' });
      return;
    }
    that.setData({ acting: true, notice: '' });
    req('POST', '/api/points-mall/orders', {
      goodsId: that.data.redeemId,
      quantity: qty,
      receiverName: name,
      receiverPhone: phone,
      receiverAddress: address
    }).then(function (r) {
      if (!isOk(r) || !r.body.result) {
        that.failNotice(errMsg(r, '兑换失败'));
        return;
      }
      var bal = r.body.result.points_balance_after;
      if (bal === undefined) bal = r.body.result.pointsBalanceAfter;
      that.setData({ redeemId: 0 });
      that.okNotice('兑换成功，剩余积分 ' + (bal === undefined || bal === null ? '' : bal));
    });
  },
  openShip: function (e) {
    this.setData({
      shipId: Number(e.currentTarget.dataset.id),
      shipCompany: '',
      shipNo: '',
      notice: ''
    });
  },
  closeShip: function () { this.setData({ shipId: 0, shipCompany: '', shipNo: '' }); },
  shipOrder: function () {
    var that = this;
    if (that.data.acting) return;
    var company = String(that.data.shipCompany || '').trim();
    var expressNo = String(that.data.shipNo || '').trim();
    if (!company) { wx.showToast({ title: '请填写快递公司', icon: 'none' }); return; }
    if (!expressNo) { wx.showToast({ title: '请填写快递单号', icon: 'none' }); return; }
    that.setData({ acting: true, notice: '' });
    req('PUT', '/api/points-mall/orders/' + that.data.shipId + '/ship', {
      expressCompany: company,
      expressNo: expressNo
    }).then(function (r) {
      if (!isOk(r)) {
        that.failNotice(errMsg(r, '发货失败'));
        return;
      }
      that.setData({ shipId: 0, shipCompany: '', shipNo: '' });
      that.okNotice('发货成功');
      that.loadOrders(1);
    });
  },
  openVerify: function (e) {
    this.setData({
      verifyId: Number(e.currentTarget.dataset.id),
      verifyCodeInput: '',
      notice: ''
    });
  },
  closeVerify: function () { this.setData({ verifyId: 0, verifyCodeInput: '' }); },
  verifyOrder: function () {
    var that = this;
    if (that.data.acting) return;
    var code = String(that.data.verifyCodeInput || '').trim();
    if (!code) { wx.showToast({ title: '请填写核销码', icon: 'none' }); return; }
    that.setData({ acting: true, notice: '' });
    req('PUT', '/api/points-mall/orders/' + that.data.verifyId + '/verify', { verifyCode: code }).then(function (r) {
      if (!isOk(r)) {
        that.failNotice(errMsg(r, '核销失败'));
        return;
      }
      that.setData({ verifyId: 0, verifyCodeInput: '' });
      that.okNotice('核销成功');
      that.loadOrders(1);
    });
  },
  cancelOrder: function (e) {
    var that = this;
    if (that.data.acting) return;
    var id = e.currentTarget.dataset.id;
    that.setData({ acting: true, notice: '' });
    req('POST', '/api/points-mall/orders/' + id + '/cancel', { reason: '用户取消' }).then(function (r) {
      if (!isOk(r)) {
        that.failNotice(errMsg(r, '取消失败'));
        return;
      }
      that.okNotice('订单已取消，积分已退回');
      that.loadOrders(1);
    });
  },
  goMembership: function () {
    wx.navigateTo({ url: '/packageToB/pages/membershipManage/index' });
  }
});
