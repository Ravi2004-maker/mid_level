import Link from 'next/link';

export default function ArraysPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <Link href="/" className="text-blue-400 hover:underline mb-8 block">&larr; Back to Home</Link>
        <h1 className="text-4xl font-bold border-b border-slate-800 pb-4">Mastering Arrays for Software Engineering Interviews</h1>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-blue-300">Beginner Explanation</h2>
          <p className="text-slate-300 leading-relaxed">
            An array is like a row of mailboxes at a post office. Each mailbox has a number (an index), and inside, it holds a package (a value). Because the mailboxes are right next to each other, if you know the number of the first mailbox, you can easily find the 5th one just by walking 4 steps down.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-blue-300">Internal Working</h2>
          <div className="bg-slate-900 p-6 rounded-xl font-mono text-sm">
            <p>1. The compiler asks the OS for 5 * 4 bytes (20 bytes) of contiguous memory.</p>
            <p>2. The OS provides a starting memory address, e.g., 0x1000.</p>
            <p>3. arr[3] is located at 0x1000 + (3 * 4) = 0x1012.</p>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-blue-300">Interactive Quiz</h2>
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <p className="font-medium mb-4">What is the worst-case time complexity of inserting an element at the beginning of an array?</p>
            <div className="space-y-2">
              <button className="w-full text-left p-3 rounded bg-slate-900 hover:bg-slate-700 transition">A) O(1)</button>
              <button className="w-full text-left p-3 rounded bg-slate-900 hover:bg-slate-700 transition">B) O(log N)</button>
              <button className="w-full text-left p-3 rounded bg-slate-900 hover:bg-slate-700 transition border border-green-500">C) O(N) (Correct!)</button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
