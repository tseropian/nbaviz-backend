import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** Default: sibling repo nbaviz-frontend (hoopcharts monorepo layout). */
const DEFAULT_JSON_PATH = path.resolve(
  __dirname,
  '../../../nbaviz-frontend/public/data/roster-tenure.json',
);

function transformTeam(t) {
  const joinCells = Object.entries(t.joinMap || {})
    .map(([k, v]) => ({
      seasonEndYear: parseInt(k, 10),
      count: v.count,
      players: (v.players || []).map((p) => ({
        name: p.name,
        pos: p.pos || null,
      })),
    }))
    .sort((a, b) => a.seasonEndYear - b.seasonEndYear);

  return {
    key: t.key,
    name: t.name,
    color: t.color,
    conference: t.conference,
    joinCells,
    roster: (t.roster || []).map((r) => ({
      name: r.name,
      pos: r.pos || null,
      joinSeason: r.joinSeason,
    })),
    totalPlayers: t.totalPlayers,
    earliestJoin: t.earliestJoin,
  };
}

function transformDocument(raw) {
  const columnSeasons = (raw.seasons || []).map((s) => parseInt(String(s), 10));
  const generatedAt = raw.generatedAt || null;
  const dataYears = Object.keys(raw.data || {})
    .map((k) => parseInt(k, 10))
    .filter((n) => !Number.isNaN(n))
    .sort((a, b) => a - b);

  const byYear = dataYears.map((year) => ({
    year,
    teams: (raw.data[String(year)]?.teams || []).map(transformTeam),
  }));

  return {
    columnSeasons,
    generatedAt,
    dataYears,
    byYear,
  };
}

let cache = { mtimeMs: null, doc: null, pathUsed: null };

function resolvePath() {
  const fromEnv = process.env.ROSTER_TENURE_JSON_PATH;
  if (fromEnv && fromEnv.trim()) {
    return path.resolve(fromEnv.trim());
  }
  return DEFAULT_JSON_PATH;
}

/**
 * Loads and caches roster-tenure.json (invalidates on file mtime change).
 * @returns {Promise<object|null>}
 */
export async function loadRosterTenureDocument() {
  const filePath = resolvePath();

  try {
    const stat = await fs.stat(filePath);
    if (
      cache.doc
      && cache.mtimeMs === stat.mtimeMs
      && cache.pathUsed === filePath
    ) {
      return cache.doc;
    }
    const rawText = await fs.readFile(filePath, 'utf8');
    const raw = JSON.parse(rawText);
    const doc = transformDocument(raw);
    cache = { mtimeMs: stat.mtimeMs, doc, pathUsed: filePath };
    return doc;
  } catch (err) {
    if (err.code === 'ENOENT') {
      console.warn(
        `[rosterTenure] JSON not found at ${filePath}. Set ROSTER_TENURE_JSON_PATH or add the file.`,
      );
      return null;
    }
    console.error('[rosterTenure] Failed to load JSON:', err.message);
    throw err;
  }
}

export function getRosterTenureJsonPath() {
  return resolvePath();
}
