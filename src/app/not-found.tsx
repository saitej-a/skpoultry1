import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-ink text-paper">
      <div className="shell py-32">
        <p className="label text-paper/45">404</p>
        <h1 className="display mt-4 max-w-[14ch] text-paper">
          That page is not on the floor.
        </h1>
        <p className="mt-6 max-w-lg text-paper/60">
          The link may be old, or the product may have moved into a different
          category.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/products" className="btn btn-solid">
            Browse the range
          </Link>
          <Link href="/" className="btn btn-ghost-light">
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
