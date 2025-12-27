import { ReactNode } from "react";

export default function CardRoot({ children }: { children: ReactNode }) {
  return (
    <article className="rounded-xl">
      {children}
    </article>
  );
}
