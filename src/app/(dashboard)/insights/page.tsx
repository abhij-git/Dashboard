import { Activity, Clock3, MessageSquareQuote, Timer } from "lucide-react";

import { DomainPieChart } from "@/components/charts/domain-pie";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { domainBreakdown, engagement } from "@/lib/demo-data";

export default function InsightsPage() {
  return (
    <div className="grid gap-6">
      <section className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">Insights</Badge>
          <Badge className="bg-primary/10 text-primary hover:bg-primary/10">
            Analytics
          </Badge>
        </div>
        <h2 className="text-2xl font-semibold tracking-tight">
          What students built and how they engaged
        </h2>
        <p className="max-w-3xl text-sm text-muted-foreground">
          A demo analytics view—domain breakdown, engagement metrics, and
          participant feedback.
        </p>
      </section>

      <section className="grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-2 bg-card/70 backdrop-blur">
          <CardHeader className="space-y-1">
            <CardTitle className="text-base">AI domains</CardTitle>
            <p className="text-sm text-muted-foreground">
              Where student teams focused their efforts.
            </p>
          </CardHeader>
          <CardContent>
            <DomainPieChart data={domainBreakdown} />
            <div className="mt-2 grid gap-2 text-sm">
              {domainBreakdown.map((d) => (
                <div key={d.domain} className="flex items-center justify-between">
                  <div className="text-muted-foreground">{d.domain}</div>
                  <div className="font-semibold">{d.value}%</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 bg-card/70 backdrop-blur">
          <CardHeader className="space-y-1">
            <CardTitle className="text-base">Engagement metrics</CardTitle>
            <p className="text-sm text-muted-foreground">
              Signals to track momentum, retention, and support responsiveness.
            </p>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border bg-background/40 p-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold">Weekly active</div>
                  <Activity className="h-4 w-4 text-primary" />
                </div>
                <div className="mt-2 text-2xl font-semibold">
                  {engagement.weeklyActive}%
                </div>
                <div className="mt-3">
                  <Progress value={engagement.weeklyActive} />
                </div>
              </div>

              <div className="rounded-xl border bg-background/40 p-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold">Attendance rate</div>
                  <Clock3 className="h-4 w-4 text-primary" />
                </div>
                <div className="mt-2 text-2xl font-semibold">
                  {Math.round(engagement.eventAttendanceRate * 100)}%
                </div>
                <div className="mt-3">
                  <Progress value={engagement.eventAttendanceRate * 100} />
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border bg-background/40 p-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold">Avg session</div>
                  <Timer className="h-4 w-4 text-primary" />
                </div>
                <div className="mt-2 text-2xl font-semibold">
                  {engagement.avgSessionMins} mins
                </div>
                <div className="mt-1 text-sm text-muted-foreground">
                  Higher = more time spent learning/building.
                </div>
              </div>

              <div className="rounded-xl border bg-background/40 p-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold">
                    Mentor response time
                  </div>
                  <MessageSquareQuote className="h-4 w-4 text-primary" />
                </div>
                <div className="mt-2 text-2xl font-semibold">
                  {engagement.mentorResponseHours}h
                </div>
                <div className="mt-1 text-sm text-muted-foreground">
                  Faster responses increase momentum.
                </div>
              </div>
            </div>

            <div className="rounded-xl border bg-background/40 p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold">Feedback score</div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    Average rating from participants
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-semibold">
                    {engagement.feedbackScore}
                  </div>
                  <div className="text-xs text-muted-foreground">out of 5</div>
                </div>
              </div>
              <div className="mt-3">
                <Progress value={(engagement.feedbackScore / 5) * 100} />
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

