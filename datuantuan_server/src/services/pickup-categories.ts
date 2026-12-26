import type { DatabaseClient } from '../db/database.js';
import { addColumnIfMissing } from '../db/platform-migrate.js';
import { fail } from '../utils/response.js';

export const DEFAULT_PICKUP_CATEGORY = '未分类';
export const PICKUP_CATEGORY_NAME_MAX = 20;
export const PICKUP_CATEGORY_UPPER_LIMIT = 50;

const RESERVED_CATEGORY_NAMES = new Set(['全部', DEFAULT_PICKUP_CATEGORY]);

export interface PickupCategoryRow {
  id: number;
  captain_id: number;
  name: string;
  sort_order: number;
  is_sys_default: number;
  created_at: string;
  updated_at: string;
}

export function ensurePickupCategorySchema(db: DatabaseClient): void {
  addColumnIfMissing(db, 'pickup_points', 'category', `TEXT NOT NULL DEFAULT '${DEFAULT_PICKUP_CATEGORY}'`);
  db.run(`CREATE TABLE IF NOT EXISTS pickup_point_categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    captain_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0,
    is_sys_default INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now')),
    UNIQUE (captain_id, name)
  )`);
  db.run(
    'CREATE INDEX IF NOT EXISTS idx_pickup_point_categories_captain ON pickup_point_categories (captain_id, sort_order, id)',
  );
}

export function formatPickupCategory(row: PickupCategoryRow) {
  const isSysDefault = Boolean(Number(row.is_sys_default)) || row.name === DEFAULT_PICKUP_CATEGORY;
  return {
    id: Number(row.id),
    captainId: Number(row.captain_id),
    name: String(row.name || ''),
    categoryId: Number(row.id),
    categoryName: String(row.name || ''),
    sortOrder: Number(row.sort_order || 0),
    isSysDefault,
    is_sys_default: isSysDefault,
    createdAt: String(row.created_at || ''),
    updatedAt: String(row.updated_at || ''),
  };
}

export function ensureDefaultPickupCategory(db: DatabaseClient, captainId: number): PickupCategoryRow {
  const existing = db.get<PickupCategoryRow>(
    'SELECT * FROM pickup_point_categories WHERE captain_id = ? AND name = ?',
    [captainId, DEFAULT_PICKUP_CATEGORY],
  );
  if (existing) {
    if (Number(existing.is_sys_default) !== 1) {
      db.run(
        `UPDATE pickup_point_categories
         SET is_sys_default = 1, sort_order = 0, updated_at = datetime('now')
         WHERE id = ?`,
        [existing.id],
      );
      return db.get<PickupCategoryRow>('SELECT * FROM pickup_point_categories WHERE id = ?', [existing.id])!;
    }
    return existing;
  }
  const res = db.run(
    `INSERT INTO pickup_point_categories (captain_id, name, sort_order, is_sys_default)
     VALUES (?, ?, 0, 1)`,
    [captainId, DEFAULT_PICKUP_CATEGORY],
  );
  return db.get<PickupCategoryRow>('SELECT * FROM pickup_point_categories WHERE id = ?', [res.lastInsertRowid])!;
}

export function listPickupCategories(db: DatabaseClient, captainId: number) {
  ensureDefaultPickupCategory(db, captainId);
  const rows = db.all<PickupCategoryRow>(
    `SELECT * FROM pickup_point_categories
     WHERE captain_id = ?
     ORDER BY is_sys_default DESC, sort_order ASC, id ASC`,
    [captainId],
  );
  const list = rows.map(formatPickupCategory);
  return {
    captainId,
    total: list.length,
    list,
    names: list.map((item) => item.name),
    selfSiteCategoryList: list.map((item) => ({
      categoryId: item.categoryId,
      categoryName: item.categoryName,
      isSysDefault: item.isSysDefault,
    })),
  };
}

