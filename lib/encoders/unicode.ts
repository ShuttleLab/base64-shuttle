export type UnicodeFormat =
  | "backslash"
  | "uplus"
  | "hexentity"
  | "decentity"
  | "utf8"
  | "ansi";

// Unicode code points that Windows-1252 maps into the 0x80–0x9F range.
const CP1252_EXTRA: Record<number, number> = {
  0x20ac: 0x80,
  0x201a: 0x82,
  0x0192: 0x83,
  0x201e: 0x84,
  0x2026: 0x85,
  0x2020: 0x86,
  0x2021: 0x87,
  0x02c6: 0x88,
  0x2030: 0x89,
  0x0160: 0x8a,
  0x2039: 0x8b,
  0x0152: 0x8c,
  0x017d: 0x8e,
  0x2018: 0x91,
  0x2019: 0x92,
  0x201c: 0x93,
  0x201d: 0x94,
  0x2022: 0x95,
  0x2013: 0x96,
  0x2014: 0x97,
  0x02dc: 0x98,
  0x2122: 0x99,
  0x0161: 0x9a,
  0x203a: 0x9b,
  0x0153: 0x9c,
  0x017e: 0x9e,
  0x0178: 0x9f,
};

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes, (byte) => byte.toString(16).toUpperCase().padStart(2, "0")).join(" ");
}

function encodeWindows1252(input: string): Uint8Array {
  const bytes: number[] = [];
  for (const char of input) {
    const code = char.codePointAt(0)!;
    const extra = CP1252_EXTRA[code];
    if (extra !== undefined) {
      bytes.push(extra);
    } else if (code <= 0x7f || (code >= 0xa0 && code <= 0xff)) {
      bytes.push(code);
    } else {
      throw new Error(
        `Character "${char}" (U+${code.toString(16).toUpperCase().padStart(4, "0")}) cannot be encoded in ANSI / Windows-1252. Use UTF-8 bytes instead.`
      );
    }
  }
  return new Uint8Array(bytes);
}

export function encodeUnicode(input: string, format: UnicodeFormat): string {
  if (format === "utf8") {
    return bytesToHex(new TextEncoder().encode(input));
  }
  if (format === "ansi") {
    return bytesToHex(encodeWindows1252(input));
  }

  let result = "";
  for (const char of input) {
    const code = char.codePointAt(0)!;
    switch (format) {
      case "backslash":
        // JavaScript string escapes use UTF-16 surrogate pairs above U+FFFF.
        result +=
          code > 0xffff
            ? `\\u${(0xd800 + ((code - 0x10000) >> 10)).toString(16).padStart(4, "0")}\\u${(0xdc00 + ((code - 0x10000) & 0x3ff)).toString(16).padStart(4, "0")}`
            : `\\u${code.toString(16).padStart(4, "0")}`;
        break;
      case "uplus":
        result += `U+${code.toString(16).toUpperCase().padStart(4, "0")}`;
        break;
      case "hexentity":
        result += `&#x${code.toString(16)};`;
        break;
      case "decentity":
        result += `&#${code};`;
        break;
    }
  }
  return result;
}

function decodeByteSequence(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  const tokens = trimmed.split(/[\s,]+/);
  const hasPrefix = tokens.some((token) => /^(?:\\x|0x)/i.test(token));
  const bytePattern = /^(?:\\x|0x)?([0-9a-fA-F]{2})$/;
  const bytes: number[] = [];

  for (const token of tokens) {
    const match = token.match(bytePattern);
    if (!match) return null;
    bytes.push(parseInt(match[1], 16));
  }

  // Avoid turning a short plain word like "AB" into a byte sequence; single
  // bare bytes must contain a digit (e.g. "E9", "41", "80").
  if (!hasPrefix) {
    if (bytes.length === 1 && !/\d/.test(tokens[0])) return null;
    if (bytes.length < 1) return null;
  }

  const data = new Uint8Array(bytes);
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(data);
  } catch {
    const reverse = new Map(
      Object.entries(CP1252_EXTRA).map(([codePoint, byte]) => [byte, Number(codePoint)])
    );
    return Array.from(data, (byte) => {
      const mapped = reverse.get(byte);
      return String.fromCodePoint(mapped ?? byte);
    }).join("");
  }
}

export function decodeUnicode(input: string): string {
  const decodedBytes = decodeByteSequence(input);
  if (decodedBytes !== null) return decodedBytes;

  return input.replace(
    /\\u([0-9a-fA-F]{4,6})|U\+([0-9a-fA-F]{4,6})|&#x([0-9a-fA-F]+);|&#(\d+);|\\x([0-9a-fA-F]{2})/g,
    (_match, b1, b2, b3, b4, b5) => {
      if (b5) {
        return String.fromCharCode(parseInt(b5, 16));
      }
      const hex = b1 || b2 || b3;
      if (hex) {
        return String.fromCodePoint(parseInt(hex, 16));
      }
      if (b4) {
        return String.fromCodePoint(parseInt(b4, 10));
      }
      return _match;
    }
  );
}
