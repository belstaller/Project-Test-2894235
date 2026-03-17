export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-center font-mono text-sm">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Welcome to testing different user same machine
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Built with Next.js, TypeScript, and Tailwind CSS
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-500 transition-colors">
              <h2 className="text-2xl font-semibold mb-2">Next.js 14</h2>
              <p className="text-gray-600 dark:text-gray-400">
                The React framework for production with App Router
              </p>
            </div>
            
            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-500 transition-colors">
              <h2 className="text-2xl font-semibold mb-2">TypeScript</h2>
              <p className="text-gray-600 dark:text-gray-400">
                Type-safe development with enhanced IDE support
              </p>
            </div>
            
            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-500 transition-colors">
              <h2 className="text-2xl font-semibold mb-2">Tailwind CSS</h2>
              <p className="text-gray-600 dark:text-gray-400">
                Utility-first CSS for rapid UI development
              </p>
            </div>
          </div>

          <div className="mt-12">
            <a
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Get Started
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
