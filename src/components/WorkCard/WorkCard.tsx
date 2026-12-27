import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

/** Картинка з `public` (наприклад, обкладинка з Keystatic) зі справжніми розмірами файлу. */
export type WorkCardImage = { src: string; width: number; height: number };

export type WorkCardProps = {
  /** Назва роботи, наприклад «Old Lion: One App for Every Book». Це й текст посилання. */
  title: string;
  /** Короткий опис: на головній — «навчання чи стажування · період», у списку робіт — опис результату. */
  description: string;
  /** Куди веде картка: сторінка кейсу. */
  href: string;
  /**
   * Мокап кейсу, що лежить на аркуші в «кишені»: картинка, імпортована з `src/assets`
   * (`import cover from "@/assets/…"`), або картинка з `public` із `src`, `width` і `height` файлу.
   * Показується верхня частина, обрізана по ширині аркуша, тож підходить будь-яка пропорція.
   * Без картинки аркуш порожній (`canvas`), як у макеті, поки мокапу ще немає.
   */
  image?: StaticImageData | WorkCardImage;
  /**
   * Опис обкладинки для скрінрідера. За замовчуванням порожній: назва вже стоїть під картинкою,
   * тож обкладинку вважаємо декоративною. Заповнюйте, лише якщо на ній є важлива інформація.
   */
  imageAlt?: string;
  /** Наклейка з типом продукту на передній стінці кишені, наприклад «Mobile app». Без неї стінка лише зі швом. */
  label?: string;
  /** Рядок під назвою: роль і рік, наприклад «UX/UI Designer · 2026». Без нього рядка немає. */
  details?: string;
  /** Теги: платформа й індустрія. Показуються рядком через «·»; без них рядка немає. */
  tags?: string[];
  /** Підказка браузеру, яку ширину займає картка, щоб він обрав розмір картинки. */
  sizes?: string;
};

/**
 * Картка роботи: обкладинка-«кишеня» (`aspect-cover`, `rounded-card`), назва, роль і рік, теги, короткий опис.
 * Кишеня: задня стінка `line`, аркуш `canvas` з мокапом (`rounded-sheet`, відступи `sheet-inset`),
 * передня стінка `surface` (`rounded-pocket` зверху, висота `pocket-front`)
 * з пунктирним швом `line` (`rounded-seam`) і, якщо передано `label`, світлою наклейкою. При наведенні аркуш висувається на 32 px, на 16 px вище кишені.
 * Уся картка — одне посилання на сторінку кейсу.
 */
export function WorkCard({
  title,
  description,
  href,
  image,
  imageAlt = "",
  label,
  details,
  tags = [],
  sizes = "(min-width: 1024px) 33vw, 100vw",
}: WorkCardProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col gap-6 rounded-card outline-ink transition-transform duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 motion-safe:active:scale-98"
    >
      {/* Pocket: back wall → sheet with the mockup → front wall on top. No overflow-hidden: on hover the sheet
          rises 32 px and comes 16 px out above the pocket, so the card needs that much free space above it. */}
      <div className="relative aspect-cover rounded-card bg-line">
        <div className="absolute inset-x-sheet-inset top-4 bottom-4 overflow-hidden rounded-sheet bg-canvas transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-8 motion-safe:group-focus-visible:-translate-y-8">
          {/* Real width and height from the file; the sheet crops any proportion to its top part. */}
          {image && (
            <Image
              src={image}
              alt={imageAlt}
              width={image.width}
              height={image.height}
              sizes={sizes}
              className="size-full object-cover object-top"
            />
          )}
        </div>
        <div className="absolute inset-x-0 bottom-0 h-pocket-front rounded-t-pocket rounded-b-card bg-surface">
          <div className="absolute inset-2 rounded-t-seam rounded-b-sheet border-2 border-dashed border-line" />
          {label && (
            <span className="absolute bottom-6 left-6 rounded-control bg-canvas px-3 py-2 text-caption font-medium text-ink">
              {label}
            </span>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-lead font-semibold text-ink transition-colors duration-200 ease-out group-hover:text-accent group-hover:underline group-focus-visible:text-accent group-focus-visible:underline">
          {title}
        </span>
        {details && <span className="text-caption font-medium text-ink-muted">{details}</span>}
        {tags.length > 0 && (
          <span className="text-caption text-ink-muted">
            <span className="sr-only">Tags: </span>
            {tags.join(" · ")}
          </span>
        )}
        <span className="text-caption text-ink-muted">{description}</span>
      </div>
    </Link>
  );
}
