import crypto from "node:crypto";
import {
  getClientIp,
  methodNotAllowed,
  readJsonBody,
  sendJson
} from "./_lib/http.js";
import { checkRateLimit, saveRsvp } from "./_lib/store.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanString(value, maxLength) {
  if (value === undefined || value === null) {
    return "";
  }

  return String(value)
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function validatePayload(body) {
  const errors = {};

  const name = cleanString(body.name, 80);
  const email = cleanString(body.email, 120).toLowerCase();
  const phone = cleanString(body.phone, 40);
  const message = cleanString(body.message, 500);
  const company = cleanString(body.company, 120);

  const guestsNumber = Number(body.guests);
  const guests = Number.isInteger(guestsNumber) ? guestsNumber : NaN;

  const consent =
    body.consent === true ||
    body.consent === "true" ||
    body.consent === "on";

  if (company) {
    errors.company = "Spam detected.";
  }

  if (name.length < 2) {
    errors.name = "Please enter your full name.";
  }

  if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!Number.isInteger(guests) || guests < 1 || guests > 8) {
    errors.guests = "Guests must be between 1 and 8.";
  }

  if (!consent) {
    errors.consent = "Please agree to receive event updates.";
  }

  return {
    errors,
    data: {
      name,
      email,
      phone,
      guests,
      message,
      consent
    }
  };
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return methodNotAllowed(res, ["POST"]);
  }

  try {
    const ip = getClientIp(req);
    const rateLimit = await checkRateLimit(ip);

    if (rateLimit.limited) {
      return sendJson(res, 429, {
        ok: false,
        error: "Too many RSVP attempts. Please try again later."
      });
    }

    const body = await readJsonBody(req);
    const { errors, data } = validatePayload(body);

    if (Object.keys(errors).length > 0) {
      return sendJson(res, 400, {
        ok: false,
        error: "Please fix the highlighted fields.",
        errors
      });
    }

    const record = {
      id: crypto.randomUUID(),
      ...data,
      createdAt: new Date().toISOString(),
      source: "grand-opening-website",
      ip
    };

    const storage = await saveRsvp(record);

    return sendJson(res, 201, {
      ok: true,
      id: record.id,
      persisted: storage.persisted,
      message: storage.persisted
        ? "Your RSVP has been saved. We will send event details soon."
        : "Your RSVP was received. Database storage is not configured yet."
    });
  } catch (error) {
    const status = error.statusCode || 500;

    console.error("RSVP API error:", error);

    return sendJson(res, status, {
      ok: false,
      error:
        status === 500
          ? "Something went wrong. Please try again."
          : error.message
    });
  }
}
