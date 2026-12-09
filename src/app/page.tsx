export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6 px-6 py-16">
      <h1 className="text-4xl font-bold tracking-tight">Hackathon Starter</h1>
      <p className="text-lg text-zinc-600 dark:text-zinc-400">
        Next.js · TypeScript · Tailwind CSS
      </p>
      <p className="text-zinc-500">
        <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-sm dark:bg-zinc-800">
          src/app/page.tsx
        </code>
        를 수정해서 시작하세요.
      </p>
    </main>
  );
}
