import type { Mission } from "../data/missions";
import type { Order } from "../types/order";

type HighlightParams = {
  showHint: boolean;
  mission: Mission;
  targetOrderId: Order["createdAt"] | null;
  createdOrder: Order | null;
  editingOrder: Order | null;
};

export function getHighlights({
  showHint,
  mission,
  targetOrderId,
  createdOrder,
  editingOrder,
}: HighlightParams) {
  const isEditHint = showHint && mission === "editOrder";

  return {
    phone: showHint && mission === "write",

    myHome: isEditHint,

    saleTime:
      isEditHint &&
      editingOrder?.createdAt === targetOrderId,

    edit:
      isEditHint &&
      createdOrder?.createdAt === targetOrderId,

    orderId: isEditHint ? targetOrderId : null,
  };
}