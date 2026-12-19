import "@fontsource-variable/archivo/standard.css";
import "@fontsource-variable/geist-mono";
import "../globals.css";
import { SiteShell } from "@/components/SiteShell";
import { homeMetadata } from "@/lib/metadata";

export const metadata = homeMetadata("pl");

export default function PlLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body>
        <SiteShell lang="pl">{children}</SiteShell>
      </body>
    </html>
  );
}
