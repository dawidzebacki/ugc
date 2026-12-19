import "@fontsource-variable/archivo/standard.css";
import "@fontsource-variable/geist-mono";
import "../globals.css";
import { SiteShell } from "@/components/SiteShell";
import { homeMetadata } from "@/lib/metadata";

export const metadata = homeMetadata("en");

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteShell lang="en">{children}</SiteShell>
      </body>
    </html>
  );
}
