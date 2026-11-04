import type { ToolSeoMap } from "./types";

/**
 * Batch B parity content: one ordered English H2 set per Arabic body H2.
 * Deep FAQs are empty; the page-level FAQ arrays are the single source.
 */
export const batchB: Record<string, ToolSeoMap> = {
  "word-counter": {
    en: {
      headings: [
        {
          h: "Word and character counting for Arabic and English",
          p: [
            "The counter updates as you type: words, characters with and without spaces, sentences, paragraphs and estimated reading time. Paste your text or write directly in the box; the results appear without a button, and everything runs in your browser so the text is not uploaded.",
            "Arabic and English count differently. Arabic carries meaning in attached prefixes, suffixes and patterns, so one written word can stand for two or three English words. That is why an Arabic text often reports fewer words than its English translation; the counter is not wrong.",
            "Characters matter for job limits, competitions and social posts. The counter shows both character counts, and the difference between them is the number of spaces in your text.",
          ],
        },
        {
          h: "Arabic SEO word count and keyword density",
          p: [
            "Density is how often a keyword appears as a share of total words. A practical band is 0.5% to 2%, roughly three to six mentions in a 300-word article. Above 3% reads as keyword stuffing; below 0.3% gives search engines little signal about the page.",
            "Count phrase variants rather than one exact string: group “zakat calculator”, “calculate zakat” and “zakat calculation” as one topic. Write the full draft first, then check density. Covering the questions people ask is stronger than repeating one phrase.",
            "For Arabic SEO, coverage matters more than repetition. Put the phrase in the main heading, the first 100 words, at least one subheading, the meta description and the URL, then stop. A page that answers the topic naturally will read better and rank more safely.",
          ],
        },
        {
          h: "Typical word limits across platforms and articles",
          p: [
            "A reference article is usually 1,200–2,000 words; a news piece 300–700; a short profile about 150. Paid writing often prices per word, with marketing articles around 1,500–2,500 and comparison pieces rarely under 1,200.",
            "Publishing limits are often in characters: Twitter 280, a Google title about 60, a meta description 120–158, a YouTube comment 100, LinkedIn 3,000, and Facebook up to 63,206 (80 is better for engagement).",
            "For layout, an A4 page at 12 pt single spacing holds about 500 words; a book page with comfortable spacing holds 250–300. Students count pages and researchers count words; 300 words is about a manuscript page, 500 a dense printed page.",
          ],
        },
        {
          h: "Reading time: silent and read-aloud",
          p: [
            "Average silent reading is about 200 words per minute, with a range of 180–250 depending on difficulty. A 600-word article is roughly three minutes; medical and legal texts can be about 30% slower because the reader checks meaning rather than skimming.",
            "Read-aloud is slower: 120–150 words per minute. For a voiceover, divide the script word count by 145. A 400-word script runs about 2 minutes 40 seconds to 3 minutes, a comfortable length for an explainer.",
            "Reading time is a planning estimate, not a quality score. A long text with clear sections can move faster than a short repetitive one; the practical test is whether the reader reaches the last sentence.",
          ],
        },
        {
          h: "Arabic word count vs Word processors",
          p: [
            "The number can differ from Word for two reasons: the definition of a word, and how Arabic characters are handled. Some tools count every space-separated token, including standalone punctuation and numbers; others split joined letters when the text is stored visually.",
            "Punctuation such as commas, full stops, brackets, question marks and numbers attached to words (for example page 5) should be excluded from the word count. Arabic commas and semicolons separate words; they are not part of the word.",
            "This matters because publication, competition and admission limits count words, not characters. Some bodies include the title, some exclude it, and some count Arabic differently from Latin text. Confirm the required standard before submitting.",
          ],
        },
        {
          h: "English and Arabic counts in the same document",
          p: [
            "For mixed Arabic and Latin text, track each language separately. Some publishing tools miscount mixed text and produce a number that meets no standard. Count each part with its own rule.",
            "For Arabic marketing, the same principles apply: front-load the first words for search snippets, 250–500 words is enough for a description page, and a specialist article may need 1,500 words or more to cover the full intent.",
            "Also watch unique word count (after removing repeats) and average sentence length. An Arabic sentence over 25 words can carry two ideas; splitting it improves clarity and reading quality.",
          ],
        },
      ],
      faqs: [],
    },
  },

  "video-silence-remover": {
    en: {
      headings: [
        {
          h: "How silence is detected in a video",
          p: [
            "The tool measures the audio level in short windows and treats anything below your dB threshold as silence. A low threshold catches only deep silence; a high one may clip breath or the start of a word. Start in the middle and review the waveform before exporting.",
            "The minimum silence duration protects natural pauses. Set 0.5 seconds and anything shorter is kept; only longer gaps are processed. Adjust it together with the threshold so speech does not sound chopped.",
          ],
        },
        {
          h: "The three processing modes",
          p: [
            "Full removal deletes every qualifying silence and joins the speech. Shorten long silences replaces a long gap with a fixed short pause, preserving rhythm. Trim start/end removes silence only at the beginning and end.",
            "The waveform preview marks the ranges that will be removed. Review it before export, especially on recordings with background music or steady noise, where the threshold can misclassify sound as silence.",
          ],
        },
        {
          h: "What the tool does not do",
          p: [
            "This is a silence editor only. It does not extract the audio track, mute the video while keeping the picture, or separate music from speech. Those tasks need a dedicated audio extractor or source-separation tool.",
            "Export is MP4 when the browser supports MP4 export, otherwise WebM. The file stays in the browser; nothing is uploaded.",
          ],
        },
      ],
      faqs: [
        {
          question: "Does the tool extract audio or mute the video?",
          answer: "No. It removes or shortens silent periods only. For a separate audio file or a muted video, use a dedicated audio tool.",
        },
        {
          question: "Does it remove music while keeping the speech?",
          answer: "No. Separating music from speech needs a source-separation model, which is not included here.",
        },
        {
          question: "How do I choose the right mode?",
          answer: "Use full removal for tightly packed clips, shortening to keep a natural rhythm, and trim start/end to remove silence only at the edges.",
        },
      ],
    },
  },

  "qr-generator": {
    en: {
      headings: [
        {
          h: "How to create a QR code for a link or text in two steps",
          p: [
            "Paste the link or type the text or contact data, generate, then download the image. Test it with a phone camera before publishing. No account, no server and no expiry are involved.",
            "For a link that works for everyone, use a public https URL and test it on a phone on another network. A link that only works inside your network will fail for visitors. If the target is a file or image, make sure it is public.",
            "Capacity is generous but not unlimited: a QR code can hold roughly three thousand characters at the lowest error correction, and more data means denser modules that are harder to scan from a distance. For print, use a short link so the modules stay large.",
          ],
        },
        {
          h: "QR code types: text, URL, phone, SMS, Wi-Fi, WhatsApp, vCard",
          p: [
            "A URL code is the most common for menus, ads and packaging. A Wi-Fi code encodes the network name, password and encryption type, so guests connect without typing; it is useful in cafés, hotels and clinics.",
            "A phone code opens the dialer, an SMS code prepares a message, and a WhatsApp code opens a chat with an international number. A vCard saves name, phone and email to the contact list in one scan, which suits business cards and events.",
            "Choose the type by the moment of the scan: a code on a shop door for a review link, on a table for a menu, on a business card for contacts, on a certificate for verification. One code cannot do every job; each role needs its own destination.",
          ],
        },
        {
          h: "QR code login and how it works",
          p: [
            "A QR login links a trusted phone to a session on another device. The phone holds a secret key; the computer shows a temporary code with a session ID; the phone scans it, signs the session, and the computer logs in without a password.",
            "That screen code is short-lived, usually 30 seconds to 2 minutes, and should never be photographed or sent to anyone. Whoever reads it before it expires may hand your session to another device. Keep it in front of you, close the page if you stop, and review connected devices.",
            "This is different from a normal QR code that carries a link. Login QR is a live authentication process that expires; a normal QR is a static image. Printing a login code on a poster is a common mistake.",
          ],
        },
        {
          h: "Printing a QR code at the right size",
          p: [
            "A practical rule: scan distance is about ten times the code width. A 2 cm code reads from about 20 cm, the minimum for a card; a 5 cm code reads up to 50 cm, suitable for posters and storefronts. Do not rely on digital zoom to fix a small code.",
            "Keep contrast: black on white is the safest. If you invert to white on black, test it first; many cameras reject inverted contrast. Avoid busy images or gradients behind the code, keep the background matte, and leave a white quiet zone around it.",
            "For print, use PNG or SVG; SVG is vector and stays sharp at any size. Print at a suitable resolution and test on three phones and three scanner apps before a large run. Do not put a logo in the middle: this tool does not support it, and it can hide data and make the code fail from some angles.",
          ],
        },
        {
          h: "Creating a free QR code: choosing the right type",
          p: [
            "Before generating, decide the goal. A static code carries the data inside it; it cannot be edited later. A dynamic code carries a short link that redirects, so you can change the destination after printing. Static suits permanent data; dynamic suits anything that may change.",
            "Capacity depends on the data type, not the image size: a short link keeps modules large and scannable from farther away even at a small print size; long text needs more modules, so each module gets smaller for the same print size. Keep the payload short.",
            "Print rule: no module smaller than 2 mm, and a white margin of at least four modules. Following these two points solves most scan failures. This tool creates static codes only; it does not provide redirects or scan analytics.",
          ],
        },
      ],
      faqs: [],
    },
  },

  "gold-and-currency-prices": {
    en: {
      headings: [
        {
          h: "How the gold price is calculated",
          p: [
            "Gold is quoted per troy ounce of 24-karat metal. The ounce is 31.1035 grams. To get a gram price in another currency, divide the ounce price by 31.1035, multiply by the exchange rate, then apply the karat ratio: 24 = full price, 21 = ×21/24, 18 = ×18/24, 14 = ×14/24.",
            "Two forces move the local price: the global ounce price and the local exchange rate. A weaker local currency can raise the local gold price even when the global price falls. The table is a reference price, not the final quote of every dealer.",
          ],
        },
        {
          h: "The per-gram formula for every karat",
          p: [
            "Gram price = (ounce price ÷ 31.1035) × local exchange rate × (karat ÷ 24). The same formula works for any currency; only the exchange rate changes.",
            "Making charges are added after the metal price and vary by design and brand. They are the part a buyer usually loses on resale, so bullion and coins are better for saving than elaborate jewellery. Dealers also buy below the reference price by a spread; always separate the buying price from the selling price.",
          ],
        },
        {
          h: "Why the local price differs from the global price",
          p: [
            "A currency quote is not one number: there is an official bank rate used for transfers and electronic payments, and a market rate for cash. The gap explains why the same ounce can produce different local gram prices at different counters.",
            "Check the source and the timestamp before acting. A quote from hours ago, or a parallel-market rate, is not the rate you will get. Compare the tool's reference with the bank or exchange office you will actually use, and treat a large gap as a sign of an unofficial market or high fees.",
          ],
        },
        {
          h: "When to buy gold for savings",
          p: [
            "For long-term saving, regular smaller purchases beat one lump sum because they smooth the entry price. Prefer bullion and coins over high-making-charge jewellery if the goal is storing value, not wearing the metal.",
            "Do not buy gold with all your savings or with borrowed money. Gold is a defensive asset, not income, and it can fall 10–20% in a period. Use a known dealer, get an invoice showing weight and karat, and ask to see the weight on a calibrated scale.",
            "Watch the global price and the exchange rate together. Currency weakness can lift the local price even when the global price is flat; that is the effect most likely to surprise investors in countries with volatile currencies.",
          ],
        },
        {
          h: "Selling price and the buy/sell spread",
          p: [
            "The selling price is what a seller receives, and it is usually below the buying price; the difference is the dealer's margin. The gap can widen when prices are volatile because the buyer is protecting against risk. A quoted price does not make gold instant cash at the market price.",
            "For jewellery, making charges are usually not recovered on resale. Buying elaborate pieces as an investment therefore creates a loss at sale, while bullion has less of a premium. Compare the London quote with the local market and add the dealer's commission before you judge a price move.",
          ],
        },
        {
          h: "Spot price vs dealer price",
          p: [
            "The spot price is the global benchmark; the dealer price is the local transaction price after exchange rate, demand and commission. The global market moves during trading hours, so a morning quote can differ from an evening quote by as much as 1% in a single day. Check the timestamp before you decide.",
            "Use the spot price to understand direction, and the dealer quote to execute. If you are selling, ask what you will actually receive after the spread; if you are buying, ask for the all-in price including making charges and tax. Do not compare a global ounce number with a local gram number without converting both currency and unit.",
          ],
        },
      ],
      faqs: [],
    },
  },

  "currency-converter": {
    en: {
      headings: [
        {
          h: "How currency conversion works at today's rate",
          p: [
            "Converting one currency is simple: amount × exchange rate = result. The complication is that there is no single rate. Every currency has a bid and an ask; the gap is the dealer's margin.",
            "If you buy a foreign currency, you pay the higher ask; if you sell it, you receive the lower bid. Someone who converts out and back on the same day pays two spreads without the market moving at all.",
            "For large amounts, compare channels: bank, transfer company, licensed exchange office and online platform. Ask for the total fee as well as the rate, because fixed fees can outweigh a small rate difference.",
          ],
        },
        {
          h: "Pegged and floating currencies",
          p: [
            "Some currencies are pegged to another currency, usually the US dollar, while others float. A peg keeps the cross-rate stable; a floating currency moves with supply, demand and policy. When you convert between two pegged currencies, the cross-rate is essentially fixed; when one side floats, the rate changes.",
            "For any conversion, check whether the pair is pegged or floating before comparing quotes. A large difference from the official cross-rate usually means an unofficial market or high fees, not a better deal.",
          ],
        },
        {
          h: "Where to convert at the best rate without hidden fees",
          p: [
            "Three rules: do not convert small amounts repeatedly; ask for the total amount that will arrive, not just the rate; compare the gap with the official reference because that gap is your real cost.",
            "Banks usually quote close to the official rate but add transfer and correspondence fees. Online transfer companies may be closer to the market with lower fees and slower execution. Digital wallets vary widely. For a card purchase abroad, choose the local currency when the terminal offers to charge you in your home currency; dynamic currency conversion typically adds 2–4%.",
          ],
        },
        {
          h: "Why exchange-rate sources disagree",
          p: [
            "A dollar price is not one number. There is the official bank rate used for transfers and electronic payments, a licensed exchange-office rate close to it with a small margin, and a parallel rate that appears under pressure but is not valid for legal procedures.",
            "That is why two sites can show different numbers: one is stale, or one is quoting a parallel rate without saying so. Before acting, check the source and the update time, not just the number. For a bank transaction, separate the buying and selling quotes; the gap is the bank's margin.",
          ],
        },
        {
          h: "Bank quotes vs card-network rates",
          p: [
            "Use one specific bank's quote for the transaction you will actually execute, not an average. For large amounts, compare two or three banks; a small difference per unit becomes material at scale.",
            "Banks publish an official rate; licensed exchange offices may quote close with a margin; card networks use their own rate plus a conversion fee. The amount that arrives can differ from the number on the screen. Ask for the all-in cost before confirming.",
          ],
        },
        {
          h: "Central-bank reference vs tradable bank rate",
          p: [
            "A central-bank rate is a reference for policy and statistics, not a rate you can trade at a counter. Banks and licensed exchanges set their own quoted rates within the market range. Use the central-bank rate to understand direction, and the executing bank's rate for the actual decision.",
            "For a transfer, calculate from the rate applied to your transaction, not from a screen quote updated hours earlier. Ask for the rate in writing before a large transfer, and check the fee separately. That is the safe sequence.",
          ],
        },
      ],
      faqs: [],
    },
  },

  "prayer-times": {
    en: {
      headings: [
        {
          h: "Prayer times today by city and location",
          p: [
            "The five prayer times change daily with the sun and the city's position. Fajr, Dhuhr, Asr, Maghrib and Isha differ by latitude, longitude and the solar date; the number of prayers is fixed, the clock times are not.",
            "One city's times do not apply to another, and yesterday's times do not apply today. Choose your city to get today's times, the end of suhoor and sunrise, which marks the end of Fajr.",
            "Fajr begins at the end of the night; Maghrib begins when the sun's disc sets. A fasting person may break the fast at sunset even if the mosque's loudspeaker is delayed.",
          ],
        },
        {
          h: "How prayer times are calculated",
          p: [
            "Times come from solar geometry: Dhuhr at solar noon; Fajr and Isha at twilight angles; Asr when an object's shadow equals its length or twice its length. Different conventions use 18°, 17° or 19° for Fajr and Isha.",
            "Method differences move Fajr and Isha by a few minutes, usually 2–6, and can move Maghrib by a minute from observed sunset because the calculation does not correct for atmosphere and elevation. Follow your mosque or local authority when they differ.",
            "Asr also differs by jurisprudence: the Hanafi convention uses twice the shadow, the majority uses once. Know which method your mosque uses.",
          ],
        },
        {
          h: "Friday and Ramadan prayer times",
          p: [
            "On Friday, the call is at Dhuhr and the sermon precedes the prayer; there is no separate Dhuhr for those who pray Jumu'ah. Arrive about 15–20 minutes before the call to catch the full sermon.",
            "In Ramadan, suhoor ends at the true dawn, the same time as Fajr. Some calendars show an earlier imsak as a precaution, not as the actual end of the time. Iftar is at the full setting of the sun; delaying it without a valid reason is not allowed.",
            "Eid prayer is performed after the sun rises about a spear's height, roughly 15–20 minutes after sunrise, and ends at noon. It is recommended to pray in an open place rather than a dedicated mosque.",
          ],
        },
        {
          h: "Calculated times vs the local adhan",
          p: [
            "A calculated time can differ from direct observation by one to three minutes because of elevation, atmospheric refraction and the horizon in large cities. That does not mean either side is wrong; it is a difference in the visibility criterion.",
            "Use the calculator for planning and alerts, and the mosque's adhan for the prayer itself if your city has an official time. For fasting, use the more cautious imsak time if you want extra safety without excessive scruple.",
          ],
        },
        {
          h: "Prayer times by your location",
          p: [
            "The calculation uses latitude and longitude for solar angles, the date for solar declination, and elevation for the horizon. The math is astronomical; the visible difference between apps comes from the twilight angle: 18° for the red glow, 17° for the white, 19.5° for Umm al-Qura Isha.",
            "Maghrib is the least disputed because it follows the sun's disc; Fajr and Isha differ most because twilight fades gradually. If the adhan and your app differ by a minute or two at the same location, do not worry.",
            "Accuracy depends on coordinates. A phone without precise GPS may give a nearby city and shift the time by minutes. If you hear the adhan at your mosque, the local mosque is more accurate than any screen.",
          ],
        },
        {
          h: "Why nearby cities can have different minutes",
          p: [
            "Cities at different latitudes see the sun at different angles. A coastal city can also see a different apparent sunset because the horizon over water is lower, even when the astronomical time is the same. The result is a real difference in Fajr, Maghrib and Isha, not a calculation error.",
            "Do not take another city's times for your prayer when you select manually. Pick a city in the same governorate or use your current location so the app uses your coordinates. If your town is not listed, enter coordinates manually or use the nearest large city on the same longitude, then verify against the local mosque.",
          ],
        },
      ],
      faqs: [],
    },
  },
};
