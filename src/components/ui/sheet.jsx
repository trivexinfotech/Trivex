"use client";

import { Dialog as SheetPrimitive } from "radix-ui";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export const Sheet = SheetPrimitive.Root;
export const SheetTrigger = SheetPrimitive.Trigger;
export const SheetClose = SheetPrimitive.Close;
export const SheetTitle = SheetPrimitive.Title;

export function SheetContent({ className, children, closeLabel = "Close", ...props }) {
  return (
    <SheetPrimitive.Portal>
      <SheetPrimitive.Overlay className="fixed inset-0 z-50 bg-ink/45 backdrop-blur-xs" />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-[min(88vw,360px)] flex-col bg-paper shadow-2xl border-l border-ink/12 outline-none",
          className
        )}
        style={{
          clipPath: "polygon(20px 0, 100% 0, 100% 100%, 0 100%, 0 34.6px)",
        }}
        {...props}
      >
        <div className="h-1 w-full bg-spectrum" aria-hidden="true" />
        {children}
        <SheetPrimitive.Close asChild>
          <Button
            variant="outline"
            size="icon"
            aria-label={closeLabel}
            className="absolute top-5 right-6"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </Button>
        </SheetPrimitive.Close>
      </SheetPrimitive.Content>
    </SheetPrimitive.Portal>
  );
}
