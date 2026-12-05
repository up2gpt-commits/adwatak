import { describe, expect, it } from "vitest";
import {
  parseGoogleNews,
  parseRssNews,
  parseYahooChart,
} from "../src/lib/market-data";

describe("Yahoo chart parsing", () => {
  it("parses candles and the current price", () => {
    const body = JSON.stringify({
      chart: {
        result: [
          {
            meta: { regularMarketPrice: 3795.15 },
            timestamp: [
              1796083200, 1796169600, 1796256000, 1796342400, 1796428800,
              1796515200,
            ],
            indicators: {
              quote: [
                {
                  open: [3750, 3760, 3770, 3780, 3790, 3800],
                  high: [3760, 3770, 3780, 3790, 3800, 3810],
                  low: [3740, 3750, 3760, 3770, 3780, 3790],
                  close: [3755, 3765, 3775, 3785, 3795, 3805],
                },
              ],
            },
          },
        ],
      },
    });

    const parsed = parseYahooChart(body);
    expect(parsed.candles).toHaveLength(6);
    expect(parsed.current).toBe(3795.15);
    expect(parsed.candles[0]?.close).toBe(3755);
  });
});

describe("Google News RSS parsing", () => {
  it("extracts title, source, link and date", () => {
    const xml = `
      <rss>
        <channel>
          <item>
            <title>الذهب يرتفع قبل بيانات الوظائف</title>
            <link>https://example.com/gold</link>
            <pubDate>Fri, 04 Dec 2026 09:20:00 GMT</pubDate>
            <source url="https://example.com">Reuters</source>
          </item>
          <item>
            <title>الذهب يرتفع قبل بيانات الوظائف</title>
            <link>https://example.com/duplicate</link>
            <pubDate>Fri, 04 Dec 2026 09:20:00 GMT</pubDate>
            <source>Reuters</source>
          </item>
        </channel>
      </rss>
    `;

    const items = parseGoogleNews(xml);
    expect(items).toHaveLength(1);
    expect(items[0]?.title).toContain("الذهب");
    expect(items[0]?.source).toBe("Reuters");
    expect(items[0]?.url).toBe("https://example.com/gold");
  });

  it("uses the feed name when the RSS item has no source tag", () => {
    const xml = `
      <rss>
        <channel>
          <item>
            <title>الذهب يتداول قرب أعلى مستوى أسبوعي</title>
            <link>https://example.com/gold-weekly</link>
            <pubDate>Sat, 05 Dec 2026 21:24:00 GMT</pubDate>
          </item>
        </channel>
      </rss>
    `;

    const items = parseRssNews(xml, "أرقام — نبض السوق");
    expect(items).toHaveLength(1);
    expect(items[0]?.source).toBe("أرقام — نبض السوق");
    expect(items[0]?.publishedAt).toBe("2026-12-05T21:24:00.000Z");
  });
});
