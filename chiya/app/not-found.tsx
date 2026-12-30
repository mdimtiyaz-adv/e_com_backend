import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="not-found">
        <div className="code">404</div>
        <h1>This cup is empty.</h1>
        <p>The page you&apos;re looking for doesn&apos;t exist — but the coffee does.</p>
        <Link href="/" className="btn btn-primary">
          Back to Home
        </Link>
      </main>
      <Footer />
    </>
  );
}
