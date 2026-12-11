import { useState, useEffect } from "react";

// Layout
import GameLayout from "./layout/GameLayout";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Write from "./pages/Write";
import OrderDetail from "./pages/OrderDetail";
import MyHome from "./pages/MyHome";
import OrderHistory from "./pages/OrderHistory";

// Components
import InteractionPanel from "./components/InteractionPanel";
import BottomNavigation from "./components/BottomNavigation";
import OrderHistoryBottom from "./components/OrderHistoryBottom";

// Data
import { missions } from "./data/missions";
import {
  firstProductMessage,
  createPurchaseMessage,
} from "./data/messages";

// Utils
import { validateSaleMission } from "./utils/validateSaleMission";
import { createTestPurchase } from "./utils/createTestPurchase";
import { getSaleStatus } from "./utils/getSaleStatus";
import { getHighlights } from "./utils/getHighlights";

// Types
import type { Mission } from "./data/missions";
import type { Order } from "./types/order";
import type { Purchase } from "./types/purchase";

// Hooks
import { useSessionStorageState } from "./hooks/useSessionStorageState";
import { useMessages } from "./hooks/useMessages";
import { useOrders } from "./hooks/useOrders";


type Screen =
  | "home"
  | "login"
  | "write"
  | "orderDetail"
  | "myHome"
  | "orderHistory";



