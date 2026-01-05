// app/my-trips/_components/MyTripCardItem.tsx
// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { Trash2 } from "lucide-react";
// import { Button } from "@/components/ui/button";

// const MyTripCardItem = ({ trip, onDelete }: any) => {
//   const handleDelete = (e: React.MouseEvent) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (!onDelete) return;

//     if (confirm(`Are you sure you want to delete this trip?`)) {
//       onDelete(trip.tripId);
//     }
//   };

//   return (
//     <Link href={`/view-trip/${trip.tripId}`} className="group relative">
//       {/* Delete button */}
//       <button
//         onClick={handleDelete}
//         className="absolute z-10 right-3 top-3 bg-white/80 hover:bg-red-100 p-2 rounded-full shadow-md"
//       >
//         <Trash2 className="text-red-500 w-4 h-4" />
//       </button>

//       <div className="relative w-full aspect-[4/3]">
//         <Image
//   src={
//     trip.imageUrl ||
//     `https://source.unsplash.com/featured/?${encodeURIComponent(
//       trip.destination
//     )}`
//   }
//   alt={trip.destination}
//   fill
//   className="object-cover rounded-xl"
// />

//       </div>

//       <div className="mt-2">
//         <h3 className="font-semibold text-lg">
//           {trip.origin} → {trip.destination}
//         </h3>
//         <p className="text-sm text-gray-500">
//           {trip.tripDetail?.days || "—"} days Trip
//         </p>
//       </div>
//     </Link>
//   );
// };

// export default MyTripCardItem;

// app/my-trips/_components/MyTripCardItem.tsx
"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Trash2 } from "lucide-react";
import { toast } from "react-hot-toast";
import Link from "next/link";
import type { Id } from "@/convex/_generated/dataModel";

interface MyTripCardItemProps {
  trip: {
    _id: Id<"TripDetailTable">;
    tripId: string;              // 👈 add this
    tripDetail: {
      origin: string;
      destination: string;
      duration: string;
      group_size: string;
    };
  };
}

const MyTripCardItem: React.FC<MyTripCardItemProps> = ({ trip }) => {
  const [placeImage, setPlaceImage] = useState("/placeholder.jpg");
  const deleteTrip = useMutation(api.tripDetail.deleteTrip);

  useEffect(() => {
    const fetchImg = async () => {
      try {
        const res = await fetch("/api/commons-image", {
          method: "POST",
          body: JSON.stringify({ placeName: trip.tripDetail.destination }),
        });
        const data = await res.json();
        setPlaceImage(data?.imageUrl || "/placeholder.jpg");
      } catch (_) {}
    };
    fetchImg();
  }, [trip]);

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation(); // prevent following the link
    e.preventDefault();
    try {
      await deleteTrip({ tripId: trip._id }); // assuming mutation expects _id
      toast.success("Trip deleted successfully");
      window.location.reload();
    } catch {
      toast.error("Failed to delete trip");
    }
  };

  return (
    <div className="relative w-80">
      {/* ✅ Now uses trip.tripId */}
      <Link href={`/view-trip/${trip.tripId}`}>
        <div className="border rounded-xl cursor-pointer hover:shadow-md transition">
          <Image
            src={placeImage}
            width={320}
            height={180}
            className="h-48 w-full object-cover"
            alt="Trip Image"
          />
          <div className="p-4">
            <h2 className="font-semibold text-lg truncate">
              {trip.tripDetail.origin} → {trip.tripDetail.destination}
            </h2>
            <p className="text-sm text-gray-500">
              {trip.tripDetail.duration} · {trip.tripDetail.group_size} people
            </p>
          </div>
        </div>
      </Link>

      <Button
        variant="destructive"
        size="sm"
        className="absolute top-2 right-2 rounded-full"
        onClick={handleDelete}
      >
        <Trash2 size={16} />
      </Button>
    </div>
  );
};

export default MyTripCardItem;




// "use client";
// import { Trash2 } from "lucide-react";
// import Image from "next/image";
// import { Trip } from "../page";

// type Props = {
//   trip: Trip;
//   onDelete: (id: Id<"TripDetailTable">) => void;
// };

// const MyTripCardItem = ({ trip, onDelete }: Props) => {
//   return (
//     <div className="relative bg-white rounded-xl shadow-md overflow-hidden">

//       {/* Delete Button */}
//       <button
//         onClick={() => onDelete(trip._id)}
//         className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-red-500 hover:text-white transition"
//       >
//         <Trash2 size={18} />
//       </button>

//       <Image
//         src={trip.tripDetail?.locationImage}
//         width={500}
//         height={300}
//         alt="trip"
//         className="w-full h-56 object-cover"
//       />

//       <div className="p-4">
//         <h2 className="font-semibold text-lg">
//           {trip.tripDetail?.source} → {trip.tripDetail?.destination}
//         </h2>
//         <p className="text-gray-600 text-sm">
//           {trip.tripDetail?.days} Days Trip — {trip.tripDetail?.budget} Budget
//         </p>
//       </div>

//     </div>
//   );
// };

// export default MyTripCardItem;

