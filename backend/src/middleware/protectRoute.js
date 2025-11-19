import { requireAuth } from "@clerk/express";
import User from "../models/User.js";
import { upsertStreamUser } from "../lib/stream.js";

export const protectRoute = [
  requireAuth(),
  async (req, res, next) => {
    try {
      const auth = req.auth;
      const clerkId = auth.userId;

      if (!clerkId) return res.status(401).json({ message: "Unauthorized - invalid token" });

      // find user in db by clerk ID
      let user = await User.findOne({ clerkId });

      // If user doesn't exist, create them automatically
      if (!user) {
        console.log("Creating new user for clerkId:", clerkId);
        
        // Extract user info from Clerk session
        const email = auth.sessionClaims?.email || auth.sessionClaims?.email_addresses?.[0]?.email_address || `user_${clerkId}@example.com`;
        const firstName = auth.sessionClaims?.first_name || auth.sessionClaims?.firstName || "";
        const lastName = auth.sessionClaims?.last_name || auth.sessionClaims?.lastName || "";
        const name = firstName && lastName ? `${firstName} ${lastName}` : firstName || lastName || `User ${clerkId.slice(0, 6)}`;
        const profileImage = auth.sessionClaims?.image_url || auth.sessionClaims?.imageUrl || auth.sessionClaims?.profile_image_url || "";
        
        user = await User.create({
          clerkId: clerkId,
          email: email,
          name: name,
          profileImage: profileImage,
        });

        console.log("User created successfully:", user);

        // Create Stream user as well
        try {
          await upsertStreamUser({
            id: clerkId,
            name: user.name,
            image: user.profileImage,
          });
        } catch (streamError) {
          console.error("Error creating Stream user:", streamError);
        }
      }

      // attach user to req
      req.user = user;

      next();
    } catch (error) {
      console.error("Error in protectRoute middleware", error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  },
];
