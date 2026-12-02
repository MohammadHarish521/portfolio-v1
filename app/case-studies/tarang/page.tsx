import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Growing Tarang Agarwal’s X audience | Harish",
  description:
    "A ghostwriting case study for Tarang Agarwal, a Shopify apps founder, from October 15 to November 14, 2026.",
};

const posts = [
  {
    title: "Day-three restart",
    date: "Oct 17",
    href: "https://x.com/tarang8811/status/2111441995436786157",
    story:
      "We opened by saying he was active on X again. Three days in, he reported 32 new followers and a little over 5,000 impressions. The post itself stayed small. It gave the month a public baseline.",
    metrics: ["4.1K", "16", "4", "2", "0"],
  },
  {
    title: "Five-day check",
    date: "Oct 19",
    href: "https://x.com/tarang8811/status/2112104146505736412",
    story:
      "Same checkpoint, two days later. He reported 34 new followers and close to 20,000 impressions on the week. The writing stayed plain on purpose, so later posts had something to measure against.",
    metrics: ["3.2K", "16", "2", "1", "2"],
  },
  {
    title: "Ask from $80k MRR",
    date: "Oct 23",
    href: "https://x.com/tarang8811/status/2113643576060170504",
    story:
      "Two lines. He was at $80k MRR, and he asked people what they wanted to know. This was the first post of the month that traveled: readers replied, and 75 of them bookmarked it.",
    metrics: ["37.5K", "39", "22", "4", "75"],
  },
  {
    title: "Offer the first-app story",
    date: "Oct 24",
    href: "https://x.com/tarang8811/status/2113969711801381374",
    story:
      "The next day we asked whether people wanted the story of his first Shopify app: how he started, what he got wrong, and what he learned. Ten people replied. That was enough to write the thread.",
    metrics: ["2K", "23", "10", "1", "2"],
  },
  {
    title: "The first Shopify app",
    date: "Oct 26",
    href: "https://x.com/tarang8811/status/2114701021859697038",
    story:
      "The thread starts with a three-day app he abandoned, then Appointo, a Calendly dependency, and eight months of evenings to reach $1k MRR while he still had a job. The counts here are for the first post. Five follow-ups continue the story.",
    metrics: ["2.2K", "24", "10", "1", "15"],
  },
  {
    title: "Twelve-day check",
    date: "Oct 27",
    href: "https://x.com/tarang8811/status/2115067993038131457",
    story:
      "He posted the account’s own numbers again: 243 new followers, close to 100,000 impressions, and 2,700 profile visits. The checkpoint post was seen far less than the account total it was reporting.",
    metrics: ["2.6K", "32", "8", "1", "3"],
  },
  {
    title: "October income",
    date: "Nov 1",
    href: "https://x.com/tarang8811/status/2116762524985208964",
    story:
      "He quoted a founder’s October income breakdown and posted his own: $80,132, almost all of it from the Shopify apps. A real number, a short before-and-after, and a screenshot. This is the post that carried the month.",
    metrics: ["151K", "984", "111", "35", "1,116"],
  },
  {
    title: "The years behind the number",
    date: "Nov 2",
    href: "https://x.com/tarang8811/status/2117237790601588994",
    story:
      "The next day we quoted that income post and wrote about the eight months it took to reach $1k MRR. Readers liked it, and 14 people saved it. It did not travel the way the original did.",
    metrics: ["2.7K", "75", "15", "2", "14"],
  },
  {
    title: "Eighteen-day check",
    date: "Nov 3",
    href: "https://x.com/tarang8811/status/2117590191603175890",
    story:
      "He reported about 1,900 new followers, close to 270,000 impressions, and 8,600 profile visits. The update itself was seen 888 times. The growth was already in the earlier posts.",
    metrics: ["888", "30", "11", "1", "1"],
  },
  {
    title: "One-month check",
    date: "Nov 13",
    href: "https://x.com/tarang8811/status/2121234570884546955",
    story:
      "A month in, his own note still read about 1,900 new followers and close to 270,000 impressions, with profile visits up to 8,800. Followers had leveled off after the income post. The checkpoint was seen 584 times.",
    metrics: ["584", "19", "12", "1", "0"],
  },
];

const columns = ["Views", "Likes", "Replies", "Reposts", "Bookmarks"];
const metricColors: Record<string, string> = {
  Views: "text-blue-400",
  "New follows": "text-green-400",
  Bookmarks: "text-orange-400",
};

const results = [
  ["Impressions", "357.4K", "X Analytics, Oct 15–Nov 14"],
  ["New follows", "2K", "X Analytics, Oct 15–Nov 14"],
  ["Followers at the start", "1,393", "Oct 15"],
  ["Best post", "151K views", "October income, public count"],
  ["Bookmarks on that post", "1,116", "Public count"],
  ["Profile visits", "8.8K", "His Nov 13 checkpoint"],
];

