import Link from 'next/link';

export default function EmbeddingsPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <Link href="/" className="text-purple-400 hover:underline mb-8 block">&larr; Back to Home</Link>
        <h1 className="text-4xl font-bold border-b border-slate-800 pb-4">Mastering Vector Embeddings and Semantic Representation</h1>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-purple-300">Beginner Explanation</h2>
          <p className="text-slate-300 leading-relaxed">
            Imagine you have to organize a library. You could put books in alphabetical order (keyword matching), but if someone asks for "a book about brave knights", looking up "brave knights" alphabetically won't help. What if every book had GPS coordinates in a "concept space"? Books about medieval fantasy would all be clustered closely together. Embeddings give words and sentences these "GPS coordinates" so computers can understand meaning.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-purple-300">Step-by-Step Flow (Generating an Embedding)</h2>
          <div className="bg-slate-900 p-6 rounded-xl font-mono text-sm space-y-2">
            <p>1. User submits a search query: "How to reverse an array".</p>
            <p>2. Backend sends query to OpenAI Embeddings API.</p>
            <p>3. API returns [0.1, -0.2, 0.5, ...].</p>
            <p>4. Backend sends this vector to a Vector DB (like PgVector).</p>
            <p>5. Vector DB performs a Cosine Similarity search and returns the top 3 closest documents.</p>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-purple-300">Interactive Quiz</h2>
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <p className="font-medium mb-4">Which distance metric is most commonly used for normalized embeddings?</p>
            <div className="space-y-2">
              <button className="w-full text-left p-3 rounded bg-slate-900 hover:bg-slate-700 transition">A) Manhattan Distance</button>
              <button className="w-full text-left p-3 rounded bg-slate-900 hover:bg-slate-700 transition border border-green-500">B) Cosine Similarity (Correct!)</button>
              <button className="w-full text-left p-3 rounded bg-slate-900 hover:bg-slate-700 transition">C) Jaccard Index</button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
