export type QrType = "text" | "url" | "phone" | "sms" | "wifi" | "vcard" | "whatsapp";

export interface QrFields {
  text?: string;
  url?: string;
  phone?: string;
  message?: string;
  ssid?: string;
  password?: string;
  encryption?: string;
  name?: string;
  email?: string;
  org?: string;
}

function digits(value: string | undefined): string {
  return (value ?? "").replace(/[^\d+]/g, "").replace(/^\+/, "");
}

function escapeWifi(value: string | undefined): string {
  return (value ?? "").replace(/([\\;,":])/g, "\\$1");
}

export function buildQrPayload(type: QrType, fields: QrFields): string {
  switch (type) {
    case "text":
      return (fields.text ?? "").trim();
    case "url": {
      const url = (fields.url ?? "").trim();
      if (!url) return "";
      return /^[a-z][a-z0-9+.-]*:\/\//i.test(url) ? url : `https://${url}`;
    }
    case "phone": {
      const phone = digits(fields.phone);
      return phone ? `tel:+${phone}` : "";
    }
    case "sms": {
      const phone = digits(fields.phone);
      if (!phone) return "";
      const message = (fields.message ?? "").trim();
      return `SMSTO:+${phone}:${message}`;
    }
    case "wifi": {
      const ssid = (fields.ssid ?? "").trim();
      if (!ssid) return "";
      const encryption = fields.encryption === "nopass" ? "nopass" : fields.encryption === "WEP" ? "WEP" : "WPA";
      const password = encryption === "nopass" ? "" : escapeWifi(fields.password);
      return `WIFI:T:${encryption};S:${escapeWifi(ssid)};P:${password};;`;
    }
    case "vcard": {
      const name = (fields.name ?? "").trim();
      if (!name) return "";
      const lines = ["BEGIN:VCARD", "VERSION:3.0", `FN:${name}`];
      if (fields.phone?.trim()) lines.push(`TEL:${fields.phone.trim()}`);
      if (fields.email?.trim()) lines.push(`EMAIL:${fields.email.trim()}`);
      if (fields.org?.trim()) lines.push(`ORG:${fields.org.trim()}`);
      lines.push("END:VCARD");
      return lines.join("\n");
    }
    case "whatsapp": {
      const phone = digits(fields.phone);
      if (!phone) return "";
      const message = (fields.message ?? "").trim();
      return `https://wa.me/${phone}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
    }
    default:
      return "";
  }
}