function App() {
  const [targetOrderId, setTargetOrderId] =
    useState<Order["createdAt"] | null>(null);
  const [purchases, setPurchases] =
    useSessionStorageState<Purchase[]>("purchases", []);

  const {
    messages,
    setMessages,
    readMessageIds,
    unreadCount,
    handleReadRoom,
  } = useMessages();

  const [screen, setScreen] = useState<Screen>("home");
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return sessionStorage.getItem("isLoggedIn") === "true";
  });

  const [mission, setMission] = useState<Mission>(() => {
    const saved = sessionStorage.getItem("mission");

    if (
      saved &&
      Object.prototype.hasOwnProperty.call(missions, saved)
    ) {
      return saved as Mission;
    }

    return "login";
  });

  const [hasNewDialogue, setHasNewDialogue] = useState(true);

  useEffect(() => {
    setHasNewDialogue(true);
  }, [mission]);

  const [showHint, setShowHint] = useState(false);

  const {
    orders,
    createdOrder,
    setCreatedOrder,
    editingOrder,
    setEditingOrder,
    saveOrder,
  } = useOrders();


  useEffect(() => {
    setShowHint(false);
  }, [mission, screen]);


  useEffect(() => {
    sessionStorage.setItem("isLoggedIn", String(isLoggedIn));
  }, [isLoggedIn]);

  useEffect(() => {
    sessionStorage.setItem("mission", mission);
  }, [mission]);

  const handleMenuClick = (menu: string) => {
    if (menu === "로그인") {
      setScreen("login");
    }

    if (menu === "글쓰기") {
      setEditingOrder(null);
      setScreen("write");
    }

    if (menu === "홈") {
      setScreen("home");
    }

    if (menu === "로그아웃") {
      setIsLoggedIn(false);
      setMission("login");
      setScreen("home");
    }
    if (menu === "주문조회") {
      setScreen("orderHistory");

      if (mission === "checkReceivedOrder") {
        setMission("prepareShipping");
      }
    }
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);

    if (orders.length > 0) {
      const order = orders[orders.length - 1];

      setCreatedOrder(order);
      setScreen("orderDetail");

      tryCreateTestPurchase(order);
      return;
    }

    setMission("write");

    setMessages((prev) => {
      if (prev.some(
        (message) => message.id === firstProductMessage.id
      )) {
        return prev;
      }

      return [...prev, firstProductMessage];
    });

    setScreen("home");
  };

  const handleWriteComplete = (order: Order) => {
    // 판매 조건 검증
    if (mission === "write" || mission === "editOrder") {
      const errors = validateSaleMission(order);

      if (errors.length > 0) {
        alert(
          "동료가 전달한 판매 조건과 다릅니다.\n\n" +
          errors.join("\n")
        );
        return;
      }
    }

    // 주문서 저장
    saveOrder(order);

    setScreen("orderDetail");

    // 테스트 주문 시도
    if (mission === "write" || mission === "editOrder") {
      tryCreateTestPurchase(order);
    }
  };

  const handleMyHomeClick = () => {
    setScreen("myHome");
  };

  const tryCreateTestPurchase = (order: Order) => {
    const alreadyOrdered = purchases.some(
      (purchase) =>
        purchase.orderCreatedAt === order.createdAt
    );

    // 중복 주문 방지
    if (alreadyOrdered) {
      setMission("checkReceivedOrder");
      return;
    }

    // 판매마감이면 동료가 수정 안내
    if (getSaleStatus(order) !== "판매중") {
      setTargetOrderId(order.createdAt);
      setMission("editOrder");
      setHasNewDialogue(true);
      return;
    }

    // 테스트 주문 생성
    const purchase = createTestPurchase(order, {
      buyerName: "김민수",
      quantity: 2,
      isRemoteArea: false,
    });

    setPurchases((prev) => [...prev, purchase]);

    // 핸드폰 주문 알림
    setMessages((prev) => [
      ...prev,
      createPurchaseMessage(purchase),
    ]);

    // 주문조회 미션으로 전환
    setTargetOrderId(null);
    setMission("checkReceivedOrder");
  };
  const handleSelectOrder = (order: Order) => {
    setCreatedOrder(order);
    setScreen("orderDetail");
  };

  const handleEditOrder = () => {
    if (!createdOrder) return;

    setEditingOrder(createdOrder);
    setScreen("write");
  };

  const highlights = getHighlights({
    showHint,
    mission,
    targetOrderId,
    createdOrder,
    editingOrder,
  });

  const handlePurchaseStatusChange = (
  purchaseId: Purchase["id"],
  status: Purchase["status"]
) => {
  setPurchases((prev) =>
    prev.map((purchase) =>
      purchase.id === purchaseId
        ? { ...purchase, status }
        : purchase
    )
  );

  if (
    mission === "prepareShipping" &&
    status === "preparing"
  ) {
    setMission("enterTrackingNumber");
  }
};

  return (
    <>
      <GameLayout
        interactionPanel={
          <InteractionPanel
            key={mission}
            dialogue={missions[mission].dialogue}
            onHint={() => setShowHint(true)}
            messages={messages}
            highlightPhone={highlights.phone}
            onCloseHint={() => setShowHint(false)}
            unreadCount={unreadCount}
            readMessageIds={readMessageIds}
            onReadRoom={handleReadRoom}
            hasNewDialogue={hasNewDialogue}
            onReadDialogue={() => setHasNewDialogue(false)}
          />
        }
        bottomNavigation={
          screen === "orderHistory" ? (
            <OrderHistoryBottom />
          ) : (
            (screen === "home" || screen === "myHome") && (
              <BottomNavigation
                isLoggedIn={isLoggedIn}
                mission={mission}
                showHint={showHint}
                onMenuClick={handleMenuClick}
              />
            )
          )
        }
      >
        {screen === "home" && (
          <Home
            highlightMyHome={highlights.myHome}
            onMyHomeClick={handleMyHomeClick}
          />
        )}

        {screen === "login" && (
          <Login onLoginSuccess={handleLoginSuccess} />
        )}

        {screen === "write" && (
          <Write
            key={editingOrder?.createdAt ?? "new"}
            editingOrder={editingOrder}
            onCancel={() => {
              setScreen(editingOrder ? "orderDetail" : "home");
              setEditingOrder(null);
            }}
            onComplete={handleWriteComplete}
            highlightSaleTime={highlights.saleTime}
          />
        )}

        {screen === "orderDetail" && createdOrder && (
          <OrderDetail
            order={createdOrder}
            onBack={() => setScreen("myHome")}
            onEdit={handleEditOrder}
            highlightEdit={highlights.edit}
          />
        )}

        {screen === "myHome" && (
          <MyHome
            orders={orders}
            highlightOrderId={highlights.orderId}
            onSelect={handleSelectOrder}
          />
        )}
        {screen === "orderHistory" && (
          <OrderHistory
            purchases={purchases}
                onStatusChange={handlePurchaseStatusChange}
            onSelect={(purchase) => {
              console.log(purchase);
            }}
          />
        )}
      </GameLayout>
      {showHint && (
        <div
          className="fixed inset-0 z-40 bg-black/60"
          onClick={() => setShowHint(false)}
        />

      )}
    </>
  );
}

export default App;
