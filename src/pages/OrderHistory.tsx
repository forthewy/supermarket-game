import type { Purchase } from "../types/purchase";

type OrderHistoryProps = {
  purchases: Purchase[];
  onSelect: (purchase: Purchase) => void;
};

export default function OrderHistory({
  purchases,
  onSelect,
}: OrderHistoryProps) {
      const pendingCount = purchases.filter(
    (purchase) => purchase.status === "pending"
  ).length;

  const completedCount = purchases.filter(
    (purchase) => purchase.status === "completed"
  ).length;

  return (
    <div className="mx-auto w-full max-w-xl bg-white px-5 py-6">
      <h1 className="mb-6 text-2xl font-bold">
        주문조회
      </h1>

      {/* 주문 현황 */}
      <div className="mb-6 grid grid-cols-3 gap-2">
        총금액 : 000 원
      <h2 className="mb-4 text-lg font-bold">
        전체 주문 ({purchases.length}건)
      </h2>
      </div>


      {purchases.length === 0 ? (
        <p className="py-10 text-center text-gray-500">
          들어온 주문이 없습니다.
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          {[...purchases].reverse().map((purchase) => (
            <button
              key={purchase.id}
              type="button"
              onClick={() => onSelect(purchase)}
              className="w-full rounded-lg border border-gray-200 p-4 text-left"
            >
              <div className="mb-4 flex items-center justify-between">
                <span
                  className={`rounded px-2 py-1 text-xs font-bold ${
                    purchase.status === "pending"
                      ? "bg-orange-100 text-orange-600"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {purchase.status === "pending"
                    ? "신규 주문"
                    : "처리 완료"}
                </span>

                <span className="text-xs text-gray-500">
                  {new Date(purchase.createdAt)
                    .toLocaleDateString("ko-KR")}
                </span>
              </div>

              {purchase.products.map((product) => (
                <div
                  key={product.productId}
                  className="mb-3"
                >
                  <p className="text-lg font-bold">
                    {product.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    수량: {product.quantity}개
                  </p>
                </div>
              ))}

              <p className="mb-3 text-sm">
                주문자: {purchase.buyerName}
              </p>

              <div className="flex justify-between border-t pt-4">
                <span>총 주문금액</span>
                <span className="font-bold">
                  {purchase.totalAmount.toLocaleString()}원
                </span>
              </div>

              <div className="mt-4 rounded-lg bg-primary py-3 text-center font-bold text-white">
                주문 상세보기
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}