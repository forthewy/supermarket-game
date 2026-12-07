import { UserRound } from "lucide-react";

function Header() {
  return (
    <header className="fixed top-0 z-50 w-full bg-[#f7f9ff]/90 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-8">
        {/* 게임 제목 */}
        <div className="flex items-center gap-2">
          <span className="text-base font-bold tracking-tight text-[#006c48]">
            설명 웹 게임
          </span>
        </div>

        {/* 게임 시간 및 프로필 */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 rounded bg-[#eaeef6] px-2 py-1 text-xs font-bold">
            <span className="text-[#895100]">DAY 01</span>
            <span>09:00</span>
          </div>

          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#006c48]">
            <UserRound size={18} className="text-white" />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;