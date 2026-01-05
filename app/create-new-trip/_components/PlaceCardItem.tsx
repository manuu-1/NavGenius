// "use client"
// import { Button } from "@/components/ui/button"
// import { Clock, ExternalLink, Ticket } from "lucide-react"
// import Image from "next/image"
// import Link from "next/link"
// import { Activity } from "./ChatBox"
// import { useEffect, useState } from "react"
// import axios from "axios"

// type Props = {
//   activity: Activity
// }

// const PlaceCardItem = ({ activity }: Props) => {
//   const [placeImage, setPlaceImage] = useState("/placeholder.jpg")
//   const [imageLoading, setImageLoading] = useState(false)

//   useEffect(() => {
//     if (activity) fetchPlaceImage()
//   }, [activity])

//   const fetchPlaceImage = async () => {
//     setImageLoading(true)
//     try {
//     const res = await axios.post("/api/ai-image", {
//       name: activity.place_name
//     });
//     setPlaceImage(res.data.imageUrl);
//   } catch {
//     setPlaceImage("/placeholder.jpg");
//   }
//  finally {
//       setImageLoading(false)
//     }
//   }

//   return (
//     <div className="flex flex-col gap-2">
//       <div className="relative">
//         <Image
//           src={placeImage}
//           alt={activity.place_name}
//           width={400}
//           height={200}
//           className="object-cover rounded-xl"
//           onError={() => setPlaceImage("/placeholder.jpg")}
//         />
//         {imageLoading && (
//           <div className="absolute inset-0 bg-gray-200 rounded-xl flex items-center justify-center">
//             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
//           </div>
//         )}
//       </div>
//       <h2 className="font-semibold text-lg">{activity.place_name}</h2>
//       <p className="text-gray-500 line-clamp-2">{activity.place_details}</p>
//       <h3 className="flex gap-2 text-blue-500 line-clamp-1">
//         <Ticket /> {activity.ticket_price}
//       </h3>
//       <p className="flex text-orange-400 gap-2">
//         <Clock /> {activity.best_time_to_visit}
//       </p>
//       <Link
//         href={"https://www.google.com/maps/search/?api=1&query=" + activity?.place_name}
//         target="_blank"
//       >
//         <Button size="sm" variant="outline" className="w-full mt-2">
//           View <ExternalLink />
//         </Button>
//       </Link>
//     </div>
//   )
// }

// export default PlaceCardItem


// "use client";
// import { Button } from "@/components/ui/button";
// import { Clock, ExternalLink, Ticket } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";
// import { Activity } from "./ChatBox";
// import { useEffect, useState } from "react";
// import axios from "axios";

// type Props = {
//   activity: Activity;
// };

// const PlaceCardItem = ({ activity }: Props) => {
//   const [placeImage, setPlaceImage] = useState("/placeholder.jpg");
//   const [imageLoading, setImageLoading] = useState(false);

//   useEffect(() => {
//     if (activity?.place_name) {
//       fetchPlaceImage();
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [activity?.place_name]);

//   const fetchPlaceImage = async () => {
//     setImageLoading(true);
//     try {
//       const res = await axios.post("/api/commons-image", {
//         placeName: activity.place_name,
//         type: "place",
//       });

//       setPlaceImage(res.data.imageUrl || "/placeholder.jpg");
//     } catch (error) {
//       console.error("Error fetching place image:", error);
//       setPlaceImage("/placeholder.jpg");
//     } finally {
//       setImageLoading(false);
//     }
//   };

//   return (
//     <div className="flex flex-col gap-2">
//       <div className="relative">
//         <Image
//           src={placeImage}
//           alt={activity.place_name}
//           width={400}
//           height={200}
//           className="object-cover rounded-xl"
//           onError={() => setPlaceImage("/placeholder.jpg")}
//         />
//         {imageLoading && (
//           <div className="absolute inset-0 bg-gray-200 rounded-xl flex items-center justify-center">
//             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
//           </div>
//         )}
//       </div>
//       <h2 className="font-semibold text-lg">{activity.place_name}</h2>
//       <p className="text-gray-500 line-clamp-2">{activity.place_details}</p>
//       <h3 className="flex gap-2 text-blue-500 line-clamp-1">
//         <Ticket /> {activity.ticket_price}
//       </h3>
//       <p className="flex text-orange-400 gap-2">
//         <Clock /> {activity.best_time_to_visit}
//       </p>
//       <Link
//         href={
//           "https://www.google.com/maps/search/?api=1&query=" +
//           activity?.place_name
//         }
//         target="_blank"
//       >
//         <Button size="sm" variant="outline" className="w-full mt-2">
//           View <ExternalLink />
//         </Button>
//       </Link>
//     </div>
//   );
// };

