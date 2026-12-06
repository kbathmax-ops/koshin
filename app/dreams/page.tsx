import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { SiteFooter } from "@/components/site-footer";
import { hasDreamsAccess } from "@/lib/dreams-auth";
import { getDreams } from "@/lib/dreams-content";
import { lockDreams } from "./actions";

export const metadata: Metadata = {
  title: "my dreams",
  robots: { index: false, follow: false },
};

const heading = {
  fontFamily: "var(--font-display)",
  fontSize: "clamp(2.5rem, 6vw, 5rem)",
  lineHeight: 1,
  color: "var(--ink)",
  margin: "0 0 1rem",
} as const;

export default async function DreamsPage() {
  const unlocked = await hasDreamsAccess();
  // Only fetched after the code checks out, so nothing leaks to a locked visitor.
  const content = unlocked ? await getDreams() : null;

  return (
    <div style={{ background: "var(--paper)", minHeight: "100dvh" }}>
      <Nav />

      <main className="max-w-7xl mx-auto px-4 md:px-12 pt-28 md:pt-40 pb-24 md:pb-32">
        <h1 className="font-medium tracking-tighter text-center" style={heading}>
          my dreams
        </h1>

        {content ? (
          <>
            <p className="text-center text-base" style={{ color: "rgb(var(--ink-rgb) / 0.62)" }}>
              {content.subtitle}
            </p>

            <ol className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 max-w-[22rem] sm:max-w-none mx-auto">
              {content.dreams.map((dream, i) => (
                <li key={dream.title}>
                  <div
                    className="relative w-full overflow-hidden"
                    style={{
                      aspectRatio: "4 / 5",
                      background: "var(--paper-raised)",
                      boxShadow: "0 0 0 1px rgb(var(--ink-rgb) / 0.08)",
                    }}
                  >
                    {/* A plain img: the picture route needs the visitor's cookie, which the image optimizer wouldn't send. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/dreams/image/${dream.image}`}
                      alt=""
                      loading={i < 2 ? "eager" : "lazy"}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                  <p
                    className="mt-3 flex gap-3 text-base font-medium tracking-tight"
                    style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
                  >
                    <span className="tabular-nums" style={{ color: "rgb(var(--ink-rgb) / 0.4)" }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {dream.title}
                  </p>
                </li>
              ))}
            </ol>

            <form action={lockDreams} className="mt-10 text-center">
              <button
                type="submit"
                className="text-sm font-medium tracking-tight text-[var(--ink)]/60 hover:text-[var(--ink)] transition-colors duration-200"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Lock it again
              </button>
            </form>
          </>
        ) : (
          <p className="text-center text-base" style={{ color: "rgb(var(--ink-rgb) / 0.62)" }}>
            This page is private. If you have the code, enter it with the lock at the top right.
          </p>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
