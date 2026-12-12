"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type {
  GitHubContributions,
  GitHubFetchResult,
  GitHubRepo,
  GitHubUser,
} from "@/lib/github";
import { cn, formatGitHubDate } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { GitHubRefresh } from "@/components/sections/GitHubRefresh";
import { GitHubAnimatedStat } from "./GitHubAnimatedStat";
import { GitHubContributionHeatmap } from "./GitHubContributionHeatmap";

interface GitHubLivingDashboardProps {
  user: GitHubUser;
  repos: GitHubFetchResult<GitHubRepo[]>;
  reposError: string | null;
  contributions: GitHubFetchResult<GitHubContributions>;
}

export function GitHubLivingDashboard({
  user,
  repos,
  reposError,
  contributions,
}: GitHubLivingDashboardProps) {
  const reduceMotion = useReducedMotion();

  const stats = [
    { label: "Repos", value: user.public_repos },
    { label: "Followers", value: user.followers },
    { label: "Following", value: user.following },
  ];

  const visibleRepos = repos.ok
    ? repos.data.filter((r) => !r.fork).slice(0, 6)
    : [];

  return (
    <div className="space-y-6">
      {/* Profile card - compact with subtle interactive details */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 22 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="group theme-transition brutal-border brutal-shadow flex flex-col gap-4 bg-card p-5 sm:flex-row sm:items-center sm:p-6"
      >
        <div className="relative h-20 w-20 shrink-0 overflow-hidden brutal-border">
          <Image
            src={user.avatar_url}
            alt={`${user.login} GitHub avatar`}
            fill
            className={cn(
              "object-cover transition-transform duration-300",
              !reduceMotion && "group-hover:scale-105 group-hover:-rotate-2"
            )}
            sizes="80px"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <p
              className={cn(
                "font-mono text-xs uppercase tracking-widest text-purple transition-all duration-200",
                !reduceMotion && "group-hover:tracking-[0.2em]"
              )}
            >
              @{user.login}
            </p>
            <span className="inline-flex items-center gap-1.5 border border-border/40 bg-lime/25 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-foreground">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                {!reduceMotion ? (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75" />
                ) : null}
                <span className="relative inline-flex h-2 w-2 rounded-full border border-border bg-lime" />
              </span>
              Connected
            </span>
          </div>

          <h3 className="mt-0.5 text-xl font-bold uppercase sm:text-2xl">
            {user.name ?? user.login}
          </h3>
          {user.bio ? (
            <p className="mt-1.5 line-clamp-2 text-sm text-foreground/80">
              {user.bio}
            </p>
          ) : null}
        </div>

        <Button
          href={user.html_url}
          external
          variant="purple"
          className="transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_var(--shadow)]"
        >
          VIEW PROFILE ↗
        </Button>
      </motion.div>

      {/* Stats - staggered reveal + one-time count-up */}
      <div className="grid grid-cols-3 gap-3">
        {stats.map((stat, idx) => (
          <GitHubAnimatedStat
            key={stat.label}
            label={stat.label}
            value={stat.value}
            index={idx}
          />
        ))}
      </div>

      {/* Genuine Contribution Heatmap */}
      <GitHubContributionHeatmap result={contributions} />

      {/* Repositories - sequential reveal + interactive neo-brutalist hover */}
      {repos.ok ? (
        visibleRepos.length === 0 ? (
          <div className="brutal-border bg-lime/20 p-8 text-center font-mono text-sm uppercase">
            No public repositories.
          </div>
        ) : (
          <ul className="grid gap-3 md:grid-cols-2">
            {visibleRepos.map((repo, idx) => (
              <motion.li
                key={repo.id}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-35px" }}
                transition={{
                  duration: 0.38,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "group theme-transition block h-full brutal-border bg-card p-4 transition-all duration-200 focus-brutal",
                    "hover:border-purple hover:shadow-[6px_6px_0_0_var(--shadow)] focus-visible:border-purple focus-visible:shadow-[6px_6px_0_0_var(--shadow)]",
                    !reduceMotion &&
                      "hover:-translate-y-[5px] focus-visible:-translate-y-[5px]"
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <p
                      className={cn(
                        "text-sm font-bold uppercase transition-all duration-200 group-hover:text-purple",
                        !reduceMotion && "group-hover:translate-x-1.5"
                      )}
                    >
                      {repo.name}
                    </p>
                    <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-foreground/65">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "inline-block transition-transform duration-200",
                          !reduceMotion &&
                            "group-hover:rotate-12 group-hover:scale-125 group-hover:text-purple"
                        )}
                      >
                        ★
                      </span>
                      <span>{repo.stargazers_count}</span>
                    </span>
                  </div>

                  {repo.description ? (
                    <p className="mt-1.5 line-clamp-2 text-xs text-foreground/80">
                      {repo.description}
                    </p>
                  ) : null}

                  <div className="mt-3 flex flex-wrap gap-2 font-mono text-[10px] uppercase text-foreground/60">
                    {repo.language ? (
                      <span className="inline-flex items-center gap-1">
                        <span
                          className="inline-block h-1.5 w-1.5 bg-lime border border-border/60"
                          aria-hidden="true"
                        />
                        {repo.language}
                      </span>
                    ) : null}
                    <span>· {formatGitHubDate(repo.updated_at)}</span>
                  </div>
                </Link>
              </motion.li>
            ))}
          </ul>
        )
      ) : (
        <div className="brutal-border bg-pink/20 p-5">
          <p className="text-sm font-bold uppercase">
            Repositories unavailable
          </p>
          <p className="mt-1.5 text-xs text-foreground/80">{reposError}</p>
          <div className="mt-4">
            <GitHubRefresh />
          </div>
        </div>
      )}
    </div>
  );
}

