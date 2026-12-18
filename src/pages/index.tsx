import Head from 'next/head';
import type { ComponentType, SVGProps } from 'react';
import type { NextPage } from 'next';

type Accent = 'teal' | 'indigo' | 'blue';

interface PathOption {
  name: string;
  description: string;
  href: string;
  accent: Accent;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

// Lucide icons (ISC licensed), stroke adjusted to 1.6 to match existing design
const GuitarIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    aria-hidden="true"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="m12.172 11.828 4.242-4.242" />
    <path d="M16.414 7.586A2 2 0 0 0 17 6.172V5a2 2 0 0 1 1.177-1.823L20.59 2.09a1 1 0 0 1 1.32 1.32l-1.088 2.412A2 2 0 0 1 19 7h-1a2 2 0 0 0-1.586.586" />
    <path d="m6 16 2 2" />
    <path d="M8.23 9.85a3 3 0 0 1 1.28-1.454 1 1 0 0 1 1.496.815 4 4 0 0 0 3.783 3.783 1 1 0 0 1 .815 1.496 3 3 0 0 1-1.454 1.28l-.92.38A2 2 0 0 0 12 18a4 4 0 0 1-4 4 6 6 0 0 1-6-6 4 4 0 0 1 4-4 2 2 0 0 0 1.85-1.23z" />
  </svg>
);

const RobotIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    aria-hidden="true"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 8V4H8" />
    <rect width="16" height="12" x="4" y="8" rx="2" />
    <path d="M2 14h2" />
    <path d="M20 14h2" />
    <path d="M15 13v2" />
    <path d="M9 13v2" />
  </svg>
);

const ShieldCheckIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    aria-hidden="true"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const accents: Record<Accent, { icon: string; line: string; hover: string }> = {
  teal: {
    icon: 'text-teal-300 bg-teal-300/10 ring-teal-300/15',
    line: 'from-transparent via-teal-300/75 to-transparent',
    hover:
      'hover:border-teal-300/45 hover:shadow-[0_0_32px_rgba(20,184,166,0.12)] hover:bg-teal-300/[0.035] focus-visible:border-teal-300/70 focus-visible:ring-teal-300/60',
  },
  indigo: {
    icon: 'text-indigo-300 bg-indigo-300/10 ring-violet-300/20',
    line: 'from-transparent via-indigo-300/75 to-transparent',
    hover:
      'hover:border-violet-300/45 hover:shadow-[0_0_32px_rgba(99,102,241,0.12)] hover:bg-indigo-300/[0.035] focus-visible:border-violet-300/70 focus-visible:ring-violet-300/60',
  },
  blue: {
    icon: 'text-blue-300 bg-blue-300/10 ring-blue-300/15',
    line: 'from-transparent via-blue-300/75 to-transparent',
    hover:
      'hover:border-blue-300/45 hover:shadow-[0_0_32px_rgba(96,165,250,0.12)] hover:bg-blue-300/[0.035] focus-visible:border-blue-300/70 focus-visible:ring-blue-300/60',
  },
};

const paths: PathOption[] = [
  {
    name: 'Music',
    description: 'Guitar, sessions & projects',
    href: 'https://music.patrickseeman.com',
    accent: 'teal',
    icon: GuitarIcon,
  },
  {
    name: 'AI',
    description: 'Custom agents, automation & production systems',
    href: 'https://ai.patrickseeman.com',
    accent: 'blue',
    icon: RobotIcon,
  },
  {
    name: 'Web3',
    description: 'Smart contracts, DeFi & audits',
    href: 'https://web3.patrickseeman.com',
    accent: 'indigo',
    icon: ShieldCheckIcon,
  },
];

const Home: NextPage = () => {
  return (
    <>
      <Head>
        <title>Patrick Seeman</title>
        <meta
          name="description"
          content="Patrick Seeman — Music, AI and Web3. Choose a path."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Patrick Seeman" />
        <meta
          property="og:description"
          content="Choose a path — Music, AI or Web3."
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

      <main className="landing-atmosphere flex min-h-screen flex-col items-center justify-center px-6 py-16">
        <div className="-translate-y-5 w-full max-w-5xl text-center">
          <h1 className="text-5xl font-semibold tracking-[-0.045em] text-white sm:text-7xl">
            Patrick Seeman
          </h1>
          <p className="path-prompt mt-4 text-lg">Choose a path</p>

          <div className="path-grid mt-14 gap-6 text-left">
            {paths.map(({ name, description, href, accent, icon: Icon }) => (
              <a
                key={name}
                href={href}
                className={`group relative flex flex-col rounded-2xl border border-zinc-800/90 bg-zinc-950/60 p-6 pb-4 transition-[transform,border-color,background-color,box-shadow] duration-500 ease-in-out hover:-translate-y-1 hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a] motion-reduce:transition-none ${accents[accent].hover}`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-5 top-0 h-px rounded-full bg-gradient-to-r ${accents[accent].line}`}
                />
                <div className="flex items-start gap-4">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ${accents[accent].icon}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 pt-0.5">
                    <h2 className="text-2xl font-medium text-white">{name}</h2>
                    <p className="mt-2 text-sm text-zinc-400">{description}</p>
                  </div>
                </div>
                <span className="mt-auto inline-flex items-center self-end pt-6 text-sm font-medium text-zinc-300 transition-colors group-hover:text-white">
                  Continue
                  <svg
                    aria-hidden="true"
                    className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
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
