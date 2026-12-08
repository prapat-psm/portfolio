import type { AriaRole, ReactNode } from "react";
import { getStatusCopy } from "@/libs/http-status";

type StatusCardProps = {
  /** HTTP status code; picks the title and message. */
  status: number;
  /** Buttons or links under the message. */
  actions?: ReactNode;
  /** Extra details, e.g. an error id. */
  children?: ReactNode;
  role?: AriaRole;
};

/** Pixel "Game over" style card for error pages (404, 500, ...). */
const StatusCard = ({ status, actions, children, role }: StatusCardProps) => {
  const copy = getStatusCopy(status);

  return (
    <div role={role} className="pixel-card p-8 max-w-lg w-full flex flex-col items-center gap-6 text-center">
      <h1 className="flex flex-col items-center gap-4 font-press-start-2p">
        <span className="text-4xl text-secondary">{copy.status}</span>
        <span className="text-sm uppercase text-primary">{copy.title}</span>
      </h1>
      <p className="text-on-surface-variant">{copy.message}</p>
      {children}
      {actions && <div className="flex flex-wrap justify-center gap-5">{actions}</div>}
    </div>
  );
};

export { StatusCard };
