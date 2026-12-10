import type { ReactNode } from "react";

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
    <div className="min-h-dvh bg-[#f7f9ff] text-[#171c22]">
      <main className="
        relative mx-auto grid w-full max-w-[1024px]
        grid-cols-[minmax(0,576px)_minmax(0,400px)]
        items-start gap-4 px-4 py-4
        xl:left-16
        2xl:left-24
      ">
        {/* 중앙 카드 + 하단 메뉴 */}
        <div className="flex min-w-0 flex-col">

          {/* 중앙 카드 */}
          <div className="h-[calc(100dvh-100px)] min-h-0 overflow-y-auto">
            {children}
          </div>

          {/* 하단 메뉴 */}
          {bottomNavigation}

        </div>

        {/* 인터랙션 패널 */}
        <div className="h-[calc(100dvh-100px)] min-h-0 min-w-0">
          {interactionPanel}
        </div>

      </main>

    </div>
  );
}