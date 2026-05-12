import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black">
      <Link 
        href="/assessment" 
        className="text-2xl font-light text-white hover:text-cyan-400 transition-all underline underline-offset-8"
      >
        Click here to watch simple animation
      </Link>
    </main>
  );
}