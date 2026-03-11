import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { projects } from "@/lib/demo-data";

function statusVariant(status: string) {
  if (status === "Completed") return "default";
  if (status === "In progress") return "secondary";
  return "outline";
}

export default function ProjectsPage() {
  return (
    <div className="grid gap-6">
      <section className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">Projects</Badge>
          <Badge className="bg-primary/10 text-primary hover:bg-primary/10">
            Sample portfolio
          </Badge>
        </div>
        <h2 className="text-2xl font-semibold tracking-tight">
          Example student projects
        </h2>
        <p className="max-w-3xl text-sm text-muted-foreground">
          A demo table of what teams are building—categories, mentors, and
          current status.
        </p>
      </section>

      <Card className="bg-card/70 backdrop-blur">
        <CardHeader className="space-y-1">
          <CardTitle className="text-base">Project tracker</CardTitle>
          <p className="text-sm text-muted-foreground">
            Use this view to narrate outcomes during a presentation.
          </p>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Project Name</TableHead>
                <TableHead>Team Members</TableHead>
                <TableHead>AI Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Mentor</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projects.map((p) => (
                <TableRow key={p.name}>
                  <TableCell className="font-medium">{p.name}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {p.members.join(", ")}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{p.category}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusVariant(p.status)}>{p.status}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {p.mentor}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

