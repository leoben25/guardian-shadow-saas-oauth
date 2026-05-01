import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const apps = [
  {
    name: "Slack Integration",
    publisher: "Slack Inc.",
    users: 32,
    risk: "High",
    verified: false,
    scopes: ["read_messages", "write_messages", "access_files"],
  },
  {
    name: "Notion AI",
    publisher: "Notion Labs",
    users: 15,
    risk: "Medium",
    verified: true,
    scopes: ["read_docs", "write_docs"],
  },
  {
    name: "Google Drive Sync",
    publisher: "Google",
    users: 50,
    risk: "Low",
    verified: true,
    scopes: ["read_drive"],
  },
];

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
                    <th className="text-left p-4">Verified</th>
                    <th className="text-left p-4">Users</th>
                    <th className="text-left p-4">Risk</th>
                    <th className="text-left p-4">Scopes</th>
            </tr>
            </thead>
            <tbody>
              {apps.map((app, i) => (
                <tr key={i} className="border-b hover:bg-muted/30">

                    {/* App */}
                    <td className="p-4 font-medium">
                        {app.name}
                    </td>

                    {/* Publisher */}
                    <td className="p-4">
                        {app.publisher}
                    </td>

                    {/* Verified */}
                    <td className="p-4">
                        <span
                        className={
                            app.verified
                            ? "text-green-600 font-medium"
                            : "text-red-600 font-medium"
                        }
                        >
                        {app.verified ? "Verified" : "Unverified"}
                        </span>
                    </td>

                    {/* Users */}
                    <td className="p-4">
                        {app.users}
                    </td>

                    {/* Risk */}
                    <td className="p-4">
                        <Badge
                        variant="outline"
                        className={
                            app.risk === "High"
                            ? "bg-red-500/10 text-red-600 border-red-500/20"
                            : app.risk === "Medium"
                            ? "bg-yellow-500/10 text-yellow-600 border-yellow-500/20"
                            : "bg-green-500/10 text-green-600 border-green-500/20"
                        }
                        >
                        {app.risk}
                        </Badge>
                    </td>

                    {/* Scopes */}
                    <td className="p-4">
                        <div className="flex flex-wrap gap-1">
                        {app.scopes.map((scope, i) => (
                            <span
                            key={i}
                            className="text-xs bg-muted px-2 py-1 rounded"
                            >
                            {scope}
                            </span>
                        ))}
                        </div>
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