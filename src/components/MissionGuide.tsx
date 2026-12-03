
import {
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";

type MissionGuideProps = {
  title: string;
  description: string;
  goal: string;
  targetRef: RefObject<HTMLElement | null>;
  showArrow?: boolean;
};

export default function MissionGuide({
  title,
  description,
  goal,
  targetRef,
  showArrow = true,
}: MissionGuideProps) {
  const missionRef = useRef<HTMLDivElement>(null);

  const [arrow, setArrow] = useState<{
    startX: number;
    startY: number;
    endX: number;
    endY: number;
  } | null>(null);

  useLayoutEffect(() => {
    const updateArrow = () => {
      if (!missionRef.current || !targetRef.current) {
        setArrow(null);
        return;
      }

      const mission = missionRef.current.getBoundingClientRect();
      const target = targetRef.current.getBoundingClientRect();

      // 목표 버튼이 안내창 위쪽에 있는지 확인
      const isAbove = target.bottom < mission.top;

      setArrow({
        startX: mission.left + mission.width / 2,
        startY: isAbove ? mission.top : mission.bottom,
        endX: target.left + target.width / 2,
        endY: isAbove ? target.bottom + 8 : target.top - 8,
      });
    };

    const frame = requestAnimationFrame(updateArrow);

    window.addEventListener("resize", updateArrow);
    window.addEventListener("scroll", updateArrow, true);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", updateArrow);
      window.removeEventListener("scroll", updateArrow, true);
    };
  }, [targetRef, title, description, goal]);

  return (
    <>
      {/* 어두운 배경 */}
      <div className="pointer-events-none fixed inset-0 z-40 bg-black/40" />

      {/* 미션 안내창 */}
      <div
        className={`pointer-events-none fixed inset-0 z-[60] flex justify-center px-4 ${showArrow ? "items-center pb-28" : "items-start pt-20"
          }`}
      >
        <div
          ref={missionRef}
          role="dialog"
          aria-labelledby="mission-title"
          className="w-full max-w-sm rounded-xl bg-white p-6 shadow-2xl"
        >
          <h2
            id="mission-title"
            className="mb-3 text-xl font-extrabold"
          >
            {title}
          </h2>

          <p className="mb-5 text-base">
            {description}
          </p>

          <div className="text-disabled px-4 py-3 text-center font-bold">
            {goal}
          </div>
        </div>
      </div>

      {/* 빨간 화살표 */}
      {showArrow && arrow && (
        <svg
          className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <marker
              id="mission-arrowhead"
              markerWidth="6"
              markerHeight="6"
              refX="5"
              refY="3"
              orient="auto"
            >
              <path
                d="M 0 0 L 6 3 L 0 6 Z"
                fill="#dc2626"
              />
            </marker>
          </defs>

          <path
            d={`
              M ${arrow.startX} ${arrow.startY}
              C ${arrow.startX} ${arrow.startY + (arrow.endY > arrow.startY ? 90 : -90)},
                ${arrow.endX} ${arrow.endY + (arrow.endY > arrow.startY ? -90 : 90)},
                ${arrow.endX} ${arrow.endY}
            `}
            fill="none"
            stroke="#dc2626"
            strokeWidth="7"
            strokeLinecap="round"
            markerEnd="url(#mission-arrowhead)"
          />
        </svg>
      )}
    </>
  );
}
