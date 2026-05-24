import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section>
          <h1>
            Build beautiful digital experiences with PixelNexa
          </h1>
          <p>
            PixelNexa helps brands design, build, and launch modern websites,
            apps, and digital products.
          </p>
        </section>
      </main>
    </>

  );
}
