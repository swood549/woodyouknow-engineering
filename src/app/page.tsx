import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-white px-8 py-20 text-slate-900">
      <div className="mx-auto max-w-5xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-slate-500">
          Wood You Know Engineering
        </p>

        <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">
          Beyond the Code.
        </h1>

        <p className="mt-8 max-w-2xl text-xl leading-8 text-slate-600">
          Lessons from building software, products, teams,
          and reliable engineering organizations.
        </p>

        <p className="mt-12 text-sm text-slate-500">
          By Scott Wood
        </p>
      </div>
    </main>
  );
}