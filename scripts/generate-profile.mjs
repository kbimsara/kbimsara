import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const ASSETS_DIR = path.join(ROOT_DIR, 'assets');

const CONFIG = {
  username: process.env.GITHUB_USERNAME || 'kbimsara',
  displayName: 'Kavindu Bimsara',
  city: 'KALUTARA',
  lat: 6.5854,
  lon: 79.9607,
  timezone: 'Asia/Colombo',
  website: 'https://kbimsara.dev/',
  websiteLabel: 'kbimsara.dev',
  // Industrial / cloud-first showcase repos (falls back to top starred/updated repos if not found)
  preferredRepos: [
    'todo_infrastructure',
    'lms-infrastructure',
    'JobScrapper',
    'Z-ScoreUniFinder',
    'tripGo',
  ],
  repoOverrides: {
    todo_infrastructure: {
      description: 'Declarative GCP infra with Terraform IaC, Docker & GitHub Actions CI/CD',
      tags: 'GCP · Terraform · Docker',
    },
    'lms-infrastructure': {
      description: 'Scalable AWS Terraform stack: VPC, EC2 Auto-Scaling, RDS, ALB & Lambda',
      tags: 'AWS · Terraform · EC2/RDS',
    },
    jobscrapper: {
      description: 'Automated job aggregator with Next.js on Vercel & Oracle Cloud worker',
      tags: 'Next.js · Oracle Cloud · MongoDB',
    },
    'z-scoreunifinder': {
      description: 'ML university course recommender powered by LightGBM & FastAPI',
      tags: 'FastAPI · LightGBM · Next.js',
    },
    tripgo: {
      description: 'AI travel itinerary planner with GPS verification & Leaflet routing',
      tags: 'Next.js · TypeScript · Leaflet',
    },
    govjobreader: {
      description: 'AI-assisted Sri Lankan government gazette parser & job portal',
      tags: 'Next.js · TypeScript · Vercel',
    },
  },
  maxFeaturedRepos: 4,
};

const LANG_COLORS = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Python: '#3572A5',
  PHP: '#777bb4',
  HTML: '#e34c26',
  CSS: '#9b72cf',
  HCL: '#844FBA',
  Terraform: '#844FBA',
  Java: '#b07219',
  Dart: '#00B4AB',
  'C#': '#178600',
  C: '#555555',
  'C++': '#f34b7d',
  Shell: '#89e051',
  Dockerfile: '#384d54',
  Go: '#00ADD8',
  Rust: '#dea584',
  Blade: '#f7523f',
  SCSS: '#c6538c',
  Vue: '#41b883',
  'Jupyter Notebook': '#DA5B0B',
};

const LANG_BADGE_LABELS = {
  TypeScript: { text: 'TS', bg: '#3178c6', fg: '#ffffff' },
  JavaScript: { text: 'JS', bg: '#f1e05a', fg: '#161b22' },
  Python: { text: 'PY', bg: '#3572A5', fg: '#ffffff' },
  PHP: { text: 'php', bg: '#6e76b8', fg: '#ffffff' },
  HTML: { text: '5', bg: '#e34c26', fg: '#ffffff' },
  CSS: { text: '3', bg: '#8a68c7', fg: '#ffffff' },
  HCL: { text: 'TF', bg: '#7B42BC', fg: '#ffffff' },
  Java: { text: 'JV', bg: '#d9822b', fg: '#ffffff' },
  Dart: { text: 'DT', bg: '#00B4AB', fg: '#ffffff' },
  'C#': { text: 'C#', bg: '#239120', fg: '#ffffff' },
  C: { text: 'C', bg: '#667788', fg: '#ffffff' },
  'C++': { text: 'C++', bg: '#f34b7d', fg: '#ffffff' },
  Shell: { text: 'SH', bg: '#4e9a06', fg: '#ffffff' },
  Dockerfile: { text: 'DK', bg: '#2496ED', fg: '#ffffff' },
  Go: { text: 'GO', bg: '#00ADD8', fg: '#ffffff' },
  Rust: { text: 'RS', bg: '#dea584', fg: '#161b22' },
  Blade: { text: 'BL', bg: '#f7523f', fg: '#ffffff' },
  'Jupyter Notebook': { text: 'NB', bg: '#DA5B0B', fg: '#ffffff' },
};

function escXml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function truncate(str, maxLen) {
  if (!str) return '';
  return str.length > maxLen ? `${str.slice(0, maxLen - 1).trimEnd()}…` : str;
}

function seededRandom(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function mapWeatherCode(code) {
  if (code === 0) return { label: 'CLEAR', type: 'clear' };
  if (code === 1 || code === 2) return { label: 'PARTLY CLOUDY', type: 'partly-cloudy' };
  if (code === 3) return { label: 'CLOUDY', type: 'cloudy' };
  if (code === 45 || code === 48) return { label: 'MIST', type: 'mist' };
  if (code >= 51 && code <= 57) return { label: 'DRIZZLE', type: 'rain' };
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return { label: 'RAIN', type: 'rain' };
  if (code >= 71 && code <= 77) return { label: 'SNOW', type: 'cloudy' };
  if (code >= 95 && code <= 99) return { label: 'STORM', type: 'storm' };
  return { label: 'CLEAR', type: 'clear' };
}

function formatColomboTime(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: CONFIG.timezone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).formatToParts(date);

  const hour = parts.find((p) => p.type === 'hour')?.value || '6';
  const minute = parts.find((p) => p.type === 'minute')?.value || '00';
  const dayPeriod = (parts.find((p) => p.type === 'dayPeriod')?.value || 'AM').toUpperCase();

  const hour24 = Number(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: CONFIG.timezone,
      hour: '2-digit',
      hour12: false,
    }).format(date)
  );

  return { formatted: `${hour}:${minute} ${dayPeriod}`, hour24 };
}

