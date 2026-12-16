import { PrimaryNav } from "@/components/PrimaryNav";
import { Footer } from "@/components/Footer";
import { LiveChatProvider } from "@/components/LiveChat";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LiveChatProvider>
      <PrimaryNav />
      {children}
      <Footer />
    </LiveChatProvider>
  );
}
