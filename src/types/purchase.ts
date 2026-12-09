export type PurchaseProduct = {
    productId: number;
    name: string;
    price: number;
    quantity: number;
};

export type Purchase = {
    id: string;
    orderCreatedAt: string;
    buyerName: string;
    products: PurchaseProduct[];
    productAmount: number;
    shippingFee: number;
    totalAmount: number;
    status: "pending" | "preparing" | "shipped";
    deliveryCompany?: string;
    trackingNumber?: string;
    createdAt: string;
};