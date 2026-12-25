"use client";

import { useState } from "react";
import { RefreshCw, ShieldCheck, HardDriveDownload, Gauge } from "lucide-react";
import { CARE_TABS } from "@/data/content";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const CARE_ICONS = {
  updates: RefreshCw,
  backups: HardDriveDownload,
  security: ShieldCheck,
  speed: Gauge,
};

export function CareBoardDemo() {
  const [activeTab, setActiveTab] = useState(CARE_TABS[0].id);

  return (
    <div className="folded-plane chamfer-tr-lg bg-paper p-5 sm:p-7">
      <p className="text-xs font-semibold text-[#0C7BA0] mb-3">
        Sample monthly care board
      </p>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList
          aria-label="Monthly website care categories"
          className="grid w-full grid-cols-2 sm:grid-cols-4 gap-2 border-0 bg-transparent p-0 mb-5"
        >
          {CARE_TABS.map((tab) => {
            const Icon = CARE_ICONS[tab.id];
            return (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="flex items-center justify-start gap-2 border border-ink/12 bg-mist px-3 py-2.5 text-xs text-ink data-[state=active]:border-sky data-[state=active]:bg-[#ECFBFF] data-[state=active]:text-[#0C7BA0]"
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{tab.label}</span>
              </TabsTrigger>
            );
          })}
        </TabsList>

        {CARE_TABS.map((tab) => (
          <TabsContent key={tab.id} value={tab.id} className="grid gap-4 sm:grid-cols-2">
            {tab.tasks.map((task) => (
              <div
                key={task.title}
                className="border border-ink/10 bg-mist/70 p-4 border-l-2 border-l-sky"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-sm font-bold text-ink">{task.title}</span>
                  <span className="bg-paper border border-sky/40 px-2 py-0.5 text-[10px] font-semibold text-[#0C7BA0] shrink-0">
                    {task.frequency}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-body">{task.detail}</p>
              </div>
            ))}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
