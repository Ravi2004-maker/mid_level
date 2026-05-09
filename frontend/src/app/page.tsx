import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-8">
      <div className="max-w-4xl text-center space-y-8">
        <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 text-transparent bg-clip-text">
          Master AI & Backend Engineering
        </h1>
        <p className="text-xl text-slate-300">
          The complete, immersive platform to take you from absolute beginner to production-ready AI Architect.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          <Link href="/modules/dsa/arrays" className="p-6 border border-slate-800 rounded-xl hover:bg-slate-900 transition text-left space-y-3">
            <h2 className="text-2xl font-semibold text-blue-400">DSA: Arrays & Memory</h2>
            <p className="text-slate-400">Master contiguous memory allocation, Big O complexity, and Two-Pointer patterns.</p>
          </Link>

          <Link href="/modules/ai/embeddings" className="p-6 border border-slate-800 rounded-xl hover:bg-slate-900 transition text-left space-y-3">
            <h2 className="text-2xl font-semibold text-purple-400">AI: Vector Embeddings</h2>
            <p className="text-slate-400">Learn how machines understand meaning mathematically using Transformer models.</p>
          </Link>

          <div className="p-6 border border-slate-800 rounded-xl opacity-50 cursor-not-allowed text-left space-y-3">
            <h2 className="text-2xl font-semibold text-green-400">Backend: Node & Postgres</h2>
            <p className="text-slate-400">Build secure, scalable REST APIs. (Coming soon)</p>
          </div>

          <div className="p-6 border border-slate-800 rounded-xl opacity-50 cursor-not-allowed text-left space-y-3">
            <h2 className="text-2xl font-semibold text-red-400">System Design</h2>
            <p className="text-slate-400">Architect Netflix, Uber, and YouTube at scale. (Coming soon)</p>
          </div>
        </div>
      </div>
    </main>
  );
}
