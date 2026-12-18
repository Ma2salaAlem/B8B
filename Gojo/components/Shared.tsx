import { TiletBorder } from "./TiletBorder";
import { useEffect, useRef, type ReactNode } from "react";
import { Minus, Plus, X } from "lucide-react";
import { useLocale } from "../lib/locale";

export function Mark() {
  return (
    <svg viewBox="0 0 48 46" fill="currentColor" width="42" height="40" aria-hidden="true">
      <path
        fill="var(--gojo-thatch, #c99125)"
        d="M22 3a2 2 0 0 1 4 0v2C31 9 40 15 46 22a1.6 1.6 0 0 1-.9 2.5Q42 25.1 37.8 25.6Q34 17.8 27.5 11Q32.2 18.4 34.3 26Q24 27.1 13.7 26Q15.8 18.4 20.5 11Q14 17.8 10.2 25.6Q6 25.1 2.9 24.5A1.6 1.6 0 0 1 2 22C8 15 17 9 22 5Z"
      />
      <path d="M7.5 27.5Q24 31 40.5 27.5V38.2Q40.5 40.2 38.5 41Q34 42.6 28.5 43V36.5a4.5 4.5 0 0 0-9 0V43Q14 42.6 9.5 41Q7.5 40.2 7.5 38.2Z" />
    </svg>
  );
}

export function Weave() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 106 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      width="106"
      height="18"
    >
      <path d="M0 9h20m66 0h20M20 9l6-6 12 12L53 1l15 14L80 3l6 6-6 6L68 3 53 17 38 3 26 15Z" />
      <path fill="currentColor" d="m53 6 3 3-3 3-3-3zm-15 1 2 2-2 2-2-2zm30 0 2 2-2 2-2-2z" />
    </svg>
  );
}

export function Modal({
  children,
  close,
  title,
  drawer = false,
  auth = false,
}: {
  children: ReactNode;
  close: () => void;
  title: string;
  drawer?: boolean;
  auth?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const { t } = useLocale();
  useEffect(() => {
    const dialog = ref.current!;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = prev;
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      className={auth ? "modal account-modal" : drawer ? "modal drawer" : "modal"}
    >
      <div className="dialog-body">
        <div className={auth ? "auth-dismiss" : "panel-head"}>
          {!auth && (
            <>
              <TiletBorder height={8} />
              <h2>{title}</h2>
            </>
          )}
          <button className="circle" aria-label={t("Close", "ዝጋ")} onClick={close}>
            <X size={19} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
export function Stepper({
  name,
  value,
  set,
  min = 1,
  max,
  zero,
}: {
  name: string;
  value: number;
  set: (v: number) => void;
  min?: number;
  max: number;
  zero?: string;
}) {
  const { t } = useLocale();
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="font-semibold">{name}</span>
      <div className="flex items-center gap-3">
        <button
          className="circle"
          type="button"
          aria-label={t("Fewer ", "ቀንስ ") + name}
          disabled={value <= min}
          onClick={() => set(value - 1)}
        >
          <Minus size={16} />
        </button>
        <span className="min-w-6 text-center font-bold" aria-live="polite">
          {value || zero || 0}
        </span>
        <button
          className="circle"
          type="button"
          aria-label={t("More ", "ጨምር ") + name}
          disabled={value >= max}
          onClick={() => set(value + 1)}
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
}
