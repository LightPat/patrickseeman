import Head from 'next/head';
import type { NextPage } from 'next';

interface PathOption {
  name: string;
  description: string;
  href: string;
  accent: string;
}

const paths: PathOption[] = [
  {
    name: 'Music',
    description: 'Guitar, sessions & projects',
    href: 'https://music.patrickseeman.com',
    accent: 'from-teal-500 to-cyan-500',
  },
  {
    name: 'Web3',
    description: 'Smart contracts, DeFi & audits',
    href: 'https://web3.patrickseeman.com',
    accent: 'from-indigo-500 to-violet-500',
  },
  // Easy to extend later:
  // {
  //   name: 'AI',
  //   description: 'Coming soon',
  //   href: 'https://ai.patrickseeman.com',
  //   accent: 'from-blue-500 to-indigo-500',
  // },
];

const Home: NextPage = () => {
  return (
    <>
      <Head>
        <title>Patrick Seeman</title>
        <meta
          name="description"
          content="Patrick Seeman — Music and Web3. Choose a path."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Patrick Seeman" />
        <meta
          property="og:description"
          content="Choose a path — Music or Web3."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://patrickseeman.com" />
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#0a0a0a" />
      </Head>

      <main className="min-h-screen flex flex-col items-center justify-center px-6 py-16">
        <div className="w-full max-w-3xl text-center">
          <h1 className="text-5xl sm:text-6xl font-semibold tracking-tight text-white">
            Patrick Seeman
          </h1>
          <p className="mt-4 text-lg text-zinc-400">Choose a path</p>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {paths.map((path) => (
              <a
                key={path.name}
                href={path.href}
                className="group relative block overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/60 p-8 text-left transition-all hover:border-zinc-600 hover:bg-zinc-900/80 focus:outline-none focus:ring-2 focus:ring-zinc-500"
              >
                <div
                  className={`absolute -top-px inset-x-0 h-1.5 rounded-t-2xl bg-gradient-to-r ${path.accent} opacity-80 group-hover:opacity-100`}
                />
                <h2 className="text-2xl font-medium text-white">{path.name}</h2>
                <p className="mt-2 text-sm text-zinc-400">{path.description}</p>
                <span className="mt-6 inline-flex items-center text-sm font-medium text-zinc-300 group-hover:text-white">
                  Continue
                  <svg
                    className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </span>
              </a>
            ))}
          </div>
        </div>
      </main>
    </>
  );
};

export default Home;
