/**
 * PC 团长端 / 供应商端真实 /api 联调冒烟：
 * 依赖本地 datuantuan_server 监听 127.0.0.1:18331
 */
const BASE = process.env.API_BASE || 'http://127.0.0.1:18331'

function fenToYuan(fen) {
  return Math.round(Number(fen) || 0) / 100
}
function yuanToFen(yuan) {
  return Math.round((Number(yuan) || 0) * 100)
}

async function req(method, path, { token, body, query } = {}) {
  const url = new URL(path, BASE)
  if (query) {
    for (const [k, v] of Object.entries(query)) {
      if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v))
    }
  }
  const headers = { 'Content-Type': 'application/json' }
  if (token) {
    headers.Authorization = `Bearer ${token}`
    headers['ktt-token'] = token
  }
  const res = await fetch(url, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })
  const json = await res.json()
  if (!json.success) {
    const err = new Error(`${method} ${path} failed: ${json.error_msg || res.status}`)
    err.status = res.status
    err.payload = json
    throw err
  }
  return json.result
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg)
}

async function main() {
  assert(yuanToFen(19.9) === 1990, 'yuanToFen 19.90 -> 1990')
  assert(fenToYuan(1990) === 19.9, 'fenToYuan 1990 -> 19.9')
  assert(yuanToFen(0.1 + 0.2) === 30, 'yuanToFen avoids float drift')

  const health = await req('GET', '/api/health')
  assert(health && health.counts, 'health ok')

  const login = await req('POST', '/api/auth/dev-login', { body: { phone: '13800138000' } })
  const token = login.token
  assert(token, 'dev-login token')
  const me = await req('GET', '/api/auth/me', { token })
  assert(me.shopName || me.nickname, 'auth/me')

  const tree = await req('GET', '/api/categories/tree', { query: { source: 'pc' } })
  assert(tree.total > 0, 'pc category tree')
  const l1 = await req('POST', '/api/ktt_group/group_query/category/query_goods_first_level_category_list', { body: {} })
  assert(l1.category_list.length > 0, 'first level categories')
  const sub = await req('POST', '/api/ktt_group/group_query/category/query_goods_sub_category_by_parent_id', { body: { parent_id: l1.category_list[0].cat_id } })
  assert(Array.isArray(sub.category_list), 'sub categories')
  await req('POST', '/api/ktt_group/group_query/category/query_recent_goods_category', { body: {} })
  await req('POST', '/api/ktt_group/group_query/category/query_goods_category_search', { body: { keyword: '衬衫' } })
  const lib = await req('GET', '/api/ktt_group/goods_library/category/query')
  assert(lib.category_name_list.length > 0, 'library categories')
  const supCats = await req('POST', '/api/purchase/goods/library/supplier/query_cat_list', { body: {} })
  assert(supCats.category_list.length > 0, 'supplier categories')
  await req('POST', '/api/ktt_group/group_query/category/query_category_property_template', { body: { cat_id: supCats.category_list[0].category_id } })

  const createdGoods = await req('POST', '/api/goods', {
    token,
    body: {
      title: '联调烟台红富士 5斤',
      subtitle: '前端真实接口写入',
      priceFen: yuanToFen(39.9),
      originalPriceFen: yuanToFen(49.9),
      stock: 30,
      platformCategoryId: 423,
      platformCategoryPath: '男装 > 衬衫 > 衬衫',
    },
  })
  const goodsId = createdGoods.id
  const goodsDetail = await req('GET', `/api/goods/${goodsId}`)
  assert(goodsDetail.title === '联调烟台红富士 5斤', 'goods create readback')
  assert(Number(goodsDetail.price_fen) === 3990, 'goods price fen')

  const updatedGoods = await req('PUT', `/api/goods/${goodsId}`, {
    token,
    body: { title: '联调烟台红富士 5斤 改价', priceFen: yuanToFen(36.8), stock: 28 },
  })
  assert(updatedGoods.title.includes('改价'), 'goods edit readback')
  assert(Number(updatedGoods.price_fen) === 3680, 'goods edit fen')

  const activity = await req('POST', '/api/activities', {
    token,
    body: {
      title: '联调周末开团',
      description: '真实接口开团',
      goods: [{ goodsId, priceFen: 3680, stock: 28 }],
    },
  })
  const activityId = activity.id
  const activityDetail = await req('GET', `/api/activities/${activityId}`)
  assert(activityDetail.title === '联调周末开团', 'activity detail')
  await req('PUT', `/api/activities/${activityId}/status`, { token, body: { status: 1 } })

  const order = await req('POST', '/api/orders', {
    token,
    body: {
      activityId,
      receiverName: '联调收件人',
      receiverPhone: '13900139001',
      receiverAddress: '测试地址',
      items: [{ goodsId, quantity: 2 }],
    },
  })
  const orderId = order.id
  assert(Number(order.total_amount_fen) === 7360, 'order amount fen')

  const ship = await req('POST', '/api/orders/batch-ship', {
    token,
    body: {
      items: [{ orderId, expressCompany: '顺丰速运', expressNo: 'SFWEB0001' }],
    },
  })
  assert(ship.succeededCount === 1, 'batch ship succeededCount')
  const shipped = await req('GET', `/api/orders/${orderId}`, { token })
  assert(Number(shipped.status) === 30, 'order shipped')

  const members = await req('GET', '/api/members', { token, query: { page: 1, pageSize: 20 } })
  assert(members.total >= 1, 'members list')
  await req('GET', `/api/members/${members.list[0].id}`, { token })

  const afterSale = await req('POST', '/api/after-sales', {
    token,
    body: { orderId, type: 1, reason: '联调部分退款', amountFen: 500 },
  })
  const walletBefore = await req('GET', '/api/finance/summary', { token })
  const reviewed = await req('PUT', `/api/after-sales/${afterSale.id}/review`, {
    token,
    body: { action: 'approve', remark: '联调通过' },
  })
  assert(reviewed.afterSale.status === 4, 'aftersale approved')
  const walletAfter = await req('GET', '/api/finance/summary', { token })
  assert(Number(walletAfter.availableBalanceFen) === Number(walletBefore.availableBalanceFen) - 500, 'wallet refund deduct')
  const orderAfterRefund = await req('GET', `/api/orders/${orderId}`, { token })
  assert(Number(orderAfterRefund.refund_amount_fen) === 500, 'order refund readback')

  const ledgers = await req('GET', '/api/finance/ledgers', { token })
  assert(ledgers.total >= 1, 'finance ledgers')
  await req('GET', '/api/finance/withdraws', { token })

  const stats = await req('GET', '/api/stats/overview', { token })
  assert(typeof stats.orders.totalOrders === 'number', 'stats totalOrders')
  assert(typeof stats.orders.gmvFen === 'number', 'stats gmvFen')
  assert(typeof stats.finance.refundDeductFen === 'number', 'stats refundDeductFen')

  const supGoods = await req('POST', '/api/supplier/goods', {
    token,
    body: {
      categoryId: supCats.category_list[0].category_id,
      title: '联调供应商草莓',
      supplyPriceFen: yuanToFen(28.5),
      retailPriceFen: yuanToFen(39.9),
      stock: 66,
    },
  })
  const supUpdated = await req('PUT', `/api/supplier/goods/${supGoods.id}`, {
    token,
    body: { auditStatus: 2, stock: 60 },
  })
  assert(supUpdated.audit_status === 2 && supUpdated.stock === 60, 'supplier goods audit/stock')

  const settle = await req('POST', '/api/supplier/settlements', {
    token,
    body: { periodStart: '2026-01-01', periodEnd: '2026-12-31' },
  })
  const settled = await req('PUT', `/api/supplier/settlements/${settle.id}/settle`, { token, body: {} })
  assert(settled.status === 2, 'settlement settled')
  const settleList = await req('GET', '/api/supplier/settlements', { token })
  assert(settleList.summary && typeof settleList.summary.settledAmountFen === 'number', 'settlement summary')

  await req('DELETE', `/api/goods/${goodsId}`, { token })
  console.log('WEB API SMOKE PASSED')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
