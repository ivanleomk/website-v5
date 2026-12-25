"use client";

import { useEffect, useState, type ReactNode } from "react";
import TableOfContents from "@/app/blog/[slug]/toc";
import NewsletterSignup from "@/components/newsletter-signup";
import type { BlogHeading } from "@/content/blog/registry";

type BilingualPostProps = {
  enTitle: string;
  zhTitle: string;
  author: string;
  formattedDate: string;
  enHeadings: BlogHeading[];
  zhHeadings: BlogHeading[];
  english: ReactNode;
  chinese: ReactNode;
};

export function BilingualPost({
  enTitle,
  zhTitle,
  author,
  formattedDate,
  enHeadings,
  zhHeadings,
  english,
  chinese,
}: BilingualPostProps) {
  const [lang, setLang] = useState<"en" | "zh">("en");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("lang")?.toLowerCase() === "zh") {
      setLang("zh");
    }
  }, []);

  const toggleLang = () => {
    const next = lang === "en" ? "zh" : "en";
    setLang(next);

    const url = new URL(window.location.href);
    if (next === "zh") {
      url.searchParams.set("lang", "zh");
    } else {
      url.searchParams.delete("lang");
    }
    window.history.replaceState({}, "", url.toString());
  };

  const isZh = lang === "zh";
  const headings = isZh ? zhHeadings : enHeadings;

  return (
    <main className="px-6 py-20 md:py-32 max-w-[800px] mx-auto">
      {/* Header */}
      <header className="mb-16">
        <h1 className="font-semibold text-[30px] leading-[1.4] mb-3">
          {isZh ? zhTitle : enTitle}
        </h1>
        <div className="flex flex-wrap items-center justify-between gap-4 text-[15px] text-[#676767]">
          <div>
            <span className="text-[#282828]">{author}</span>
            {" · "}
            <span>{formattedDate}</span>
          </div>
          <button
            type="button"
            onClick={toggleLang}
            className="text-[13px] px-3 py-1 rounded-full border border-[#e5e5e5] text-[#282828] hover:border-[#282828] transition-colors cursor-pointer"
          >
            {isZh ? "Read in English" : "Chinese Translation · 中文"}
          </button>
        </div>
      </header>

      {/* Body: article with optional TOC */}
      <div className="relative">
        {headings.length >= 4 && (
          <TableOfContents key={lang} headings={headings} />
        )}

        <article
          lang={isZh ? "zh-Hans" : "en"}
          className="prose prose-neutral max-w-none prose-a:text-[#282828] prose-a:underline prose-a:decoration-[0.5px] prose-a:underline-offset-2"
        >
          {isZh ? chinese : english}
        </article>

        {/* Newsletter signup */}
        <div className="mt-16 pt-8 border-t border-[#e5e5e5]">
          <p className="text-[15px] text-[#676767] mb-4">
            {isZh
              ? "我每两周发一次 Working Notes。"
              : "I send Working Notes every two weeks."}
          </p>
          <NewsletterSignup />
        </div>
      </div>
    </main>
  );
}
