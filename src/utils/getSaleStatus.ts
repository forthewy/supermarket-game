import type { Order } from "../types/order";

export const getSaleStatus = (order: Order) => {
    const now = new Date();

    const start = new Date(
        `${order.startDate}T${order.startHour}:${order.startMinute}:00`
    );

    const end = new Date(
        `${order.endDate}T${order.endHour}:${order.endMinute}:00`
    );

    // 시작 전이거나 마감된 경우
    if (now < start || now >= end) {
        return "판매마감";
    }

    return "판매중";
};