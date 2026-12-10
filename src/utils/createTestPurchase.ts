import type { Order } from "../types/order";
import type { Purchase } from "../types/purchase";

type TestPurchaseOptions = {
    buyerName: string;
    quantity: number;
    isRemoteArea: boolean;
};

export function createTestPurchase(
    order: Order,
    options: TestPurchaseOptions = {
        buyerName: "김민수",
        quantity: 2,
        isRemoteArea: true,
    }
): Purchase {
    const product = order.products[0];
    const { buyerName, quantity, isRemoteArea } = options;

    const price = Number(product.price);
    const productAmount = price * quantity;

    // 기본 배송비 계산
    const freeShippingAmount = Number(order.freeShippingAmount);

    const baseShippingFee =
        freeShippingAmount > 0 &&
        productAmount >= freeShippingAmount
            ? 0
            : Number(order.baseShippingFee);

    // 도서산간 추가 배송비
    const remoteShippingFee = isRemoteArea
        ? Number(order.remoteAreaFee || 0)
        : 0;

    // 최종 배송비 및 주문 금액
    const shippingFee = baseShippingFee + remoteShippingFee;
    const totalAmount = productAmount + shippingFee;

    return {
        id: crypto.randomUUID(),
        orderCreatedAt: order.createdAt,
        buyerName,
        products: [
            {
                productId: product.id,
                name: product.name,
                price,
                quantity,
            },
        ],
        productAmount,
        isRemoteArea,
        remoteShippingFee,
        shippingFee,
        totalAmount,
        status: "pending",
        createdAt: new Date().toISOString(),
    };
}