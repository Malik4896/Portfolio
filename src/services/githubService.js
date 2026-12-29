const GITHUB_USERNAME = 'Malik4896';
const CACHE_KEY = 'malik4896_github_repos_v1';
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

const REPO_DOMAIN_RULES = [
  {
    domain: 'Artificial Intelligence & ML',
    keywords: ['ai', 'ml', 'machine learning', 'prescient', 'predictive', 'autonomous', 'robotics'],
  },
  {
    domain: 'Data Science & Analytics',
    keywords: ['analytics', 'analysis', 'shopping', 'jupyter', 'power bi', 'pandas', 'data'],
  },
  {
    domain: 'Full Stack Development',
    keywords: ['react', 'mern', 'node', 'express', 'portfolio', 'management', 'web', 'javascript'],
  },
  {
    domain: 'Developer Tools',
    keywords: ['ide', 'monaco', 'editor', 'cli', 'tool'],
  },
  {
    domain: 'Cloud & DevOps',
    keywords: ['aws', 'docker', 'terraform', 'devops', 'cloud'],
  },
  {
    domain: 'Autonomous Vehicles & Robotics',
    keywords: ['autonomous', 'robotics', 'vehicle', 'ros'],
  },
];

export function categorizeRepoDomains(repo) {
  const haystack = [
    repo.name || '',
    repo.description || '',
    repo.language || '',
    ...(repo.topics || []),
  ]
    .join(' ')
    .toLowerCase();

  const matched = REPO_DOMAIN_RULES.filter((rule) =>
    rule.keywords.some((kw) => haystack.includes(kw))
  ).map((rule) => rule.domain);

  return matched.length > 0 ? matched : ['Full Stack Development'];
}

function readCachedRepos() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.data)) return null;
    if (Date.now() - parsed.timestamp > CACHE_TTL_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCachedRepos(data, profileStats) {
  try {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({
        timestamp: Date.now(),
        data,
        profileStats,
      })
    );
  } catch {
    // Ignore storage quota errors
  }
}

export async function fetchGitHubPortfolioData() {
  const cached = readCachedRepos();
  if (cached) {
    return {
      repos: cached.data,
      profileStats: cached.profileStats,
      fromCache: true,
    };
  }

  const allRepos = [];
  let page = 1;
  let hasMore = true;

  while (hasMore && page <= 5) {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated&page=${page}`,
      {
        headers: {
          Accept: 'application/vnd.github+json',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`GitHub API returned ${response.status}`);
    }

    const batch = await response.json();
    if (!Array.isArray(batch) || batch.length === 0) {
      hasMore = false;
    } else {
      allRepos.push(...batch);
      if (batch.length < 100) {
        hasMore = false;
      } else {
        page += 1;
      }
    }
  }

  let profileStats = null;
  try {
    const userRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (userRes.ok) {
      const userJson = await userRes.json();
      profileStats = {
        publicRepos: userJson.public_repos,
        followers: userJson.followers,
        avatarUrl: userJson.avatar_url,
      };
    }
  } catch {
    // Non-critical if user endpoint fails
  }

  // Exclude profile README repository (Malik4896/Malik4896)
  const filteredRepos = allRepos
    .filter((repo) => repo.name.toLowerCase() !== GITHUB_USERNAME.toLowerCase())
    .map((repo) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description || 'Public GitHub repository by Abdul Malik B J.',
      language: repo.language,
      topics: Array.isArray(repo.topics) ? repo.topics : [],
      htmlUrl: repo.html_url,
      homepage: repo.homepage && repo.homepage.trim() !== '' ? repo.homepage : null,
      stars: repo.stargazers_count ?? 0,
      forks: repo.forks_count ?? 0,
      updatedAt: repo.updated_at,
      domains: categorizeRepoDomains(repo),
    }));

  writeCachedRepos(filteredRepos, profileStats);

  return {
    repos: filteredRepos,
    profileStats,
    fromCache: false,
  };
}
