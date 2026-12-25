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

Page({
  data: {
    isCaptain: false,
    tab: 'members',
    loading: true,
    error: '',
    empty: false,
    members: [],
    levels: [],
    keyword: '',
    levelId: '',
    page: 1,
    hasMore: false,
    me: null,
    ledgers: [],
    formOpen: false,
    formId: 0,
    formName: '',
    formLevelNo: '',
    formMinGrowth: '',
    formPointsRate: '',
    formDiscountRate: '',
    formBenefits: '',
    adjustUserId: 0,
    adjustDelta: '',
    adjustRemark: '',
    notice: ''
  },
  onLoad: function () {
    var that = this;
    req('GET', '/api/auth/me').then(function (r) {
      var role = r.body && r.body.result && r.body.result.role;
      var isCaptain = String(role || '') === 'captain';
      that.setData({ isCaptain: isCaptain, tab: isCaptain ? 'members' : 'me' });
      that.reload();
    });
  },
  onPullDownRefresh: function () { this.reload(); },
  onReachBottom: function () {
    if (this.data.tab === 'members' && this.data.hasMore && !this.data.loading) this.loadMembers(this.data.page + 1);
  },
  switchTab: function (e) {
    this.setData({ tab: e.currentTarget.dataset.tab, error: '', notice: '' });
    this.reload();
  },
  onKeyword: function (e) { this.setData({ keyword: e.detail.value }); },
  search: function () { this.reload(); },
  filterLevel: function (e) {
    this.setData({ levelId: e.currentTarget.dataset.id || '' });
    this.reload();
  },
  reload: function () {
    this.setData({ loading: true, error: '', page: 1 });
    if (this.data.tab === 'levels') this.loadLevels();
    else if (this.data.tab === 'me') this.loadMe();
    else this.loadMembers(1);
  },
  done: function (patch) {
    this.setData(Object.assign({ loading: false }, patch));
    wx.stopPullDownRefresh();
  },
  loadLevels: function () {
    var that = this;
    req('GET', '/api/membership/levels').then(function (r) {
      if (!r.body.success || !r.body.result) {
        that.done({ error: r.body.error_msg || '等级加载失败', levels: [], empty: true });
        return;
      }
      var list = Array.isArray(r.body.result.list) ? r.body.result.list : [];
      that.done({ levels: list, empty: list.length === 0, error: '' });
    });
  },
  loadMembers: function (page) {
    var that = this;
    var qs = '?page=' + page + '&pageSize=20';
    if (that.data.keyword) qs += '&keyword=' + encodeURIComponent(that.data.keyword);
    if (that.data.levelId) qs += '&levelId=' + encodeURIComponent(that.data.levelId);
    that.setData({ loading: true });
    var levelsReq = that.data.levels.length ? Promise.resolve(null) : req('GET', '/api/membership/levels');
    levelsReq.then(function (lr) {
      if (lr && lr.body && lr.body.success && lr.body.result && Array.isArray(lr.body.result.list)) {
        that.setData({ levels: lr.body.result.list });
      }
      return req('GET', '/api/membership/members' + qs);
    }).then(function (r) {
      if (!r.body.success || !r.body.result) {
        that.done({ error: r.body.error_msg || '会员加载失败', empty: that.data.members.length === 0 && page === 1, members: page === 1 ? [] : that.data.members, hasMore: false });
        return;
      }
      var rows = Array.isArray(r.body.result.list) ? r.body.result.list : [];
      var list = page === 1 ? rows : that.data.members.concat(rows);
      var total = Number(r.body.result.total || 0);
      var size = Number(r.body.result.pageSize || 20);
      that.done({ members: list, page: page, hasMore: page * size < total && rows.length > 0, empty: list.length === 0, error: '' });
    });
  },
  loadMe: function () {
    var that = this;
    req('GET', '/api/membership/me?page=1&pageSize=20').then(function (r) {
      if (!r.body.success || !r.body.result) {
        that.done({ error: r.body.error_msg || '会员信息加载失败', me: null, ledgers: [], empty: true });
        return;
      }
      var ledgers = r.body.result.ledgers && Array.isArray(r.body.result.ledgers.list) ? r.body.result.ledgers.list : [];
      that.done({ me: r.body.result, ledgers: ledgers, empty: false, error: '' });
    });
  },
  openCreateLevel: function () {
    this.setData({ formOpen: true, formId: 0, formName: '', formLevelNo: '', formMinGrowth: '0', formPointsRate: '1', formDiscountRate: '1', formBenefits: '' });
  },
  openEditLevel: function (e) {
    var item = this.data.levels[e.currentTarget.dataset.index] || {};
    this.setData({
      formOpen: true,
      formId: item.id,
      formName: item.name || '',
      formLevelNo: String(item.level_no || ''),
      formMinGrowth: String(item.min_growth || 0),
      formPointsRate: String(item.points_rate || 1),
      formDiscountRate: String(item.discount_rate || 1),
      formBenefits: item.benefits_desc || ''
    });
  },
  closeForm: function () { this.setData({ formOpen: false }); },
  onForm: function (e) {
    var patch = {};
    patch[e.currentTarget.dataset.key] = e.detail.value;
    this.setData(patch);
  },
  saveLevel: function () {
    var that = this;
    var name = String(that.data.formName || '').trim();
    if (!name) { wx.showToast({ title: '请填写等级名称', icon: 'none' }); return; }
    var payload = {
      name: name,
      minGrowth: Number(that.data.formMinGrowth || 0),
      pointsRate: Number(that.data.formPointsRate || 1),
      discountRate: Number(that.data.formDiscountRate || 1),
      benefitsDesc: that.data.formBenefits || ''
    };
    if (that.data.formLevelNo !== '') payload.levelNo = Number(that.data.formLevelNo);
    var method = that.data.formId ? 'PUT' : 'POST';
    var url = that.data.formId ? '/api/membership/levels/' + that.data.formId : '/api/membership/levels';
    req(method, url, payload).then(function (r) {
      if (!r.body.success) {
        wx.showToast({ title: r.body.error_msg || '保存失败', icon: 'none' });
        return;
      }
      that.setData({ formOpen: false });
      that.loadLevels();
    });
  },
  deleteLevel: function (e) {
    var that = this;
    var id = e.currentTarget.dataset.id;
    wx.showModal({
      title: '删除等级',
      content: '确认删除该会员等级？',
      success: function (m) {
        if (!m.confirm) return;
        req('DELETE', '/api/membership/levels/' + id).then(function (r) {
          if (!r.body.success) {
            wx.showToast({ title: r.body.error_msg || '删除失败', icon: 'none' });
            return;
          }
          that.loadLevels();
        });
      }
    });
  },
  openAdjust: function (e) {
    this.setData({ adjustUserId: Number(e.currentTarget.dataset.id), adjustDelta: '', adjustRemark: '', notice: '' });
  },
  closeAdjust: function () { this.setData({ adjustUserId: 0 }); },
  submitAdjust: function () {
    var that = this;
    var delta = Number(that.data.adjustDelta);
    if (!delta) { wx.showToast({ title: '请输入非零积分变动', icon: 'none' }); return; }
    req('POST', '/api/membership/members/' + that.data.adjustUserId + '/points', {
      delta: delta,
      remark: that.data.adjustRemark || ''
    }).then(function (r) {
      if (!r.body.success) {
        var msg = r.body.error_msg || '积分调整失败';
        that.setData({ notice: msg });
        wx.showToast({ title: msg, icon: 'none' });
        return;
      }
      var bal = r.body.result && r.body.result.account ? r.body.result.account.points_balance : '';
      that.setData({ adjustUserId: 0, notice: '积分已调整，当前余额 ' + bal });
      that.loadMembers(1);
    });
  }
});
