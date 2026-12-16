export async function submitRsvp(payload) {
  const response = await fetch("/api/rsvp", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  let data;

  try {
    data = await response.json();
  } catch {
    data = {
      ok: false,
      error: "Server returned an invalid response."
    };
  }

  if (!response.ok) {
    const error = new Error(data.error || "Request failed.");
    error.status = response.status;
    error.errors = data.errors || {};
    throw error;
  }

  return data;
}