// export default PlaceCardItem;




// "use client";

// import { Button } from "@/components/ui/button";
// import { Clock, ExternalLink, Ticket, MapPin } from "lucide-react";
// import Link from "next/link";
// import { Activity } from "./ChatBox";

// type Props = {
//   activity: Activity;
// };
// function getPlaceImage(name: string) {
//   const p = name.toLowerCase();

//   // 🌊 Water / coastal
//   if (p.includes("beach") || p.includes("island") || p.includes("coast") || p.includes("bay"))
//     return "/place-icons/beach.png";
//   if (p.includes("lake") || p.includes("backwater") || p.includes("dam") || p.includes("reservoir"))
//     return "/place-icons/lake.png";
//   if (p.includes("waterfall") || p.includes("falls") || p.includes("cascade"))
//     return "/place-icons/waterfall.png";
//   if (p.includes("river") || p.includes("ghat"))
//     return "/place-icons/river.png";

//   // ⛰ Nature / adventure
//   if (p.includes("mountain") || p.includes("hill") || p.includes("peak") || p.includes("trek"))
//     return "/place-icons/mountain.png";
//   if (p.includes("valley") || p.includes("meadow"))
//     return "/place-icons/valley.png";
//   if (p.includes("cave") || p.includes("cavern"))
//     return "/place-icons/cave.png";
//   if (p.includes("desert") || p.includes("dune"))
//     return "/place-icons/desert.png";
//   if (p.includes("forest") || p.includes("jungle") || p.includes("wildlife sanctuary") || p.includes("national park"))
//     return "/place-icons/forest.png";

//   // 🛕 Religious / spiritual
//   if (p.includes("temple") || p.includes("mandir") || p.includes("ashram"))
//     return "/place-icons/temple.png";
//   if (p.includes("church") || p.includes("cathedral") || p.includes("basilica"))
//     return "/place-icons/church.png";
//   if (p.includes("mosque") || p.includes("dargah"))
//     return "/place-icons/mosque.png";
//   if (p.includes("monastery") || p.includes("stupa") || p.includes("pagoda"))
//     return "/place-icons/monastery.png";

//   // 🏰 Heritage / history
//   if (p.includes("fort") || p.includes("palace") || p.includes("castle") || p.includes("citadel"))
//     return "/place-icons/fort.png";
//   if (p.includes("monument") || p.includes("heritage") || p.includes("tomb") || p.includes("mahal"))
//     return "/place-icons/monument.png";
//   if (p.includes("museum") || p.includes("gallery") || p.includes("exhibition"))
//     return "/place-icons/museum.png";

//   // 🌳 City nature / leisure
//   if (p.includes("park") || p.includes("garden") || p.includes("botanical") || p.includes("zoo"))
//     return "/place-icons/park.png";
//   if (p.includes("viewpoint") || p.includes("sunset point") || p.includes("sunrise point"))
//     return "/place-icons/viewpoint.png";

//   // 🎢 Fun & entertainment
//   if (p.includes("theme park") || p.includes("amusement park") || p.includes("water park"))
//     return "/place-icons/themepark.png";
//   if (p.includes("aquarium"))
//     return "/place-icons/aquarium.png";
//   if (p.includes("stadium") || p.includes("arena") || p.includes("sports complex"))
//     return "/place-icons/stadium.png";
//   if (p.includes("theatre") || p.includes("opera") || p.includes("cinema") || p.includes("imax"))
//     return "/place-icons/theater.png";

//   // 🛍 Shopping / food / nightlife
//   if (p.includes("mall") || p.includes("shopping center") || p.includes("plaza"))
//     return "/place-icons/mall.png";
//   if (
//     p.includes("market") || p.includes("bazaar") || p.includes("chowk") ||
//     p.includes("street") && p.includes("food")
//   )
//     return "/place-icons/market.png";
//   if (p.includes("pub") || p.includes("bar") || p.includes("club") || p.includes("nightlife"))
//     return "/place-icons/nightlife.png";
//   if (p.includes("cafe") || p.includes("coffee") || p.includes("bistro"))
//     return "/place-icons/cafe.png";
//   if (p.includes("restaurant") || p.includes("dhaba"))
//     return "/place-icons/restaurant.png";

//   // 🏨 Stay / transit specific (just in case AI lists them as activities)
//   if (p.includes("hotel") || p.includes("resort") || p.includes("homestay") || p.includes("hostel"))
//     return "/place-icons/hotel.png";
//   if (p.includes("airport") || p.includes("railway station") || p.includes("station") || p.includes("bus stand"))
//     return "/place-icons/transit.png";

