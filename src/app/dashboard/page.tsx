import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, AppWindow, Shield, Users } from "lucide-react";

const metrics = [
  {
    title: "Total Apps",
    value: "24",
    description: "Apps OAuth detectadas",
    icon: AppWindow,
  },
  {
    title: "High Risk Apps",
    value: "5",
    description: "Requieren revisión",
    icon: AlertTriangle,
  },
  {
    title: "Users Affected",
    value: "86",
    description: "Usuarios con apps conectadas",
    icon: Users,
  },
  {
    title: "Open Findings",
    value: "12",
    description: "Hallazgos activos",
    icon: Shield,
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">
          Security Overview
        </h2>
        <p className="text-sm text-muted-foreground">
          Visibilidad general de apps OAuth, riesgos y exposición de usuarios.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <Card key={metric.title}>
              <CardContent className="flex items-center justify-between p-5">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">
                    {metric.title}
                  </p>
                  <p className="text-3xl font-bold">
                    {metric.value}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {metric.description}
                  </p>
                </div>

                <div className="rounded-full border p-3">
                  <Icon className="h-5 w-5 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}