import { notFound } from "next/navigation";

/** Any address that does not exist under /ar or /en shows the branded not-found page. */
export default function Rest() {
  notFound();
}
