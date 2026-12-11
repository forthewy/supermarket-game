import type { Purchase } from "../types/purchase";
import { Plus } from "lucide-react";
import { useState } from "react";

type OrderHistoryProps = {
  purchases: Purchase[];
  onSelect: (purchase: Purchase) => void;
  onStatusChange: (
    purchaseId: Purchase["id"],
    status: Purchase["status"]
  ) => void;
};

export default function OrderHistory({
  purchases,
  onSelect,
  onStatusChange,
}: OrderHistoryProps) {

  const [showTrackingModal, setShowTrackingModal] = useState(false);

  return (

    <div className="mx-auto w-full max-w-xl bg-white px-5 py-6">
      <h1 className="mb-6 text-2xl font-bold">
        주문조회
      </h1>

      {/* 주문 검색 및 필터 */}
      <div className="mb-4 flex w-full items-center gap-2 bg-[#e4e8f0] p-2">
        <select
          aria-label="주문 상태 필터"
          className="rounded border border-gray-300 bg-white px-3 py-2 text-sm"
          defaultValue=""
        >
          <option value="">상태</option>
        </select>
        <select
          aria-label="두 번째 필터"
          className="rounded border border-gray-300 bg-white px-3 py-2 text-sm"
          defaultValue="all"
        >
          <option value="all">모두</option>
        </select>
        {/* 시작 날짜 */}
        <input
          type="text"
          aria-label="시작 날짜"
          placeholder="YY-MM-DD"
          maxLength={8}
          className="min-w-0 flex-1 rounded border border-gray-300 bg-white px-1 py-2 text-center text-sm"
        />

        <span className="text-sm">~</span>

        {/* 끝 날짜 */}
        <input
          type="text"
          aria-label="끝 날짜"
          placeholder="YY-MM-DD"
          maxLength={8}
          className="min-w-0 flex-1 rounded border border-gray-300 bg-white px-1 py-2 text-center text-sm"
        />
        <input
          type="text"
          className="min-w-0 flex-1 rounded border border-gray-300 bg-white px-2 py-2 text-sm"
        />

        <input
          type="text"
          className="min-w-0 flex-1 rounded border border-gray-300 bg-white px-2 py-2 text-sm"
        />
      </div>

      {purchases.length === 0 ? (
        <p className="py-10 text-center text-gray-500">
          들어온 주문이 없습니다.
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          {[...purchases].reverse().map((purchase) => (
            <div
              key={purchase.id}
              className="w-full overflow-hidden rounded-lg border border-gray-200"
            >
              {/* 상단 회색 바 */}
              <div className="flex items-center justify-end bg-gray-200 px-2 py-1">
                {/* 주문 상태 선택 */}
                <select
                  aria-label="주문 상태"
                  className="rounded border border-gray-300 bg-white px-2 py-1 text-sm"
                  value={purchase.status}
                  onChange={(e) => {
                    const status = e.target.value;

                    if (status === "shipping") {
                      setShowTrackingModal(true);
                      return;
                    }

                    onStatusChange(
                      purchase.id,
                      status as Purchase["status"]
                    );
                  }}
                >
                  <option value="pending">주문접수</option>
                  <option value="preparing">발송 준비중</option>
                  <option value="shipping">택배 발송</option>
                  <option value="cancelled">주문취소</option>
                </select>
                <button
                  type="button"
                  onClick={() => onSelect(purchase)}
                  aria-label="주문 상세보기"
                  className="flex h-6 w-6 items-center justify-center rounded bg-red-600 text-white"
                >
                  <Plus size={20} />
                </button>
              </div>

              {/* 주문 정보 */}
              <div className="p-4">
                {/* 주문자명 */}
                <p className="text-lg font-bold">
                  {purchase.buyerName}
                </p>

                {/* 배송지 주소 */}
                <p className="mt-1 text-sm text-gray-600">
                  서울시 강남구 테헤란로 123
                </p>

                {/* 주문 상품 */}
                <div className="mt-3 border-t pt-3">
                  {purchase.products.map((product) => (
                    <div
                      key={product.productId}
                      className="mb-3"
                    >
                      <p className="text-lg font-bold text-primary">
                        {product.name} ({product.quantity}개)
                      </p>
                    </div>
                  ))}
                </div>

                {/* 주문 금액 */}
                <div className="border-t pt-3 text-right">
                  <span className="font-bold">
                    {purchase.totalAmount.toLocaleString()}원
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {/* 송장번호 입력 모달 */}
      {showTrackingModal && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50">
          <div className="w-[90%] max-w-sm rounded-lg bg-white p-5 shadow-xl">
            <h2 className="mb-4 text-lg font-bold">
              송장번호 입력
            </h2>

            <div className="mb-3">
              <label className="mb-1 block text-sm">택배사</label>
              <input
                type="text"
                readOnly
                className="w-full rounded border bg-gray-100 p-2"
              />
            </div>

            <div className="mb-5">
              <label className="mb-1 block text-sm">송장번호</label>
              <input
                type="text"
                className="w-full rounded border p-2"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setShowTrackingModal(false)}
                className="rounded bg-gray-200 py-3"
              >
                취소
              </button>

              <button
                type="button"
                onClick={() => setShowTrackingModal(false)}
                className="rounded bg-primary py-3 text-white"
              >
                확인
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}