//   // 🧘 Wellness / relaxation
//   if (p.includes("spa") || p.includes("wellness") || p.includes("ayurveda"))
//     return "/place-icons/spa.png";

//   // 🎡 Generic city spot / fallback
//   if (p.includes("city") || p.includes("downtown") || p.includes("square") || p.includes("plaza"))
//     return "/place-icons/city.png";
//   if (
//   p.includes("zoo") ||
//   p.includes("safari park") ||
//   p.includes("animal park")
// )
//   return "/place-icons/zoo.png";
//   // Default generic
//   return "/place-icons/generic.png";
// }



// const PlaceCardItem = ({ activity }: Props) => {
//   const icon = getPlaceImage(activity.place_name);

//   return (
//     <div className="flex flex-col gap-2">
//       {/* Icon / Illustration block */}
//       <div className="relative h-44 rounded-xl bg-gradient-to-tr from-indigo-100 via-sky-100 to-emerald-100 flex items-center justify-center mb-1">
//         <span className="text-5xl">{icon}</span>
//       </div>

//       <h2 className="font-semibold text-base md:text-lg">
//         {activity.place_name}
//       </h2>

//       <p className="text-gray-500 text-sm line-clamp-2">
//         {activity.place_details}
//       </p>

//       {activity.place_address && (
//         <p className="text-gray-500 text-xs flex gap-1 items-start">
//           <MapPin className="w-3 h-3 mt-[2px]" />
//           <span>{activity.place_address}</span>
//         </p>
//       )}

//       <h3 className="flex gap-2 items-center text-blue-500 text-sm mt-1">
//         <Ticket className="w-4 h-4" /> {activity.ticket_price}
//       </h3>

//       <p className="flex items-center text-orange-400 gap-2 text-sm">
//         <Clock className="w-4 h-4" /> {activity.best_time_to_visit}
//       </p>

//       <Link
//         href={
//           "https://www.google.com/maps/search/?api=1&query=" +
//           encodeURIComponent(activity.place_name)
//         }
//         target="_blank"
//       >
//         <Button size="sm" variant="outline" className="w-full mt-2">
//           View <ExternalLink className="w-4 h-4 ml-1" />
//         </Button>
//       </Link>
//     </div>
//   );
// };

// export default PlaceCardItem;



"use client";

import { Button } from "@/components/ui/button";
import { Clock, ExternalLink, Ticket, MapPin } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Activity } from "./ChatBox";

type Props = {
  activity: Activity;
};

