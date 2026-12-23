import { useEffect, useRef } from "react"

/** Opens a <dialog> as a modal on mount and holds the page still behind it. */
export default function useModal() {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()

    const { body } = document
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    body.style.overflow = "hidden"
    body.style.paddingRight = `${scrollbar}px`
    return () => {
      body.style.overflow = ""
      body.style.paddingRight = ""
    }
  }, [])

  // Closing through the element, not by unmounting, is what returns focus to
  // the button that opened it.
  const close = () => ref.current?.close()

  return { ref, close }
}
