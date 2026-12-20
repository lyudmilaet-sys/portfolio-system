import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";

export type FormFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & {
  /** Підпис над полем. Обов'язковий: це назва поля для людей і скрінрідерів. */
  label: string;
  /** Багаторядкове поле (`<textarea>`) замість однорядкового: для повідомлення. Кути `rounded-card`. */
  multiline?: boolean;
  /** Лише з `multiline`: висота поля в рядках. */
  rows?: number;
  /** Підказка під полем (`text-caption`, `ink-muted`), зв'язана через `aria-describedby`. Поки є помилка, замість неї — текст помилки. */
  hint?: string;
  /** Показує стан помилки: межа `danger`, `aria-invalid`, текст помилки під полем. */
  error?: boolean;
  /** Текст помилки під полем, з іконкою і прихованим префіксом «Error:». Показується лише коли `error`; зв'язаний через `aria-describedby`. */
  errorMessage?: string;
  /** Прихований префікс перед текстом помилки для скрінрідера, мовою сторінки: «Error:» чи «Fehler:». */
  errorPrefix?: string;
  /** Вимикає поле (атрибут `disabled`): не редагується, не фокусується, значення не відправляється з формою. */
  disabled?: boolean;
  /** Власний `id` поля. Якщо не задано, створюється автоматично. */
  id?: string;
};

// outline-ink stays on all the time (invisible without a width), so transition-colors doesn't animate the focus
// ring colour; the border colour changes softly, 200 ms ease-out.
const fieldBase =
  "w-full border-2 px-6 py-3 font-sans text-body outline-ink transition-colors duration-200 ease-out " +
  "placeholder:text-ink-muted focus:outline-2 focus:outline-offset-2";

const fieldStates = {
  default: "bg-canvas text-ink border-ink-muted hover:border-ink focus:border-ink",
  error: "bg-canvas text-ink border-danger",
  disabled: "bg-surface text-ink-muted border-surface cursor-not-allowed",
};

/**
 * Поле форми: текстове поле з підписом над ним; з `multiline` — багаторядкове.
 * Стани: default, hover, focus, заповнене, помилка (межа й текст `danger`, іконка), disabled.
 */
export function FormField({
  label,
  multiline = false,
  rows = 6,
  hint,
  error = false,
  errorMessage,
  errorPrefix = "Error:",
  disabled = false,
  id,
  className,
  type = "text",
  "aria-describedby": describedBy,
  ...rest
}: FormFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const errorId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;
  const showError = error && !disabled && Boolean(errorMessage);
  const showHint = !showError && Boolean(hint);
  const describedByIds =
    [describedBy, showError ? errorId : undefined, showHint ? hintId : undefined].filter(Boolean).join(" ") ||
    undefined;

  const state = disabled ? "disabled" : error ? "error" : "default";
  const fieldClasses = `${fieldBase} ${multiline ? "rounded-card" : "rounded-control"} ${fieldStates[state]}`;
  const shared = {
    id: fieldId,
    disabled,
    "aria-invalid": state === "error" || undefined,
    "aria-describedby": describedByIds,
    className: fieldClasses,
  };

  return (
    <div className={["flex flex-col gap-2", className].filter(Boolean).join(" ")}>
      <label htmlFor={fieldId} className={`text-caption font-medium ${disabled ? "text-ink-muted" : "text-ink"}`}>
        {label}
      </label>
      {multiline ? (
        <textarea {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)} {...shared} rows={rows} />
      ) : (
        <input {...rest} {...shared} type={type} />
      )}
      {showError && (
        <p id={errorId} className="flex items-center gap-2 text-caption text-danger">
          <svg className="size-4 shrink-0" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false">
            <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm0 3a.9.9 0 0 1 .9.9v3.6a.9.9 0 0 1-1.8 0V4.9A.9.9 0 0 1 8 4Zm0 8.2a1.05 1.05 0 1 1 0-2.1 1.05 1.05 0 0 1 0 2.1Z" />
          </svg>
          <span>
            <span className="sr-only">{errorPrefix} </span>
            {errorMessage}
          </span>
        </p>
      )}
      {showHint && (
        <p id={hintId} className="text-caption text-ink-muted">
          {hint}
        </p>
      )}
    </div>
  );
}
