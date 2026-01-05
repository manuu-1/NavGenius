import { v } from "convex/values";
import { mutation } from "./_generated/server";



// If a user does not exist, it creates a new record.
// If a user already exists, it just returns the existing one.
export const  CreateNewUser = mutation({
    args:{
        name:v.string(),
        email:v.string(),
        imageUrl:v.string()
    },
    
    handler:async (ctx,args) => {
        const user = await ctx.db.query('UserTable')
        .filter((q) => q.eq(q.field('email'),args.email))
        .collect()

        if (user?.length == 0) {
            const userData = {
                name:args.name,
                email:args.email,
                imageUrl:args.imageUrl
            }

const result = await ctx.db.insert("UserTable", userData);
return { ...userData, _id: result };
        }
        return user[0]
    }
})