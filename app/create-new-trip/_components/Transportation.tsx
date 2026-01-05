// "use client"
// import React from "react"
// import { Button } from "@/components/ui/button"

// const modes = ["Car", "Train", "Flight", "Bus", "Bike"]

// const Transportation = ({ onSelectOption }: { onSelectOption: (value: string) => void }) => {
//   return (
//     <div className="flex flex-col gap-3 mt-4">
//       <p className="font-medium text-gray-800">How do you plan to travel?</p>
//       <div className="flex flex-wrap gap-2">
//         {modes.map((mode) => (
//           <Button
//             key={mode}
//             variant="outline"
//             className="hover:bg-primary hover:text-white transition"
//             onClick={() => onSelectOption(mode)}
//           >
//             {mode}
//           </Button>
//         ))}
//       </div>
//     </div>
//   )
// }

// export default Transportation


'use client'

import React from 'react';
import { Button } from '@/components/ui/button';

const modes = ['Car', 'Train', 'Flight', 'Bus', 'Bike'];

/**
 * A component for selecting a mode of transportation.
 * 
 * @param {object} props
 * @param {(value: string) => void} props.onSelectOption The callback function for when an option is selected.
 */
const Transportation = ({ onSelectOption }: { onSelectOption: (value: string) => void }) => {
  return (
    <div className="flex flex-col gap-3 mt-4">
      <p className="font-medium text-gray-800">How do you plan to travel?</p>
      <div className="flex flex-wrap gap-2">
        {modes.map((mode) => (
          <Button
            key={mode}
            variant="outline"
            className="hover:bg-primary hover:text-white transition"
            onClick={() => onSelectOption(mode)}
          >
            {mode}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default Transportation;
