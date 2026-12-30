"use client";

import { useSyncExternalStore, type ComponentProps } from "react";
import { withSaleOrigin } from "@/lib/hotmart";
import { getUtms } from "@/lib/utm";
import { ExternalButton } from "./ui";

const subscribe = () => () => {};

/** Botão de compra que informa à Hotmart de onde a pessoa veio. */
export function BuyButton({ href, ...props }: ComponentProps<typeof ExternalButton>) {
  const trackedHref = useSyncExternalStore(
    subscribe,
    () => withSaleOrigin(href, getUtms()),
    () => href,
  );
  return <ExternalButton href={trackedHref} {...props} />;
}
