import type { Mission } from "../data/missions";

type BottomNavigationProps = {
    isLoggedIn: boolean;
    mission: Mission;
    showHint: boolean;
    onMenuClick: (menu: string) => void;
};

function BottomNavigation({
    isLoggedIn,
    mission,
    showHint,
    onMenuClick,
}: BottomNavigationProps) {
    const menus = isLoggedIn
        ? ["검색", "주문조회", "홈", "글쓰기", "로그아웃"]
        : ["검색", "주문조회", "홈", "회원가입", "로그인"];

    return (
        <nav
            aria-label="하단 메뉴"
            className="relative w-full shrink-0 bg-[#f7f9ff]/95"
        >
            <div className="flex w-full items-center justify-between">
                {menus.map((menu) => {
                    const isTarget =
                        showHint &&
                        ((mission === "login" && menu === "로그인") ||
                            (mission === "write" && menu === "글쓰기"));

                    return (
                        <button
                            key={menu}
                            type="button"
                            onClick={() => onMenuClick(menu)}
                            className={`
                                    relative flex h-20 flex-1 items-center justify-center
                                    border text-center text-xl font-extrabold shadow-md
                                    sm:text-2xl
                                    ${isTarget
                                    ? "z-[70] border-red-600 bg-white motion-safe:animate-hint"
                                    : "border-[#dee3eb] bg-[#e4e8f0]"
                                }
            `}
                        >
                            {menu}
                        </button>
                    );
                })}
            </div>
        </nav>
    );
}

export default BottomNavigation;