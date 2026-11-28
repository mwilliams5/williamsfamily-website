import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Family Reunions — Williams Family",
  description: "Williams Family Reunions — past gatherings and memories.",
};

export default function ReunionsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">

      {/* Page Header */}
      <div className="text-center mb-12">
        <p className="text-sm font-bold uppercase tracking-widest text-warm-600 mb-2">
          Together Again
        </p>
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary-900 mb-3">
          Williams Family Reunions
        </h1>
        <div className="section-divider"></div>
      </div>

      {/* ── NEXT REUNION ─────────────────────────────────── */}
      <section className="mb-16">
        <h2 className="text-xs font-bold uppercase tracking-widest text-warm-600 mb-5">
          Next Up
        </h2>
        <div className="bg-primary-900 rounded-2xl p-8 text-white text-center">
          <p className="text-4xl mb-3">🎉</p>
          <h3 className="text-2xl font-serif font-bold mb-2">Reunion 2031</h3>
          <p className="text-primary-300 text-sm">Details coming soon — stay tuned!</p>
        </div>
      </section>

      {/* ── PAST REUNIONS ────────────────────────────────────── */}
      <section>
        <h2 className="text-xs font-bold uppercase tracking-widest text-warm-600 mb-5">
          Past Reunions
        </h2>

        <div className="space-y-6">

          {/* ── 2026 ── */}
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-primary-300 transition-all">
            <div className="grid md:grid-cols-[280px_1fr]">
              <div className="relative h-48 md:h-full bg-gray-100">
                <Image
                  src="/photos/reunion-2026/2026RamboReunion-9696.jpg"
                  alt="Williams Family Reunion 2026"
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-primary-400 mb-1">
                    2026
                  </p>
                  <h3 className="text-2xl font-serif font-bold text-primary-800 mb-2">
                    Williams Family Reunion 2026
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    A wonderful gathering in Rock Hill, SC on July 17, 2026. Browse
                    the photos and see who came out to celebrate together.
                  </p>
                </div>
                <div className="mt-5">
                  <Link
                    href="/reunion-2026"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 hover:text-primary-900 border border-primary-200 hover:border-primary-400 px-4 py-2 rounded-lg transition-all hover:bg-primary-50"
                  >
                    📸 View Photos
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* ── 2021 ── */}
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-primary-300 transition-all">
            <div className="grid md:grid-cols-[280px_1fr]">
              <div className="relative h-48 md:h-full bg-gray-100">
                <Image
                  src="/photos/reunion-2021/FB_IMG_1626092991816.jpg"
                  alt="Williams Family Reunion 2021"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-primary-400 mb-1">
                    2021
                  </p>
                  <h3 className="text-2xl font-serif font-bold text-primary-800 mb-2">
                    Williams Family Reunion 2021
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    A wonderful gathering of the Williams family. Browse the photos
                    from our 2021 reunion.
                  </p>
                </div>
                <div className="mt-5">
                  <Link
                    href="/reunion-2021"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 hover:text-primary-900 border border-primary-200 hover:border-primary-400 px-4 py-2 rounded-lg transition-all hover:bg-primary-50"
                  >
                    📸 View Photos
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* ── 2016 ── */}
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-primary-300 transition-all">
            <div className="grid md:grid-cols-[280px_1fr]">
              <div className="relative h-48 md:h-full bg-gray-100">
                <Image
                  src="/photos/reunion-2016/IMG_0840.jpg"
                  alt="Williams Family Reunion 2016 group photo"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-primary-400 mb-1">
                    2016
                  </p>
                  <h3 className="text-2xl font-serif font-bold text-primary-800 mb-2">
                    Williams Family Reunion 2016
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Over eighty family members gathered at the Williams family
                    estate in South Carolina for a weekend of BBQ, lawn games,
                    kids&apos; activities, and that classic big group photo on
                    the mansion steps.
                  </p>
                </div>
                <div className="mt-5">
                  <Link
                    href="/reunion-2016"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 hover:text-primary-900 border border-primary-200 hover:border-primary-400 px-4 py-2 rounded-lg transition-all hover:bg-primary-50"
                  >
                    📸 View Photos
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* ── 2011 ── */}
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-primary-300 transition-all">
            <div className="grid md:grid-cols-[280px_1fr]">
              <div className="relative h-48 md:h-full bg-gray-100">
                <Image
                  src="/photos/reunion-2011/williams-family-reunion-7-9-11-028.jpg"
                  alt="Williams Family Reunion 2011 group photo on mansion steps"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-primary-400 mb-1">
                    2011
                  </p>
                  <h3 className="text-2xl font-serif font-bold text-primary-800 mb-2">
                    Williams Family Reunion 2011
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Back at the South Carolina mansion for a July weekend of family portraits,
                    kids on ATVs, and the debut of the newest family members — including a pair
                    of newborn twins meeting the extended family for the first time.
                  </p>
                </div>
                <div className="mt-5">
                  <Link
                    href="/reunion-2011"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 hover:text-primary-900 border border-primary-200 hover:border-primary-400 px-4 py-2 rounded-lg transition-all hover:bg-primary-50"
                  >
                    📸 View Photos
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* ── 2006 ── */}
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-primary-300 transition-all">
            <div className="grid md:grid-cols-[280px_1fr]">
              <div className="relative h-48 md:h-full bg-gray-100">
                <Image
                  src="/photos/reunion-2006/img_3480.jpg"
                  alt="Williams Family Reunion 2006 group photo on the mansion steps"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-primary-400 mb-1">
                    2006
                  </p>
                  <h3 className="text-2xl font-serif font-bold text-primary-800 mb-2">
                    Williams Family Reunion 2006
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    A 4th of July weekend at the historic Rambo House in Rock Hill —
                    patriotic bunting on the grand white mansion, lawn games, ATV rides,
                    horse rides, and a stepping-stone craft to take home.
                  </p>
                </div>
                <div className="mt-5">
                  <Link
                    href="/reunion-2006"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 hover:text-primary-900 border border-primary-200 hover:border-primary-400 px-4 py-2 rounded-lg transition-all hover:bg-primary-50"
                  >
                    📸 View Photos
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* ── 2001 ── */}
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-primary-300 transition-all">
            <div className="grid md:grid-cols-[280px_1fr]">
              <div className="relative h-48 md:h-full bg-gray-100">
                <Image
                  src="/photos/reunion-group.jpg"
                  alt="Williams Family Reunion 2001 group photo"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-primary-400 mb-1">
                    2001
                  </p>
                  <h3 className="text-2xl font-serif font-bold text-primary-800 mb-2">
                    Williams Family Reunion 2001
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    A great success! Everyone made it out and had a wonderful time.
                    Grandma Peggy&apos;s thank-you letter and reunion memories are in
                    the family updates archive.
                  </p>
                </div>
                <div className="mt-5">
                  <Link
                    href="/reunion-2001"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 hover:text-primary-900 border border-primary-200 hover:border-primary-400 px-4 py-2 rounded-lg transition-all hover:bg-primary-50"
                  >
                    📖 View Memories
                  </Link>
                </div>
              </div>
            </div>
          </div>

        </div>

        <p className="text-center text-xs text-gray-400 mt-8 italic">
          More reunions will be added as photos are gathered.
        </p>
      </section>

    </div>
  );
}
