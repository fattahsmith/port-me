import { profile } from "@/data/profile";
import { fetchGitHubDashboard } from "@/lib/github";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { GitHubRefresh } from "@/components/sections/GitHubRefresh";
import { Reveal } from "@/components/ui/Reveal";
import { GitHubLivingDashboard } from "@/components/sections/github/GitHubLivingDashboard";

function SkeletonDashboard() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="h-24 brutal-border bg-foreground/5 sm:h-28" />
      <div className="grid gap-3 sm:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-16 brutal-border bg-foreground/5 sm:h-20" />
        ))}
      </div>
      <div className="h-32 brutal-border bg-foreground/5" />
      <div className="grid gap-4 md:grid-cols-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-24 brutal-border bg-foreground/5" />
        ))}
      </div>
    </div>
  );
}

export async function GitHubDashboard() {
  const { user, repos, contributions } = await fetchGitHubDashboard();

  const userError = !user.ok ? user.error : null;
  const reposError = !repos.ok ? repos.error : null;
  const totalFailure = userError && reposError;

  return (
    <section
      id="github"
      className="scroll-mt-[5.5rem] border-b-[2.5px] border-border grid-paper py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading label="04 / GITHUB" title="Open Source" />

        {totalFailure ? (
          <Reveal>
            <div className="brutal-border brutal-shadow bg-pink/30 p-6 md:p-8">
              <p className="font-bold uppercase">Could not load GitHub data</p>
              <p className="mt-2 text-sm text-foreground/80">
                {userError ?? reposError}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <GitHubRefresh />
                <Button href={profile.github} external variant="purple">
                  VISIT GITHUB ↗
                </Button>
              </div>
            </div>
          </Reveal>
        ) : null}

        {user.ok ? (
          <GitHubLivingDashboard
            user={user.data}
            repos={repos}
            reposError={reposError}
            contributions={contributions}
          />
        ) : userError && !totalFailure ? (
          <Reveal>
            <div className="brutal-border brutal-shadow bg-pink/30 p-6">
              <p className="font-bold uppercase">Profile unavailable</p>
              <p className="mt-2 text-sm">{userError}</p>
              <div className="mt-4 flex gap-3">
                <GitHubRefresh />
                <Button href={profile.github} external variant="purple">
                  VISIT GITHUB ↗
                </Button>
              </div>
            </div>
          </Reveal>
        ) : !user.ok && !userError ? (
          <SkeletonDashboard />
        ) : null}
      </div>
    </section>
  );
}
