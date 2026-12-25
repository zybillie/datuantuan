Page({
  data: { list: [], loading: true, error: '', page: 1, hasMore: false, empty: false },
  onLoad: function () { this.reload(); },
  onPullDownRefresh: function () { this.reload(); },
  onReachBottom: function () { if (this.data.hasMore && !this.data.loading) this.load(this.data.page + 1); },
  reload: function () { this.setData({ page: 1, list: [], error: '' }); this.load(1); },
  load: function (page) {
    var that = this;
    that.setData({ loading: true });
    wx.request({
      url: '/api/orders?page=' + page + '&pageSize=10',
      method: 'GET',
      success: function (res) {
        var body = res.data || {};
        if (!body.success || !body.result) {
          that.setData({ loading: false, error: body.error_msg || '包裹加载失败，请下拉刷新重试', empty: that.data.list.length === 0 });
          return;
        }
        var rows = Array.isArray(body.result.list) ? body.result.list : [];
        var mapped = rows.map(function (o) {
          var status = Number(o.status);
          var text = status === 20 ? '待发货' : status === 30 ? '已发货' : status === 40 ? '已完成' : status === 10 ? '待支付' : status === 50 ? '已取消' : status === 60 ? '已退款' : '订单';
          return {
            id: o.id,
            orderSn: o.order_sn || String(o.id),
            buyer: o.buyer_nickname || o.receiver_name || '',
            receiver: [o.receiver_name, o.receiver_phone].filter(Boolean).join(' '),
            address: o.receiver_address || '',
            express: [o.express_company, o.express_no].filter(Boolean).join(' ') || '暂无物流单号',
            statusText: text
          };
        });
        var list = page === 1 ? mapped : that.data.list.concat(mapped);
        var total = Number(body.result.total || 0);
        that.setData({ list: list, page: page, loading: false, error: '', hasMore: page * 10 < total && rows.length > 0, empty: list.length === 0 });
      },
      fail: function () {
        that.setData({ loading: false, error: '网络异常，请下拉刷新重试', empty: that.data.list.length === 0 });
      },
      complete: function () { wx.stopPullDownRefresh(); }
    });
  }
});
