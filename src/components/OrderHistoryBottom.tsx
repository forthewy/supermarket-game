export default function OrderHistoryBottom() {

    const actions = [
        "엑셀다운로드",
        "총 금액",
        "운송장 업로드",
    ];
    return (
        <div
            aria-label="주문조회 기능"
            className="relative w-full shrink-0 bg-[#f7f9ff]/95"
        >
            <div className="flex w-full items-center justify-between">
                {actions.map((action) => (
                    <button
                        key={action}
                        type="button"
                        className="
                            relative flex h-20 flex-1 items-center justify-center
                            border border-[#dee3eb] bg-[#e4e8f0]
                            text-center text-xl font-extrabold shadow-md
                            sm:text-2xl
                            "
                    >
                        {action}
                    </button>
                ))}
            </div>
        </div>
    );
}