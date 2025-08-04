import { clerkClient } from "@clerk/clerk-sdk-node";
import User from "../models/User.js";

export const syncUserIfNotExists = async (req, res, next) => {
  const userId = req.auth()?.userId;

  if (!userId) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  let user = await User.findById(userId);

  if (!user) {
    const clerkUser = await clerkClient.users.getUser(userId);

    user = await User.create({
      _id: clerkUser.id,
      name: `${clerkUser.firstName} ${clerkUser.lastName}`,
      email: clerkUser.emailAddresses[0].emailAddress,
      imageUrl: clerkUser.imageUrl,
    });

    console.log("✅ User created in MongoDB:", user.email);
  }

  req.dbUser = user;
  next();
};
