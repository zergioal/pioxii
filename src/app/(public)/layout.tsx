import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PublicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-dvh flex flex-col">
      <Navbar />

      <main className="flex-1">
        <div className="container-pio py-8">
          <div className="card p-5 md:p-8">{children}</div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
