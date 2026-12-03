import type { Order } from "../types/order";

type OrderConfirmProps = {
  order: Order;
  quantities: Record<number, number>;
  onBack: () => void;
  onComplete: () => void;
};

export default function OrderConfirm({
  order,
  quantities,
  onBack,
  onComplete,
}: OrderConfirmProps) {
  const formatPrice = (price: number) =>
    price.toLocaleString("ko-KR");

  const selectedProducts = order.products.filter(
    (product) => (quantities[product.id] ?? 0) > 0
  );

  const productTotal = selectedProducts.reduce(
    (sum, product) =>
      sum +
      Number(product.price || 0) *
        (quantities[product.id] ?? 0),
    0
  );

  const freeShippingAmount = Number(
    order.freeShippingAmount || 0
  );

  const baseShippingFee = Number(
    order.baseShippingFee || 0
  );

  const shippingFee =
    freeShippingAmount > 0 &&
    productTotal >= freeShippingAmount
      ? 0
      : baseShippingFee;

  const totalAmount = productTotal + shippingFee;

  return (
    <div className="mx-auto w-full max-w-xl bg-white px-5 py-6 pb-24">
      <h1 className="mb-8 text-center text-2xl font-bold">
        주문 정보 확인
      </h1>

      <section className="mb-8">
        <h2 className="mb-4 text-xl font-bold">배송 정보</h2>

        <div className="space-y-3 bg-gray-100 p-5 text-sm">
          <p>받는 사람: 홍길동</p>
          <p>연락처: 010-1234-5678</p>
          <p>주소: 서울특별시 중구 세종대로 110</p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-xl font-bold">주문 상품</h2>

        {selectedProducts.map((product) => (
          <div
            key={product.id}
            className="flex justify-between border-b border-gray-200 py-4"
          >
            <div>
              <p className="font-bold">{product.name}</p>
              <p className="text-sm text-gray-500">
                {quantities[product.id]}개
              </p>
            </div>

            <p className="font-bold">
              {formatPrice(
                Number(product.price || 0) *
                  quantities[product.id]
              )}원
            </p>
          </div>
        ))}
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-xl font-bold">결제 금액</h2>

        <div className="space-y-4">
          <div className="flex justify-between">
            <span>상품 금액</span>
            <span>{formatPrice(productTotal)}원</span>
          </div>

          <div className="flex justify-between">
            <span>배송비</span>
            <span>{formatPrice(shippingFee)}원</span>
          </div>

          <div className="border-t border-gray-300 pt-5">
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold">
                총 결제 금액
              </span>

              <span className="text-2xl font-extrabold text-orange-500">
                {formatPrice(totalAmount)}원
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={onBack}
          className="h-14 flex-1 rounded-full bg-gray-200 font-bold"
        >
          이전으로
        </button>

        <button
          type="button"
          onClick={onComplete}
          disabled={selectedProducts.length === 0}
          className="h-14 flex-1 rounded-full bg-orange-500 font-bold text-white disabled:opacity-40"
        >
          주문하기
        </button>
      </div>
    </div>
  );
}