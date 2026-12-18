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

const GuitarIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    aria-hidden="true"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.6}
    {...props}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M14.4 4.2 19.8 9.6m-7.2-3.8 5.6 5.6m-8.8 2.4a3.1 3.1 0 1 0 4.4 4.4 3.1 3.1 0 0 0-4.4-4.4Zm2.2 2.2 5.8-5.8m-8 3.6L7.2 6.8l1.4-1.4 7.2 7.2m-8.6-5.8-2.1 2.1a2.1 2.1 0 0 0 0 3l2.2 2.2"
    />
    <circle cx="13.6" cy="17.4" r=".65" fill="currentColor" stroke="none" />
  </svg>
);

const RobotIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    aria-hidden="true"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.6}
    {...props}
  >
    <rect x="4" y="8" width="16" height="10" rx="2" />
    <circle cx="9" cy="13" r="1.2" fill="currentColor" stroke="none" />
    <circle cx="15" cy="13" r="1.2" fill="currentColor" stroke="none" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <path strokeLinecap="round" d="M12 4v2" />
    <path strokeLinecap="round" d="M8 18v2" />
    <path strokeLinecap="round" d="M16 18v2" />
  </svg>
);

const ShieldCoinIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    aria-hidden="true"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.6}
    {...props}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 3.5 5 6.5v5.5c0 4.2 3.1 7.1 7 8.5 3.9-1.4 7-4.3 7-8.5V6.5L12 3.5z"
    />
    <circle cx="12" cy="12" r="3.2" />
    <path strokeLinecap="round" d="M12 9.5v1.2" />
    <path strokeLinecap="round" d="M12 13.3v1.2" />
    <path strokeLinecap="round" d="M10.3 11.2h3.4" />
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
    icon: ShieldCoinIcon,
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
