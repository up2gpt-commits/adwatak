import type { ToolSeoCluster } from "./types";

/**
 * محتوى SEO الليلي — دفعات تراكمية تُلحق أقسامًا وأسئلة جديدة بالأداة.
 * لا تستبدل شيئًا موجودًا: index.ts يدمجها بالإلحاق فقط.
 * كل دفعة: عنوان SERP بلا تكرار + وصف 145–160 + قسمان + ٣ أسئلة.
 */
export const nightly: ToolSeoCluster = {
  "background-remover": {
    en: {
      title: "Remove Image Background to Transparent PNG",
      description: "Remove the background from a photo and download a clean transparent PNG in seconds. The AI runs inside your browser, so the image is never uploaded to a server.",
      headings: [
        {
          h: "Getting a pure white background for marketplace and catalogue photos",
          p: [
            "Most marketplaces ask for a product photo on a plain white background, while this tool returns a transparent PNG. The two are one step apart: open the downloaded PNG in any editor that supports layers — Photoshop, GIMP, Photopea, Canva — put a solid white layer underneath it, and export as JPG. JPEG has no alpha channel, so the white layer becomes the background and the transparency disappears.",
            "Do the flattening last. Cropping, resizing and sharpening all behave better while the alpha channel is still intact, and a resize performed on a transparent image will not smear the cutout edge into a pale halo the way it can once the image has been flattened onto white.",
            "For catalogue work, export at the largest size you have and let the marketplace downscale. Uploading a 1000 px image that was upscaled from 400 px looks soft no matter how clean the cutout is.",
          ],
        },
        {
          h: "Photo problems that confuse the cutout, and how to shoot around them",
          p: [
            "The model separates subject from background using contrast and shape, so the failures are predictable. A subject wearing a colour close to the wall behind them, hair photographed against a busy bookshelf, or a dark product on a dark table all leave the model less to work with. The fix is at capture time: leave two steps of distance between the person and the wall, light the background slightly brighter than the subject, and avoid strong shadows falling on the backdrop.",
            "Transparent, mirrored and mesh objects are the honest limit of any single-image cutout — glass, smoke, thin chains and bicycle spokes have no solid region to keep, so their edges will look eaten. Keep those shots manual.",
            "When the result loses a hand or the corner of a product, run the removal again from a tighter crop. A subject that fills most of the frame comes out far better than a small subject lost in a wide shot.",
          ],
        },
      ],
      faqs: [
        {
          question: "Does removing the background change the image resolution?",
          answer: "No. The cutout keeps the pixel dimensions of the image you uploaded; only the background pixels become transparent. If you need a specific size, resize the transparent PNG first and flatten it onto white afterwards.",
        },
        {
          question: "Why did part of my subject disappear after removal?",
          answer: "Usually because that area matched the background in colour or brightness — a white shirt against a white wall, or dark hair against a dark doorway. Cropping tighter and running the removal again, or shooting with more separation from the background, recovers most of these cases.",
        },
        {
          question: "Can I get a white background instead of a transparent one?",
          answer: "Not directly, but it takes one extra step: open the downloaded PNG in any editor that supports layers, place a white layer underneath, and export as JPG. JPEG cannot store transparency, so the white layer becomes the visible background.",
        },
      ],
    },
  },
  "barcode-generator": {
    en: {
      title: "Barcode Generator for Products and Labels",
      description: "Create EAN, UPC, Code 128 and QR barcodes from your own numbers and download them as images. Free, no signup, everything generated locally in your browser.",
      headings: [
        {
          h: "Where the barcode number comes from, and what a generated barcode is for",
          p: [
            "A barcode image is only the printed form of a number. For a shop's till to recognise a product, that number has to be a GTIN issued to your company by GS1 — the organisation that allocates company prefixes — and registered in the retailer's own system. A generator cannot supply that registration, so a barcode built from an arbitrary number can scan perfectly on a phone and still be rejected at a checkout.",
            "That distinction decides the right use. Use a generated barcode for internal labels: shelf positions in a warehouse, asset tags on equipment, sample tubes in a lab, event wristbands, delivery notes, or a document reference on a printed form. For all of those any unique number works, and Code 128 is usually the better choice because it encodes letters as well as digits.",
            "The digit structure is worth knowing even for internal labels. EAN-13 ends in a check digit calculated from the first twelve, which is why a hand-typed number often refuses to scan: the last digit has to be computed rather than invented. If you are printing a retail EAN, use the thirteen digits exactly as they were issued.",
          ],
        },
        {
          h: "Choosing the right barcode size and quiet zone before printing",
          p: [
            "Barcodes fail at the printer far more often than at the generator. Each symbology has a minimum module width, and shrinking a barcode to fit a label is the most common reason a scanner refuses it. Print at 100% scale, black bars on white — inverted or coloured barcodes are unreadable for most laser scanners.",
            "Leave a blank margin on both ends, called the quiet zone — the standard asks for roughly ten times the width of the narrowest bar for EAN and UPC. Text or a border pressed against the first bar turns a valid barcode into a failed scan. When the label is tight, cut the content rather than the margin.",
            "Test with a phone camera before committing to a print run. A phone reads a sharper image than a supermarket scanner, so if the phone struggles at arm's length, the printed size is too small.",
          ],
        },
      ],
      faqs: [
        {
          question: "Can I generate a barcode for a product I want to sell in a store?",
          answer: "You can generate the image, but the number itself must be issued to your company by GS1 and registered with the retailer. A barcode made from a random number will scan on a phone and will not identify your product in a shop's system.",
        },
        {
          question: "What is the difference between EAN-13 and UPC-A?",
          answer: "UPC-A carries 12 digits and is used mainly in North America and Canada; EAN-13 carries 13 digits and is used almost everywhere else. A 12-digit UPC can be written as a 13-digit EAN simply by adding a leading zero, which is why scanners in both regions read the same symbol.",
        },
        {
          question: "Why does my printed barcode fail to scan?",
          answer: "Check three things in order: the print size (bars must not be shrunk below the symbology minimum), the quiet zone on both ends (no text or border touching the bars), and the check digit for EAN/UPC. Coloured or inverted bars are a fourth common cause.",
        },
      ],
    },
  },
  "base64-encoder": {
    en: {
      title: "Base64 Encoder and Decoder for Text and Files",
      description: "Encode text or files to Base64 and decode them back, entirely in your browser. Useful for data URLs, API payloads and debugging, with no upload and no signup.",
      headings: [
        {
          h: "What Base64 encoding does, and what it does not do",
          p: [
            "Base64 turns binary data into 64 printable characters — A to Z, a to z, 0 to 9, plus + and / — so that bytes can travel through systems that only accept text: JSON fields, HTML attributes, email headers, URL parameters. It is a transport format, not a protection format. Anyone can decode a Base64 string in one step, so it must never be used for passwords, tokens or anything secret.",
            "The size cost is fixed and easy to remember: every three bytes become four characters, so the encoded text is about a third larger than the original, plus padding. Two equals signs at the end mean the input length was not a multiple of three; that is normal completion, not an error.",
            "Because the alphabet has no line breaks, long values are often wrapped. Base64 with a newline every 76 characters (the MIME style) and one unbroken line (the URL-safe variant, where - and _ replace + and /) are the same data in two dialects. Use whichever variant the receiving system expects.",
          ],
        },
        {
          h: "Reading and debugging a Base64 string",
          p: [
            "If decoding produces scrambled characters, the input was probably binary — an image or a PDF — rather than text. Decoding a PNG to text will always look like noise; the correct check is to write the bytes back to a file and open it.",
            "If decoding fails outright, look at the character set first. A URL-safe string containing - or _ is rejected by a strict standard decoder, a string copied from a chat app may have lost its trailing padding, and a wrapped value may carry carriage returns the parser does not expect. Trimming whitespace and restoring the padding fixes most of these cases.",
            "A data URL is the everyday case in web work: the prefix data:image/png;base64, followed by the payload. The prefix is metadata, not encoded data — strip everything up to the comma before decoding, and add it back when you embed the result in CSS or HTML.",
          ],
        },
      ],
      faqs: [
        {
          question: "Is Base64 the same as encryption?",
          answer: "No. Base64 is a reversible encoding with no key, so anybody can decode it instantly. Use it to move data through text-only channels, never to hide or protect it — encrypt first if the content is sensitive, then encode.",
        },
        {
          question: "Why is the Base64 version bigger than the original?",
          answer: "Because every three bytes become four characters, the output is about 33% larger, plus one or two padding characters when the length is not divisible by three. That overhead is the price of turning arbitrary bytes into plain text.",
        },
        {
          question: "Why does my Base64 decode fail with an invalid character error?",
          answer: "Most often the string is URL-safe (containing - or _) and is being decoded by a strict standard decoder, or the newlines and spaces from a wrapped value were left in, or the trailing equals padding was truncated when the text was copied. Normalise those three things and retry.",
        },
      ],
    },
  },
  "bio-generator": {
    en: {
      title: "Bio Generator for Instagram, LinkedIn and X",
      description: "Write a professional bio for Instagram, LinkedIn, X or TikTok in seconds. Choose a tone, describe your role, and copy a version that fits the platform limit.",
      headings: [
        {
          h: "Character limits that decide how a bio is written",
          p: [
            "Every platform truncates at a different point, and a bio written without that in mind gets cut mid-sentence. Instagram allows 150 characters, X allows 160, TikTok 80, and the LinkedIn headline 220 — the last is the only one with room for a full sentence.",
            "Write for the smallest limit you actually use, then expand. A bio that fits in 80 characters can be padded with a second line for LinkedIn; a 200-character bio cannot be squeezed into TikTok without losing its point.",
            "Put the identifying words first. Search inside Instagram and LinkedIn matches the name field and the opening words of the bio, so leading with the role — \"product designer\" — works better than leading with a greeting or an emoji.",
          ],
        },
        {
          h: "Turning a job title into a bio that sounds like a person",
          p: [
            "A job title states what you are; a bio suggests what you do for the reader. \"Accountant\" becomes \"I keep small businesses audit-ready\", which says the same thing and gives someone a reason to follow. The pattern is role, then who you help, then one concrete proof or interest.",
            "First person reads warmer and is the norm on Instagram and X. Third person suits a LinkedIn profile used as a public CV, and is expected in speaker bios. Pick one and keep it consistent inside a single bio — mixing \"I\" and \"she\" is the quickest way to look machine-written.",
            "Editing matters more than generating. Take the draft, delete every adjective that is not backed by something concrete, and read it out loud: a bio that cannot be said in one breath is still too long.",
          ],
        },
      ],
      faqs: [
        {
          question: "How long should a social media bio be?",
          answer: "As short as the tightest platform allows: 80 characters for TikTok, 150 for Instagram, 160 for X. Write the 80-character version first and extend it only where there is room — that way the same idea survives on every profile.",
        },
        {
          question: "Should a bio be written in first or third person?",
          answer: "First person for Instagram, X and TikTok, where the bio introduces you to a person. Third person for a LinkedIn profile used as a public CV and for speaker or author bios. Keep one voice inside each bio.",
        },
        {
          question: "Can I reuse the same bio on every platform?",
          answer: "The core sentence, yes; the length, no. Trim it to the platform limit and change the call to action — a link invite suits Instagram, while LinkedIn benefits from the role and specialisation appearing in the first words.",
        },
      ],
    },
  },
  "bmi-calculator": {
    en: {
      title: "BMI Calculator With WHO Weight Categories",
      description: "Calculate body mass index from height and weight and see which WHO category it falls into, in metric or imperial units. Free, instant, no registration needed.",
      headings: [
        {
          h: "BMI for children and teenagers is read on percentiles, not fixed cut-offs",
          p: [
            "The 18.5, 25 and 30 thresholds describe adults. For anyone under about twenty, body composition changes with age and sex quickly enough that a single number cannot classify them, so paediatric practice plots BMI on growth percentile charts instead. A value that would read as normal in an adult can sit above the 85th percentile for a child of the same age.",
            "That is why entering a child's height and weight and reading the adult categories can look either alarming or falsely reassuring. Use the adult calculator for adults, and take a child's measurement to a paediatric growth chart or a doctor.",
            "A similar caution applies later in life. After about 65, muscle mass falls and height shrinks, so BMI tends to underestimate body fat. Some clinicians work with a slightly higher band for older adults, but there is no single agreed cut-off — the trend over time matters more than one reading.",
          ],
        },
        {
          h: "Waist measurement alongside BMI",
          p: [
            "BMI cannot tell where fat sits, and fat around the abdomen carries the risk that matters. Waist-to-height ratio covers that gap with one rule: keep your waist under half your height, so a 170 cm person is looking at a waist below 85 cm.",
            "Measure at the narrowest point between the lowest rib and the hip bone, at the end of a normal breath out, without pulling the tape tight. Two readings a centimetre apart are normal, so average them.",
            "Read the two numbers together: a normal BMI with a high waist ratio still deserves attention, and an overweight BMI with a low ratio is a different picture from the same BMI with a large waist.",
          ],
        },
      ],
      faqs: [
        {
          question: "Is BMI accurate for athletes and muscular people?",
          answer: "No — muscle is denser than fat, so a muscular person can land in the overweight band with very little body fat. BMI screens populations; for an individual, pair it with waist measurement and body composition.",
        },
        {
          question: "Does the adult BMI scale work for children?",
          answer: "It does not. Children and teenagers are assessed on age- and sex-specific growth percentiles rather than the fixed 18.5 / 25 / 30 cut-offs, so a child's BMI needs a paediatric chart or a doctor's reading.",
        },
        {
          question: "Which BMI categories does the WHO use for adults?",
          answer: "Under 18.5 is underweight, 18.5 to 24.9 is normal weight, 25 to 29.9 is overweight, and 30 or above is obesity, divided further into class I, II and III. These are the cut-offs the calculator applies.",
        },
      ],
    },
  },
  "car-installment": {
    en: {
      title: "Car Installment Calculator: Monthly Payment",
      headings: [
        {
          h: "Flat rate versus reducing balance: why the same percentage gives different payments",
          p: [
            "A showroom often quotes a flat rate, charged on the original amount for the whole term. A bank quotes a reducing-balance rate, charged on what is still owed. The same headline number therefore produces very different payments: a flat rate of 5% over five years behaves much like a reducing-balance rate of about 9% a year. Ask which basis a quote uses before comparing two offers at all.",
            "The quick test is arithmetic. Multiply the flat rate by the term in years and double it; for terms between three and five years that lands close to the effective rate. If neither the contract nor the salesperson names the basis, treat the quote as flat, which is the convention behind most showroom offers in the Gulf and in Egypt.",
            "Reducing-balance loans also reward early repayment, usually against a small settlement fee. On a flat-rate contract the interest for the full term is often fixed at signing, so settling early saves far less than most buyers expect.",
          ],
        },
        {
          h: "Choosing the term: total interest against monthly comfort",
          p: [
            "Stretching a loan from three years to six lowers the instalment but roughly doubles the interest paid, because the balance stays outstanding for twice as long. Run both terms through the calculator and compare the totals, not the monthly figures alone.",
            "The sensible ceiling is the payment that still fits in the month something breaks. A car also needs insurance, tyres and servicing, and those costs arrive whether or not there is a loan attached to it.",
            "A larger down payment is the cheapest lever: it shrinks the financed amount before any interest is calculated, while a longer term only spreads the same interest more thinly over more months.",
          ],
        },
      ],
      faqs: [
        {
          question: "Is a zero-interest car offer really free?",
          answer: "Rarely. A zero-rate offer usually moves the cost into the cash price or into an administration fee, so compare the total paid over the term against the cash price. If the cash price is lower by roughly what the interest would have been, the offer is a pricing decision rather than a discount.",
        },
        {
          question: "Does the calculator include insurance and registration?",
          answer: "It calculates principal and interest only. Insurance, registration and any dealer administration fee are quoted separately, so add those annual costs divided by twelve before deciding whether the monthly figure fits your budget.",
        },
        {
          question: "What happens if I settle the loan early?",
          answer: "On a reducing-balance loan the remaining interest is cancelled and a small settlement fee may apply. On a flat-rate contract the interest for the whole term is often already fixed, so the saving is much smaller. Read the early-settlement clause before signing.",
        },
      ],
    },
  },

  "color-converter": {
    en: {
      title: "Color Converter: HEX, RGB and HSL Codes",
      headings: [
        {
          h: "Picking text that stays readable on a coloured background",
          p: [
            "The reliable way to judge a pair of colours is the contrast ratio. WCAG asks for at least 4.5:1 for normal body text and 3:1 for large text, roughly 24 px or 19 px bold. Convert both colours, keep the ratio in mind, and treat anything below those numbers as decoration rather than as text.",
            "A practical shortcut: mid-tone backgrounds are the hardest to pair, because white is too bright against them and black is too heavy. Lighten the background two steps and use dark text, or darken it and use white; the contrast climbs quickly either way.",
            "Colour alone cannot carry meaning either. An error state shown only in red disappears for a colour-blind reader, so pair the colour with an icon or a word.",
          ],
        },
        {
          h: "Why the same colour is written in HEX, RGB and HSL",
          p: [
            "HEX and RGB describe the same thing: 8-bit red, green and blue channels. #FF8800 and rgb(255, 136, 0) are identical values written two ways. HSL rewrites that mix as hue, saturation and lightness, which is easier to reason about when you want a lighter or duller version of a colour.",
            "Raising lightness in HSL moves toward white or black while holding the hue, which is why palettes built that way stay consistent. Changing the RGB channels independently shifts the hue as well, so swatches drift away from the family you started with.",
            "Transparency is a fourth channel, written as the last two digits of an eight-digit hex value or as the fourth argument of rgba(). Browsers accept both, and a colour copied without that channel silently loses its transparency.",
          ],
        },
      ],
      faqs: [
        {
          question: "Why does my HEX code have eight digits?",
          answer: "The last two digits are the alpha channel: FF is fully opaque, 80 is roughly half transparent. Six digits mean no transparency at all. Both forms are valid CSS and both are accepted by modern browsers.",
        },
        {
          question: "How do I make a colour 20% lighter?",
          answer: "Convert to HSL and raise the lightness value by about 20 points while leaving hue and saturation alone. Adding a fixed amount to each RGB channel instead also washes out the saturation, which is why the result usually looks grey.",
        },
        {
          question: "Is HSL the same as HSB or HSV?",
          answer: "No. HSL and HSV share hue and saturation but measure the third axis differently: HSL runs from black through the pure colour to white, while HSV runs from black to the pure colour. Design tools often display HSV while CSS only understands HSL.",
        },
      ],
    },
  },

  "compound-interest": {
    en: {
      title: "Compound Interest Calculator: Growth by Year",
      headings: [
        {
          h: "Doubling time without a calculator: the rule of 72",
          p: [
            "Divide 72 by the annual rate to estimate the years needed to double a sum. At 6% that is about twelve years, at 9% about eight, at 12% about six. The rule comes from the logarithm of two and stays within a few percent for rates between roughly 4% and 15%, which covers most savings products.",
            "Below that band it overestimates slightly and far above it, in high-inflation currencies, it underestimates. The calculator gives the exact figure; the rule is the fast sanity check you run before trusting a projection.",
            "It also shows why small rate differences matter over long horizons: 4% and 6% look close, but one doubles in eighteen years and the other in twelve.",
          ],
        },
        {
          h: "Nominal rate, effective rate, and what the account actually pays",
          p: [
            "A nominal rate of 12% compounded monthly does not produce 12% a year. Each month earns one twelfth, and those monthly gains then earn interest themselves, which lifts the effective annual yield to about 12.68%.",
            "The gap widens with frequency: daily compounding on the same nominal rate lands near 12.75%. The more often interest is added, the higher the effective rate behind the same headline number.",
            "Compare savings products on the effective annual rate, never on the nominal one. When comparing with a loan, use the loan's own effective figure, the APR, which also folds in fees.",
          ],
        },
      ],
      faqs: [
        {
          question: "What is the difference between simple and compound interest?",
          answer: "Simple interest is calculated on the original amount only. Compound interest is calculated on the original amount plus interest already earned, so the balance accelerates and the gap between the two widens every period.",
        },
        {
          question: "How long until my money doubles?",
          answer: "Divide 72 by the annual rate: 8% gives about nine years, 6% about twelve, 12% about six. For an exact date, enter the figures in the calculator and read the year-by-year table.",
        },
        {
          question: "Do monthly contributions change the result that much?",
          answer: "Yes. Every deposit adds principal at a different moment, so each one compounds for a different number of periods. Over ten years a regular monthly deposit often contributes more to the final balance than the opening sum.",
        },
      ],
    },
  },

  "css-minifier": {
    en: {
      title: "CSS Minifier: Compress and Beautify CSS",
      description: "Minify CSS to cut file size for production, or beautify a compressed stylesheet back into readable code. Free and entirely in your browser, nothing uploaded.",
      headings: [
        {
          h: "What minification must not touch: calc(), custom properties and string values",
          p: [
            "Whitespace is not always optional in CSS. Inside calc() the operators need spaces around them: calc(100% - 20px) is valid, calc(100%-20px) is not, and a minifier that strips those spaces breaks the layout with no error in the console.",
            "Quoted strings and custom properties are the other danger area. content: \" \" is a deliberate space and has to survive; a variable holding a value with meaningful whitespace should be left alone. The font shorthand and media query features also depend on spacing that looks removable.",
            "That is why a correct minifier tokenises the stylesheet instead of running search-and-replace on spaces. After minifying, open the page on a phone: the failures show up as a broken layout, not as an error message.",
          ],
        },
        {
          h: "Measuring the real gain: transfer size, not file size",
          p: [
            "A stylesheet of 60 KB minifies to roughly 45 KB, but that is not what a visitor downloads. Servers compress CSS with gzip or brotli, and repeated property names and selectors compress extremely well, so the delivered size may move only from 11 KB to 10 KB.",
            "That does not make minification pointless: parsing and matching a smaller stylesheet is still faster, and on a large framework build the byte saving is real. But if the goal is a faster first paint, the bigger wins usually come from dropping unused framework rules and inlining the critical ones.",
            "Measure in the network panel and compare the transferred column before and after. The build output reports the size of a file that never crosses the wire in that form.",
          ],
        },
      ],
      faqs: [
        {
          question: "Can minification break my site?",
          answer: "Only when the tool mishandles whitespace inside calc(), quoted strings or custom properties. A tokeniser-based minifier will not damage valid CSS; a naive whitespace remover can, and the result is a broken layout rather than an error.",
        },
        {
          question: "Should I minify CSS during development?",
          answer: "No. Minify the production build only. Formatted CSS is far easier to debug, and the difference matters on the wire, not on your local server.",
        },
        {
          question: "Does minification replace gzip or brotli?",
          answer: "No, the two stack. Minification removes bytes from the file; gzip or brotli removes repetition from the transfer. Enable both, and judge the result by the transferred size.",
        },
      ],
    },
  },

  "date-duration": {
    en: {
      title: "Date Duration Calculator: Days Between Dates",
      headings: [
        {
          h: "Counting deadlines: is the first day included?",
          p: [
            "There are two honest answers to \"how many days until 30 June\": a count that excludes today, giving the number of nights to wait, and an inclusive count, giving the calendar days the period touches. Contracts and courts usually mean the second, so a seven-day notice served on Monday ends the following Monday, not the Sunday.",
            "When the deadline is a date rather than a duration the rule flips. A return due on the 15th includes the 15th, and the period is measured backwards from it.",
            "Business days are a separate count. Weekends and public holidays drop out, so a five-business-day deadline can span a full week, and a holiday inside the window pushes the end date out by another day.",
          ],
        },
        {
          h: "Why month arithmetic surprises people at month-end",
          p: [
            "Months are not fixed lengths, so a one-month period starting on 31 January has no exact counterpart in February. The usual convention clamps to the last valid day and ends on 28 or 29 February.",
            "Year fractions inherit the same problem: 31 January to 31 March is two calendar months but 59 or 60 days, depending on the leap year. Age calculations avoid it by counting completed months instead of dividing days by thirty.",
            "For anything with legal or financial weight — notice periods, warranty windows, interest accrual — use whichever measure the contract names, and quote both the day count and the month count when they disagree.",
          ],
        },
      ],
      faqs: [
        {
          question: "Are the start and end dates both counted?",
          answer: "Usually not. A duration is the gap between two moments, so 1 March to 8 March is seven days; counting both ends gives eight. Use the inclusive count for notice periods and the exclusive one for how long until a date.",
        },
        {
          question: "How do I count business days between two dates?",
          answer: "Count weekdays and subtract public holidays that fall inside the range. The calculator returns the calendar total, so adjust for the local holiday calendar before relying on a business-day figure.",
        },
        {
          question: "Why is 31 January to 28 February one month in some tools and 28 days in others?",
          answer: "Because February has no 31st, so the end date is clamped to the last valid day. Both answers are defensible, and the difference matters when a contract specifies a month rather than a number of days.",
        },
      ],
    },
  },

  "currency-converter": {
    en: {
      title: "Currency Converter With Live Exchange Rates",
    },
  },

  "calorie-calculator": {
    en: {
      title: "Daily Calorie Needs Calculator: TDEE and Goals",
      description: "Work out your daily calorie needs for weight loss, maintenance or gain from age, sex, height and activity, with a worked example of the equation used.",
    },
  },

  "installment-calculator": {
    en: {
      title: "Installment & EMI Calculator with Schedule",
      description: "Enter a loan amount, rate and term to get the exact monthly EMI, total interest, and a full year-by-year amortization table you can read at a glance.",
      headings: [
        {
          h: "Reading the amortization table instead of only the monthly figure",
          p: [
            "The monthly EMI is one number, and it hides the only thing that decides whether a loan is expensive: how fast the balance actually falls. The amortization table this calculator produces splits every year into principal, interest and remaining balance, and the shape of those rows is the same for every fixed-rate loan. On 250,000 at 6.5% over 30 years, the first year costs 18,962 in payments, of which 16,168 is interest and only 2,794 reduces the balance. In the final year the split has reversed: about 651 of interest against 18,311 of principal.",
            "That is why a loan can feel stuck for a decade. The balance at the end of year one is 247,206, barely moved from where it started. Interest is charged on whatever balance is outstanding, so the lender is paid first and the borrower's equity accumulates late. Reading the table before signing tells you how long you will stay in that phase, and whether an early repayment is worth planning for now rather than in year eight.",
            "Use the table for a second purpose: pricing an early repayment. Any extra amount you pay goes straight against the balance, and the interest saved is the sum of the interest rows that disappear. Compare that saving with the prepayment penalty, which is often a percentage of the outstanding amount, before deciding. The rows also let you audit a lender's own schedule line by line; a mismatch in the first two years usually means fees were capitalised into the principal.",
          ],
        },
        {
          h: "Choosing a term: the monthly payment and the total cost pull in opposite directions",
          p: [
            "A longer term lowers the monthly figure and raises the total. The same 250,000 at 6.5% costs 1,580 a month over 30 years, or 2,178 a month over 15. The shorter loan asks for about 598 more every month and returns roughly 176,800 in interest that is never paid. Whether that trade is worth it depends on cash flow, not on the rate alone.",
            "A useful rule when comparing two terms: divide the extra monthly payment into the interest saved to see how many months of the higher payment it takes to recover the difference. On the pair above that break-even is around 295 months, most of the shorter loan, so the 15-year option only wins if the borrower can comfortably carry 2,178 and values being debt-free early. Someone whose income is variable should take the longer term and prepay voluntarily, keeping the lower contractual obligation.",
            "Run the numbers before adding fees into the comparison. Arrangement fees, valuation charges and insurance are usually deducted up front, which raises the effective rate above the quoted one, and a loan with the lower nominal rate but a 2% fee can cost more than its neighbour. When two offers are close, compare the annual percentage rate rather than the advertised rate.",
          ],
        },
      ],
      faqs: [
        {
          question: "Does a longer term ever cost less in total?",
          answer: "No, for a fixed rate it always costs more. Interest is charged on the outstanding balance each month, so stretching the repayment over more months keeps a balance alive for longer. A longer term is a cash-flow decision, not a cheaper one.",
        },
        {
          question: "Why is most of my early payment interest?",
          answer: "Because interest is calculated on the balance, which is at its largest at the start. On 250,000 at 6.5%, the first month charges about 1,354 in interest out of a 1,580 payment, leaving roughly 226 for principal. The proportion shifts every month as the balance falls.",
        },
        {
          question: "Can I use this for a car or personal loan?",
          answer: "Yes. The formula is identical for any fixed-rate instalment loan: principal, monthly rate (annual divided by twelve) and number of months. Only the amounts and typical rates change. Floating-rate loans differ, because the payment is recalculated whenever the reference rate moves.",
        },
      ],
    },
  },
  "encoder": {
    en: {
      title: "Base64 and URL Encoder / Decoder",
      description: "Encode or decode Base64, URL parameters and HTML entities in your browser. See which method each situation needs, and the three bugs that break text.",
      headings: [
        {
          h: "Base64, URL encoding and HTML entities solve three different problems",
          p: [
            "All three turn readable text into something else and all three are reversible, which is why they get confused. Base64 packs arbitrary bytes into a 64-character alphabet so binary data can travel through channels that only accept text: email attachments, JSON payloads, data URLs and the segments of a JSON Web Token. It is not compression, and the output is about a third larger than the input. URL encoding escapes characters that carry a reserved meaning in a URL, so a value containing an ampersand, a question mark, a hash or a space cannot end the parameter early. HTML entity encoding replaces angle brackets, ampersands and quotes so text is displayed rather than parsed as markup.",
            "Pick by asking what breaks if you skip it. A Base64 payload pasted raw into a JSON string breaks on quotes and control characters. An unencoded search query containing an ampersand silently truncates the request, and the server receives half of what the user typed. A comment containing a script tag rendered without entity encoding becomes executable markup. None of these failures is about secrecy.",
            "The one thing none of them does is protect data. Base64 of a password is a password with a costume on: anyone who intercepts it decodes it in one step, and it is the first thing an attacker tries. Confidentiality needs actual encryption, and integrity needs a signature. Encoding only changes the representation.",
          ],
        },
        {
          h: "Three encoding bugs worth recognising before they cost an afternoon",
          p: [
            "Double encoding. Encoding text that is already encoded turns %20 into %2520, and the server then decodes once and hands your application a literal percent-two-zero. It usually starts when a form value is escaped on submit and the same value is escaped again by an HTTP client. The symptom is a URL that looks correct in a log but arrives wrong at the endpoint.",
            "Encoding the wrong scope. encodeURI keeps the structural characters of a URL intact because it is meant for a complete URL; encodeURIComponent escapes them because it is meant for one parameter. Using the first on a parameter containing an ampersand splits the request, and using the second on a whole URL destroys the path separators. The rule is simple: one value, one component.",
            "Ignoring the character set. btoa in the browser accepts only Latin-1, so Arabic, Chinese or emoji throw an InvalidCharacterError, and a workaround that skips UTF-8 leaves mojibake that cannot be reversed reliably. Encode to UTF-8 bytes first, then to Base64. The same problem appears in reverse when decoding: if the text looks like random accented characters, the bytes were not UTF-8 to begin with.",
          ],
        },
      ],
      faqs: [
        {
          question: "Can I decode Base64 output that looks garbled?",
          answer: "Sometimes. A Base64 string decodes to bytes, and what those bytes mean depends on the original character set. If the result is unreadable, decode the bytes as UTF-8 before displaying them. The fault is usually the character set, not the Base64 itself.",
        },
        {
          question: "Should a URL parameter ever be encoded twice?",
          answer: "No. Encode once, decode once. Double encoding appears when a value is escaped both by the form and by the HTTP client, and the resulting %2520 is a symptom of two encoders, not of a requirement.",
        },
        {
          question: "Is HTML entity encoding enough to stop XSS?",
          answer: "No. It is the correct defence only where untrusted text is inserted into HTML body or attribute context, and it must be applied there by the templating layer. JavaScript context, CSS context and URL context each need their own escaping, which is why output encoding belongs to the framework rather than to a manual find-and-replace.",
        },
      ],
    },
  },
  "encryption-tool": {
    en: {
      title: "Text Encryption Tool: Caesar Cipher & Scrambler",
      description: "Encrypt or decrypt text with a Caesar cipher, Base64 encoding or reversed text, and understand exactly what each method protects and what it cannot do.",
      headings: [
        {
          h: "What a Caesar cipher can and cannot do",
          p: [
            "A Caesar cipher shifts every letter a fixed number of places in the alphabet. It is one of the oldest recorded ciphers and it is still genuinely useful for what it was never meant to protect: puzzle answers, classroom demonstrations of how substitution works, a spoiler hidden in a chat, or a line of text you want a casual reader to skip. Encoding and decoding are the same operation with opposite shifts.",
            "What it cannot do is keep a secret from someone who wants it. There are only 25 useful keys, so a person can try every one by hand in a few minutes and a computer tries them instantly. Even without brute force, letter frequency gives it away: in English the most common letter is E, so the most frequent symbol in the ciphertext is almost certainly E shifted. Longer text makes the break easier, not harder, because the statistics get stronger.",
            "The same warning applies to the other two options in this tool. Base64 is an encoding, designed to be reversible by anyone. Reversing text is obfuscation at best. If the material is a password, a card number, a private message or a document, none of these operations is the right tool, and treating them as protection is the actual risk.",
          ],
        },
        {
          h: "Where each option in this tool belongs",
          p: [
            "Caesar cipher: teaching, puzzles, treasure-hunt clues, light obfuscation inside a game. Set a shift and share it separately from the text, because the shift is the whole key and sending both together removes even the puzzle value.",
            "Base64: moving data through a text-only channel, such as embedding a small image in CSS or JSON, or inspecting the payload of a token while debugging. Use the Base64 tool when the goal is transport rather than secrecy.",
            "Reversed text: hiding an answer from someone glancing at a screen, nothing more. For anything that must stay private, use real encryption: a password manager for credentials, a messenger with end-to-end encryption for messages, and an authenticated mode such as AES-GCM (available in the browser through the Web Crypto API) or a well-reviewed archive tool for files. Real encryption also detects tampering, which none of the classical methods can do.",
          ],
        },
      ],
      faqs: [
        {
          question: "Can I use the Caesar cipher for passwords or private files?",
          answer: "No. With 25 possible shifts it offers no confidentiality, and a tool that holds the shift next to the ciphertext offers even less. Passwords belong in a password manager, files in an encrypted archive, and messages in an end-to-end encrypted app.",
        },
        {
          question: "Why does Base64 output look encrypted?",
          answer: "Because it is unreadable to a human, which is a property of representation, not of secrecy. Base64 maps bytes to a fixed alphabet and every step is public; decoding needs no key at all. Unreadable and unbreakable are different claims.",
        },
        {
          question: "Is a Caesar cipher with a random shift stronger?",
          answer: "Only slightly. The key space is still 25, so a random shift does not slow down anyone who tries all of them, and frequency analysis still works on any text longer than a sentence. Changing the alphabet order helps more, but a substitution cipher is broken by the same statistics.",
        },
      ],
    },
  },
  "fidyah-kaffarah": {
    en: {
      title: "Fidyah & Kaffarah Calculator with Food Amounts",
      description: "Work out kaffarah for a broken oath, Ramadan or zhihar and fidyah per missed fast, with the food amount each option requires and who may receive it.",
      headings: [
        {
          h: "Kaffarah and fidyah are two different obligations",
          p: [
            "Kaffarah is an expiation owed after a specific violation: breaking a deliberate oath (Quran 5:89), zhihar, the pre-Islamic formula in which a husband likens his wife to a relative (Quran 58:3), or intentionally breaking a Ramadan fast by intercourse, which also requires making that day up. Fidyah is not a penalty at all. It is a ransom paid per missed fast by someone who is permanently unable to fast, such as an elderly person or someone with a chronic condition that will not improve (Quran 2:184).",
            "The distinction decides the amount and the eligibility. Kaffarah for an oath is feeding ten needy people from the average of what you feed your own family, or clothing them, or freeing a slave; whoever cannot do any of these fasts three days. Kaffarah for Ramadan and for zhihar follows a fixed order: freeing a slave, then fasting sixty consecutive days, then feeding sixty needy people, and a person may only move to the next option if the previous one is genuinely beyond their ability. A healthy person who could fast sixty days may not pay food instead.",
            "Fidyah, by contrast, is one meal per missed day, and it does not replace making the days up. If a person was ill during Ramadan and recovered, the obligation is to make up the missed days (Quran 2:185); fidyah is only for a condition that will not lift. Paying fidyah for days that could still be made up is a common mistake, and the calculator cannot detect it, because the state of the person decides.",
          ],
        },
        {
          h: "Who receives it, and why the cost shown here is an estimate",
          p: [
            "The food is given as ownership, not served as a meal: the needy person must be able to take it and use it. It goes to poor Muslims who qualify for zakat, and the amount is measured from the local staple. Many scholars set it at half a sa' of the staple, commonly around 1.5 kg of rice, while the more defensible measure for kaffarah is the average of what your own household eats, since that is the wording of the verse.",
            "That is why the cost in this tool is a guide, not a ruling. The per-kilogram prices are placeholders based on typical prices, and food prices differ by country, season and staple. Replace them with the price you actually pay, and prefer giving the food itself where that is feasible, since the majority position requires actual food or clothing rather than their cash value.",
            "Two practical notes. Distributing the amount among ten or sixty people means each must receive a share, not one person receiving the whole. And if you cannot determine the exact number of days or oaths, the safer course is to estimate on the higher side. For a specific case, such as a chronic illness, an oath whose wording you are unsure of, or an inability to fast, ask a qualified scholar or the fatwa body in your country before paying.",
          ],
        },
      ],
      faqs: [
        {
          question: "Can I pay cash instead of giving food?",
          answer: "The majority of scholars require actual food or clothing, because the verse names them. Some contemporary scholars permit the cash value so the needy can buy what they need. Follow the position of the scholar or fatwa body you rely on, and do not treat the two as interchangeable.",
        },
        {
          question: "Does paying fidyah cover missed Ramadan days?",
          answer: "No. If you were ill or travelling and can make the days up later, you must make them up. Fidyah is only for a permanent inability to fast, so paying it while you are still able to fast does not discharge the obligation.",
        },
        {
          question: "How much is kaffarah for a broken oath?",
          answer: "Feeding ten needy people from the average of what you feed your family, or clothing ten people. If you genuinely cannot, three days of fasting. The calculator multiplies a per-person amount by the number of oaths you enter.",
        },
      ],
    },
  },
  "food-calorie-analyzer": {
    en: {
      title: "Food Calorie Analyzer from a Photo",
      description: "Photograph a meal and get an estimated calorie and macro breakdown per item, plus what a photo can and cannot tell about portion size and cooking oil.",
      headings: [
        {
          h: "Why a photo-based calorie estimate is a range, not a number",
          p: [
            "A vision model sees the plate, not the kitchen. It can recognise rice, grilled chicken and salad, but it cannot see the two tablespoons of oil the rice was cooked in, the sugar in the sauce, or how much of the plate is hidden behind the rim of a bowl. Those additions are exactly where calories concentrate: a tablespoon of oil is around 120 kcal, and a spoon of mayonnaise or ghee can add more than the visible protein on the plate.",
            "Portion size is the second source of error. Depth is invisible in a photograph, so a heaped plate and a shallow one look similar, and a bowl of rice photographed from the side can be read as half its real weight. The confidence label the tool shows per item is the model's own signal: treat a high-confidence item as a reasonable anchor and a low-confidence item as a guess that needs checking.",
            "The honest use of the result is comparison, not accounting. If the same breakfast reads around 450 kcal on three different mornings, that number is useful for judging whether a change helped. Treating a single reading as exact to the calorie is not, and no photo estimate should drive a medical decision; for a prescribed diet, a weighed record or a dietitian's plan is the reliable route.",
          ],
        },
        {
          h: "How to photograph a plate so the estimate is worth reading",
          p: [
            "Shoot from directly above with the whole plate in frame. An overhead angle removes most of the depth ambiguity, keeps every item visible, and stops the near edge of the plate from hiding what is behind it. Include a familiar reference object, such as a fork, a spoon or a hand, so the model has a scale to work from.",
            "Use daylight and avoid strong coloured light. A plate photographed under a warm restaurant lamp shifts the colour of sauces and browned meat, and heavy shadow across half the plate hides the texture that distinguishes grilled from fried.",
            "For mixed dishes such as stews, biryani, casseroles and stir-fries, a photo gives the weakest reading, because the ingredients are combined and the oil is invisible. Log the components separately instead: rice, meat, sauce. And note that the photo is sent to a vision model for analysis. It is not stored by this site, but it does leave your device, which matters if the image shows more than the plate.",
          ],
        },
      ],
      faqs: [
        {
          question: "How accurate is a calorie estimate from a photo?",
          answer: "It depends more on the dish than on the model. A plate of separate, recognisable items is estimated within a workable range, while a mixed dish with invisible oil can be off by a wide margin in either direction. Use the result as a starting range and correct it when you know the real ingredients.",
        },
        {
          question: "Does the analyzer store my photos?",
          answer: "The image is sent to a vision model for analysis and is not stored by this site. It does leave your device for that request, so avoid photographing anything you would not send to a third-party service.",
        },
        {
          question: "Why does the same meal give different numbers on different days?",
          answer: "Because the estimate depends on the angle, the light and the visible portion, and because the model is probabilistic. A difference of a few percent is normal; a large jump usually means the plate was framed differently or an item was misidentified.",
        },
      ],
    },
  },
  "gold-calculator": {
    en: {
      title: "Gold Price, Zakat and Nisab Calculator",
      description: "Gold calculator with live per-gram prices in USD, SAR and EGP, a zakat and nisab check, and a making-charge verdict on any dealer quote you enter.",
      headings: [
        {
          h: "What a dealer deducts when you sell gold back",
          p: [
            "Buying and selling do not use the same number. When a shop sells you a piece it charges the metal value plus a making charge and tax; when it buys the piece back it pays the metal value minus a buy-back discount. The making charge is almost never recovered, which is why a piece bought and returned the same week loses money even if the gold price has not moved.",
            "Before handing a piece over, ask two questions in the same sentence: what is the buy-back rate per gram for this karat today, and is the weight measured on a calibrated scale. Comparing the answer across two shops takes ten minutes and usually moves the offer more than any negotiation over the total.",
            "Form matters as much as karat. Coins and plain bars recover nearly all of the metal value because there is no workmanship to write off, while an intricate bracelet loses the labour twice — once when it was made, once when it is melted. If the goal is savings rather than wearing, the metal should be bought in the form that is cheapest to exit.",
          ],
        },
        {
          h: "Reading the making-charge verdict without arguing about the total",
          p: [
            "The craftsmanship panel does not compare totals; it divides the difference between the dealer's price and the metal-plus-tax value by the weight, adjusts that per-gram figure for imported pieces and for small items, and then places it in a band. A per-gram figure at the low end means the shop is pricing the labour close to the market; the highest band means the same design is worth pricing somewhere else before you commit.",
            "Use the bands as a negotiation position, not as a judgement about the shop. Rent, staff and design all differ between a mall counter and a workshop, and both can be honest. What the number protects you from is paying a high labour rate without noticing, because a big total hides it.",
            "Two habits make the comparison fair. Price the same design, weight and karat in both shops, and ask for the making charge per gram rather than a lump sum — a lump sum is the number that quietly absorbs the negotiation.",
          ],
        },
        {
          h: "Choosing a karat: price, durability and what comes back on resale",
          p: [
            "Karat is purity out of twenty-four, so the metal value of a gram falls in a straight line: twenty-four is fine gold, twenty-two is 916 parts per thousand, twenty-one is 875, eighteen is 750. The same weight of eighteen-karat gold holds three quarters of the metal value of twenty-four, which is the whole reason it costs less.",
            "Lower karat means more alloy, and more alloy means a harder piece. That is why stone settings and everyday rings are usually eighteen karat while investment coins are twenty-four: a fine-gold setting deforms under daily wear, and a hard alloy holds a claw tight for years.",
            "On resale the trade-off reverses. A twenty-four-karat coin gives back almost the full metal value, an eighteen-karat ring gives back three quarters of it plus nothing for the design. If a piece is bought mainly to hold value, the higher karat wins; if it is bought to be worn daily for a decade, the lower karat is the cheaper decision over its life.",
          ],
        },
      ],
      faqs: [
        {
          question: "Why is the dealer's price higher than weight multiplied by the spot price?",
          answer: "Because the quote is metal value plus a making charge plus tax. The calculator separates the three, so you can see how much of the total is labour rather than gold — the part that is not recovered when you sell the piece back.",
        },
        {
          question: "Does the calculator use a live price or a fixed one?",
          answer: "It reads the live spot price and derives the per-gram price from the ounce price, then applies the karat fraction you choose. The figure moves with the market during the day, so recalculate if you are comparing quotes from different days.",
        },
        {
          question: "Can I use the same formula for silver or for bullion coins?",
          answer: "The karat fraction is a gold convention, so it does not apply to silver. For bullion coins, enter the coin's fine gold weight and choose twenty-four karat; the metal value then matches the coin rather than the total weight including any alloy.",
        },
      ],
    },
  },
  "grammar-checker": {
    en: {
      title: "Grammar Checker for Essays and Emails",
      description: "Grammar checker that finds spelling, grammar and punctuation mistakes, explains every fix, and scores readability for your essays, emails and short posts.",
      headings: [
        {
          h: "Using the readability score without over-editing your text",
          p: [
            "The score from nought to one hundred summarises two things: how long your sentences are and how common your words are. The bands the tool reports are eighty to one hundred for very readable, sixty to seventy-nine for moderate, and below sixty for text that needs simplifying. None of those bands says your writing is wrong — they say how much effort a tired reader spends.",
            "The failure mode is chasing a perfect score. Cutting every sentence to six words produces choppy prose that reads like a manual, and stripping technical terms to raise the number can remove the precision the text needed. A legal clause and a children's story should not be measured against the same target.",
            "A more useful habit is comparing drafts. Paste version one, note the score, revise for clarity, paste version two: the direction of the change tells you whether your edits helped. That is a relative signal you can trust, unlike an absolute threshold.",
          ],
        },
        {
          h: "Where an AI grammar checker stops: Arabic and context",
          p: [
            "The most frequent Arabic errors the checker catches are mechanical: hamza forms (أ إ آ ا), a taa marbuta written as a haa, missing or doubled tanween, and words joined where a space belongs. These are worth accepting almost every time because the rule does not depend on meaning.",
            "Register is where it needs supervision. A dialect form that is correct in Egyptian or Gulf speech can be flagged as an error because the model was trained mostly on modern standard Arabic. In a chat message the dialect is the point; in a formal letter the flag is useful. Treat suggestions in dialect text as advisory rather than as corrections.",
            "Mixed Arabic and English text is the weakest case. Sentence boundaries shift around a script change, punctuation sits on the wrong side of a quotation, and the model can rewrite an Arabic clause using English word order. Check each language block on its own when the text matters, and read the explanation attached to every suggestion before accepting it — the tool explains why, and that explanation is what tells you whether the rule applies to your sentence.",
          ],
        },
      ],
      faqs: [
        {
          question: "Will it flag dialect words as grammar mistakes?",
          answer: "Sometimes, yes. Suggestions in dialect text are advisory: the model is trained mainly on modern standard Arabic, so a correct Egyptian or Gulf form can be marked as an error. In formal writing accept the flag, in conversational writing read the explanation first.",
        },
        {
          question: "Does the readability score work for Arabic the same way it does for English?",
          answer: "It is computed from sentence length and word complexity, so the scale is comparable but the absolute number is not directly equivalent between the two languages. Use it to compare drafts of the same text rather than to hit a fixed target.",
        },
        {
          question: "Can applying every suggestion change what I meant?",
          answer: "Yes. Spelling and punctuation fixes are safe, but rewrites of a clause can shift emphasis or drop a qualification. Read the explanation attached to each suggestion and keep the version that preserves your meaning, not the one with the highest score.",
        },
      ],
    },
  },
  "hash-generator": {
    en: {
      title: "Hash Generator — MD5, SHA-1 and SHA-256",
      description: "Generate MD5, SHA-1, SHA-256, SHA-384 and SHA-512 hashes for any text in your browser, with an explanation of when each algorithm is safe to use.",
      headings: [
        {
          h: "Checking a downloaded file's checksum on Windows, macOS and Linux",
          p: [
            "This page hashes text, so the checksum you compute here is for a string, not for a file. Publishers usually publish a checksum for the installer itself, and that value has to be computed from the file's bytes with a tool on your own machine — one command per system.",
            "On Linux the command is sha256sum followed by the file name; on macOS the same job is done by shasum -a 256, since sha256sum is not installed by default. On Windows, certutil -hashfile <file> SHA256 works in any command prompt, and in PowerShell Get-FileHash <file> -Algorithm SHA256 prints a table with the hash in the column on the right.",
            "Compare the whole string, not the first few characters. Hex is case-insensitive, so a difference in case means nothing, but one different character means a different file — re-download from the vendor's own HTTPS page and never from a mirror that was not linked from it. A mismatch is not something to repair; it is a reason to discard the download.",
          ],
        },
        {
          h: "Why the same text can produce a different hash",
          p: [
            "A hash covers the exact bytes, so anything invisible counts. A trailing newline pasted along with the text, a non-breaking space copied from a web page, a smart quote where you typed a straight one, or the same letters saved as UTF-16 instead of UTF-8 all change the digest completely — there is no partial match in a cryptographic hash.",
            "The most common case is line endings. Windows text files end lines with a carriage return plus a line feed, Unix files with a line feed alone, and a block copied out of a Word document often carries both plus a byte-order mark at the start. Two files that look identical on screen then hash differently, and neither tool is wrong.",
            "Normalise before comparing: trim the ends, replace typographic quotes and dashes with plain characters, and make sure both sides are encoded the same way. This tool encodes input as UTF-8, which is what a modern web form, an API body and a JSON payload all use, so it is the right comparison for text you pasted from a browser or a terminal.",
          ],
        },
      ],
      faqs: [
        {
          question: "Does the tool hash files or only text?",
          answer: "Only text. For a downloaded file use the operating system's own command — sha256sum on Linux, shasum -a 256 on macOS, certutil -hashfile or Get-FileHash on Windows — because a file's hash has to be computed from its bytes, not from a copy pasted into a browser.",
        },
        {
          question: "Why is my hash different from the one published on the download page?",
          answer: "Three usual causes: the published value is for a different file version, an invisible character or line ending changed the pasted text, or you compared a different algorithm. Confirm the algorithm and its length first — 32 hex characters for MD5, 40 for SHA-1, 64 for SHA-256, 128 for SHA-512.",
        },
        {
          question: "Should I still use MD5 if it is considered broken?",
          answer: "For integrity checks against accidental corruption it still works. For anything an attacker could influence — signatures, certificates, password storage — use SHA-256 or better. Where a choice exists, MD5 and SHA-1 should be treated as legacy compatibility only.",
        },
      ],
    },
  },
  "ip-lookup": {
    en: {
      title: "IP Address Lookup with ISP and Location",
      description: "Look up any public IP address: country, city, ISP, organisation, AS number and coordinates. Understand what each field proves — and what it does not.",
      headings: [
        {
          h: "What the AS number tells you that the city name does not",
          p: [
            "The autonomous system number identifies the network that actually carries the address: a broadband provider, a mobile carrier, a hosting company, a university. Two addresses that both geolocate to the same city can sit on completely unrelated networks, and only the AS number separates them. That is why support and fraud teams route on the AS number while marketing pages quote the city.",
            "It also explains a result that looks wrong at first glance. If the AS belongs to a datacentre provider, the visitor is very likely on a VPN, a proxy, a corporate gateway or a crawler — ordinary home traffic almost never originates inside a hosting range. The country flag can be correct and the visitor can still be somewhere else entirely.",
            "Mobile networks add a second layer. Carriers aggregate subscribers behind carrier-grade NAT, so one public address is shared by thousands of phones and the location attached to it is the regional gateway, not the handset. Treat a mobile AS number as 'somewhere in this region', never as an address.",
          ],
        },
        {
          h: "How far geo-IP accuracy goes, and where it stops being evidence",
          p: [
            "Country-level results are reliable, region is usually right, and city is a best guess centred on the provider's hub — often tens of kilometres from the device and sometimes in a neighbouring governorate. The latitude and longitude fields come from the same estimate, so they inherit the same error; a pin on a map is not a location.",
            "No browser sensor is involved. The tool sends the address to a public database and reads back what the provider has registered for that block, which means the answer is only as current as the registry. Addresses reassigned recently can still carry the previous owner's details.",
            "That defines the honest uses: localising currency and language, routing a support ticket to the right desk, spotting a login that is impossible for the account's usual network, or separating human traffic from a scraper. It does not identify a person, and it cannot stand in for subscriber records — those sit with the ISP and require a legal request. Blocking an entire city because of one abusive address is the mistake this limitation invites.",
          ],
        },
      ],
      faqs: [
        {
          question: "Why does my own IP show a city I do not live in?",
          answer: "Because the database maps the address block to the provider's regional hub rather than to the device. Home connections are pooled at a gateway, so the recorded city can be the nearest large town or the capital.",
        },
        {
          question: "What is carrier-grade NAT, and why does it matter here?",
          answer: "Mobile and some fibre carriers put many subscribers behind one public address to save address space. A lookup then describes the shared address and its gateway, not the individual phone, so one result can represent thousands of users.",
        },
        {
          question: "Can a lookup find the exact street address behind an IP?",
          answer: "No. The public databases stop at a city-level estimate derived from the network's registration. The subscriber details behind an address are held by the provider and are released only through a legal request.",
        },
      ],
    },
  },
  "image-resizer": {
    en: {
      title: "Image Resizer for Web and Social Media",
      description: "Resize images to exact pixel dimensions free in your browser: the sizes social platforms and link previews expect, without stretching the subject.",
      headings: [
        {
          h: "Pixel sizes that fit the places an image is actually shown",
          p: [
            "Most platforms crop rather than scale, so the safe habit is to export at the size the slot expects. Link previews on Facebook, LinkedIn, WhatsApp and X read a 1200 by 630 image; an Instagram feed post is 1080 square, and the taller 1080 by 1350 for a four-by-five portrait; a YouTube thumbnail must be 1280 by 720; a post image on X works at 1600 by 900. Anything far larger is recompressed by the platform, which costs quality and gains nothing.",
            "Screens that render at two device pixels per CSS pixel need double resolution to look sharp. A banner that occupies 960 CSS pixels should be exported at 1920 so it stays crisp on a phone or a retina laptop, and the file is still small if the content is simple.",
            "A website hero is the one case where the answer depends on layout: 1920 wide covers most desktop containers at full width, and a second, smaller export for mobile saves bandwidth. Upload the size the page will display instead of letting the browser shrink a 6000-pixel photo on every visit.",
          ],
        },
        {
          h: "DPI is a print setting, not a property of the image",
          p: [
            "Changing an image from 72 to 300 DPI alters one number in the file's metadata and nothing else — the pixel count, and therefore the file size and the detail, stay exactly the same. What changes is the physical size the image would print at, because print size is pixels divided by DPI. A 1181 by 1772 pixel file prints at ten by fifteen centimetres at 300 DPI; set the same file to 72 DPI and it prints at roughly forty-two by sixty-two centimetres, with no extra detail.",
            "That is why a print shop asking for 300 DPI is really asking for enough pixels at the size you want. If you need a twenty by thirty centimetre print at 300 DPI, you need about 2362 by 3543 pixels, and no metadata edit will invent them.",
            "Downscaling is safe: pixels are discarded and the result is clean. Upscaling interpolates, so edges soften and text gains a halo — sharpening improves how it reads on screen but does not restore detail that was never captured. For the same reason, resize first and compress second: one resize followed by one compression keeps far more quality than compressing an oversized file and then shrinking it.",
          ],
        },
      ],
      faqs: [
        {
          question: "Does changing the DPI setting make the file smaller?",
          answer: "No. DPI is metadata that tells a printer how densely to lay the pixels out; the pixel dimensions, and therefore the file size, do not change. To reduce size, reduce the pixel dimensions or the compression quality.",
        },
        {
          question: "Why does a photo look soft after I enlarge it?",
          answer: "Enlarging invents pixels by interpolation, so edges and fine texture are averaged rather than recovered. Sharpening makes the result look crisper on screen but cannot restore detail the original never contained.",
        },
        {
          question: "What size should I export for a website banner?",
          answer: "Export at the CSS width the layout uses, doubled for high-density screens — for example 1920 pixels for a banner that spans 960 CSS pixels — and let the browser scale down rather than up.",
        },
      ],
    },
  },
  "signature-maker": {
    en: {
      "title": "Signature Maker — Draw, Type and Save as PNG",
      "description": "Create a signature by drawing with a mouse or finger, or by typing in a script font, then download it as a transparent PNG for forms and PDFs in seconds.",
      "headings": [
        {
          "h": "Turning a signature from paper into a clean transparent file",
          "p": [
            "A signature that already exists on paper can be reused digitally, but the scan has to be prepared first. Sign on unlined white paper with a dark pen, photograph it straight on with even light — a phone camera is enough — and crop tight to the strokes. If the paper comes out grey, open the image in any editor and raise the contrast, or move the white point, until the paper reads pure white and the ink stays black.",
            "Then remove the paper. Editors that support layers can turn the white into transparency with a colour-range selection, or by setting the layer to multiply, which keeps dark strokes and drops light pixels. Save as PNG and never as JPG: JPEG has no alpha channel, so a transparent background becomes white, or worse, a blocky grey fringe around every stroke.",
            "Check the result over a coloured square before trusting it. A scan cleaned with a hard threshold loses the taper of the pen and looks printed, while a soft threshold leaves a pale halo. A slight feather at the edge is what makes a pasted signature look drawn rather than stamped, so accept it — then shrink the image to the size it will actually appear at, because a large signature pasted small keeps a fine halo that the viewer antialiases into a grey box."
          ]
        },
        {
          "h": "Where an image signature is accepted, and where it is not",
          "p": [
            "In most countries a signature image is legally a signature only if the parties agreed to sign electronically and the process can be shown to be attributable and tamper-evident. A pasted PNG proves none of that on its own — it is a picture, and any picture can be copied. That is why banks, courts and registries usually demand either a wet-ink original or a signature created inside a qualified e-signature service that records identity, time and a document hash.",
            "The practical split is by consequence. Internal forms, delivery notes, quotations, tenancy check-in sheets, consent slips and school letters are normally fine with an image, and a drawn signature there saves the paper round trip. Contracts with a financial effect, government filings, powers of attorney and anything a notary touches are not: use the platform the counterparty accepts — DocuSign, Adobe Sign or a national trust service — and keep the audit trail that comes with it.",
            "One habit makes an image signature safer in the grey zone: never send the PNG alone on a blank sheet. Put it on the finished PDF or form so that the signed text and the signature travel together, keep a copy of the file you sent, and state in the covering message which document was signed and on what date. That record settles a later disagreement far more often than the shape of the strokes does."
          ]
        }
      ],
      "faqs": [
        {
          "question": "Why does my scanned signature look grey instead of transparent?",
          "answer": "Because the scan kept the paper as a near-white background, and a JPG cannot store transparency at all. Re-save as PNG after removing the white: select the paper colour with a small tolerance, delete it, and check the edge over a dark background before using it."
        },
        {
          "question": "Should I use the drawn mode or the typed mode?",
          "answer": "Drawn looks like your own hand and is the better choice for anything personal. Typed script fonts are consistent and legible at small sizes, which suits forms that will be printed at low resolution or read by a machine — but they are obviously a font, so use them where speed matters more than resemblance."
        },
        {
          "question": "How large should the signature image be?",
          "answer": "Export at roughly twice the size it will appear on the page and let the document scale it down. A very large image embedded small keeps a visible halo, while a small image enlarged looks pixelated — both are more noticeable than a slightly imperfect cutout."
        }
      ]
    },
  },
  "pdf-compressor": {
    en: {
      "title": "PDF Compressor — Reduce PDF File Size",
      "description": "Re-save a PDF with object streams to drop duplicated structure, and learn what actually shrinks a heavy file — images, not text — before you upload it.",
      "headings": [
        {
          "h": "What actually takes up space inside a PDF",
          "p": [
            "A PDF is a container, and its weight comes from three places: images, embedded fonts, and the objects that describe the pages. Images usually dominate. A single scanned A4 page stored at 300 dpi as an uncompressed colour image can be several megabytes, while the same page as a 150 dpi JPEG is a few hundred kilobytes — and in both cases the words on it are pixels, not text.",
            "Fonts are the second weight. Each embedded subset can add tens to hundreds of kilobytes, and a document assembled from several sources often carries the same font several times. Objects are the third: revision history, unused resources, thumbnails and duplicated content streams that editors leave behind when they save.",
            "That ordering explains why results vary so much from file to file. Re-saving with object streams removes the third category, and can merge the second, which is why a text-heavy PDF built in one tool sometimes drops noticeably — while a scanned PDF barely moves, because nothing was removed. Its weight was never in the structure."
          ]
        },
        {
          "h": "Getting a heavy scan under an upload limit",
          "p": [
            "When a portal refuses a file over 5 or 10 MB, the usable lever is the images. Re-encode them at a lower resolution rather than re-saving the file: 150 dpi is enough for reading on screen and for most ordinary printing of text, 200 dpi is a sensible floor for a document that will be scanned again or read by OCR, and 300 dpi belongs to archives and print masters.",
            "If no installed tool re-encodes images, there are free paths that need no account. Ghostscript on the command line with a preset such as ebook (150 dpi, JPEG) or screen (72 dpi) does the job, and so does a print-to-PDF round trip from any viewer through a virtual printer. Both resample the images, which is exactly what an object re-save does not do.",
            "Try the cheap options in order and check the result each time. Delete pages you do not need, remove attachments and embedded files, flatten any form fields you have already filled in, then compress. Every step is reversible on a copy, and a thirty-second look at the text on page one tells you whether the quality survived."
          ]
        }
      ],
      "faqs": [
        {
          "question": "Why is my scanned PDF still 8 MB after compressing?",
          "answer": "Because the weight sits in the page images and this tool re-saves the file structure without re-encoding them. To shrink a scan you have to lower the image resolution — 150 dpi is normally enough for reading — with a tool that resamples images, or by printing the document to a PDF virtual printer."
        },
        {
          "question": "Does compressing make the text blurry or unsearchable?",
          "answer": "Text stored as text is untouched: glyphs and font subsets are copied as they are, so the document stays searchable and selectable. Only an image-based document, where the words are pixels, changes — and there the quality loss comes from resampling the image, not from the re-save."
        },
        {
          "question": "What is better for email, a smaller PDF or a ZIP file?",
          "answer": "A smaller PDF, because the recipient opens it without another step and mail filters treat archives with suspicion. If the file is still too large, split it into two documents or send a download link from a storage service instead of zipping a 20 MB scan."
        }
      ]
    },
  },
  "umrah-calculator": {
    en: {
      "title": "Umrah Calculator — Cost per Person and Family",
      "description": "Estimate the full cost of Umrah — visa, flights, hotel nights by distance from the Haram, transport between the cities and daily spending — before booking.",
      "headings": [
        {
          "h": "Which parts of an Umrah budget are fixed and which move",
          "p": [
            "Four lines make up almost every Umrah quote: the visa, the flight, the hotel, and transport between Jeddah, Makkah and Madinah. The visa is the most predictable — a flat fee per pilgrim set by the Saudi authorities, plus insurance and processing — and it does not change with the season. The flight is the most volatile: the same route can differ by a factor of two between a midweek departure in a quiet month and the last ten nights of Ramadan.",
            "Accommodation is where quotes diverge most, because the nightly rate is not the whole story. A hotel two hundred metres from the Haram and one reached by a ten-minute shuttle can differ by a multiple, and the shuttle adds waiting time that eats into a short trip. Price that difference per night rather than per trip: over three nights the cheaper option saves little, over ten nights it can pay for the flights.",
            "Transport is the line people forget. A private car from Jeddah to Makkah, the Haramain train between the two holy cities and a taxi back to the airport are three separate charges, and none of them scale with the number of nights. Add food, a SIM or roaming, then a margin for gifts and for the prices that climb in the last week before departure."
          ]
        },
        {
          "h": "Splitting a family budget and checking a package",
          "p": [
            "Multiply by heads, but not for every line. The visa is per pilgrim, the flight is per seat, food is per person per day — accommodation, however, is per room. Two adults and two children usually need one room with extra beds rather than two rooms, which halves the accommodation line and changes the whole comparison between a package and a self-booked trip.",
            "When a package quote arrives, decompose it before judging it. Ask for the hotel name and its walking distance, the number of nights in each city, whether transfers and meals are included, and what the visa fee is inside the total. A quote that looks twenty percent cheaper often drops the Madinah nights or moves the hotel across the ring road; once the lines are visible the two offers usually converge.",
            "Keep the numbers in one currency while comparing. Agencies quote in your local currency, hotels in riyals, airlines in the currency of the departure country, and the rate your card actually gives differs from the published one by a few percent. Convert everything at the rate your bank shows and add the foreign-transaction fee — on a family trip that fee alone can exceed the price gap between two hotels."
          ]
        }
      ],
      "faqs": [
        {
          "question": "Does the calculator include the visa fee for children?",
          "answer": "The visa line is charged per pilgrim, so add every traveller, including infants, unless the operator says otherwise. Children are sometimes charged a reduced fee by a particular agent, but that is a commercial discount rather than a rule — enter the figure your own quote states."
        },
        {
          "question": "How many nights do people usually spend in Makkah and Madinah?",
          "answer": "A common short trip is three nights in Makkah and two in Madinah, which covers the rituals and a visit to the Prophet's Mosque without rushing. A longer stay adds nights rather than new categories of cost, which is why the per-night hotel figure matters more than the total once the trip passes a week."
        },
        {
          "question": "Why is a package cheaper than the sum of its parts?",
          "answer": "Because it bundles a group flight rate, a contracted hotel rate and a shared transfer, and it often shortens the Madinah stay. Compare the same nights, the same walking distance and the same inclusions before treating the gap as a saving."
        }
      ]
    },
  },
  "lorem-ipsum": {
    en: {
      "title": "English Lorem Ipsum Generator for Mockups",
      "description": "Generate English Lorem Ipsum paragraphs for mockups and prototypes, and see how much filler text a layout really needs before the real copy replaces it.",
      "headings": [
        {
          "h": "What the Lorem Ipsum words actually are",
          "p": [
            "The text is a scrambled fragment of Cicero's De Finibus Bonorum et Malorum, written in 45 BC — the opening lines of a passage on pleasure and pain as the ends of good and evil. Printers took the first words, shuffled sentences and dropped chunks, and by the 1960s the result was circulating as standard type-specimen filler.",
            "It survived because it is deliberately unreadable as content and perfectly readable as shape. Word lengths, letter frequencies and sentence rhythm resemble English closely enough to fill a column realistically, so a designer can see whether a heading wraps, whether a paragraph leaves an orphan of three words, and whether the type size works — without being distracted by meaning.",
            "The opening words are not a sentence and do not need a translation. A handful of them are real Latin — consectetur, adipiscing, tempor, labore — and the rest are chopped fragments whose endings follow Latin patterns rather than Latin grammar. That is also why a generator can extend the text indefinitely without anything repeating visibly."
          ]
        },
        {
          "h": "Choosing the right amount of filler for a mockup",
          "p": [
            "The commonest mistake is generating too little. A design reviewed with three short paragraphs hides the failure that matters: what happens at paragraph twelve, when the column has to scroll and a long word has to hyphenate. Generate at least twice the volume the finished page will hold, then delete the overflow — the layout is being tested, not the copy.",
            "Vary the units. Paragraphs of five or six lines test line-height and margins, single sentences test headings and captions, and a run of very short paragraphs exposes spacing bugs that one solid block of text conceals. If the design will hold content of known length — product descriptions, legal clauses, table cells — measure a real sample and match its character count instead of picking an arbitrary number of paragraphs.",
            "Then replace it, and replace it early. Filler survives into production far more often than anyone admits: a page shipped with Lorem ipsum in a meta description, in an alt attribute or in a form placeholder tells the visitor the site was never finished. One search for the word ipsum in the source before launch catches every leftover."
          ]
        }
      ],
      "faqs": [
        {
          "question": "Is Lorem Ipsum copyrighted, or does it need attribution?",
          "answer": "Neither. The source text is more than two thousand years old and the scrambled version has been a printing convention in the public domain since the 1960s, so you can use the output in mockups, templates and client presentations without credit."
        },
        {
          "question": "Can I leave the generated text on a live website?",
          "answer": "Better not. Search engines treat placeholder prose as thin content, and readers lose trust in a page that opens with Latin. Use it for layout only, and replace it before the page is published or indexed."
        },
        {
          "question": "How much filler does a full landing page need?",
          "answer": "Between 600 and 1,200 words is a realistic stand-in for a marketing page with several sections, and more if the design has a long scroll or a testimonial block. Generate a surplus, check the longest plausible copy against the layout, then discard the rest."
        }
      ]
    },
  },
  "mosquito-repellent": {
    en: {
      "title": "Mosquito Repellent Sound — What It Does",
      "description": "Play high-frequency mosquito repellent audio in the browser, and read what controlled trials say about ultrasonic devices before relying on one at night.",
      "headings": [
        {
          "h": "What the studies say about ultrasonic repellents",
          "p": [
            "Ultrasonic mosquito repellents have been tested repeatedly, and the results are consistent: electronic devices that emit high-frequency sound do not reduce bites in field trials. Reviews of the published trials, across several countries, found no protective effect against the mosquitoes that bite people, and some devices attracted more of them than no device at all. The theory they were built on — that the tone imitates a male mosquito and drives away females about to feed — has not held up.",
            "The plausible reason is that mosquito hearing is tuned to a narrow band used for mate recognition, and the response is short-lived: a female approaching a host ignores sound once the host's carbon dioxide and warmth are close. Public-health guidance therefore does not list ultrasound among recommended protections, and ranks it below nets, screening and repellents with proven active ingredients.",
            "None of that makes a tone generator useless — it is a sound file, it runs offline, and it costs nothing. It just is not a barrier, and a page claiming it protects a sleeping child would be misleading. Treat it as an experiment, and keep a real protection layer in place for anyone vulnerable to bites."
          ]
        },
        {
          "h": "What actually keeps mosquitoes off at night",
          "p": [
            "The evidence-backed stack is unglamorous and effective. Physical barriers come first: window screens without gaps, a net over the bed, and air movement from a fan, because weak-flying mosquitoes avoid a draught. Standing water is the other half — a saucer under a plant, a bucket in the yard or a blocked gutter breeds a generation a week, and emptying it is the most durable single action available.",
            "On skin, the recommended actives are DEET (commonly 20 to 30 percent), picaridin at around 20 percent and, where available, PMD or oil of lemon eucalyptus. Concentration sets duration rather than strength — a 30 percent DEET product lasts longer than a 10 percent one, it does not repel better at the same dose. Reapply according to the label, and mind the order with sunscreen: sunscreen first, repellent after.",
            "Timing and clothing matter more than most people expect. The Anopheles mosquitoes that carry malaria feed mainly between dusk and dawn, while the Aedes behind dengue and chikungunya bite in daylight, so a night-time routine leaves the daytime gap open. Long sleeves, light colours and a screened sleeping space cover the hours a spray cannot."
          ]
        }
      ],
      "faqs": [
        {
          "question": "Can this tone damage my hearing or bother my pets?",
          "answer": "The tone sits in a range adults hear poorly but children and many animals detect clearly, so keep the volume low, never hold the speaker to an ear, and stop if anyone in the room is uncomfortable. Cats, dogs and rodents hear higher frequencies than we do and may find it aversive."
        },
        {
          "question": "Does playing it louder increase the repellent effect?",
          "answer": "No. Repellence from ultrasound has not been demonstrated at any volume in controlled trials, and the only thing a higher volume reliably changes is the risk of annoyance and hearing discomfort. Small speakers also distort a loud high tone into an audible buzz."
        },
        {
          "question": "What should I do if I get bitten anyway?",
          "answer": "Wash the area, avoid scratching, and use a cold compress for swelling; an over-the-counter antihistamine helps if the reaction is strong. Seek medical advice if fever, joint pain or a spreading rash appears after travelling in a malaria or dengue area, and mention where you have been."
        }
      ]
    },
  },
  "pdf-splitter": {
    en: {
      "title": "PDF Splitter — Extract or Divide Pages",
      "description": "Extract a page range from any PDF in your browser and save it as a new file — no upload, no account, and no change to the pages you decide to keep.",
      "headings": [
        {
          "h": "Dividing a long document at the right boundaries",
          "p": [
            "A split is only as good as where you cut it. Open the original, jump through the pages and note the first page of each section you want, because the tool takes a range rather than a list of headings. For a contract the boundary is usually the signature page, for a report the start of each chapter, for a scanned bundle the first page after a separator sheet. Writing the ranges down before touching the tool saves a second pass.",
            "Name the output files after the pages they contain, not after the tool or the date. A file called lease-pages-12-18.pdf tells a colleague what is inside; split-1.pdf does not, and after three splits nobody remembers which file holds the annex. If the split is a deliverable, keep the original name as a prefix so the parts sort next to the source.",
            "Split the smallest number of times that solves the problem. Each new file is a separate document that has to be sent, stored and later found, and a delivery split into six files invites a reply asking for one. When a single page is needed — a signed page, an invoice page, a specification sheet — extract exactly that page and leave the rest of the file untouched.",
          ],
        },
        {
          "h": "Bookmarks, forms and signatures after a split",
          "p": [
            "Splitting rebuilds the document around the pages you kept, so anything that lives outside those pages is dropped. The outline points at page destinations that may no longer exist, which is why viewers usually discard the entries entirely; a form field whose script sat on a removed page stops responding; document-level attachments and JavaScript travel with the parts that carried them.",
            "Digital signatures are the case to understand before splitting. A signature covers the bytes of the file it was applied to, so any change — including removing pages — invalidates it, and a careful viewer will open the result with a warning. If a signed document must stay verifiable, keep the original intact and send the whole file; if a page must be extracted anyway, say plainly that the copy is no longer signed instead of assuming the seal travels with the page.",
            "Text quality does not change, because pages are copied rather than re-rendered: the same fonts and images arrive at the same resolution. That matters when the alternative is printing a screenshot to PDF, which turns selectable text into pixels and often multiplies the file size.",
          ],
        },
      ],
      "faqs": [
        {
          "question": "Can I split a password-protected PDF?",
          "answer": "Usually not directly. A document protected by an owner password has to be decrypted before its pages can be rewritten, and a browser tool has no way to guess that password. Open the file in a reader that permits saving a copy without protection, save that copy, then split it."
        },
        {
          "question": "How do I get one file per page?",
          "answer": "Run the split once per page, or in blocks: divide the document into a few ten-page files first and then split each block further. Fewer operations means fewer chances to mislabel an output file, and each intermediate file is easier to name than forty separate pages."
        },
        {
          "question": "Do the page numbers printed on the document change?",
          "answer": "No. The numbers in the footer belong to the original file and stay as they were, so an extract that starts at page 12 still reads 12 on its first page. If the extract has to stand alone, add new numbering in a PDF editor or state the offset in the covering note."
        },
      ]
    },
  },
  "keyword-research": {
    en: {
      "title": "Keyword Research Tool — Find Search Terms",
      "description": "Find search terms worth targeting, read volume and difficulty together, and turn a keyword list into a page plan you can publish without guesswork.",
      "headings": [
        {
          "h": "Reading volume, difficulty and intent together",
          "p": [
            "Volume says how many people search a phrase in a month; difficulty estimates how hard the first page is to displace, usually by measuring the backlink strength of the pages already ranking. Neither number means much alone. A 30,000-volume term at a difficulty of 80 is a page a new domain will not rank for, while a 250-volume term at a difficulty of 5 can send a steady trickle of visitors who already know what they want.",
            "Intent decides whether that traffic is worth having. Informational queries such as how to merge PDFs want an explanation, commercial queries such as best PDF merger want a comparison, transactional queries such as merge PDF online want the tool itself, and navigational queries want one specific brand. A tool page should aim at the transactional and commercial forms; an article earns the link and funnels readers to the tool. Writing a tool page for an informational phrase wins visits that never press the button.",
            "The search results page is the cheapest validation available: run the query yourself and look at what ranks. If the first page is all listicles, a product page will struggle; if it is mostly tool interfaces, a long essay will. The page type already ranking is a strong hint about what the engine expects, and checking costs nothing before the writing starts.",
          ],
        },
        {
          "h": "From a keyword list to a page plan",
          "p": [
            "Group the list by intent rather than by wording. Split pdf, pdf splitter and split a pdf file are one page, not three; separate pages for near-identical phrases compete with each other and divide whatever authority the site has. One page carries one primary query, a handful of close variants in its headings and copy, and links out to neighbouring topics.",
            "Then map each group onto a URL that already exists. Adding a section to a page that already ranks is usually cheaper than publishing a new one: the page has history, links and crawl priority, and the new heading enters the index with them. Publish a new URL only when the intent is genuinely different — a calculator and an explainer are two pages, a calculator and a short note about it are one.",
            "Finally decide what to do with the queries you cannot serve. A phrase that fits another language, another tool or a support question belongs there — in an FAQ answer, a related-tools link, a blog post — not squeezed into the metadata of a page that does something else. A short honest list of what a page does not cover beats a title promising twelve things.",
          ],
        },
      ],
      "faqs": [
        {
          "question": "How many keywords should one page target?",
          "answer": "One primary query, plus the variants that mean the same thing. A page ranking for its primary phrase usually shows up for dozens of related ones as a side effect, which is fine — but every extra phrase you chase by name pulls the copy in a different direction and weakens the page it sits on."
        },
        {
          "question": "Do I need a paid tool to start?",
          "answer": "No. The phrase list can come from search suggestions, the questions people ask in forums, and your own site search log; volume and difficulty are the only parts a free workflow estimates badly. Judge candidates by reading the results page, and pay for numbers only when the list grows past what you can check by hand."
        },
        {
          "question": "How do I know a keyword is worth a whole page?",
          "answer": "When the pages ranking for it are the same shape as the page you would write, and when the phrase describes a job rather than a feature. Ten phrases with one intent make one page; ten phrases with ten intents make ten — and most lists contain far fewer intents than phrases."
        },
      ]
    },
  },
  "pdf-to-word": {
    en: {
      "title": "PDF to Word — Extract Editable Text",
      "description": "Pull the text out of a PDF and turn it into an editable document, with notes on why the layout breaks and how to rebuild paragraphs, lists and tables.",
      "headings": [
        {
          "h": "Why a PDF gives you fragments instead of paragraphs",
          "p": [
            "A PDF describes where each glyph sits on a page; it is not a text document with lines and paragraphs. Extraction reads those positions back in order, so the visual end of a line becomes a line break in the output even when the sentence continues, and a two-column layout can come out interleaved if the reading order is not what the extractor assumes.",
            "Headers, footers and page numbers are the other predictable annoyance: they repeat on every page and land in the middle of sentences once pages are joined. Tables are the hardest case, because the grid is drawn rather than declared — its cells are text at coordinates, so a simple table reconstructs cleanly while merged cells and wrapped headers do not.",
            "Scanned documents behave differently again. When the pages are images there is no text to position, so the extractor returns nothing or a scatter of characters. Those files need optical character recognition first, and its output carries its own errors, most visibly with small type, stamps and handwriting.",
          ],
        },
        {
          "h": "Turning the raw text into a document you can edit",
          "p": [
            "Paste as plain text first, then format. Importing extracted text with formatting preserved brings in a set of styles that fight every later edit, while unformatted text lets you apply one heading style and one body style and be finished. Fix the paragraph marks next: a single newline inside a sentence should become a space, and only the blank lines between paragraphs should remain.",
            "Rebuild tables instead of trusting them. Insert a table with the same number of columns and move the cells across, because a pasted grid usually arrives as tab-separated lines that reflow the moment the page width changes. Do the same for lists: strip the bullet characters and let the editor number them, or the indentation will differ on every machine that opens the file.",
            "Check mixed-direction text before sending anything. A document combining Arabic and English often loses the order of a phrase, or moves a full stop to the wrong end of a line, once the text leaves its original layout. Read the paragraphs that mix both languages and correct them by hand — a spell-checker will not flag a sentence whose words are reversed.",
          ],
        },
      ],
      "faqs": [
        {
          "question": "Why do my lines break in the middle of sentences?",
          "answer": "Because the PDF stores line positions, not paragraph structure, so every visual line becomes a line in the output. Replacing single line breaks with spaces inside paragraphs — and keeping the empty lines between them — restores the flow far faster than retyping."
        },
        {
          "question": "Does it work on scanned PDFs?",
          "answer": "Not directly. A scanned page is an image, so there is no text layer to read and the result is empty or garbled. Run the file through an OCR tool first, then treat the text as a draft that needs proofreading, since OCR reliably confuses similar letters and small punctuation."
        },
        {
          "question": "What happens to images and fonts?",
          "answer": "Neither is carried over — the extraction returns text. Images have to be exported from the PDF separately, and the fonts are replaced by whatever the word processor uses, so line breaks and page counts differ from the original even when every word is correct."
        },
      ]
    },
  },
  "pdf-merger": {
    en: {
      "title": "PDF Merger — Combine PDF Files in Order",
      "description": "Combine several PDFs into one file in the order you choose, then read how page size, bookmarks and duplicated fonts behave inside the merged result.",
      "headings": [
        {
          "h": "Page size and orientation when documents are combined",
          "p": [
            "Merging keeps every page at its original size, so a file assembled from A4 and US Letter pages prints with two different paper edges, and a landscape page inside a portrait document is either scaled down or shown sideways depending on the viewer. Decide before merging whether the result should be uniform — most business documents should be — and convert the odd pages first with a print-to-PDF at the target size.",
            "Margins are where a merge shows its seams. Each source carries its own text area, so a document with two-centimetre margins followed by one with one centimetre looks like two documents stapled together. If the merged file is going to be read as one thing, rebuild the section that differs rather than hoping the reader ignores the jump.",
            "Page numbering deserves the same attention. Numbers printed inside each source keep their original values, so a merged file that runs from 1 to 8 and then restarts at 1 confuses anyone who cites a page. Either renumber the sources before merging or add a continuous footer afterwards, in an editor that can stamp every page at once.",
          ],
        },
        {
          "h": "Checking the merged file before you send it",
          "p": [
            "Open the result and scroll it end to end, not the first page only. Merging is mechanical and rarely drops content, but the order is exactly what you submitted, so a file picked in the wrong sequence produces a document that is complete and wrong. Look at the join points: the last page of each source and the first page of the next.",
            "Then check the weight. Combining documents that embed the same font or the same scanned images can leave duplicate resources inside the file, so the merged size is sometimes noticeably larger than the sum of its parts. If the result has to travel by email, run it through a compressor once; if it must stay pristine, send a link instead of an attachment.",
            "Bookmarks and a short table of contents are what turn a stack of pages into a document. Add them after the merge, in a viewer or editor that can insert an outline, and name each entry the way a reader would search for it. A sixty-page merged file with no outline is navigated by scrolling; the same file with eight entries gets read.",
          ],
        },
      ],
      "faqs": [
        {
          "question": "Can I merge PDFs with different page sizes?",
          "answer": "Yes. Pages keep their own dimensions, so an A4 page stays A4 next to a Letter page. The file is valid and readable; it simply will not print as one even block, which is why converting the odd pages to a single size first is usually worth the extra minute."
        },
        {
          "question": "Why is the merged file bigger than the files I started with?",
          "answer": "Because the parts keep their own resources. When two sources embed the same font or the same logo, both copies stay in the combined file — nothing is deduplicated. Compressing the result removes some of that overhead, and re-saving it with object streams often shrinks it further."
        },
        {
          "question": "Can I merge, then remove pages from the result?",
          "answer": "Yes, but remove them after the merge in a PDF editor, or split the sources first and merge only the pages you want. Removing pages from a finished file leaves the bookmarks and the numbering out of step with the content, which is the sort of detail a recipient notices."
        },
      ]
    },
  },
  "markdown-editor": {
    en: {
      "title": "Markdown Editor — Live Preview and Export",
      "description": "Write Markdown with a live preview in your browser, check how it renders, and learn which syntax survives a copy into GitHub, Notion or a static site.",
      "headings": [
        {
          "h": "Which Markdown survives a copy into another tool",
          "p": [
            "Markdown looks like one language and behaves like several. CommonMark is the baseline, GitHub Flavored Markdown adds tables, task lists and autolinks, and some sites extend it again with footnotes, definition lists or custom containers. A document written for GitHub usually pastes cleanly into a static site generator, but a table or checklist pasted into a renderer that speaks only CommonMark arrives as plain text with pipes in it.",
            "Line breaks are the most common surprise. In strict Markdown a single newline does not end a paragraph — two are needed — and many renderers want two trailing spaces or a backslash to force a break inside one. If the break matters in the target, write it explicitly instead of trusting the preview, which may be configured differently from the site that eventually publishes the text.",
            "When the destination refuses the syntax, HTML is the escape hatch: nearly every Markdown renderer passes raw HTML through, so a small table or a details block written as tags works where the extended syntax does not. Keep those islands small — a document that is half HTML is no longer easier to edit than HTML.",
          ],
        },
        {
          "h": "Writing READMEs and technical notes quickly",
          "p": [
            "Start with the structure, not the prose: one H1 carrying the project name, then sections in the order a stranger needs them — what it does, how to install it, how to run it, how to configure it, how to get help. Heading levels should descend one at a time; jumping from H1 to H3 breaks the outline in every tool that builds a sidebar from it, including on-site tables of contents.",
            "Fenced code blocks with a language tag get syntax highlighting for free and stay searchable, which indented blocks do not: four spaces of indentation is also how nested lists work, so an indented block inside a list is ambiguous and renders differently across parsers. Use fences, put the language after the opening backticks, and keep commands copy-pasteable — no prompt symbol, no captured output.",
            "For static site generators, front matter decides more than the body does. Title, description, date and a draft flag sit between two lines of three dashes at the top of the file, and a missing description or a malformed date can silently drop the page from a build. After editing, check the built output rather than the preview: the preview shows what the editor thinks, the build shows what a reader receives.",
          ],
        },
      ],
      "faqs": [
        {
          "question": "Why does my table or checklist show up as plain text?",
          "answer": "The renderer supports a narrower dialect than the editor. Tables and task lists come from GitHub Flavored Markdown, and a parser implementing only CommonMark treats them as ordinary paragraphs. Either publish to a destination that supports them, or write the same content as a list or a small HTML block."
        },
        {
          "question": "How do I force a line break inside a paragraph?",
          "answer": "End the line with two spaces or a backslash, or insert a br tag. A single newline is normally treated as a space, which is why an address typed across four lines collapses onto one once rendered. Verify in the destination, because renderers differ on how strictly they apply the trailing-space rule."
        },
        {
          "question": "Can I paste HTML into the editor?",
          "answer": "Yes, and most renderers pass it through unchanged, so a small block of HTML is a legitimate fallback for anything Markdown cannot express. The catch is portability: HTML is not Markdown, so a later edit in a plain editor treats it as text and the preview may display the tags themselves."
        },
      ]
    },
  },
  "seo-audit": {
    en: {
      title: "SEO Audit: Check Any Page in Seconds",
      description: "Audit any page for free: title and description length, heading order, alt text, internal links, canonical and schema, then a prioritized fix list.",
      headings: [
        {
          h: "What the audit reads, and the order to fix what it finds",
          p: [
            "The audit fetches the URL you paste, parses the HTML the server returns, and grades the signals a crawler meets first: the title tag and its length, the meta description, the heading outline, how much text the page carries, images without alt text, internal and external links, the canonical tag, the robots meta tag, hreflang, and whether JSON-LD schema is present. Nothing is judged from how the page looks — a missing alt attribute or a second H1 is read out of the markup.",
            "Fix in this order: title, meta description, one H1 that names the topic, then content depth, then images and links. Those five decide whether the page can compete for its topic at all; schema, canonical and hreflang mostly affect how the page is displayed or indexed rather than whether it deserves the position. A flawless schema block will not rescue a page with nothing to say, so do not chase a 100/100 — get the first five right and re-run the audit to see the delta.",
          ],
        },
        {
          h: "Where the score misleads, and what one URL cannot see",
          p: [
            "A single-page audit sees one page, not a site. Duplicate titles spread across forty pages, a category page that links nowhere, fifty thin tool pages — none of that appears in a one-URL report. Audit the templates you actually use: the homepage, one tool page, one blog post, one category page, one legal page. If a defect repeats across those five, it is a template problem, and fixing it once fixes every page built from it.",
            "Two red marks are usually false alarms. A client-rendered page can look empty to the fetcher because the text arrives by JavaScript after the first HTML response — a visitor sees a full page while the report counts almost no words. And a deliberately long title, or a 200-word privacy page, may be flagged as a defect when it is a decision. Read each mark and ask what a person actually sees, then fix the ones that are real.",
            "Ranking also depends on things no on-page check can measure: whether the page answers the query, how many other pages link to it, and how the site behaves on a phone over a weak connection. Use the audit to clear obstacles, not to predict position.",
          ],
        },
      ],
      faqs: [
        {
          question: "Does a high score mean the page will rank?",
          answer: "No. The score counts how many on-page boxes are ticked, not whether the page answers the search query or has earned links. A page can score 95 and sit on the fourth results page, and another can score 60 and rank well because it is exactly what the query asked for. Treat the number as a checklist, not a forecast.",
        },
        {
          question: "Why does my JavaScript-heavy page show almost no content?",
          answer: "The audit reads the HTML the server returns — the same first response a crawler gets. If the body text is injected after load, the word count stays low even though a visitor sees a complete page. Server-rendered or prerendered pages do not have this problem, which is why a prerendered page and a client-rendered one can score very differently with identical content.",
        },
        {
          question: "Can I audit a page behind a login?",
          answer: "No. The fetcher is anonymous, so a password wall or a bot check returns a login screen or a 403 and the audit grades that instead of your page. Export the page HTML and audit a public copy, or skip the protected area and audit the pages a search engine can actually reach.",
        },
      ],
    },
  },
  "typing-test": {
    en: {
      title: "Typing Speed Test — WPM and Accuracy",
      description: "Measure your typing speed in 60 seconds: words per minute, accuracy and error count, in English or Arabic, with no signup and nothing to install.",
      headings: [
        {
          h: "How words per minute is actually calculated",
          p: [
            "Nearly every typing test uses the five-character standard, and that is why a minute of typing is not a minute of writing words. One word equals five characters including spaces, so 300 characters in a minute reads as 60 WPM no matter how many real words those characters formed. Gross speed counts everything you produced; net speed subtracts the mistakes, and net is the figure that reflects usable output.",
            "A fixed sixty-second run measures burst speed, not the speed you would hold through a long report. Short runs swing too: one hesitation over an unusual word costs a couple of WPM, so the same typist can read 52 on one attempt and 61 on the next. Take three runs and use the middle one rather than the best, and change the passage between attempts — memorising the text inflates the score without making anyone faster at real work.",
          ],
        },
        {
          h: "What the accuracy figure is telling you",
          p: [
            "Accuracy is the share of keystrokes that matched the expected text, and it matters more than raw speed because a fast draft full of corrections is slower to finish than a slower clean one. Every error costs three times: the keystroke that produced it, the keystroke that removes it, and the pause where you notice it. A typist at 70 WPM and 97% accuracy usually delivers more finished text per hour than one at 85 WPM and 88%.",
            "The usual cause of a mid-80s score is not finger speed but rhythm — bursts of typing followed by a pause while the eyes hunt for the next word. Reading one word ahead of the fingers fixes more of that than drilling the keyboard. Switching between Arabic and English in the same session also depresses the score honestly: the two layouts put different characters under different fingers, and muscle memory does not transfer between them.",
            "Use the numbers to change one thing at a time. Repair accuracy first and let speed follow; typing clean text at 45 WPM and pushing it to 55 is a few weeks of short daily practice, whereas forcing speed while the error rate stays the same tends to plateau just above where you started.",
          ],
        },
      ],
      faqs: [
        {
          question: "Is there a standard good typing speed?",
          answer: "There is no official benchmark. As a practical guide: 40 WPM is roughly where typing stops being the bottleneck for ordinary office work, 60 to 70 WPM is comfortable for heavy email and documentation, and above 80 WPM is the range that benefits programming and transcription. Judge yourself against the work you actually do, not against a leaderboard.",
        },
        {
          question: "Why is my Arabic score lower than my English one?",
          answer: "Arabic and English layouts place different characters under different fingers, so a skill built on one does not transfer to the other. Arabic also joins letters, and the text is read right to left on the same physical keyboard. If you type mostly in one language, the other score will lag until you practise it on its own.",
        },
        {
          question: "Does the test measure real typing or only copying?",
          answer: "Copying, because that is what a timed test can measure. Real writing also involves composing sentences, revising drafts and switching to the mouse; those cost time the WPM figure never includes. Use the score to track progress, not to predict how long a document will take.",
        },
      ],
    },
  },
  "qr-reader": {
    en: {
      title: "QR Code Reader: Scan From Image or Camera",
      description: "Read any QR code from a photo, screenshot or your camera and see the decoded link or text before opening it. Runs in the browser, nothing to install.",
      headings: [
        {
          h: "Reading a code from an image versus from the live camera",
          p: [
            "Image mode is the one to use when the code is already on your device: a screenshot of a boarding pass, a photo of a poster, a code cropped out of a PDF invoice, or one a colleague sent in a chat. The decoder needs enough pixels for the modules — the small squares — to stay distinct, so a screenshot is almost always sharper than a photograph taken at an angle. If a photo refuses to decode, crop tightly to the code and try again before taking another picture.",
            "Camera mode reads continuously from the video stream, which suits a code printed on paper, a product label, or a screen you are not allowed to touch. Browsers grant camera access only over HTTPS and only after an explicit prompt; if nothing happens, the permission was probably blocked for the site — re-allow it from the address bar and reload. Give the lens a second to focus, because most failures here are motion blur rather than a damaged code.",
            "Both modes end the same way: the decoded payload is shown as text before anything opens, so a link can be read, copied or rejected instead of followed blindly.",
          ],
        },
        {
          h: "What a code can hold, and why the decoded text matters",
          p: [
            "A QR code is a container for text. Usually that text is a web address, but it can equally be a plain paragraph, a phone number in tel: form, an email address with a subject filled in, a Wi-Fi credential, or a vCard contact. Because the payload has no fixed type, the only honest advice is to read it first — the tool shows the raw string and you decide whether to open the link, dial the number or throw it away.",
            "The code itself cannot install anything; the risk lives at the destination. A printed sticker placed over a genuine code at a car park or on a restaurant table is the classic case, and the address hidden underneath is often a convincing lookalike of the real one. Reading the decoded URL before tapping is the whole defence, and it is the reason a reader that displays the payload beats a camera app that opens links directly.",
            "Generating codes works the same way in reverse: test the printed result with a reader before sending it to the printer, keep a generous blank margin around it, and do not shrink it below roughly two centimetres for a link that has to be read at arm's length.",
          ],
        },
      ],
      faqs: [
        {
          question: "Why does a QR code in a photo fail to decode?",
          answer: "Almost always image quality: too few pixels across the code, motion blur, glare on a glossy surface, or a steep camera angle. Crop tightly to the code, pick the sharpest frame, and retry. A code that still fails from a clean flat screenshot is usually physically damaged or partly covered.",
        },
        {
          question: "Does the image leave my device?",
          answer: "No. Decoding runs in the browser, so the photo or screenshot you select is read locally and never uploaded. Camera mode processes the video stream on the device as well, which is why the tool keeps working when the connection drops.",
        },
        {
          question: "Can a QR code contain a virus?",
          answer: "The code is only text and cannot execute anything by itself. What it can do is point at a malicious page, a premium-rate number, or a Wi-Fi network that captures your traffic. Reading the decoded content before acting on it is the check that actually protects you.",
        },
      ],
    },
  },
  "social-character-counter": {
    en: {
      title: "Character Counter for X, Instagram and TikTok",
      description: "Count characters for X, Instagram, TikTok, LinkedIn and YouTube as you type, with each platform limit shown live and a warning before a post is cut.",
      headings: [
        {
          h: "The limits that decide where a post gets cut",
          p: [
            "Every platform counts to a different ceiling, and those ceilings shape a post more than any style guide. X allows 280 characters on a standard account; Instagram and TikTok captions allow 2,200; a LinkedIn post allows 3,000; a YouTube title is cut at 100 characters and a description at 5,000. Writing once and pasting everywhere therefore needs a plan: write the long version first, then cut a 280-character opening that stands on its own, because that is the version most readers will see.",
            "Two rules catch people out. On X a link always counts as 23 characters regardless of its real length, so a long tracking URL does not eat the whole allowance — but the visible URL and the counted length then disagree, which makes a hand count unreliable. And a post that fits in the composer can still be truncated by a third-party client that has not caught up with the current limit.",
          ],
        },
        {
          h: "Cutting a post down without losing the point",
          p: [
            "The fastest trim is structural, not verbal. Move the detail into a reply or the first comment and keep the main post to the claim plus the reason to care. Replace a clause with a full stop, delete adverbs that merely repeat the verb, and turn a list of three into a list of two. Most drafts lose a fifth of their length that way without losing a single idea.",
            "Then check what survives the fold. The first line is the only one guaranteed to be visible in a feed, so it has to carry the point alone; hashtags and mentions belong at the end, where they can be dropped, not sprinkled through the sentence. If the post still will not fit, it is usually two posts — a short thread reads better than a paragraph squeezed under the limit.",
            "Keep a margin of about ten characters. Emoji, line breaks and a final link can push a post over between your count and the publish button, and some platforms count a wrapped link differently from the composer.",
          ],
        },
      ],
      faqs: [
        {
          question: "Does a link count as its full length?",
          answer: "On X, no: any URL counts as 23 characters whatever its real length, which is why the counter and the composer can disagree. Most other platforms count the characters as typed. When the number matters, paste the exact text you will publish instead of estimating it.",
        },
        {
          question: "Why does my counter disagree with the app's own?",
          answer: "Three common reasons: the platform counts emoji and some scripts differently, a URL is shortened or expanded at publish time, and the composer may add hidden characters such as a trailing space or an appended mention. Treat the platform's own warning as final, and keep a small margin so the difference never matters.",
        },
        {
          question: "Do line breaks count as characters?",
          answer: "Yes, every line break counts on all the major platforms, and consecutive breaks are counted one by one. They are cheap inside a 2,200-character caption and expensive in a 280-character post, where three breaks can cost you a word.",
        },
      ],
    },
  },
  "timezone-converter": {
    en: {
      title: "Time Zone Converter With DST Support",
      description: "Convert a time between any two time zones with daylight saving handled automatically, and see the date change when the offset crosses midnight in either city.",
      headings: [
        {
          h: "Planning a call without getting the day wrong",
          p: [
            "Mistakes in cross-zone scheduling are rarely about the hour and almost always about the date. Once the offset is large enough — nine, ten, twelve hours — the same moment falls on a different calendar day in the two cities, so a 09:00 Monday meeting in Tokyo is Sunday evening in New York. Convert the moment and read the date printed next to it before the invitation goes out.",
            "Half-hour and quarter-hour offsets are the second trap. India runs on UTC+5:30, Nepal on UTC+5:45, Iran on UTC+3:30 and parts of Australia on UTC+9:30, so the difference between two cities is not always a whole number of hours — and a calendar that only offers whole-hour offsets will be quietly thirty minutes wrong.",
            "Anchor the conversion on the city where the meeting is hardest to move. If one participant would be joining at 22:00 local time, that is the constraint; shifting the anchor to the majority's morning looks reasonable on paper and produces a call half the room attends reluctantly.",
          ],
        },
        {
          h: "Why the offset changes, and which meetings shift with it",
          p: [
            "An offset is not a property of a city, it is a property of a date. Most of Europe and North America move their clocks twice a year, several countries in the Gulf and East Asia never do, and the rules themselves change: Egypt reinstated daylight saving in 2023, Mexico dropped it in 2022, and Turkey has stayed on UTC+3 all year since 2016. A converter backed by the IANA time zone database follows those decisions; a hardcoded table does not.",
            "For a recurring meeting the consequence is precise. If both cities observe daylight saving but switch on dates a few weeks apart, the wall-clock time shifts during that gap — usually one or two weeks a year when a 15:00 call becomes 14:00 or 16:00 for one side. If only one city observes it, the difference changes by a full hour twice a year and then stays put. Put both transition dates in the calendar as reminders, and state the meeting in one reference zone so the intent survives the shift.",
            "For anything that must not drift — a release window, a market open, a flight connection — write the time in UTC and convert only for display. UTC has no daylight saving, so the reference never moves and only the local label does.",
          ],
        },
      ],
      faqs: [
        {
          question: "Does the converter handle daylight saving automatically?",
          answer: "Yes. Each zone is resolved to the rule in force on the date you convert, so a July meeting and a January one can have different offsets for the same pair of cities. The rules come from the IANA database shipped with your browser, so if a country changed its rules very recently, update the browser before relying on the result.",
        },
        {
          question: "Why is the difference 3.5 hours instead of 4?",
          answer: "Because not every zone sits on a whole-hour offset. India is UTC+5:30, Nepal UTC+5:45, Iran UTC+3:30 and parts of Australia UTC+9:30, so any difference involving them lands on the half or quarter hour. The converted time shows the minutes — 14:30 rather than 14:00.",
        },
        {
          question: "Which time should I write in an invitation?",
          answer: "Put the time in the calendar so each guest's client localises it, then write the UTC time in the description as the fixed reference. If you must write a local time in the body, name the city beside it — '15:00 Cairo (13:00 UTC)' — because a bare hour becomes ambiguous the moment daylight saving changes.",
        },
      ],
    },
  },
  "json-formatter": {
    en: {
      title: "JSON Formatter: Beautify, Validate and Minify",
      description: "Format, beautify and validate JSON in your browser with clear error positions. Debug API responses and webhook payloads without uploading your data.",
      headings: [
        {
          h: "Reading a JSON error message without guessing",
          p: [
            "Almost every JSON parse error comes down to a small set of punctuation mistakes, and the character offset in the message points at where the parser gave up rather than where the problem started. A trailing comma before a closing brace or bracket is the most common: JSON forbids it while JavaScript object literals allow it, so a block copied out of a .js file fails immediately. Single quotes around keys, unquoted property names and comments are the other frequent culprits — all three are conveniences JSON does not support at all.",
            "Invisible characters produce errors that look impossible to find. Text pasted from a word processor usually carries curly quotes instead of straight ones, sometimes a non-breaking space, and occasionally a byte-order mark at the start of the file. None of the three is valid in JSON and none is visible in an ordinary editor. When a document looks perfectly fine and still fails, bisect it instead of staring at it: delete everything except the first object, confirm that parses, then paste the remainder back in halves until the failing half is isolated.",
            "Duplicate keys are the opposite failure: strictly the spec asks for unique names, but most parsers accept repeats silently and keep the last value. A config file with two entries named timeout therefore behaves in a way nothing in the text announces. When a value is not the one you set, search for a repeated key before doubting the application.",
          ],
        },
        {
          h: "Using a formatter while debugging an API or a webhook",
          p: [
            "A response that arrives as one long line is hard to reason about, and pretty-printing it makes the structure obvious — which object holds which array, which field is nested two levels deeper than expected. Format both directions while debugging: the request body about to be sent and the response that came back. Type mismatches then become visible, such as an id returned as the string 42 while your code compares it to the number 42, or a boolean sent as the string false, which is truthy in JavaScript because it is non-empty.",
            "Webhook payloads deserve the same pass with two extra checks. Confirm the body is a single JSON document and not JSON Lines — some services send one object per line, and a whole-file parse fails on the second line even though every line is valid alone. Then look for envelope nesting such as data.payload.event.object, which appears when one integration passes along another's wrapper; payloads are also cut at a provider size limit, and a truncated body produces a parse error that has nothing to do with your own code.",
            "Remember that formatting is whitespace only, and that difference is real. If you verify a signature or hash a body, use the exact bytes received before any formatting, because the pretty version and the compact original hash to different values.",
          ],
        },
      ],
      faqs: [
        {
          question: "Why does my JSON fail when it looks correct?",
          answer: "Invisible characters, nine times out of ten. Text pasted from Word, Google Docs or a chat app carries curly quotes, non-breaking spaces or a zero-width character, and JSON accepts none of them. Retyping the first line by hand, or re-saving the file as plain UTF-8 without a byte-order mark, clears most of these cases.",
        },
        {
          question: "Does formatting change my data?",
          answer: "No. A formatter adds or removes whitespace between tokens; keys, values and their order stay as they were. Numbers keep their original text, so a very large integer is not rounded, and duplicate keys are not merged. Keep the original string if you need a byte-exact comparison.",
        },
        {
          question: "Can I paste a token or password into an online JSON formatter?",
          answer: "Treat any body containing an access token, API key or personal data as sensitive, because most such sites process the text on their own server. Strip or redact the credentials first and keep the full payload in your own editor.",
        },
      ],
    },
  },
  "pixel-converter": {
    en: {
      title: "Pixel Converter: px to cm, inches and points",
      description: "Convert pixels to centimetres, inches and points with a DPI-aware calculator. Set the DPI your print shop asked for and read the exact physical size.",
      headings: [
        {
          h: "Why a pixel count needs a DPI value to become a physical size",
          p: [
            "A pixel has no fixed physical size; it only acquires one once you say how many of them fit in an inch. That ratio is DPI, and PPI describes the same idea for screens: pixels = inches multiplied by DPI. At the web standard of 96 DPI an inch holds 96 pixels, so 300 px is 3.125 inches or about 7.94 cm. At 300 DPI — the usual requirement for a printed photograph — those same 300 px are one inch, or 2.54 cm. The identical number describes two very different physical sizes.",
            "This is why the DPI field is not decoration. Leaving it at the default is correct for screen layouts, where the CSS pixel is the unit that matters, and silently wrong for anything headed to print. Print shops quote their requirement in DPI because it states how much detail sits in each inch: around 300 for a photo held in the hand, 150 for a poster read from a metre away, 72 to 100 for a large banner, and often 600 for line art and small text that must stay crisp.",
            "Mind the direction of the conversion when resizing. Changing the DPI stored in a file does not add detail; it only changes the size at which the existing pixels are printed. Taking 96 DPI artwork and declaring 300 DPI makes the file claim a smaller physical size, not a sharper one. Real detail comes from more pixels, which means resampling the image or starting from a larger source.",
          ],
        },
        {
          h: "Choosing a working DPI for print, screens and merchandise",
          p: [
            "Pick the DPI from the final medium and work backwards. A business card, a photo print, a flyer read in the hand: 300 DPI. An A2 poster on a wall: 150 is normally enough because the viewer stands back. A vehicle wrap or a building banner: 72 to 100, and the design should be built at that resolution instead of enlarged from a smaller file. Screen work — websites, app mockups, social images — is measured in CSS pixels at 96 DPI, where the physical centimetres are irrelevant because nobody prints it.",
            "Textile printing is its own case, because fabric stretches and absorbs ink. A common starting point is 150 DPI at final print size for direct-to-garment work, with clean vector shapes wherever the supplier accepts them. Ask the printer for their figure before finalising anything: a file built at 300 DPI and downsampled loses nothing, while a 72 DPI file stretched to print size shows soft edges that cannot be repaired afterwards.",
            "Rounding drift is worth knowing about too. Converting centimetres to pixels at a fractional DPI and back can land one pixel off, which matters for a layout that has to tile exactly or a border that must be a specific millimetre width. For those cases design in pixels and let the printer convert once, at the end.",
          ],
        },
      ],
      faqs: [
        {
          question: "What DPI should I use for printing a photo?",
          answer: "300 DPI at the print size you ordered is the normal standard for a photograph viewed in the hand. If the file does not hold enough pixels for that, print smaller or accept a softer result — adding a DPI number to the metadata does not create detail that was never captured.",
        },
        {
          question: "Why do two screens show the same image at different sizes?",
          answer: "Because the CSS pixel is an abstract unit that the operating system scales. A phone with a high-density display fits several physical pixels into one CSS pixel, so an image 300 CSS pixels wide covers a different physical width than on an older monitor. The centimetre value at 96 DPI describes the layout, not the glass.",
        },
        {
          question: "Does converting pixels to centimetres change my image file?",
          answer: "No. The calculator converts numbers only; nothing is uploaded and no file is touched. If a file must carry a specific DPI, that value has to be written into its metadata by an image editor or an export setting.",
        },
      ],
    },
  },
  "seo-content-generator": {
    en: {
      title: "SEO Content Generator: Draft Keyword-Rich Copy",
      description: "Draft SEO content with AI — headings, intro and keyword-rich copy for your topic — then edit it into a page that ranks. Free, right in your browser.",
      headings: [
        {
          h: "Turning a generated draft into a page that can rank",
          p: [
            "A generated outline is a skeleton, not a finished page. It gives you the shape a searcher expects — what the thing is, how it works, what it costs, what goes wrong — and the quickest way to waste it is to publish it unchanged. Search engines have seen the generic version of every topic many times over. What survives is the page carrying something the model could not know: a price you actually paid, a document type that broke your own workflow, a screenshot of the exact error, a comparison of two tools you used for a month.",
            "Rewrite the headings into the questions people type. Overview and Introduction say nothing; how much does it cost in 2026, or why the export fails with a 403 error, match real queries and tell a reader they are in the right place. Then check that each heading is answered in the paragraph directly beneath it, in the first two sentences — a skimming reader gets the answer and a crawler gets a clean passage it can lift into a snippet.",
            "Internal linking is the part most drafts miss. Two to four links to related pages on the same site, placed where a reader would genuinely click next, help discovery more than any keyword variation. Anchor text should describe the destination, not repeat the phrase you hope to rank for.",
          ],
        },
        {
          h: "A pre-publish check for AI-assisted copy",
          p: [
            "Read the draft out loud, or have it read to you. The tells of unedited generated text are rhythm rather than vocabulary: every paragraph the same length, every sentence the same shape, transitions that announce themselves. Split one long sentence, delete an adverb, cut a sentence that only restates the previous one — that fixes most of it, and it takes less time than regenerating.",
            "Verify every factual claim before publishing: dates, prices, legal thresholds, product names and any percentage. A generated draft will confidently state a figure that was true nowhere. Delete the number or replace it with one you can point at a source for, because unverifiable precision is the fastest way to lose a reader's trust — and on a site carrying advertising, a policy problem too.",
            "Last, give the page what a draft cannot: a title under about 60 characters containing the actual query, a meta description of 145 to 160 characters written as a sentence rather than a keyword list, a single H1, descriptive alt text on images and a canonical URL. They are mechanical, they take five minutes, and they decide whether the rest of the work is ever seen.",
          ],
        },
      ],
      faqs: [
        {
          question: "Will Google penalise AI-written content?",
          answer: "Search guidance targets unhelpful content rather than the tool that produced it. A generated draft that has been edited, fact-checked and carries first-hand detail is treated like any other page. What gets filtered is the version with nothing original, which is what an unedited draft looks like at scale.",
        },
        {
          question: "How many keywords should one page target?",
          answer: "One primary intent plus the natural variations people use for it. A page trying to cover five unrelated queries answers none of them well; five focused pages, each linked from the others, serve the same traffic more reliably.",
        },
        {
          question: "Can I use the generated copy in Arabic or another language?",
          answer: "Yes, as a draft. Machine-translated marketing copy reads stilted, so have a native speaker revise the result, and keep examples, prices and regulations local to the market the page is written for instead of translating them literally.",
        },
      ],
    },
  },
  "text-case": {
    en: {
      title: "Text Case Converter: Upper, Lower, Title Case",
      description: "Change text to uppercase, lowercase, Title Case or sentence case in one click, then copy the result. A free converter for writers, editors and students.",
      headings: [
        {
          h: "The cases editors actually use, and what each is for",
          p: [
            "Sentence case capitalises the first word and any proper nouns: how to convert a PDF to Word. It is the default for body copy, for most modern headlines and for anything read in a list, because the eye recognises word shapes faster when they are not all capped. Title case capitalises most words: How to Convert a PDF to Word. Both are correct English; the choice is a style decision, and consistency within one page matters more than which one you pick.",
            "Uppercase suits labels, acronyms and short warnings — a button, a table header, a two-word tag. In running text it costs reading speed, because every word becomes a rectangle of the same height. Lowercase is for handles, email addresses, file names and URL slugs, where case is often significant rather than stylistic. In code, the useful pair is camelCase and snake_case, while URLs conventionally use kebab-case.",
            "Title case carries one rule that trips people up: short articles, coordinating conjunctions and prepositions stay lowercase — the, a, and, of, to, in — except when they are the first or last word of the title or follow a colon. Style guides disagree about the exact list, so when you write for a publication, follow its guide rather than a remembered rule.",
          ],
        },
        {
          h: "Where case conversion quietly breaks something",
          p: [
            "Case is data, not decoration, in several places. Paths on a Linux web server are case-sensitive, so Images/Logo.png and images/logo.png are two different resources and only one of them exists. File names behave the same way on Linux and on most servers, which is why a link that works on a Windows machine can return a 404 once uploaded. Email addresses are technically case-sensitive before the @, even though nearly every provider ignores the difference.",
            "Some languages have rules that defeat a naive converter. In Turkish the lowercase of I is the dotless ı and the uppercase of i is İ, so an English-oriented routine turns isim into ISIM instead of İSİM. In German ß becomes SS when uppercased, which changes the length of the word. Greek has its own subtleties with the final sigma. If your text is not English, read the result instead of trusting the button.",
            "Acronyms and brand names fight automatic title casing as well. SEO, PDF and iPhone come back as Seo, Pdf and Iphone from a converter that only knows general English capitalisation. Convert in the direction you need and patch those few exceptions by hand — a short list you will reuse, unlike the paragraph you just converted.",
          ],
        },
      ],
      faqs: [
        {
          question: "What is the difference between title case and sentence case?",
          answer: "Sentence case capitalises only the first word and proper nouns. Title case capitalises the main word in every word group and usually leaves short articles, conjunctions and prepositions lowercase unless they come first. Sentence case is the safer default on the web; title case is common in print headlines and book titles.",
        },
        {
          question: "Does changing case wipe my formatting?",
          answer: "No. Case conversion rewrites characters only: line breaks, punctuation and spacing stay as they were. If the result looks different after pasting into a word processor, that styling comes from the destination editor, not from the conversion.",
        },
        {
          question: "Why did an acronym or brand name come out wrong?",
          answer: "Converters apply general English rules, so SEO becomes Seo and iPhone becomes Iphone. There is no reliable automatic fix, because the correct form belongs to the name rather than to the language — correct those few words after converting.",
        },
      ],
    },
  },
  "whatsapp-link": {
    en: {
      title: "WhatsApp Link Generator With Pre-Filled Message",
      description: "Create a direct WhatsApp link with a pre-filled message and an international number, ready for a site, poster or QR code. Free, no signup needed.",
      headings: [
        {
          h: "How a wa.me link behaves on a phone and on a desktop",
          p: [
            "A link of the form wa.me/<number>?text=<message> is WhatsApp's own click-to-chat shortcut. The number must be in full international format with the country code, no plus sign, no spaces, no brackets and no leading zero: a UK mobile written as 07911 123456 becomes 447911123456. Opened on a phone with WhatsApp installed, the app takes over and the chat appears with the message already typed but not sent — the visitor still presses send, which is what keeps the exchange consensual.",
            "On a desktop the same link opens web.whatsapp.com and asks for a QR scan the first time, so one printed QR code in a shop window serves phone and laptop visitors alike. If WhatsApp is not installed, the page offers a download instead of dead-ending. Older api.whatsapp.com/send?phone= links still resolve, but wa.me is the shorter canonical form worth printing.",
            "The message needs URL encoding as soon as it contains more than letters. A line break becomes %0A, a space can be %20, and a raw ampersand truncates the message at that character. Emoji work but are multi-byte, so encode rather than paste unencoded text into a URL you assemble by hand. Keep it short as well: it arrives in an input box the recipient can edit or clear before sending.",
          ],
        },
        {
          h: "Using click-to-chat links without getting the number blocked",
          p: [
            "The rule that matters: link to a number that expects to hear from you. A pre-filled message does not create consent. WhatsApp treats unsolicited bulk messaging as abuse, and a number reported by several recipients is restricted quickly, usually with no warning and no appeal worth the wait. For a shop, a support line or a club, a public link is low risk because the visitor chose to write first. For an outbound campaign, use the official Business API with approved templates instead of a wa.me link.",
            "A few practical habits. Test the link from a device that does not have your own number saved, because the sender's phone sometimes opens the chat directly and hides a broken link. Show the number in international format in the visible text too, so someone reading a printed sheet can type it in. Keep one link per purpose — sales, support, delivery — each with its own opening message, so replies arrive already sorted.",
            "If you want to know which channel produced a conversation, put the marker inside the message text rather than in the URL. Visitors can edit the pre-filled text and WhatsApp discards tracking parameters anyway; a short prefix such as From the website survives the hand-off and is visible to whoever answers.",
          ],
        },
      ],
      faqs: [
        {
          question: "Should I include the plus sign or a leading zero in the number?",
          answer: "Neither. Use the country code followed by the number with no punctuation: 447911123456 rather than +44 7911 123456 or 07911123456. A leading zero is a national dialling prefix and points the link at a number that does not exist internationally.",
        },
        {
          question: "Why does my link open an empty chat?",
          answer: "The message parameter was dropped, usually because it was not URL-encoded or because the URL was copied from an editor that wrapped it across two lines. Encode the text, then open the link from a device that does not have the number saved to confirm the message arrives.",
        },
        {
          question: "Can I use a wa.me link to message many people at once?",
          answer: "No. Click-to-chat links exist for one conversation at a time, opened by the person who clicked. Sending the same link to a list, or automating it, is bulk messaging and risks a restriction on the number. Anything at scale belongs on the official WhatsApp Business API.",
        },
      ],
    },
  },

  "number-to-words": {
    "en": {
      "title": "Write Numbers in Words for Cheques",
      "description": "Turn any number into words for a cheque, invoice or contract. Type the amount in figures and copy the written form, with cents and large sums handled.",
      "headings": [
        {
          "h": "Writing an amount in words on a cheque without leaving a gap to alter",
          "p": [
            "Banks print two fields on the same cheque for one reason: the amount in words controls when the two disagree. That is why the written line is filled last, in the same pen, with no blank space between the last word and the edge of the field. A line that ends mid-field can be extended by anyone holding a pen, so keep the words tight and close the end with a stroke or the word only.",
            "Type the amount first, copy the words, then write both by hand if the cheque requires ink. For 1,450.75 write one thousand four hundred fifty and 75/100, or name the minor unit instead of the fraction if your bank prefers it. The currency name belongs after the words and before the fraction, and it should match the account currency exactly, since a mismatch is a common reason a cheque is returned rather than paid.",
            "If the numbers do not fit the line, start a new cheque. Squeezing an extra word into the margin is the one mistake that turns a payment into a dispute."
          ]
        },
        {
          "h": "Where the written form protects a document outside the bank",
          "p": [
            "The same device covers invoices, receipts, tenant agreements and salary letters, whenever a figure could be edited after signature. A receipt that spells out four thousand two hundred next to 4,200 cannot quietly become 14,200. The written amount does not make a contract valid on its own, but it removes the easiest kind of dispute: a claim that a digit was changed.",
            "In education the written form is the lesson itself. Reading a number aloud by place value, three hundred forty-two thousand, makes the comma structure visible in a way that the digits alone do not. That is also how automated phone systems and screen readers announce amounts, so producing the written form is a fast check that a figure will be read the way you intend.",
            "Keep the tool open beside the document while you fill it in. Retyping the amount in the tool takes a second and catches transposed digits, which is the error handwriting hides most effectively."
          ]
        }
      ],
      "faqs": [
        {
          "question": "What happens if the figures and the words on a cheque disagree?",
          "answer": "The amount written in words is treated as the intended amount, and the figures are read as the description. Many banks will still hold the item for verification rather than pay it, so a mismatch costs days. Rewrite the cheque instead of correcting it: an altered cheque is refused."
        },
        {
          "question": "How do I write cents, piastres or fils in the written amount?",
          "answer": "Write the major amount in words, then the minor units as a fraction of one hundred, for example and 50/100. Some banks accept the unit named in words, such as and fifty piastres, but the fraction form is the safer choice because it cannot be confused with the major unit."
        },
        {
          "question": "Can the tool handle millions, negative numbers and decimals?",
          "answer": "Yes. Type the full figure including separators and the tool groups it by place value up to billions, keeps the decimal part separate, and writes negative values with minus in words at the start. Very long inputs are grouped as millions or billions rather than read digit by digit, which is what keeps the output readable."
        }
      ]
    }
  },

  "silence-remover": {
    "en": {
      "title": "Remove Silence From Audio and Podcasts",
      "description": "Cut silent gaps out of podcasts, interviews and voice notes in your browser. Set a threshold, preview the waveform and export a tighter file for free.",
      "headings": [
        {
          "h": "Choosing a threshold that shortens the audio without eating speech",
          "p": [
            "A silence remover works on two numbers: how quiet counts as silence, and how long it has to last before it is cut. Raise the level too far and quiet consonants at the start of a word fall under it, so the edit clips the breath before the sentence and the speaker sounds clipped. Lower it too far and the room tone between paragraphs survives, which is where the time saving disappears.",
            "Start from a thirty-second sample that contains one normal pause, one long pause and one sentence spoken quietly. Cut only pauses longer than roughly 400 to 600 milliseconds, and leave about 150 milliseconds of room on each side of the speech. That padding is what keeps the rhythm natural; cutting flush against the waveform is what makes an edit sound mechanical.",
            "Judge the result by listening to two joins, not by the total duration. A file that is thirty seconds shorter and still sounds like one continuous take is a success; a file that is forty seconds shorter with audible snaps at every join is not."
          ]
        },
        {
          "h": "What to fix before cutting, so the detection has something clean to measure",
          "p": [
            "Detection reads the noise floor, so a recording with a fan hum or a buzz gives a false reading. Reduce steady noise first, then cut silence: once the hum is gone the quiet sections really are quiet and the threshold behaves predictably. Doing it the other way round usually leaves the tool cutting inside a hum that never drops below the threshold.",
            "Leave loudness and compression for last. Compressing before the cut raises the noise floor between words and shrinks the gap the detector can see; compressing afterwards also gives a more even result, because the compressor no longer reacts to silence that is about to be removed. Export at the same sample rate as the source, and keep the original file untouched until you have listened to the whole export once.",
            "Keep one version with the pauses intact for anything that will be transcribed or captioned. Cutting the silence first is fine for publishing, but a transcript aligned to the cut file no longer matches the original timing."
          ]
        }
      ],
      "faqs": [
        {
          "question": "Will removing pauses make the speaker sound rushed?",
          "answer": "Only if the padding is removed as well. Keep roughly 150 milliseconds of audio around each cut and leave pauses between sentences that are shorter than your minimum duration, and the speech keeps its natural rhythm while the dead air between paragraphs goes away."
        },
        {
          "question": "Should I remove noise before or after cutting silence?",
          "answer": "Do noise reduction first and silence removal second. The detector compares each section against the noise floor, so a hum or a fan makes quiet parts look loud and the cut misses them. Once the noise is reduced, the silent sections measure as silent and the threshold works as expected."
        },
        {
          "question": "Does cutting silence change the pitch or speed of the speech?",
          "answer": "No. The tool removes whole segments rather than speeding anything up, so the remaining audio plays at its original pitch and tempo. That is also why the joins matter: nothing is stretched to hide the gap, which is why a little padding around each cut is worth keeping."
        }
      ]
    }
  },

  "youtube-thumbnail-downloader": {
    "en": {
      "title": "YouTube Thumbnail Downloader: HD and 4K",
      "description": "Get the full-size thumbnail from any YouTube video, Short or live stream. Paste the link, pick HD or maximum resolution and save the image to your device.",
      "headings": [
        {
          "h": "Reading the video ID out of every YouTube link shape",
          "p": [
            "Every YouTube thumbnail is addressed by the video ID: eleven characters that identify the upload, not the page. The link you copy can look like youtu.be/ID, youtube.com/watch?v=ID, youtube.com/shorts/ID, youtube.com/embed/ID or a live URL, and all of them resolve to the same image. The tool reads the ID from any of those forms, so a link copied from the mobile share sheet works the same as one copied from the address bar.",
            "What does not work is a channel URL or a playlist URL. A channel page has no video of its own, and a playlist link carries a list parameter rather than a single ID, so there is nothing to fetch. Open the video itself and share that link instead.",
            "If a link contains both v= and list=, the video parameter is the one that matters and the playlist is ignored, which is why a link copied while watching inside a playlist still returns the right thumbnail."
          ]
        },
        {
          "h": "Building a reference folder of thumbnails for design work",
          "p": [
            "The useful habit is comparison, not collection. Pick ten videos in your niche that clearly earn clicks, save their thumbnails into one folder, then look at them side by side: how much of the frame the face fills, whether the text is three words or eight, how strong the colour contrast is against the YouTube interface. Patterns show up quickly and they are more reliable than any advice about what a thumbnail should look like.",
            "Name the files after the video ID or the topic, not image1, image2. A folder of numbered images becomes useless within a week, while a folder that says which video each image came from lets you go back and check the title and view count next to it.",
            "Use the downloaded images as a reference for your own design. Re-uploading someone else's thumbnail as your own is a copyright problem and, more practically, it tells viewers nothing about your video. The resolution matters here too: save the largest version available so the crop and the typography can actually be inspected."
          ]
        }
      ],
      "faqs": [
        {
          "question": "Why is the maximum resolution option missing for some videos?",
          "answer": "Not every upload has a maximum-resolution thumbnail. When the creator uploaded a smaller image, or the video is old, YouTube only stores the standard sizes. In that case the tool falls back to the largest image that exists, usually 480 by 360, rather than returning an error."
        },
        {
          "question": "The thumbnail I downloaded is the old one, how do I get the new image?",
          "answer": "YouTube keeps the same image address when a creator replaces a thumbnail, so your browser or the CDN can serve the copy it already has cached. Re-run the link with a fresh request after a short wait, or open it in a private window, and the current image appears."
        },
        {
          "question": "Can I use a downloaded thumbnail in my own video or article?",
          "answer": "The image belongs to the channel that uploaded it. Saving it for reference, critique or a round-up with credit is one thing; publishing it as your own artwork or as your video's thumbnail is a copyright problem. Treat the download as research material, not as an asset."
        }
      ]
    }
  },

  "uuid-generator": {
    "en": {
      "title": "UUID Generator: Random v4 and v7 IDs",
      "description": "Generate UUID v4 and time-ordered v7 identifiers in batches, copy them as plain text or a list, and use them for database keys, request IDs and test fixtures.",
      "headings": [
        {
          "h": "Why a random identifier still needs a unique index",
          "p": [
            "A version 4 UUID carries 122 random bits. The chance of two of them matching by accident is small enough that no realistic application will see it, but small is not zero, and a duplicate key that arrives once in production is far more expensive than the constraint that would have rejected it. Keep the unique index on the column and let the database be the final arbiter.",
            "The same numbers explain the birthday bound: collisions become likely once the number of stored values approaches the square root of the space, not the space itself. With 122 bits that is an astronomically large count, which is exactly why UUIDv4 is safe for identifiers generated on independent machines with no coordination.",
            "Where the risk actually lives is not the random generator but the copying: a truncated ID pasted from a log, a column sized for 32 characters that silently drops the hyphens, or a template that reuses a seed value. Those produce duplicates every time, and no amount of randomness in the generator prevents them."
          ]
        },
        {
          "h": "When a random identifier is the wrong choice",
          "p": [
            "Random keys scatter inserts across the whole index, which is fine at small scale and painful at large scale: every insert touches a different page of the B-tree and the write cache stops helping. A time-ordered identifier such as UUIDv7 keeps the prefix increasing, so new rows land next to each other while staying globally unique. That is why v7 is the better default for a primary key and v4 remains the better default for anything handed to a client.",
            "Do not treat an identifier as a secret. A v4 UUID is hard to guess, which makes it acceptable in a URL that should not be enumerable, but it carries no expiry, no signature and no revocation. Password resets, download links and session tokens need a random value with a lifetime and a server-side check, not merely a unique string.",
            "For test fixtures, generate the batch once and paste it in. A test that generates new identifiers on every run is harder to compare against a recorded response than a fixed list, and the fixed list is exactly what a batch generator gives you."
          ]
        }
      ],
      "faqs": [
        {
          "question": "Can I use a UUID as a password reset or download token?",
          "answer": "Use a dedicated random token instead. A UUID is unguessable enough for an identifier, but it has no expiry, no signature and no way to be revoked on its own. Reset links and signed downloads need a random secret stored server-side with a lifetime and an invalidation check."
        },
        {
          "question": "Why are UUIDs written as five groups of 8-4-4-4-12 characters?",
          "answer": "The groups mirror the fields of the original time-based format: a timestamp split across three parts, a clock sequence, and a node value. Later versions reuse the same layout so every parser can handle them, even though v4 fills the fields with random bits and v7 puts a millisecond timestamp at the front."
        },
        {
          "question": "Are UUIDs case sensitive, and do the hyphens matter?",
          "answer": "Hexadecimal is case insensitive, so uppercase and lowercase forms of the same UUID are the same value, and the canonical form is lowercase. The hyphens are fixed separators rather than data. Normalize both before comparing, and size the column for 36 characters or strip the hyphens everywhere consistently."
        }
      ]
    }
  },

  "percentage-calculator": {
    "en": {
      "title": "Percentage Calculator: Three Ways",
      "description": "Work out a percentage of a number, a change between two values, or what share one number is of another. Three clear modes for discounts, VAT, tips and grades.",
      "headings": [
        {
          "h": "Discounts, VAT and tips: getting the base right first",
          "p": [
            "Almost every percentage mistake is a mistake about the base. Twenty percent off a price means multiplying by 0.8, which is not the same as dividing by 1.2, and the difference grows with the size of the discount. Decide first whether the number in front of you already includes the tax, then apply the percentage to that base and to no other.",
            "To remove tax from a gross figure, divide by one plus the rate rather than subtracting the rate: a gross of 115 at 15 percent contains 100 of net value, because 115 divided by 1.15 is 100, while 115 minus 15 percent gives 97.75 and quietly understates the net. Adding tax back is the easy direction; the reverse is the one that needs care.",
            "Tips and splits behave the same way. Work out the tip on the pre-tax amount if you want to reward service rather than the tax office, then divide the total by the number of people. Rounding up to the nearest whole unit at the end hides the awkward cents without changing the arithmetic."
          ]
        },
        {
          "h": "Percentage points versus percent, and the headline that gets it wrong",
          "p": [
            "A rate that moves from 4 percent to 6 percent has risen by two percentage points but by fifty percent. Both sentences describe the same data and only one of them is usually what the reader takes away, which is why the distinction is worth holding on to when you read a report or write one. Percentage points compare two percentages directly; percent compares a change against the starting value.",
            "The same trap appears in reverse when something falls. A drop from 6 percent to 4 percent is two points, but it is a 33 percent fall, because the base is now the larger number. When a figure is already small, relative changes look dramatic and mean little; report the points alongside the percent and let the reader judge.",
            "For grades and test scores the practical version is simpler: the mark is the percentage of the total available, so 34 out of 40 is 85 percent, and the percentage is only meaningful next to the maximum. Converting the other way, from a percentage back to marks, needs the total as well, which is why the third mode asks for both numbers."
          ]
        }
      ],
      "faqs": [
        {
          "question": "What is the difference between percent and percentage points?",
          "answer": "Percentage points are the plain difference between two percentages, while percent is that difference relative to the starting value. Going from 4 percent to 6 percent is two percentage points, but it is a fifty percent increase, because two is half of four."
        },
        {
          "question": "How do I add or remove VAT from a price?",
          "answer": "To add tax, multiply the net price by one plus the rate: 100 becomes 115 at 15 percent. To remove it, divide the gross by the same factor: 115 divided by 1.15 is 100. Subtracting 15 percent from the gross instead gives 97.75, which is the common error."
        },
        {
          "question": "Why does a 20 percent discount followed by a 20 percent increase not return the original price?",
          "answer": "Because the two percentages use different bases. A 20 percent cut multiplies by 0.8, and the 20 percent increase that follows multiplies the smaller number by 1.2, leaving 0.96 of the original. Recovering the original price needs a 25 percent increase, since 0.8 times 1.25 equals 1."
        }
      ]
    }
  },

  // ── دفعة 2026-12-14: خمس صفحات إنجليزية كانت الأفقـر في الـqueue ──
  "temperature-converter": {
    en: {
      title: "Temperature Converter: Celsius to Fahrenheit",
      description: "Convert Celsius to Fahrenheit, Fahrenheit to Celsius and either to Kelvin, with the exact formulas and the reference points that catch common mistakes.",
      headings: [
        {
          h: "Where the number you are converting actually came from",
          p: [
            "A temperature is only useful once you know which scale produced it. Weather apps in the United States report Fahrenheit, most of the world reports Celsius, and scientific papers and engineering datasheets report Kelvin. A thermostat, a car dashboard, a baby monitor and a kitchen oven each pick a scale for their own market, so the same room can read 21 in one app and 70 in another.",
            "Kelvin is the odd one out because it starts at absolute zero and never goes negative: 0 K is about -273.15 °C, and room temperature sits near 293 K. If a datasheet shows a negative Kelvin value, the figure is not Kelvin at all. Celsius and Fahrenheit cross at -40, the single temperature where both scales print the same number.",
            "Oven dials add a second layer of confusion. A recipe written for a conventional oven at 180 °C needs roughly 160 °C in a fan-assisted oven, and gas mark 4 refers to that same 180 °C. The converter gives you the number; the recipe and the oven manual decide which variant you need.",
          ],
        },
        {
          h: "The conversions worth memorising, and the shortcut that stops working",
          p: [
            "Body temperature is the one people check under pressure: 37 °C is 98.6 °F, and the usual fever threshold of 38 °C is 100.4 °F. The gap between those two readings looks small in Celsius and large in Fahrenheit, which is exactly how a Fahrenheit thermometer gets misread as normal when it is not.",
            "A quick mental method is to double the Celsius value and add 30, which lands within a couple of degrees around room and body temperatures. It drifts badly at the extremes: at 100 °C it predicts 230 °F instead of 212 °F, and at -20 °C it predicts -10 °F instead of -4 °F. Use it to sanity-check a number, never to bake bread.",
            "The exact formulas are worth keeping: °F = °C × 9/5 + 32, °C = (°F - 32) × 5/9, and K = °C + 273.15. The 9/5 factor is also why a one-degree change in Celsius is a 1.8-degree change in Fahrenheit, a detail that matters when you convert a tolerance or a range rather than a single reading.",
          ],
        },
      ],
      faqs: [
        {
          question: "Is 100.4 °F a fever?",
          answer: "Yes. 100.4 °F is exactly 38 °C, the usual threshold for a fever in adults. A reading of 99.5 °F is 37.5 °C, which is an elevated temperature rather than a fever. Whether it needs treating depends on symptoms and age, not on the number alone.",
        },
        {
          question: "Why is -40 the same in Celsius and Fahrenheit?",
          answer: "Because the two scales cross at that point: -40 °C converts to -40 °F. Below it the Fahrenheit number is lower than the Celsius one, and above it Fahrenheit reads higher. It is the only temperature where you can skip the conversion entirely.",
        },
        {
          question: "How do I convert a temperature for a fan oven?",
          answer: "Subtract about 20 °C (or 35 to 40 °F) from the conventional value, which is the usual manufacturer guidance, then check your oven manual. Fan ovens vary, and some dials are already labelled with the equivalent conventional temperature, so the subtraction can double-count the adjustment.",
        },
      ],
    },
  },
  "video-silence-remover": {
    en: {
      title: "Cut Silent Gaps From Video Without Re-recording",
      description: "Remove or shorten silent stretches in a video and export a clean MP4, with guidance on thresholds, cut edges and what to check before publishing.",
      headings: [
        {
          h: "Preparing the export so the cuts do not sound abrupt",
          p: [
            "A cut placed exactly where the waveform goes flat usually sounds mechanical, because room tone and breath sit just above the noise floor and disappear with the silence. Leave a fraction of a second of room tone at each edge: raising the minimum silence duration keeps short gaps, and lowering the threshold keeps quiet breaths instead of deleting them.",
            "If you remove every pause inside a sentence, the result reads as rushed even though nothing was spoken faster. Review the waveform and keep the pauses that separate ideas, removing only the stretches where you were thinking, drinking water or looking at your notes.",
            "When the camera is locked off, removing a pause is invisible. When the subject moves, the picture jumps at the join: shortening a long gap to a fixed short pause hides that jump far better than deleting the gap entirely, and this is where the mode choice actually shows.",
          ],
        },
        {
          h: "Checking the first minute after export",
          p: [
            "Play the first thirty seconds and the last thirty seconds. Most defects appear at the ends: audio starting before the picture, the final word clipped, or a half-second of leader silence that a trim mode was supposed to remove.",
            "Listen for drift on long recordings. Cutting audio and video together should keep them aligned, but a file that was already out of sync stays out of sync, and re-encoding cannot repair it.",
            "Then check the output size and format against where you are publishing. A browser export is a re-encode, not a copy: the bitrate is whatever the browser's encoder chose, so a long file can land larger than the original even after several minutes of silence were cut. If you need a byte-for-byte copy of the kept segments, use a trimmer that copies the stream instead of re-encoding.",
          ],
        },
      ],
      faqs: [
        {
          question: "Does removing a pause also cut the picture?",
          answer: "Yes. The audio and video tracks are trimmed together, so the footage jumps at that point. On a static shot nobody notices; on a moving shot, shorten the pause instead of deleting it so the jump is smaller.",
        },
        {
          question: "Will the export keep the original resolution and frame rate?",
          answer: "The picture keeps the dimensions of the source, but the file is re-encoded by the browser, so the bitrate and frame timing follow the encoder's output rather than the original file's metadata. For an untouched copy, use a tool that copies the existing streams.",
        },
        {
          question: "Why is the exported file sometimes larger than the original?",
          answer: "Because re-encoding does not preserve the original compression settings. A highly optimised source can come out heavier after a short silence removal, and a lightly compressed one can come out lighter. Compare duration and quality, not file size alone.",
        },
      ],
    },
  },
  "word-to-pdf": {
    en: {
      title: "Word to PDF: Turn a DOCX Into a Clean Text PDF",
      description: "Convert a Word DOCX into a PDF in the browser: text, paragraph order and headings are kept, the layout is rebuilt, and the file never leaves your device.",
      headings: [
        {
          h: "What this converter keeps, and what it rebuilds",
          p: [
            "The document is read as a stream of paragraphs and rebuilt as a fresh PDF, page by page. Text, paragraph order, line wrapping and short capitalised lines treated as headings all survive. What does not survive is anything that depends on Word's own layout engine: images, tables, columns, text boxes, footnotes, headers and footers, comments and tracked changes.",
            "That makes the tool right for text: meeting notes, essays, drafts, transcripts, and contracts whose substance is in the wording. It is the wrong tool for a designed document, such as a brochure, an invoiced letter with a logo, or a CV whose layout is the point, because the output is plain single-column text in a standard sans-serif face.",
            "If the source contains tables, they arrive as rows of text rather than ruled cells, and any picture is dropped. Check the preview before downloading: it shows exactly the text the PDF will contain, so a missing figure is visible there instead of after the file has been sent.",
          ],
        },
        {
          h: "Getting a predictable result from a Word file",
          p: [
            "Work from a copy. Conversion never modifies your .docx, but keeping the original untouched lets you compare the two side by side when a paragraph lands somewhere unexpected.",
            "Headings are inferred rather than read from Word's style names: a short line in capitals is set in bold, while a sentence-case heading comes out as ordinary body text. That is cosmetic, but worth knowing before you send the file to someone who expects the original hierarchy.",
            "For a document that must look exactly as it did in Word, convert where the fonts and the layout live: Word's own Save as PDF, LibreOffice, or the download option in Google Docs. Those tools render the original layout; a browser converter rebuilds it from text, and no converter of this kind can reproduce what it never received.",
          ],
        },
      ],
      faqs: [
        {
          question: "Are my documents uploaded to a server?",
          answer: "No. The .docx is parsed and the PDF is generated inside your browser with Mammoth and jsPDF, so the file never leaves your device. Nothing is stored, and the page keeps working offline once it has loaded.",
        },
        {
          question: "Why did my images and tables disappear from the PDF?",
          answer: "Because this converter works on text: the document is unpacked into paragraphs and rebuilt, so pictures, ruled tables and floating objects have nowhere to go. For layout-critical files, export the PDF from Word, LibreOffice or Google Docs, which render the original design.",
        },
        {
          question: "Which files can it open?",
          answer: "Only the modern .docx format. Legacy .doc files, PDFs and password-protected documents cannot be parsed, and an encrypted file will fail with a parsing error rather than a partial result.",
        },
      ],
    },
  },
  "password-generator": {
    en: {
      title: "Password Generator: Strong Random Passwords",
      description: "Generate a random password in the browser with the length and character set you choose, plus the entropy arithmetic behind every extra character.",
      headings: [
        {
          h: "How much randomness a generated password actually carries",
          p: [
            "The strength of a generated password is its length multiplied by the size of the pool it was drawn from, measured in bits: log2(pool) × length. Twelve characters from a 62-symbol pool is about 71 bits, sixteen is about 95, and twenty is about 119, because every extra character adds roughly six bits once the pool is that size.",
            "That arithmetic is why length beats complexity rules. A sixteen-character password of lowercase letters only carries about 75 bits, more than a twelve-character password mixing four character classes, and it is far easier to type on a phone keyboard.",
            "The generator draws each character from the browser's cryptographic random source rather than a clock-seeded pseudo-random function, so the output is not predictable from the time of generation or from the previous password. It is still only a string on your screen: what you do with it next decides whether it stays secret.",
          ],
        },
        {
          h: "Matching the password to the account it protects",
          p: [
            "Use a long unique password for anything that can reset your other accounts: email, the password manager itself, and the Apple or Google account tied to your phone. Compromise there exposes everything downstream, which is why these are the accounts worth twenty characters or more.",
            "For shopping and forum logins, length still matters but the ceiling is lower. Some sites silently truncate long passwords, some reject symbols, and some treat the first eight characters as the whole password. If a site accepts a new password and then refuses it at login, paste it character by character into the confirm field to find where it was cut.",
            "Never reuse a password across sites. A breach on one service turns a reused password into a login attempt everywhere else, and the attacker usually has your email address already. When a service reports a breach, change that password and any account that shared it, rather than scheduling a rotation of everything you own.",
          ],
        },
      ],
      faqs: [
        {
          question: "Is the password sent anywhere?",
          answer: "No. Each character comes from crypto.getRandomValues inside your browser, with no network request and no logging. Nothing is stored, so a password you close the tab on is gone.",
        },
        {
          question: "Do symbols actually make a password stronger?",
          answer: "They widen the character pool, which adds a few bits per character, but length adds more. Symbols help against naive dictionary guesses and hurt when a site rejects them or when you have to type the password on a phone, so choose them for the sites that allow and need them.",
        },
        {
          question: "How often should I change a password?",
          answer: "On a breach or a suspicion, not on a fixed calendar. Scheduled rotation tends to produce predictable patterns and small variations of the old password, which is weaker than one long random string kept until something actually goes wrong.",
        },
      ],
    },
  },
  "random-number": {
    en: {
      title: "Random Number Generator for Draws and Test Data",
      description: "Pick random numbers in any range, one or twenty at a time, from the browser's secure random source, plus how to run a draw other people will accept.",
      headings: [
        {
          h: "Where these numbers come from, and what that is good for",
          p: [
            "The values are drawn from the browser's cryptographic random source, the same one used to build encryption keys, not from a clock-seeded pseudo-random function. For a raffle, a random sample from a list, a dice roll in a board game, test data for a form, or choosing who reviews a document, that is more than enough: the values are unpredictable and evenly spread across the range.",
            "It is not the same thing as a certified lottery draw. Regulated draws use audited physical or hardware sources, published procedures and witnesses, because the requirement is not only randomness but provable fairness. A browser tab can give you an honest random number; it cannot give you an audit trail.",
            "A draw also cannot be replayed afterwards. No seed is shown and none is stored, so if someone asks you to prove the numbers came from a particular run, the honest answer is that they did not have to, and that any draw whose fairness may be challenged needs a recorded procedure rather than a repeatable generator.",
          ],
        },
        {
          h: "Running a draw that other people will accept",
          p: [
            "Write the rules before the numbers appear: the range, how many winners, whether one entry can win twice, and what happens if a winner is disqualified. Deciding those after seeing the result is what makes a draw look rigged, whatever the generator did.",
            "Count the entries and keep the list. A number between 1 and the count only maps to a person if the list is fixed and visible; editing the list after the draw turns a fair result into an argument. Number the entries once, publish the numbered list, then draw.",
            "Remember that repeats are possible when you draw several values at once, because each one is drawn independently, like rolling the same die again. If two winners cannot be the same entry, draw one value at a time and remove that entry from the list between rounds, or shuffle the list instead of drawing from it.",
          ],
        },
      ],
      faqs: [
        {
          question: "Can I get the same numbers again later?",
          answer: "No. The generator keeps no seed and no history, so a result cannot be reproduced. If you need reproducibility, for a simulation or a test fixture, record the numbers you used and reuse them rather than drawing again.",
        },
        {
          question: "Can the same number appear twice in one draw?",
          answer: "Yes, when you ask for more than one number. Each value is independent, so duplicates are possible and expected. For unique winners, draw one at a time and cross the entry off the list between rounds.",
        },
        {
          question: "Is this suitable for an official or regulated draw?",
          answer: "No. It gives honest random values but no audit trail, no witnesses and no published procedure, which is what a regulated draw requires. Use it for casual raffles, sampling and test data, and use an audited process where fairness may be challenged.",
        },
      ],
    },
  },
  "unit-converter": {
    en: {
      title: "Unit Converter: Length, Weight, Volume, Speed",
      description: "Convert length, weight, temperature, volume, area and speed between metric and US units. Type a value, choose two units and read the exact answer.",
      headings: [
        {
          h: "The three conversions people get wrong: gallons, tons and stones",
          p: [
            "Two measurement systems share unit names but not sizes, and that is where conversions go wrong rather than in the arithmetic. A US liquid gallon is 3.785 litres; an imperial gallon, still used for fuel economy in the United Kingdom, is 4.546 litres — about 20% more. This converter uses the US gallon, which is the right default for American recipes and for fuel prices quoted in the United States, and the wrong one for a British cookbook or a UK miles-per-gallon figure. When a recipe adapted from a British source comes out weak, check the gallon before blaming the oven.",
            "A ton carries three different values. The metric tonne is 1,000 kg and is what this converter's ton means. The US short ton is 907.18 kg and the UK long ton is 1,016.05 kg. Freight, scrap metal and shipping quotes are where the difference bites: a price per ton differs by nearly 10% depending on which ton the supplier had in mind, so it is worth confirming the unit in writing rather than assuming the one you grew up with.",
            "A stone is 14 pounds, so a body weight of 12 stone is 168 lb or 76.2 kg. Stones are still how body weight is spoken about in Britain and Ireland and how it appears in older medical notes. Almost nothing else in daily use is measured in stones, which is exactly why the number looks strange when it arrives without that context.",
          ],
        },
        {
          h: "How much precision the answer deserves",
          p: [
            "Some conversion factors are exact by definition rather than measured: an inch is defined as exactly 2.54 cm, a pound as exactly 0.45359237 kg, a mile as exactly 1,609.344 m, and a US gallon as exactly 3.785411784 litres. Within a system those conversions are exact arithmetic, so quoting the decimal the page returns is defensible.",
            "The input is rarely that precise, though. A height of 5 feet 9 inches is accurate to the nearest inch, so 175.26 cm implies a precision the measurement never had — 175 cm is the honest version. In engineering the working rule is to keep as many significant figures as the least precise input and round the result to that. In cooking one or two significant figures is plenty, and a rounded gram weight is easier to work with than 236.588 ml.",
            "There is a second reason not to copy every digit: these are floating-point numbers computed in a browser, so a subtraction that should land on zero can display as a tiny exponential value, and a value converted and converted back can differ in the final digit. Round what you write down. An error in the sixteenth decimal place has never mattered to a recipe or a shipment.",
            "It is also worth knowing what is not covered here. Pressure (psi and bar), energy (joules and calories), data storage and torque are separate families of units, and the calorie calculator and gold calculator on this site handle the quantities those subjects need. A converter that quietly guessed at them would be worse than one that leaves them out.",
          ],
        },
      ],
      faqs: [
        {
          question: "Is the gallon in this converter US or imperial?",
          answer: "US. One gallon here is 3.785 litres, not the 4.546 litres of an imperial gallon. For British recipes, UK fuel economy figures or anything labelled imperial, multiply the imperial volume by 1.201 to get US gallons before converting, or work in litres from the start. The 20% gap is large enough to ruin a bake.",
        },
        {
          question: "Why does 100 kg show more than 220 lb?",
          answer: "Because one kilogram is 2.20462 pounds, so 100 kg is 220.462 lb. The usual mental shortcut of multiplying by 2.2 gives 220 and drops the remaining 0.46 lb. That is fine for a suitcase and not fine for a shipment where the weight sets the price.",
        },
        {
          question: "Why is temperature not converted like the other units?",
          answer: "Because Celsius, Fahrenheit and Kelvin have different zero points, so temperature needs an offset as well as a scale factor. Length and weight only need multiplication by a factor; temperature needs F = C times 9/5 plus 32, which is handled separately so the result is not quietly wrong.",
        },
      ],
    },
  },
  "stopwatch": {
    en: {
      title: "Online Stopwatch With Lap Times and No Install",
      description: "A browser stopwatch showing hours, minutes, seconds and hundredths, with lap splits. Start, stop and reset in one tap, with no app and no signup.",
      headings: [
        {
          h: "Why this stopwatch keeps the right time where a naive timer drifts",
          p: [
            "There are two ways to build a browser stopwatch, and only one of them stays accurate. The first counts ticks: on every interval, add one hundredth of a second to a counter. That version drifts, because a browser never fires a timer exactly on schedule — a busy processor, a background tab or a pause for garbage collection makes the interval late, and every late tick is time the counter never adds. The second method measures the clock: remember the moment the run began, then subtract it from the current time on every update. This stopwatch uses the second method, so a slow frame changes how often the display refreshes, not the elapsed time it reports.",
            "The display carries two digits after the decimal point, so its resolution is one hundredth of a second, or 10 milliseconds. That is an honest statement of what a browser tab can promise. Read it correctly: a display of 0:42.35 is 42 seconds and 350 milliseconds, not 42 seconds and 35 milliseconds.",
            "Where the method still fails is worth knowing before you rely on it. The elapsed time is a difference between two readings of the computer's clock, so if the operating system corrects that clock mid-run — a time server sync after the machine wakes from sleep, for instance — the elapsed time jumps with the correction. And nothing survives the page: closing the tab, refreshing it, or the phone discarding it from memory ends the run, because the timer and the lap list exist only in memory and are never written anywhere.",
          ],
        },
        {
          h: "Reading lap times as splits rather than as separate timers",
          p: [
            "The lap button records the total elapsed time at the moment you press it, not the length of the segment since the previous lap. That is the standard meaning of a split, and it is why the numbers in the list always grow. A run with laps at 0:45.20, 1:30.60 and 2:10.05 is three segments of 45.20 s, 45.40 s and 39.45 s — each segment is the difference between consecutive laps, not the number printed beside it.",
            "Timing software and race results already use this format, but it surprises anyone who expected a per-lap stopwatch. If you want segment durations as you go, note the previous lap and subtract. Keep the raw splits rather than the arithmetic: the list preserves them in order, and the subtraction can be done at the end when your hands are free.",
            "Two practical notes on using the lap list. The most recent lap appears at the top, so the numbering runs down the page rather than up, and the lap button is only enabled while the timer is running — you cannot mark a split after stopping. When the run ends the laps stay on screen until reset is pressed, and reset clears both the timer and the list in one step with no undo, so copy the splits somewhere first if the record matters.",
          ],
        },
      ],
      faqs: [
        {
          question: "Does the display show milliseconds or hundredths of a second?",
          answer: "Hundredths — two digits after the decimal point, so the resolution is 10 milliseconds. A reading of 0:12.34 means 12 seconds and 340 milliseconds. That is the finest interval a browser tab can display usefully, and it is what the timer actually measures.",
        },
        {
          question: "Why do my lap times not add up to the total?",
          answer: "Because each lap is the total elapsed time at that moment, not the segment on its own. Subtract consecutive laps to get the segments: laps at 0:45.20 and 1:30.60 are segments of 45.20 seconds and 45.40 seconds.",
        },
        {
          question: "Does the stopwatch keep running if I switch tabs or lock my phone?",
          answer: "Switching tabs keeps the run alive and keeps the elapsed time correct, though the display updates less often while the tab is hidden. Closing the tab, refreshing the page, or the phone discarding the page from memory ends the run along with its laps, because nothing is saved.",
        },
      ],
    },
  },
  "plagiarism-checker": {
    en: {
      title: "Plagiarism Checker: Score Text Originality",
      description: "Paste an essay or article and get an originality score, flagged citation problems and concrete rewrite suggestions from an AI reading of your text.",
      headings: [
        {
          h: "What an AI originality check can and cannot tell you",
          p: [
            "This checker reads the text itself: word choice, sentence rhythm, the way sources are introduced, whether quoted material is marked and attributed, and whether a paragraph changes voice halfway through. From those signals it returns a probability that the text is copied, an originality score, the citation problems it noticed and suggestions you can act on. What it does not do is hold a copy of the web. It cannot name the page you copied from, and it cannot prove a match against a published article, because it never searches for one.",
            "That distinction decides which job each tool does. If the worry is that a source was paraphrased too closely, or that three quoted sentences went in without a citation, this is the right check and it usually finds exactly that. If the worry is what Turnitin will report against its corpus, only a corpus-based service can answer, because matching requires the corpus. A score from here describes how your text behaves; it is not an index of who else has written something similar.",
            "Read the number as a signal with a tolerance, not as a verdict. Writing in a formulaic genre scores as unoriginal to any style-based check and correctly so: the methods section of a lab report, the standard clauses of a contract, a definition copied word for word because accuracy demanded it. Start with the citation issues and the suggestions rather than the headline score, because those are the parts that tell you what to change.",
          ],
        },
        {
          h: "Getting a useful result out of a long document",
          p: [
            "The analysis works on the first 8,000 characters of what you paste, roughly 1,300 words of English. Anything beyond that is ignored, so a four-thousand-word dissertation has to be checked in sections. That is the better method anyway: the feedback then points at the chapter that has the problem instead of averaging it across the whole file and hiding it.",
            "Paste the prose as it will be submitted. If the citations are stripped out first, the checker cannot see whether quoted material is attributed, which is one of the things it is looking for. Keep the opening of the section rather than pasting a stray paragraph, because a sixty-word fragment gives the model far less rhythm to judge than a full page does.",
            "The minimum is 50 characters, and requests are limited to ten per minute from one address — enough for real work and not enough to hammer the analysis endpoint. Answers come from a language model, so two runs on identical text can differ by a point or two. A move from 28 to 34 means nothing on its own; a jump from 25 to 70 after a rewrite is telling you the rewrite changed something. If the page reports a missing token, reload the tool page and try again: the token is issued when the page loads.",
          ],
        },
      ],
      faqs: [
        {
          question: "Does this checker search the web for the original source?",
          answer: "No. It is an AI reading of your text — style, citation practice and internal consistency — not a comparison against a database of published pages. It can tell you that a passage reads as copied; it cannot tell you where it came from. For a match report against published work, use a corpus-based service such as Turnitin or Copyscape.",
        },
        {
          question: "How much text can I check at once?",
          answer: "The first 8,000 characters, roughly 1,300 English words. Anything past that is ignored, so check longer documents section by section — which also makes the feedback more useful, because it points at the part that actually has the problem.",
        },
        {
          question: "Why is the score slightly different when I run the same text twice?",
          answer: "The analysis comes from a language model, which is not perfectly repeatable even at low temperature. A difference of a few points means nothing. A large shift after you edit the text usually reflects the edit rather than the model.",
        },
      ],
    },
  },
  "image-to-pdf": {
    en: {
      title: "Image to PDF: Combine JPG and PNG Into One PDF",
      description: "Turn JPG, PNG, BMP or WebP images into one multi-page PDF, one image per A4 page. Everything runs in your browser, so the photos are never uploaded.",
      headings: [
        {
          h: "What a landscape photo looks like on an A4 page",
          p: [
            "Each image gets a page of its own, is scaled to fit inside an A4 portrait page without being stretched, and is centred. The scale is set by whichever of width or height runs out first, so a landscape photo is limited by the page width. A 3:2 camera photo on a 210 by 297 mm page comes out roughly 210 mm wide and 140 mm tall, which leaves about half the page as white space above and below. That is not a fault in the conversion; it is what fitting a wide image into a tall page means.",
            "Whether the white space matters depends on the job. For archiving, emailing a set of photos, or attaching receipts to an invoice it is harmless. For something that will be printed and bound, portrait documents want portrait images, and a photo that was taken sideways will read as wrong to every reader. Rotate the image before adding it — this converter has no page-orientation setting and will not rotate anything for you.",
            "Resolution survives the trip, within limits. The image embeds at its original pixel dimensions, so a 3,000-pixel-wide photo across 210 mm works out to about 363 dots per inch, comfortably above print quality. A 900-pixel image across the same width is about 109 dpi, which looks soft on paper even though it looked fine on screen. If the PDF is going to a printer, check the pixel size before you convert.",
          ],
        },
        {
          h: "Transparency, file size and what actually changes",
          p: [
            "The pages are built from JPEG images at quality 0.95, one image per page. JPEG has no alpha channel, so transparency in a PNG is flattened rather than kept, and a logo with a transparent background arrives on a solid backdrop. If the result needs a white background, put the image on a white canvas in any editor first: flattening happens during the conversion and gives you no control over what fills the empty area.",
            "Quality 0.95 is high enough that the loss is invisible on a photograph, but it is still lossy, and it is worst on the images that started lossless. Screenshots of text, line art, scanned documents and charts pick up faint ringing around sharp edges. A page of text is better produced as a PDF by the scanner or a word processor than by photographing the page and converting it here.",
            "File size adds up faster than expected. Each page carries its image at close to its original size, so thirty phone photos of 4 MB become a PDF in the tens of megabytes — often past the 25 MB limit of an email attachment. Send fewer pages per file, resize the photos first, or share a link instead. On a phone, convert in batches of twenty or so: the browser holds every image in memory while it builds the file, and a large batch is the usual reason a mobile tab reloads halfway through the job.",
          ],
        },
      ],
      faqs: [
        {
          question: "Why is my landscape photo surrounded by white space?",
          answer: "Because each image is fitted inside an A4 portrait page with its aspect ratio preserved. A wide photo is limited by the page width and cannot fill the height without being stretched, so the remainder stays white. Rotate the image first if it needs to fill the page.",
        },
        {
          question: "What happens to a transparent PNG?",
          answer: "The transparency is lost. Pages are built from JPEG images, which cannot store an alpha channel, so transparent areas are flattened onto a solid backdrop. Put the image on a white background in an editor first if the result needs to look deliberate.",
        },
        {
          question: "How many images can I convert at once?",
          answer: "There is no fixed limit, but the browser holds every image in memory while it builds the PDF. Batches of twenty to thirty photos are reliable on a desktop; on a phone, convert in smaller batches so the tab is not discarded mid-run.",
        },
      ],
    },
  },
  "text-cleaner": {
    en: {
      title: "Text Cleaner: Strip HTML, Spaces and Line Breaks",
      description: "Clean pasted text in one click: strip HTML tags, collapse stray spaces, join broken lines, remove punctuation or numbers. Nothing is uploaded or stored.",
      headings: [
        {
          h: "The order to press the buttons in",
          p: [
            "Each button rewrites the text in the box once and the result becomes the new input, so the sequence matters as much as the buttons themselves. For text copied out of a web page or a PDF, the order that works is: strip HTML first, then remove line breaks, then fix hyphenation, then tidy spaces. Stripping the tags first stops tag fragments from leaving gaps between words, and joining the lines before fixing hyphenation keeps a word broken across two lines intact — conver- at the end of one line and sation at the start of the next become conversation once the break is gone and the hyphen is joined.",
            "Put the destructive buttons last and use them one at a time. Removing punctuation, numbers or non-ASCII characters cannot be undone here: there is no history and no undo, only whatever text is in the box now. If the paste is the only copy — a licence key, a client's message, an address — copy it somewhere else before starting. The safe habit is to clean, copy the result out, and paste the original back if the pass was too aggressive.",
            "Some cleanups need a second pass to look right. Fixing spaces collapses runs of spaces and reduces blank lines to a single separator, but it will not touch a non-breaking space, because that is a different character from a normal space. If a gap survives every button, it is one of those or a tab that arrived as something else, and replacing it in the box itself is faster than another round of cleaning.",
          ],
        },
        {
          h: "What a regex cleaner cannot fix, and where the text came from",
          p: [
            "Text that arrives with the wrong characters is rarely fixed by deleting characters. Copying out of a PDF often brings soft hyphens, non-breaking spaces, curly quotes and ligatures — the glyph rather than the letter. Strip HTML decodes the common named entities and leaves numeric references as literal text, because those are plain ASCII and no button here will touch them. A find-and-replace on the number is the honest fix, and it takes ten seconds.",
            "Two more cases are worth recognising before you start pressing buttons. Optical character recognition produces errors that are characters rather than formatting — rn read as m, 1 read as l, 0 read as O — and no cleaner can restore what the scan lost, so proofreading is the only route. And a hyphen that belongs to a word, as in well-known or e-mail, is not a broken line: joining it turns a correct compound into a misspelling.",
            "The non-ASCII button deserves its own warning, because it is the one that silently destroys meaning. It keeps printable ASCII and deletes everything else, so Arabic, accented French, curly quotes, em dashes and emoji all disappear together. That is precisely what you want when preparing values for a system that accepts ASCII only — an older CSV importer, a code sample, a filename — and precisely what you do not want on prose in any language that is not plain English.",
          ],
        },
      ],
      faqs: [
        {
          question: "Can I undo a cleaning step?",
          answer: "No. Each button rewrites the text and keeps no history, so there is no undo. Copy the original somewhere before running an aggressive step such as removing punctuation or non-ASCII characters, then clean.",
        },
        {
          question: "Why did Remove non-ASCII delete my Arabic text and curly quotes?",
          answer: "Because it keeps only printable ASCII characters and deletes everything else, which includes Arabic, accented letters, curly quotes, em dashes and emoji. Use it for data that must be ASCII-only, never on prose in another language.",
        },
        {
          question: "My text from a PDF has a word broken across two lines — which button?",
          answer: "Remove line breaks first so both halves sit on one line, then Fix Hyphenation, which joins a hyphen followed by a space between word characters. Do not use it on genuine hyphens such as well-known, which are correct and would become misspellings.",
        },
      ],
    },
  },
  "pdf-to-jpg": {
    en: {
      title: "PDF to JPG: Convert PDF Pages to Images",
      description: "Convert PDF pages to JPG or PNG images right in your browser: pick pages, choose the format, download each page as its own image. No uploads, no watermark.",
      headings: [
        {
          h: "What the exported image actually contains",
          p: [
            "Every page is drawn onto a canvas at twice the PDF's page units. A US Letter page, 612 by 792 points, comes out at 1224 by 1584 pixels and an A4 page at about 1190 by 1684 pixels, regardless of how large the page looks on screen. That is sharp enough for a slide, a thumbnail or a printout at normal size; enlarging it further will not add detail that was not in the PDF.",
            "The whole page is a picture. Text is rasterised into pixels, so it can no longer be selected, searched or copied, and a link that was live in the PDF is only a picture of a link. If you need the words, use PDF to Word or the PDF's own copy function instead. JPG files are saved at quality 0.92, which keeps photographs small; PNG is lossless and noticeably heavier, and is the better pick for line art, charts, scanned pages and anything with text on a flat background.",
            "Pages are saved one file per page, named after the PDF plus a zero-padded page number, for example report-page-001.jpg. The number of digits follows the page count: a short document gives three digits, a 1000-page file gives four, so the files sort correctly in a folder even when the document runs past page 999. Transparent regions in the PDF are painted white before capture, because JPG has no alpha channel.",
          ],
        },
        {
          h: "Long documents, password-protected files and browser download prompts",
          p: [
            "The preview grid shows the first 20 pages: the twentieth tile turns into a marker reading how many pages follow. Everything past page 20 is still selected by default and is exported normally, and Select All covers the whole document, but there is no thumbnail to click for page 21 and later. If you need one specific page from the back of a long file, split the PDF first with PDF Splitter, or convert all pages and delete the extras afterwards.",
            "Encrypted PDFs are refused with a message asking you to unlock the file first; the parser cannot open a document that requires a password, and it will not guess one. Damaged files produce a short error instead of a blank page. Rendering runs page by page in the tab, so a 200-page scan holds the document in memory for a while: close other heavy tabs and expect a few seconds before the previews appear.",
            "Each image is downloaded as its own file with a short pause between them. Browsers treat several automatic downloads as suspicious after the first couple, so allow multiple downloads for the site when asked, or convert in batches. If a batch is cut off, the pages that already arrived are complete; just clear the file, reopen the PDF and select only the remaining pages.",
          ],
        },
      ],
      faqs: [
        {
          question: "Can I copy text out of the converted JPG?",
          answer: "No. The page becomes a picture, so the letters are pixels rather than text. Use the PDF itself, or PDF to Word, when the words need to stay selectable and searchable.",
        },
        {
          question: "How big is each exported image?",
          answer: "Pages are rendered at twice their PDF page units: a US Letter page becomes 1224 by 1584 pixels and an A4 page about 1190 by 1684 pixels. PNG keeps every pixel and is much larger on disk than the JPG version of the same page.",
        },
        {
          question: "Why can I not select a single page after page 20?",
          answer: "Only the first 20 pages get thumbnails in the preview grid. Later pages cannot be toggled one by one from this screen; split the document first, or export all pages and keep the one you need.",
        },
      ],
    },
  },
  "paraphrasing-tool": {
    en: {
      title: "Paraphrasing Tool: Rewrite Text in New Words",
      description: "Paraphrase a paragraph in seconds: paste up to 5,000 characters and get a rewritten version with word counts and a summary of changes. Free, no sign-up.",
      headings: [
        {
          h: "What the 5,000-character limit means in practice",
          p: [
            "The form accepts anything from 20 characters up, but the server sends only the first 5,000 characters of your text to the model. Anything beyond that is dropped without an error or warning, so a long chapter can come back as a paraphrase of its opening alone. Five thousand characters is roughly 750 to 850 English words, or about a page and a half. Split longer work into sections at paragraph boundaries and run each one separately; the result is also easier to check that way.",
            "The reply is capped at 3,000 tokens and the request times out after 55 seconds. A dense paragraph of 800 words can therefore come back cut off mid-sentence, and a very long French or Arabic passage hits the limit sooner because the same content needs more tokens. If the end is missing, divide the text in two. One click produces one rewritten version; the temperature is set low so wording stays close to the source, and running the same paragraph again gives a slightly different result.",
            "Requests are limited to 15 per minute from one address. Exceeding that returns a message asking you to wait a few seconds rather than failing silently. The text is sent to the language model for the duration of the request and is not stored by this tool; nothing is kept with a history, and reloading the page clears the box.",
          ],
        },
        {
          h: "Reading the change count instead of trusting it",
          p: [
            "Under the rewritten text the tool prints three numbers: original words, new words and changes, plus a sentence explaining what was altered. All four are produced by the model in the same reply, not measured by a diff on the page. Treat the change count as the model's own estimate: it may lump a reordered sentence and a swapped verb into one change, or claim a number that does not match what you can see. The word counts are computed from the text and are more reliable, though they follow the model's tokenisation and may differ by a word or two from your editor's counter.",
            "The useful check is a side-by-side read of the first and last sentence. If the opening claim and the closing conclusion still say the same thing, the middle can be skimmed; if either changed, the paraphrase has moved the meaning even when every sentence reads well. Look especially at numbers, dates, names, negation and words like only, always, never and at least, which are the ones a rewrite drops or strengthens without sounding wrong.",
            "The output keeps your original layout only loosely: paragraphs may merge, lists often become running prose, and headings are flattened. Paste the result back into your document and restore the formatting you need rather than expecting the box to preserve it.",
          ],
        },
      ],
      faqs: [
        {
          question: "Is there a character limit on the paraphrasing tool?",
          answer: "The tool reads the first 5,000 characters of your text, about 750 to 850 English words. What comes after is ignored without a warning, so split longer text at paragraph breaks and paraphrase it in sections.",
        },
        {
          question: "Why does my paraphrased text stop in the middle of a sentence?",
          answer: "The reply is limited to 3,000 tokens and the request times out at 55 seconds. A long or dense paragraph can hit either limit. Divide the text into shorter pieces and run them one at a time.",
        },
        {
          question: "How many times can I run the paraphrasing tool per minute?",
          answer: "Fifteen requests per minute from one IP address. Past that the tool replies with a short wait message instead of paraphrasing, and the limit clears on its own within a minute.",
        },
      ],
    },
  },
  "invoice-generator": {
    en: {
      title: "Invoice Generator: Printable Invoice With VAT",
      description: "Build a printable invoice in the browser: company, client, line items, 15% VAT and total, then print or save as PDF. Nothing is stored on a server.",
      headings: [
        {
          h: "What the invoice sheet includes, and what it assumes",
          p: [
            "The form collects a company name, a client name, an invoice number and any number of line items with description, quantity and price. The sheet it prints shows the company name, the invoice number, the date, a To line with the client, a four-column table (description, quantity, price, line total) and three totals: subtotal, VAT at 15% and the grand total. Nothing else is on the page — no address, no phone, no tax registration number, no bank details, no logo, no due date and no payment terms.",
            "Currency and tax are fixed in this version: every amount is printed with SAR and the VAT line is always calculated at 15% of the subtotal. For a client in a country with a different rate, such as 5% in the UAE or 14% in Egypt, the printed total will be wrong if you leave it as it is; calculate the tax yourself and adjust the figures before printing, or treat the sheet as a starting layout to annotate after saving. An empty company or client field prints the placeholders Your Company and Client, and an empty line item prints a dash, so fill both before you print.",
            "The invoice number is generated when the page loads from the current time, in a short form such as INV-KX3A9B, and can be edited to your own series. Quantities are whole numbers of at least one and prices may have two decimals. Each line total is rounded for display while the subtotal adds the unrounded values, so the sum of the printed line totals can differ from the printed subtotal by one unit in the last digit; if a client's system checks that addition, adjust a price by a cent until they agree.",
          ],
        },
        {
          h: "Saving a clean PDF and keeping a copy",
          p: [
            "The invoice block is hidden on screen and shown only when the page prints, so the browser's dialog produces the invoice alone, without buttons, menus or the rest of the site. Press the print button, choose Save as PDF as the destination, pick A4 or Letter, and switch off headers and footers — otherwise the browser stamps the page address and date into the margins. Keep background graphics on, since the grey table header is drawn as a background.",
            "With many items the table runs onto a second page and there is no repeated column header there, so a long invoice looks like a bare list on page two. Fewer, grouped descriptions keep it on one page, and checking the print preview before saving is the quickest way to see where the break falls. The date printed on the sheet is today's date from your computer in month/day/year style and cannot be edited.",
            "Nothing is saved. Closing the tab, refreshing or navigating away discards the company, client, items and totals, and the invoice number is replaced by a fresh timestamp. Save the PDF first, before you go back to correct anything, and keep that file as the record. The page never sends the form to a server, which is also why there is no copy to recover later.",
          ],
        },
      ],
      faqs: [
        {
          question: "Can I change the VAT rate or the currency on the invoice?",
          answer: "No. This version prints every amount in SAR and always calculates VAT at 15% of the subtotal. For another tax rate, work out the figures yourself and adjust the sheet before printing, or edit the saved PDF.",
        },
        {
          question: "Does the invoice stay if I reload the page or close the tab?",
          answer: "No. Everything lives in the open tab only: reloading or closing it clears the company, client, items and totals, and a new invoice number is generated. Save the PDF before you leave the page; nothing is sent to a server.",
        },
        {
          question: "Why does the printed page include the site address in the margin?",
          answer: "That line is added by the browser's print settings, not by the invoice. In the print dialog open More settings and untick Headers and footers before saving as PDF; keep Background graphics on so the table header stays visible.",
        },
      ],
    },
  },
  "text-compare": {
    en: {
      title: "Text Compare: Spot Word Differences Instantly",
      description: "Paste two versions of any text and see exactly what changed, word by word: additions in green, removals in red. Runs in your browser, nothing is uploaded.",
      headings: [
        {
          h: "How the comparison reads a change",
          p: [
            "The comparison works on whole words. Both texts are split at spaces, then matched with a longest-common-subsequence pass that finds the largest set of words the two versions share in order. Whatever is left over is shown as removed from the original in red or added in the new version in green, and everything matched stays unhighlighted in a single inline block below the two boxes. There is no separate line-by-line view; a changed paragraph is shown as its words, in order, with the altered ones coloured.",
            "Word granularity explains the results that look odd at first. Changing color to colour marks the whole word as removed and re-added rather than highlighting one letter. Punctuation belongs to the word it touches, so end. and end are different words, and the comparison is case-sensitive: Total and total do not match. Differences only in spacing or line breaks are not reported, because whitespace carried after a word is trimmed before two words are compared. Reordering two paragraphs produces one large removal and one large addition rather than a move, and a word that repeats many times can be paired with a different copy of itself — the highlight is a correct alignment, not necessarily the edit the author made.",
          ],
        },
        {
          h: "How large a comparison can run in the browser",
          p: [
            "The matching table grows with the product of the two word counts, so cost rises steeply. Two texts of 500 words each are trivial; two of 5,000 words each mean about 25 million cells to fill, which takes seconds and a noticeable amount of memory, and the tab freezes while it works because the calculation runs on the main thread with no progress bar. For anything longer than a few thousand words, compare chapter by chapter, or use a terminal tool such as git diff --no-index file-a.txt file-b.txt, which writes its index to disk and reports line changes rather than word changes.",
            "There are no file inputs here: text is pasted into the two boxes and compared on click. Neither box nor the result is saved — reloading the page or closing the tab clears all three, and nothing is sent to a server, so confidential drafts can be pasted without leaving the machine. For the cleanest diff, run both versions through Text Cleaner first: stripping stray spaces and normalising line breaks removes noise the word matcher would otherwise report around edited sentences.",
          ],
        },
      ],
      faqs: [
        {
          question: "Which algorithm does the text comparison use?",
          answer: "A word-level longest common subsequence match, computed in your browser: words shared by both texts in the same order stay unhighlighted, and the rest are marked removed or added. It is not a character-level or line-level diff.",
        },
        {
          question: "Why is a one-letter correction shown as a whole word removed and added?",
          answer: "Because the comparison works on whole words, not letters. color to colour, or end. to end, replaces the token rather than highlighting the changed character.",
        },
        {
          question: "Can I compare two large files here?",
          answer: "It is practical up to a few thousand words per side; beyond that the matching table grows with the product of both word counts and the tab can freeze. For long files, compare section by section or use git diff --no-index in a terminal.",
        },
        {
          question: "Is the pasted text stored anywhere?",
          answer: "No. Both texts stay in the page's memory while the tab is open, the comparison runs locally, and nothing is uploaded. Reloading or closing the tab clears both boxes and the result.",
        },
      ],
    },
  },
  "loan-calculator": {
    en: {
      title: "Loan Monthly Payment Calculator",
      description: "Free personal loan calculator: enter the amount, annual interest rate and term in years to see the monthly payment, the total repaid and total interest.",
      headings: [
        {
          h: "What the three loan figures actually mean",
          p: [
            "The calculator returns three numbers and they answer different questions. Monthly payment is what leaves your account each month; total paid is the sum of every one of those payments across the term; total interest is the difference between that sum and the amount you borrowed. Two loans with the same monthly payment can differ by thousands in total interest if one runs two years longer, which is why the total line matters more than the payment line when comparing offers.",
            "Because the payment is fixed while interest is charged on whatever balance is left, the split inside the payment drifts over the term: early payments are mostly interest, later ones are mostly principal. This calculator does not print that split month by month — it keeps three numbers and nothing else. If you need the table, the mortgage calculator on this site renders a year-by-year schedule built on the same annuity formula.",
            "One practical detail: the result does not refresh while you type. After changing the amount, rate or term you have to press Calculate again, and the three cards update only then.",
          ],
        },
        {
          h: "What the loan calculator leaves out, and how to read the dollar sign",
          p: [
            "Only principal and interest are modelled. Arrangement or origination fees, insurance, late fees and prepayment penalties are not part of the calculation, so a loan carrying a 5% upfront fee will look cheaper here than it really is. A fee reduces the cash you actually receive while the payment stays calculated on the full amount; to see that effect, subtract the fee from the amount you enter and keep the original payment in mind.",
            "The dollar sign on the labels and results is a symbol, not a conversion. The maths works on the numbers alone, so the same run is valid in Saudi riyals, UAE dirhams or Egyptian pounds as long as every figure on the page is in one currency. Nothing here converts between currencies.",
            "The term field accepts fractions of a year in quarter steps, and the calculator rounds term times twelve to the nearest whole month before computing, so 1.25 years becomes 15 payments. A rate of zero is allowed: the payment then equals the amount divided by the number of months, and total interest is zero.",
          ],
        },
      ],
      faqs: [
        {
          question: "Why does the payment stay the same after I change the interest rate?",
          answer: "The result is calculated only when you press Calculate. Editing a field clears an error message but leaves the old result on screen until the button is pressed again.",
        },
        {
          question: "Does the calculator include arrangement or insurance fees?",
          answer: "No. It works on principal and interest only. An upfront fee lowers the amount you really receive without lowering the payment, so add that cost separately; the fee is not part of the total interest shown.",
        },
        {
          question: "Can I use a currency other than dollars?",
          answer: "Yes. The dollar sign is just a label — the formula uses the numbers as they are, with no conversion. Enter every value in the same currency, such as SAR, AED, EGP or USD, to keep the three results meaningful.",
        },
      ],
    },
  },
  "pregnancy-calculator": {
    en: {
      title: "Pregnancy Calculator: Due Date and Week",
      description: "Pregnancy calculator: enter the first day of your last period and your average cycle length to get the estimated due date, current week and trimester.",
      headings: [
        {
          h: "How the cycle slider moves the due date",
          p: [
            "The estimate is Naegele's rule with one adjustment: the due date is the first day of your last period plus 280 days, and then the difference between your cycle and 28 days is added on top. A 30-day cycle pushes the date two days later, a 33-day cycle pushes it five days later, and a 24-day cycle pulls it four days earlier. Across the whole range it is one day of due date per day of cycle, because the calculation is borrowed from the ovulation date that follows your period.",
            "The reason is biological rather than arithmetic. The second half of a cycle — from ovulation to the next period — stays close to 14 days for most people, so a longer cycle usually means a later ovulation, and the conception date the calculator shows (last period plus cycle minus 14) moves with it. The slider stops at 21 and 35 days; outside that band the adjustment would be guessing.",
            "The results update as soon as the date or the slider changes, since the page recalculates in the browser on every interaction. A click on Calculate My Due Date simply re-runs the same calculation.",
          ],
        },
        {
          h: "Where the period-based estimate stops being reliable",
          p: [
            "A due date from a last period is a dating estimate, not a measurement. Clinicians usually confirm or correct it with an early ultrasound, which is most accurate between 8 and 12 weeks; when the two disagree, the scan wins. Irregular cycles, cycles that vary from month to month, and pregnancies after fertility treatment are the usual reasons a period-based estimate differs from the scan.",
            "The conception date shown is an estimated ovulation day derived from your cycle length, not a recorded event, so treat it as a window rather than a fixed date. The calculator also assumes one baby and a natural conception: it has no field for an IVF transfer date or for twins, and it does not draw a week-by-week growth chart.",
            "Nothing you enter is stored. The date and the slider live in the page only, and reloading resets them to the default starting point of twelve weeks ago. Note the due date down — or use the share button — before closing the tab, especially if you were comparing several cycle lengths.",
          ],
        },
      ],
      faqs: [
        {
          question: "Is the conception date shown exact?",
          answer: "No. It is an estimate built from your last period and cycle length — ovulation is usually about 14 days before the next period, but the real day can move. Use it as a rough window, not a fixed date.",
        },
        {
          question: "What if my cycle is shorter than 21 or longer than 35 days?",
          answer: "The slider is limited to 21-35 days because the adjustment is only meaningful in that range. With very long, very short or irregular cycles, an early ultrasound gives a better dating estimate than any period-based calculation.",
        },
        {
          question: "Are my dates saved when I close the page?",
          answer: "No. The date and cycle length stay in the browser tab and are not uploaded or stored. Reloading resets the form to a default last-period date about twelve weeks back.",
        },
      ],
    },
  },
  "mortgage-calculator": {
    en: {
      title: "Mortgage Calculator With Amortization",
      description: "Mortgage calculator: enter home price, down payment, rate and term to see the monthly payment, total interest and a year-by-year amortization table.",
      headings: [
        {
          h: "Reading the annual amortization table",
          p: [
            "Each row of the schedule is one year of the loan, not one payment: the payment column is twelve monthly payments added together, split into the principal and interest those twelve payments contained, and the balance is what is still owed after the last of them. If the term is not a whole number of years, the final row covers only the remaining months, so its totals are smaller than the rows above it.",
            "The pattern in the columns is the point of the table. In the first years the interest column is the large one, because interest is charged on a balance still close to the full loan. Later rows flip: the interest share shrinks, the principal share grows, and the balance falls faster each year. That is why an extra payment early in the term is worth more than the same payment in year twenty — it removes interest from every remaining month.",
            "The schedule is rebuilt from the four fields every time you press Calculate Mortgage and is not stored anywhere. Two of the guards are easy to trip: the rate must be above zero, so an interest-free loan returns no result, and the down payment must be smaller than the home price, otherwise the loan amount is zero or negative and the page simply shows nothing.",
          ],
        },
        {
          h: "What is inside the monthly payment, and what is not",
          p: [
            "The payment is principal plus interest only. Property tax, buildings and contents insurance, mortgage insurance and any service or maintenance charge sit outside the calculation, and in practice they are often the difference between the number on screen and the amount a bank collects each month. For a fuller monthly figure, add those costs yourself after reading the payment card.",
            "The down payment is handled as a straight subtraction: the loan amount is the price minus whatever you type in that field. The tool does not judge whether the percentage is realistic, does not add mortgage insurance when the down payment is small, and does not check that the price matches any particular market. It is arithmetic on four numbers, not an affordability assessment.",
            "The same goes for the dollar sign: it labels the fields, and the formula works on the numbers without any currency conversion. Enter price and down payment in the same currency and the schedule stays consistent, with the annual rows printed in that same unit.",
          ],
        },
      ],
      faqs: [
        {
          question: "Why does pressing Calculate Mortgage show nothing?",
          answer: "One of the required values is missing or invalid. Price, rate and term must all be above zero and the down payment must be less than the price; a rate of zero also returns nothing. The page prints no error message, it only renders results when all four pass.",
        },
        {
          question: "Does the monthly payment include property tax and insurance?",
          answer: "No. It is principal and interest only. Tax, insurance, mortgage insurance and service charges are not part of the calculation, so the real monthly housing cost is normally higher than the payment card.",
        },
        {
          question: "Why is the last row of the amortization table smaller?",
          answer: "Because the term does not end on a full-year boundary. The schedule groups twelve payments per row and puts the leftover months into a final row, so its payment, principal and interest totals cover fewer than twelve payments.",
        },
      ],
    },
  },
  "profit-margin": {
    en: {
      title: "Profit Margin and Markup Calculator",
      description: "Profit margin calculator: enter cost and price to get margin, markup and profit per unit, or find the price for a target margin, with a what-if price table.",
      headings: [
        {
          h: "Reading the what-if table when you change a price",
          p: [
            "The what-if table holds your cost fixed and moves only the selling price, in steps of five percent from twenty percent below to twenty percent above the current price. For each step it prints the new price, the profit per unit, the margin and the markup, with the current price in bold. The exercise is worth doing because profit does not fall in proportion to a discount: a product costing 60 and selling at 100 has a margin of 40% and a profit of 40, and a 10% cut to 90 leaves a profit of 30 — a tenth off the price takes a quarter of the unit profit.",
            "Read the columns separately. Markup rises and falls faster than margin for the same price change, because it is measured against cost rather than against the price, so a product that looks healthy by markup can still carry a thin margin. The panel opens on demand and shows nothing until you have a result on screen.",
            "Saved scenarios are per-unit snapshots: each click on Save Current adds a row named Product 1, Product 2 and so on, showing the cost, price, margin and profit that were on screen at that moment. Rows cannot be edited, and they disappear when the page reloads, so the table is for comparing a few pricing options in one sitting rather than for keeping records.",
          ],
        },
        {
          h: "Cost, price and margin: what the three boxes accept",
          p: [
            "The three inputs are cost per unit, selling price per unit and a target margin. Fill cost and price and the calculator reports margin, markup and profit. Fill cost and a margin below 100 and it works out the price you would need: cost divided by one minus the margin. Fill price and a margin below 100 and it works out the highest cost that still leaves that margin. If all three are filled, cost and price win and the margin box is ignored.",
            "A margin of 100 or more is not accepted, because price minus cost can never be the whole price — the calculation would need an infinite price. Negative and empty values are skipped rather than reported, so a mistyped minus sign leaves the previous result on screen instead of showing a warning. The profit figure is per unit and gross in the accounting sense: rent, salaries, advertising, payment processing and shipping are not deducted, so it is the same idea as gross margin, not the net profit of the business.",
            "The dollar signs are labels only. Margin and markup are pure percentages and do not depend on currency; price, cost and profit are computed from the numbers you type and printed with a dollar sign, so enter all of them in one currency.",
          ],
        },
      ],
      faqs: [
        {
          question: "What happens if I fill in cost, price and margin together?",
          answer: "Cost and price are used and the margin box is ignored, with the margin computed from those two. To work from a target margin instead, leave the price field empty.",
        },
        {
          question: "Why is there no result for a 100% margin?",
          answer: "A margin of 100% would mean the cost is zero and the price infinite, so the calculator only accepts margins below 100. A value at or above 100 is skipped, which means the previous result stays on the screen if there was one.",
        },
        {
          question: "Do saved scenarios stay after I reload the page?",
          answer: "No. Scenarios and the current result live in the browser tab only and are not uploaded; reloading or closing the tab clears the comparison table.",
        },
      ],
    },
  },
  "vat-calculator": {
    en: {
      title: "VAT Calculator: Add or Extract Tax",
      description: "VAT calculator: add VAT to a net price or extract it from a gross price and see the net amount, the tax and the total. Works for any rate, free to use.",
      headings: [
        {
          h: "Add or extract: the two modes on one invoice line",
          p: [
            "Add mode starts from a net amount and puts tax on top: a net of 1,000 at 15% gives 150 of VAT and a gross of 1,150. Extract mode starts from the gross figure printed on the invoice and works backwards: 1,150 divided by 1.15 gives a net of 1,000 and the same 150 of tax. Both directions are one equation rearranged, and mixing them up is the source of the common mistake of taking 15% off a gross total — 15% of 1,150 is 172.50, which overstates the tax and understates the net.",
            "The rate box is free text with half-point steps. It opens at 15, the standard rate in Saudi Arabia, and can be changed to 5, 14, 7.5, 20 or anything else, which covers older invoices issued before a rate change and other countries' rates. A rate of zero is accepted and returns the amount unchanged with no tax, matching a zero-rated line; the calculator applies no exemption logic of its own.",
          ],
        },
        {
          h: "What the VAT calculator does not decide",
          p: [
            "Whether a sale is standard-rated, zero-rated or exempt is a question about the goods and the jurisdiction, not about arithmetic. The tool takes whatever rate you type and applies it; it does not detect your country, does not know which items carry a reduced rate, and does not decide whether a shelf price should already include the tax. Those rules come from the tax authority and from the invoice itself.",
            "Rounding is display-level only. Results are shown to two decimal places while the calculation behind them keeps full precision, so there is no per-line rounding rule and no reconciliation against a filed return. The dollar sign on the labels is a symbol: enter amounts in riyals, dirhams, pounds or dollars and the three results stay in that unit with no conversion.",
            "One behaviour worth knowing before you think the page is broken: results appear only after you press Calculate VAT, and the fields are read at that moment. If the amount box is empty or holds something that is not a number, the cards can show NaN instead of a warning; clear the field and type a positive amount. An amount of zero or below, or a negative rate, is ignored silently and no result is drawn.",
          ],
        },
      ],
      faqs: [
        {
          question: "Why do the result cards show NaN?",
          answer: "Because the amount or the rate box was empty or not a number when Calculate VAT was pressed. The calculator reads both boxes at that moment; type a number in each and press the button again.",
        },
        {
          question: "Can I use a rate other than 15%?",
          answer: "Yes. The rate box is editable and accepts decimals such as 5, 7.5, 14 or 20, so the same tool handles other jurisdictions and invoices issued before a rate change. Enter 0 for a zero-rated line.",
        },
        {
          question: "Which currency does the calculator use?",
          answer: "None in particular. The dollar sign is only a label; the arithmetic is on the number you enter and the net, tax and gross come back in the same unit. Do not mix currencies in one calculation.",
        },
      ],
    },
  },
  "ovulation-calculator": {
    en: {
      title: "Ovulation Calculator and Fertile Window",
      description: "Ovulation calculator: enter your last period date and cycle length to see your fertile window, ovulation day and next period dates — free, no signup, no app.",
      headings: [
        {
          h: "What the calculator assumes about the luteal phase",
          p: [
            "The estimate rests on one number you never enter: the luteal phase. Ovulation is dated backwards from the next period by assuming that phase lasts 14 days, so a 28-day cycle puts ovulation on day 14, a 30-day cycle on day 16, and a 35-day cycle on day 21. The calculator applies that rule for every cycle length on the slider, which is why a long cycle simply pushes the fertile window later instead of making the window wider.",
            "In practice the luteal phase is fairly steady for one person, but it runs anywhere from about 11 to 16 days and it does not stretch just because the first half of the cycle did. When cycles get longer because ovulation came late, the backward count still assumes 14 days and can place the fertile window a few days early. That is the main reason to treat these dates as a planning estimate rather than a schedule.",
            "Two habits make the estimate far more useful. Note the real first day of each period for three or four months and dial in your actual average length instead of the default 28; and if you want confirmation that ovulation happened, a luteinising hormone test or a basal body temperature chart gives evidence the calculator cannot. A cycle that wanders by more than seven to nine days from month to month is worth raising with a doctor rather than trying to average.",
          ],
        },
        {
          h: "Reading the result cards: cycle day, phase and next period",
          p: [
            "Cycle day counts from the first day of the period you entered, so that day is day 1 and everything else follows from it. The phase badge reports where today sits in the estimated cycle: follicular before the fertile window, fertile window or ovulation day when the dates line up, luteal after ovulation, and period once the predicted next-period date has been reached. That last label explains a common confusion — if the last period date was entered weeks ago and the predicted date has passed, the page keeps saying period until the new cycle's first day is entered.",
            "Next period is simply the entered date plus the cycle length: one date, not a forecast of several months ahead. Days until ovulation counts back from today and shows 'passed' once that date is behind you, so the clearest reading comes from entering a period that has just started rather than one from the middle of the previous cycle.",
            "The dates are drawn in your own device's date format and nothing is sent anywhere — the fields stay on the page. Moving the slider or picking another date recalculates straight away, and the button simply re-runs the same calculation.",
          ],
        },
      ],
      faqs: [
        {
          question: "Does the calculator work for cycles longer than 45 days?",
          answer: "The slider stops at 45 days, which covers almost all regular cycles. If your periods arrive further apart than that they are irregular by definition, and an estimate built on a fixed 14-day luteal phase tells you very little; that pattern deserves a medical look rather than a wider slider.",
        },
        {
          question: "Can I use this calculator to avoid pregnancy?",
          answer: "No. The fertile window shown here is a six-day estimate for people trying to conceive. Days outside it are not safe, because ovulation can arrive earlier or later than predicted and sperm can survive for several days; calendar arithmetic on its own is not a reliable contraceptive method.",
        },
        {
          question: "Why does the tool still show the period phase days after my period was due?",
          answer: "Because the predicted next-period date has passed while the last-period date in the field is still the old one. Enter the first day of the new period and the cycle day, phase and fertile window reset from there.",
        },
      ],
    },
  },
  "uae-salary-calculator": {
    en: {
      title: "UAE Salary Calculator: Net Pay in AED",
      description: "UAE salary calculator: enter basic pay, housing and transport allowance to see your net salary after the 5% Emirati pension and unemployment insurance fee.",
      headings: [
        {
          h: "Why the pension comes out of basic salary only",
          p: [
            "The 5% pension deduction for Emirati employees is applied to the basic salary alone, not to the whole package. A contract of AED 20,000 basic plus AED 8,000 housing and AED 1,500 transport gives a gross of AED 29,500, but the pension is AED 1,000 — five per cent of 20,000 — not five per cent of the gross. Splitting more of a package into allowances therefore lowers the pension line, which is one reason UAE salaries are so often negotiated as a structure rather than a single figure.",
            "The employer side is larger and never appears in take-home pay: the scheme adds 12.5% of basic from the employer. Keep that in the picture when comparing offers, because two offers with the same gross can differ in what the company pays on top. A non-Emirati employee has no pension line at all in this calculation; the only deduction taken is the flat unemployment insurance fee.",
            "Enter the three components exactly as they appear on the contract. If an offer is written as one all-in number, only treat it as basic when the contract says so — otherwise split it the way the company does, because moving money between basic and allowances changes both the pension and the gratuity base.",
            "This is a monthly estimate, not a payslip. Loan repayments, insurance, company deductions and unpaid days are outside the three fields, and the page draws no result at all if the basic salary box is left empty.",
          ],
        },
        {
          h: "Unemployment insurance: the AED 5 or AED 10 flat fee",
          p: [
            "The unemployment insurance scheme is a flat monthly amount rather than a percentage: AED 5 when gross pay is under AED 16,000 and AED 10 at AED 16,000 and above, and the band is decided by total gross, not by basic salary. Every private-sector employee is included, Emiratis and expatriates alike, which is why the fee shows up under both options in this calculator.",
            "What the fee buys is not a salary replacement. On a successful claim the scheme pays a share of the average monthly wage for a limited number of months per claim, and eligibility depends on the reason for leaving work and on having subscribed for the required period. A few dirhams a month is the cheapest line on the payslip; it is not a substitute for savings.",
            "One quirk of the model: because the threshold check reads gross salary, an employee on AED 50,000 basic with no allowances pays the AED 10 band, while someone on AED 15,000 basic plus AED 900 transport crosses into it as well. The fee is charged once per month, never per component.",
          ],
        },
      ],
      faqs: [
        {
          question: "Why is there no pension deduction when I choose Non-Emirati?",
          answer: "Because the 5% contribution is an Emirati national pension (GPSSA) deduction. A non-Emirati employee sees only the flat unemployment insurance fee, so net pay is gross minus AED 5 or AED 10.",
        },
        {
          question: "Does the calculator include end-of-service gratuity?",
          answer: "No. It returns a monthly take-home figure. Gratuity builds up separately from the basic wage over the years of service and is paid when you leave; keeping the two apart avoids treating a lump sum as monthly income.",
        },
        {
          question: "Can I use the result as my payslip figure?",
          answer: "It is an estimate for a clean monthly package: gross of basic plus the two allowances, the pension line for Emiratis, and the flat insurance fee. Anything else on a real payslip — loan deductions, insurance, absences or a different split — is outside the calculation.",
        },
      ],
    },
  },

};
