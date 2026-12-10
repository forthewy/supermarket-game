import type { Message } from "../types/message";
import type { Purchase } from "../types/purchase";
import { firstSaleCondition } from "./saleConditions";

export const firstProductMessage: Message = {
  id: "first-product",
  room: "colleague",
  content: `오늘 판매할 상품 정보예요.

상품명: ${firstSaleCondition.name}
판매가: ${firstSaleCondition.price.toLocaleString()}원
판매 수량: ${firstSaleCondition.quantity}개
배송비 무료기준 금액: ${firstSaleCondition.freeShippingAmount.toLocaleString()}원
배송비: ${firstSaleCondition.baseShippingFee.toLocaleString()}원

주문서 작성 부탁드려요!`,
  time: "09:00",
};

export const createSaleClosedMessage = (): Message => ({
    id: `sale-closed-${Date.now()}`,
    room: "colleague",
    content:
        "테스트 주문을 하려고 했는데 판매마감 상태로 나오네요!\n\n" +
        "주문서의 시작일시와 마감일시를 확인하고 수정해 주세요.",
    time: new Date().toLocaleTimeString("ko-KR", {
        hour: "2-digit",
        minute: "2-digit",
    }),
});

export function createPurchaseMessage(purchase: Purchase): Message {
  const products = purchase.products
    .map((product) => `${product.name} ${product.quantity}개`)
    .join("\n");

  return {
    id: `purchase-${purchase.id}`,
    room: "order",
    content: `새로운 주문이 들어왔습니다.

주문자: ${purchase.buyerName}
주문 상품:
${products}

상품 금액: ${purchase.productAmount.toLocaleString()}원
배송비: ${purchase.shippingFee.toLocaleString()}원
총 주문 금액: ${purchase.totalAmount.toLocaleString()}원`,
    time: new Date(purchase.createdAt).toLocaleTimeString("ko-KR", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }),
  };
}

export const createRemoteShippingFeeMessage = (
  remoteAreaFee: string
): Message => ({
  id: `shipping-fee-${Date.now()}`,
  room: "colleague",
  content:
    "테스트 주문이 정상적으로 들어갔어요!\n\n" +
    (
      Number(remoteAreaFee) === 0
        ? "그런데 도서산간 추가 배송비가 빠져 있네요.\n"
        : "도서산간 추가 배송비를 변경해야겠어요.\n"
    ) +
    "도서산간 추가 배송비를 5,000원으로 수정해 주세요.",
  time: new Date().toLocaleTimeString("ko-KR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }),
});