import { useEffect, useState } from "react";

const SPLINE =
  "https://my.spline.design/nexbotrobotcharacterconcept-31880c61e7f10ef51daa57810aa1c090/";

export function RobotStage({
  title,
  enableLabel,
  releaseLabel,
}: {
  title: string;
  enableLabel: string;
  releaseLabel: string;
}) {
  const [coarse, setCoarse] = useState(false);
  const [live, setLive] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    const apply = () => {
      setCoarse(mq.matches);
      if (mq.matches) setLive(false);
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden border border-line bg-paper-2">
      <iframe
        title={title}
        src={SPLINE}
        loading="eager"
        className={`absolute inset-0 h-full w-full border-0 ${live ? "" : "pointer-events-none"}`}
      />
      {coarse && !live ? (
        <button
          type="button"
          onClick={() => setLive(true)}
          className="absolute inset-x-4 bottom-4 z-10 h-11 bg-ink px-4 text-sm text-on-ink"
        >
          {enableLabel}
        </button>
      ) : null}
      {coarse && live ? (
        <button
          type="button"
          onClick={() => setLive(false)}
          className="absolute top-3 right-3 z-10 h-11 border border-line bg-paper px-4 text-sm text-ink"
        >
          {releaseLabel}
        </button>
      ) : null}
    </div>
  );
}