export default function TarangCaseStudy() {
  return (
    <div className="min-h-screen bg-background font-figtree text-neutral-300">
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <Link href="/case-studies" className="text-sm text-blue-400 hover:underline">
          ← All case studies
        </Link>
        <article className="mt-10 space-y-12">
          <header className="max-w-3xl space-y-4">
            <p className="text-sm font-medium text-green-400">
              October 15 – November 14, 2026 · Harish
            </p>
            <h1 className="text-4xl tracking-tight text-white md:text-6xl">
              Growing Tarang Agarwal’s X audience
            </h1>
            <p className="text-lg leading-relaxed">
              Tarang builds Shopify apps. On October 15 his account had 1,393
              followers, and the month before had stayed under 5,000 impressions.
              For the next 30 days we posted in his voice: short checkpoints, one
              question, then the story of how the apps actually got to revenue.
            </p>
            <p>
              <a
                href="https://x.com/tarang8811"
                className="text-blue-400 underline-offset-4 hover:underline"
              >
                @tarang8811
              </a>
            </p>
          </header>

          <section className="max-w-3xl space-y-4">
            <h2 className="text-2xl text-white">What we posted</h2>
            <p>
              The $80k MRR figure is his business, not a result of the
              ghostwriting. The work was putting that number in front of people
              who would reply and save it. No ads, no pods.
            </p>
            <p>
              On November 13 he posted his own read of the month: about 1,900 new
              followers, close to 270,000 impressions, and 8,800 profile visits.
              The analytics export for October 15 to November 14 is higher, at
              357,400 impressions and 2,000 new follows. The totals below use that
              export. The table uses each post’s public counts, read on December
              2, 2026.
            </p>
          </section>

          <section>
            <h2 className="mb-5 text-2xl text-white">The month, post by post</h2>
            <ol className="list-decimal space-y-5 pl-6 marker:text-green-400">
              {posts.map(({ title, date, href, story }) => (
                <li key={title} className="max-w-3xl pl-2">
                  <h3 className="font-medium text-white">
                    <a href={href} className="hover:text-green-400">
                      {title}
                    </a>
                    <span className="ml-2 text-sm font-normal text-neutral-500">{date}</span>
                  </h3>
                  <p className="mt-1 leading-relaxed">{story}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 max-w-3xl leading-relaxed">
              Between the eighteen-day check and the one-month check, the other
              original posts (quitting his job, a Shopify ask-me-anything, the
              Calendly mistake, and a couple of tool questions) each landed
              between 501 and 1,037 views.
            </p>
            <div className="mt-8 overflow-x-auto" tabIndex={0} role="region" aria-label="Post analytics">
              <table className="w-full text-left text-sm">
                <caption className="mb-3 text-left text-neutral-400">
                  Public counts for each post, read on December 2, 2026. These are
                  not the account-wide analytics totals.
                </caption>
                <thead>
                  <tr>
                    {["Post", ...columns].map((label) => (
                      <th key={label} scope="col" className="p-2">
                        {label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {posts.map(({ title, metrics }) => (
                    <tr key={title} className="border-t border-white/10">
                      <th scope="row" className="p-2 font-normal text-white">
                        {title}
                      </th>
                      {metrics.map((value, i) => (
                        <td
                          key={columns[i]}
                          className={`p-2 tabular-nums ${metricColors[columns[i]] ?? ""}`}
                        >
                          {value}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-2xl text-white">October 15 to November 14</h2>
            <dl className="mt-4 grid grid-cols-2 gap-5 rounded-xl border border-white/10 p-5 md:grid-cols-3">
              {results.map(([label, value, source]) => (
                <div key={label}>
                  <dt className="text-sm text-neutral-400">{label}</dt>
                  <dd className={`mt-1 text-xl tabular-nums ${metricColors[label] ?? "text-white"}`}>
                    {value}
                  </dd>
                  <dd className="mt-1 text-xs text-neutral-500">{source}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="max-w-3xl space-y-3">
            <h2 className="text-2xl text-white">What I took from the month</h2>
            <p>
              The checkpoints kept a record. The question on October 23 told us
              what to write next. The income post, one real number and a
              screenshot, is what people saved: 1,116 bookmarks, against 15 on the
              longer thread. After November 1, new posts settled well under 3,000
              views, and his one-month note showed the same follower gain he had
              already reported on day 18.
            </p>
            <p>
              The other client from this period is the{" "}
              <Link href="/case-studies/web3-founder" className="text-blue-400 hover:underline">
                Web3 founder case study
              </Link>
              .
            </p>
          </section>
        </article>
      </main>
    </div>
  );
}
