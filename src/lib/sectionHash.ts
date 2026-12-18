const SECTION_TOKENS: Record<string, string> = {
  home: "f4k9m2x7q1",
  services: "p8s3v6n2c5",
  "why-us": "w7r2t9h4j6",
  team: "g6k2m9x4p7",
  process: "b5c8m3k1z9",
  testimonials: "t6y2f9d4s7",
  faq: "q3n7x2p8m1",
  contact: "c9v4z6k2r8",
  "main-content": "m2h6j8w3x5",
};

const TOKEN_TO_SECTION: Record<string, string> = Object.fromEntries(
  Object.entries(SECTION_TOKENS).map(([section, token]) => [token, section]),
);

export function encodeSectionId(id: string): string {
  if (SECTION_TOKENS[id]) {
    return SECTION_TOKENS[id];
  }

  return btoa(id).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodeSectionHash(hash: string): string | null {
  const token = hash.replace(/^#/, "").replace(/=+$/, "");

  if (!token) {
    return null;
  }

  if (TOKEN_TO_SECTION[token]) {
    return TOKEN_TO_SECTION[token];
  }

  if (!/^[A-Za-z0-9_-]+$/.test(token)) {
    return null;
  }

  try {
    const base64 = token.replace(/-/g, "+").replace(/_/g, "/");
    const padding = (4 - (base64.length % 4)) % 4;
    return atob(base64.padEnd(base64.length + padding, "="));
  } catch {
    return null;
  }
}
