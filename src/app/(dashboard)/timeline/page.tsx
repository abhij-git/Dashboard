import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { InitiativeTimeline } from "@/components/dashboard/initiative-timeline";
import { initiativeTimeline } from "@/lib/demo-data";

export default function TimelinePage() {
  return (
    <div className="grid gap-6">
      <section className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">Initiative Timeline</Badge>
          <Badge className="bg-primary/10 text-primary hover:bg-primary/10">
            Week-by-week plan
          </Badge>
        </div>
        <h2 className="text-2xl font-semibold tracking-tight">
          Milestones that move the initiative forward
        </h2>
        <p className="max-w-3xl text-sm text-muted-foreground">
          A visual timeline of the workstreams that take a student-led AI program
          from discovery to launch.
        </p>
      </section>

      <Card className="bg-card/70 backdrop-blur">
        <CardHeader className="space-y-1">
          <CardTitle className="text-base">7-week runway</CardTitle>
          <p className="text-sm text-muted-foreground">
            Designed for clarity in demo presentations—each milestone is easy to
            narrate.
          </p>
        </CardHeader>
        <CardContent>
          <InitiativeTimeline items={initiativeTimeline} activeIndex={3} />
        </CardContent>
      </Card>
    </div>
  );
}

