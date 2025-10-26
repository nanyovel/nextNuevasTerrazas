import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screendark:bg-black sm:items-start h-9 bg-amber-400">
      <span className="text-2xl text-blue-600">Hola mundo</span>
      <Link href={"/about"}>About Page</Link>
    </main>
  );
}
