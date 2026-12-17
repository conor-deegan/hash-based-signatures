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
            In this course we&apos;ll build digital signature schemes using
            only cryptographic hash functions.
          </p>
          <p>
            We&apos;ll start with a brief overview of hash-based signatures
            and look at the properties of cryptographic hash functions that
            make them possible.
          </p>
          <p>
            We&apos;ll then look at Lamport and Winternitz signatures. These
            are one-time signature schemes, which means we can only safely
            sign one message with each key.
          </p>
          <p>
            From there we&apos;ll use Merkle trees to verify many signatures
            with a single public key. We&apos;ll see how stateful schemes
            such as XMSS and LMS keep track of which one-time keys
            they&apos;ve used.
          </p>
          <p>
            Finally, we&apos;ll look at how to build a stateless signature
            scheme like SLH-DSA, where the signer doesn&apos;t need to keep
            that record.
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