async function fetchWeather() {
  const { formatted, hour24 } = formatColomboTime();
  try {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${CONFIG.lat}&longitude=${CONFIG.lon}` +
      `&current=temperature_2m,weather_code,is_day,cloud_cover` +
      `&daily=sunrise,sunset&timezone=${encodeURIComponent(CONFIG.timezone)}&forecast_days=1`;
    const res = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!res.ok) throw new Error(`Open-Meteo HTTP ${res.status}`);
    const data = await res.json();
    const current = data.current || {};
    const mapped = mapWeatherCode(Number(current.weather_code ?? 0));
    const tempC = Math.round(Number(current.temperature_2m ?? 27));
    const isDay = Number(current.is_day ?? (hour24 >= 6 && hour24 < 18 ? 1 : 0)) === 1;
    const cloudCover = Number(current.cloud_cover ?? 20);

    let phase = isDay ? 'day' : 'night';
    if (hour24 === 5 || hour24 === 6) phase = isDay ? 'dawn' : 'night';
    if (hour24 === 17 || hour24 === 18) phase = 'dusk';

    return {
      city: CONFIG.city,
      tempC,
      label: mapped.label,
      type: mapped.type,
      isDay,
      phase,
      cloudCover,
      timeStr: formatted,
      hour24,
      source: 'live',
    };
  } catch (err) {
    console.warn(`[weather] fallback used: ${err.message}`);
    const isDay = hour24 >= 6 && hour24 < 18;
    return {
      city: CONFIG.city,
      tempC: 26,
      label: isDay ? 'PARTLY CLOUDY' : 'RAIN',
      type: isDay ? 'partly-cloudy' : 'rain',
      isDay,
      phase: isDay ? 'day' : 'night',
      cloudCover: 45,
      timeStr: formatted,
      hour24,
      source: 'fallback',
    };
  }
}

function computeStreaks(days) {
  if (!days.length) return { currentStreak: 0, longestStreak: 0 };
  let longest = 0;
  let run = 0;
  for (const d of days) {
    if (d.count > 0) {
      run += 1;
      if (run > longest) longest = run;
    } else {
      run = 0;
    }
  }
  let current = 0;
  let idx = days.length - 1;
  if (idx >= 0 && days[idx].count === 0) idx -= 1;
  while (idx >= 0 && days[idx].count > 0) {
    current += 1;
    idx -= 1;
  }
  return { currentStreak: current, longestStreak: longest };
}

function normalizeFeaturedRepo(raw) {
  const key = raw.name.toLowerCase();
  const override = CONFIG.repoOverrides[key] || {};
  const language = raw.primaryLanguage?.name || raw.language || 'Code';
  return {
    name: raw.name,
    description: override.description || raw.description || 'Engineering project by Kavindu Bimsara',
    tags: override.tags || '',
    url: raw.url || raw.html_url || `https://github.com/${CONFIG.username}/${raw.name}`,
    stars: raw.stargazerCount ?? raw.stargazers_count ?? 0,
    language,
    languageColor: raw.primaryLanguage?.color || LANG_COLORS[language] || '#8b949e',
  };
}

async function fetchGitHubGraphQL(token) {
  const query = `
    query($login: String!) {
      user(login: $login) {
        repositories(first: 100, ownerAffiliations: OWNER, isFork: false, orderBy: { field: UPDATED_AT, direction: DESC }) {
          totalCount
          nodes {
            name
            description
            url
            stargazerCount
            isPrivate
            primaryLanguage { name color }
            languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
              edges {
                size
                node { name color }
              }
            }
          }
        }
        pinnedItems(first: 6, types: REPOSITORY) {
          nodes {
            ... on Repository {
              name
              description
              url
              stargazerCount
              primaryLanguage { name color }
            }
          }
        }
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }
  `;

  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'kbimsara-living-garden',
    },
    body: JSON.stringify({ query, variables: { login: CONFIG.username } }),
    signal: AbortSignal.timeout(15000),
  });

  if (!res.ok) throw new Error(`GitHub GraphQL HTTP ${res.status}`);
  const json = await res.json();
  if (json.errors?.length) throw new Error(json.errors[0].message);

  const user = json.data?.user;
  if (!user) throw new Error('User not found in GraphQL response');

  const cal = user.contributionsCollection.contributionCalendar;
  const weeks = cal.weeks.map((w) =>
    w.contributionDays.map((d) => ({
      date: d.date,
      count: d.contributionCount,
      level:
        d.contributionLevel === 'FOURTH_QUARTILE' ? 4
          : d.contributionLevel === 'THIRD_QUARTILE' ? 3
          : d.contributionLevel === 'SECOND_QUARTILE' ? 2
          : d.contributionLevel === 'FIRST_QUARTILE' ? 1
          : 0,
    }))
  );

  const allDays = weeks.flat();
  const { currentStreak, longestStreak } = computeStreaks(allDays);
  const publicReposList = user.repositories.nodes.filter((r) => !r.isPrivate);
  const nonProfileRepos = publicReposList.filter((r) => r.name !== CONFIG.username);
  const totalStars = publicReposList.reduce((acc, r) => acc + (r.stargazerCount || 0), 0);

  const langBytes = new Map();
  const langColors = new Map();
  for (const repo of publicReposList) {
    for (const edge of repo.languages?.edges || []) {
      const name = edge.node.name;
      langBytes.set(name, (langBytes.get(name) || 0) + edge.size);
      if (edge.node.color) langColors.set(name, edge.node.color);
    }
  }
  const totalBytes = [...langBytes.values()].reduce((a, b) => a + b, 0) || 1;
  const languages = [...langBytes.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, bytes]) => ({
      name,
      pct: Math.max(1, Math.round((bytes / totalBytes) * 100)),
      color: langColors.get(name) || LANG_COLORS[name] || '#6e7681',
    }));

  const featured = [];
  for (const pref of CONFIG.preferredRepos) {
    const match = nonProfileRepos.find((r) => r.name.toLowerCase() === pref.toLowerCase());
    if (match) featured.push(match);
  }
  for (const p of user.pinnedItems?.nodes || []) {
    if (p && !featured.some((f) => f.name === p.name)) featured.push(p);
  }
  for (const r of [...nonProfileRepos].sort((a, b) => b.stargazerCount - a.stargazerCount)) {
    if (featured.length >= CONFIG.maxFeaturedRepos) break;
    if (!featured.some((f) => f.name === r.name)) featured.push(r);
  }

  return {
    totalContributions: cal.totalContributions,
    publicReposCount: publicReposList.length,
    totalStars,
    weeks,
    currentStreak,
    longestStreak,
    languages,
    featuredRepos: featured.slice(0, CONFIG.maxFeaturedRepos).map(normalizeFeaturedRepo),
    source: 'graphql',
  };
}

async function fetchGitHubPublicFallback() {
  const headers = { 'User-Agent': 'kbimsara-living-garden' };
  const [userRes, reposRes, contribRes] = await Promise.all([
    fetch(`https://api.github.com/users/${CONFIG.username}`, { headers, signal: AbortSignal.timeout(12000) }),
    fetch(`https://api.github.com/users/${CONFIG.username}/repos?per_page=100&type=owner&sort=updated`, {
      headers,
      signal: AbortSignal.timeout(12000),
    }),
    fetch(`https://github-contributions-api.jogruber.de/v4/${CONFIG.username}?y=last`, {
      headers,
      signal: AbortSignal.timeout(12000),
    }),
  ]);

  if (!reposRes.ok) throw new Error(`GitHub REST repos HTTP ${reposRes.status}`);
  const userJson = userRes.ok ? await userRes.json() : {};
  const allOwnerRepos = await reposRes.json();
  const repos = allOwnerRepos.filter((r) => !r.fork && r.name !== CONFIG.username);
  const totalStars = allOwnerRepos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0);
  const publicReposCount = Number(userJson.public_repos ?? allOwnerRepos.length);

  if (!contribRes.ok) throw new Error(`Contributions API HTTP ${contribRes.status}`);
  const contribData = await contribRes.json();
  const rawDays = (contribData.contributions || []).sort((a, b) => a.date.localeCompare(b.date));
  const totalContributions =
    contribData.total?.lastYear ?? rawDays.reduce((acc, d) => acc + (Number(d.count) || 0), 0);
  const { currentStreak, longestStreak } = computeStreaks(rawDays);

  let weeks = [];
  for (let i = 0; i < rawDays.length; i += 7) {
    weeks.push(
      rawDays.slice(i, i + 7).map((d) => ({
        date: d.date,
        count: Number(d.count) || 0,
        level: Number(d.level) || 0,
      }))
    );
  }
  if (weeks.length > 52) weeks = weeks.slice(-52);

  const langScore = new Map();
  for (const r of repos) {
    if (!r.language) continue;
    const weight = Math.max(10, Number(r.size) || 10);
    langScore.set(r.language, (langScore.get(r.language) || 0) + weight);
  }
  const totalScore = [...langScore.values()].reduce((a, b) => a + b, 0) || 1;
  const languages = [...langScore.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, score]) => ({
      name,
      pct: Math.max(1, Math.round((score / totalScore) * 100)),
      color: LANG_COLORS[name] || '#6e7681',
    }));

  const featured = [];
  for (const pref of CONFIG.preferredRepos) {
    const match = repos.find((r) => r.name.toLowerCase() === pref.toLowerCase());
    if (match) featured.push(match);
  }
  for (const r of [...repos].sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0))) {
    if (featured.length >= CONFIG.maxFeaturedRepos) break;
    if (!featured.some((f) => f.name === r.name)) featured.push(r);
  }

  return {
    totalContributions,
    publicReposCount,
    totalStars,
    weeks,
    currentStreak,
    longestStreak,
    languages,
    featuredRepos: featured.slice(0, CONFIG.maxFeaturedRepos).map(normalizeFeaturedRepo),
    source: 'public-rest',
  };
}

