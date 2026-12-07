import type { ReactNode } from "react";
import Header from "./Header";

type GameLayoutProps = {
  children: ReactNode;
  interactionPanel: ReactNode;
  bottomNavigation?: ReactNode;
};

export default function GameLayout({
  children,
  interactionPanel,
  bottomNavigation,
}: GameLayoutProps) {
  return (
    <div className="min-h-screen bg-[#f7f9ff] text-[#171c22]">
      {/* Header */}
      <Header />
      {/* Main */}
      <main className="mx-auto w-full max-w-7xl px-4 pt-14 sm:px-8">
        {children}

        <div className="absolute left-[calc(50%+18rem+24px)] top-20">
          {interactionPanel}
        </div>
      </main>

      {bottomNavigation}
    </div>
  );
}