
import type { Order } from "../types/order";

type MyHomeProps = {
  orders: Order[];
  onSelect: (order: Order) => void;
  highlightOrders?: boolean;
};

export default function MyHome({
  orders,
  onSelect,
  highlightOrders = false,
}: MyHomeProps) {
  const now = new Date();

  const getSaleStatus = (order: Order) => {
    const start = new Date(
      `${order.startDate}T${order.startHour}:${order.startMinute}:00`
    );

    const end = new Date(
      `${order.endDate}T${order.endHour}:${order.endMinute}:00`
    );

    // 시작 전이거나 마감된 경우
    if (now < start || now >= end) {
      return "판매마감";
    }

    return "판매중";
  };

  const formatCreatedDate = (createdAt?: string) => {
    if (!createdAt) return "작성일 없음";

    const date = new Date(createdAt);
    if (Number.isNaN(date.getTime())) return "작성일 없음";

    return date.toLocaleDateString("ko-KR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  };

  return (
    <div className="mx-auto w-full max-w-xl bg-white px-5 py-6">
      <h1 className="mb-6 text-2xl font-bold">
        내홈피
      </h1>

      <h2 className="mb-4 text-lg font-bold">
        내가 작성한 주문서 ({orders.length})
      </h2>

      {orders.length === 0 ? (
        <p className="py-10 text-center text-gray-500">
          작성한 주문서가 없습니다.
        </p>
      ) : (
        <div className="flex flex-col">
          {[...orders].reverse().map((order, index) => {
            const status = getSaleStatus(order);
            const isSelling = status === "판매중";

            return (
              <button
                key={index}
                type="button"
                onClick={() => onSelect(order)}
                className={`w-full border-b border-gray-200 px-2 py-5 text-left ${highlightOrders && isSelling
                    ? "relative z-[50] bg-white"
                    : ""
                  }`}
              >
                {/* 판매 상태 + 주문서 제목 */}
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span
                    className={`shrink-0 rounded px-2 py-1 text-xs font-bold ${isSelling
                      ? "bg-violet-700 text-white"
                      : "bg-gray-200 text-gray-600"
                      }`}
                  >
                    {status}
                  </span>

                  <h3 className="break-words text-lg font-bold">
                    {order.title || "제목 없음"}
                  </h3>
                </div>
                {/* 작성자 / 작성일 */}
                <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
                  <span>{order.author}</span>
                  <span className="text-gray-300">|</span>
                  <span>
                    {formatCreatedDate(order.createdAt)}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
