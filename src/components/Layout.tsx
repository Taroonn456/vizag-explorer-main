
import { ReactNode } from "react";
import Navbar from "./Navbar";
import Chatbot from "./Chatbot";
import { Footer } from "./Footer";
import { Toaster } from "./ui/toaster";
import { useAuth } from "@/contexts/AuthContext";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const { currentUser } = useAuth();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      {currentUser && <Chatbot />}
      <Toaster />
    </div>
  );
};

export default Layout;
