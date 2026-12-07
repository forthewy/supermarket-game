import type { Message } from "../types/message";

export const firstProductMessage: Message = {
    id: "first-product",
    room: "colleague",
    content: `오늘 판매할 상품 정보예요.

상품명: 꿀사과 5kg
판매가: 25,000원
판매 수량: 100개
배송비: 3,000원

주문서 작성 부탁드려요!`,
    time: "09:00",
};