import { ArrowUpRight, Users, Wrench, GraduationCap, HandHeart } from "lucide-react";

import {
  engagement,
  initiativeTimeline,
  lessonsLearned,
  overviewMetrics,
  participationByEvent,
  phases,
  signupTrend,
} from "@/lib/demo-data";
import { InitiativeTimeline } from "@/components/dashboard/initiative-timeline";
import { LessonsLearned } from "@/components/dashboard/lessons-learned";
import { PhaseProgress } from "@/components/dashboard/phase-progress";
import { ParticipationBarChart } from "@/components/charts/participation-bar";
import { SignupLineChart } from "@/components/charts/signup-line";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const metricMeta = [
  { icon: Users, hint: "Community growth" },
  { icon: Wrench, hint: "Hands-on outcomes" },
  { icon: HandHeart, hint: "Support capacity" },
  { icon: GraduationCap, hint: "Learning cadence" },
] as const;

export default function OverviewPage() {
  return (
    <div className="grid gap-6">
      <section className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">Student AI Initiative</Badge>
            <Badge className="bg-primary/10 text-primary hover:bg-primary/10">
              Launch progress
            </Badge>
          </div>
          <h2 className="text-2xl font-semibold tracking-tight">
            From 0 → 1: build momentum, ship the launch
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground">
            A clean, demo-ready view of growth, engagement, and delivery across a
            7-week runway.
          </p>
        </div>

        <Card className="w-full bg-card/70 backdrop-blur sm:w-[360px]">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Engagement snapshot</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <div className="text-xs text-muted-foreground">Weekly active</div>
              <div className="font-semibold">{engagement.weeklyActive}%</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Avg session</div>
              <div className="font-semibold">{engagement.avgSessionMins} mins</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Attendance rate</div>
              <div className="font-semibold">
                {Math.round(engagement.eventAttendanceRate * 100)}%
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Feedback</div>
              <div className="font-semibold">{engagement.feedbackScore}/5</div>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {overviewMetrics.map((m, idx) => {
          const Icon = metricMeta[idx]?.icon ?? Users;
          const hint = metricMeta[idx]?.hint ?? "";
          return (
            <Card key={m.label} className="bg-card/70 backdrop-blur">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{m.label}</span>
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" />
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold tracking-tight">
                  {m.value}
                </div>
                <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  <span>{hint}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card className="bg-card/70 backdrop-blur">
          <CardHeader className="space-y-1">
            <CardTitle className="text-base">Student signups</CardTitle>
            <p className="text-sm text-muted-foreground">
              Rolling weekly growth across 7 weeks.
            </p>
          </CardHeader>
          <CardContent>
            <SignupLineChart data={signupTrend} />
          </CardContent>
        </Card>

        <Card className="bg-card/70 backdrop-blur">
          <CardHeader className="space-y-1">
            <CardTitle className="text-base">Participation by event</CardTitle>
            <p className="text-sm text-muted-foreground">
              Where students showed up and stayed engaged.
            </p>
          </CardHeader>
          <CardContent>
            <ParticipationBarChart data={participationByEvent} />
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card className="bg-card/70 backdrop-blur">
          <CardHeader className="space-y-1">
            <CardTitle className="text-base">Phase progress</CardTitle>
            <p className="text-sm text-muted-foreground">
              Track the initiative as it moves from discovery to launch.
            </p>
          </CardHeader>
          <CardContent>
            <PhaseProgress phases={phases.map((p) => ({ label: p.label, progress: p.progress }))} />
          </CardContent>
        </Card>

        <Card className="bg-card/70 backdrop-blur">
          <CardHeader className="space-y-1">
            <CardTitle className="text-base">Timeline preview</CardTitle>
            <p className="text-sm text-muted-foreground">
              Milestones across the 7-week runway.
            </p>
          </CardHeader>
          <CardContent>
            <InitiativeTimeline items={initiativeTimeline} activeIndex={3} />
          </CardContent>
        </Card>
      </section>

      <Separator />

      <section className="space-y-3">
        <div>
          <h3 className="text-lg font-semibold tracking-tight">Lessons learned</h3>
          <p className="text-sm text-muted-foreground">
            A quick debrief for what to repeat, what to fix, and what to double
            down on.
          </p>
        </div>
        <LessonsLearned {...lessonsLearned} />
      </section>
    </div>
  );
}

