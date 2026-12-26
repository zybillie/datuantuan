var STATUS = { 1: '待处理', 2: '申诉中', 3: '申诉通过', 4: '申诉驳回' };
Page({
  data: {
    list: [],
    loading: true,
    error: '',
    page: 1,
    hasMore: false,
    empty: false,
    appealId: 0,
    appealReason: '',
    appealSubmitting: false
  },
  onLoad: function () { this.reload(); },
  onPullDownRefresh: function () { this.reload(); },
  onReachBottom: function () { if (this.data.hasMore && !this.data.loading) this.load(this.data.page + 1); },
  reload: function () { this.setData({ page: 1, list: [], error: '' }); this.load(1); },
  retryLoad: function () {
    if (this.data.loading) return;
    var nextPage = this.data.list.length ? this.data.page + 1 : 1;
    this.load(nextPage);
  },
  load: function (page) {
    var that = this;
    that.setData({ loading: true, error: '' });
    wx.request({
      url: '/api/violations?page=' + page + '&pageSize=20',
      method: 'GET',
      success: function (res) {
        var body = res.data || {};
        var httpOk = !res.statusCode || (res.statusCode >= 200 && res.statusCode < 300);
        if (!httpOk || !body.success || !body.result) {
          var msg = body.error_msg || '违规信息加载失败，请下拉刷新重试';
          that.setData({ loading: false, error: msg, empty: that.data.list.length === 0 });
          if (that.data.list.length) wx.showToast({ title: msg, icon: 'none' });
          return;
        }
        var rows = Array.isArray(body.result.list) ? body.result.list : [];
        var mapped = rows.map(function (v) {
          return {
            id: v.id,
            sn: v.violationSn || '',
            title: v.title || '',
            reason: v.reason || '',
            penalty: v.penalty || '',
            type: v.type || '',
            status: Number(v.status),
            statusText: STATUS[Number(v.status)] || '',
            appealReason: v.appealReason || '',
            createdAt: v.createdAt || '',
            canAppeal: Number(v.status) === 1 || Number(v.status) === 4
          };
        });
        var list = page === 1 ? mapped : that.data.list.concat(mapped);
        var total = Number(body.result.total || 0);
        var size = Number(body.result.pageSize || 20);
        that.setData({ list: list, page: page, loading: false, error: '', hasMore: page * size < total && rows.length > 0, empty: list.length === 0 });
      },
      fail: function () {
        var msg = '网络异常，请下拉刷新重试';
        that.setData({ loading: false, error: msg, empty: that.data.list.length === 0 });
        if (that.data.list.length) wx.showToast({ title: msg, icon: 'none' });
      },
      complete: function () { wx.stopPullDownRefresh(); }
    });
  },
  openAppeal: function (e) {
    if (this.data.appealSubmitting) return;
    this.setData({ appealId: Number(e.currentTarget.dataset.id), appealReason: '' });
  },
  onReason: function (e) { this.setData({ appealReason: e.detail.value }); },
  cancelAppeal: function () {
    if (this.data.appealSubmitting) return;
    this.setData({ appealId: 0, appealReason: '' });
  },
  submitAppeal: function () {
    var that = this;
    if (that.data.appealSubmitting) return;
    var reason = String(that.data.appealReason || '').trim();
    if (!reason) { wx.showToast({ title: '请填写申诉理由', icon: 'none' }); return; }
    if (!that.data.appealId) { wx.showToast({ title: '违规记录不存在', icon: 'none' }); return; }
    that.setData({ appealSubmitting: true });
    wx.request({
      url: '/api/violations/' + that.data.appealId + '/appeal',
      method: 'POST',
      // 本页没有上传控件，申诉只提交理由，证据固定为空，不假装已上传材料
      data: { appealReason: reason, appealEvidence: [] },
      success: function (res) {
        var body = res.data || {};
        var httpOk = !res.statusCode || (res.statusCode >= 200 && res.statusCode < 300);
        if (!httpOk || !body.success) {
          wx.showToast({ title: body.error_msg || '申诉提交失败', icon: 'none' });
          return;
        }
        that.setData({ appealId: 0, appealReason: '' });
        wx.showToast({ title: '申诉已提交', icon: 'none' });
        that.reload();
      },
      fail: function () { wx.showToast({ title: '网络异常，申诉未提交', icon: 'none' }); },
      complete: function () { that.setData({ appealSubmitting: false }); }
    });
  }
});
