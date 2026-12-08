/**
 * MSG91 SMS adapter for KisanSetu.
 *
 * SMS is deliberately disabled unless MSG91_SMS_ENABLED=true and a verified
 * MSG91 flow/template is configured. For Indian numbers, use only a DLT-
 * approved sender/header and template that matches the registered content.
 */
const MSG91_FLOW_URL = "https://control.msg91.com/api/v5/flow";

function toIndianInternationalNumber(value) {
  const digits = String(value || "").replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 12 && digits.startsWith("91")) return digits;
  if (digits.length === 13 && digits.startsWith("091")) return digits.slice(1);
  throw new Error("Farmer phone number is not a valid Indian mobile number.");
}

async function sendBookingSms({ phone, bookingReference, status }) {
  if (process.env.MSG91_SMS_ENABLED !== "true") {
    return { skipped: true, reason: "SMS sending is disabled." };
  }

  const authKey = process.env.MSG91_AUTH_KEY;
  const templateId = process.env.MSG91_TEMPLATE_ID;

  if (!authKey || !templateId) {
    console.warn("MSG91 SMS skipped: MSG91_AUTH_KEY or MSG91_TEMPLATE_ID is missing.");
    return { skipped: true, reason: "MSG91 is not fully configured." };
  }

  const mobile = toIndianInternationalNumber(phone);
  const response = await fetch(MSG91_FLOW_URL, {
    method: "POST",
    headers: {
      accept: "application/json",
      authkey: authKey,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      template_id: templateId,
      short_url: "0",
      recipients: [
        {
          mobiles: mobile,
          VAR1: String(bookingReference || "").slice(0, 40),
          VAR2: String(status || "").slice(0, 80),
        },
      ],
    }),
  });

  const responseBody = await response.json().catch(() => ({}));
  if (!response.ok || responseBody.type === "error" || responseBody.hasError === true) {
    const detail = responseBody.message || responseBody.errors || `HTTP ${response.status}`;
    throw new Error(`MSG91 request failed: ${JSON.stringify(detail)}`);
  }

  return { accepted: true, response: responseBody };
}

module.exports = { sendBookingSms };
