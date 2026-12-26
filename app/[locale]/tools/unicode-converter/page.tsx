import { getTranslations, setRequestLocale } from "next-intl/server";
import Link from "next/link";

import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

type Props = { params: Promise<{ locale: string }> };

const BASE_URL = "https://base64.shuttlelab.org";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const languages = {
    en: "/tools/unicode-converter",
    zh: "/zh/tools/unicode-converter",
    "x-default": "/tools/unicode-converter",
  };
  if (locale === "zh") {
    return {
      title: "Unicode 转换器（在线）– 文本转 Unicode、Unicode 转文本与 UTF-8",
      description: "把文本转换为 Unicode 码点、\\uXXXX 转义、HTML 实体、UTF-8 字节或 ANSI（Windows-1252）字节，也可把 Unicode 解码回可读文本。免费、私密，全程在浏览器中运行。",
      alternates: {
        canonical: `/${locale}/tools/unicode-converter`,
        languages,
      },
    };
  }
  return {
    title: "Unicode Converter — Text to Unicode, Unicode to Text & UTF-8",
    description: "Convert text to Unicode code points, escapes, HTML entities, UTF-8 or ANSI bytes — and decode Unicode back to text. Free, private, in your browser.",
    alternates: {
      canonical: "/tools/unicode-converter",
      languages,
    },
  };
}

