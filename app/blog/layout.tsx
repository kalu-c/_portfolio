import NavBar from "@/components/NavBar";
import type { Metadata } from "next";
import { Instrument_Serif } from "next/font/google";
import Link from "next/link";
import styles from "./blog.module.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-blog-display",
});

export const metadata: Metadata = {
  title: "Blog — KALU",
  description: "Notes on design, development, and building thoughtful digital products.",
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${instrumentSerif.variable} ${styles.page}`}>
      <NavBar />
      <main>{children}</main>
      <footer className={styles.footer}>
        <div>
          <Link href="/">Kalu</Link>
          <nav aria-label="Footer">
            <Link href="/#projects">Projects</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
