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
};
