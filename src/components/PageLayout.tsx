import { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const PageLayout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen bg-background text-foreground flex flex-col">
    <Header />
    <main className="flex-1 pt-16">{children}</main>
    <Footer />
  </div>
);

export default PageLayout;
