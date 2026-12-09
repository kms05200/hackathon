import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-6 py-16">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Hackathon Starter</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Next.js · TypeScript · Tailwind CSS · Prisma (SQLite)
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Posts (DB 연결 확인)</h2>
        <Suspense fallback={<p className="text-zinc-500">불러오는 중…</p>}>
          <PostList />
        </Suspense>
      </section>
    </main>
  );
}

async function PostList() {
  // better-sqlite3는 동기 드라이버라, 요청 시점에 쿼리하도록 connection()을 먼저 호출합니다.
  await connection();
  const posts = await prisma.post.findMany({
    include: { author: true },
    orderBy: { createdAt: "desc" },
  });

  if (posts.length === 0) {
    return (
      <p className="text-zinc-500">
        게시글이 없습니다. <code className="font-mono">npm run db:seed</code>로 샘플 데이터를 넣어보세요.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-zinc-200 rounded-lg border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
      {posts.map((post) => (
        <li key={post.id} className="flex items-center justify-between px-4 py-3">
          <div>
            <p className="font-medium">{post.title}</p>
            <p className="text-sm text-zinc-500">{post.author.name ?? post.author.email}</p>
          </div>
          <span
            className={`rounded-full px-2 py-0.5 text-xs ${
              post.published
                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300"
                : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
            }`}
          >
            {post.published ? "Published" : "Draft"}
          </span>
        </li>
      ))}
    </ul>
  );
}
