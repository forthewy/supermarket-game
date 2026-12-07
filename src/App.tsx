
import { useState, useCallback, useEffect } from "react";
import Login from "./pages/Login";
import Write from "./pages/Write";
import OrderDetail from "./pages/OrderDetail";
import type { Order } from "./types/order";
import MyHome from "./pages/MyHome";
import { missions, type Mission } from "./data/missions";
import InteractionPanel from "./components/InteractionPanel";
import type { Message } from "./types/message";
import GameLayout from "./layout/GameLayout";
import BottomNavigation from "./components/BottomNavigation";
import Home from "./pages/Home";
import { firstProductMessage } from "./data/messages";


type Screen =
  | "home"
  | "login"
  | "write"
  | "orderDetail"
  | "myHome";


function App() {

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
      saved === "placeOrder"
    ) {
      return saved;
    }

    return "login";
  });

  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setShowHint(false);
  }, [mission]);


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

  const handleWriteComplete = (order: Order) => {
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
      setMission("placeOrder");
    }

    setScreen("myHome");
  };

  return (
    <GameLayout
      interactionPanel={
        <InteractionPanel
          key={mission}
          dialogue={missions[mission].dialogue}
          onHint={() => setShowHint(true)}
          messages={messages}
        />
      }
      bottomNavigation={
        (screen === "home" || screen === "myHome") && (
          <BottomNavigation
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
          onCancel={() => setScreen("home")}
          onComplete={handleWriteComplete}
        />
      )}

      {screen === "orderDetail" && createdOrder && (
        <OrderDetail
          order={createdOrder}
          onBack={() => setScreen("myHome")}
        />
      )}

      {screen === "myHome" && (
        <MyHome
          orders={orders}
          highlightOrders={showHint && mission === "placeOrder"}
          onSelect={(order) => {
            setCreatedOrder(order);
            setScreen("orderDetail");
          }}
        />
      )}
    </GameLayout>
  );

}

export default App;
