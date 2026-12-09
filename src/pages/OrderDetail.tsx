
import { useState } from "react";
import {
  UserRound,
  Share2,
  EllipsisVertical,
  Minus,
  Plus,
  CalendarClock,
} from "lucide-react";
import type { Order } from "../types/order";

type OrderDetailProps = {
  order: Order;
  onBack: () => void;
  onEdit: () => void;
  onOrder?: (quantities: Record<number, number>) => void;
  initialQuantities?: Record<number, number>;
};

export default function OrderDetail({
  order,
  onBack,
  onEdit,
  onOrder,
  initialQuantities = {},
}: OrderDetailProps) {
const [showMenu, setShowMenu] = useState(false);

  // 구매자가 선택한 수량 (판매 가능 수량과 별도)
  const [selectedQuantities, setSelectedQuantities] = useState<
    Record<number, number>
  >(initialQuantities);

  const formatPrice = (value: string) =>
    Number(value || 0).toLocaleString("ko-KR");

  const createdAt = order.createdAt
    ? new Date(order.createdAt).toLocaleString("ko-KR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    })
    : "작성 일시 없음";

  const deadline =
    `${order.endDate} ${order.endHour}:${order.endMinute}`;

  const changeQuantity = (
    id: number,
    change: number,
    maxQuantity: number
  ) => {
    setSelectedQuantities((prev) => {
      const current = prev[id] ?? 0;
      const next = Math.max(
        0,
        Math.min(maxQuantity, current + change)
      );

      return { ...prev, [id]: next };
    });
  };

  return (
    <div className="mx-auto w-full max-w-xl bg-white pb-12">
      {/* 상단 작성자 정보 */}
      <div className="px-5 pt-6 pb-5">
        <p className="mb-3 text-lg font-bold text-orange-500">
          {order.category}
        </p>

        {/* 주문서 제목 */}
        <h1 className="mb-5 break-words text-2xl font-bold">
          {order.title || "제목 없음"}
        </h1>

        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gray-200">
            <UserRound
              size={27}
              className="text-gray-500"
            />
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-base font-bold">
              {order.author}
            </p>
            <p className="mt-1 text-xs text-gray-500">
              {createdAt}
            </p>
          </div>

          <button
            type="button"
            aria-label="공유"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-100"
          >
            <Share2 size={20} />
          </button>

          <div className="relative shrink-0">
            <button
              type="button"
              aria-label="더보기"
              aria-expanded={showMenu}
              onClick={() => setShowMenu((prev) => !prev)}
              className="flex h-10 w-8 items-center justify-center"
            >
              <EllipsisVertical size={23} />
            </button>

            {showMenu && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowMenu(false)}
                />

                <div className="absolute right-0 top-full z-50 mt-2 w-36 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg">
                  <button
                    type="button"
                    onClick={() => {
                      setShowMenu(false);
                      onEdit();
                    }}
                    className="w-full px-5 py-4 text-left text-base font-medium hover:bg-gray-100"
                  >
                    수정하기
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200" />

      {/* 주문서 본문 */}
      <section className="px-5 py-6">
        <div className="min-h-32 whitespace-pre-wrap break-words text-base leading-7">
          {order.content}
        </div>
      </section>

      <div className="border-t border-gray-200" />

      {/* 마감일시 */}
      <section className="px-5 py-6">
        <h2 className="mb-4 text-xl font-bold">
          주문 마감일시
        </h2>

        <div className="flex items-center gap-3 bg-gray-100 p-4">
          <CalendarClock
            size={22}
            className="text-gray-600"
          />
          <span className="font-bold">
            {deadline}
          </span>
        </div>
      </section>

      <div className="border-t border-gray-200" />

      {/* 상품 선택 */}
      <section className="px-5 py-6">
        <h2 className="mb-5 text-xl font-bold">
          상품 선택
        </h2>

        <div className="flex flex-col gap-4">
          {order.products.map((product) => {
            const quantity =
              selectedQuantities[product.id] ?? 0;
            const maxQuantity = Math.max(
              0,
              Number(product.quantity) || 0
            );

            return (
              <div
                key={product.id}
                className="border border-gray-200 p-4"
              >
                <p className="mb-3 break-words text-lg font-bold">
                  {product.name || "상품명 없음"}
                </p>

                <p className="mb-4 text-base font-bold">
                  {formatPrice(product.price)}원
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    남은 수량 {formatPrice(product.quantity)}개
                  </span>

                  <div className="flex items-center border border-gray-300">
                    <button
                      type="button"
                      aria-label={`${product.name} 수량 감소`}
                      disabled={quantity === 0}
                      onClick={() =>
                        changeQuantity(
                          product.id,
                          -1,
                          maxQuantity
                        )
                      }
                      className="flex h-10 w-10 items-center justify-center disabled:opacity-30"
                    >
                      <Minus size={18} />
                    </button>

                    <span className="w-12 text-center font-bold">
                      {quantity}
                    </span>

                    <button
                      type="button"
                      aria-label={`${product.name} 수량 증가`}
                      disabled={quantity >= maxQuantity}
                      onClick={() =>
                        changeQuantity(
                          product.id,
                          1,
                          maxQuantity
                        )
                      }
                      className="flex h-10 w-10 items-center justify-center disabled:opacity-30"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <div className="px-5 pt-4 pb-24">
        <button
          type="button"
          onClick={onBack}
          className="h-14 w-full rounded-full bg-gray-200 text-lg font-bold"
        >
          목록으로
        </button>
      </div>

      {/* 화면 하단 중앙 고정 주문 버튼 */}
      <div className="pointer-events-none fixed bottom-0 left-0 z-[80] flex w-full justify-center">
        <button
          type="button"
          onClick={() => {
            const hasSelectedProduct = Object.values(
              selectedQuantities
            ).some((quantity) => quantity > 0);

            if (!hasSelectedProduct) {
              alert("주문할 상품의 수량을 선택해주세요.");
              return;
            }

            onOrder?.(selectedQuantities);
          }}
          className="pointer-events-auto flex h-20 w-64 items-center justify-center bg-orange-500 text-xl font-extrabold text-white shadow-lg"
          style={{
            clipPath: "polygon(15% 0, 85% 0, 100% 100%, 0 100%)",
          }}
        >
          주문하기
        </button>
      </div>
    </div>
  );
}
