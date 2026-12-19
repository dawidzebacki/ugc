"use client";

import type { ComponentProps } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { track, type EventName } from "@/lib/analytics";

/** ButtonLink that reports a click. `where` says which button on the page it is. */
export function TrackedButtonLink({
  event,
  where,
  ...props
}: { event: EventName; where: string } & ComponentProps<typeof ButtonLink>) {
  return <ButtonLink {...props} onClick={() => track(event, { where })} />;
}
