var STATUS = { 1: '待处理', 2: '申诉中', 3: '申诉通过', 4: '申诉驳回' };
Page({
  data: { list: [], loading: true, error: '', page: 1, hasMore: false, empty: false, appealId: 0, appealReason: '' },
  onLoad: function () { this.reload(); },
  onPullDownRefresh: function () { this.reload(); },
  onReachBottom: function () { if (this.data.hasMore && !this.data.loading) this.load(this.data.page + 1); },
  reload: function () { this.setData({ page: 1, list: [], error: '' }); this.load(1); },
  load: function (page) {
    var that = this;
    that.setData({ loading: true });
    wx.request({
      url: '/api/violations?page=' + page + '&pageSize=20',
      method: 'GET',
      success: function (res) {
        var body = res.data || {};
        if (!body.success || !body.result) {
          that.setData({ loading: false, error: body.error_msg || '违规信息加载失败，请下拉刷新重试', empty: that.data.list.length === 0 });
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
        that.setData({ loading: false, error: '网络异常，请下拉刷新重试', empty: that.data.list.length === 0 });
      },
      complete: function () { wx.stopPullDownRefresh(); }
    });
  },
  openAppeal: function (e) {
    this.setData({ appealId: Number(e.currentTarget.dataset.id), appealReason: '' });
  },
  onReason: function (e) { this.setData({ appealReason: e.detail.value }); },
  cancelAppeal: function () { this.setData({ appealId: 0, appealReason: '' }); },
  submitAppeal: function () {
    var that = this;
    var reason = String(that.data.appealReason || '').trim();
    if (!reason) { wx.showToast({ title: '请填写申诉理由', icon: 'none' }); return; }
    wx.request({
      url: '/api/violations/' + that.data.appealId + '/appeal',
      method: 'POST',
      data: { appealReason: reason, appealEvidence: [] },
      success: function (res) {
        var body = res.data || {};
        if (!body.success) {
          wx.showToast({ title: body.error_msg || '申诉提交失败', icon: 'none' });
          return;
        }
        that.setData({ appealId: 0, appealReason: '' });
        wx.showToast({ title: '申诉已提交', icon: 'none' });
        that.reload();
      },
      fail: function () { wx.showToast({ title: '网络异常，申诉未提交', icon: 'none' }); }
    });
  }
});
