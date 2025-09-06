import * as Sentry from "@sentry/node";
import { nodeProfilingIntegration } from "@sentry/profiling-node";
import mongoose from "mongoose";

Sentry.init({
  dsn: "https://977ec45ec60c985865213e465fffdc44@o4509926688358400.ingest.us.sentry.io/4509926695567360",
  sendDefaultPii: true,
  integrations: [
    Sentry.mongooseIntegration({ mongoose }), // ✅ built-in now
    nodeProfilingIntegration(),
    Sentry.mongooseIntegration()
  ],
});
