import RoomTour from "@/components/RoomTour";
import BookingForm from "@/components/BookingForm";
import BuildingScene from "@/components/BuildingScene";

export default function Home() {
  return (
    <div>
      <BuildingScene />
      <RoomTour />
      <BookingForm />
    </div>
  );
}
