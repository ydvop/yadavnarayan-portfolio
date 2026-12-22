import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell not-found">
      <h1 className="display">This page isn&rsquo;t here.</h1>
      <p>
        <Link className="link" href="/">
          Go to the homepage
        </Link>
      </p>
    </section>
  );
}
