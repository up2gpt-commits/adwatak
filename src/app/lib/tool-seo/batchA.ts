import type { ToolSeoMap } from "./types";

/**
 * Batch A parity content: one ordered English H2 set per Arabic body H2.
 * Deep FAQs are empty; the page-level FAQ arrays are the single source.
 */
export const batchA: Record<string, ToolSeoMap> = {
  "barcode-generator": {
    "en": {
      "headings": [
        {
          "h": "Free online barcode generator for any product",
          "p": [
            "Making a barcode starts with the number or text you want to encode, then the type, then the size. In this generator you enter the number or text, choose the symbology, set the bar width and height, and download the result. No account and no payment are required, and the output carries no watermark or usage limit. The download is an SVG, a vector file that stays sharp at any print size; if a printer or marketplace insists on a raster image, export the SVG to PNG at the required resolution in your design software.",
            "The most common practical use is a small product in a home business: pickles, honey, perfumes, spices, or handmade goods. A barcode image is enough for a label you print yourself. If the product is going onto the shelves of a large retailer, the number itself must be a registered GTIN obtained from the local issuing body, not a random number.",
            "Keep two workflows apart. An online barcode generator creates the image in a web page without installing software. A barcode PDF is a print sheet holding many codes in page order, which printers and warehouses use instead of copying one code at a time. This generator produces one code per download; for a PDF sheet, generate each SVG and place the files in your layout."
          ]
        },
        {
          "h": "Barcode types and which one to choose for your product",
          "p": [
            "EAN-13 is the standard for food and consumer retail worldwide. It has 13 digits: the first digits identify the country (Egypt 622, Saudi Arabia 628, the UAE 629), followed by the company code, the product code, and a check digit calculated by a fixed formula. Choose it if the product will be sold in a supermarket.",
            "UPC-A has 12 digits and is used in the United States, Canada, and Amazon. Code 128 is denser and stronger, used for warehouses, internal barcodes, serial numbers, and cards, and it can carry letters and numbers together. Code 39 is the oldest and remains common in factories and fixed assets because it does not require a check digit.",
            "QR Code is not a replacement for a barcode and not a better version of it. A barcode is read by a checkout scanner as a linear scan and carries one number; a QR code carries a link or long text and is read by a phone camera. A product on a shelf needs a barcode; an advertisement or restaurant menu needs a QR code."
          ]
        },
        {
          "h": "Barcode for a PDF label sheet and printing at the right size",
          "p": [
            "For a readable print, make the barcode area at least 30 mm wide and 15 mm high, and leave a quiet zone of at least ten times the width of the narrow bar on every side. Following the size of the labels you have already bought is safer; otherwise keep each barcode to 4 × 2.5 cm.",
            "Two common mistakes break scanning: squeezing the barcode horizontally, which happens when it is pasted into Word and stretched from the side, and printing at 72 DPI or on glossy paper that reflects the scanner's light. Always print at actual size and do not let the printer scale the content.",
            "Labels are printed on white matte adhesive paper with a laser printer. Glossy paper reads worse because the scanner beam reflects, and gray paper produces weaker contrast. The black bars and white spaces must be sharply distinct to the eye. This generator exports an SVG; place it in the label layout at the dimensions above rather than stretching a screenshot."
          ]
        },
        {
          "h": "Reading a barcode with a phone and checking it",
          "p": [
            "Before committing to a print run, test the code yourself: download the image, open any barcode or QR scanner app, and read it from the screen. The scanner should return the same number that is encoded, which is the quickest check of the number and its check digit before the file reaches a printer.",
            "A supermarket checkout reads EAN-13 and UPC-A with a linear scanner or camera, while Code 128 serves the wireless scanner in a warehouse. A phone can also read a barcode with modern OCR, but it needs enough light and a short distance, no more than about 25 cm.",
            "The check digit in EAN and UPC is calculated automatically: weights of 1 and 3 alternate from the right, and the result is subtracted from the next multiple of ten. The generator will not stop you from entering an arbitrary number, but a store may reject it because its check digit does not match the formula."
          ]
        },
        {
          "h": "Making a barcode online — numbers and limits",
          "p": [
            "Making an online barcode for a product label is straightforward when the number is available. E-commerce and retail most often use EAN-13 with 13 digits, UPC-A with 12 digits for the US market, and the flexible Code 128, which encodes numbers and letters at high density.",
            "The last digit of EAN-13 is not random; it is calculated by a fixed rule that announces the preceding digits. Do not invent a product number: numbers for products are assigned formally in advance, while numbers you may create freely are for internal store use, packaging, and internal labels.",
            "Two print details matter: print the barcode with a minimum width of 2 mm per digit at 100%, and leave the quiet zone on both sides free of any design element. It is part of the specification, not decoration. Most failures come from reducing the height or placing something in the margin."
          ]
        },
        {
          "h": "Barcode for a PDF — linking and archiving",
          "p": [
            "A barcode on a PDF can link a document to a URL, a data source, or a file number, so a scan takes you to the destination without typing. QR is the more general choice for long links, while Code 128 is better when the number is short and will be read by a standard laser reader.",
            "Put the barcode in one fixed position across matching documents: top right or bottom, according to the filing system. A consistent position saves seconds in every archive operation and reduces errors in automatic reading.",
            "If the barcode will be read from a phone scanner, save the file with one page size and a consistent color depth, and check that adding the code has not noticeably increased the file size. A small monochrome image adds little; the real risk is over-compressing the file until the code blurs."
          ]
        }
      ],
      "faqs": []
    }
  },
  "image-to-text": {
    "en": {
      "headings": [
        {
          "h": "Extracting text from an image online in Arabic",
          "p": [
            "Image-to-text extraction uses optical character recognition (OCR): the image is converted to a high-contrast grayscale, divided into lines and words, the letter shapes are compared with stored models, and the Arabic text is reassembled right-to-left with letter joining. In this tool the image is sent to the OCR service for processing and is deleted after the text is returned; it is not stored. The result appears in the page, ready to copy or download.",
            "Arabic is harder for OCR than English for known reasons: letters join and take different forms at the beginning, middle, and end of a word; diacritics add small marks that the engine may read as letters; and Naskh, Ruqaa, and Diwani differ greatly. Arabic therefore needs a clearer image than English, and the best results come from clear printed Naskh.",
            "You can extract text from documents, contracts, invoices, screenshots and chats, book pages and scanned pages, and slides. Do not expect acceptable quality from fast handwriting, faint or strongly tilted images, or text over a busy background such as a field photo."
          ]
        },
        {
          "h": "Google image-to-text and how OCR tools differ",
          "p": [
            "Many people search for “Google image to text” because Google Keep accepts images and extracts their text, and Google's engine is strong in Arabic thanks to the size of its data. Relying on Google Keep, however, means uploading your document image to a service owned by someone else, which is not acceptable for contracts and sensitive data regardless of accuracy.",
            "OCR tools fall into three families: tools that run in the browser and do not upload the image, cloud services that upload it and often return more accurate text, and desktop programs such as Microsoft's note-taking app, Android tools, and Google Drive. The practical rule: use a local tool for sensitive data, and accept an upload for difficult images only when the document is not sensitive.",
            "Tools also differ in the languages they support, not only in speed. Some are better in English and average in Arabic; others are the reverse. Try the same image in two tools and compare the text, because Arabic letters and spacing matter more than output speed. For a fair comparison, count the wrong words rather than judging the overall impression. This tool uses a secure OCR service and deletes the image after processing; it is not a browser-only engine."
          ]
        },
        {
          "h": "Getting clean OCR results from scans and photos",
          "p": [
            "Photograph or scan at the highest resolution your camera or scanner allows, then crop away everything that is not the text you need. Straighten the page first, because even a slight tilt forces the recogniser to guess shapes that are otherwise unambiguous. Daylight or a bright, evenly lit desk beats a phone flash, which creates glare across glossy paper and can erase thin strokes near the centre of the frame. For a full A4 page, 2,000–3,000 pixels on the long edge is a practical target, roughly 300 DPI.",
            "If the text is small, move the camera closer rather than zooming digitally, since optical detail is what the recogniser actually reads. Screenshots and exported PDF pages usually convert better than photos because they carry no shadow, skew, or sensor noise. For multi-column layouts, extract one column at a time, and for tables expect to tidy the spacing by hand after extraction. Convert a black-on-white print to grayscale before uploading; grayscale is faster to distinguish and less error-prone than a colored background.",
            "If the text is tilted, use perspective correction in any image editor before extraction. If the page has two columns, crop each column into a separate image. A double-page scan will return lines in a mixed order; that is a problem with the input order, not the OCR engine."
          ]
        },
        {
          "h": "Practical uses after extracting the text",
          "p": [
            "Archiving and search: extract text from contract and invoice images and keep the text beside the image, so you can later search your archive by word. This is the most valuable long-term benefit: scanned files become searchable instead of being dumb images.",
            "Translation and summarising: after extraction you can translate, summarise, or paraphrase the text, which saves a lot of time when reading photographed papers. Match the translation style to your audience, and remember that an OCR error in a letter or number carries into the translation and cannot be inferred from it. Human review of numbers and names is mandatory.",
            "Quoting and attribution: if you want to quote from an image, extract the text first and then attribute it to its owner. Citation points to the original source and author, not to the tool that copied the text for you."
          ]
        },
        {
          "h": "Checking extracted text before you reuse it",
          "p": [
            "A clean result needs three conditions: enough resolution (200–300 DPI), clear contrast between ink and background, and horizontal lines. If one is missing, errors start in similarly shaped letters, numbers, and Arabic diacritics. Preprocessing pays off more than any setting: convert to grayscale, raise contrast, remove light noise, crop excess margins, and deskew a photographed page.",
            "Treat the output as a draft that still needs proofreading. Numbers, dates, and proper names are the first places errors hide, because a smudged seven can read as a one and a capital I can read as a lowercase l. Read the digits against the source image, not against your memory, and check that no line dropped out between two paragraphs. Watch for merged words and broken ligatures, and for punctuation assigned to the wrong clause.",
            "Screenshots are the easiest and most accurate input: no tilt, shadow, or curved paper, and the resolution is fixed in advance. If you can reach the original file or a digital copy, use it; extraction from a digital file beats extraction from a photo by a wide margin. Keep the original image until the whole transcription is verified."
          ]
        },
        {
          "h": "Arabic image-to-text: challenges and fixes",
          "p": [
            "Arabic OCR is harder than Latin in four places: connected letters whose shape changes with position, diacritics written as small marks that may be misread or ignored, dots that merge in a poor scan, and the mixing of Arabic-Indic and Western digits on the same line.",
            "In practice, Arabic errors concentrate in words that look alike and rarely produce a completely strange word. Do not rely on fast reading to verify: search the output for meaningless words, and check proper names, numbers, years, and dates, which are the most error-prone. For official documents and metric scanning, set the scan to 300 DPI in grayscale or high-contrast black and white, not color. Color scanning adds noise with no benefit to text and can confuse the engine on colored backgrounds or stamps over words."
          ]
        }
      ],
      "faqs": []
    }
  },
  "image-compressor": {
    "en": {
      "headings": [
        {
          "h": "How lossy and lossless compression differ",
          "p": [
            "Free image compression means reducing the bytes that describe the image, not necessarily reducing its dimensions. There are three levels: stripping metadata (camera and location data), lossless compression that keeps every detail with smarter encoding, and lossy compression that discards detail the eye is unlikely to see and saves much more than the first two.",
            "The practical difference is large: a 12-megapixel JPEG from a phone camera is already conservatively compressed, and it can often be reduced to 30% of its size with quality that looks identical on screen. A PNG with flat graphics can become much smaller as JPEG, but that adds noise around edges; JPEG suits posters and photographs, not interfaces and icons.",
            "The main rule: compression cannot restore detail that was already lost. An image that arrived heavily compressed through a messaging app will not regain quality through any later compression. Keep the original before processing and work on a copy."
          ]
        },
        {
          "h": "Checking quality and size after you compress",
          "p": [
            "Online compression should give you control over quality, not one mysterious button, because the destination sets the number: images for screen display are fine at 60–70%, product images for an online store usually need 80% with fixed dimensions, and images for print should not be heavily compressed at all because print reveals every artifact.",
            "Distinguish reducing quality from reducing dimensions. A 4,000-pixel-wide image at 50% quality may still be 2 MB, while the same image resized to 1,600 pixels at 80% can be 400 KB and look better on screen. In most cases where someone asks for “image compression,” the right first step is resizing, not starving the quality.",
            "For websites and stores, fix the dimensions of product images (for example 1,200 × 1,200) before uploading, then compress them. Consistent dimensions prevent layout shift while the page loads and improve the speed score, which matters more than saving a few tens of kilobytes. This compressor changes quality and format; resize in a separate tool first if you need exact dimensions.",
            "Open the result at one hundred percent, not in a thumbnail, and look at the places where artifacts hide: smooth gradients, fine text, and thin outlines. Measure the saved size against the limit you actually have in mind rather than against the smallest number you can reach."
          ]
        },
        {
          "h": "i Love PDF image compression and alternatives that do not upload your files",
          "p": [
            "Many people search for i Love PDF image compression because they are used to its PDF tools, but PDF tools usually process documents and do not handle a single image with the dimension and format control an image needs. If your file is a PDF, a PDF compressor is appropriate; if it is an image, an image compressor is the right tool.",
            "The bigger problem with free alternatives is privacy: most upload the image to an external server. Your images may contain location data in their metadata, or official papers, children, and documents. This tool does not upload the image; you can verify by disconnecting the internet after loading the page and compressing again.",
            "Keep a clear file-naming convention: mark the compressed copy, for example product-01-min.jpg, so you can tell it from the original later. Random archiving loses the original quickly."
          ]
        },
        {
          "h": "Common image-compression mistakes",
          "p": [
            "The first mistake is compressing the same image repeatedly through different tools. Every lossy pass adds new noise on top of the previous one and restores nothing. Compress once from the original; if you want a different result, return to the original and change the setting instead of re-compressing the output.",
            "The second mistake is compressing screenshots and user interfaces with the same settings as photographs. Text and sharp edges are the first things to distort in JPEG, and PNG or WebP with lossless encoding is the right choice when available.",
            "The third mistake is chasing the smallest possible size without a target. Save only what you actually need, and always check the result at its real display size. If you see no difference at normal viewing size, you are on the right track; if halos appear around edges, you compressed too much."
          ]
        },
        {
          "h": "Compressing scanned documents and certificates",
          "p": [
            "When compressing scanned documents, graduation certificates, or official papers, the goal is usually not the smallest possible file but a file below an upload limit with readable text. Choose medium quality and a display resolution of at least 1,600 pixels for small text.",
            "Check the result at full size on the text, not in a thumbnail. If the letters smear or the edges of a stamp break up, raise the quality or keep the original format. A document that is unreadable saves nothing."
          ]
        }
      ],
      "faqs": []
    }
  }
};