function getOfflineFallbackData() {
  const rand = seededRandom(20261215);
  const weeks = [];
  let total = 0;
  for (let w = 0; w < 52; w++) {
    const week = [];
    const burst = w % 7 === 0 || w > 42 ? 1.6 : 1.0;
    for (let d = 0; d < 7; d++) {
      const r = rand();
      const count = r < 0.35 ? 0 : Math.floor(r * r * 12 * burst);
      total += count;
      const level = count === 0 ? 0 : count <= 2 ? 1 : count <= 5 ? 2 : count <= 9 ? 3 : 4;
      week.push({ date: `2026-W${w}-${d}`, count, level });
    }
    weeks.push(week);
  }
  const { currentStreak, longestStreak } = computeStreaks(weeks.flat());

  return {
    totalContributions: total,
    publicReposCount: 42,
    totalStars: 12,
    weeks,
    currentStreak: Math.max(currentStreak, 3),
    longestStreak: Math.max(longestStreak, 10),
    languages: [
      { name: 'TypeScript', pct: 48, color: LANG_COLORS.TypeScript },
      { name: 'Java', pct: 23, color: LANG_COLORS.Java },
      { name: 'JavaScript', pct: 8, color: LANG_COLORS.JavaScript },
      { name: 'C++', pct: 6, color: LANG_COLORS['C++'] },
      { name: 'PHP', pct: 5, color: LANG_COLORS.PHP },
    ],
    featuredRepos: [
      normalizeFeaturedRepo({ name: 'todo_infrastructure', language: 'HCL', stargazers_count: 1 }),
      normalizeFeaturedRepo({ name: 'lms-infrastructure', language: 'HCL', stargazers_count: 1 }),
      normalizeFeaturedRepo({ name: 'JobScrapper', language: 'TypeScript', stargazers_count: 1 }),
      normalizeFeaturedRepo({ name: 'Z-ScoreUniFinder', language: 'Python', stargazers_count: 3 }),
    ],
    source: 'offline-fallback',
  };
}

async function fetchGitHubData() {
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (token) {
    try {
      return await fetchGitHubGraphQL(token);
    } catch (err) {
      console.warn(`[github-graphql] failed, trying public fallback: ${err.message}`);
    }
  }
  try {
    return await fetchGitHubPublicFallback();
  } catch (err) {
    console.warn(`[github-public] failed, using offline fallback: ${err.message}`);
    return getOfflineFallbackData();
  }
}

function getSkyPalette(weather) {
  const { phase, type } = weather;
  if (phase === 'night') {
    return {
      skyTop: '#080e1d', skyMid: '#101a34', skyBot: '#1c2a4a',
      hillBack: '#1c253c', hillFront: '#27314a', cloudColor: '#5c6678', cloudOpacity: 0.62,
      fenceStroke: '#2b3442', groundTop: '#505866', groundBot: '#5c6470',
      showStars: true, showMoon: true, showSun: false, houseWindowGlow: 0.95, hudColor: '#d7e0ed',
    };
  }
  if (phase === 'dawn') {
    return {
      skyTop: '#111936', skyMid: '#2a3058', skyBot: '#7a5264',
      hillBack: '#212740', hillFront: '#2d334c', cloudColor: '#7b6c82', cloudOpacity: 0.65,
      fenceStroke: '#2d3444', groundTop: '#525967', groundBot: '#5d6370',
      showStars: true, showMoon: false, showSun: true, sunY: 162, sunColor: '#ffd28e', houseWindowGlow: 0.75, hudColor: '#e6e8f2',
    };
  }
  if (phase === 'dusk') {
    return {
      skyTop: '#121833', skyMid: '#37294f', skyBot: '#8f4c59',
      hillBack: '#22243b', hillFront: '#2d2f47', cloudColor: '#7a5b6e', cloudOpacity: 0.68,
      fenceStroke: '#2d3042', groundTop: '#505663', groundBot: '#5b606d',
      showStars: true, showMoon: false, showSun: true, sunY: 165, sunColor: '#ffad73', houseWindowGlow: 0.85, hudColor: '#f0e4e8',
    };
  }
  if (type === 'rain' || type === 'storm' || type === 'cloudy' || type === 'mist') {
    return {
      skyTop: '#1a2636', skyMid: '#27394d', skyBot: '#3f5368',
      hillBack: '#233140', hillFront: '#2c3d4c', cloudColor: '#6f8091', cloudOpacity: 0.68,
      fenceStroke: '#2d3944', groundTop: '#515c67', groundBot: '#5c6670',
      showStars: false, showMoon: false, showSun: false, houseWindowGlow: 0.55, hudColor: '#e2ebf4',
    };
  }
  return {
    skyTop: '#163154', skyMid: '#275382', skyBot: '#4c7ea8',
    hillBack: '#233c52', hillFront: '#2c4a58', cloudColor: '#d9e6f2', cloudOpacity: 0.45,
    fenceStroke: '#2a3d47', groundTop: '#505c64', groundBot: '#5b666e',
    showStars: false, showMoon: false, showSun: true, sunY: 74, sunColor: '#ffe79e', houseWindowGlow: 0.25, hudColor: '#ebf3fa',
  };
}

function renderGrassBorder(W, H, seed) {
  const rand = seededRandom(seed);
  let grass = '';
  for (let gx = 24; gx < W - 20; gx += 26) {
    const x = gx + (rand() * 10 - 5);
    const h = 10 + rand() * 10;
    const lean = (rand() - 0.5) * 8;
    const op = (0.18 + rand() * 0.15).toFixed(2);
    grass += `<path d="M ${x.toFixed(1)} ${H} Q ${(x + lean * 0.4).toFixed(1)} ${(H - h * 0.6).toFixed(1)} ${(x + lean).toFixed(1)} ${(H - h).toFixed(1)}" stroke="#5fa354" stroke-width="1.2" fill="none" stroke-linecap="round" opacity="${op}"/>`;
  }
  return grass;
}

function renderBotanicalIcon(x, y) {
  return `
    <g transform="translate(${x}, ${y})" fill="#85c46c">
      <circle cx="0" cy="-3.2" r="2.1"/>
      <circle cx="3" cy="-1" r="2.1"/>
      <circle cx="1.9" cy="2.6" r="2.1"/>
      <circle cx="-1.9" cy="2.6" r="2.1"/>
      <circle cx="-3" cy="-1" r="2.1"/>
      <circle cx="0" cy="0" r="1.5" fill="#18271e"/>
    </g>
  `;
}

