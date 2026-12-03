

import { UserRound } from "lucide-react";
import { useState, useRef, useCallback, useEffect } from "react";
import MissionGuide from "./components/MissionGuide";
import Login from "./pages/Login";
import Write from "./pages/Write";
import OrderDetail from "./pages/OrderDetail";
import type { Order } from "./types/order";
import MyHome from "./pages/MyHome";
import OrderConfirm from "./pages/OrderConfirm";

type Screen =
  | "home"
  | "login"
  | "write"
  | "orderDetail"
  | "myHome"
  | "orderConfirm";

type Mission = "login" | "write" | "viewOrderList" | "placeOrder";


function App() {
  const [orderQuantities, setOrderQuantities] = useState<
    Record<number, number>
  >({});
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = sessionStorage.getItem("createdOrders");
      return saved ? (JSON.parse(saved) as Order[]) : [];
    } catch {
      return [];
    }
  });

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

  useEffect(() => {
    sessionStorage.setItem("isLoggedIn", String(isLoggedIn));
  }, [isLoggedIn]);

  useEffect(() => {
    sessionStorage.setItem("mission", mission);
  }, [mission]);

  const menus = isLoggedIn
    ? ["검색", "주문조회", "홈", "글쓰기", "로그아웃"]
    : ["검색", "주문조회", "홈", "회원가입", "로그인"];

  const showMission =
    screen === "home" ||
    (screen === "myHome" && mission === "placeOrder");

  const targetRef = useRef<HTMLButtonElement>(null);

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

  return (
    <div className="min-h-screen bg-[#f7f9ff] text-[#171c22]">
      {/* Header */}
      <header className="fixed top-0 z-50 w-full bg-[#f7f9ff]/90 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-8">
          <div className="flex items-center gap-2">
            <span className="text-base font-bold tracking-tight text-[#006c48]">
              설명 웹 게임
            </span>


          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 rounded bg-[#eaeef6] px-2 py-1 text-xs font-bold">
              <span className="text-[#895100]">DAY 01</span>
              <span>09:00</span>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#006c48]">
              <UserRound size={18} className="text-white" />
            </div>
          </div>
        </div>
      </header >

      {/* Main */}
      < main className="mx-auto w-full max-w-7xl px-4 pt-14 pb-32 sm:px-8" >
        {screen === "home" && (
          <div className="relative flex w-full justify-center py-4 sm:py-6">
            <div className="pointer-events-none absolute -top-10 left-1/2 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-[#73fbbc]/20 blur-3xl" />

            <div
              className="flex min-h-[680px] w-full max-w-xl flex-col overflow-hidden rounded-xl border border-[#dee3eb] shadow-xl"
              style={{ minHeight: "calc(100vh - 200px)" }}
            >
              <div className="flex min-h-[340px] flex-1 flex-col bg-white p-4">
                <div className="flex flex-wrap justify-end gap-2">
                  <button
                    ref={mission === "viewOrderList" ? targetRef : null}
                    type="button"
                    onClick={() => {
                      setMission("placeOrder");
                      setScreen("myHome");
                    }}
                    className={`rounded-md bg-teal-600 px-4 py-2 text-sm font-bold text-white ${mission === "viewOrderList"
                      ? "relative z-[70] ring-4 ring-red-600"
                      : ""
                      }`}
                  >
                    내홈피 바로가기
                  </button>

                  <button
                    type="button"
                    className="rounded-md bg-lime-400 px-4 py-2 text-sm font-bold text-gray-900"
                  >
                    링크1
                  </button>

                  <button
                    type="button"
                    className="rounded-md bg-orange-500 px-4 py-2 text-sm font-bold text-white"
                  >
                    링크2
                  </button>
                </div>
              </div>
              <div className="h-1 w-full bg-primary" />
              <div className="min-h-[340px] flex-1 bg-[#e4e8f0]" />
            </div>
          </div>
        )
        }

        {
          screen === "login" && (
            <Login onLoginSuccess={handleLoginSuccess} />
          )
        }

        {
          screen === "write" && (
            <Write
              onCancel={() => setScreen("home")}
              onComplete={handleWriteComplete}
            />
          )
        }

        {screen === "orderDetail" && createdOrder && (
          <OrderDetail
            order={createdOrder}
            onBack={() => setScreen("myHome")}
            onOrder={(quantities) => {
              setOrderQuantities(quantities);
              setScreen("orderConfirm");
            }}
          />
        )}

        {screen === "orderConfirm" && createdOrder && (
          <OrderConfirm
            order={createdOrder}
            quantities={orderQuantities}
            onBack={() => setScreen("orderDetail")}
            onComplete={() => {
              alert("주문이 완료되었습니다!");
            }}
          />
        )}
        {screen === "myHome" && (
          <MyHome
            orders={orders}
            highlightOrders={mission === "placeOrder"}
            onSelect={(order) => {
              setCreatedOrder(order);
              setScreen("orderDetail");
            }}
          />
        )}
      </main >

      {showMission && (
        <MissionGuide
          key={mission}
          targetRef={targetRef}
          showArrow={mission !== "placeOrder"}
          title={
            mission === "login"
              ? "설명서 웹에 오신 것을 환영합니다"
              : mission === "write"
                ? "로그인 완료!"
                : mission === "viewOrderList"
                  ? "주문서 작성 완료!"
                  : "테스트 주문을 해봅시다!"
          }
          description={
            mission === "login"
              ? "아래의 로그인 버튼을 눌러주세요."
              : mission === "write"
                ? "이제 주문서를 작성해 보세요. 아래의 글쓰기 버튼을 눌러주세요."
                : mission === "viewOrderList"
                  ? "작성한 주문서를 확인해 보세요. 내홈피 바로가기를 눌러주세요."
                  : "판매중인 주문서를 아무거나 하나 눌러주세요."
          }
          goal={
            mission === "login"
              ? "목표: 로그인하기"
              : mission === "write"
                ? "목표: 주문서 작성"
                : mission === "viewOrderList"
                  ? "목표: 내 주문서 목록 보기"
                  : "목표: 판매중인 주문서 선택하기"
          }
        />
      )}

      {/* Footer */}
      {
        (screen === "home" || screen === "myHome") && (
          <footer className="fixed right-0 bottom-0 left-0 z-[65] bg-[#f7f9ff]/95 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] backdrop-blur-xl">
            <nav className="mx-auto flex max-w-xl items-center justify-between px-4 py-4">
              {menus.map((menu) => {
                const isTarget =
                  showMission &&
                  ((mission === "login" && menu === "로그인") ||
                    (mission === "write" && menu === "글쓰기"));

                return (
                  <button
                    key={menu}
                    ref={isTarget ? targetRef : null}
                    type="button"
                    onClick={() => handleMenuClick(menu)}
                    className={`
              relative flex h-20 flex-1 items-center justify-center
              border text-center text-xl font-extrabold shadow-md
              sm:text-2xl
              ${isTarget
                        ? "z-[70] border-red-600 bg-white ring-4 ring-red-600"
                        : "border-[#dee3eb] bg-[#e4e8f0]"
                      }
            `}
                  >
                    {menu}
                  </button>
                );
              })}
            </nav>
          </footer>
        )
      }


    </div >
  );
}

export default App;
