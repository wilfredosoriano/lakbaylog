import { SafeArea } from "@/components/app-shell/safe-area";
import { MobileHeader } from "@/components/app-shell/mobile-header";
import { TripForm } from "@/components/trips/trip-form";

export default function NewTripPage() {
  return (
    <SafeArea>
      <MobileHeader title="Create Trip" backHref="/trips" />
      <TripForm />
    </SafeArea>
  );
}