function renderLivingSceneSVG(weather, gh) {
  const W = 840;
  const H = 350;
  const palette = getSkyPalette(weather);
  const rand = seededRandom(4207);

  let starsSvg = '';
  if (palette.showStars) {
    const starCount = weather.phase === 'night' ? 54 : 24;
    for (let i = 0; i < starCount; i++) {
      const x = (20 + rand() * (W - 40)).toFixed(1);
      const y = (16 + rand() * 150).toFixed(1);
      const r = (0.7 + rand() * 1.15).toFixed(2);
      const op = (0.28 + rand() * 0.68).toFixed(2);
      const twinkle = i % 5 === 0
        ? `<animate attributeName="opacity" values="${op};${Math.max(0.12, Number(op) * 0.35).toFixed(2)};${op}" dur="${(3 + rand() * 4).toFixed(1)}s" repeatCount="indefinite"/>`
        : '';
      starsSvg += `<circle cx="${x}" cy="${y}" r="${r}" fill="#e6eeff" opacity="${op}">${twinkle}</circle>`;
    }
  }

  let celestialSvg = '';
  if (palette.showMoon) {
    celestialSvg = `
      <g transform="translate(698, 174)">
        <circle cx="0" cy="0" r="24" fill="#f7f5e8" opacity="0.10"/>
        <circle cx="0" cy="0" r="17" fill="#f7f5e8" opacity="0.96"/>
        <circle cx="8" cy="-3" r="15.5" fill="#131e38"/>
      </g>`;
  } else if (palette.showSun) {
    const sunX = weather.phase === 'dawn' ? 685 : weather.phase === 'dusk' ? 160 : 695;
    const sunY = palette.sunY ?? 76;
    celestialSvg = `
      <g transform="translate(${sunX}, ${sunY})">
        <circle cx="0" cy="0" r="36" fill="${palette.sunColor}" opacity="0.14"/>
        <circle cx="0" cy="0" r="24" fill="${palette.sunColor}" opacity="0.26"/>
        <circle cx="0" cy="0" r="15" fill="${palette.sunColor}" opacity="0.95"/>
      </g>`;
  }

  let cloudsSvg = '';
  const showClouds = weather.type !== 'clear' || weather.cloudCover > 25 || weather.phase === 'night';
  if (showClouds) {
    cloudsSvg += `
      <g fill="${palette.cloudColor}" opacity="${palette.cloudOpacity}">
        <path d="M 18 72 C 18 55, 36 44, 58 44 C 72 34, 102 34, 118 46 C 142 46, 162 56, 162 72 C 162 84, 146 92, 122 92 L 42 92 C 26 92, 18 84, 18 72 Z"/>
        <path d="M 10 116 C 10 105, 24 98, 42 98 C 52 90, 74 90, 86 99 C 102 99, 116 106, 116 116 C 116 124, 104 129, 86 129 L 30 129 C 18 129, 10 123, 10 116 Z" opacity="0.72"/>
      </g>`;
    if (weather.type === 'cloudy' || weather.type === 'rain' || weather.type === 'storm' || weather.cloudCover > 55) {
      cloudsSvg += `
        <g fill="${palette.cloudColor}" opacity="${(palette.cloudOpacity * 0.65).toFixed(2)}" transform="translate(460, 26) scale(0.85)">
          <path d="M 18 60 C 18 46, 34 38, 52 38 C 65 28, 92 28, 106 39 C 126 39, 142 48, 142 60 C 142 70, 128 76, 108 76 L 38 76 C 24 76, 18 70, 18 60 Z"/>
        </g>`;
    }
  }

  let rainSvg = '';
  if (weather.type === 'rain' || weather.type === 'storm') {
    const dropCount = weather.type === 'storm' ? 42 : 26;
    for (let i = 0; i < dropCount; i++) {
      const x1 = (24 + rand() * (W - 48)).toFixed(1);
      const y1 = (28 + rand() * 210).toFixed(1);
      const len = (10 + rand() * 12).toFixed(1);
      rainSvg += `<line x1="${x1}" y1="${y1}" x2="${(Number(x1) - 3.5).toFixed(1)}" y2="${(Number(y1) + Number(len)).toFixed(1)}" stroke="#9db8db" stroke-width="1" stroke-linecap="round" opacity="${(0.14 + rand() * 0.22).toFixed(2)}"/>`;
    }
  }

  let treesSvg = '';
  for (const tx of [52, 168, 224, 346, 562, 748]) {
    const th = 32 + rand() * 26;
    treesSvg += `
      <g stroke="#1b2434" stroke-width="2" stroke-linecap="round" opacity="0.72">
        <line x1="${tx}" y1="292" x2="${tx}" y2="${(292 - th).toFixed(1)}"/>
        <line x1="${tx}" y1="${(292 - th * 0.55).toFixed(1)}" x2="${(tx - 11).toFixed(1)}" y2="${(292 - th * 0.82).toFixed(1)}"/>
        <line x1="${tx}" y1="${(292 - th * 0.65).toFixed(1)}" x2="${(tx + 10).toFixed(1)}" y2="${(292 - th * 0.92).toFixed(1)}"/>
      </g>`;
  }

  let fenceSvg = `<line x1="0" y1="278" x2="${W}" y2="278" stroke="${palette.fenceStroke}" stroke-width="2" opacity="0.85"/>`;
  fenceSvg += `<line x1="0" y1="294" x2="${W}" y2="294" stroke="${palette.fenceStroke}" stroke-width="1.5" opacity="0.65"/>`;
  for (let fx = 12; fx < W; fx += 20) {
    fenceSvg += `<rect x="${fx}" y="270" width="3" height="32" rx="1" fill="${palette.fenceStroke}" opacity="0.8"/>`;
  }

  const weeks = gh.weeks.slice(-52);
  while (weeks.length < 52) weeks.unshift(Array.from({ length: 7 }, () => ({ count: 0, level: 0 })));
  const weekTotals = weeks.map((w) => w.reduce((sum, d) => sum + (Number(d.count) || 0), 0));
  const maxWeek = Math.max(1, ...weekTotals);

  let plantsSvg = '';
  const startX = 48;
  const stepX = (812 - 48) / 51;
  const baseY = 304;

  weekTotals.forEach((count, idx) => {
    const x = startX + idx * stepX;
    if (count === 0) {
      plantsSvg += `<circle cx="${x.toFixed(1)}" cy="${(baseY - 2).toFixed(1)}" r="1.15" fill="#2d4234" opacity="0.7"/>`;
      return;
    }
    const norm = Math.sqrt(count / maxWeek);
    const height = Math.round(16 + norm * 84);
    const topY = baseY - height;
    const stemColor = norm > 0.65 ? '#2f7a44' : norm > 0.35 ? '#28693b' : '#215732';

    plantsSvg += `<line x1="${x.toFixed(1)}" y1="${baseY}" x2="${x.toFixed(1)}" y2="${topY}" stroke="${stemColor}" stroke-width="1.8" stroke-linecap="round"/>`;
    const leafPairs = Math.max(1, Math.floor(height / 16));
    for (let l = 1; l <= leafPairs; l++) {
      const ly = baseY - l * (height / (leafPairs + 0.8));
      const leafLen = 4.2 + (l % 2) * 1.4;
      const leafColor = l % 2 === 0 ? '#3a8f52' : '#2b7340';
      plantsSvg += `<path d="M ${x.toFixed(1)} ${ly.toFixed(1)} Q ${(x - leafLen).toFixed(1)} ${(ly - 3.5).toFixed(1)} ${(x - leafLen - 1.5).toFixed(1)} ${(ly - 6.5).toFixed(1)}" stroke="${leafColor}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
      plantsSvg += `<path d="M ${x.toFixed(1)} ${(ly - 2).toFixed(1)} Q ${(x + leafLen).toFixed(1)} ${(ly - 5.5).toFixed(1)} ${(x + leafLen + 1.5).toFixed(1)} ${(ly - 8.5).toFixed(1)}" stroke="${leafColor}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
    }
    if (norm >= 0.42) {
      const bloomR = norm >= 0.78 ? 3.5 : 2.6;
      const bloomFill = norm >= 0.85 ? '#f9ebb2' : '#dfe9d6';
      plantsSvg += `<circle cx="${x.toFixed(1)}" cy="${topY}" r="${(bloomR * 2.5).toFixed(1)}" fill="${bloomFill}" opacity="0.16"/>`;
      plantsSvg += `<circle cx="${x.toFixed(1)}" cy="${topY}" r="${bloomR.toFixed(1)}" fill="${bloomFill}" opacity="0.92"/>`;
    } else {
      plantsSvg += `<circle cx="${x.toFixed(1)}" cy="${topY}" r="1.7" fill="#5ab568" opacity="0.9"/>`;
    }
  });

  const hudText = `${weather.city}  ·  ${weather.tempC}°C  ·  ${weather.label}  ·  ${weather.timeStr}`;
  const totalFormatted = gh.totalContributions.toLocaleString('en-US');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Living Scene over Kalutara and GitHub contribution garden">
  <defs>
    <clipPath id="scene-clip"><rect width="${W}" height="${H}" rx="14" ry="14"/></clipPath>
    <linearGradient id="sky-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${palette.skyTop}"/>
      <stop offset="52%" stop-color="${palette.skyMid}"/>
      <stop offset="100%" stop-color="${palette.skyBot}"/>
    </linearGradient>
    <linearGradient id="ground-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${palette.groundTop}"/>
      <stop offset="100%" stop-color="${palette.groundBot}"/>
    </linearGradient>
  </defs>

  <g clip-path="url(#scene-clip)">
    <rect width="${W}" height="${H}" fill="url(#sky-grad)"/>
    ${starsSvg}
    ${celestialSvg}
    ${cloudsSvg}
    ${rainSvg}
    <path d="M 0 214 Q 140 184, 300 218 T 610 210 T 840 196 L 840 310 L 0 310 Z" fill="${palette.hillBack}"/>
    <path d="M 0 242 Q 190 214, 390 240 T 680 184 Q 770 176, 840 212 L 840 310 L 0 310 Z" fill="${palette.hillFront}"/>
    <g transform="translate(626, 214)">
      <ellipse cx="24" cy="30" rx="28" ry="18" fill="#f7d36f" opacity="${(palette.houseWindowGlow * 0.14).toFixed(2)}"/>
      <rect x="34" y="4" width="6" height="14" fill="#182032"/>
      <polygon points="0,20 24,2 48,20" fill="#1a2338"/>
      <rect x="4" y="20" width="40" height="30" fill="#212c42"/>
      <rect x="10" y="27" width="8" height="9" rx="1" fill="#f7dc81" opacity="${palette.houseWindowGlow}"/>
      <rect x="30" y="27" width="8" height="9" rx="1" fill="#f7dc81" opacity="${(palette.houseWindowGlow * 0.88).toFixed(2)}"/>
      <rect x="20" y="34" width="8" height="16" rx="1" fill="#161e2e"/>
    </g>
    ${treesSvg}
    ${fenceSvg}
    <rect x="0" y="302" width="${W}" height="48" fill="url(#ground-grad)"/>
    <line x1="0" y1="302" x2="${W}" y2="302" stroke="#363e4a" stroke-width="1.5"/>
    ${plantsSvg}
    <g transform="translate(10, 276)" fill="#0e131a">
      <path d="M 3 16 Q -3 9, 2 4" stroke="#0e131a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <ellipse cx="14" cy="18" rx="10" ry="5.5"/>
      <rect x="7" y="20" width="2.5" height="6" rx="1"/>
      <rect x="11" y="20" width="2.5" height="6" rx="1"/>
      <rect x="18" y="20" width="2.5" height="6" rx="1"/>
      <rect x="21" y="20" width="2.5" height="6" rx="1"/>
      <circle cx="24" cy="12" r="4.5"/>
      <polygon points="20.5,9 21.5,4.5 24,8"/>
      <polygon points="24.5,8 27,4.5 28,9"/>
      <circle cx="25.8" cy="11.5" r="0.7" fill="#d9e5a8" opacity="0.85"/>
    </g>
    <text x="24" y="32" fill="${palette.hudColor}" opacity="0.90" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="11.5" font-weight="500" letter-spacing="1.4">${escXml(hudText)}</text>
    <!-- Subtle Live Telemetry Pill on Top-Right -->
    <g transform="translate(718, 17)">
      <rect x="0" y="0" width="98" height="20" rx="10" fill="#0d1524" fill-opacity="0.58" stroke="#4f6c82" stroke-opacity="0.4" stroke-width="1"/>
      <circle cx="13" cy="10" r="3" fill="#68c97a"/>
      <text x="23" y="13.5" fill="#d3e3d7" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="9.5" font-weight="600" letter-spacing="1">SYS ONLINE</text>
    </g>
    <text x="24" y="332" fill="#cbd3df" opacity="0.72" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="10.5" letter-spacing="0.4">${escXml(CONFIG.websiteLabel)}</text>
    <text x="${W - 24}" y="332" text-anchor="end" fill="#e5ebf4" opacity="0.86" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="10.5" letter-spacing="0.3">each plant is a week of contributions · ${escXml(totalFormatted)} this year</text>
  </g>

  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" ry="14" fill="none" stroke="#2c3545" stroke-opacity="0.65" stroke-width="1"/>
</svg>`;
}

// NEW INDUSTRIAL WIDGET 1: Engineering Telemetry Strip (Grafana / SRE inspired)
function renderTelemetrySVG(gh) {
  const W = 840;
  const H = 136;

  const weeks = gh.weeks.slice(-52);
  const weekTotals = weeks.map((w) => w.reduce((s, d) => s + (Number(d.count) || 0), 0));
  const activeWeeks = weekTotals.filter((t) => t > 0).length;
  const avgPerWeek = Math.round(gh.totalContributions / Math.max(1, weeks.length));

  // Build 16-week velocity mini sparkline for the 4th tile
  const recent16 = weekTotals.slice(-16);
  const maxRecent = Math.max(1, ...recent16);
  const sparkX = 638;
  const sparkY = 98;
  const sparkW = 166;
  const sparkH = 22;
  const points = recent16
    .map((val, i) => {
      const px = sparkX + (i / Math.max(1, recent16.length - 1)) * sparkW;
      const py = sparkY - (val / maxRecent) * sparkH;
      return `${px.toFixed(1)},${py.toFixed(1)}`;
    })
    .join(' ');
  const areaPoints = `${sparkX},${sparkY} ${points} ${(sparkX + sparkW).toFixed(1)},${sparkY}`;

  const metrics = [
    {
      label: 'CONTRIBUTIONS / YR',
      value: gh.totalContributions.toLocaleString('en-US'),
      sub: `~${avgPerWeek} / week avg`,
      accent: '#76c96e',
    },
    {
      label: 'PUBLIC REPOSITORIES',
      value: String(gh.publicReposCount),
      sub: `${gh.totalStars} ★ earned`,
      accent: '#58a6ff',
    },
    {
      label: 'ACTIVE DELIVERY',
      value: `${activeWeeks} / 52 wks`,
      sub: `${Math.round((activeWeeks / 52) * 100)}% shipping cadence`,
      accent: '#e8cf68',
    },
  ];

  const cardW = 186;
  const gap = 14;
  let tilesSvg = '';

  metrics.forEach((m, i) => {
    const x = 24 + i * (cardW + gap);
    tilesSvg += `
      <g transform="translate(${x}, 48)">
        <rect width="${cardW}" height="70" rx="10" fill="#0d131a" fill-opacity="0.78" stroke="#26333d" stroke-width="1"/>
        <circle cx="14" cy="18" r="3" fill="${m.accent}"/>
        <text x="23" y="21" fill="#8ca198" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="9" font-weight="600" letter-spacing="1">${escXml(m.label)}</text>
        <text x="14" y="45" fill="#f0f6fc" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="20" font-weight="700">${escXml(m.value)}</text>
        <text x="14" y="61" fill="#7d8c86" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="9.5">${escXml(m.sub)}</text>
      </g>
    `;
  });

  // 4th tile: Velocity Sparkline
  const x4 = 24 + 3 * (cardW + gap);
  const w4 = W - 24 - x4;
  tilesSvg += `
    <g transform="translate(${x4}, 48)">
      <rect width="${w4}" height="70" rx="10" fill="#0d131a" fill-opacity="0.78" stroke="#26333d" stroke-width="1"/>
      <circle cx="14" cy="18" r="3" fill="#58d68d"/>
      <text x="23" y="21" fill="#8ca198" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="9" font-weight="600" letter-spacing="1">16-WK VELOCITY</text>
    </g>
    <polygon points="${areaPoints}" fill="url(#spark-fill)" opacity="0.35"/>
    <polyline points="${points}" fill="none" stroke="#6fd47a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="${x4 + 14}" y="109" fill="#7d8c86" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="9.5">streak: ${gh.currentStreak}d · best: ${gh.longestStreak}d</text>
  `;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Engineering Telemetry — Live GitHub Metrics">
  <defs>
    <clipPath id="tel-clip"><rect width="${W}" height="${H}" rx="14" ry="14"/></clipPath>
    <linearGradient id="tel-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#121821"/>
      <stop offset="65%" stop-color="#152024"/>
      <stop offset="100%" stop-color="#1a2c21"/>
    </linearGradient>
    <linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#6fd47a" stop-opacity="0.7"/>
      <stop offset="100%" stop-color="#6fd47a" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <g clip-path="url(#tel-clip)">
    <rect width="${W}" height="${H}" fill="url(#tel-bg)"/>
    <!-- Subtle telemetry grid lines -->
    <line x1="24" y1="38" x2="${W - 24}" y2="38" stroke="#243138" stroke-width="1" opacity="0.6"/>

    <!-- Header -->
    <g transform="translate(28, 22)" stroke="#7ac976" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="0,4 4,4 6,-3 9,8 12,1 14,4 18,4"/>
    </g>
    <text x="54" y="28" fill="#9bb595" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="11.5" font-weight="600" letter-spacing="1.4">ENGINEERING TELEMETRY</text>
    <text x="${W - 24}" y="28" text-anchor="end" fill="#6f877b" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="10" letter-spacing="0.8">SLTC · KALUTARA · UTC+5:30</text>

    ${tilesSvg}
  </g>

  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" ry="14" fill="none" stroke="#28353c" stroke-width="1"/>
</svg>`;
}

