import NavBar from "@/components/NavBar";
import Footer from "@/components/sections/footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog — KALU",
  description: "Notes on design, development, and building thoughtful digital products.",
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NavBar />
      <main className="px-3 md:px-[50px] xl:px-[180px]">{children}</main>
      <Footer />
    </>
  );
}
