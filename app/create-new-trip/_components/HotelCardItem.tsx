// "use client"
// import { Button } from "@/components/ui/button"
// import { Star, Wallet } from "lucide-react"
// import Image from "next/image"
// import Link from "next/link"
// import { Hotel } from "./ChatBox"
// import { useEffect, useState } from "react"
// import axios from "axios"

// type Props = {
//   hotel: Hotel
// }

// const HotelCardItem = ({ hotel }: Props) => {
//   const [hotelImage, setHotelImage] = useState("/placeholder.jpg")
//   const [imageLoading, setImageLoading] = useState(false)

//   useEffect(() => {
//     if (hotel) fetchHotelImage()
//   }, [hotel])

//   const fetchHotelImage = async () => {
//     setImageLoading(true)
//      try {
//     const res = await axios.post("/api/ai-image", {
//       name: hotel.hotel_name
//     });
//     setHotelImage(res.data.imageUrl);
//   } catch {
//     setHotelImage("/placeholder.jpg");
//   } finally {
//       setImageLoading(false)
//     }
// }

//   return (
//     <div className="flex flex-col gap-1">
//       <div className="relative">
//         <Image
//           src={hotelImage}
//           alt={hotel?.hotel_name}
//           width={400}
//           height={200}
//           className="rounded-xl shadow object-cover mb-2"
//           onError={() => setHotelImage("/placeholder.jpg")}
//         />
//         {imageLoading && (
//           <div className="absolute inset-0 bg-gray-200 rounded-xl flex items-center justify-center">
//             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
//           </div>
//         )}
//       </div>
//       <h3 className="font-semibold">{hotel.hotel_name}</h3>
//       <h4 className="text-gray-500">{hotel.hotel_address}</h4>
//       <div className="flex justify-between items-center">
//         <p className="flex gap-2 text-green-600">
//           <Wallet />{hotel.price_per_night}
//         </p>
//         <p className="text-yellow-500 flex gap-2">
//           <Star />{hotel.rating}
//         </p>
//       </div>
//       <Link href={"https://www.google.com/maps/search/?api=1&query=" + hotel?.hotel_name} target="_blank">
//         <Button variant="outline" className="mt-1 w-full">View</Button>
//       </Link>
//     </div>
//   )
// }

// export default HotelCardItem



// "use client";
// import { Button } from "@/components/ui/button";
// import { Star, Wallet } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";
// import { Hotel } from "./ChatBox";
// import { useEffect, useState } from "react";
// import axios from "axios";

// type Props = {
//   hotel: Hotel;
// };

// const HotelCardItem = ({ hotel }: Props) => {
//   const [hotelImage, setHotelImage] = useState("/placeholder.jpg");
//   const [imageLoading, setImageLoading] = useState(false);

//   useEffect(() => {
//     if (hotel?.hotel_name) {
//       fetchHotelImage();
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [hotel?.hotel_name]);

//   const fetchHotelImage = async () => {
//     setImageLoading(true);
//     try {
//       const res = await axios.post("/api/commons-image", {
//         placeName: hotel.hotel_name,
//         type: "hotel",
//       });

//       setHotelImage(res.data.imageUrl || "/placeholder.jpg");
//     } catch (error) {
//       console.error("Error fetching hotel image:", error);
//       setHotelImage("/placeholder.jpg");
//     } finally {
//       setImageLoading(false);
//     }
//   };

//   return (
//     <div className="flex flex-col gap-1">
//       <div className="relative">
//         <Image
//           src={hotelImage}
//           alt={hotel?.hotel_name}
//           width={400}
//           height={200}
//           className="rounded-xl shadow object-cover mb-2"
//           onError={() => setHotelImage("/placeholder.jpg")}
//         />
//         {imageLoading && (
//           <div className="absolute inset-0 bg-gray-200 rounded-xl flex items-center justify-center">
//             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
//           </div>
//         )}
//       </div>
//       <h3 className="font-semibold">{hotel.hotel_name}</h3>
//       <h4 className="text-gray-500">{hotel.hotel_address}</h4>
//       <div className="flex justify-between items-center">
//         <p className="flex gap-2 text-green-600">
//           <Wallet />
//           {hotel.price_per_night}
//         </p>
//         <p className="text-yellow-500 flex gap-2">
//           <Star />
//           {hotel.rating}
//         </p>
//       </div>
//       <Link
//         href={
//           "https://www.google.com/maps/search/?api=1&query=" +
//           hotel?.hotel_name
//         }
//         target="_blank"
//       >
//         <Button variant="outline" className="mt-1 w-full">
//           View
//         </Button>
//       </Link>
//     </div>
//   );
// };

// export default HotelCardItem;


"use client";

import { Button } from "@/components/ui/button";
import { Star, Wallet, MapPin } from "lucide-react";
import Link from "next/link";
import { Hotel } from "./ChatBox";
import Image from "next/image";

type Props = {
  hotel: Hotel;
};

const HotelCardItem = ({ hotel }: Props) => {
  // Generic hotel illustration – no external images
  return (
    <div className="flex flex-col gap-2">
      {/* Icon / Illustration block */}
     

<div className="relative mb-2 h-44 rounded-xl overflow-hidden">
  <Image
    src={'/place-icons/hotel.png'}
    alt={hotel.hotel_name}
    fill
    className="object-cover rounded-xl shadow-sm"
  />
</div>


      <h3 className="font-semibold text-base md:text-lg">
        {hotel.hotel_name}
      </h3>

      <p className="text-gray-500 text-sm flex items-start gap-1">
        <MapPin className="w-4 h-4 mt-[2px]" />
        <span>{hotel.hotel_address}</span>
      </p>

      <div className="flex justify-between items-center mt-1 text-sm">
        {/* <p className="flex gap-2 items-center text-green-600 font-medium">
          <Wallet className="w-4 h-4" />
          {hotel.price_per_night}
        </p> */}
        <p className="flex gap-1 items-center text-yellow-500 font-medium">
          <Star className="w-4 h-4" />
          {hotel.rating}
        </p>
      </div>

      <Link
        href={
          "https://www.google.com/maps/search/?api=1&query=" +
          encodeURIComponent(hotel.hotel_name + " " + hotel.hotel_address)
        }
        target="_blank"
      >
        <Button variant="outline" className="mt-2 w-full">
          View on Maps
        </Button>
      </Link>
    </div>
  );
};

export default HotelCardItem;
