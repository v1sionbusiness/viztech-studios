import type { Metadata } from "next";

import { AdminDashboard } from "@/components/site/admin-client";
import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";

// The admin area is unlisted: no index, no archive, no Open Graph preview.
export const metadata: Metadata = {
  title: "Studio admin — Viztech Studios",
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <AdminDashboard />
      </main>
      <Footer />
    </div>
  );
}
