import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const roots = ['D:\\laragon\\www', 'D:\\DATA\\Work\\Telkom Akses'];
const skipDirs = new Set(['node_modules', 'vendor', 'shopee-monitor']);
const authorTokens = ['rafli', 'rajendra', 'nxhvv'];

function findGitRepos(dir, found = []) {
  if (!fs.existsSync(dir)) return found;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  if (entries.some((e) => e.isDirectory() && e.name === '.git')) {
    found.push(dir);
    return found;
  }
  for (const entry of entries) {
    if (entry.isDirectory() && !skipDirs.has(entry.name)) {
      findGitRepos(path.join(dir, entry.name), found);
    }
  }
  return found;
}

function formatUtcDate(date) {
  return date.toISOString().slice(0, 10);
}

const repos = roots.flatMap((root) => findGitRepos(root)).sort();
const seenHashes = new Set();
const allDates = new Map();
let activeRepoCount = 0;

for (const repo of repos) {
  let output = '';
  try {
    output = execFileSync(
      'git',
      ['-C', repo, 'log', '--all', '--format=%H|%an|%ae|%ad', '--date=short'],
      { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }
    );
  } catch {
    continue;
  }

  let matchedInRepo = false;
  for (const line of output.split(/\r?\n/)) {
    if (!line) continue;
    const parts = line.split('|');
    if (parts.length !== 4) continue;
    const [hash, authorName, authorEmail, dateStr] = parts;
    const identity = `${authorName} ${authorEmail}`.toLowerCase();
    if (!authorTokens.some((token) => identity.includes(token))) continue;
    if (seenHashes.has(hash)) continue;
    seenHashes.add(hash);
    matchedInRepo = true;
    allDates.set(dateStr, (allDates.get(dateStr) || 0) + 1);
  }
  if (matchedInRepo) activeRepoCount += 1;
}

const now = new Date();
const windowEnd = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
const rawStart = new Date(Date.UTC(2025, 3, 1));
const windowStart = new Date(rawStart);
windowStart.setUTCDate(windowStart.getUTCDate() - windowStart.getUTCDay());

const rangeStartStr = formatUtcDate(rawStart);
const windowStartStr = formatUtcDate(windowStart);
const windowEndStr = formatUtcDate(windowEnd);

const days = {};
let totalCommits = 0;
let activeDays = 0;

for (const [dateStr, count] of [...allDates.entries()].sort()) {
  if (dateStr >= rangeStartStr && dateStr <= windowEndStr) {
    days[dateStr] = count;
    totalCommits += count;
    activeDays += 1;
  }
}

const sortedAll = [...allDates.keys()].sort();
const allTimeCommits = [...allDates.values()].reduce((sum, n) => sum + n, 0);

const payload = {
  rangeStart: rangeStartStr,
  windowStart: windowStartStr,
  windowEnd: windowEndStr,
  totalCommits,
  activeDays,
  allTimeCommits,
  allTimeStart: sortedAll[0] || rangeStartStr,
  repoCount: activeRepoCount,
  days,
};

const outPath = path.resolve('src/data/enterprise-activity.json');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(payload, null, 2) + '\n', 'utf8');

console.log(
  JSON.stringify({
    rangeStart: payload.rangeStart,
    windowStart: payload.windowStart,
    windowEnd: payload.windowEnd,
    totalCommits: payload.totalCommits,
    activeDays: payload.activeDays,
    allTimeCommits: payload.allTimeCommits,
    allTimeStart: payload.allTimeStart,
    repoCount: payload.repoCount,
  })
);
