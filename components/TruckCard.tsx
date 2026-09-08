import { Truck as TruckIcon, User, MapPin } from "lucide-react";
import { Truck } from "@/lib/types";
import StatusBadge from "./StatusBadge";

export default function TruckCard({
  truck,
  onClick,
}: {
  truck: Truck;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="card card-hover p-5 w-full text-left flex flex-col gap-3.5"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-white">
            <TruckIcon size={16} />
          </div>
          <div>
            <p className="text-sm font-bold text-navy-900">Truck #{truck.number}</p>
            <p className="text-xs text-steel-500">{truck.type}</p>
          </div>
        </div>
        <StatusBadge status={truck.status} />
      </div>

      <div className="space-y-1.5 text-sm text-steel-600">
        <div className="flex items-center gap-1.5">
          <MapPin size={13} className="text-steel-400 shrink-0" />
          <span>{truck.location}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <User size={13} className="text-steel-400 shrink-0" />
          <span>{truck.driver}</span>
        </div>
      </div>

      <div className="pt-2 border-t border-steel-100 text-xs">
        <span className="text-steel-400">
          {truck.currentLoad ? `Load #${truck.currentLoad} · ` : ""}
        </span>
        <span className="font-medium text-steel-700">{truck.availability}</span>
      </div>
    </button>
  );
}