function nextSortOrder(db: DatabaseClient, captainId: number): number {
  return (
    Number(
      db.get<{ m: number }>(
        'SELECT COALESCE(MAX(sort_order), 0) AS m FROM pickup_point_categories WHERE captain_id = ? AND is_sys_default = 0',
        [captainId],
      )?.m ?? 0,
    ) + 1
  );
}

export function normalizePickupCategoryName(raw: unknown): string {
  return String(raw ?? '').trim();
}

export function validateCustomPickupCategoryName(name: string): { error: ReturnType<typeof fail>; status: 400 } | null {
  if (!name) {
    return { error: fail(40040, '分类名称不能为空'), status: 400 };
  }
  if (name.length > PICKUP_CATEGORY_NAME_MAX) {
    return { error: fail(40041, `分类名称不能超过 ${PICKUP_CATEGORY_NAME_MAX} 个字`), status: 400 };
  }
  if (RESERVED_CATEGORY_NAMES.has(name)) {
    return { error: fail(40042, `分类名称不能使用「${name}」`), status: 400 };
  }
  return null;
}

export function findPickupCategoryByName(db: DatabaseClient, captainId: number, name: string) {
  return db.get<PickupCategoryRow>(
    'SELECT * FROM pickup_point_categories WHERE captain_id = ? AND name = ?',
    [captainId, name],
  );
}

export function findPickupCategoryById(db: DatabaseClient, captainId: number, id: number) {
  return db.get<PickupCategoryRow>(
    'SELECT * FROM pickup_point_categories WHERE id = ? AND captain_id = ?',
    [id, captainId],
  );
}

export function createPickupCategory(db: DatabaseClient, captainId: number, rawName: unknown) {
  ensureDefaultPickupCategory(db, captainId);
  const name = normalizePickupCategoryName(rawName);
  const invalid = validateCustomPickupCategoryName(name);
  if (invalid) return invalid;

  const total = Number(
    db.get<{ c: number }>('SELECT COUNT(*) AS c FROM pickup_point_categories WHERE captain_id = ?', [captainId])?.c ?? 0,
  );
  if (total >= PICKUP_CATEGORY_UPPER_LIMIT) {
    return { error: fail(40044, `分类数量已达上限（${PICKUP_CATEGORY_UPPER_LIMIT}）`), status: 400 as const };
  }
  if (findPickupCategoryByName(db, captainId, name)) {
    return { error: fail(40043, '已存在同名分类'), status: 400 as const };
  }

  const res = db.run(
    `INSERT INTO pickup_point_categories (captain_id, name, sort_order, is_sys_default)
     VALUES (?, ?, ?, 0)`,
    [captainId, name, nextSortOrder(db, captainId)],
  );
  const created = db.get<PickupCategoryRow>('SELECT * FROM pickup_point_categories WHERE id = ?', [res.lastInsertRowid])!;
  return { status: 201 as const, data: formatPickupCategory(created) };
}

export function updatePickupCategory(db: DatabaseClient, captainId: number, rawId: unknown, rawName: unknown) {
  const id = Number(rawId);
  if (!id || Number.isNaN(id)) {
    return { error: fail(40045, '分类 ID 非法'), status: 400 as const };
  }
  const existing = findPickupCategoryById(db, captainId, id);
  if (!existing) {
    const other = db.get<PickupCategoryRow>('SELECT * FROM pickup_point_categories WHERE id = ?', [id]);
    if (other) {
      return { error: fail(40340, '无权管理其他团长的自提点分类'), status: 403 as const };
    }
    return { error: fail(40440, '自提点分类不存在'), status: 404 as const };
  }
  if (Number(existing.is_sys_default) === 1 || existing.name === DEFAULT_PICKUP_CATEGORY) {
    return { error: fail(40046, '系统默认分类不可修改'), status: 400 as const };
  }

  const name = normalizePickupCategoryName(rawName);
  const invalid = validateCustomPickupCategoryName(name);
  if (invalid) return invalid;
  const dup = db.get<{ id: number }>(
    'SELECT id FROM pickup_point_categories WHERE captain_id = ? AND name = ? AND id != ?',
    [captainId, name, id],
  );
  if (dup) {
    return { error: fail(40043, '已存在同名分类'), status: 400 as const };
  }

  db.transaction(() => {
    db.run(
      `UPDATE pickup_point_categories
       SET name = ?, updated_at = datetime('now')
       WHERE id = ? AND captain_id = ?`,
      [name, id, captainId],
    );
    db.run(
      `UPDATE pickup_points
       SET category = ?, updated_at = datetime('now')
       WHERE captain_id = ? AND category = ?`,
      [name, captainId, existing.name],
    );
  });

  const updated = db.get<PickupCategoryRow>('SELECT * FROM pickup_point_categories WHERE id = ?', [id])!;
  return { status: 200 as const, data: formatPickupCategory(updated) };
}

