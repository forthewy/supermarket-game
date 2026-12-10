type HomeProps = {
  highlightMyHome: boolean;
  onMyHomeClick: () => void;
};

export default function Home({
  highlightMyHome,
  onMyHomeClick,
}: HomeProps) {
  return (
    <div className="relative flex h-full min-h-0 w-full justify-center">

      <div className="pointer-events-none absolute -top-10 left-1/2 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-[#73fbbc]/20 blur-3xl" />

      <div className="flex h-full min-h-0 w-full max-w-xl flex-col overflow-hidden rounded-xl border border-[#dee3eb] shadow-xl">

        {/* 상단 영역 */}
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-white p-4">
          <div className="flex flex-wrap justify-end gap-2">
            <button
              type="button"
              onClick={onMyHomeClick}
              className={`rounded-md bg-teal-600 px-4 py-2 text-sm font-bold text-white ${
                highlightMyHome
                  ? "relative z-[70] ring-4 ring-red-600"
                  : ""
              }`}
            >
              내홈피 바로가기
            </button>

            <button
              type="button"
              className="rounded-md bg-lime-400 px-4 py-2 text-sm font-bold text-gray-900"
            >
              링크1
            </button>

            <button
              type="button"
              className="rounded-md bg-orange-500 px-4 py-2 text-sm font-bold text-white"
            >
              링크2
            </button>
          </div>
        </div>

        {/* 구분선 */}
        <div className="h-1 w-full shrink-0 bg-primary" />

        {/* 하단 영역 */}
        <div className="min-h-0 flex-1 bg-[#e4e8f0]" />

      </div>
    </div>
  );
}