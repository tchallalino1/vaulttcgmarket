import { AnnouncementBar } from "@/components/navigation/announcement-bar";
import { Header } from "@/components/navigation/header";
import { Navigation } from "@/components/navigation/navigation";
import { Footer } from "@/components/layout/footer";

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <AnnouncementBar />
      <Header />
      <Navigation />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