export default async function UnicodeConverterPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  if (locale === "zh") {
    const t = await getTranslations("toolPages");
    return (
      <div className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold tracking-tight mb-4">{t("unicodeConverter.title")}</h1>
        <p className="text-lg text-muted-foreground mb-10">{t("unicodeConverter.subtitle")}</p>

        <Card className="border-primary/30 bg-primary/5">
          <CardContent className="flex flex-col items-center gap-4 py-10 text-center">
            <p className="text-base font-medium">在首页打开 Unicode 转换工具，立即开始转换。</p>
            <Link
              href="/zh/#tool"
              className="inline-flex items-center justify-center h-10 gap-1.5 rounded-lg bg-primary text-primary-foreground px-5 text-sm font-medium hover:bg-primary/80 transition-colors"
            >
              <ArrowRight className="size-4 mr-1.5" />
              {t("openTool")}
            </Link>
          </CardContent>
        </Card>

        <p className="text-center text-sm text-muted-foreground mt-10">
          <Link href="/tools/unicode-converter" className="underline hover:text-foreground transition-colors">
            {t("fullGuide")}
          </Link>
        </p>
      </div>
    );
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Tools", item: `${BASE_URL}/#tool` },
      { "@type": "ListItem", position: 3, name: "Unicode Converter — Text to Unicode & Unicode to Text" },
    ],
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Convert Text to Unicode Online",
    description: "Convert text to Unicode code points, escapes, HTML entities, UTF-8 bytes, or ANSI bytes — and decode Unicode back to text — with a free online converter.",
    step: [
      {
        "@type": "HowToStep",
        name: "Open the Unicode converter",
        text: "Navigate to the Unicode Converter page on Base64 Shuttle. No installation or registration is needed.",
        url: `${BASE_URL}/tools/unicode-converter`,
      },
      {
        "@type": "HowToStep",
        name: "Enter your text",
        text: "Type or paste the text you want to convert. The converter accepts any Unicode characters, including emojis, CJK characters, and symbols.",
      },
      {
        "@type": "HowToStep",
        name: "Select the output format",
        text: "Choose your desired output format: Unicode code points (U+XXXX), JavaScript escape sequences (\\uXXXX), HTML numeric entities (&#xXXXX; or &#NNNN;), UTF-8 bytes (hex), or ANSI / Windows-1252 bytes (hex).",
      },
      {
        "@type": "HowToStep",
        name: "Click Encode",
        text: "Press the Encode button to transform each character into its Unicode representation in the selected format. To convert Unicode back to readable text, paste the encoded string and click Decode instead.",
      },
      {
        "@type": "HowToStep",
        name: "Copy the output",
        text: "Click the Copy button to save the converted string to your clipboard. Paste it into your code, HTML, UTF-8 or legacy Windows workflow.",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is Unicode?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Unicode is a universal character encoding standard that assigns a unique number (code point) to every character in every writing system, plus symbols, punctuation, and emojis. It covers over 149,000 characters from more than 150 scripts.",
        },
      },
      {
        "@type": "Question",
        name: "What is a Unicode code point?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A Unicode code point is a unique numerical identifier for a character in the Unicode standard. It is written as U+XXXX, where XXXX is a hexadecimal number. For example, the code point for the letter &quot;A&quot; is U+0041.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between Unicode and UTF-8?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Unicode defines the set of characters and their code points. UTF-8 is an encoding that maps those code points to byte sequences for storage and transmission. UTF-8 uses 1 to 4 bytes per character and is backward-compatible with ASCII.",
        },
      },
      {
        "@type": "Question",
        name: "When should I use Unicode escape sequences?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Use Unicode escapes when you need to include characters that cannot be typed directly, when your file encoding does not support certain characters, or when you want to ensure cross-platform compatibility. They are common in JavaScript, CSS, Java, and HTML.",
        },
      },
      {
        "@type": "Question",
        name: "Can I convert emojis to Unicode?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, the converter handles emojis and other supplementary characters. Emojis are in the supplementary Unicode planes (above U+FFFF) and are represented using surrogate pairs in JavaScript or full code points in HTML and CSS.",
        },
      },
      {
        "@type": "Question",
        name: "What are HTML entities?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "HTML entities are special strings that represent characters in HTML. They start with &amp; and end with a semicolon. Numeric entities like &amp;#8364; represent the euro sign (€) using its Unicode code point. Named entities like &amp;amp; use predefined names for common characters.",
        },
      },
      {
        "@type": "Question",
        name: "How do I convert Unicode to text?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Paste the escaped Unicode into the input box and click Decode. The converter turns JavaScript escapes (\\u4E2D), code points (U+4E2D), HTML numeric entities (&#x4E2D; or &#20013;), and hex byte sequences back into readable characters such as 中.",
        },
      },
      {
        "@type": "Question",
        name: "Can I convert UTF-8 bytes to text?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Choose UTF-8 bytes (hex) to encode text as space-separated byte values such as E4 B8 AD, then click Decode to turn UTF-8 hex bytes back into readable text. The tool works with pasted text and hex byte sequences, not arbitrary binary files.",
        },
      },
      {
        "@type": "Question",
        name: "What is ANSI to Unicode conversion?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "ANSI here means Windows-1252, the legacy single-byte encoding used by many Windows applications. Choose ANSI / Windows-1252 bytes (hex) to encode characters such as é as E9, or paste Windows-1252 hex bytes (E9 or \\xE9) and click Decode to convert them to Unicode text. Characters outside the Windows-1252 repertoire, such as Chinese characters or emoji, need UTF-8 instead.",
        },
      },
    ],
  };

  const techArticleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: "Unicode Converter — Text to Unicode, Unicode to Text & UTF-8",
    description: "A practical guide to Unicode code points, escape sequences, UTF-8 bytes, ANSI / Windows-1252 bytes, and converting Unicode back to readable text online.",
    author: {
      "@type": "Organization",
      name: "Base64 Shuttle",
      url: BASE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "Base64 Shuttle",
      url: BASE_URL,
    },
    datePublished: "2025-01-01",
    dateModified: "2026-12-26",
    url: `${BASE_URL}/tools/unicode-converter`,
    about: {
      "@type": "Thing",
      name: "Unicode Conversion",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(techArticleSchema) }} />

      <div className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold tracking-tight mb-4">Unicode Converter — Text to Unicode, Unicode to Text &amp; UTF-8</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Convert text to Unicode code points, \uXXXX escapes, HTML entities, UTF-8 bytes, or ANSI (Windows-1252) bytes — and decode Unicode back to readable text. Base64 Shuttle processes everything in your browser for fast, private results.
        </p>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">What Is Unicode?</h2>
          <p className="mb-4">
            Unicode is the universal character encoding standard that enables computers to consistently represent and manipulate text from any writing system in the world. It assigns a unique number, called a code point, to every character—whether it is a Latin letter, a Chinese ideograph, a mathematical symbol, or an emoji. The Unicode Standard currently defines over 149,000 characters covering more than 150 scripts.
          </p>
          <p className="mb-4">
            Before Unicode, computers used competing encoding systems like ASCII, ISO 8859, and Shift-JIS, each covering only a limited set of characters. This caused compatibility problems when text was exchanged between systems using different encodings. Unicode solved this by providing a single, universal set of characters that all systems can use.
          </p>
          <p className="mb-4">
            Unicode code points are written in the format U+XXXX, where XXXX is a hexadecimal number. The Basic Multilingual Plane (BMP) contains code points from U+0000 to U+FFFF and covers most commonly used characters. Supplementary planes (U+10000 and above) contain additional scripts, historic writing systems, and emojis.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">How to Convert Text to Unicode</h2>
          <ol className="list-decimal pl-6 space-y-3">
            <li>
              <strong>Open the converter:</strong> Navigate to the Unicode Converter page on Base64 Shuttle. The tool is ready to use immediately.
            </li>
            <li>
              <strong>Enter your text:</strong> Type or paste the text containing the characters you want to convert. The converter accepts any Unicode character, including emojis and symbols.
            </li>
            <li>
              <strong>Choose the output format:</strong> Select Unicode code points (U+XXXX), JavaScript escapes (\\uXXXX), HTML numeric entities (&#xXXXX; or &#NNNN;), UTF-8 bytes (hex), or ANSI / Windows-1252 bytes (hex).
            </li>
            <li>
              <strong>Click Encode:</strong> The tool transforms each character into its Unicode representation in the selected format. The result appears instantly. To go the other way — Unicode to text — paste the encoded string and click Decode.
            </li>
            <li>
              <strong>Copy the output:</strong> Click the Copy button to save the converted string. Use it in your source code, HTML documents, or configuration files.
            </li>
          </ol>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Key Features</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Multiple output formats:</strong> Convert to Unicode code points, JavaScript escape sequences, HTML numeric entities, UTF-8 bytes (hex), or ANSI / Windows-1252 bytes (hex).</li>
            <li><strong>Full Unicode support:</strong> Handles all Unicode planes, including supplementary characters like emojis, historic scripts, and mathematical symbols; JavaScript escapes use proper UTF-16 surrogate pairs.</li>
            <li><strong>Client-side processing:</strong> All conversion happens in your browser. Your text is never sent to any server.</li>
            <li><strong>Unicode to text:</strong> Paste \uXXXX escapes, U+XXXX code points, HTML entities, or hex byte sequences and click Decode to get readable text back.</li>
            <li><strong>UTF-8 bytes:</strong> Encode text as space-separated UTF-8 byte values (for example, é → C3 A9) and decode UTF-8 hex bytes back to text.</li>
            <li><strong>ANSI / Windows-1252 bytes:</strong> Encode legacy Windows-1252 characters as hex bytes (é → E9) for CSV, legacy Windows, and mojibake debugging. Characters outside the Windows-1252 repertoire, such as Chinese text or emoji, need UTF-8 instead.</li>
            <li><strong>Free and unlimited:</strong> Convert as much text as you want with no usage limits, watermarks, or hidden costs.</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Common Use Cases for Unicode Conversion</h2>
          <p className="mb-4">
            <strong>JavaScript and web development:</strong> JavaScript uses \\uXXXX escape sequences to represent Unicode characters in string literals. This is essential when you need to include characters that cannot be typed on your keyboard or when your source file encoding does not support certain characters.
          </p>
          <p className="mb-4">
            <strong>HTML entity encoding:</strong> HTML documents use numeric character references (&amp;#XXXX;) to display special characters. When you need to show a copyright symbol, a non-breaking space, or a character from another script, converting it to an HTML entity ensures it displays correctly in all browsers.
          </p>
          <p className="mb-4">
            <strong>Internationalization (i18n):</strong> When building applications that support multiple languages, you often need to work with Unicode escape sequences in resource files, configuration files, and translation strings. The converter helps you prepare these strings correctly.
          </p>
          <p className="mb-4">
            <strong>Emoji integration:</strong> Emojis are Unicode characters in the supplementary planes. Converting emojis to their code point values helps you include them programmatically in applications, especially when the development environment does not support emoji input directly.
          </p>
          <p className="mb-4">
            <strong>Data analysis and debugging:</strong> When debugging text processing issues, knowing the exact Unicode code points of characters helps identify invisible characters, homoglyphs (characters that look similar but have different code points), and encoding errors.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Unicode Encoding Formats Explained</h2>
          <p className="mb-4">
            <strong>Unicode code points (U+XXXX):</strong> The standard notation for Unicode characters. U+0041 represents &quot;A&quot;, U+4E2D represents the Chinese character &quot;中&quot;, and U+1F600 represents the grinning face emoji. This format is used in documentation, specifications, and academic contexts.
          </p>
          <p className="mb-4">
            <strong>HTML entities (&amp;#XXXX;):</strong> Numeric character references used in HTML. The decimal code point is placed between &amp;# and ;. For example, &amp;#8364; displays the euro sign (€). You can also use hexadecimal with &amp;#x prefix: &amp;#x20AC;.
          </p>
          <p className="mb-4">
            <strong>JavaScript escapes (\\uXXXX):</strong> The \\u prefix followed by four hex digits in JavaScript string literals. For characters above U+FFFF, JavaScript uses surrogate pairs: \\uD83D\\uDE00 for the grinning face emoji.
          </p>
          <p className="mb-4">
            <strong>UTF-8 bytes (hex):</strong> UTF-8 is the variable-width encoding used by the web. It stores ASCII in one byte and other characters in two to four bytes, so é becomes C3 A9 and 中 becomes E4 B8 AD. Encoding to UTF-8 bytes is useful for checking byte-level output; decoding accepts space-separated hex bytes, \\xNN escapes, or 0xNN bytes (UTF-8 is tried first, then Windows-1252).
          </p>
          <p className="mb-4">
            <strong>ANSI / Windows-1252 bytes (hex):</strong> ANSI in this context means Windows-1252, the single-byte encoding used by many legacy Windows programs. Characters such as é (E9) or € (80) fit in one byte, but characters outside its repertoire — including Chinese, Japanese, Korean, and emoji — cannot be represented. When you decode hex bytes with the ANSI format, the tool shows the Windows-1252 interpretation. If you need text that works across platforms and languages, convert to UTF-8 instead.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Unicode to Text and UTF-8: What&apos;s the Difference?</h2>
          <p className="mb-4">
            <strong>Unicode</strong> assigns a code point to each character, such as U+4E2D for 中. <strong>Unicode-to-text conversion</strong> means turning an escaped representation — \\u4E2D, U+4E2D, &amp;#x4E2D;, or &amp;#20013; — back into the readable character 中. Paste the escaped string and click <strong>Decode</strong>.
          </p>
          <p className="mb-4">
            <strong>UTF-8</strong> is an encoding of those code points into bytes. The same character 中 is U+4E2D as a code point but E4 B8 AD as UTF-8 bytes. If you have a <strong>UTF-8 converter</strong> task, choose UTF-8 bytes (hex) to encode, then paste the byte values and click Decode to convert them back to text. For legacy Windows data, use the ANSI / Windows-1252 option instead — and switch to UTF-8 whenever the text contains characters ANSI cannot represent.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">What is Unicode?</h3>
                <p className="text-muted-foreground">Unicode is a universal character encoding standard that assigns a unique number (code point) to every character in every writing system, plus symbols, punctuation, and emojis. It covers over 149,000 characters from more than 150 scripts.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">What is a Unicode code point?</h3>
                <p className="text-muted-foreground">A Unicode code point is a unique numerical identifier for a character in the Unicode standard. It is written as U+XXXX, where XXXX is a hexadecimal number. For example, the code point for the letter &quot;A&quot; is U+0041.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">What is the difference between Unicode and UTF-8?</h3>
                <p className="text-muted-foreground">Unicode defines the set of characters and their code points. UTF-8 is an encoding that maps those code points to byte sequences for storage and transmission. UTF-8 uses 1 to 4 bytes per character and is backward-compatible with ASCII.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">When should I use Unicode escape sequences?</h3>
                <p className="text-muted-foreground">Use Unicode escapes when you need to include characters that cannot be typed directly, when your file encoding does not support certain characters, or when you want to ensure cross-platform compatibility. They are common in JavaScript, CSS, Java, and HTML.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">Can I convert emojis to Unicode?</h3>
                <p className="text-muted-foreground">Yes, the converter handles emojis and other supplementary characters. Emojis are in the supplementary Unicode planes (above U+FFFF) and are represented using surrogate pairs in JavaScript or full code points in HTML and CSS.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">What are HTML entities?</h3>
                <p className="text-muted-foreground">HTML entities are special strings that represent characters in HTML. They start with &amp; and end with a semicolon. Numeric entities like &amp;#8364; represent the euro sign (€) using its Unicode code point. Named entities like &amp;amp; use predefined names for common characters.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">How do I convert Unicode to text?</h3>
                <p className="text-muted-foreground">Paste the escaped Unicode into the input box and click Decode. The converter turns JavaScript escapes (\\u4E2D), code points (U+4E2D), HTML numeric entities (&amp;#x4E2D; or &amp;#20013;), and hex byte sequences back into readable characters such as 中.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">Can I convert UTF-8 bytes to text?</h3>
                <p className="text-muted-foreground">Yes. Choose UTF-8 bytes (hex) to encode text as space-separated byte values such as E4 B8 AD, then click Decode to turn UTF-8 hex bytes back into readable text. The tool works with pasted text and hex byte sequences, not arbitrary binary files.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">What is ANSI to Unicode conversion?</h3>
                <p className="text-muted-foreground">ANSI here means Windows-1252, the legacy single-byte encoding used by many Windows applications. Choose ANSI / Windows-1252 bytes (hex) to encode characters such as é as E9, or paste Windows-1252 hex bytes (E9 or \\xE9) and click Decode to convert them to Unicode text. Characters outside the Windows-1252 repertoire, such as Chinese characters or emoji, need UTF-8 instead.</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <div className="text-center mt-12">
          <Link href="/" className="inline-flex items-center justify-center h-9 gap-1.5 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-medium hover:bg-primary/80 transition-colors">
            
              <ArrowRight className="size-4 mr-2" />
              Try Base64 Shuttle Free
            
          </Link>
        </div>
      </div>
    </>
  );
}
