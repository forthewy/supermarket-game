import {
    UserRound,
    Smartphone,
    CircleHelp,
    Check,
    MessageCircleMore,
} from "lucide-react";
import { useState } from "react";
import Phone from "./Phone";
import type { Message, ChatRoom } from "../types/message";

type Interaction = "colleague" | "phone" | null;

type Props = {
    dialogue: string;
    onHint: () => void;
    messages: Message[];
    highlightPhone: boolean;
    onCloseHint: () => void;
    unreadCount: number;
    readMessageIds: string[];
    onReadRoom: (room: ChatRoom) => void;
    hasNewDialogue: boolean;
    onReadDialogue: () => void;
};

export default function InteractionPanel({
    dialogue,
    onHint,
    messages,
    highlightPhone,
    onCloseHint,
    unreadCount,
    readMessageIds,
    onReadRoom,
    hasNewDialogue,
    onReadDialogue,
}: Props) {
    const [active, setActive] =
        useState<Interaction>("colleague");

    return (
        <aside className="flex h-full min-h-0 w-full flex-col gap-3 rounded-3xl bg-[#EAF1F8] p-3 text-[#16202A] xl:gap-4 xl:p-4">
            {/* 게임 상태 표시 */}
            <div className="flex shrink-0 items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="rounded-full bg-white px-3 py-1 font-extrabold text-[#B8430A] shadow-sm">
                        DAY 01
                    </span>

                    <span className="text-xl font-extrabold tabular-nums">
                        09:00
                    </span>
                </div>
            </div>

            {/* 메인 인터랙션 영역 */}
            <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto">

                {/* 동료 메시지 */}
                {active === "colleague" && (
                    <section className="my-auto flex shrink-0 flex-col gap-3 rounded-3xl border border-white bg-white p-3 shadow-md xl:gap-4 xl:p-4">

                        {/* 동료 프로필 */}
                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#DCEBFA]">
                                <UserRound
                                    size={28}
                                    className="text-[#0F7653]"
                                />
                            </div>

                            <div>
                                <div className="flex items-center gap-2">
                                    <span className="text-xl font-extrabold">
                                        동료
                                    </span>
                                    <span className="h-2 w-2 rounded-full bg-[#0F7653]" />
                                </div>

                                <span className="text-sm text-[#607080]">
                                    방금 전 · 업무 가이드
                                </span>
                            </div>
                        </div>

                        {/* 대화 내용 */}
                        <div className="rounded-2xl rounded-tl-sm bg-[#EAF1F8] p-4">
                            <p className="text-lg font-medium leading-relaxed break-keep">
                                {dialogue}
                            </p>
                        </div>

                        {/* 도움 및 확인 */}
                        <div className="grid grid-cols-2 gap-2">
                            <button
                                type="button"
                                onClick={onHint}
                                className="flex items-center justify-center gap-2 rounded-2xl bg-[#D12B2B] py-3 text-lg font-bold text-white transition hover:brightness-110 active:scale-95"
                            >
                                <CircleHelp size={18} />
                                도움
                            </button>

                            <button
                                type="button"
                                onClick={() => {
                                    onReadDialogue();
                                    setActive(null);
                                }}
                                className="flex items-center justify-center gap-2 rounded-2xl bg-[#0F7653] py-3 text-lg font-bold text-white transition hover:brightness-110 active:scale-95"
                            >
                                <Check size={18} />
                                확인
                            </button>
                        </div>
                    </section>
                )}

                {/* 핸드폰 */}
                {active === "phone" && (
                    <Phone
                        messages={messages}
                        readMessageIds={readMessageIds}
                        onReadRoom={onReadRoom}
                    />
                )}
            </div>

            {/* 상시 표시 앱 메뉴 */}
            <div className="grid shrink-0 grid-cols-2 gap-3">

                {/* 동료 */}
                {/* 동료 */}
                <button
                    type="button"
                    onClick={() =>
                        setActive(
                            active === "colleague"
                                ? null
                                : "colleague"
                        )
                    }
                    className="relative flex min-h-32 flex-col items-start justify-between gap-3 rounded-3xl bg-[#0F7653] p-4 text-left text-white shadow-md transition hover:brightness-110 active:scale-95"
                >
                    {hasNewDialogue && active !== "colleague" && (
                        <div className="pointer-events-none absolute right-3 top-3 z-10 motion-safe:animate-bounce">
                            <MessageCircleMore
                                size={36}
                                className="fill-white text-[#0F7653]"
                                strokeWidth={2}
                            />
                        </div>
                    )}

                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20">
                        <UserRound size={26} />
                    </div>

                    <div>
                        <p className="text-xl font-extrabold">
                            동료
                        </p>
                        <p className="text-sm text-white/90">
                            대화 · 힌트 보기
                        </p>
                    </div>
                </button>
                {/* 핸드폰 */}
                <button
                    type="button"
                    onClick={() => {
                        setActive(
                            active === "phone" ? null : "phone"
                        );
                        onCloseHint();
                    }}
                    className={`
                            relative flex min-h-32 flex-col items-start
                            justify-between gap-3 rounded-3xl bg-primary
                            p-4 text-left text-white shadow-md transition
                            hover:brightness-110 active:scale-95
                            ${highlightPhone
                            ? "z-[70] ring-2 ring-red-600 motion-safe:animate-hint"
                            : ""
                        }
                 `  }
                >
                    {unreadCount > 0 && (
                        <span className="
                                absolute right-3 top-3
                                flex h-8 min-w-8 items-center justify-center
                                rounded-full border-2 border-white
                                bg-white px-1.5 text-base font-extrabold text-primary
                                shadow-md
                            ">
                            {unreadCount}
                        </span>
                    )}
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20">
                        <Smartphone size={26} />
                    </div>

                    <div>
                        <p className="text-xl font-extrabold">
                            핸드폰
                        </p>
                        <p className="text-sm text-white/90">
                            메시지 확인하기
                        </p>
                    </div>
                </button>
            </div>

        </aside>
    );
}