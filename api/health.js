import { methodNotAllowed, sendJson } from "./_lib/http.js";
import { hasPersistentStore } from "./_lib/store.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return methodNotAllowed(res, ["GET"]);
  }

  return sendJson(res, 200, {
    ok: true,
    service: "business-opening-api",
    persistentStore: hasPersistentStore(),
    time: new Date().toISOString()
  });
}