export function deletePickupCategory(db: DatabaseClient, captainId: number, rawId: unknown) {
  const id = Number(rawId);
  if (!id || Number.isNaN(id)) {
    return { error: fail(40045, '分类 ID 非法'), status: 400 as const };
  }
  const existing = findPickupCategoryById(db, captainId, id);
  if (!existing) {
    const other = db.get<PickupCategoryRow>('SELECT * FROM pickup_point_categories WHERE id = ?', [id]);
    if (other) {
      return { error: fail(40340, '无权管理其他团长的自提点分类'), status: 403 as const };
    }
    return { error: fail(40440, '自提点分类不存在'), status: 404 as const };
  }
  if (Number(existing.is_sys_default) === 1 || existing.name === DEFAULT_PICKUP_CATEGORY) {
    return { error: fail(40047, '系统默认「未分类」不可删除'), status: 400 as const };
  }

  db.transaction(() => {
    db.run(
      `UPDATE pickup_points
       SET category = ?, updated_at = datetime('now')
       WHERE captain_id = ? AND category = ?`,
      [DEFAULT_PICKUP_CATEGORY, captainId, existing.name],
    );
    db.run('DELETE FROM pickup_point_categories WHERE id = ? AND captain_id = ?', [id, captainId]);
  });

  return { status: 200 as const, data: { id, categoryId: id, deleted: true } };
}

function parseCategoryNameList(raw: unknown): string[] | null {
  if (!Array.isArray(raw)) return null;
  const names: string[] = [];
  for (const item of raw) {
    if (item && typeof item === 'object') {
      const rec = item as Record<string, unknown>;
      names.push(normalizePickupCategoryName(rec.name ?? rec.categoryName ?? rec.category_name ?? rec.category));
    } else {
      names.push(normalizePickupCategoryName(item));
    }
  }
  return names;
}

