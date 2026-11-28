"use client";

import { sendGAEvent } from "@next/third-parties/google";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { GA_MEASUREMENT_ID } from "@/lib/ga";
import { isTrackedOutboundHost } from "@/lib/outbound-links";

function gtag(eventName: string, params: Record<string, string>) {
  window.dataLayer = window.dataLayer || [];
  sendGAEvent("event", eventName, params);
}

/**
 * GA4 config already sends the first page_view. Later App Router navigations
 * do not reload gtag, so send those page views from the client router.
 */
function RoutePageViews() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = searchParams.toString();
  const skipInitialPageView = useRef(true);

  useEffect(() => {
    if (skipInitialPageView.current) {
      skipInitialPageView.current = false;
      return;
    }

    const page_path = search ? `${pathname}?${search}` : pathname;
    gtag("page_view", {
      page_path,
      page_location: window.location.href,
      page_title: document.title,
      send_to: GA_MEASUREMENT_ID,
    });
  }, [pathname, search]);

  return null;
}

function OutboundClicks() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.button !== 0) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (!anchor?.href) return;

      let url: URL;
      try {
        url = new URL(anchor.href);
      } catch {
        return;
      }
      if (url.protocol !== "http:" && url.protocol !== "https:") return;
      if (!isTrackedOutboundHost(url.hostname)) return;

      gtag("click_outbound", {
        link_url: url.href,
        send_to: GA_MEASUREMENT_ID,
      });
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}

export { OutboundClicks, RoutePageViews };
