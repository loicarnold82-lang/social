import { defineApp } from "convex/server";
import presence from "@convex-dev/presence/convex.config";
// convex/convex.config.ts
import agent from "@convex-dev/agent/convex.config";

const app = defineApp();
app.use(agent)
export default app;
