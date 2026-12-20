"use client";

import { useEffect, useState } from "react";

interface Lead {
  id: number;
  name: string;
  source: string;
  value: string;
  status: string;
}

const INITIAL_LEADS: Lead[] = [
  { id: 1, name: "Alexander Wright", source: "Enterprise Hub", value: "$45,200", status: "Synced" },
  { id: 2, name: "Sofia Martinez", source: "Salesforce Sync", value: "$18,500", status: "Active" },
  { id: 3, name: "Marcus Chen", source: "Stripe Webhook", value: "$128,000", status: "Synced" },
  { id: 4, name: "Emma Patterson", source: "HubSpot API", value: "$8,900", status: "Active" },
];

export default function ErpCrmLiveFeed() {
  const [leadList, setLeadList] = useState<Lead[]>(INITIAL_LEADS);

  useEffect(() => {
    const names = ["Olivia Taylor", "Liam Johnson", "Nora Bennett", "Lucas Miller", "Lucas Vance"];
    const sources = ["Stripe Webhook", "Salesforce Sync", "Zoho Lead API", "HubSpot API"];
    const values = ["$14,200", "$92,000", "$3,500", "$61,000", "$118,500"];

    const interval = setInterval(() => {
      const newLead: Lead = {
        id: Date.now(),
        name: names[Math.floor(Math.random() * names.length)],
        source: sources[Math.floor(Math.random() * sources.length)],
        value: values[Math.floor(Math.random() * values.length)],
        status: Math.random() > 0.3 ? "Synced" : "Active",
      };
      setLeadList((prev) => [newLead, ...prev.slice(0, 3)]);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col gap-2">
      {leadList.map((lead) => (
        <div
          key={lead.id}
          className="flex items-center justify-between text-xs border-b border-slate-200/70 pb-1.5 last:border-b-0 last:pb-0"
        >
          <div className="flex flex-col min-w-0">
            <span className="font-extrabold text-slate-900 truncate">{lead.name}</span>
            <span className="text-[0.58rem] text-slate-500">{lead.source}</span>
          </div>
          <div className="text-right shrink-0 flex items-center gap-2">
            <span className="font-black text-[#635BFF]">{lead.value}</span>
            <span
              className={`text-[0.55rem] font-black px-1.5 py-0.2 rounded-full ${
                lead.status === "Synced" ? "bg-emerald-50 text-emerald-700" : "bg-blue-50 text-blue-700"
              }`}
            >
              {lead.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
