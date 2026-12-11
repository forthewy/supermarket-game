import { useState } from "react";
import { useSessionStorageState } from "./useSessionStorageState";
import type { Order } from "../types/order";

export function useOrders() {
  const [orders, setOrders] =
    useSessionStorageState<Order[]>("createdOrders", []);

  const [createdOrder, setCreatedOrder] =
    useState<Order | null>(null);

  const [editingOrder, setEditingOrder] =
    useState<Order | null>(null);

  // 신규 주문서 작성 또는 기존 주문서 수정
  const saveOrder = (order: Order) => {
    setOrders((prev) =>
      editingOrder
        ? prev.map((item) =>
            item.createdAt === editingOrder.createdAt
              ? order
              : item
          )
        : [...prev, order]
    );

    setCreatedOrder(order);
    setEditingOrder(null);
  };

  return {
    orders,
    createdOrder,
    setCreatedOrder,
    editingOrder,
    setEditingOrder,
    saveOrder,
  };
}