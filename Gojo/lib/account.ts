export type Role = "traveler" | "host";
export type SignInMethod = "phone" | "email" | "Google" | "Apple";
export type DemoProfile = { name: string; role: Role; method: SignInMethod };

// The prototype retains a display name and preferences only. No authentication secrets are needed.
export function displayName(name: string, email: string, method: SignInMethod) {
  if (name.trim()) return name.trim().replace(/\s+/g, " ").slice(0, 50);
  if (method === "email") {
    const words = email
      .split("@")[0]
      .split(/[._+\-\s]+/)
      .filter(Boolean)
      .slice(0, 2);
    const derived = words.map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
    if (derived) return derived.slice(0, 50);
  }
  return "";
}
export function initials(name: string) {
  const words = name.trim().split(/\s+/);
  const last = words.length > 1 ? words[words.length - 1] : "";
  return (Array.from(words[0])[0] + (Array.from(last)[0] || "")).toLocaleUpperCase();
}
export function phoneNumber(prefix: string, number: string) {
  const raw = number.replace(/[\s()-]/g, "");
  const code = prefix.trim().replace(/^\+?/, "+");
  const full = raw.startsWith("+")
    ? raw
    : code === "+251" && /^251\d{9}$/.test(raw)
      ? "+" + raw
      : code + raw.replace(/^0/, "");
  if (!/^\+[1-9]\d{7,14}$/.test(full)) return "";
  if (full.startsWith("+251") && full.length !== 13) return "";
  return full;
}
