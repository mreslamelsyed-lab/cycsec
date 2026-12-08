import { GameClient } from '@/components/game/game-client';

export const metadata = { title: 'Security Game', description: 'CYSECX Cyber Challenge — test your cybersecurity awareness.' };

export default function GamePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="text-center">
        <p className="text-sm text-green-secondary font-mono">CYSECX: CYBER CHALLENGE</p>
        <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">Think Before You Click.</h1>
        <p className="mt-3 text-fg-secondary max-w-2xl mx-auto">
          Five levels of realistic cybersecurity scenarios. Learn to spot phishing, social engineering, and digital threats.
        </p>
      </header>
      <div className="mt-12"><GameClient /></div>
    </div>
  );
}