// NEW INDUSTRIAL WIDGET 2: Core Engineering Architecture & Stack Matrix
function renderCoreStackSVG() {
  const W = 840;
  const H = 266;

  const domains = [
    {
      title: 'CLOUD & INFRASTRUCTURE AS CODE',
      desc: 'Declarative multi-cloud networking, IAM & compute automation',
      accent: '#58a6ff',
      icon: 'cloud',
      tags: ['GCP', 'AWS', 'Oracle Cloud', 'Terraform', 'Linux', 'Bash'],
    },
    {
      title: 'CONTAINERS, CI/CD & AUTOMATION',
      desc: 'Lean container builds, orchestration & self-running pipelines',
      accent: '#76c96e',
      icon: 'pipeline',
      tags: ['Docker', 'Kubernetes', 'GitHub Actions', 'Jenkins', 'n8n'],
    },
    {
      title: 'OBSERVABILITY & DATA PLATFORMS',
      desc: 'Metrics, dashboards, message brokers & relational/NoSQL stores',
      accent: '#e8cf68',
      icon: 'metrics',
      tags: ['Prometheus', 'Grafana', 'PostgreSQL', 'MongoDB', 'RabbitMQ'],
    },
    {
      title: 'FULL-STACK & APPLIED AI SYSTEMS',
      desc: 'Production web/mobile apps & practical ML / LLM integrations',
      accent: '#c084fc',
      icon: 'code',
      tags: ['Next.js', 'TypeScript', 'Node.js', 'FastAPI', 'Flutter', 'LightGBM'],
    },
  ];

  function renderDomainIcon(type, color) {
    if (type === 'cloud') {
      return `<path d="M4 11h9a3 3 0 0 0 .3-5.98A4.2 4.2 0 0 0 5.1 4.1 3.4 3.4 0 0 0 4 11z" stroke="${color}" stroke-width="1.4" fill="none" stroke-linejoin="round"/>`;
    }
    if (type === 'pipeline') {
      return `<rect x="1" y="2" width="12" height="10" rx="2" stroke="${color}" stroke-width="1.4" fill="none"/><path d="M4.5 5.5L7 7l-2.5 1.5M8.5 8.5h2" stroke="${color}" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;
    }
    if (type === 'metrics') {
      return `<path d="M2 11V7M6 11V3M10 11V5M14 11V2" stroke="${color}" stroke-width="1.6" stroke-linecap="round"/>`;
    }
    return `<path d="M5 4L1.5 7 5 10M11 4l3.5 3L11 10M9 3l-2 8" stroke="${color}" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  let panelsSvg = '';
  const panelW = 388;
  const panelH = 96;
  const gapX = 16;
  const gapY = 14;

  domains.forEach((d, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 24 + col * (panelW + gapX);
    const y = 52 + row * (panelH + gapY);

    // Lay out tech pills cleanly
    let pillX = 14;
    let pillsSvg = '';
    for (const tag of d.tags) {
      const pw = Math.round(tag.length * 5.7 + 12);
      if (pillX + pw > panelW - 10) break;
      pillsSvg += `
        <rect x="${pillX}" y="62" width="${pw}" height="21" rx="5" fill="#17222b" stroke="#2c3d49" stroke-width="0.9"/>
        <text x="${pillX + pw / 2}" y="75.5" text-anchor="middle" fill="#cbd7e3" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="9.2" font-weight="500">${escXml(tag)}</text>
      `;
      pillX += pw + 5;
    }

    panelsSvg += `
      <g transform="translate(${x}, ${y})">
        <rect width="${panelW}" height="${panelH}" rx="10" fill="#0d131a" fill-opacity="0.80" stroke="#25323b" stroke-width="1"/>
        <g transform="translate(14, 14)">${renderDomainIcon(d.icon, d.accent)}</g>
        <text x="36" y="24" fill="#e6edf3" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="10.5" font-weight="600" letter-spacing="0.9">${escXml(d.title)}</text>
        <text x="14" y="45" fill="#82929e" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="11.5">${escXml(d.desc)}</text>
        ${pillsSvg}
      </g>
    `;
  });

  const grassSvg = renderGrassBorder(W, H, 303);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Core Engineering Stack and Architecture Capabilities">
  <defs>
    <clipPath id="stack-clip"><rect width="${W}" height="${H}" rx="14" ry="14"/></clipPath>
    <linearGradient id="stack-bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#131922"/>
      <stop offset="60%" stop-color="#162224"/>
      <stop offset="100%" stop-color="#1e3322"/>
    </linearGradient>
  </defs>

  <g clip-path="url(#stack-clip)">
    <rect width="${W}" height="${H}" fill="url(#stack-bg)"/>
    ${grassSvg}

    <!-- Header -->
    <g transform="translate(28, 22)" stroke="#85c46c" stroke-width="1.5" fill="none">
      <rect x="0" y="0" width="6" height="6" rx="1.2"/>
      <rect x="8" y="0" width="6" height="6" rx="1.2"/>
      <rect x="0" y="8" width="6" height="6" rx="1.2"/>
      <rect x="8" y="8" width="6" height="6" rx="1.2"/>
    </g>
    <text x="52" y="33" fill="#9bb595" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="11.5" font-weight="600" letter-spacing="1.4">ARCHITECTURE &amp; CORE CAPABILITIES</text>
    <text x="${W - 24}" y="33" text-anchor="end" fill="#6f877b" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="10" letter-spacing="0.8">DEVOPS · CLOUD · FULL-STACK</text>

    ${panelsSvg}
  </g>

  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" ry="14" fill="none" stroke="#28353c" stroke-width="1"/>
</svg>`;
}

function renderRepoRowSVG(repo, index, isLast) {
  const W = 840;
  const H = 88;
  const numStr = String(index + 1).padStart(2, '0');
  const desc = truncate(repo.description, 74);
  const langColor = repo.languageColor || LANG_COLORS[repo.language] || '#8b949e';
  const tagsBadge = repo.tags
    ? `<text x="${W - 4}" y="58" text-anchor="end" fill="#6f827c" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="10.5">${escXml(repo.tags)}${repo.stars > 0 ? `  ·  ★ ${repo.stars}` : ''}</text>`
    : `<text x="${W - 4}" y="58" text-anchor="end" fill="#6e7681" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="11.5">${repo.stars > 0 ? `★ ${repo.stars}` : '↗ repo'}</text>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escXml(repo.name)} repository">
  <rect width="${W}" height="${H}" fill="transparent"/>

  <text x="4" y="32" fill="#57606a" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="12" font-weight="500">${numStr}</text>

  <text x="36" y="32" fill="#e6edf3" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="16" font-weight="600">${escXml(repo.name)}</text>
  <text x="36" y="57" fill="#7d8590" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="12.8" font-weight="400">${escXml(desc)}</text>

  <g transform="translate(${W - 4}, 27)">
    <text x="0" y="5" text-anchor="end" fill="#8b949e" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="12">${escXml(repo.language)}</text>
    <circle cx="${-(repo.language.length * 7.6 + 11).toFixed(1)}" cy="1" r="4" fill="${escXml(langColor)}"/>
  </g>

  ${tagsBadge}

  ${isLast ? '' : `<line x1="0" y1="${H - 1}" x2="${W}" y2="${H - 1}" stroke="#21262d" stroke-width="1"/>`}
</svg>`;
}

function renderGardenBedsSVG(gh) {
  const W = 840;
  const H = 248;
  const langs = gh.languages.slice(0, 5);
  const maxPct = Math.max(1, ...langs.map((l) => l.pct));
  const scaleDenom = maxPct / 0.84;

  const trackX = 212;
  const trackW = 548;
  const trackH = 12;

  let rowsSvg = '';
  langs.forEach((lang, i) => {
    const y = 76 + i * 33;
    const badge = LANG_BADGE_LABELS[lang.name] || {
      text: lang.name.slice(0, 2).toUpperCase(),
      bg: lang.color || '#586575',
      fg: '#ffffff',
    };
    const fillW = Math.max(16, Math.min(trackW, Math.round((lang.pct / scaleDenom) * trackW)));
    const barColor = lang.color || LANG_COLORS[lang.name] || '#6e7681';

    rowsSvg += `
      <g transform="translate(0, ${y})">
        <rect x="28" y="-11" width="20" height="20" rx="4" fill="${escXml(badge.bg)}"/>
        <text x="38" y="3" text-anchor="middle" fill="${escXml(badge.fg)}" font-family="'JetBrains Mono', Consolas, monospace" font-size="${badge.text.length > 2 ? '8' : '9.5'}" font-weight="700">${escXml(badge.text)}</text>
        <text x="58" y="4" fill="#e6edf3" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="13.5" font-weight="600">${escXml(lang.name)}</text>
        <rect x="${trackX}" y="-6" width="${trackW}" height="${trackH}" rx="6" fill="#2a353a" opacity="0.88"/>
        <rect x="${trackX}" y="-6" width="${fillW}" height="${trackH}" rx="6" fill="${escXml(barColor)}"/>
        <text x="${W - 28}" y="4" text-anchor="end" fill="#8fa396" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="12" font-weight="500">${lang.pct}%</text>
      </g>`;
  });

  const grassSvg = renderGrassBorder(W, H, 101);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Garden Beds - Top Languages">
  <defs>
    <clipPath id="beds-clip"><rect width="${W}" height="${H}" rx="14" ry="14"/></clipPath>
    <linearGradient id="garden-card-bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#131922"/>
      <stop offset="58%" stop-color="#162223"/>
      <stop offset="100%" stop-color="#203823"/>
    </linearGradient>
  </defs>

  <g clip-path="url(#beds-clip)">
    <rect width="${W}" height="${H}" fill="url(#garden-card-bg)"/>
    ${grassSvg}
    ${renderBotanicalIcon(34, 34)}
    <text x="46" y="38" fill="#9bb595" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="11.5" font-weight="600" letter-spacing="1.4">GARDEN BEDS · TOP LANGUAGES</text>
    ${rowsSvg}
  </g>

  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" ry="14" fill="none" stroke="#28353c" stroke-width="1"/>
</svg>`;
}

function renderGrowingSeasonSVG(gh) {
  const W = 840;
  const H = 224;
  const weeks26 = gh.weeks.slice(-26);
  while (weeks26.length < 26) {
    weeks26.unshift(Array.from({ length: 7 }, () => ({ count: 0, level: 0 })));
  }

  const levelColors = {
    0: { fill: '#2c393d', opacity: '0.52' },
    1: { fill: '#305736', opacity: '0.95' },
    2: { fill: '#488248', opacity: '0.96' },
    3: { fill: '#6eb35b', opacity: '0.98' },
    4: { fill: '#e8cf68', opacity: '1.0' },
  };

  let gridSvg = '';
  weeks26.forEach((week, col) => {
    for (let row = 0; row < 7; row++) {
      const day = week[row] || { count: 0, level: 0 };
      const lvl = Math.max(0, Math.min(4, Number(day.level) || 0));
      const style = levelColors[lvl];
      const cx = (28 + col * 16.5).toFixed(1);
      const cy = (66 + row * 16.5).toFixed(1);
      gridSvg += `<rect x="${cx}" y="${cy}" width="13" height="13" rx="2.5" fill="${style.fill}" opacity="${style.opacity}"/>`;
    }
  });

  const grassSvg = renderGrassBorder(W, H, 202);
  const streakLabel = gh.currentStreak === 1 ? '1 day' : `${gh.currentStreak} days`;
  const longestLabel = gh.longestStreak === 1 ? '1 day' : `${gh.longestStreak} days`;
  const totalFormatted = gh.totalContributions.toLocaleString('en-US');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Growing Season - 26 Weeks Contribution Activity">
  <defs>
    <clipPath id="season-clip"><rect width="${W}" height="${H}" rx="14" ry="14"/></clipPath>
    <linearGradient id="season-card-bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#131922"/>
      <stop offset="58%" stop-color="#162223"/>
      <stop offset="100%" stop-color="#203823"/>
    </linearGradient>
  </defs>

  <g clip-path="url(#season-clip)">
    <rect width="${W}" height="${H}" fill="url(#season-card-bg)"/>
    ${grassSvg}
    ${renderBotanicalIcon(34, 34)}
    <text x="46" y="38" fill="#9bb595" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="11.5" font-weight="600" letter-spacing="1.4">GROWING SEASON · 26 WEEKS</text>
    ${gridSvg}
    <g transform="translate(508, 78)">
      <text x="0" y="0" fill="#8ca193" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="9.5" font-weight="500" letter-spacing="1.3">WATERED IN A ROW</text>
      <text x="0" y="21" fill="#f0f6fc" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="19" font-weight="700">${escXml(streakLabel)}</text>
      <text x="0" y="48" fill="#8ca193" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="9.5" font-weight="500" letter-spacing="1.3">LONGEST BLOOM</text>
      <text x="0" y="69" fill="#f0f6fc" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="19" font-weight="700">${escXml(longestLabel)}</text>
      <text x="0" y="96" fill="#8ca193" font-family="'JetBrains Mono', 'SFMono-Regular', Consolas, monospace" font-size="9.5" font-weight="500" letter-spacing="1.3">SEEDS THIS YEAR</text>
      <text x="0" y="117" fill="#f0f6fc" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="19" font-weight="700">${escXml(totalFormatted)}</text>
    </g>
  </g>

  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" ry="14" fill="none" stroke="#28353c" stroke-width="1"/>
</svg>`;
}

function buildReadme(gh) {
  const repoLinks = gh.featuredRepos
    .map(
      (repo, i) =>
        `<a href="${repo.url}"><img src="./assets/repo-0${i + 1}.svg" width="100%" alt="${repo.name}" /></a>`
    )
    .join('\n');

  return `<p align="center">
  <img src="./assets/living-scene.svg" width="100%" alt="Living Scene over Kalutara &amp; GitHub Contribution Garden" />
</p>

## Kavindu Bimsara

**DevOps, Cloud &amp; Full-Stack Engineer** · Software Engineering Undergraduate at **SLTC Research University**.
Architecting declarative cloud infrastructure on **GCP &amp; AWS** with Terraform, containerized workloads on **Docker &amp; Kubernetes**, automated **CI/CD** pipelines with observability, and production web &amp; applied AI systems.
*The sky above mirrors real-time weather in Kalutara; each plant in the garden represents a week of shipped code.*

[Portfolio](https://kbimsara.dev/) · [GitHub](https://github.com/kbimsara) · [LinkedIn](https://linkedin.com/in/kavidu-bimsara) · [Email](mailto:info.kbimsara@gmail.com) · [Stack Overflow](https://stackoverflow.com/users/17132000)

<p align="center">
  <img src="./assets/telemetry.svg" width="100%" alt="Engineering Telemetry — Live GitHub Metrics" />
</p>

<p align="center">
  <img src="./assets/core-stack.svg" width="100%" alt="Architecture &amp; Core Capabilities" />
</p>

<br/>

${repoLinks}

<br/>

<p align="center">
  <img src="./assets/garden-beds.svg" width="100%" alt="Garden Beds — Top Languages" />
</p>

<p align="center">
  <img src="./assets/growing-season.svg" width="100%" alt="Growing Season — 26 Weeks Contribution Activity" />
</p>

<sub>Living Scene · live Kalutara weather &amp; GitHub engineering telemetry · auto-updated via GitHub Actions · <a href="https://kbimsara.dev/">kbimsara.dev</a></sub>
`;
}

async function main() {
  fs.mkdirSync(ASSETS_DIR, { recursive: true });

  const [weather, gh] = await Promise.all([fetchWeather(), fetchGitHubData()]);

  console.log(`[info] Weather (${weather.source}): ${weather.city} ${weather.tempC}°C ${weather.label} (${weather.timeStr}, phase=${weather.phase})`);
  console.log(`[info] GitHub (${gh.source}): ${gh.totalContributions} contributions, ${gh.publicReposCount} repos, ${gh.totalStars}★, streak=${gh.currentStreak}d, longest=${gh.longestStreak}d`);
  console.log(`[info] Top languages: ${gh.languages.map((l) => `${l.name} ${l.pct}%`).join(', ')}`);
  console.log(`[info] Featured repos: ${gh.featuredRepos.map((r) => `${r.name} (${r.language}, ★${r.stars})`).join(', ')}`);

  fs.writeFileSync(path.join(ASSETS_DIR, 'living-scene.svg'), renderLivingSceneSVG(weather, gh), 'utf8');
  fs.writeFileSync(path.join(ASSETS_DIR, 'telemetry.svg'), renderTelemetrySVG(gh), 'utf8');
  fs.writeFileSync(path.join(ASSETS_DIR, 'core-stack.svg'), renderCoreStackSVG(), 'utf8');

  gh.featuredRepos.forEach((repo, idx) => {
    const isLast = idx === gh.featuredRepos.length - 1;
    fs.writeFileSync(
      path.join(ASSETS_DIR, `repo-0${idx + 1}.svg`),
      renderRepoRowSVG(repo, idx, isLast),
      'utf8'
    );
  });

  fs.writeFileSync(path.join(ASSETS_DIR, 'garden-beds.svg'), renderGardenBedsSVG(gh), 'utf8');
  fs.writeFileSync(path.join(ASSETS_DIR, 'growing-season.svg'), renderGrowingSeasonSVG(gh), 'utf8');

  if (process.env.SKIP_README !== 'true') {
    fs.writeFileSync(path.join(ROOT_DIR, 'README.md'), buildReadme(gh), 'utf8');
  }

  console.log('[done] Generated all industrial profile assets/ and README.md successfully.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
