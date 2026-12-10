import { useState, useCallback, useEffect } from "react";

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

// Data
import { missions } from "./data/missions";
import {
  firstProductMessage,
  createPurchaseMessage,
  createSaleClosedMessage,
  createRemoteShippingFeeMessage,
} from "./data/messages";

// Utils
import { validateSaleMission } from "./utils/validateSaleMission";
import { createTestPurchase } from "./utils/createTestPurchase";
import { getSaleStatus } from "./utils/getSaleStatus";

// Types
import type { Mission } from "./data/missions";
import type { Order } from "./types/order";
import type { Purchase } from "./types/purchase";
import type { Message, ChatRoom } from "./types/message";


type Screen =
  | "home"
  | "login"
  | "write"
  | "orderDetail"
  | "myHome"
  | "orderHistory";



function App() {

  const [purchases, setPurchases] = useState<Purchase[]>(() => {
    try {
      return JSON.parse(
        sessionStorage.getItem("purchases") ?? "[]"
      );
    } catch {
      return [];
    }
  });

  useEffect(() => {
    sessionStorage.setItem(
      "purchases",
      JSON.stringify(purchases)
    );
  }, [purchases]);

  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = sessionStorage.getItem("createdOrders");
      return saved ? (JSON.parse(saved) as Order[]) : [];
    } catch {
      return [];
    }
  });
  const [messages, setMessages] = useState<Message[]>(() => {
    try {
      return JSON.parse(
        sessionStorage.getItem("messages") ?? "[]"
      );
    } catch {
      return [];
    }
  });

  const [readMessageIds, setReadMessageIds] = useState<string[]>(() => {
    try {
      return JSON.parse(
        sessionStorage.getItem("readMessageIds") ?? "[]"
      );
    } catch {
      return [];
    }
  });

  useEffect(() => {
    sessionStorage.setItem(
      "readMessageIds",
      JSON.stringify(readMessageIds)
    );
  }, [readMessageIds]);

  const unreadCount = messages.filter(
    (message) => !readMessageIds.includes(message.id)
  ).length;

  const handleReadRoom = useCallback((room: ChatRoom) => {
    const roomMessageIds = messages
      .filter((message) => message.room === room)
      .map((message) => message.id);

    setReadMessageIds((prev) => {
      const next = [...new Set([...prev, ...roomMessageIds])];

      return next.length === prev.length ? prev : next;
    });
  }, [messages]);
  useEffect(() => {
    sessionStorage.setItem(
      "messages",
      JSON.stringify(messages)
    );
  }, [messages]);


  const [screen, setScreen] = useState<Screen>("home");
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return sessionStorage.getItem("isLoggedIn") === "true";
  });

  const [mission, setMission] = useState<Mission>(() => {
    const saved = sessionStorage.getItem("mission");

    if (
      saved === "login" ||
      saved === "write" ||
      saved === "viewOrderList" ||
      saved === "checkOrderDetail" ||
      saved === "checkReceivedOrder"
    ) {
      return saved;
    }

    return "login";
  });

  const [showHint, setShowHint] = useState(false);

  const [editingOrder, setEditingOrder] =
    useState<Order | null>(null);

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
    }
  };

  const handleLoginSuccess = useCallback(() => {
    setIsLoggedIn(true);

    if (orders.length > 0) {
      setMission("viewOrderList");
    } else {
      setMission("write");

      setMessages((prev) => {
        if (prev.some(
          (message) => message.id === firstProductMessage.id
        )) {
          return prev;
        }

        return [...prev, firstProductMessage];
      });
    }

    setScreen("home");
  }, [orders]);

  const createFirstTestPurchase = (order: Order) => {
    if (getSaleStatus(order) !== "판매중") {
      setMessages((prev) => [
        ...prev,
        createSaleClosedMessage(),
      ]);

      return;
    }

    const purchase = createTestPurchase(order, {
      buyerName: "김민수",
      quantity: 2,
      isRemoteArea: true,
    });

    setPurchases((prev) => [...prev, purchase]);

    setMessages((prev) => [
      ...prev,
      createPurchaseMessage(purchase),
      createRemoteShippingFeeMessage(order.remoteAreaFee),
    ]);
  };

  const handleWriteComplete = (order: Order) => {

    // 기존 주문서 수정
    if (editingOrder) {
      const updatedOrders = orders.map((item) =>
        item.createdAt === editingOrder.createdAt
          ? order
          : item
      );

      sessionStorage.setItem(
        "createdOrders",
        JSON.stringify(updatedOrders)
      );

      setOrders(updatedOrders);
      setCreatedOrder(order);

      if (mission === "write") {
        createFirstTestPurchase(order);
      }

      setMission("viewOrderList");
      setScreen("orderDetail");

      // 수정된 주문서로 테스트 주문 재시도
      tryCreateTestPurchase(order);

      return;
    }

    if (mission === "write") {
      const errors = validateSaleMission(order);

      if (errors.length > 0) {
        alert(
          "동료가 전달한 판매 조건과 다릅니다.\n\n" +
          errors.join("\n")
        );
        return;
      }
    }

    const updatedOrders = [...orders, order];

    sessionStorage.setItem(
      "createdOrders",
      JSON.stringify(updatedOrders)
    );

    setOrders(updatedOrders);
    setCreatedOrder(order);

    setMission("viewOrderList");
    setScreen("orderDetail");
  };

  const handleMyHomeClick = () => {
    if (mission === "viewOrderList") {
      setMission("checkOrderDetail");
    }

    setScreen("myHome");
  };

  const tryCreateTestPurchase = (order: Order) => {
    if (mission !== "checkOrderDetail") {
      return;
    }

    if (getSaleStatus(order) !== "판매중") {
      setMessages((prev) => [
        ...prev,
        createSaleClosedMessage(),
      ]);

      return;
    }

    const alreadyOrdered = purchases.some(
      (purchase) => purchase.orderCreatedAt === order.createdAt
    );

    if (!alreadyOrdered) {
      const purchase = createTestPurchase(order);

      setPurchases((prev) => [...prev, purchase]);

      setMessages((prev) => [
        ...prev,
        createPurchaseMessage(purchase),
      ]);
    }

    setMission("checkReceivedOrder");
  };

  const handleSelectOrder = (order: Order) => {
    setCreatedOrder(order);
    setScreen("orderDetail");

    tryCreateTestPurchase(order);
  };

  const handleEditOrder = () => {
    if (!createdOrder) return;

    setEditingOrder(createdOrder);
    setScreen("write");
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
            highlightPhone={showHint && mission === "write"}
            onCloseHint={() => setShowHint(false)}
            unreadCount={unreadCount}
            readMessageIds={readMessageIds}
            onReadRoom={handleReadRoom}
          />
        }
        bottomNavigation={
          (
            screen === "home" ||
            screen === "myHome" ||
            screen === "orderHistory"
          ) && (
            < BottomNavigation
              isLoggedIn={isLoggedIn}
              mission={mission}
              showHint={showHint}
              onMenuClick={handleMenuClick}
            />
          )
        }
      >
        {screen === "home" && (
          <Home
            highlightMyHome={showHint && mission === "viewOrderList"}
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
          />
        )}

        {screen === "orderDetail" && createdOrder && (
          <OrderDetail
            order={createdOrder}
            onBack={() => setScreen("myHome")}
            onEdit={handleEditOrder}
          />
        )}

        {screen === "myHome" && (
          <MyHome
            orders={orders}
            highlightOrders={showHint && mission === "checkOrderDetail"}
            onSelect={handleSelectOrder}
          />
        )}
        {screen === "orderHistory" && (
          <OrderHistory
            purchases={purchases}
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