export function replacePickupCategories(db: DatabaseClient, captainId: number, rawList: unknown) {
  const parsed = parseCategoryNameList(rawList);
  if (!parsed) {
    return { error: fail(40048, '分类列表不能为空'), status: 400 as const };
  }

  const names: string[] = [];
  const seen = new Set<string>();
  for (const name of parsed) {
    if (!name || name === '全部') continue;
    if (name === DEFAULT_PICKUP_CATEGORY) {
      if (!seen.has(name)) {
        seen.add(name);
        names.push(name);
      }
      continue;
    }
    const invalid = validateCustomPickupCategoryName(name);
    if (invalid) return invalid;
    if (seen.has(name)) {
      return { error: fail(40043, '已存在同名分类'), status: 400 as const };
    }
    seen.add(name);
    names.push(name);
  }
  if (!seen.has(DEFAULT_PICKUP_CATEGORY)) {
    names.unshift(DEFAULT_PICKUP_CATEGORY);
  }
  if (names.length > PICKUP_CATEGORY_UPPER_LIMIT) {
    return { error: fail(40044, `分类数量已达上限（${PICKUP_CATEGORY_UPPER_LIMIT}）`), status: 400 as const };
  }

  db.transaction(() => {
    ensureDefaultPickupCategory(db, captainId);
    const existing = db.all<PickupCategoryRow>(
      'SELECT * FROM pickup_point_categories WHERE captain_id = ?',
      [captainId],
    );
    const keep = new Set(names);
    for (const row of existing) {
      if (Number(row.is_sys_default) === 1 || row.name === DEFAULT_PICKUP_CATEGORY) continue;
      if (!keep.has(row.name)) {
        db.run(
          `UPDATE pickup_points
           SET category = ?, updated_at = datetime('now')
           WHERE captain_id = ? AND category = ?`,
          [DEFAULT_PICKUP_CATEGORY, captainId, row.name],
        );
        db.run('DELETE FROM pickup_point_categories WHERE id = ? AND captain_id = ?', [row.id, captainId]);
      }
    }

    names.forEach((name, index) => {
      const current = findPickupCategoryByName(db, captainId, name);
      const isDefault = name === DEFAULT_PICKUP_CATEGORY ? 1 : 0;
      if (current) {
        db.run(
          `UPDATE pickup_point_categories
           SET sort_order = ?, is_sys_default = ?, updated_at = datetime('now')
           WHERE id = ? AND captain_id = ?`,
          [index, isDefault, current.id, captainId],
        );
      } else {
        db.run(
          `INSERT INTO pickup_point_categories (captain_id, name, sort_order, is_sys_default)
           VALUES (?, ?, ?, ?)`,
          [captainId, name, index, isDefault],
        );
      }
    });
  });

  return { status: 200 as const, data: listPickupCategories(db, captainId) };
}

export function resolvePickupCategoryForSave(
  db: DatabaseClient,
  captainId: number,
  body: Record<string, unknown>,
  fallback = DEFAULT_PICKUP_CATEGORY,
): { name: string } | { error: ReturnType<typeof fail>; status: 400 | 403 | 404 } {
  ensureDefaultPickupCategory(db, captainId);

  const rawId = body.categoryId ?? body.category_id;
  if (rawId !== undefined && rawId !== null && String(rawId).trim() !== '') {
    const id = Number(rawId);
    if (!id || Number.isNaN(id)) {
      return { error: fail(40045, '分类 ID 非法'), status: 400 };
    }
    const byId = findPickupCategoryById(db, captainId, id);
    if (!byId) {
      const other = db.get<PickupCategoryRow>('SELECT * FROM pickup_point_categories WHERE id = ?', [id]);
      if (other) {
        return { error: fail(40340, '无权使用其他团长的自提点分类'), status: 403 };
      }
      return { error: fail(40440, '自提点分类不存在'), status: 404 };
    }
    return { name: byId.name };
  }

  const hasNameField =
    body.category !== undefined || body.categoryName !== undefined || body.category_name !== undefined;
  if (!hasNameField) {
    return { name: fallback || DEFAULT_PICKUP_CATEGORY };
  }

  const name = normalizePickupCategoryName(body.category ?? body.categoryName ?? body.category_name);
  if (!name || name === DEFAULT_PICKUP_CATEGORY) {
    return { name: DEFAULT_PICKUP_CATEGORY };
  }
  if (name === '全部') {
    return { error: fail(40042, '分类名称不能使用「全部」'), status: 400 };
  }
  if (name.length > PICKUP_CATEGORY_NAME_MAX) {
    return { error: fail(40041, `分类名称不能超过 ${PICKUP_CATEGORY_NAME_MAX} 个字`), status: 400 };
  }

  const existing = findPickupCategoryByName(db, captainId, name);
  if (existing) {
    return { name: existing.name };
  }

  const created = createPickupCategory(db, captainId, name);
  if ('error' in created) {
    return created;
  }
  return { name: created.data.name };
}
