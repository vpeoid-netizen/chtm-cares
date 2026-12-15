import { useEffect, useRef, useState } from "react"
import { photos } from "../content"

export default function Gallery() {
  const [index, setIndex] = useState(null)
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const open = index !== null
  const photo = open ? photos[index] : null

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  useEffect(() => {
    if (open) closeRef.current?.focus()
  }, [open, index])

  function close() {
    setIndex(null)
  }

  function step(direction) {
    setIndex((current) => {
      if (current === null) return current
      return (current + direction + photos.length) % photos.length
    })
  }

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2">
        {photos.map((item, itemIndex) => (
          <li key={item.src}>
            <button
              type="button"
              className="group w-full cursor-pointer overflow-hidden rounded-2xl border border-line bg-paper text-left"
              onClick={() => setIndex(itemIndex)}
            >
              <img
                src={item.src}
                alt={item.alt}
                width={1200}
                height={800}
                loading={itemIndex < 2 ? "eager" : "lazy"}
                className="aspect-[4/3] w-full object-cover transition duration-300 motion-safe:group-hover:scale-[1.02]"
              />
              <span className="flex gap-3 px-4 py-4">
                <span className="font-serif text-sm text-gold">
                  {String(itemIndex + 1).padStart(2, "0")}
                </span>
                <span className="text-sm leading-relaxed text-muted">{item.caption}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="w-[min(960px,calc(100%-2rem))] rounded-2xl border border-line bg-paper p-0 text-ink backdrop:bg-navy/70"
        aria-labelledby="lightbox-title"
        onClose={close}
        onClick={(event) => {
          if (event.target === dialogRef.current) close()
        }}
      >
        {photo && (
          <div className="p-4 sm:p-5">
            <img src={photo.src} alt={photo.alt} className="max-h-[68vh] w-full rounded-xl object-contain bg-cream" />
            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <p id="lightbox-title" className="max-w-2xl text-sm leading-relaxed text-ink">
                <span className="mr-2 font-serif text-gold">
                  {String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
                </span>
                {photo.caption}
              </p>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  className="min-h-11 cursor-pointer rounded-full border border-line px-4 text-sm font-semibold text-navy hover:bg-cream"
                  onClick={() => step(-1)}
                >
                  Previous
                </button>
                <button
                  type="button"
                  className="min-h-11 cursor-pointer rounded-full border border-line px-4 text-sm font-semibold text-navy hover:bg-cream"
                  onClick={() => step(1)}
                >
                  Next
                </button>
                <button
                  ref={closeRef}
                  type="button"
                  className="min-h-11 cursor-pointer rounded-full bg-navy px-4 text-sm font-semibold text-white hover:bg-ink"
                  onClick={close}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
