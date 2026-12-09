import type { Order } from "../types/order";
import type { Purchase } from "../types/purchase";

export function createTestPurchase(order: Order): Purchase {
    const product = order.products[0];
    const quantity = 2;
    const price = Number(product.price);

    const productAmount = price * quantity;

    const freeShippingAmount = Number(order.freeShippingAmount);

    const shippingFee =
        freeShippingAmount > 0 &&
            productAmount >= freeShippingAmount
            ? 0
            : Number(order.baseShippingFee);

    const totalAmount = productAmount + shippingFee;

    return {
        id: crypto.randomUUID(),
        orderCreatedAt: order.createdAt,
        buyerName: "김민수",
        products: [
            {
                productId: product.id,
                name: product.name,
                price,
                quantity,
            },
        ],
        productAmount,
        shippingFee,
        totalAmount: productAmount + shippingFee,
        status: "pending",
        createdAt: new Date().toISOString(),
    };
}