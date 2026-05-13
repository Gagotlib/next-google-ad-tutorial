import { AdBanner } from "@/components/ads/AdBanner";
import type { AdPlacement } from "@/lib/ad-config";

type AdSlotProps = {
  placement: AdPlacement;
  lazy?: boolean;
  note?: string;
};

export function AdSlot({ placement, lazy, note }: AdSlotProps) {
  return (
    <div className="my-8">
      <AdBanner placement={placement} lazy={lazy} />
      {note ? <p className="mt-2 text-sm text-[#667168]">{note}</p> : null}
    </div>
  );
}