function getPlaceImage(name: string) {
  const p = name.toLowerCase();

  // 🌊 Water / coastal
  if (
    p.includes("beach") ||
    p.includes("island") ||
    p.includes("coast") ||
    p.includes("bay")
  )
    return "/place-icons/beach.png";

  if (
    p.includes("lake") ||
    p.includes("backwater") ||
    p.includes("dam") ||
    p.includes("reservoir")
  )
    return "/place-icons/lake.png";

  if (
    p.includes("waterfall") ||
    p.includes("falls") ||
    p.includes("cascade")
  )
    return "/place-icons/waterfall.png";

  if (p.includes("river") || p.includes("ghat"))
    return "/place-icons/river.png";

  // ⛰ Nature / adventure
  if (
    p.includes("mountain") ||
    p.includes("hill") ||
    p.includes("peak") ||
    p.includes("trek")
  )
    return "/place-icons/mountain.png";

  if (p.includes("valley") || p.includes("meadow"))
    return "/place-icons/valley.png";

  if (p.includes("cave") || p.includes("cavern"))
    return "/place-icons/cave.png";

  if (p.includes("desert") || p.includes("dune"))
    return "/place-icons/desert.png";

  if (
    p.includes("forest") ||
    p.includes("jungle") ||
    p.includes("wildlife sanctuary") ||
    p.includes("national park")
  )
    return "/place-icons/forest.png";

  // 🧸 Zoo / safari
  if (
    p.includes("zoo") ||
    p.includes("safari park") ||
    p.includes("animal park")
  )
    return "/place-icons/zoo.png";

  // 🛕 Religious / spiritual
  if (
    p.includes("temple") ||
    p.includes("mandir") ||
    p.includes("ashram")
  )
    return "/place-icons/temple.png";

  if (
    p.includes("church") ||
    p.includes("cathedral") ||
    p.includes("basilica")
  )
    return "/place-icons/church.png";

  if (p.includes("mosque") || p.includes("dargah"))
    return "/place-icons/mosque.png";

  if (
    p.includes("monastery") ||
    p.includes("stupa") ||
    p.includes("pagoda")
  )
    return "/place-icons/monastery.png";

  // 🏰 Heritage / history
  if (
    p.includes("fort") ||
    p.includes("palace") ||
    p.includes("castle") ||
    p.includes("citadel")
  )
    return "/place-icons/fort.png";

  if (
    p.includes("monument") ||
    p.includes("heritage") ||
    p.includes("tomb") ||
    p.includes("mahal")
  )
    return "/place-icons/monument.png";

  if (
    p.includes("museum") ||
    p.includes("gallery") ||
    p.includes("exhibition")
  )
    return "/place-icons/museum.png";

  // 🌳 City nature / leisure
  if (
    p.includes("park") ||
    p.includes("garden") ||
    p.includes("botanical")
  )
    return "/place-icons/park.png";

  if (
    p.includes("viewpoint") ||
    p.includes("sunset point") ||
    p.includes("sunrise point")
  )
    return "/place-icons/viewpoint.png";

  // 🎢 Fun & entertainment
  if (
    p.includes("theme park") ||
    p.includes("amusement park") ||
    p.includes("water park")
  )
    return "/place-icons/themepark.png";

  if (p.includes("aquarium"))
    return "/place-icons/aquarium.png";

  if (
    p.includes("stadium") ||
    p.includes("arena") ||
    p.includes("sports complex")
  )
    return "/place-icons/stadium.png";

  if (
    p.includes("theatre") ||
    p.includes("opera") ||
    p.includes("cinema") ||
    p.includes("imax")
  )
    return "/place-icons/theater.png";

  // 🛍 Shopping / food / nightlife
  if (
    p.includes("mall") ||
    p.includes("shopping center") ||
    p.includes("plaza")
  )
    return "/place-icons/mall.png";

  if (
    p.includes("market") ||
    p.includes("bazaar") ||
    p.includes("chowk") ||
    (p.includes("street") && p.includes("food")) // parentheses fix
  )
    return "/place-icons/market.png";

  if (
    p.includes("pub") ||
    p.includes("bar") ||
    p.includes("club") ||
    p.includes("nightlife")
  )
    return "/place-icons/nightlife.png";

  if (
    p.includes("cafe") ||
    p.includes("coffee") ||
    p.includes("bistro")
  )
    return "/place-icons/cafe.png";

  if (p.includes("restaurant") || p.includes("dhaba"))
    return "/place-icons/restaurant.png";

  // 🏨 Stay / transit
  if (
    p.includes("hotel") ||
    p.includes("resort") ||
    p.includes("homestay") ||
    p.includes("hostel")
  )
    return "/place-icons/hotel.png";

  if (
    p.includes("airport") ||
    p.includes("railway station") ||
    p.includes("station") ||
    p.includes("bus stand")
  )
    return "/place-icons/transit.png";

  // 🧘 Wellness / relaxation
  if (
    p.includes("spa") ||
    p.includes("wellness") ||
    p.includes("ayurveda")
  )
    return "/place-icons/spa.png";

  // 🏙 Generic city spot / fallback
  if (
    p.includes("city") ||
    p.includes("downtown") ||
    p.includes("square") ||
    p.includes("plaza")
  )
    return "/place-icons/city.png";

  // Default generic
  return "/place-icons/generic.png";
}

const PlaceCardItem = ({ activity }: Props) => {
  const imageSrc = getPlaceImage(activity.place_name);

  return (
    <div className="flex flex-col gap-2">
      {/* Static image block */}
      <div className="relative h-44 rounded-xl overflow-hidden mb-1">
        <Image
          src={imageSrc}
          alt={activity.place_name}
          width={400}
          height={200}
          className="w-full h-full object-cover"
        />
      </div>

      <h2 className="font-semibold text-base md:text-lg">
        {activity.place_name}
      </h2>

      <p className="text-gray-500 text-sm line-clamp-2">
        {activity.place_details}
      </p>

      {activity.place_address && (
        <p className="text-gray-500 text-xs flex gap-1 items-start">
          <MapPin className="w-3 h-3 mt-[2px]" />
          <span>{activity.place_address}</span>
        </p>
      )}

      <h3 className="flex gap-2 items-center text-blue-500 text-sm mt-1">
        {/* <Ticket className="w-4 h-4" /> {activity.ticket_price} */}
      </h3>

      <p className="flex items-center text-orange-400 gap-2 text-sm">
        <Clock className="w-4 h-4" /> {activity.best_time_to_visit}
      </p>

      <Link
        href={
          "https://www.google.com/maps/search/?api=1&query=" +
          encodeURIComponent(activity.place_name)
        }
        target="_blank"
      >
        <Button size="sm" variant="outline" className="w-full mt-2">
          View <ExternalLink className="w-4 h-4 ml-1" />
        </Button>
      </Link>
    </div>
  );
};

export default PlaceCardItem;
