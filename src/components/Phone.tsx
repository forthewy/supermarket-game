import {
  UserRound,
  ShoppingBag,
  ChevronLeft,
  Wifi,
  BatteryFull,
} from "lucide-react";
import type { ChatRoom, Message } from "../types/message";
import { useState, useRef, useEffect } from "react";

type Props = {
  messages: Message[];
  readMessageIds: string[];
  onReadRoom: (room: ChatRoom) => void;
};

const rooms = [
  { id: "colleague", name: "동료", icon: UserRound },
  { id: "order", name: "주문 알림", icon: ShoppingBag },
] as const;

export default function Phone({
  messages,
  readMessageIds,
  onReadRoom,
}: Props) {
  const [room, setRoom] = useState<ChatRoom | null>(null);

  const chatScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = chatScrollRef.current;

    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [messages, room]);

  useEffect(() => {
    if (room !== null) {
      onReadRoom(room);
    }
  }, [room, onReadRoom]);

  return (
    <div className="flex h-[440px] w-full flex-col overflow-hidden rounded-[28px] border-8 border-slate-800 bg-white shadow-xl">
      {/* 상태 표시줄 */}
      <div className="flex shrink-0 items-center justify-between px-4 py-2">
        <span className="text-xs font-bold tabular-nums">
          09:00
        </span>

        <div className="flex items-center gap-1.5">
          <Wifi size={14} />
          <BatteryFull size={18} />
        </div>
      </div>

      {room === null ? (
        <>
          <h2 className="px-4 py-3 text-xl font-bold">
            채팅
          </h2>

          {rooms.map(({ id, name, icon: Icon }) => {
            const latest = messages
              .filter((message) => message.room === id)
              .at(-1);

            const roomUnreadCount = messages.filter(
              (message) =>
                message.room === id &&
                !readMessageIds.includes(message.id)
            ).length;

            return (
              <button
                key={id}
                onClick={() => setRoom(id)}
                className="flex shrink-0 items-center gap-3 px-3 py-4 text-left hover:bg-gray-100"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gray-200">
                  <Icon size={24} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="font-bold">{name}</p>
                  <p className="truncate text-xs text-gray-500">
                    {latest?.content ?? "메시지가 없습니다."}
                  </p>
                </div>
                {roomUnreadCount > 0 && (
                  <span className="
                      flex h-6 min-w-6 shrink-0 items-center
                      justify-center rounded-full bg-red-600
                      px-1.5 text-xs font-bold text-white
                    ">
                    {roomUnreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </>
      ) : (
        <>
          {/* 채팅방 헤더 */}
          <div className="flex items-center gap-2 border-b p-3">
            <button onClick={() => setRoom(null)}>
              <ChevronLeft size={24} />
            </button>

            <span className="font-bold">
              {rooms.find((item) => item.id === room)?.name}
            </span>
          </div>

          {/* 메시지 목록 */}
          <div
            ref={chatScrollRef}
            className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto bg-[#dbe5ef] p-3"
          >
            {messages
              .filter((message) => message.room === room)
              .map((message) => (
                <div key={message.id} className="shrink-0">
                  <div className="whitespace-pre-line rounded-xl bg-white p-3 text-sm leading-relaxed">
                    {message.content}
                  </div>

                  <p className="mt-1 text-right text-[10px] text-gray-500">
                    {message.time}
                  </p>
                </div>
              ))}
          </div>
        </>
      )}
      {/* 하단 홈 인디케이터 */}
      <div className="mt-auto flex shrink-0 justify-center bg-white py-2">
        <div className="h-1 w-20 rounded-full bg-slate-800" />
      </div>
    </div>
  );
}