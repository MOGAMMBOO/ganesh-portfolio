import Navigation from './components/Navigation';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="pt-24 px-8">
        <section className="text-center mt-20">
          <h1 className="text-5xl font-bold">👋 Hi, I'm Ganesh Choudhary</h1>
          <p className="mt-4 text-xl text-gray-300">A B.Tech student at Shah & Anchor Kutchhi Engineering College in Electronics and Computer Science Engineering with honors in Data Science.</p>
          <p className="mt-2 text-lg text-gray-400">I'm passionate about VLSI design, Artificial Intelligence, and Development, combining hardware and software to build smart, automated systems.</p>
          
          <div className="mt-8 flex justify-center space-x-4">
            <Link href="/about" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors">
              Learn More About Me
            </Link>
            <Link href="/projects" className="px-6 py-3 border border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-white rounded-lg transition-colors">
              View My Projects
            </Link>
          </div>
        </section>

        <section className="mt-20 text-center">
          <h2 className="text-3xl font-semibold mb-4">Contact</h2>
          <div className="space-y-2">
            <a href="mailto:ganesh123rup@gmail.com" className="block text-gray-300 underline text-lg">ganesh123rup@gmail.com</a>
            <a href="tel:+918591550184" className="block text-gray-300 underline text-lg">+91 8591550184</a>
          </div>
          <div className="mt-4 flex justify-center items-center space-x-6">
            <a href="https://github.com/MOGAMMBOO" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 underline hover:text-blue-400">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              <span>GitHub</span>
            </a>
            <a href="https://www.linkedin.com/in/ganesh-choudhary-10943925b" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-400">LinkedIn</a>
          </div>
        </section>
      </main>
    </div>
  );
}