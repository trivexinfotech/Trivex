"use client";
import { trackEvent } from "@/lib/analytics";
export function TrackedAnchor({ eventName, eventParams, onClick, ...rest }) {
    return (<a {...rest} onClick={(e) => {
            trackEvent(eventName, eventParams);
            onClick?.(e);
        }}/>);
}
