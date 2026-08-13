import { AnnouncementBar } from "@/components/navigation/announcement-bar";
import { Footer } from "@/components/layout/footer";

interface HomepageLayoutProps {
  children: React.ReactNode;
}

export function HomepageLayout({ children }: HomepageLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <AnnouncementBar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
