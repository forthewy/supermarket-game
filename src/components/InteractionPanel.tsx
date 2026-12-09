import { UserRound, Smartphone } from "lucide-react";
import { useState } from "react";
import Phone from "./Phone";
import type { Message } from "../types/message";

type Interaction = "colleague" | "phone" | null;

type Props = {
    dialogue: string;
    onHint: () => void;
    messages: Message[];
};


export default function InteractionPanel({
    dialogue,
    onHint,
    messages,
}: Props) {
    const [active, setActive] =
        useState<Interaction>("colleague");

    return (
        <aside className="flex w-64 shrink-0 flex-col items-center justify-end gap-6">

            {/* 동료 */}
            {active === "colleague" && (
                <>
                    <div className="w-full rounded-xl border bg-white p-4 shadow-md">
                        <p className="mb-2 font-bold">동료</p>

                        <p className="leading-relaxed">
                            {dialogue}
                        </p>
                        <div className="flex">
                            <button
                                onClick={() => {
                                    onHint();
                                }}
                                className="mt-4 mx-2 w-full rounded-md bg-red-700 text-white border py-2 font-bold"
                            >
                                도움
                            </button>
                            <button
                                onClick={() => setActive(null)}
                                className="mt-4 w-full rounded-md bg-[#006c48] py-2 font-bold text-white"
                            >
                                확인
                            </button>

                        </div>
                    </div>

                    <UserRound
                        size={130}
                        strokeWidth={1.2}
                        className="text-slate-500"
                    />
                </>
            )}

            {/* 핸드폰 */}
            {active === "phone" && (
                <Phone messages={messages} />
            )}

            {/* 상시 표시 버튼 */}
            <div className="flex gap-3">
                <button
                    type="button"
                    onClick={() =>
                        setActive(active === "colleague" ? null : "colleague")
                    }
                    className="flex h-28 w-28 flex-col items-center justify-center gap-2 rounded-2xl bg-[#006c48] text-white shadow-md transition hover:brightness-110 active:scale-95"
                >
                    <UserRound size={40} />
                    <span className="text-lg font-bold">동료</span>
                </button>

                <button
                    type="button"
                    onClick={() =>
                        setActive(active === "phone" ? null : "phone")
                    }
                    className="flex h-28 w-28 flex-col items-center justify-center gap-2 rounded-2xl bg-primary text-white shadow-md transition hover:brightness-110 active:scale-95"
                >
                    <Smartphone size={40} />
                    <span className="text-lg font-bold">핸드폰</span>
                </button>
            </div>
        </aside>
    );
}