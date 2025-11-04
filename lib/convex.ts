import { ConvexProvider, ConvexReactClient } from "convex/react";

// Get Convex URL from environment
const convexUrl = process.env.EXPO_PUBLIC_CONVEX_URL || "https://placeholder.convex.cloud";

// Create client - will use placeholder if URL not set
const client = new ConvexReactClient(convexUrl);

export { ConvexProvider, client };

