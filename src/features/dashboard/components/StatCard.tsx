import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { StatCardProps } from "../types";

export function StatCard({ label, value }: StatCardProps) {
  return (
    <Card className="stat-card min-w-0 gap-4 py-5">
      <CardHeader className="gap-3 px-4">
        <CardTitle>
          <h2 className="text-[length:var(--type-small)] font-normal leading-relaxed text-muted-foreground">
            {label}
          </h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="px-4">
        <strong className="text-[length:var(--type-metric)]">
          {value}
        </strong>
      </CardContent>
    </Card>
  );
}
