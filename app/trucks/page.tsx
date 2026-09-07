"use client";

import { useState } from "react";
import { X, MapPin, User, Truck as TruckIcon, Package, Activity } from "lucide-react";
import { trucks } from "@/lib/demo-data";
import { Truck } from "@/lib/types";
import TruckCard from "@/components/TruckCard";
import StatusBadge from "@/components/StatusBadge";
import DemoModeBanner from "@/components/DemoModeBanner";

export default function TrucksPage() {
  const [selected, setSelected] = useState<Truck | null>(null);

  return (
    <div className="container-lg py-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-navy-900">
            Fleet
          </h1>
          <p className="mt-1 text-sm text-steel-500">
            {trucks.length} trucks · realistic simulated fleet for demonstration
          </p>
        </div>
      </div>

      <div className="mb-6">
        <DemoModeBanner />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {trucks.map((t) => (
          <TruckCard key={t.id} truck={t} onClick={() => setSelected(t)} />
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white">
                  <TruckIcon size={20} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-navy-900">
                    Truck #{selected.number}
                  </h2>
                  <p className="text-xs text-steel-500">{selected.type}</p>
                </div>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full text-steel-400 hover:bg-steel-100"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mt-5 space-y-3">
              <DetailRow icon={Activity} label="Status">
                <StatusBadge status={selected.status} />
              </DetailRow>
              <DetailRow icon={MapPin} label="Current Location">
                {selected.location}
              </DetailRow>
              <DetailRow icon={User} label="Driver">
                {selected.driver}
              </DetailRow>
              <DetailRow icon={Package} label="Current Load">
                {selected.currentLoad ? `#${selected.currentLoad}` : "None"}
              </DetailRow>
            </div>

            <div className="mt-5 rounded-xl bg-steel-50 p-4 text-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-steel-400">
                Availability
              </p>
              <p className="mt-1 font-medium text-navy-900">
                {selected.availability}
              </p>
            </div>

            <button
              onClick={() => setSelected(null)}
              className="mt-5 w-full rounded-lg bg-navy-900 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function DetailRow({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ElementType;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between border-b border-steel-100 pb-3">
      <span className="flex items-center gap-2 text-sm text-steel-500">
        <Icon size={14} />
        {label}
      </span>
      <span className="text-sm font-semibold text-navy-900">{children}</span>
    </div>
  );
}
