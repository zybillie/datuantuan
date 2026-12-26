import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildApp } from '../src/app.js';

process.env.ALLOW_DEV_LOGIN = 'true';
process.env.RATE_LIMIT_DISABLED = 'true';

async function main() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dtt-captain-list-'));
  const dbPath = path.join(tmpDir, 'test.sqlite');
  const { app, db } = await buildApp({ dbPath, uploadsDir: path.join(tmpDir, 'uploads'), logger: false });

  const login = async (userId: number) => {
    const r = await app.inject({ method: 'POST', url: '/api/auth/dev-login', payload: { userId } });
    assert.equal(r.statusCode, 200, 'dev-login ' + userId);
    return { authorization: `Bearer ${r.json().result.token}` };
  };

  try {
    const h9101 = await login(9101);
    const h9102 = await login(9102);
    const hDefault = await login(1);

    const captains9101 = await app.inject({
      method: 'GET',
      url: '/api/resell/supply/captains?page=1&pageSize=100',
      headers: h9101,
    });
    assert.equal(captains9101.statusCode, 200, captains9101.body);
    const list9101 = captains9101.json().result.list as Array<Record<string, unknown>>;
    assert.equal(list9101.length, 5, '供货团长 9101 应返回 5 条帮卖关系');
    assert.equal(
      list9101.every((row) => Number(row.supply_captain_id) === 9101),
      true,
      '帮卖关系必须属于当前供货团长',
    );
    assert.equal(list9101.filter((row) => String(row.audit_status) === 'pending').length, 1);
    assert.equal(list9101.filter((row) => String(row.audit_status) === 'approved').length, 4);

    const captains9102 = await app.inject({
      method: 'GET',
      url: '/api/resell/supply/captains?page=1&pageSize=100',
      headers: h9102,
    });
    assert.equal(captains9102.statusCode, 200);
    const list9102 = captains9102.json().result.list as Array<Record<string, unknown>>;
    assert.equal(
      list9102.every((row) => Number(row.supply_captain_id) === 9102),
      true,
    );
    assert.equal(
      list9102.some((row) => Number(row.resell_captain_id) === 9201),
      false,
      '9102 不能看到 9101 的帮卖团长',
    );

    const defaultCaptains = await app.inject({
      method: 'GET',
      url: '/api/resell/supply/captains?page=1&pageSize=100',
      headers: hDefault,
    });
    assert.equal(defaultCaptains.statusCode, 200);

    const settingsGet = await app.inject({ method: 'GET', url: '/api/resell/supply/settings', headers: h9101 });
    assert.equal(settingsGet.statusCode, 200, settingsGet.body);
    const settingsPut = await app.inject({
      method: 'PUT',
      url: '/api/resell/supply/settings',
      headers: h9101,
      payload: { referral_enabled: 1, referral_rate_bp: 300 },
    });
    assert.equal(settingsPut.statusCode, 200, settingsPut.body);
    assert.equal(Number(settingsPut.json().result.referral_rate_bp), 300);
    const settingsAgain = await app.inject({ method: 'GET', url: '/api/resell/supply/settings', headers: h9101 });
    assert.equal(Number(settingsAgain.json().result.referral_rate_bp), 300);

    const pending = list9101.find((row) => String(row.audit_status) === 'pending');
    assert.ok(pending);
    const audit = await app.inject({
      method: 'POST',
      url: `/api/resell/supply/captains/${pending!.id}/audit`,
      headers: h9101,
      payload: { action: 'approve' },
    });
    assert.equal(audit.statusCode, 200, audit.body);
    assert.equal(String(audit.json().result.audit_status), 'approved');

    const approvedIds = list9101.filter((row) => String(row.audit_status) === 'approved').map((row) => Number(row.id));
    const exclusive = await app.inject({
      method: 'POST',
      url: '/api/resell/supply/exclusive-commission/batch',
      headers: h9101,
      payload: { relation_ids: [approvedIds[0]], exclusive_commission_rate_bp: 250, exclusive_commission_fen: 0 },
    });
    assert.equal(exclusive.statusCode, 200, exclusive.body);
    const afterExclusive = db.get<{ exclusive_commission_rate_bp: number }>(
      'SELECT exclusive_commission_rate_bp FROM resell_relations WHERE id = ?',
      [approvedIds[0]],
    );
    assert.equal(Number(afterExclusive?.exclusive_commission_rate_bp), 250);

    const members9101 = await app.inject({ method: 'GET', url: '/api/members?page=1&pageSize=100', headers: h9101 });
    assert.equal(members9101.statusCode, 200, members9101.body);
    const memberRows = members9101.json().result.list as Array<Record<string, unknown>>;
    assert.ok(memberRows.length > 0, '9101 应有名下团员');
    assert.equal(
      memberRows.every((row) => Number(row.captain_id) === 9101),
      true,
    );
    assert.equal(
      memberRows.every((row) => Object.prototype.hasOwnProperty.call(row, 'refund_amount_fen')),
      true,
    );
    assert.equal(
      memberRows.every((row) => Object.prototype.hasOwnProperty.call(row, 'visit_count')),
      true,
    );
    assert.equal(
      memberRows.every((row) => Object.prototype.hasOwnProperty.call(row, 'points_balance')),
      true,
    );
    assert.equal(
      memberRows.some((row) => String(row.last_visit_at || '') !== ''),
      true,
      '最近浏览应返回关注访问时间',
    );
    assert.equal(
      memberRows.some((row) => Number(row.visit_count) > 0),
      true,
      '浏览次数应来自关注访问次数',
    );
    const sampleMemberId = Number(memberRows[0].id);
    const detailOk = await app.inject({ method: 'GET', url: `/api/members/${sampleMemberId}`, headers: h9101 });
    assert.equal(detailOk.statusCode, 200, detailOk.body);
    assert.equal(Number(detailOk.json().result.captain_id), 9101);
    const detailMissing = await app.inject({ method: 'GET', url: '/api/members/999999', headers: h9101 });
    assert.equal(detailMissing.statusCode, 404);
    const members9102Preview = await app.inject({ method: 'GET', url: '/api/members?page=1&pageSize=100', headers: h9102 });
    const ids9102 = new Set((members9102Preview.json().result.list as Array<Record<string, unknown>>).map((row) => Number(row.id)));
    const only9101 = memberRows.find((row) => !ids9102.has(Number(row.id)));
    assert.ok(only9101, '应存在仅属于 9101 的团员');
    const detailForbidden = await app.inject({ method: 'GET', url: `/api/members/${only9101!.id}`, headers: h9102 });
    assert.equal(detailForbidden.statusCode, 403);
    const members9102 = await app.inject({ method: 'GET', url: '/api/members?page=1&pageSize=100', headers: h9102 });
    const ids9101 = new Set(memberRows.map((row) => Number(row.id)));
    const leak = (members9102.json().result.list as Array<Record<string, unknown>>).some(
      (row) => ids9101.has(Number(row.id)) && Number(row.captain_id) === 9101,
    );
    assert.equal(leak, false);

    const vip9101 = await app.inject({ method: 'GET', url: '/api/membership/members?page=1&pageSize=100', headers: h9101 });
    assert.equal(vip9101.statusCode, 200, vip9101.body);
    const vipRows = vip9101.json().result.list as Array<Record<string, unknown>>;
    assert.equal(
      vipRows.every((row) => Number(row.captain_id) === 9101),
      true,
    );

    console.log('captain-list-data smoke ok');
  } finally {
    await app.close();
    db.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
