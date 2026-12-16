import Link from "next/link";
import { Chapters } from "./components/chapters";

export default function Page() {
  return (
    <main className="max-w-2xl mx-auto px-6 md:px-8 mt-12 lg:mt-16">
      <section>
        <div className="mb-12 space-y-4">
          <h1 className="text-2xl font-semibold tracking-tight leading-tight mb-4">
            Hash-Based Signatures
          </h1>
          <p>
            Learn hash-based signatures and understand how post-quantum
            signatures built from nothing but a hash function work under the
            hood.
          </p>
          <p>
            The course treats the hash function as a black box and builds up
            slowly from what it guarantees: one-time signatures, hash chains,
            Merkle trees, stateful schemes such as XMSS and LMS, few-time
            signatures, and the stateless SLH-DSA.
          </p>
          <p>
            I hope you find it useful,
            <br />
            <Link
              className="italic text-blue-600"
              href="https://x.com/conordeegan"
              target="_blank"
            >
              Conor
            </Link>
          </p>

          <section className="mb-12">
            <h2 className="text-xl font-semibold mb-6 tracking-tight">
              Chapters
            </h2>
            <Chapters />
          </section>
        </div>
      </section>
    </main>
  );
}
