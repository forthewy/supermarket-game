import type { Order } from "../types/order";
import { firstSaleCondition } from "../data/saleConditions";

export function validateSaleMission(order: Order): string[] {
  const errors: string[] = [];
  const condition = firstSaleCondition;

  if (order.products.length !== 1) {
    return ["판매 상품은 한 종류만 등록해 주세요."];
  }

  const product = order.products[0];

  if (Number(product.price) !== condition.price) {
    errors.push("판매 가격을 다시 확인해 주세요.");
  }

  if (Number(product.quantity) !== condition.quantity) {
    errors.push("판매 수량을 다시 확인해 주세요.");
  }
  if (
    Number(order.freeShippingAmount) !==
    firstSaleCondition.freeShippingAmount
  ) {
    errors.push(
      `배송비 무료기준 금액은 ${firstSaleCondition.freeShippingAmount.toLocaleString()}원으로 설정해 주세요.`
    );
  }
  if (Number(order.baseShippingFee) !== condition.baseShippingFee) {
    errors.push("기본 배송비를 다시 확인해 주세요.");
  }

  return errors;
}