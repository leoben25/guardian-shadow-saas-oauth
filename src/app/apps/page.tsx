import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const apps = [
  {
    name: "Slack Integration",
    publisher: "Slack Inc.",
    users: 32,
    risk: "High",
  },
  {
    name: "Notion AI",
    publisher: "Notion Labs",
    users: 15,
    risk: "Medium",
  },
  {
    name: "Google Drive Sync",
    publisher: "Google",
    users: 50,
    risk: "Low",
  },
  
];
function getRiskVariant(risk: string) {
  switch (risk) {
    case "High":
      return "destructive";
    case "Medium":
      return "secondary";
    case "Low":
      return "outline";
    default:
      return "outline";
  }
}

export default function AppsPage() {
  return (
    <div className="space-y-6">
      
      <div>
        <h2 className="text-2xl font-semibold">
          OAuth Applications
        </h2>
        <p className="text-sm text-muted-foreground">
          Inventory of connected third-party applications
        </p>
      </div>

      <Card>
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead className="border-b bg-muted/50">
              <tr>
                <th className="text-left p-4">App</th>
                <th className="text-left p-4">Publisher</th>
                <th className="text-left p-4">Users</th>
                <th className="text-left p-4">Risk</th>
              </tr>
            </thead>

            <tbody>
              {apps.map((app, i) => (
                <tr key={i} className="border-b hover:bg-muted/30">
                  <td className="p-4 font-medium">{app.name}</td>
                  <td className="p-4">{app.publisher}</td>
                  <td className="p-4">{app.users}</td>
                  <td className="p-4"> 
                    <Badge variant={getRiskVariant(app.risk)}>
                        {app.risk}
                        </Badge>
                        </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

    </div>
  );
}