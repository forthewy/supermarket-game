import { useCallback } from "react";
import { useSessionStorageState } from "./useSessionStorageState";
import type { Message, ChatRoom } from "../types/message";

export function useMessages() {
  const [messages, setMessages] =
    useSessionStorageState<Message[]>("messages", []);

  const [readMessageIds, setReadMessageIds] =
    useSessionStorageState<string[]>("readMessageIds", []);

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
  }, [messages, setReadMessageIds]);

  return {
    messages,
    setMessages,
    readMessageIds,
    unreadCount,
    handleReadRoom,
  };
}