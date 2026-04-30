import "./globals.css";
import Sidebar from "@/components/layout/sidebar";
import Topbar from "@/components/layout/topbar";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-muted/40">
        <div className="flex min-h-screen">

          <Sidebar />

          <div className="flex flex-col flex-1">
            <Topbar />

            <main className="p-6">
              {children}
            </main>
          </div>

        </div>
      </body>
    </html>
  );
}