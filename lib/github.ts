import { profile } from "@/data/profile";

export type GitHubUser = {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  bio: string | null;
};

export type GitHubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  fork: boolean;
};

export type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

export type GitHubContributions = {
  totalContributions: number;
  weeks: ContributionDay[][];
};

export type GitHubFetchResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string; status?: number };

const USER_AGENT = "fattah-dev-portfolio";

function buildGitHubHeaders(accept = "application/vnd.github+json"): HeadersInit {
  const token = process.env.GITHUB_TOKEN;
  return {
    Accept: accept,
    "User-Agent": USER_AGENT,
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function githubFetch<T>(url: string): Promise<GitHubFetchResult<T>> {
  try {
    const res = await fetch(url, {
      headers: buildGitHubHeaders(),
      next: { revalidate: 3600 },
    });

    if (res.status === 403) {
      return {
        ok: false,
        error: "GitHub rate limit reached. Try again later or use Refresh.",
        status: 403,
      };
    }

    if (!res.ok) {
      return {
        ok: false,
        error: `GitHub API error (${res.status}).`,
        status: res.status,
      };
    }

    const data = (await res.json()) as T;
    return { ok: true, data };
  } catch {
    return { ok: false, error: "Network error while contacting GitHub." };
  }
}

export async function fetchGitHubProfile(): Promise<GitHubFetchResult<GitHubUser>> {
  return githubFetch<GitHubUser>(
    `https://api.github.com/users/${profile.githubUsername}`
  );
}

export async function fetchGitHubRepos(): Promise<GitHubFetchResult<GitHubRepo[]>> {
  return githubFetch<GitHubRepo[]>(
    `https://api.github.com/users/${profile.githubUsername}/repos?sort=updated&per_page=6`
  );
}

type GraphQLContributionResponse = {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: {
          totalContributions: number;
          weeks: Array<{
            contributionDays: Array<{
              date: string;
              contributionCount: number;
              contributionLevel:
                | "NONE"
                | "FIRST_QUARTILE"
                | "SECOND_QUARTILE"
                | "THIRD_QUARTILE"
                | "FOURTH_QUARTILE";
            }>;
          }>;
        };
      };
    };
  };
};

const GRAPHQL_LEVEL_MAP: Record<string, 0 | 1 | 2 | 3 | 4> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

function groupDaysIntoWeeks(days: ContributionDay[]): ContributionDay[][] {
  if (days.length === 0) return [];
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const weeks: ContributionDay[][] = [];
  let currentWeek: ContributionDay[] = [];

  for (const day of sorted) {
    const weekday = new Date(`${day.date}T00:00:00Z`).getUTCDay();
    if (weekday === 0 && currentWeek.length > 0) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
    currentWeek.push(day);
  }
  if (currentWeek.length > 0) {
    weeks.push(currentWeek);
  }
  return weeks;
}

function parseContributionTooltipCount(text: string): number {
  const cleaned = text.trim();
  if (/^no\s+contributions?/i.test(cleaned)) return 0;
  const match = cleaned.match(/^(\d[\d,]*)\s+contributions?/i);
  if (!match) return 0;
  return Number.parseInt(match[1].replace(/,/g, ""), 10) || 0;
}

function parseGitHubContributionsHtml(html: string): GitHubContributions | null {
  const countByCellId = new Map<string, number>();
  const tooltipRegex =
    /<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g;

  let tipMatch: RegExpExecArray | null;
  while ((tipMatch = tooltipRegex.exec(html)) !== null) {
    const cellId = tipMatch[1];
    const tipText = tipMatch[2].replace(/<[^>]+>/g, "").trim();
    countByCellId.set(cellId, parseContributionTooltipCount(tipText));
  }

  const days: ContributionDay[] = [];
  const cellRegex = /<td\b[^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g;

  let cellMatch: RegExpExecArray | null;
  while ((cellMatch = cellRegex.exec(html)) !== null) {
    const tag = cellMatch[0];
    const date = cellMatch[1];
    const idMatch = tag.match(/\bid="([^"]+)"/);
    const levelMatch = tag.match(/\bdata-level="([0-4])"/);

    const rawLevel = levelMatch ? Number.parseInt(levelMatch[1], 10) : 0;
    const level = (
      rawLevel >= 0 && rawLevel <= 4 ? rawLevel : 0
    ) as 0 | 1 | 2 | 3 | 4;

    const count = idMatch ? (countByCellId.get(idMatch[1]) ?? 0) : 0;
    days.push({ date, count, level });
  }

  if (days.length === 0) return null;

  const totalMatch = html.match(
    /(\d[\d,]*)\s+contributions?\s+in\s+the\s+last\s+year/i
  );
  const parsedTotal = totalMatch
    ? Number.parseInt(totalMatch[1].replace(/,/g, ""), 10)
    : days.reduce((acc, d) => acc + d.count, 0);

  return {
    totalContributions: Number.isFinite(parsedTotal)
      ? parsedTotal
      : days.reduce((acc, d) => acc + d.count, 0),
    weeks: groupDaysIntoWeeks(days),
  };
}

export async function fetchGitHubContributions(): Promise<
  GitHubFetchResult<GitHubContributions>
> {
  const token = process.env.GITHUB_TOKEN;

  // Prefer official GraphQL API when server token is available
  if (token) {
    try {
      const res = await fetch("https://api.github.com/graphql", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "User-Agent": USER_AGENT,
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          query: `
            query($login: String!) {
              user(login: $login) {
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
          `,
          variables: { login: profile.githubUsername },
        }),
        next: { revalidate: 3600 },
      });

      if (res.ok) {
        const json = (await res.json()) as GraphQLContributionResponse;
        const cal = json.data?.user?.contributionsCollection?.contributionCalendar;
        if (cal && cal.weeks.length > 0) {
          return {
            ok: true,
            data: {
              totalContributions: cal.totalContributions,
              weeks: cal.weeks.map((week) =>
                week.contributionDays.map((d) => ({
                  date: d.date,
                  count: d.contributionCount,
                  level: GRAPHQL_LEVEL_MAP[d.contributionLevel] ?? 0,
                }))
              ),
            },
          };
        }
      }
    } catch {
      // Fall through to public contributions endpoint
    }
  }

  // Public GitHub contributions calendar fragment (no token required, cached 1h)
  try {
    const res = await fetch(
      `https://github.com/users/${profile.githubUsername}/contributions`,
      {
        headers: {
          Accept: "text/html",
          "User-Agent": USER_AGENT,
        },
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      return {
        ok: false,
        error: `Contribution data unavailable (${res.status}).`,
        status: res.status,
      };
    }

    const html = await res.text();
    const parsed = parseGitHubContributionsHtml(html);

    if (!parsed) {
      return {
        ok: false,
        error: "Could not parse GitHub contribution calendar.",
      };
    }

    return { ok: true, data: parsed };
  } catch {
    return {
      ok: false,
      error: "Network error while loading GitHub contributions.",
    };
  }
}

export async function fetchGitHubDashboard() {
  const [user, repos, contributions] = await Promise.all([
    fetchGitHubProfile(),
    fetchGitHubRepos(),
    fetchGitHubContributions(),
  ]);

  return { user, repos, contributions };
}
