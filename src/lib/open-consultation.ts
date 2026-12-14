const OPEN_EVENT = "consultation:open";

/** Asks the floating enquiry button on this page to expand. */
export function openConsultation() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenConsultation(handler: () => void) {
  window.addEventListener(OPEN_EVENT, handler);
  return () => window.removeEventListener(OPEN_EVENT, handler);
}
