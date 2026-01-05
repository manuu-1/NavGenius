import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server"; // remove if not using Clerk
export const CreateTripDetail = mutation({
    args:{
        tripId:v.string(),
        uid:v.id('UserTable'),
        tripDetail:v.any()
    },
    handler: async (ctx,args) => {
        const result = await ctx.db.insert('TripDetailTable',{
            tripDetail:args.tripDetail,
            tripId:args.tripId,
            uid:args.uid
        })
       return result;  
    },
   
})

export const GetUserTrips = query({
    args:{
        uid: v.id('UserTable'),
    },
    handler: async(ctx,args) =>{
        const result = await ctx.db.query('TripDetailTable')
        .filter(q=>q.eq(q.field('uid'),args.uid))
        .order('desc')
        .collect();
        return result;
    }
})



export const deleteTrip = mutation({
  args: {
    tripId: v.id("TripDetailTable"),
  },
  handler: async ({ db }, { tripId }) => {
    await db.delete(tripId);
    return { success: true };
  },
});

export const GetTripById = query({
  args: {
    uid: v.id("UserTable"),
    tripid: v.string(),
  },
  handler: async (ctx, args) => {
    const result = await ctx.db
      .query("TripDetailTable")
      .filter(q =>
        q.and(
          q.eq(q.field("uid"), args.uid),
          q.eq(q.field("tripId"), args.tripid)
        )
      )
      .first();

    return result ?? null;
  },
});



// export const deleteTrip = mutation(async ({ db }, { tripId }: { tripId: string }) => {
//   // ❌ This is wrong if tripId is just your string field
//   // await db.delete(tripId);

//   // ✅ Correct way: you need the document's _id
//   await db.delete(tripId); // tripId should be of type Id<'TripDetailTable'>
  
//   return { success: true };
// });

// export const deleteTrip = mutation({
//   args: {
//     id: v.id("TripDetailTable"),
//   },
//   handler: async (ctx, args) => {
//     await ctx.db.delete(args.id);
//     return { success: true };
//   },
// });


