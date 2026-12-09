import type { Purchase } from "../types/purchase";

export type ChatRoom = "colleague" | "order";

export type Message = {
  id: string;
  room: ChatRoom;
  content: string;
  time: string;
};
