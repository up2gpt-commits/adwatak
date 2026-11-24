"use client";
import StructuredData, { breadcrumbSchema, faqSchema } from "../../../components/StructuredData";
import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import Script from "next/script";

import SEOContent from "../../../components/SEOContent";
import FAQSection from "../../../components/FAQSection";
import RelatedTools from "../../../components/RelatedTools";
import ShareButtons from "../../../components/ShareButtons";

// === Shared modules (audit refactor) ===
import { KAABA_LAT, KAABA_LNG, C, ALIGNED_ON, ALIGNED_OFF } from "@/app/lib/qibla-camera/constants";
import {
  lerp, clamp, lerpAngle, angleDiff,
  calcQiblaBearing, calcDistanceKm as calcDistance,
  estimateMagneticDeclination, computeConfidence
} from "@/app/lib/qibla-camera/math";
import { ParticleSystem } from "@/app/lib/qibla-camera/particles";
import { drawCompassRose, drawQiblaPointer } from "@/app/lib/qibla-camera/draw";
import { useCompass } from "@/app/hooks/use-compass";
import { useCamera } from "@/app/hooks/use-camera";

/* ══════════════════════════════════════════════════════════════
   Localization helper + تطبيع البحث العربي
   ══════════════════════════════════════════════════════════════ */
type CityInfo = { lat: number; lng: number; ar: string; en?: string; alt?: string[]; country: string };

const CITIES: Record<string, CityInfo> = {
  /* السعودية */
  "mecca-sa": { lat: 21.4225, lng: 39.8262, ar: "مكة المكرمة", en: "Mecca", alt: ["makkah","makka","مكه"], country: "sa" },
  "medina-sa": { lat: 24.5247, lng: 39.5692, ar: "المدينة المنورة", en: "Medina", alt: ["madinah","madina","المدينه"], country: "sa" },
  "riyadh-sa": { lat: 24.7136, lng: 46.6753, ar: "الرياض", en: "Riyadh", alt: ["ar-riyadh"], country: "sa" },
  "jeddah-sa": { lat: 21.5433, lng: 39.1728, ar: "جدة", en: "Jeddah", alt: ["jedda","judda","جده"], country: "sa" },
  "dammam-sa": { lat: 26.4207, lng: 50.0888, ar: "الدمام", en: "Dammam", country: "sa" },
  "khobar-sa": { lat: 26.2172, lng: 50.1971, ar: "الخبر", en: "Khobar", country: "sa" },
  "taif-sa": { lat: 21.2703, lng: 40.4158, ar: "الطائف", en: "Taif", country: "sa" },
  "abha-sa": { lat: 18.2465, lng: 42.5117, ar: "أبها", en: "Abha", country: "sa" },
  "tabuk-sa": { lat: 28.3838, lng: 36.5550, ar: "تبوك", en: "Tabuk", country: "sa" },
  "buraidah-sa": { lat: 26.3260, lng: 43.9750, ar: "بريدة", en: "Buraidah", country: "sa" },
  /* مصر */
  "cairo-eg": { lat: 30.0444, lng: 31.2357, ar: "القاهرة", en: "Cairo", alt: ["al-qahirah","القاهره"], country: "eg" },
  "alexandria-eg": { lat: 31.2001, lng: 29.9187, ar: "الإسكندرية", en: "Alexandria", alt: ["الاسكندرية","الاسكندريه","iskandariya"], country: "eg" },
  "giza-eg": { lat: 30.0131, lng: 31.2089, ar: "الجيزة", en: "Giza", country: "eg" },
  "mansoura-eg": { lat: 31.0409, lng: 31.3785, ar: "المنصورة", en: "Mansoura", country: "eg" },
  "tanta-eg": { lat: 30.7865, lng: 31.0004, ar: "طنطا", en: "Tanta", country: "eg" },
  "asyut-eg": { lat: 27.1783, lng: 31.1859, ar: "أسيوط", en: "Asyut", country: "eg" },
  "aswan-eg": { lat: 24.0889, lng: 32.8998, ar: "أسوان", en: "Aswan", country: "eg" },
  "luxor-eg": { lat: 25.6872, lng: 32.6396, ar: "الأقصر", en: "Luxor", country: "eg" },
  "portsaid-eg": { lat: 31.2653, lng: 32.3019, ar: "بورسعيد", en: "Port Said", country: "eg" },
  "suez-eg": { lat: 29.9668, lng: 32.5498, ar: "السويس", en: "Suez", country: "eg" },
  "ismailia-eg": { lat: 30.5965, lng: 32.2715, ar: "الإسماعيلية", en: "Ismailia", country: "eg" },
  "sharm-eg": { lat: 27.9158, lng: 34.3300, ar: "شرم الشيخ", en: "Sharm El Sheikh", country: "eg" },
  "hurghada-eg": { lat: 27.2579, lng: 33.8116, ar: "الغردقة", en: "Hurghada", country: "eg" },
  /* الإمارات */
  "dubai-ae": { lat: 25.2048, lng: 55.2708, ar: "دبي", en: "Dubai", country: "ae" },
  "abudhabi-ae": { lat: 24.4539, lng: 54.3773, ar: "أبوظبي", en: "Abu Dhabi", alt: ["abu dhabi","ابو ظبي"], country: "ae" },
  "sharjah-ae": { lat: 25.3463, lng: 55.4209, ar: "الشارقة", en: "Sharjah", country: "ae" },
  "ajman-ae": { lat: 25.4052, lng: 55.5136, ar: "عجمان", en: "Ajman", country: "ae" },
  "fujairah-ae": { lat: 25.1288, lng: 56.3265, ar: "الفجيرة", en: "Fujairah", country: "ae" },
  "rak-ae": { lat: 25.7895, lng: 55.9432, ar: "رأس الخيمة", en: "Ras Al Khaimah", alt: ["ras al khaimah","راس الخيمة"], country: "ae" },
  "alain-ae": { lat: 24.2075, lng: 55.7447, ar: "العين", en: "Al Ain", country: "ae" },
  /* الخليج */
  "doha-qa": { lat: 25.2854, lng: 51.5310, ar: "الدوحة", en: "Doha", country: "qa" },
  "alrayyan-qa": { lat: 25.2919, lng: 51.4244, ar: "الريان", en: "Al Rayyan", country: "qa" },
  "kuwait-kw": { lat: 29.3759, lng: 47.9774, ar: "مدينة الكويت", en: "Kuwait City", country: "kw" },
  "manama-bh": { lat: 26.2285, lng: 50.5860, ar: "المنامة", en: "Manama", country: "bh" },
  "muscat-om": { lat: 23.5880, lng: 58.3829, ar: "مسقط", en: "Muscat", country: "om" },
  "salalah-om": { lat: 17.0195, lng: 54.0898, ar: "صلالة", en: "Salalah", country: "om" },
  /* العراق */
  "baghdad-iq": { lat: 33.3152, lng: 44.3661, ar: "بغداد", en: "Baghdad", country: "iq" },
  "basra-iq": { lat: 30.5081, lng: 47.7804, ar: "البصرة", en: "Basra", country: "iq" },
  "mosul-iq": { lat: 36.3448, lng: 43.1467, ar: "الموصل", en: "Mosul", country: "iq" },
  "erbil-iq": { lat: 36.1900, lng: 44.0089, ar: "أربيل", en: "Erbil", country: "iq" },
  "najaf-iq": { lat: 32.0009, lng: 44.3345, ar: "النجف", en: "Najaf", country: "iq" },
  "karbala-iq": { lat: 32.6160, lng: 44.0244, ar: "كربلاء", en: "Karbala", country: "iq" },
  /* بلاد الشام */
  "amman-jo": { lat: 31.9454, lng: 35.9284, ar: "عمّان", en: "Amman", alt: ["عمان"], country: "jo" },
  "aqaba-jo": { lat: 29.5321, lng: 35.0063, ar: "العقبة", en: "Aqaba", country: "jo" },
  "irbid-jo": { lat: 32.5556, lng: 35.8500, ar: "إربد", en: "Irbid", country: "jo" },
  "beirut-lb": { lat: 33.8938, lng: 35.5018, ar: "بيروت", en: "Beirut", country: "lb" },
  "tripoli-lb": { lat: 34.4367, lng: 35.8497, ar: "طرابلس (لبنان)", en: "Tripoli (LB)", country: "lb" },
  "damascus-sy": { lat: 33.5138, lng: 36.2765, ar: "دمشق", en: "Damascus", country: "sy" },
  "aleppo-sy": { lat: 36.2021, lng: 37.1343, ar: "حلب", en: "Aleppo", country: "sy" },
  "homs-sy": { lat: 34.7324, lng: 36.7132, ar: "حمص", en: "Homs", country: "sy" },
  "latakia-sy": { lat: 35.5211, lng: 35.7910, ar: "اللاذقية", en: "Latakia", country: "sy" },
  "jerusalem-ps": { lat: 31.7683, lng: 35.2137, ar: "القدس", en: "Jerusalem", alt: ["al-quds"], country: "ps" },
  "gaza-ps": { lat: 31.5017, lng: 34.4667, ar: "غزة", en: "Gaza", country: "ps" },
  "nablus-ps": { lat: 32.2211, lng: 35.2544, ar: "نابلس", en: "Nablus", country: "ps" },
  "hebron-ps": { lat: 31.5326, lng: 35.0998, ar: "الخليل", en: "Hebron", country: "ps" },
  /* المغرب العربي */
  "casablanca-ma": { lat: 33.5731, lng: -7.5898, ar: "الدار البيضاء", en: "Casablanca", country: "ma" },
  "rabat-ma": { lat: 34.0209, lng: -6.8416, ar: "الرباط", en: "Rabat", country: "ma" },
  "marrakesh-ma": { lat: 31.6295, lng: -7.9811, ar: "مراكش", en: "Marrakesh", alt: ["marrakech"], country: "ma" },
  "fez-ma": { lat: 34.0181, lng: -5.0078, ar: "فاس", en: "Fez", alt: ["fes"], country: "ma" },
  "tangier-ma": { lat: 35.7595, lng: -5.8340, ar: "طنجة", en: "Tangier", country: "ma" },
  "agadir-ma": { lat: 30.4278, lng: -9.5981, ar: "أكادير", en: "Agadir", country: "ma" },
  "algiers-dz": { lat: 36.7538, lng: 3.0588, ar: "الجزائر", en: "Algiers", country: "dz" },
  "oran-dz": { lat: 35.6971, lng: -0.6337, ar: "وهران", en: "Oran", country: "dz" },
  "constantine-dz": { lat: 36.3650, lng: 6.6147, ar: "قسنطينة", en: "Constantine", country: "dz" },
  "annaba-dz": { lat: 36.9000, lng: 7.7667, ar: "عنابة", en: "Annaba", country: "dz" },
  "tunis-tn": { lat: 36.8065, lng: 10.1815, ar: "تونس", en: "Tunis", country: "tn" },
  "sfax-tn": { lat: 34.7398, lng: 10.7600, ar: "صفاقس", en: "Sfax", country: "tn" },
  "sousse-tn": { lat: 35.8256, lng: 10.6369, ar: "سوسة", en: "Sousse", country: "tn" },
  "tripoli-ly": { lat: 32.8872, lng: 13.1913, ar: "طرابلس (ليبيا)", en: "Tripoli (LY)", country: "ly" },
  "benghazi-ly": { lat: 32.1194, lng: 20.0868, ar: "بنغازي", en: "Benghazi", country: "ly" },
  "misrata-ly": { lat: 32.3754, lng: 15.0925, ar: "مصراتة", en: "Misrata", country: "ly" },
  "khartoum-sd": { lat: 15.5007, lng: 32.5599, ar: "الخرطوم", en: "Khartoum", country: "sd" },
  "portsudan-sd": { lat: 19.6158, lng: 37.2164, ar: "بورتسودان", en: "Port Sudan", country: "sd" },
  "nouakchott-mr": { lat: 18.0735, lng: -15.9582, ar: "نواكشوط", en: "Nouakchott", country: "mr" },
  "mogadishu-so": { lat: 2.0469, lng: 45.3182, ar: "مقديشو", en: "Mogadishu", country: "so" },
  "sanaa-ye": { lat: 15.3694, lng: 44.1910, ar: "صنعاء", en: "Sanaa", country: "ye" },
  "aden-ye": { lat: 12.7794, lng: 45.0367, ar: "عدن", en: "Aden", country: "ye" },
  /* تركيا */
  "istanbul-tr": { lat: 41.0082, lng: 28.9784, ar: "إسطنبول", en: "Istanbul", alt: ["اسطنبول"], country: "tr" },
  "ankara-tr": { lat: 39.9334, lng: 32.8597, ar: "أنقرة", en: "Ankara", country: "tr" },
  "izmir-tr": { lat: 38.4192, lng: 27.1287, ar: "إزمير", en: "Izmir", country: "tr" },
  "bursa-tr": { lat: 40.1826, lng: 29.0669, ar: "بورصة", en: "Bursa", country: "tr" },
  "antalya-tr": { lat: 36.8969, lng: 30.7133, ar: "أنطاليا", en: "Antalya", country: "tr" },
  "konya-tr": { lat: 37.8746, lng: 32.4932, ar: "قونية", en: "Konya", country: "tr" },
  "gaziantep-tr": { lat: 37.0662, lng: 37.3833, ar: "غازي عنتاب", en: "Gaziantep", country: "tr" },
  "trabzon-tr": { lat: 41.0027, lng: 39.7168, ar: "طرابزون", en: "Trabzon", country: "tr" },
  /* آسيا */
  "karachi-pk": { lat: 24.8607, lng: 67.0011, ar: "كراتشي", en: "Karachi", country: "pk" },
  "lahore-pk": { lat: 31.5497, lng: 74.3436, ar: "لاهور", en: "Lahore", country: "pk" },
  "islamabad-pk": { lat: 33.6844, lng: 73.0479, ar: "إسلام آباد", en: "Islamabad", country: "pk" },
  "peshawar-pk": { lat: 34.0151, lng: 71.5249, ar: "بيشاور", en: "Peshawar", country: "pk" },
  "quetta-pk": { lat: 30.1798, lng: 66.9750, ar: "كويتا", en: "Quetta", country: "pk" },
  "dhaka-bd": { lat: 23.8103, lng: 90.4125, ar: "دكا", en: "Dhaka", country: "bd" },
  "chittagong-bd": { lat: 22.3569, lng: 91.7832, ar: "شيتاغونغ", en: "Chittagong", country: "bd" },
  "kabul-af": { lat: 34.5553, lng: 69.2075, ar: "كابول", en: "Kabul", country: "af" },
  "tehran-ir": { lat: 35.6892, lng: 51.3890, ar: "طهران", en: "Tehran", country: "ir" },
  "mashhad-ir": { lat: 36.2605, lng: 59.6168, ar: "مشهد", en: "Mashhad", country: "ir" },
  "isfahan-ir": { lat: 32.6546, lng: 51.6680, ar: "أصفهان", en: "Isfahan", country: "ir" },
  "jakarta-id": { lat: -6.2088, lng: 106.8456, ar: "جاكرتا", en: "Jakarta", country: "id" },
  "surabaya-id": { lat: -7.2575, lng: 112.7521, ar: "سورابايا", en: "Surabaya", country: "id" },
  "bandung-id": { lat: -6.9175, lng: 107.6191, ar: "باندونغ", en: "Bandung", country: "id" },
  "medan-id": { lat: 3.5952, lng: 98.6722, ar: "ميدان", en: "Medan", country: "id" },
  "kualalumpur-my": { lat: 3.1390, lng: 101.6869, ar: "كوالالمبور", en: "Kuala Lumpur", country: "my" },
  "penang-my": { lat: 5.4141, lng: 100.3288, ar: "بينانغ", en: "Penang", country: "my" },
  "singapore-sg": { lat: 1.3521, lng: 103.8198, ar: "سنغافورة", en: "Singapore", country: "sg" },
  "manila-ph": { lat: 14.5995, lng: 120.9842, ar: "مانيلا", en: "Manila", country: "ph" },
  "bangkok-th": { lat: 13.7563, lng: 100.5018, ar: "بانكوك", en: "Bangkok", country: "th" },
  "delhi-in": { lat: 28.6139, lng: 77.2090, ar: "دلهي", en: "Delhi", country: "in" },
  "mumbai-in": { lat: 19.0760, lng: 72.8777, ar: "مومباي", en: "Mumbai", country: "in" },
  "hyderabad-in": { lat: 17.3850, lng: 78.4867, ar: "حيدر آباد", en: "Hyderabad", country: "in" },
  "bangalore-in": { lat: 12.9716, lng: 77.5946, ar: "بنغالور", en: "Bangalore", country: "in" },
  "kolkata-in": { lat: 22.5726, lng: 88.3639, ar: "كولكاتا", en: "Kolkata", country: "in" },
  "chennai-in": { lat: 13.0827, lng: 80.2707, ar: "تشيناي", en: "Chennai", country: "in" },
  /* أوروبا */
  "london-gb": { lat: 51.5074, lng: -0.1278, ar: "لندن", en: "London", country: "gb" },
  "manchester-gb": { lat: 53.4808, lng: -2.2426, ar: "مانشستر", en: "Manchester", country: "gb" },
  "birmingham-gb": { lat: 52.4862, lng: -1.8904, ar: "برمنغهام", en: "Birmingham", country: "gb" },
  "paris-fr": { lat: 48.8566, lng: 2.3522, ar: "باريس", en: "Paris", country: "fr" },
  "marseille-fr": { lat: 43.2965, lng: 5.3698, ar: "مرسيليا", en: "Marseille", country: "fr" },
  "lyon-fr": { lat: 45.7640, lng: 4.8357, ar: "ليون", en: "Lyon", country: "fr" },
  "berlin-de": { lat: 52.5200, lng: 13.4050, ar: "برلين", en: "Berlin", country: "de" },
  "hamburg-de": { lat: 53.5511, lng: 9.9937, ar: "هامبورغ", en: "Hamburg", country: "de" },
  "munich-de": { lat: 48.1351, lng: 11.5820, ar: "ميونخ", en: "Munich", country: "de" },
  "frankfurt-de": { lat: 50.1109, lng: 8.6821, ar: "فرانكفورت", en: "Frankfurt", country: "de" },
  "madrid-es": { lat: 40.4168, lng: -3.7038, ar: "مدريد", en: "Madrid", country: "es" },
  "barcelona-es": { lat: 41.3851, lng: 2.1734, ar: "برشلونة", en: "Barcelona", country: "es" },
  "rome-it": { lat: 41.9028, lng: 12.4964, ar: "روما", en: "Rome", country: "it" },
  "milan-it": { lat: 45.4642, lng: 9.1900, ar: "ميلانو", en: "Milan", country: "it" },
  "amsterdam-nl": { lat: 52.3676, lng: 4.9041, ar: "أمستردام", en: "Amsterdam", country: "nl" },
  "brussels-be": { lat: 50.8503, lng: 4.3517, ar: "بروكسل", en: "Brussels", country: "be" },
  "vienna-at": { lat: 48.2082, lng: 16.3738, ar: "فيينا", en: "Vienna", country: "at" },
  "stockholm-se": { lat: 59.3293, lng: 18.0686, ar: "ستوكهولم", en: "Stockholm", country: "se" },
  "oslo-no": { lat: 59.9139, lng: 10.7522, ar: "أوسلو", en: "Oslo", country: "no" },
  "copenhagen-dk": { lat: 55.6761, lng: 12.5683, ar: "كوبنهاغن", en: "Copenhagen", country: "dk" },
  "moscow-ru": { lat: 55.7558, lng: 37.6173, ar: "موسكو", en: "Moscow", country: "ru" },
  "kazan-ru": { lat: 55.8304, lng: 49.0661, ar: "قازان", en: "Kazan", country: "ru" },
  "athens-gr": { lat: 37.9838, lng: 23.7275, ar: "أثينا", en: "Athens", country: "gr" },
  /* أمريكا الشمالية */
  "newyork-us": { lat: 40.7128, lng: -74.0060, ar: "نيويورك", en: "New York", country: "us" },
  "losangeles-us": { lat: 34.0522, lng: -118.2437, ar: "لوس أنجلوس", en: "Los Angeles", country: "us" },
  "chicago-us": { lat: 41.8781, lng: -87.6298, ar: "شيكاغو", en: "Chicago", country: "us" },
  "houston-us": { lat: 29.7604, lng: -95.3698, ar: "هيوستن", en: "Houston", country: "us" },
  "dallas-us": { lat: 32.7767, lng: -96.7970, ar: "دالاس", en: "Dallas", country: "us" },
  "sanfrancisco-us": { lat: 37.7749, lng: -122.4194, ar: "سان فرانسيسكو", en: "San Francisco", country: "us" },
  "washington-us": { lat: 38.9072, lng: -77.0369, ar: "واشنطن", en: "Washington DC", country: "us" },
  "detroit-us": { lat: 42.3314, lng: -83.0458, ar: "ديترويت", en: "Detroit", country: "us" },
  "miami-us": { lat: 25.7617, lng: -80.1918, ar: "ميامي", en: "Miami", country: "us" },
  "toronto-ca": { lat: 43.6532, lng: -79.3832, ar: "تورنتو", en: "Toronto", country: "ca" },
  "montreal-ca": { lat: 45.5017, lng: -73.5673, ar: "مونتريال", en: "Montreal", country: "ca" },
  "vancouver-ca": { lat: 49.2827, lng: -123.1207, ar: "فانكوفر", en: "Vancouver", country: "ca" },
  "ottawa-ca": { lat: 45.4215, lng: -75.6972, ar: "أوتاوا", en: "Ottawa", country: "ca" },
  "calgary-ca": { lat: 51.0447, lng: -114.0719, ar: "كالغاري", en: "Calgary", country: "ca" },
  /* أوقيانوسيا وأخرى */
  "sydney-au": { lat: -33.8688, lng: 151.2093, ar: "سيدني", en: "Sydney", country: "au" },
  "melbourne-au": { lat: -37.8136, lng: 144.9631, ar: "ملبورن", en: "Melbourne", country: "au" },
  "brisbane-au": { lat: -27.4698, lng: 153.0251, ar: "بريسبان", en: "Brisbane", country: "au" },
  "perth-au": { lat: -31.9505, lng: 115.8605, ar: "بيرث", en: "Perth", country: "au" },
  "auckland-nz": { lat: -36.8485, lng: 174.7633, ar: "أوكلاند", en: "Auckland", country: "nz" },
  "tokyo-jp": { lat: 35.6762, lng: 139.6503, ar: "طوكيو", en: "Tokyo", country: "jp" },
  "osaka-jp": { lat: 34.6937, lng: 135.5023, ar: "أوساكا", en: "Osaka", country: "jp" },
  "seoul-kr": { lat: 37.5665, lng: 126.9780, ar: "سيول", en: "Seoul", country: "kr" },
  "beijing-cn": { lat: 39.9042, lng: 116.4074, ar: "بكين", en: "Beijing", country: "cn" },
  "shanghai-cn": { lat: 31.2304, lng: 121.4737, ar: "شنغهاي", en: "Shanghai", country: "cn" },
  /* أفريقيا */
  "lagos-ng": { lat: 6.5244, lng: 3.3792, ar: "لاغوس", en: "Lagos", country: "ng" },
  "abuja-ng": { lat: 9.0765, lng: 7.3986, ar: "أبوجا", en: "Abuja", country: "ng" },
  "nairobi-ke": { lat: -1.2921, lng: 36.8219, ar: "نيروبي", en: "Nairobi", country: "ke" },
  "addisababa-et": { lat: 9.0320, lng: 38.7469, ar: "أديس أبابا", en: "Addis Ababa", country: "et" },
  "capetown-za": { lat: -33.9249, lng: 18.4241, ar: "كيب تاون", en: "Cape Town", country: "za" },
  "johannesburg-za": { lat: -26.2041, lng: 28.0473, ar: "جوهانسبرغ", en: "Johannesburg", country: "za" },
  "dakar-sn": { lat: 14.7167, lng: -17.4677, ar: "داكار", en: "Dakar", country: "sn" },
};

const COUNTRIES: Record<string, { ar: string; en: string; cities: string[] }> = {
  sa: { ar: "السعودية", en: "Saudi Arabia", cities: ["mecca-sa","medina-sa","riyadh-sa","jeddah-sa","dammam-sa","khobar-sa","taif-sa","abha-sa","tabuk-sa","buraidah-sa"] },
  eg: { ar: "مصر", en: "Egypt", cities: ["cairo-eg","alexandria-eg","giza-eg","mansoura-eg","tanta-eg","asyut-eg","aswan-eg","luxor-eg","portsaid-eg","suez-eg","ismailia-eg","sharm-eg","hurghada-eg"] },
  ae: { ar: "الإمارات", en: "UAE", cities: ["dubai-ae","abudhabi-ae","sharjah-ae","ajman-ae","fujairah-ae","rak-ae","alain-ae"] },
  qa: { ar: "قطر", en: "Qatar", cities: ["doha-qa","alrayyan-qa"] },
  kw: { ar: "الكويت", en: "Kuwait", cities: ["kuwait-kw"] },
  bh: { ar: "البحرين", en: "Bahrain", cities: ["manama-bh"] },
  om: { ar: "عُمان", en: "Oman", cities: ["muscat-om","salalah-om"] },
  iq: { ar: "العراق", en: "Iraq", cities: ["baghdad-iq","basra-iq","mosul-iq","erbil-iq","najaf-iq","karbala-iq"] },
  jo: { ar: "الأردن", en: "Jordan", cities: ["amman-jo","aqaba-jo","irbid-jo"] },
  lb: { ar: "لبنان", en: "Lebanon", cities: ["beirut-lb","tripoli-lb"] },
  sy: { ar: "سوريا", en: "Syria", cities: ["damascus-sy","aleppo-sy","homs-sy","latakia-sy"] },
  ps: { ar: "فلسطين", en: "Palestine", cities: ["jerusalem-ps","gaza-ps","nablus-ps","hebron-ps"] },
  ma: { ar: "المغرب", en: "Morocco", cities: ["casablanca-ma","rabat-ma","marrakesh-ma","fez-ma","tangier-ma","agadir-ma"] },
  dz: { ar: "الجزائر", en: "Algeria", cities: ["algiers-dz","oran-dz","constantine-dz","annaba-dz"] },
  tn: { ar: "تونس", en: "Tunisia", cities: ["tunis-tn","sfax-tn","sousse-tn"] },
  ly: { ar: "ليبيا", en: "Libya", cities: ["tripoli-ly","benghazi-ly","misrata-ly"] },
  sd: { ar: "السودان", en: "Sudan", cities: ["khartoum-sd","portsudan-sd"] },
  mr: { ar: "موريتانيا", en: "Mauritania", cities: ["nouakchott-mr"] },
  so: { ar: "الصومال", en: "Somalia", cities: ["mogadishu-so"] },
  ye: { ar: "اليمن", en: "Yemen", cities: ["sanaa-ye","aden-ye"] },
  tr: { ar: "تركيا", en: "Turkey", cities: ["istanbul-tr","ankara-tr","izmir-tr","bursa-tr","antalya-tr","konya-tr","gaziantep-tr","trabzon-tr"] },
  pk: { ar: "باكستان", en: "Pakistan", cities: ["karachi-pk","lahore-pk","islamabad-pk","peshawar-pk","quetta-pk"] },
  bd: { ar: "بنغلاديش", en: "Bangladesh", cities: ["dhaka-bd","chittagong-bd"] },
  af: { ar: "أفغانستان", en: "Afghanistan", cities: ["kabul-af"] },
  ir: { ar: "إيران", en: "Iran", cities: ["tehran-ir","mashhad-ir","isfahan-ir"] },
  id: { ar: "إندونيسيا", en: "Indonesia", cities: ["jakarta-id","surabaya-id","bandung-id","medan-id"] },
  my: { ar: "ماليزيا", en: "Malaysia", cities: ["kualalumpur-my","penang-my"] },
  sg: { ar: "سنغافورة", en: "Singapore", cities: ["singapore-sg"] },
  ph: { ar: "الفلبين", en: "Philippines", cities: ["manila-ph"] },
  th: { ar: "تايلاند", en: "Thailand", cities: ["bangkok-th"] },
  in: { ar: "الهند", en: "India", cities: ["delhi-in","mumbai-in","hyderabad-in","bangalore-in","kolkata-in","chennai-in"] },
  gb: { ar: "بريطانيا", en: "United Kingdom", cities: ["london-gb","manchester-gb","birmingham-gb"] },
  fr: { ar: "فرنسا", en: "France", cities: ["paris-fr","marseille-fr","lyon-fr"] },
  de: { ar: "ألمانيا", en: "Germany", cities: ["berlin-de","hamburg-de","munich-de","frankfurt-de"] },
  es: { ar: "إسبانيا", en: "Spain", cities: ["madrid-es","barcelona-es"] },
  it: { ar: "إيطاليا", en: "Italy", cities: ["rome-it","milan-it"] },
  nl: { ar: "هولندا", en: "Netherlands", cities: ["amsterdam-nl"] },
  be: { ar: "بلجيكا", en: "Belgium", cities: ["brussels-be"] },
  at: { ar: "النمسا", en: "Austria", cities: ["vienna-at"] },
  se: { ar: "السويد", en: "Sweden", cities: ["stockholm-se"] },
  no: { ar: "النرويج", en: "Norway", cities: ["oslo-no"] },
  dk: { ar: "الدنمارك", en: "Denmark", cities: ["copenhagen-dk"] },
  ru: { ar: "روسيا", en: "Russia", cities: ["moscow-ru","kazan-ru"] },
  gr: { ar: "اليونان", en: "Greece", cities: ["athens-gr"] },
  us: { ar: "الولايات المتحدة", en: "United States", cities: ["newyork-us","losangeles-us","chicago-us","houston-us","dallas-us","sanfrancisco-us","washington-us","detroit-us","miami-us"] },
  ca: { ar: "كندا", en: "Canada", cities: ["toronto-ca","montreal-ca","vancouver-ca","ottawa-ca","calgary-ca"] },
  au: { ar: "أستراليا", en: "Australia", cities: ["sydney-au","melbourne-au","brisbane-au","perth-au"] },
  nz: { ar: "نيوزيلندا", en: "New Zealand", cities: ["auckland-nz"] },
  jp: { ar: "اليابان", en: "Japan", cities: ["tokyo-jp","osaka-jp"] },
  kr: { ar: "كوريا الجنوبية", en: "South Korea", cities: ["seoul-kr"] },
  cn: { ar: "الصين", en: "China", cities: ["beijing-cn","shanghai-cn"] },
  ng: { ar: "نيجيريا", en: "Nigeria", cities: ["lagos-ng","abuja-ng"] },
  ke: { ar: "كينيا", en: "Kenya", cities: ["nairobi-ke"] },
  et: { ar: "إثيوبيا", en: "Ethiopia", cities: ["addisababa-et"] },
  za: { ar: "جنوب أفريقيا", en: "South Africa", cities: ["capetown-za","johannesburg-za"] },
  sn: { ar: "السنغال", en: "Senegal", cities: ["dakar-sn"] },
};

/* ══════════════════════════════════════════════════════════════
   Localization helper + تطبيع البحث العربي
   ══════════════════════════════════════════════════════════════ */
type Locale = "ar" | "en" | "tr" | "id" | "fr";
const makeL = (locale: Locale) => (ar: string, en: string, tr = en, id = en, fr = en) => {
  switch (locale) {
    case "ar": return ar;
    case "tr": return tr;
    case "id": return id;
    case "fr": return fr;
    default: return en;
  }
};

/** يطبّع النص العربي: يزيل التشكيل، يوحّد الألف والياء والتاء المربوطة، يحول لأحرف صغيرة */
function normalize(s: string): string {
  if (!s) return "";
  return s
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0670]/g, "") // تشكيل
    .replace(/[إأآا]/g, "ا")
    .replace(/[ى]/g, "ي")
    .replace(/[ة]/g, "ه")
    .replace(/[ؤ]/g, "و")
    .replace(/[ئء]/g, "ي")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Ask for the camera with progressively looser constraints. Some Android
 * devices/browsers reject 1920x1080 or the facingMode ideal even though a
 * perfectly usable camera exists, which used to surface as "camera not working".
 */
async function requestCameraStream(): Promise<MediaStream> {
  const attempts: MediaStreamConstraints[] = [
    {
      video: {
        facingMode: { ideal: "environment" },
        width: { ideal: 1280 },
        height: { ideal: 720 },
      },
      audio: false,
    },
    { video: { facingMode: { ideal: "environment" } }, audio: false },
    { video: true, audio: false },
  ];

  let lastError: any;
  for (const constraints of attempts) {
    try {
      return await navigator.mediaDevices.getUserMedia(constraints);
    } catch (error: any) {
      lastError = error;
      // A permission denial will not be fixed by loosening the constraints.
      if (error?.name === "NotAllowedError" || error?.name === "SecurityError") {
        throw error;
      }
    }
  }
  throw lastError;
}

function isIOSDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent || "";
  if (/iPad|iPhone|iPod/i.test(ua)) return true;
  return navigator.platform === "MacIntel" && (navigator.maxTouchPoints || 0) > 1;
}

/* ══════════════════════════════════════════════════════════════
   Compass calibration guide — shown before the first camera start
   (figure-8 path, three practical checks, then continue)
   ══════════════════════════════════════════════════════════════ */
const CALIBRATION_GUIDE_KEY = "qibla_calibration_guide_v1";
const HEADING_FLIP_KEY = "qibla_heading_flip_v1";

const FIGURE8_PATH = (() => {
  const cx = 150;
  const cy = 62;
  const a = 108;
  const b = 40;
  const steps = 180;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const theta = (i / steps) * Math.PI * 2;
    const x = cx + a * Math.cos(theta);
    const y = cy + b * Math.sin(theta) * Math.cos(theta);
    d += `${i === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
  }
  return d;
})();

function CompassCalibrationGuide({
  L,
  onStart,
  onSkip,
}: {
  L: (ar: string, en: string, tr?: string, id?: string, fr?: string) => string;
  onStart: () => void;
  onSkip: () => void;
}) {
  const [reduceMotion, setReduceMotion] = useState(false);
  useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    setReduceMotion(Boolean(query?.matches));
    const onChange = (event: MediaQueryListEvent) => setReduceMotion(event.matches);
    query?.addEventListener?.("change", onChange);
    return () => query?.removeEventListener?.("change", onChange);
  }, []);

  const steps = [
    L("امسك الموبايل بشكل مستقيم", "Hold the phone upright", "Telefonu dik tutun", "Pegang ponsel tegak", "Tenez le téléphone droit"),
    L("ارسم رقم ٨ في الهوا ٣ مرات", "Draw a figure 8 three times", "Havada 3 kez 8 çizin", "Gambar angka 8 tiga kali", "Décrivez un 8 trois fois"),
    L("ابعد عن المعادن والسماعات", "Keep away from metal and speakers", "Metal ve hoparlörlerden uzak durun", "Jauhkan dari logam dan speaker", "Éloignez-vous du métal et des haut-parleurs"),
  ];

  return (
    <div
      className="absolute inset-0 z-40 overflow-y-auto bg-[#FBF7EE] text-[#083B2E]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="calibration-guide-title"
    >
      <div className="mx-auto flex min-h-full w-full max-w-md flex-col justify-center px-5 py-8">
        <div className="mb-3 flex items-center justify-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C89B3C]" aria-hidden="true" />
          <span className="text-[10px] font-black uppercase tracking-[0.18em] text-[#083B2E]">
            {L("تهيئة البوصلة", "Compass setup", "Pusula kurulumu", "Pengaturan kompas", "Réglage de la boussole")}
          </span>
        </div>

        <h2 id="calibration-guide-title" className="text-center text-2xl font-black leading-9 text-[#083B2E]">
          {L("خلّي الاتجاه أدق", "Make the direction accurate", "Yönü daha doğru yapın", "Buat arah lebih akurat", "Rendez la direction plus précise")}
        </h2>
        <p className="mx-auto mt-2 max-w-sm text-center text-sm leading-6 text-[#5E6B66]">
          {L(
            "البوصلة محتاجة معايرة قبل ما نحدد القبلة. حرّك الموبايل على شكل ٨ في الهوا ٣ مرات.",
            "The compass needs calibration before we find the Qibla. Move your phone in a figure 8 three times.",
            "Kıbleyi bulmadan önce pusulanın kalibrasyonu gerekir. Telefonu havada 3 kez 8 şeklinde hareket ettirin.",
            "Kompas perlu dikalibrasi sebelum menentukan kiblat. Gerakkan ponsel membentuk angka 8 tiga kali.",
            "La boussole doit être calibrée avant de trouver la Qibla. Déplacez le téléphone en 8 trois fois."
          )}
        </p>

        <div className="mt-6 rounded-[26px] border border-[#0C5A46]/10 bg-[#07251D] px-4 pb-3 pt-4 shadow-[0_18px_40px_rgba(8,59,46,0.16)]">
          <svg viewBox="0 0 300 124" className="h-32 w-full" aria-hidden="true">
            <path d={FIGURE8_PATH} fill="none" stroke="#E6BE63" strokeOpacity="0.34" strokeWidth="1.6" strokeLinecap="round" />
            {reduceMotion ? (
              <>
                <circle cx="258" cy="62" r="14" fill="#E6BE63" opacity="0.16" />
                <circle cx="258" cy="62" r="5" fill="#F2DCA8" />
              </>
            ) : (
              <>
                <circle r="14" fill="#E6BE63" opacity="0.16">
                  <animateMotion dur="2.4s" repeatCount="indefinite" path={FIGURE8_PATH} />
                </circle>
                <circle r="5" fill="#F2DCA8">
                  <animateMotion dur="2.4s" repeatCount="indefinite" path={FIGURE8_PATH} />
                </circle>
              </>
            )}
          </svg>
          <p className="text-center text-[11px] font-semibold text-[#F2DCA8]">
            {L("حرّك الموبايل على شكل ٨", "Move the phone in a figure 8", "Telefonu 8 şeklinde hareket ettirin", "Gerakkan ponsel membentuk 8", "Déplacez le téléphone en 8")}
          </p>
        </div>

        <ol className="mt-5 space-y-2.5">
          {steps.map((step, index) => (
            <li
              key={step}
              className="flex items-center gap-3 rounded-2xl border border-[#0C5A46]/10 bg-white px-4 py-3 text-sm font-semibold text-[#123B31] shadow-[0_1px_2px_rgba(8,59,46,0.04)]"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E6BE63]/30 text-[11px] font-black text-[#083B2E]" aria-hidden="true">
                {index + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <button
          type="button"
          onClick={onStart}
          autoFocus
          className="mt-7 w-full rounded-2xl bg-[#0C5A46] px-6 py-4 text-sm font-black text-white shadow-lg shadow-[#0C5A46]/20 transition-colors hover:bg-[#083B2E] active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
        >
          🧭 {L("متابعة", "Continue", "Devam", "Lanjutkan", "Continuer")}
        </button>
        <button
          type="button"
          onClick={onSkip}
          className="mx-auto mt-3 rounded-lg px-3 py-2 text-xs font-semibold text-[#5E6B66] underline decoration-[#5E6B66]/30 underline-offset-4 transition-colors hover:text-[#083B2E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
        >
          {L("تخطي المعايرة الآن", "Skip calibration for now", "Kalibrasyonu şimdilik atla", "Lewati kalibrasi", "Passer la calibration")}
        </button>
        <p className="mx-auto mt-3 max-w-xs text-center text-[11px] leading-5 text-[#5E6B66]">
          {L(
            "هيظهر تنبيه تاني لو دقة البوصلة ضعفت، وتقدر تعيد المعايرة من شارة الجودة.",
            "You'll see a reminder if accuracy drops, and you can reopen this guide from the quality badge.",
            "Doğruluk düşerse bir hatırlatma görürsünüz; kalite rozetinden bu rehberi yeniden açabilirsiniz.",
            "Pengingat akan muncul jika akurasi menurun; buka lagi panduan dari lencana kualitas.",
            "Un rappel apparaît si la précision baisse ; rouvrez ce guide depuis le badge de qualité."
          )}
        </p>
        <p className="mx-auto mt-2 max-w-xs text-center text-[11px] leading-5 text-[#0C5A46]">
          {L(
            "لو القبلة معكوسة 180° بالضبط، استخدم زر ⇅ 180° أعلى الشاشة.",
            "If the Qibla is exactly reversed, use the ⇅ 180° button at the top.",
            "Kıble tam 180° ters görünüyorsa üstteki ⇅ 180° düğmesini kullanın.",
            "Jika kiblat persis terbalik 180°, gunakan tombol ⇅ 180° di atas.",
            "Si la Qibla est exactement inversée, utilisez le bouton ⇅ 180° en haut."
          )}
        </p>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   ARCamera — نسخة محسّنة (Priority 0 fixes)
   • قراءة موحّدة للبوصلة: iOS webkitCompassHeading أولاً،
     ثم deviceorientationabsolute، ثم deviceorientation (مع تنبيه non-absolute)
   • بدون تصحيح لدوران الشاشة — نفس منطق نسخة الويب المرجعية
   • كشف معايرة يعتمد على absolute + jitter داخل نافذة زمنية
     (لا يطلب المعايرة لمجرد ثبات القراءة)
   • تطبيق الانحراف المغناطيسي حسب المصدر (iOS لا يحتاج)
   • شارة "تقريبي" + مؤشر جودة/ثقة
   • لقطة شاشة مطابقة للـ object-cover في الفيديو
   • تنظيف كامل: rAF, timers, wakeLock, stream, orientation listener
   • تعيين حد أدنى لجاهزية الفيديو قبل الرسم
   ══════════════════════════════════════════════════════════════ */
function ARCamera({
  lat, lng, bearing, onBack, locale, cityName, initialCompassOnly = false,
}: {
  lat: number; lng: number; bearing: number;
  onBack: () => void;
  locale: Locale;
  cityName?: string;
  initialCompassOnly?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const wakeLockRef = useRef<any>(null);
  const idleTimerRef = useRef<any>(null);

  const headingRef = useRef(-1);            // قراءة خام (بعد التصحيحات)
  const smoothHeadingRef = useRef(-1);
  const revealProgressRef = useRef(0);
  const rafRef = useRef(0);
  const particlesRef = useRef(new ParticleSystem());
  const declinationRef = useRef(0);
  const frameCountRef = useRef(0);
  const lastFrameTimeRef = useRef(0);
  const lastActivityRef = useRef(0);
  const calibReadingsRef = useRef<number[]>([]);
  const motionPermissionAskedRef = useRef(false);

  // مصدر البيانات: absolute حقيقية أم لا
  const isAbsoluteRef = useRef(false);
  const calibratingRef = useRef(false);
  const alignedSpeakRef = useRef(0);
  const confidenceRef = useRef(0.5);
  const voiceOnRef = useRef(false);
  const localeRef = useRef<Locale>(locale);
  const bearingRef = useRef(bearing);

  // Camera lifecycle guards (prevents rebinds, double starts and late setState)
  const unmountedRef = useRef(false);
  const startingCameraRef = useRef(false);
  const cameraGenRef = useRef(0);

  // Sensor state shared with the render loop without re-registering listeners
  const hasSensorRef = useRef(true);
  const uprightModeRef = useRef(true);
  const lastSensorUiRef = useRef(0);
  const compassOnlyRef = useRef(initialCompassOnly);
  const headingFlipRef = useRef(0);

  const [cameraReady, setCameraReady] = useState(false);
  const [camError, setCamError] = useState("");
  const [camErrorKind, setCamErrorKind] = useState<"" | "insecure" | "denied" | "notfound" | "inuse" | "other">("");
  const [calibrating, setCalibrating] = useState(false);
  const [needsMotionPermission, setNeedsMotionPermission] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [voiceOn, setVoiceOn] = useState(false);
  const [hasSensor, setHasSensor] = useState(true);
  const [isAbsolute, setIsAbsolute] = useState(false);
  const [confidence, setConfidence] = useState(0.5);
  const [srMessage, setSrMessage] = useState(""); // نص حي لقارئ الشاشة
  const [compassOnly, setCompassOnly] = useState(initialCompassOnly);
  const [showCalibrationGuide, setShowCalibrationGuide] = useState(false);
  const [headingFlip, setHeadingFlip] = useState<0 | 180>(0);
  const [sensorAttempt, setSensorAttempt] = useState(0);

  const L = useMemo(() => makeL(locale), [locale]);

  // احتفظ بالحالة الأخيرة داخل refs لتفادي إعادة بناء الحلقة
  useEffect(() => { voiceOnRef.current = voiceOn; }, [voiceOn]);
  useEffect(() => { localeRef.current = locale; }, [locale]);
  useEffect(() => { bearingRef.current = bearing; }, [bearing]);
  useEffect(() => { calibratingRef.current = calibrating; }, [calibrating]);
  useEffect(() => { compassOnlyRef.current = compassOnly; }, [compassOnly]);

  /* الانحراف المغناطيسي (محلياً) */
  useEffect(() => {
    declinationRef.current = estimateMagneticDeclination(lat, lng, new Date());
  }, [lat, lng]);

  /* تصحيح 180° اختياري — لبعض الأجهزة/المتصفحات التي ترجع الاتجاه معكوسًا */
  useEffect(() => {
    try {
      const stored = localStorage.getItem(HEADING_FLIP_KEY) === "1" ? 180 : 0;
      headingFlipRef.current = stored;
      setHeadingFlip(stored as 0 | 180);
    } catch {}
  }, []);

  /* Wake Lock */
  useEffect(() => {
    const acquire = async () => {
      try {
        // @ts-ignore
        if ("wakeLock" in navigator) {
          // @ts-ignore
          wakeLockRef.current = await navigator.wakeLock.request("screen");
        }
      } catch {}
    };
    acquire();
    const onVisibility = () => { if (document.visibilityState === "visible") acquire(); };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      try { wakeLockRef.current?.release?.(); } catch {}
      wakeLockRef.current = null;
    };
  }, []);

  /* إيقاف بث الكاميرا وتحرير الفيديو */
  const stopCameraStream = useCallback((updateState = true) => {
    const stream = streamRef.current;
    streamRef.current = null;
    try { stream?.getTracks().forEach((track) => track.stop()); } catch {}
    const video = videoRef.current;
    if (video) {
      try { video.pause(); video.srcObject = null; } catch {}
    }
    if (updateState) setCameraReady(false);
  }, []);

  /* تشغيل الكاميرا مع تصنيف الأخطاء + حماية من البدء المزدوج */
  const startCamera = useCallback(async () => {
    if (startingCameraRef.current) return;
    startingCameraRef.current = true;
    const generation = ++cameraGenRef.current;
    setCamError("");
    setCamErrorKind("");
    stopCameraStream();

    if (typeof window !== "undefined" && !window.isSecureContext) {
      setCamErrorKind("insecure");
      setCamError(L(
        "الكاميرا تحتاج اتصالاً آمناً (HTTPS).",
        "Camera requires a secure (HTTPS) connection.",
        "Kamera güvenli bağlantı (HTTPS) gerektirir.",
        "Kamera membutuhkan koneksi aman (HTTPS).",
        "La caméra nécessite HTTPS."
      ));
      startingCameraRef.current = false;
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      setCamErrorKind("notfound");
      setCamError(L(
        "متصفحك لا يدعم الكاميرا.",
        "Your browser does not support camera access.",
        "Tarayıcınız kamerayı desteklemiyor.",
        "Browser Anda tidak mendukung kamera.",
        "Votre navigateur ne prend pas en charge la caméra."
      ));
      startingCameraRef.current = false;
      return;
    }

    try {
      let stream = await requestCameraStream();

      // The screen may have been closed or the mode switched while permission
      // was pending: release the stream instead of leaking the camera.
      if (unmountedRef.current || generation !== cameraGenRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      // Prefer the rear camera. If the browser selected the selfie camera,
      // retry once with an exact rear-camera request. If the device genuinely
      // has no rear camera, keep the working stream and let the user correct
      // the heading with the ⇅ 180° control instead of blocking the camera.
      let facingMode: string | undefined;
      try {
        facingMode = stream.getVideoTracks()[0]?.getSettings?.().facingMode;
      } catch {
        // getSettings is optional; never let it abort the camera.
      }

      if (facingMode === "user") {
        try {
          const rearStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: { exact: "environment" } },
            audio: false,
          });
          if (unmountedRef.current || generation !== cameraGenRef.current) {
            rearStream.getTracks().forEach((track) => track.stop());
            stream.getTracks().forEach((track) => track.stop());
            return;
          }
          stream.getTracks().forEach((track) => track.stop());
          stream = rearStream;
        } catch {
          // Keep the selfie stream so the camera still works; the 180° button
          // is available if the heading appears reversed.
        }
      }

      if (unmountedRef.current || generation !== cameraGenRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      const video = videoRef.current;
      if (!video) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      streamRef.current = stream;
      video.srcObject = stream;
      try {
        await video.play();
      } catch (playError: any) {
        // Muted inline playback is normally allowed; ignore AbortError when the
        // element is torn down mid-play and still show the first frame.
        if (playError?.name !== "AbortError") {
          // Keep the stream: metadata can still paint the preview.
        }
      }

      if (!unmountedRef.current && generation === cameraGenRef.current) {
        setCameraReady(true);
      }
    } catch (err: any) {
      if (unmountedRef.current || generation !== cameraGenRef.current) return;
      const name = err?.name || "";
      if (name === "NotAllowedError" || name === "SecurityError") {
        setCamErrorKind("denied");
        setCamError(L(
          "تم رفض الوصول للكاميرا. اسمح بها من إعدادات الموقع في المتصفح.",
          "Camera access denied. Allow it in the browser site settings.",
          "Kamera erişimi reddedildi. Tarayıcı ayarlarından izin verin.",
          "Akses kamera ditolak. Izinkan di pengaturan situs browser.",
          "Accès caméra refusé. Autorisez-le dans les paramètres du site."
        ));
      } else if (name === "NotFoundError") {
        setCamErrorKind("notfound");
        setCamError(L(
          "لم يتم العثور على كاميرا خلفية.",
          "No rear camera found.",
          "Arka kamera bulunamadı.",
          "Kamera belakang tidak ditemukan.",
          "Aucune caméra arrière trouvée."
        ));
      } else if (name === "OverconstrainedError") {
        setCamErrorKind("other");
        setCamError(L(
          "تعذر تشغيل الكاميرا بالإعدادات المتاحة. جرّب متصفحًا آخر أو اسمح بالكاميرا من إعدادات الموقع.",
          "Could not start the camera with the available settings. Try another browser or allow camera access in site settings.",
          "Kamera mevcut ayarlarla başlatılamadı. Başka bir tarayıcı deneyin veya site ayarlarından kameraya izin verin.",
          "Kamera tidak dapat dimulai dengan pengaturan yang tersedia. Coba browser lain atau izinkan kamera di pengaturan situs.",
          "Impossible de démarrer la caméra avec les réglages disponibles. Essayez un autre navigateur ou autorisez la caméra dans les réglages du site."
        ));
      } else if (name === "NotReadableError" || name === "TrackStartError") {
        setCamErrorKind("inuse");
        setCamError(L(
          "الكاميرا مستخدمة من تطبيق آخر. أغلقه وحاول من جديد.",
          "Camera is used by another app. Close it and retry.",
          "Kamera başka bir uygulama tarafından kullanılıyor.",
          "Kamera sedang digunakan aplikasi lain.",
          "La caméra est utilisée par une autre application."
        ));
      } else {
        setCamErrorKind("other");
        setCamError(L(
          "تعذر تشغيل الكاميرا. حاول لاحقاً.",
          "Could not start camera. Try again later.",
          "Kamera başlatılamadı.",
          "Tidak dapat memulai kamera.",
          "Impossible de démarrer la caméra."
        ));
      }
    } finally {
      if (generation === cameraGenRef.current) {
        startingCameraRef.current = false;
      }
    }
  }, [L, stopCameraStream]);

  /* المعايرة أولاً، ثم تشغيل الكاميرا بعد نقرة صريحة من المستخدم */
  useEffect(() => {
    unmountedRef.current = false;
    let guideSeen = false;
    try { guideSeen = sessionStorage.getItem(CALIBRATION_GUIDE_KEY) === "1"; } catch {}
    setShowCalibrationGuide(!guideSeen);
    // Start the camera behind the calibration guide so the preview is ready
    // as soon as the guide is dismissed (matches the native screen behaviour).
    if (!compassOnlyRef.current) {
      void startCamera();
    }
    return () => {
      unmountedRef.current = true;
      cameraGenRef.current += 1;
      startingCameraRef.current = false;
      stopCameraStream(false);
    };
  }, [startCamera, stopCameraStream]);

  const dismissCalibrationGuide = useCallback(() => {
    try { sessionStorage.setItem(CALIBRATION_GUIDE_KEY, "1"); } catch {}
    setShowCalibrationGuide(false);
    if (!compassOnlyRef.current && !streamRef.current) {
      void startCamera();
    }
  }, [startCamera]);

  const toggleHeadingFlip = useCallback(() => {
    const next: 0 | 180 = headingFlipRef.current === 180 ? 0 : 180;
    const delta = next - headingFlipRef.current;
    headingFlipRef.current = next;
    setHeadingFlip(next);
    if (headingRef.current >= 0) {
      headingRef.current = (headingRef.current + delta + 360) % 360;
    }
    if (smoothHeadingRef.current >= 0) {
      smoothHeadingRef.current = (smoothHeadingRef.current + delta + 360) % 360;
    }
    // Do not let the 180° jump look like sensor jitter.
    calibReadingsRef.current = [];
    confidenceRef.current = 0.5;
    calibratingRef.current = false;
    setConfidence(0.5);
    setCalibrating(false);
    try { localStorage.setItem(HEADING_FLIP_KEY, next === 180 ? "1" : "0"); } catch {}
  }, []);

  const switchToCompass = useCallback(() => {
    compassOnlyRef.current = true;
    setCompassOnly(true);
    setCamError("");
    setCamErrorKind("");
    cameraGenRef.current += 1;
    startingCameraRef.current = false;
    stopCameraStream();
  }, [stopCameraStream]);

  const switchToCamera = useCallback(() => {
    compassOnlyRef.current = false;
    setCompassOnly(false);
    setCamError("");
    setCamErrorKind("");
    if (!streamRef.current && !startingCameraRef.current) void startCamera();
  }, [startCamera]);

  /* Motion-sensor permission: iOS requires an explicit prompt. Some non-iOS
     browsers expose the same API as a stub, so only ask there if the sensor
     really is silent. */
  useEffect(() => {
    const DO: any = (window as any).DeviceOrientationEvent;
    if (!DO || typeof DO.requestPermission !== "function" || motionPermissionAskedRef.current) return;

    if (isIOSDevice()) {
      setNeedsMotionPermission(true);
      return;
    }

    let fired = false;
    const markFired = (event: Event) => {
      const e = event as DeviceOrientationEvent;
      if (typeof e.alpha === "number" && e.alpha !== null) fired = true;
      else if (typeof (e as any).webkitCompassHeading === "number") fired = true;
    };
    window.addEventListener("deviceorientation", markFired);
    window.addEventListener("deviceorientationabsolute", markFired);
    const timer = setTimeout(() => {
      if (!fired) setNeedsMotionPermission(true);
    }, 1200);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("deviceorientation", markFired);
      window.removeEventListener("deviceorientationabsolute", markFired);
    };
  }, []);

  const requestMotionPermission = useCallback(async () => {
    const DO: any = (window as any).DeviceOrientationEvent;
    try {
      const res = await DO.requestPermission();
      motionPermissionAskedRef.current = true;
      setNeedsMotionPermission(false);
      if (res !== "granted") {
        hasSensorRef.current = false;
        setHasSensor(false);
      }
    } catch {
      setNeedsMotionPermission(false);
      hasSensorRef.current = false;
      setHasSensor(false);
    }
  }, []);

  /* Device Orientation — fused source with filtering and a sensor guard.
     The listener is registered once per permission change; React state never
     re-binds it (equivalent to moving sensor binding out of recomposition). */
  useEffect(() => {
    if (needsMotionPermission) return;

    let sensorEverFired = false;
    let usingAbsolute = false;
    const timeout = setTimeout(() => {
      if (!sensorEverFired) {
        hasSensorRef.current = false;
        setHasSensor(false);
      }
    }, 4500);

    // Upright AR vs flat compass. The heading source is the same on the web,
    // but upright use needs a faster follow; flat use benefits from filtering.
    const updateTiltMode = (beta: number | null | undefined) => {
      if (typeof beta !== "number" || isNaN(beta)) return;
      const flatFactor = Math.abs(Math.cos((beta * Math.PI) / 180));
      if (uprightModeRef.current && flatFactor > 0.75) uprightModeRef.current = false;
      else if (!uprightModeRef.current && flatFactor < 0.65) uprightModeRef.current = true;
    };

    const process = (
      raw: number,
      hasDeclination: boolean,
      beta?: number | null,
      accuracyDeg?: number
    ) => {
      if (raw < 0 || isNaN(raw)) return;
      const declApplied = hasDeclination
        ? (raw + declinationRef.current + 360) % 360
        : raw; // iOS يعطي true north مباشرة
      const corrected = (declApplied + headingFlipRef.current + 360) % 360;
      headingRef.current = corrected;
      lastActivityRef.current = performance.now();
      updateTiltMode(beta);
      if (!hasSensorRef.current) {
        hasSensorRef.current = true;
        setHasSensor(true);
      }

      // تسجيل داخل نافذة زمنية للحكم على المعايرة والثقة
      const arr = calibReadingsRef.current;
      arr.push(corrected);
      if (arr.length > 30) arr.shift();

      if (arr.length >= 12) {
        const jitterConfidence = computeConfidence(arr);
        const accuracyConfidence =
          typeof accuracyDeg === "number" && accuracyDeg >= 0
            ? clamp(1 - accuracyDeg / 50, 0.1, 1)
            : 1;
        const conf = Math.min(jitterConfidence, accuracyConfidence);
        confidenceRef.current = conf;

        let sumDiff = 0;
        for (let i = 1; i < arr.length; i++) {
          sumDiff += Math.abs(angleDiff(arr[i], arr[i - 1]));
        }
        const avgJitter = sumDiff / (arr.length - 1);
        const noisy = avgJitter > 12; // تشويش حقيقي

        // Throttle React state to avoid a render on every sensor tick.
        const now = performance.now();
        if (now - lastSensorUiRef.current > 450) {
          lastSensorUiRef.current = now;
          setConfidence(conf);
          if (noisy !== calibratingRef.current) {
            calibratingRef.current = noisy;
            setCalibrating(noisy);
          }
        }
      }
    };

    // مسار iOS webkit
    const iosHandler = (e: any) => {
      const h = e.webkitCompassHeading;
      if (typeof h === "number" && !isNaN(h)) {
        sensorEverFired = true;
        usingAbsolute = true;
        isAbsoluteRef.current = true;
        setIsAbsolute(true);
        // webkitCompassAccuracy: -1 أو رقم بالدرجات
        const acc = e.webkitCompassAccuracy;
        // iOS يصحح تلقائياً — نضيف declination = 0
        process(h, false, e.beta, typeof acc === "number" ? acc : undefined);
      }
    };

    // مسار absolute (أندرويد Chrome/Firefox)
    const absoluteHandler = (e: DeviceOrientationEvent) => {
      if ((e as any).absolute === true && typeof e.alpha === "number" && e.alpha !== null) {
        sensorEverFired = true;
        usingAbsolute = true;
        isAbsoluteRef.current = true;
        setIsAbsolute(true);
        // alpha = دوران حول Z (0 = شمال مغناطيسي/مشتق حسب النظام)
        const h = (360 - e.alpha) % 360;
        process(h, true, e.beta);
      }
    };

    // مسار fallback (deviceorientation عادي) — نستخدمه فقط لو لم نحصل على absolute
    let fallbackTimer: any = setTimeout(() => {
      // بعد 1500ms إن لم يصل absolute نستمع للـ deviceorientation
      if (!usingAbsolute) {
        window.addEventListener("deviceorientation", fallbackHandler);
      }
    }, 1500);

    const fallbackHandler = (e: DeviceOrientationEvent) => {
      if (usingAbsolute) return; // absolute غلبت — تجاهل
      if (typeof e.alpha !== "number" || e.alpha === null) return;
      sensorEverFired = true;
      const h = (360 - e.alpha) % 360;
      // Some browsers expose absolute orientation on the plain event only.
      // Keep listening to that event stream; do not mark it as consumed.
      const absolute = (e as any).absolute === true;
      isAbsoluteRef.current = absolute;
      if (absolute) {
        setIsAbsolute(true);
      }
      process(h, true, e.beta);
    };

    window.addEventListener("deviceorientation", iosHandler as any); // iOS يطلق نفس الحدث لكن مع webkitCompassHeading
    window.addEventListener("deviceorientationabsolute" as any, absoluteHandler as any);

    return () => {
      clearTimeout(timeout);
      clearTimeout(fallbackTimer);
      window.removeEventListener("deviceorientation", iosHandler as any);
      window.removeEventListener("deviceorientationabsolute" as any, absoluteHandler as any);
      window.removeEventListener("deviceorientation", fallbackHandler);
    };
  }, [needsMotionPermission, sensorAttempt]);

  const retrySensor = useCallback(() => {
    hasSensorRef.current = true;
    setHasSensor(true);
    setSensorAttempt((value) => value + 1);
  }, []);

  /* الصوت */
  const speak = useCallback((text: string) => {
    if (!voiceOnRef.current) return;
    try {
      const u = new SpeechSynthesisUtterance(text);
      const loc = localeRef.current;
      u.lang = loc === "ar" ? "ar-SA" : loc === "tr" ? "tr-TR" : loc === "id" ? "id-ID" : loc === "fr" ? "fr-FR" : "en-US";
      u.rate = 0.95;
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    } catch {}
  }, []);

  /* لقطة شاشة صحيحة — بنفس قصّ object-cover، وتعمل في وضع البوصلة أيضًا */
  const shareSnapshot = useCallback(async () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    try {
      const cw = container.clientWidth;
      const ch = container.clientHeight;
      const off = document.createElement("canvas");
      off.width = cw;
      off.height = ch;
      const octx = off.getContext("2d");
      if (!octx) return;

      if (!compassOnlyRef.current && video && video.videoWidth && video.videoHeight) {

        // حاكِ object-cover
        const vw = video.videoWidth;
        const vh = video.videoHeight;
        const cRatio = cw / ch;
        const vRatio = vw / vh;
        let sx = 0, sy = 0, sWidth = vw, sHeight = vh;
        if (vRatio > cRatio) {
          // الفيديو أعرض — نقصّ من الأطراف
          sWidth = vh * cRatio;
          sx = (vw - sWidth) / 2;
        } else {
          // الفيديو أطول — نقصّ من الأعلى/الأسفل
          sHeight = vw / cRatio;
          sy = (vh - sHeight) / 2;
        }
        octx.drawImage(video, sx, sy, sWidth, sHeight, 0, 0, cw, ch);
      } else {
        // وضع البوصلة: خلفية داكنة بنفس هوية الشاشة
        const base = octx.createLinearGradient(0, 0, 0, ch);
        base.addColorStop(0, "#04110D");
        base.addColorStop(1, "#062B22");
        octx.fillStyle = base;
        octx.fillRect(0, 0, cw, ch);
        const glow = octx.createRadialGradient(cw / 2, ch * 0.42, 0, cw / 2, ch * 0.42, Math.max(cw, ch) * 0.7);
        glow.addColorStop(0, "rgba(12,90,70,0.7)");
        glow.addColorStop(1, "rgba(4,17,13,0)");
        octx.fillStyle = glow;
        octx.fillRect(0, 0, cw, ch);
      }

      // الطبقة الشفافة نفس أبعاد الحاوية
      octx.drawImage(canvas, 0, 0, cw, ch);

      off.toBlob(async (blob) => {
        if (!blob) return;
        const file = new File([blob], "qibla.png", { type: "image/png" });
        try {
          if ((navigator as any).canShare?.({ files: [file] })) {
            await (navigator as any).share({
              files: [file],
              title: L("اتجاه القبلة", "Qibla Direction", "Kıble Yönü", "Arah Kiblat", "Direction de la Qibla"),
              text: L("اتجاه القبلة من موقعي", "My Qibla direction", "Konumumdan Kıble yönü", "Arah Kiblat dari lokasi saya", "Direction de la Qibla depuis mon emplacement"),
            });
            return;
          }
        } catch {}
        // Fallback: تنزيل مباشر
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url; a.download = "qibla.png"; a.click();
        setTimeout(() => URL.revokeObjectURL(url), 5000);
      }, "image/png");
    } catch {}
  }, [L]);

  /* Fullscreen — تزامن الحالة مع خروج المستخدم بـ Esc */
  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await containerRef.current?.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {}
  }, []);
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  /* Animation loop — يعتمد على refs، لا يُعاد بناؤه عند تغيّر الحالة */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const particles = particlesRef.current;
    let alignedState = false;

    // resize: يضبط أبعاد الكانفس دون تراكم scale
    const resize = () => {
      const c = containerRef.current;
      if (!c) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = c.clientWidth * dpr;
      canvas.height = c.clientHeight * dpr;
      canvas.style.width = c.clientWidth + "px";
      canvas.style.height = c.clientHeight + "px";
    };
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("orientationchange", resize);

    const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    function drawGlassPanel(cx: number, cy: number, w: number, h: number, r: number) {
      if (!ctx) return;
      ctx.save();
      if (!prefersReducedMotion) {
        ctx.shadowColor = "rgba(0,0,0,0.3)";
        ctx.shadowBlur = 20;
      }
      ctx.fillStyle = C.nightGlass;
      ctx.beginPath();
      ctx.moveTo(cx - w/2 + r, cy);
      ctx.lineTo(cx + w/2 - r, cy);
      ctx.quadraticCurveTo(cx + w/2, cy, cx + w/2, cy + r);
      ctx.lineTo(cx + w/2, cy + h - r);
      ctx.quadraticCurveTo(cx + w/2, cy + h, cx + w/2 - r, cy + h);
      ctx.lineTo(cx - w/2 + r, cy + h);
      ctx.quadraticCurveTo(cx - w/2, cy + h, cx - w/2, cy + h - r);
      ctx.lineTo(cx - w/2, cy + r);
      ctx.quadraticCurveTo(cx - w/2, cy, cx - w/2 + r, cy);
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = C.whiteGhost;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }

    const draw = (time: number) => {
      // إن لم يعد الفيديو جاهزاً/الصفحة مخفية — استرِح
      if (document.hidden) {
        rafRef.current = requestAnimationFrame(draw);
        return;
      }

      const dt = Math.min((time - lastFrameTimeRef.current) / 1000, 0.05);
      lastFrameTimeRef.current = time;
      frameCountRef.current++;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      const currentBearing = bearingRef.current;
      const loc = localeRef.current;
      const Lc = makeL(loc);

      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, w, h);

      const rawHeading = headingRef.current;
      if (rawHeading >= 0) {
        // Upright AR needs a faster follow; flat compass readings are noisier,
        // so keep the heavier filter there (same idea as the sensor hysteresis).
        const smoothFactor = uprightModeRef.current ? 9 : 5;
        if (smoothHeadingRef.current < 0) {
          smoothHeadingRef.current = rawHeading;
        } else {
          smoothHeadingRef.current = lerpAngle(smoothHeadingRef.current, rawHeading, Math.min(1, dt * smoothFactor));
        }
      }

      let diff = -1;
      if (rawHeading >= 0) {
        diff = Math.abs(angleDiff(currentBearing, rawHeading));
      }

      const isAligned = diff >= 0 && diff < (alignedState ? ALIGNED_OFF : ALIGNED_ON);

      if (isAligned) {
        revealProgressRef.current = Math.min(1, revealProgressRef.current + dt * 2);
        if (!alignedState) {
          if (!prefersReducedMotion) {
            particles.emit(w / 2, h / 2 - 20, 30, C.gold);
            particles.emit(w / 2, h / 2 - 20, 15, C.goldLight);
          }
          try { if (!prefersReducedMotion) navigator.vibrate?.([200, 100, 100]); } catch {}
          if (time - alignedSpeakRef.current > 5000) {
            speak(Lc("القبلة أمامك", "Qibla is ahead", "Kıble karşınızda", "Kiblat di depan", "La Qibla est devant"));
            alignedSpeakRef.current = time;
          }
        }
      } else {
        revealProgressRef.current = Math.max(0, revealProgressRef.current - dt * 3);
      }

      if (isAligned !== alignedState) {
        alignedState = isAligned;
        // تحديث النص لقارئ الشاشة
        if (isAligned) {
          setSrMessage(Lc("أنت متجه للقبلة الآن", "You are now facing the Qibla", "Şu an Kıble yönündesiniz", "Anda menghadap kiblat", "Vous êtes maintenant orienté vers la Qibla"));
        } else {
          const turn = angleDiff(currentBearing, rawHeading);
          const turnAbs = Math.abs(Math.round(turn));
          setSrMessage(
            turn > 0
              ? Lc(`اتجه يمينًا ${turnAbs} درجة`, `Turn right ${turnAbs} degrees`, `Sağa ${turnAbs} derece dönün`, `Belok kanan ${turnAbs} derajat`, `Tournez à droite de ${turnAbs} degrés`)
              : Lc(`اتجه يسارًا ${turnAbs} درجة`, `Turn left ${turnAbs} degrees`, `Sola ${turnAbs} derece dönün`, `Belok kiri ${turnAbs} derajat`, `Tournez à gauche de ${turnAbs} degrés`)
          );
        }
      }

      particles.update(dt);

      // خلفيات
      const botGrad = ctx!.createLinearGradient(0, h - 200, 0, h);
      botGrad.addColorStop(0, "rgba(0,0,0,0)");
      botGrad.addColorStop(0.6, "rgba(0,0,0,0.35)");
      botGrad.addColorStop(1, "rgba(0,0,0,0.75)");
      ctx!.fillStyle = botGrad;
      ctx!.fillRect(0, h - 200, w, 200);

      const topGrad = ctx!.createLinearGradient(0, 0, 0, 180);
      topGrad.addColorStop(0, "rgba(0,0,0,0.55)");
      topGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx!.fillStyle = topGrad;
      ctx!.fillRect(0, 0, w, 180);

      // تحذير المعايرة — يظهر فقط عند تشويش حقيقي
      if (calibratingRef.current) {
        ctx!.fillStyle = "rgba(0,0,0,0.6)";
        ctx!.fillRect(0, h - 60, w, 60);
        ctx!.fillStyle = C.amberSoft;
        ctx!.font = "bold 15px system-ui, -apple-system, sans-serif";
        ctx!.textAlign = "center";
        ctx!.textBaseline = "middle";
        ctx!.fillText(Lc(
          "🔄 حرّك الجهاز بشكل ٨ لتحسين البوصلة",
          "🔄 Move your phone in figure-8 to improve compass",
          "🔄 8 çizin",
          "🔄 Buat angka 8",
          "🔄 Bougez en 8"
        ), w / 2, h - 30);
      }

      const compact = h < 560;
      const cx = w / 2;
      const cy = compact ? h * 0.44 : h / 2 - 20;

      // بوصلة خلفية عند استخدام وضع البوصلة فقط (بدون كاميرا)
      if (compassOnlyRef.current) {
        drawCompassRose(ctx!, {
          x: cx,
          y: cy,
          radius: Math.min(w, h) * (compact ? 0.24 : 0.31),
          time,
          reducedMotion: !!prefersReducedMotion,
          labels: loc === "ar"
            ? ["ش", "ق", "ج", "غ"]
            : ["N", "E", "S", "W"],
        });
      }

      // قوس البوصلة السفلي — يُخفى في الشاشات القصيرة
      if (rawHeading >= 0 && diff >= 0) {
        if (!compact) {
          const arcCX = cx;
          const arcCY = h - 55;
          const arcR = Math.min(w * 0.28, 92);
          const panelW = Math.min(w - 32, arcR * 2.6);
          drawGlassPanel(arcCX, h - 170, panelW, 170, 20);

          const arcStart = Math.PI;
          const arcEnd = Math.PI * 2;

          ctx!.beginPath();
          ctx!.arc(arcCX, arcCY, arcR, arcStart, arcEnd);
          ctx!.strokeStyle = C.whiteGhost;
          ctx!.lineWidth = 3;
          ctx!.stroke();

          if (!prefersReducedMotion) {
            const pulseT = (Math.sin(time / 600) + 1) / 2;
            ctx!.beginPath();
            ctx!.arc(arcCX, arcCY, arcR, arcStart, arcEnd);
            ctx!.strokeStyle = alignedState
              ? `rgba(230, 190, 99, ${0.18 + pulseT * 0.24})`
              : `rgba(123, 108, 246, ${0.12 + pulseT * 0.18})`;
            ctx!.lineWidth = 8;
            ctx!.stroke();
          }

          for (let deg = 0; deg <= 180; deg += 10) {
            const a = arcStart + (deg / 180) * Math.PI;
            const isMain = deg % 30 === 0;
            const r1 = arcR + (isMain ? 4 : 2);
            const r2 = arcR + (isMain ? 14 : 8);
            ctx!.beginPath();
            ctx!.moveTo(arcCX + Math.cos(a) * r1, arcCY + Math.sin(a) * r1);
            ctx!.lineTo(arcCX + Math.cos(a) * r2, arcCY + Math.sin(a) * r2);
            ctx!.strokeStyle = isMain ? C.whiteFaint : C.whiteGhost;
            ctx!.lineWidth = isMain ? 2 : 1;
            ctx!.stroke();
          }

          // The gauge reads like a steering arc: centred when aligned, and
          // leaning to the side you still need to turn towards.
          const signedTurn = angleDiff(currentBearing, rawHeading);
          const normTurn = Math.min(Math.abs(signedTurn), 90) / 90;
          const markerAngle =
            Math.PI * 1.5 + (signedTurn >= 0 ? 1 : -1) * normTurn * (Math.PI / 2);

          ctx!.save();
          if (!prefersReducedMotion) {
            ctx!.shadowColor = Math.abs(signedTurn) < 10 ? C.gold : C.purple;
            ctx!.shadowBlur = 10;
          }
          ctx!.beginPath();
          ctx!.arc(arcCX, arcCY, arcR, Math.PI * 1.5, markerAngle, signedTurn < 0);
          ctx!.strokeStyle = alignedState
            ? C.gold
            : Math.abs(signedTurn) < 20
              ? C.teal
              : Math.abs(signedTurn) < 45
                ? C.purple
                : C.coral;
          ctx!.lineWidth = 5;
          ctx!.lineCap = "round";
          ctx!.stroke();
          ctx!.restore();

          const px = arcCX + (arcR + 18) * Math.cos(markerAngle);
          const py = arcCY + (arcR + 18) * Math.sin(markerAngle);
          ctx!.save();
          ctx!.translate(px, py);
          ctx!.rotate(markerAngle + Math.PI / 2);
          if (!prefersReducedMotion) {
            ctx!.shadowColor = Math.abs(signedTurn) < 10 ? C.gold : C.purple;
            ctx!.shadowBlur = 8;
          }
          ctx!.beginPath();
          ctx!.moveTo(0, -9);
          ctx!.lineTo(-6.5, 6.5);
          ctx!.lineTo(6.5, 6.5);
          ctx!.closePath();
          ctx!.fillStyle = alignedState
            ? C.gold
            : Math.abs(signedTurn) < 20
              ? C.teal
              : Math.abs(signedTurn) < 45
                ? C.purple
                : C.coral;
          ctx!.fill();
          ctx!.restore();

          ctx!.fillStyle = C.whiteFaint;
          ctx!.font = "bold 28px system-ui, sans-serif";
          ctx!.textAlign = "center";
          ctx!.textBaseline = "middle";
          ctx!.fillText(`${Math.round(rawHeading)}°`, arcCX, arcCY - 28);
          ctx!.fillStyle = "rgba(255,255,255,0.45)";
          ctx!.font = "10px system-ui, sans-serif";
          ctx!.fillText(Lc("اتجاه الجهاز", "Device", "Cihaz", "Perangkat", "Appareil"), arcCX, arcCY - 14);
        }

        if (rawHeading >= 0) {
          const turnAngle = angleDiff(currentBearing, rawHeading);
          const pointerRotation = (angleDiff(currentBearing, smoothHeadingRef.current) * Math.PI) / 180;
          const pointerW = clamp(Math.min(w, h) * 0.21, 68, 100);
          const pointerH = pointerW * (4 / 3);
          const statusY = cy + pointerH * 0.62 + 16;

          // Soft aligned aura, kept behind the architectural pointer.
          if (alignedState) {
            ctx!.save();
            const t = Math.min(1, revealProgressRef.current * 2);
            const revealScale = t < 1
              ? Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (2 * Math.PI / 3)) + 1
              : 1;
            const glowR = 104 * revealScale;
            const glowGrad = ctx!.createRadialGradient(cx, cy, 0, cx, cy, glowR);
            glowGrad.addColorStop(0, `rgba(230,190,99,${0.38 * revealScale})`);
            glowGrad.addColorStop(0.42, `rgba(123,108,246,${0.16 * revealScale})`);
            glowGrad.addColorStop(1, "rgba(123,108,246,0)");
            ctx!.fillStyle = glowGrad;
            ctx!.beginPath();
            ctx!.arc(cx, cy, glowR, 0, Math.PI * 2);
            ctx!.fill();

            if (!prefersReducedMotion) {
              const rippleR = 64 + 18 * Math.sin(time / 200) * revealScale;
              ctx!.strokeStyle = `rgba(230,190,99,${0.28 * revealScale})`;
              ctx!.lineWidth = 1.6;
              ctx!.beginPath();
              ctx!.arc(cx, cy, rippleR, 0, Math.PI * 2);
              ctx!.stroke();

              const rippleR2 = 82 + 20 * Math.sin(time / 260 + 1) * revealScale;
              ctx!.strokeStyle = `rgba(255,200,87,${0.12 * revealScale})`;
              ctx!.lineWidth = 1;
              ctx!.beginPath();
              ctx!.arc(cx, cy, rippleR2, 0, Math.PI * 2);
              ctx!.stroke();
            }
            ctx!.restore();
          }

          drawQiblaPointer(ctx!, {
            x: cx,
            y: cy,
            width: pointerW,
            height: pointerH,
            rotation: pointerRotation,
            aligned: alignedState,
            time,
            reducedMotion: !!prefersReducedMotion,
          });

          ctx!.textAlign = "center";
          ctx!.textBaseline = "middle";

          if (alignedState) {
            particles.draw(ctx!);
            ctx!.fillStyle = C.goldLight;
            ctx!.font = "bold 16px system-ui, -apple-system, sans-serif";
            ctx!.fillText(
              Lc("▼ أنت تواجه القبلة ▼", "▼ Facing Qibla ▼", "▼ Kıble yönündesiniz ▼", "▼ Menghadap kiblat ▼", "▼ Vous faites face à la Qibla ▼"),
              cx, statusY
            );
            if (!isAbsoluteRef.current) {
              ctx!.fillStyle = "rgba(255,255,255,0.45)";
              ctx!.font = "11px system-ui, sans-serif";
              ctx!.fillText(
                Lc("اتجاه تقريبي — عاير البوصلة", "Approximate — calibrate the compass", "Yaklaşık — pusulayı kalibre edin", "Perkiraan — kalibrasi kompas", "Approximatif — calibrez la boussole"),
                cx, statusY + 20
              );
            }
          } else {
            ctx!.fillStyle = C.whiteFaint;
            ctx!.font = "bold 16px system-ui, sans-serif";
            const turnIcon = Math.abs(turnAngle) < 5 ? "⬆️" : turnAngle > 0 ? "↩️" : "↪️";
            ctx!.fillText(turnIcon, cx, statusY);

            ctx!.fillStyle = "rgba(255,255,255,0.9)";
            const turnText = Math.abs(turnAngle) < 5
              ? Lc("اتجه للأمام", "Go straight", "Düz ilerleyin", "Lurus", "Tout droit")
              : turnAngle > 0
                ? Lc("لف يمينًا", "Turn right", "Sağa dönün", "Belok kanan", "Tournez à droite")
                : Lc("لف يسارًا", "Turn left", "Sola dönün", "Belok kiri", "Tournez à gauche");
            ctx!.fillText(turnText, cx, statusY + 23);

            ctx!.fillStyle = "rgba(255,255,255,0.45)";
            ctx!.font = "13px system-ui, sans-serif";
            ctx!.fillText(
              Lc(`باقي ${Math.round(diff)}°`, `${Math.round(diff)}° remaining`, `${Math.round(diff)}° kaldı`, `${Math.round(diff)}° tersisa`, `${Math.round(diff)}° restant`),
              cx, statusY + 45
            );
          }
        }
      }

      // HUD علوي (يُخفى في الشاشات القصيرة لتفادي التزاحم)
      if (!compact) {
        ctx!.fillStyle = C.whiteFaint;
        ctx!.font = "bold 15px system-ui, sans-serif";
        ctx!.textAlign = loc === "ar" ? "right" : "left";
        ctx!.textBaseline = "top";
        const hudTop = 120;
        const xPos = loc === "ar" ? w - 16 : 16;
        ctx!.fillText(
          Lc(`اتجاه القبلة: ${currentBearing.toFixed(1)}°`, `Qibla: ${currentBearing.toFixed(1)}°`, `Kıble: ${currentBearing.toFixed(1)}°`, `Kiblat: ${currentBearing.toFixed(1)}°`, `Qibla: ${currentBearing.toFixed(1)}°`),
          xPos, hudTop
        );

        if (rawHeading >= 0) {
          ctx!.font = "12px system-ui, sans-serif";
          ctx!.fillStyle = "rgba(255,255,255,0.45)";
          ctx!.fillText(
            Lc(`جهازك: ${Math.round(rawHeading)}°`, `Device: ${Math.round(rawHeading)}°`, `Cihaz: ${Math.round(rawHeading)}°`, `Perangkat: ${Math.round(rawHeading)}°`, `Appareil: ${Math.round(rawHeading)}°`),
            xPos, hudTop + 22
          );
          const d = calcDistance(lat, lng);
          ctx!.fillText(
            Lc(`المسافة: ${d.toLocaleString('en-US')} كم`, `Distance: ${d.toLocaleString('en-US')} km`, `Mesafe: ${d.toLocaleString('en-US')} km`, `Jarak: ${d.toLocaleString('en-US')} km`, `Distance: ${d.toLocaleString('en-US')} km`),
            xPos, hudTop + 40
          );
        }
      }

      // Idle detection — تقليل FPS إلى ~15 عند السكون
      const idle = time - lastActivityRef.current > 3000 && particles.count() === 0;
      if (idle) {
        if (idleTimerRef.current) { clearTimeout(idleTimerRef.current); }
        idleTimerRef.current = setTimeout(() => { rafRef.current = requestAnimationFrame(draw); }, 66);
      } else {
        rafRef.current = requestAnimationFrame(draw);
      }
    };

    // Paint the first frame immediately so the overlay is never blank while
    // the browser warms up requestAnimationFrame. draw() schedules the loop.
    draw(performance.now());
    return () => {
      cancelAnimationFrame(rafRef.current);
      if (idleTimerRef.current) { clearTimeout(idleTimerRef.current); idleTimerRef.current = null; }
      window.removeEventListener("resize", resize);
      window.removeEventListener("orientationchange", resize);
    };
  }, [lat, lng, speak]);

  const accuracyBadge = useMemo(() => {
    // شارة نصية تصف مصدر البيانات
    if (!hasSensor) return { text: L("لا يوجد مستشعر", "No sensor", "Sensör yok", "Tak ada sensor", "Aucun capteur"), tone: "red" as const };
    if (!isAbsolute) return { text: L("تقريبي", "Approximate", "Yaklaşık", "Perkiraan", "Approximatif"), tone: "amber" as const };
    if (confidence < 0.5) return { text: L("جودة منخفضة", "Low quality", "Düşük kalite", "Kualitas rendah", "Faible qualité"), tone: "amber" as const };
    if (confidence < 0.8) return { text: L("جيد", "Good", "İyi", "Baik", "Bon"), tone: "emerald" as const };
    return { text: L("ممتاز", "Excellent", "Mükemmel", "Sangat baik", "Excellent"), tone: "emerald" as const };
  }, [hasSensor, isAbsolute, confidence, L]);

  const toneClass = accuracyBadge.tone === "red"
    ? "bg-red-600/90 text-white"
    : accuracyBadge.tone === "amber"
      ? "bg-amber-400/95 text-amber-950"
      : "bg-emerald-700/90 text-white";

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 z-50 overflow-hidden ${compassOnly ? "bg-[#04110D]" : "bg-black"}`}
      role="application"
      aria-label={L("كاميرا اتجاه القبلة", "Qibla Camera", "Kıble Kamerası", "Kamera Kiblat", "Caméra Qibla")}
    >
      {compassOnly && (
        <div
          className="absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 85% 62% at 50% 42%, rgba(12,90,70,0.58), rgba(4,17,13,0.98) 74%)",
          }}
        />
      )}
      <video
        ref={videoRef}
        autoPlay playsInline muted
        className={`absolute inset-0 w-full h-full object-cover ${compassOnly ? "invisible" : ""}`}
        aria-hidden="true"
      />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      />

      {/* نص حي لقارئ الشاشة — بديل قابل للقراءة عن Canvas */}
      <div className="sr-only" role="status" aria-live="polite">
        {L(
          `اتجاه القبلة ${bearing.toFixed(1)} درجة من الشمال الجغرافي. جهازك يشير إلى ${headingRef.current >= 0 ? Math.round(headingRef.current) : "؟"} درجة. ${srMessage}`,
          `Qibla bearing is ${bearing.toFixed(1)} degrees from true north. Your device points to ${headingRef.current >= 0 ? Math.round(headingRef.current) : "?"} degrees. ${srMessage}`,
          `Kıble açısı ${bearing.toFixed(1)} derece. ${srMessage}`,
          `Sudut kiblat ${bearing.toFixed(1)} derajat. ${srMessage}`,
          `Angle de la Qibla ${bearing.toFixed(1)} degrés. ${srMessage}`
        )}
      </div>

      {showCalibrationGuide && (
        <CompassCalibrationGuide
          L={L}
          onStart={dismissCalibrationGuide}
          onSkip={dismissCalibrationGuide}
        />
      )}

      {/* iOS Permission */}
      {needsMotionPermission && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/85 backdrop-blur-md z-30" role="dialog" aria-modal="true">
          <div className="text-center p-8 max-w-sm">
            <div className="text-6xl mb-4" aria-hidden="true">🧭</div>
            <h2 className="text-white text-xl font-bold mb-3">
              {L("السماح بمستشعر الاتجاه", "Enable Motion Sensor", "Hareket Sensörünü Aç", "Aktifkan Sensor Gerakan", "Activer le capteur")}
            </h2>
            <p className="text-white/70 text-sm mb-6 leading-relaxed">
              {isIOSDevice()
                ? L(
                    "جهاز iOS يحتاج إذن للوصول إلى مستشعر الاتجاه لعرض القبلة بدقة.",
                    "iOS needs permission to access the orientation sensor for accurate Qibla direction.",
                    "iOS için hareket sensörü izni gerekli.",
                    "iOS memerlukan izin sensor gerakan.",
                    "iOS a besoin d'accéder au capteur."
                  )
                : L(
                    "متصفحك يحتاج إذن للوصول إلى مستشعر الحركة لعرض القبلة بدقة. اضغط السماح، ولو لم يظهر طلب إذن اسمح للمستشعر من إعدادات الموقع.",
                    "Your browser needs permission to access the motion sensor for accurate Qibla direction. Tap Allow; if no prompt appears, allow motion sensors in site settings.",
                    "Tarayıcınız doğru kıble yönü için hareket sensörüne erişim izni istiyor. İzin Ver'e dokunun; istem görünmezse site ayarlarından hareket sensörlerine izin verin.",
                    "Browser Anda memerlukan izin akses sensor gerakan untuk arah kiblat yang akurat. Ketuk Izinkan; jika tidak ada prompt, izinkan sensor gerakan di pengaturan situs.",
                    "Votre navigateur a besoin d'accéder au capteur de mouvement pour une direction de la Qibla précise. Touchez Autoriser ; si aucune demande n'apparaît, autorisez les capteurs de mouvement dans les réglages du site."
                  )}
            </p>
            <button
              onClick={requestMotionPermission}
              className="w-full bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white font-bold py-4 rounded-xl shadow-lg shadow-purple-500/50 transition-all active:scale-95"
              autoFocus
            >
              ✅ {L("السماح", "Allow", "İzin Ver", "Izinkan", "Autoriser")}
            </button>
            <button
              onClick={() => {
                setNeedsMotionPermission(false);
                hasSensorRef.current = false;
                setHasSensor(false);
              }}
              className="mx-auto mt-3 rounded-lg px-3 py-2 text-xs font-semibold text-white/65 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6BE63]"
            >
              {L("استخدم الزاوية الرقمية فقط", "Use the numeric bearing only", "Yalnızca sayısal açıyı kullan", "Gunakan sudut numerik saja", "Utiliser uniquement l'angle numérique")}
            </button>
          </div>
        </div>
      )}

      {/* لا يوجد مستشعر — لا نعرض سهمًا وهميًا؛ نعطي الزاوية الرقمية بوضوح */}
      {!hasSensor && !needsMotionPermission && !camError && (
        <div
          className="absolute inset-0 z-30 overflow-y-auto bg-[#FBF7EE] text-[#083B2E]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="no-sensor-title"
        >
          <div className="mx-auto flex min-h-full w-full max-w-md flex-col items-center justify-center px-6 py-10 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-[#083B2E] text-3xl shadow-lg shadow-[#083B2E]/15" aria-hidden="true">
              🧭
            </div>
            <h2 id="no-sensor-title" className="mt-5 text-2xl font-black leading-9">
              {L("البوصلة غير متوفرة", "Compass unavailable", "Pusula kullanılamıyor", "Kompas tidak tersedia", "Boussole indisponible")}
            </h2>
            <p className="mt-2 max-w-sm text-sm leading-6 text-[#5E6B66]">
              {L(
                "هذا الجهاز أو المتصفح لا يرسل قراءة من مستشعر البوصلة، فلا يمكن تدوير السهم بدقة. استخدم الزاوية التالية مع بوصلة عادية.",
                "This device or browser does not report a magnetic compass reading, so the arrow cannot rotate accurately. Use the bearing below with a physical compass.",
                "Bu cihaz veya tarayıcı manyetik pusula verisi göndermiyor; ok doğru dönemez. Aşağıdaki açıyı fiziksel pusula ile kullanın.",
                "Perangkat atau browser ini tidak mengirim data kompas magnetik, jadi panah tidak bisa berputar akurat. Gunakan sudut di bawah dengan kompas fisik.",
                "Cet appareil ou navigateur ne fournit pas de lecture de boussole magnétique ; la flèche ne peut pas tourner correctement. Utilisez l'angle ci-dessous avec une boussole physique."
              )}
            </p>
            <p className="mt-2 max-w-sm text-xs leading-5 text-[#5E6B66]">
              {L(
                "لو المتصفح طلب إذن المستشعر، اسمح به ثم اضغط إعادة المحاولة. ولو الجهاز لا يحتوي على بوصلة، استخدم الزاوية مع بوصلة عادية.",
                "If the browser asked for motion-sensor permission, allow it and tap retry. If the device has no compass, use the bearing with a physical compass.",
                "Tarayıcı hareket sensörü izni istediyse izin verip yeniden deneyin. Cihazda pusula yoksa açıyı fiziksel pusula ile kullanın.",
                "Jika browser meminta izin sensor gerakan, izinkan lalu ketuk coba lagi. Jika perangkat tidak punya kompas, gunakan sudut dengan kompas fisik.",
                "Si le navigateur a demandé l'accès au capteur de mouvement, autorisez-le puis réessayez. Si l'appareil n'a pas de boussole, utilisez l'angle avec une boussole physique."
              )}
            </p>

            <div className="mt-6 w-full rounded-3xl border border-[#0C5A46]/10 bg-white px-6 py-5 shadow-[0_14px_36px_rgba(8,59,46,0.08)]">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5E6B66]">
                {L("زاوية القبلة من الشمال الجغرافي", "Qibla from true north", "Gerçek kuzeyden kıble", "Kiblat dari utara sebenarnya", "Qibla depuis le Nord vrai")}
              </p>
              <p className="mt-1 text-5xl font-black tabular-nums text-[#0C5A46]">{bearing.toFixed(1)}°</p>
              {cityName && <p className="mt-1 text-xs font-semibold text-[#5E6B66]">📍 {cityName}</p>}
            </div>

            <button
              type="button"
              onClick={retrySensor}
              className="mt-6 w-full rounded-2xl bg-[#0C5A46] px-6 py-4 text-sm font-black text-white transition-colors hover:bg-[#083B2E] active:scale-[0.99]"
            >
              🔄 {L("إعادة محاولة المستشعر", "Retry sensor", "Sensörü yeniden dene", "Coba sensor lagi", "Réessayer le capteur")}
            </button>
            <button
              type="button"
              onClick={onBack}
              className="mt-3 w-full rounded-2xl border border-[#0C5A46]/20 bg-white px-6 py-4 text-sm font-black text-[#0C5A46] transition-colors hover:bg-[#E4F0EC] active:scale-[0.99]"
            >
              {L("رجوع — اختر موقعًا آخر", "Back — choose another location", "Geri — başka konum seç", "Kembali — pilih lokasi lain", "Retour — choisir un autre lieu")}
            </button>
            <a
              href={locale === "ar" ? "/tools/qibla-direction" : `/${locale}/tools/qibla-direction`}
              className="mt-3 text-xs font-bold text-[#0C5A46] underline decoration-[#0C5A46]/30 underline-offset-4 hover:text-[#083B2E]"
            >
              🧭 {L("افتح بوصلة القبلة الرقمية", "Open the digital Qibla compass", "Dijital kıble pusulasını aç", "Buka kompas kiblat digital", "Ouvrir la boussole Qibla numérique")}
            </a>
          </div>
        </div>
      )}

      {/* خطأ الكاميرا مع خيارات بديلة */}
      {camError && !needsMotionPermission && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/85 z-30" role="dialog" aria-modal="true">
          <div className="text-center p-6 max-w-sm">
            <div className="text-5xl mb-4" aria-hidden="true">
              {camErrorKind === "insecure" ? "🔒" :
               camErrorKind === "denied" ? "🚫" :
               camErrorKind === "inuse" ? "🎥" :
               camErrorKind === "notfound" ? "📷" : "⚠️"}
            </div>
            <p className="text-red-300 font-semibold mb-4 text-lg">{camError}</p>
            <div className="flex flex-col gap-3">
              <button
                onClick={switchToCompass}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 rounded-xl font-bold transition-colors active:scale-95"
              >
                🧭 {L("استخدم البوصلة بدون كاميرا", "Use the compass without camera", "Kamerayı kullanmadan pusulayı kullan", "Gunakan kompas tanpa kamera", "Utiliser la boussole sans caméra")}
              </button>
              {camErrorKind !== "insecure" && (
                <button
                  onClick={startCamera}
                  className="w-full bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded-xl font-bold transition-colors active:scale-95"
                >
                  🔄 {L("إعادة المحاولة", "Retry", "Tekrar Dene", "Coba Lagi", "Réessayer")}
                </button>
              )}
              <button
                onClick={onBack}
                className="w-full bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl transition-colors border border-white/20"
              >
                {L("العودة — استخدم مدينة أو إدخال يدوي", "Back — use city or manual entry", "Geri — şehir veya manuel", "Kembali — kota atau manual", "Retour — ville ou saisie manuelle")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* شارة الجودة/الدقة (أعلى المنتصف) — اضغط لفتح دليل المعايرة */}
      {(cameraReady || compassOnly) && !camError && !showCalibrationGuide && hasSensor && (
        <div className="absolute top-1 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-0.5">
          <button
            type="button"
            onClick={() => setShowCalibrationGuide(true)}
            className={`${toneClass} text-[11px] font-bold px-3 py-1 rounded-full backdrop-blur-md shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6BE63]`}
            aria-label={`${accuracyBadge.text} — ${L("اضغط لفتح دليل المعايرة", "Tap to open the calibration guide", "Kalibrasyon rehberini açmak için dokunun", "Ketuk untuk membuka panduan kalibrasi", "Touchez pour ouvrir le guide de calibration")}`}
          >
            {accuracyBadge.text}
          </button>
          <div className="flex items-center gap-1">
            {compassOnly ? (
              <div className="bg-black/40 backdrop-blur-md text-white/80 text-[10px] px-3 py-1 rounded-full border border-white/10 whitespace-nowrap">
                {L("بوصلة", "Compass", "Pusula", "Kompas", "Boussole")}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setShowCalibrationGuide(true)}
                className="bg-black/40 backdrop-blur-md text-white/80 text-[10px] px-3 py-1 rounded-full border border-white/10 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6BE63]"
              >
                {L("اضغط للمعايرة", "Tap to calibrate", "Kalibre etmek için dokunun", "Ketuk untuk kalibrasi", "Touchez pour calibrer")}
              </button>
            )}
            <button
              type="button"
              onClick={toggleHeadingFlip}
              className={`text-[10px] font-bold px-2.5 py-1 rounded-full border backdrop-blur-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6BE63] ${
                headingFlip === 180
                  ? "bg-[#E6BE63] text-[#083B2E] border-[#E6BE63]"
                  : "bg-black/40 text-white/80 border-white/10 hover:text-white"
              }`}
              aria-pressed={headingFlip === 180}
              aria-label={L("اقلب الاتجاه 180 درجة", "Flip heading by 180 degrees", "Yönü 180 derece çevir", "Balikkan arah 180 derajat", "Inverser la direction de 180 degrés")}
              title={L("لو القبلة معكوسة 180° اضغط هنا", "Tap here if the Qibla is reversed by 180°", "Kıble 180° ters görünüyorsa buraya dokunun", "Ketuk jika kiblat terbalik 180°", "Touchez si la Qibla est inversée de 180°")}
            >
              ⇅ 180°
            </button>
          </div>
        </div>
      )}

      {/* أزرار التحكم العلوية */}
      <div
        className="absolute top-16 z-10 flex gap-2"
        style={locale === "ar" ? { left: 16 } : { right: 16 }}
      >
        <button
          onClick={compassOnly ? switchToCamera : switchToCompass}
          className="bg-black/30 hover:bg-black/50 text-white w-11 h-11 rounded-xl transition-colors backdrop-blur-md border border-white/10 flex items-center justify-center"
          aria-label={compassOnly
            ? L("استخدم الكاميرا", "Use the camera", "Kamerayı kullan", "Gunakan kamera", "Utiliser la caméra")
            : L("استخدم البوصلة بدون كاميرا", "Use the compass without camera", "Kamerayı kullanmadan pusulayı kullan", "Gunakan kompas tanpa kamera", "Utiliser la boussole sans caméra")}
          aria-pressed={compassOnly}
        >
          {compassOnly ? "📷" : "🧭"}
        </button>
        <button
          onClick={() => setVoiceOn(v => !v)}
          className={`bg-black/30 hover:bg-black/50 text-white w-11 h-11 rounded-xl transition-colors backdrop-blur-md border border-white/10 flex items-center justify-center ${voiceOn ? "bg-purple-600/60" : ""}`}
          aria-label={L("تفعيل الصوت", "Toggle voice", "Sesi aç/kapat", "Suara", "Voix")}
          aria-pressed={voiceOn}
        >
          {voiceOn ? "🔊" : "🔇"}
        </button>
        <button
          onClick={shareSnapshot}
          className="bg-black/30 hover:bg-black/50 text-white w-11 h-11 rounded-xl transition-colors backdrop-blur-md border border-white/10 flex items-center justify-center"
          aria-label={L("مشاركة لقطة", "Share snapshot", "Paylaş", "Bagikan", "Partager")}
        >
          📤
        </button>
        <button
          onClick={toggleFullscreen}
          className="bg-black/30 hover:bg-black/50 text-white w-11 h-11 rounded-xl transition-colors backdrop-blur-md border border-white/10 flex items-center justify-center"
          aria-label={L("ملء الشاشة", "Fullscreen", "Tam ekran", "Layar penuh", "Plein écran")}
          aria-pressed={isFullscreen}
        >
          {isFullscreen ? "🗗" : "⛶"}
        </button>
      </div>

      <button
        onClick={() => { headingRef.current = -1; onBack(); }}
        className="absolute top-16 z-10 bg-black/30 hover:bg-black/50 text-white px-4 py-2 rounded-xl transition-colors text-sm backdrop-blur-md border border-white/10 font-semibold"
        style={locale === "ar" ? { right: 16 } : { left: 16 }}
        aria-label={L("رجوع للإعدادات", "Back to setup", "Ayarlara dön", "Kembali", "Retour")}
      >
        ✕ {L("رجوع", "Back", "Geri", "Kembali", "Retour")}
      </button>

      {/* اسم المدينة في الأسفل */}
      {cityName && (cameraReady || compassOnly) && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 bg-black/40 backdrop-blur-md text-white text-xs px-4 py-2 rounded-full border border-white/10 font-medium">
          📍 {cityName}
        </div>
      )}

      {/* تحميل الكاميرا */}
      {!cameraReady && !camError && !needsMotionPermission && !showCalibrationGuide && !compassOnly && (
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div className="text-center">
            <div className="w-14 h-14 border-4 border-purple-400/30 border-t-purple-400 rounded-full animate-spin mx-auto mb-4" aria-hidden="true" />
            <p className="text-white font-semibold">
              {L("جاري تشغيل الكاميرا...", "Starting camera...", "Kamera başlatılıyor...", "Memulai kamera...", "Démarrage caméra...")}
            </p>
          </div>
        </div>
      )}

    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   محتوى SEO — عربي + مفاتيح كل اللغات
   ملاحظة: صفحة الخادم (page.tsx) هي المسؤولة الأولى عن meta/JSON-LD/hreflang.
   ما نضعه هنا هو استكمال للمحتوى المرئي فقط.
   ══════════════════════════════════════════════════════════════ */
type Mode = "idle" | "city" | "manual" | "locating" | "error" | "preflight";

const seoContentByLocale: Record<Locale, string[]> = {
  ar: [
    "كاميرا القبلة تعرض سهماً ذهبياً فوق صورة الكاميرا الخلفية. اختر موقعك أولاً (GPS أو مدينة أو إحداثيات يدوية)، ثم اضغط بدء الكاميرا واسمح بالوصول. وجّه الهاتف ببطء نحو المكان الذي تظنه القبلة؛ عندما يشير السهم لأعلى تكون في اتجاه القبلة. صورة الكاميرا تُعالج محلياً ولا تُرفع إلى خادم.",
    "إذا لم تظهر الكاميرا، تحقق من إذن الكاميرا في المتصفح ومن أن الصفحة تعمل على HTTPS. على iPhone قد يطلب المتصفح إذن مستشعر الحركة؛ اضغط السماح. الأداة تحتاج حساس اتجاه لتدوير السهم؛ إن لم يوجد فستظهر الزاوية الرقمية فقط.",
    "المعايرة: ابتعد عن المعادن والمكيفات والسماعات والحواسيب، ثم حرّك الهاتف على شكل 8 لعدة ثوانٍ. تظهر رسالة المعايرة عندما يرصد النظام اهتزازاً حقيقياً. شارة الجودة تعطيك ملخصاً: Excellent/Good للاتجاه العام، Approximate/Low quality لإعادة المحاولة.",
    "الخصوصية: الموقع يُحفظ محلياً فقط، ونسخة GPS تُقرّب إلى 0.1 درجة (نحو 11 كم)، وتُحذف بعد 30 يوماً. يمكنك إيقاف الحفظ أو مسح الموقع من داخل الأداة. لا تُرسل صورة الكاميرا أو الموقع إلى أي خادم.",
    "على الأجهزة بدون حساس اتجاه، استخدم الزاوية الرقمية مع بوصلة عادية. الكاميرا تعرض الاتجاه بصرياً لكنها لا تستطيع تعويض حساس غير موجود. للمسافات الصغيرة أو الغرف الصغيرة، العرض البصري أسهل من تحويل رقم إلى اتجاه.",
  ],
  en: [
    "Qibla Camera draws a gold arrow over the rear camera feed. Choose your location first (GPS, a city, or manual coordinates), then tap Start Camera and grant access. Turn the phone slowly toward what you think is the Qibla; when the arrow points straight up, you are facing the Qibla. The camera frame is processed locally and is never uploaded.",
    "If the camera does not appear, check the browser camera permission and make sure the page is on HTTPS. On iPhone the browser may ask for motion-sensor permission; tap Allow. The tool needs an orientation sensor to rotate the arrow; without one it shows the numeric bearing only.",
    "Calibration: move away from metal, air conditioners, speakers and laptops, then move the phone in a figure-eight for a few seconds. The calibration prompt appears when the system detects real jitter. The quality badge gives you a summary: Excellent/Good for general direction, Approximate/Low quality to retry.",
    "Privacy: the location is stored locally only, a GPS copy is rounded to 0.1° (about 11 km), and it is deleted after 30 days. You can turn saving off or clear the location from inside the tool. The camera frame and location are not sent to any server.",
    "On devices without an orientation sensor, use the numeric bearing with a physical compass. The camera visualises the direction but cannot replace a missing sensor. For small spaces or small rooms, the visual overlay is easier than translating a number into a direction.",
  ],
  tr: [
    "Kıble Kamerası, canlı kamera görüntüsünün üzerine bir ok yerleştirerek Kâbe'nin yönünü gösteren ücretsiz bir web aracıdır. Artırılmış gerçeklik (AR) sayesinde yönü doğrudan arka kameranın görüntüsünde görürsünüz.",
    "Araç, cihazınızdaki GPS, pusula ve jiroskopu kullanarak Mekke'ye doğru büyük daire yönünü hesaplar. Konumunuza göre manyetik sapma uygulanır, böylece sonuç gerçek kuzeye göre verilir — nihai doğruluk cihaz sensörlerinize ve ortama bağlıdır.",
    "En iyi sonuç için pusulayı birkaç saniye 8 şeklinde hareket ettirerek kalibre edin ve metal nesnelerden ile elektronik cihazlardan uzak durun. Tarayıcı mutlak yön sağlayamadığında \"Yaklaşık\" rozeti görünür.",
    "Kıble Kamerası, jiroskop/pusula içeren iOS 13+ ve Android cihazlarda Chrome, Safari, Firefox, Edge ve Samsung Internet üzerinde çalışır. Arayüz Arapça, İngilizce, Türkçe, Endonezce ve Fransızca sunulmaktadır.",
    "Ayarlarınız yalnızca tarayıcınızda yerel olarak saklanır ve hiçbir sunucuya gönderilmez. Konumu kaydetmemeyi seçebilir veya kaydedilen konumu istediğiniz zaman araçtan silebilirsiniz.",
  ],
  id: [
    "Kamera Kiblat adalah alat web gratis yang menampilkan panah di atas tampilan kamera langsung untuk mengarah ke Ka'bah. Menggunakan augmented reality (AR) sehingga arah terlihat langsung di layar kamera belakang.",
    "Alat ini memakai GPS, kompas, dan giroskop pada perangkat untuk menghitung jalur lingkaran besar ke Mekah. Deklinasi magnetik lokal diterapkan agar hasil relatif terhadap utara sebenar — akurasi akhir bergantung pada sensor perangkat dan lingkungan.",
    "Untuk hasil terbaik, kalibrasi kompas dengan gerakan angka 8 selama beberapa detik dan jauhi benda logam serta elektronik. Sebuah lencana bertuliskan \"Perkiraan\" muncul saat peramban tidak menyediakan arah mutlak.",
    "Kamera Kiblat berjalan di perangkat iOS 13+ dan Android modern yang memiliki giroskop/kompas, pada Chrome, Safari, Firefox, Edge, dan Samsung Internet. Antarmuka tersedia dalam Arab, Inggris, Turki, Indonesia, dan Prancis.",
    "Pengaturan Anda hanya disimpan secara lokal di peramban dan tidak dikirim ke server. Anda dapat menonaktifkan penyimpanan lokasi atau menghapus lokasi tersimpan kapan saja.",
  ],
  fr: [
    "Caméra Qibla est un outil web gratuit qui superpose une flèche sur le flux vidéo pour indiquer la Kaaba. Grâce à la réalité augmentée (AR), la direction s'affiche directement sur la vue de la caméra arrière.",
    "L'outil utilise le GPS, la boussole et le gyroscope de votre appareil pour calculer le grand cercle vers La Mecque. La déclinaison magnétique locale est appliquée pour un résultat par rapport au nord vrai — la précision dépend de vos capteurs et de l'environnement.",
    "Pour de meilleurs résultats, calibrez la boussole avec un mouvement en 8 pendant quelques secondes, et éloignez-vous des métaux et de l'électronique. Un badge \"Approximatif\" apparaît si le navigateur ne fournit pas de cap absolu.",
    "Caméra Qibla fonctionne sur iOS 13+ et Android modernes avec gyroscope/boussole, sur Chrome, Safari, Firefox, Edge et Samsung Internet. L'interface est disponible en arabe, anglais, turc, indonésien et français.",
    "Vos réglages sont stockés uniquement dans votre navigateur et ne sont jamais envoyés à un serveur. Vous pouvez refuser l'enregistrement de la position ou effacer la position sauvegardée à tout moment.",
  ],
};

const faqsByLocale: Record<Locale, { question: string; answer: string }[]> = {
  ar: [
    { question: "كيف يرسم الواقع المعزز السهم فوق الكاميرا؟", answer: "تعرض الأداة صورة الكاميرا الخلفية، وترسم فوقها سهماً ذهبياً وعلامة الكعبة في طبقة canvas منفصلة. السهم يدور حسب قراءة اتجاه الجهاز، ولا يغيّر صورة الكاميرا. الصورة تُقرأ محلياً ولا تُرفع إلى خادم." },
    { question: "لماذا يتحرك السهم عندما أدير الهاتف؟", answer: "لأنه يتابع قراءة اتجاه الجهاز لحظياً. الحركة الطبيعية بطيئة ومتسقة؛ إذا كان السهم يقفز بعنف فابعد الهاتف عن المعادن والأجهزة الكهربائية وأعد المعايرة." },
    { question: "كيف أعاير بوصلة الهاتف؟", answer: "أمسك الهاتف أفقياً وحرّكه في الهواء على شكل رقم 8 لعدة ثوانٍ. تظهر رسالة المعايرة عندما يرصد النظام اهتزازاً حقيقياً في القراءات، وليس عند ثباتها. انتظر حتى تتحسن شارة الجودة." },
    { question: "لماذا تنحرف القراءة أو يقفز السهم فجأة؟", answer: "السبب الأشهر هو التداخل المغناطيسي من هيكل معدني أو مكيف أو سماعة أو حاسوب أو غلاف مغناطيسي. قد يكون السبب أيضاً حساساً ضعيفاً أو قراءة نسبية. ابتعد متراً عن المصدر، أزل الغلاف المغناطيسي، ثم أعد المعايرة." },
    { question: "ماذا تعني شارات تقريبي وجيد وممتاز؟", answer: "«تقريبي»: المتصفح لا يوفّر اتجاهاً مطلقاً. «جودة منخفضة»: الثقة أقل من 0.5. «جيد»: من 0.5 إلى أقل من 0.8. «ممتاز»: 0.8 فأكثر. «لا يوجد مستشعر» تعني أن الهاتف لا يوفّر قراءة اتجاه. الثقة تُحسب من اختلاف القراءات خلال نافذة من 30 قراءة، وتُدمج معها دقة بوصلة iOS إن توفرت." },
    { question: "ماذا أفعل عندما تظهر جودة منخفضة؟", answer: "ابتعد عن المعادن والأجهزة، أزل الغلاف المغناطيسي، حرّك الهاتف على شكل 8، ثم انتظر ثبات القراءة. إذا استمرت الجودة المنخفضة فقد يكون حساس الجهاز ضعيفاً؛ استخدم بوصلة عادية أو جهازاً آخر للمقارنة." },
    { question: "متى تكون الكاميرا أفضل من الزاوية الرقمية؟", answer: "في الغرف الصغيرة أو الأماكن الداخلية حيث يصعب تحويل رقم إلى اتجاه، ترى السهم فوق ما أمامك وتحاذي الهاتف مع الجدار أو الباب. تفيد أيضاً إن لم يكن معك بوصلة منفصلة. لكنها لا تحسّن الحساس؛ إن كانت الشارة منخفضة فاجمعها مع بوصلة عادية." },
    { question: "ماذا لو لم يكن في هاتفي حساس اتجاه؟", answer: "تظهر شارة «لا يوجد مستشعر» وتعرض الأداة الزاوية الرقمية فقط. استخدم بوصلة عادية لمحاذاة الاتجاه؛ صورة الكاميرا وحدها لا تستطيع تحديد الشمال." },
    { question: "هل تعمل الأداة على iPhone وAndroid؟", answer: "نعم على iPhone بنظام iOS 13 فأحدث، وقد يطلب المتصفح إذن مستشعر الحركة. على Android تحتاج حساس بوصلة/جيروسكوب. تعمل على Chrome وSafari وFirefox وEdge وSamsung Internet الحديثة، مع وضع رقمي بديل عند غياب الحساس." },
    { question: "لماذا تظهر الكاميرا سوداء؟", answer: "غالباً لأن إذن الكاميرا مرفوض، أو أن تطبيقاً آخر يستخدم الكاميرا، أو الصفحة لا تعمل على HTTPS. اسمح بالكاميرا من إعدادات المتصفح، أغلق التطبيقات الأخرى، وأعد تحميل الصفحة." },
    { question: "ما البيانات التي تُحفظ عني؟", answer: "الموقع يُحفظ في localStorage داخل متصفحك فقط، ونسخة GPS تُقرّب إلى 0.1 درجة (نحو 11 كم)، وتُحذف بعد 30 يوماً. يمكنك إيقاف الحفظ أو مسح الموقع من داخل الأداة. لا تُرسل صورة الكاميرا أو الموقع إلى أي خادم." },
    { question: "هل يمكنني مشاركة لقطة من الشاشة؟", answer: "نعم، زر المشاركة يستخدم Web Share API عند دعمه، وإلا ينزّل صورة PNG. اللقطة تتضمن صورة الكاميرا والسهم والشارة، وتُشارك من جهازك مباشرة." },
  ],
  en: [
    { question: "How does the AR overlay draw the arrow over the camera?", answer: "The tool shows the rear camera feed and draws a gold arrow and Kaaba marker in a separate canvas layer. The arrow rotates with the device heading and does not alter the camera image. The frame is read locally and is not uploaded to a server." },
    { question: "Why does the arrow move when I turn the phone?", answer: "It follows the device heading in real time. A slow, steady movement is normal; if the arrow jumps violently, move away from metal and electrical equipment and recalibrate." },
    { question: "How do I calibrate the phone compass?", answer: "Hold the phone flat and move it in a figure-eight for a few seconds. The calibration prompt appears when the system detects real jitter in the readings, not when the reading is merely stable. Wait for the quality badge to improve." },
    { question: "Why does the reading drift or the arrow jump suddenly?", answer: "The usual cause is magnetic interference from a metal frame, air conditioner, speaker, laptop or magnetic case. A weak sensor or a relative rather than absolute heading can also be responsible. Move a metre away, remove a magnetic case, and recalibrate." },
    { question: "What do Approximate, Good and Excellent mean?", answer: "Approximate means the browser provides no absolute heading. Low quality means confidence below 0.5; Good is 0.5 to below 0.8; Excellent is 0.8 or higher. No sensor means the phone provides no heading. Confidence is calculated from differences between readings over a 30-reading window, blended with iOS compass accuracy when available." },
    { question: "What should I do when the badge says Low quality?", answer: "Move away from metal and electronics, remove a magnetic case, move the phone in a figure-eight, and wait for the reading to settle. If low quality persists, the device sensor may be weak; compare with a physical compass or another phone." },
    { question: "When is the camera better than a numeric bearing?", answer: "In small rooms or indoors, where turning a number into a direction is awkward, you see the arrow over what is in front of you and align the phone with a wall or door. It also helps when you do not have a separate compass. It does not improve the sensor, so combine it with a physical compass if the badge is low." },
    { question: "What if my phone has no orientation sensor?", answer: "The page shows the No sensor badge and falls back to the numeric bearing only. Use a physical compass to align; the camera feed alone cannot establish north." },
    { question: "Does it work on iPhone and Android?", answer: "Yes on iPhone iOS 13 or later, where the browser may ask for motion-sensor permission. On Android it needs a compass/gyroscope. It works in modern Chrome, Safari, Firefox, Edge and Samsung Internet, with a numeric fallback when no sensor is available." },
    { question: "Why is the camera view black?", answer: "Usually the camera permission is blocked, another app is using the camera, or the page is not on HTTPS. Allow camera access in the browser settings, close other camera apps, and reload the page." },
    { question: "What data is saved about me?", answer: "The location is stored in localStorage in your browser only; a GPS copy is rounded to 0.1° (about 11 km) and deleted after 30 days. You can turn saving off or clear the location from inside the tool. The camera frame and location are not sent to any server." },
    { question: "Can I share a screenshot?", answer: "Yes. The share button uses the Web Share API when available; otherwise it downloads a PNG. The snapshot includes the camera view, arrow and badge, and is shared directly from your device." },
  ],
  tr: [
    { question: "Kıble kamerası ne kadar doğru?", answer: "Doğruluk cihazın pusula/jiroskop kalitesine ve ortama bağlıdır. Manyetik parazitte \"Yaklaşık\" rozeti görünür. Metalden uzak durun ve 8 hareketiyle kalibre edin." },
    { question: "Çevrimdışı çalışır mı?", answer: "Sayfa yüklendikten sonra hesaplama yerel yapılır; ilk yükleme için ağ gerekir." },
    { question: "Pusulayı nasıl kalibre ederim?", answer: "Cihazı birkaç saniye 8 şeklinde hareket ettirin. Araç yalnızca gerçek parazit tespit ettiğinde kalibrasyon uyarısı verir." },
    { question: "iPhone ve Android'de çalışır mı?", answer: "iPhone iOS 13+ ve pusula/jiroskop içeren Android cihazlarda çalışır. Sensörsüz cihazlarda sayısal açı gösterilir." },
    { question: "GPS gerekli mi?", answer: "En doğru sonuç için GPS önerilir; ancak 150+ şehir listesinden veya manuel koordinatla da çalışır." },
    { question: "Ok neden sürekli dönüyor?", answer: "Genellikle yakındaki metal veya elektronik cihazlar sebeptir. Bir metre uzaklaşın ve kalibre edin." },
    { question: "Dijital pusuladan farkı ne?", answer: "Yön canlı kamera görüntüsünün üzerinde çizilir, açı okumak zorunda kalmazsınız." },
    { question: "Manyetik sapma düzeltiliyor mu?", answer: "Evet, konumunuza ve tarihe göre yerel olarak hesaplanır. iOS zaten gerçek kuzey sağladığı için ek düzeltme uygulanmaz." },
    { question: "Batarya tüketimi?", answer: "Cihaz sabitken kare hızı düşer, sayfa gizlendiğinde çizim durur." },
    { question: "Verilerim kaydediliyor mu?", answer: "Konumunuz hiçbir sunucuya gönderilmez. Ayarlar yalnızca tarayıcınızda tutulur; istediğiniz zaman silebilirsiniz." },
    { question: "Ekran görüntüsü kaydedebilir miyim?", answer: "Evet, 📤 düğmesini kullanın." },
    { question: "Sensörüm yoksa?", answer: "Kıble açısı sayısal olarak gösterilir; fiziksel bir pusula ile hizalayabilirsiniz." },
  ],
  id: [
    { question: "Seberapa akurat Kamera Kiblat?", answer: "Akurasi tergantung sensor kompas/giroskop dan lingkungan. Saat ada gangguan magnet, muncul lencana \"Perkiraan\". Jauhi logam dan kalibrasi dengan gerakan angka 8." },
    { question: "Bisa offline?", answer: "Setelah halaman dimuat, perhitungan berjalan lokal; muat awal masih perlu jaringan." },
    { question: "Cara kalibrasi kompas?", answer: "Gerakkan perangkat dalam pola angka 8 selama beberapa detik. Peringatan hanya muncul saat ada gangguan nyata." },
    { question: "Berjalan di iPhone dan Android?", answer: "iOS 13+ dan Android dengan kompas/giroskop. Tanpa sensor, ditampilkan sudut numerik saja." },
    { question: "GPS wajib?", answer: "GPS memberi lokasi paling akurat, tetapi Anda bisa memilih kota dari daftar 150+ atau memasukkan koordinat manual." },
    { question: "Panah selalu berputar?", answer: "Biasanya karena gangguan magnet dekat. Menjauh sejauh satu meter dan kalibrasi." },
    { question: "Beda dari kompas digital?", answer: "Arah digambar di atas tampilan kamera langsung — tidak perlu membaca angka sudut." },
    { question: "Deklinasi magnetik?", answer: "Ya, dihitung lokal berdasarkan lokasi dan tanggal. Pada iOS sudah utara sebenar, tidak ada koreksi tambahan." },
    { question: "Konsumsi baterai?", answer: "Frame rate berkurang saat idle; menggambar berhenti saat halaman tersembunyi." },
    { question: "Data disimpan?", answer: "Tidak dikirim ke server. Pengaturan hanya di browser (localStorage). Bisa dinonaktifkan/dihapus dari alat." },
    { question: "Simpan tangkapan layar?", answer: "Ya, ketuk tombol 📤." },
    { question: "Tanpa sensor?", answer: "Ditampilkan sudut kiblat secara numerik." },
  ],
  fr: [
    { question: "Quelle est la précision ?", answer: "La précision dépend des capteurs et de l'environnement. En cas d'interférence, le badge devient \"Approximatif\". Éloignez-vous des métaux et calibrez en 8." },
    { question: "Fonctionne hors ligne ?", answer: "Après le chargement, le calcul est local ; le premier chargement nécessite le réseau." },
    { question: "Comment calibrer ?", answer: "Bougez l'appareil en 8 pendant quelques secondes. L'avertissement n'apparaît qu'en cas de vraie perturbation." },
    { question: "iPhone et Android ?", answer: "iOS 13+ et Android avec boussole/gyroscope. Sans capteur, un mode numérique s'affiche." },
    { question: "GPS obligatoire ?", answer: "GPS est le plus précis ; sinon 150+ villes ou coordonnées manuelles." },
    { question: "La flèche tourne sans cesse ?", answer: "Interférence magnétique proche. Éloignez-vous d'un mètre et recalibrez." },
    { question: "Différence avec une boussole numérique ?", answer: "La direction est dessinée par-dessus le flux caméra — pas besoin de lire un angle." },
    { question: "Correction de déclinaison ?", answer: "Oui, estimée localement selon lieu et date. Sur iOS, déjà nord vrai." },
    { question: "Batterie ?", answer: "Fréquence réduite en veille ; dessin arrêté si la page est cachée." },
    { question: "Données ?", answer: "Position jamais envoyée. Réglages en localStorage. Vous pouvez refuser ou effacer." },
    { question: "Capture ?", answer: "Oui via le bouton 📤." },
    { question: "Sans capteur ?", answer: "L'angle de la Qibla est affiché en numérique." },
  ],
};

const relatedToolsByLocale: Record<Locale, { title: string; icon: string; href: string }[]> = {
  ar: [
    { title: "اتجاه القبلة", icon: "🧭", href: "/tools/qibla-direction" },
    { title: "التقويم الهجري", icon: "📅", href: "/tools/hijri-converter" },
    { title: "مواقيت الصلاة", icon: "🕌", href: "/tools/prayer-times" },
    { title: "المسبحة الإلكترونية", icon: "📿", href: "/tools/tasbeeh-counter" },
    { title: "حاسبة الزكاة", icon: "💰", href: "/tools/zakat-calculator" },
    { title: "الفدية والكفارة", icon: "🌲", href: "/tools/fidyah-kaffarah" },    { title: "حاسبة العمرة", icon: "🕋", href: "/tools/umrah-calculator" },
    { title: "حاسبة الميراث", icon: "📜", href: "/tools/inheritance-calculator" },

  ],
  en: [
    { title: "Qibla Direction", icon: "🧭", href: "/en/tools/qibla-direction" },
    { title: "Hijri Converter", icon: "📅", href: "/en/tools/hijri-converter" },
    { title: "Prayer Times", icon: "🕌", href: "/en/tools/prayer-times" },
    { title: "Tasbeeh Counter", icon: "📿", href: "/en/tools/tasbeeh-counter" },
    { title: "Zakat Calculator", icon: "💰", href: "/en/tools/zakat-calculator" },
    { title: "Fidyah & Kaffarah", icon: "🌲", href: "/en/tools/fidyah-kaffarah" },    { title: "Umrah Calculator", icon: "🕋", href: "/en/tools/umrah-calculator" },
    { title: "Inheritance Calculator", icon: "📜", href: "/en/tools/inheritance-calculator" },

  ],
  tr: [
    { title: "Kıble Yönü", icon: "🧭", href: "/tr/tools/qibla-direction" },
    { title: "Hicri Takvim", icon: "📅", href: "/tr/tools/hijri-converter" },
    { title: "Namaz Vakitleri", icon: "🕌", href: "/tr/tools/prayer-times" },
    { title: "Tesbih Sayaç", icon: "📿", href: "/tr/tools/tasbeeh-counter" },
    { title: "Zekat Hesaplayıcı", icon: "💰", href: "/tr/tools/zakat-calculator" },
    { title: "Fidye & Keffaret", icon: "🌲", href: "/tr/tools/fidyah-kaffarah" },    { title: "Umre Hesaplama", icon: "🕋", href: "/tr/tools/umrah-calculator" },
    { title: "Miras Hesaplayıcı", icon: "📜", href: "/tr/tools/inheritance-calculator" },

  ],
  id: [
    { title: "Arah Kiblat", icon: "🧭", href: "/id/tools/qibla-direction" },
    { title: "Konverter Hijriah", icon: "📅", href: "/id/tools/hijri-converter" },
    { title: "Waktu Sholat", icon: "🕌", href: "/id/tools/prayer-times" },
    { title: "Penghitung Tasbih", icon: "📿", href: "/id/tools/tasbeeh-counter" },
    { title: "Kalkulator Zakat", icon: "💰", href: "/id/tools/zakat-calculator" },
    { title: "Fidyah & Kafarat", icon: "🌲", href: "/id/tools/fidyah-kaffarah" },    { title: "Kalkulator Umrah", icon: "🕋", href: "/id/tools/umrah-calculator" },
    { title: "Kalkulator Waris", icon: "📜", href: "/id/tools/inheritance-calculator" },

  ],
  fr: [
    { title: "Direction Qibla", icon: "🧭", href: "/fr/tools/qibla-direction" },
    { title: "Convertisseur Hijri", icon: "📅", href: "/fr/tools/hijri-converter" },
    { title: "Heures de Prière", icon: "🕌", href: "/fr/tools/prayer-times" },
    { title: "Compteur Tasbih", icon: "📿", href: "/fr/tools/tasbeeh-counter" },
    { title: "Calculatrice Zakat", icon: "💰", href: "/fr/tools/zakat-calculator" },
    { title: "Fidyah & Kaffarah", icon: "🌲", href: "/fr/tools/fidyah-kaffarah" },    { title: "Calculateur de Omra", icon: "🕋", href: "/fr/tools/umrah-calculator" },
    { title: "Calculateur d'Héritage", icon: "📜", href: "/fr/tools/inheritance-calculator" },

  ],
};

/* ══════════════════════════════════════════════════════════════
   Client — الصفحة الرئيسية
   ══════════════════════════════════════════════════════════════ */
const LAST_LOCATION_KEY = "qibla_last_location_v3";
const PRIVACY_KEY = "qibla_privacy_v1"; // "off" = لا تحفظ
const APP_PROMO_KEY = "qibla_app_promo_dismissed_v1";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.sacredpath.qiblalens";

interface SavedLocation {
  lat: number;
  lng: number;
  bearing: number;
  cityKey?: string;
  cityName?: string;
  method: "gps" | "city" | "manual";
  timestamp: number;
  /** إذا كان الموقع من GPS، نحفظ نسخة مقربة (0.1° ≈ 11km) لحماية الخصوصية */
  approx?: boolean;
}

export default function Client({ locale = "ar" }: { locale?: Locale }) {
  const [mode, setMode] = useState<Mode>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [errorHint, setErrorHint] = useState<"insecure" | "denied" | "timeout" | "unavailable" | "">("");
  const [userLat, setUserLat] = useState(0);
  const [userLng, setUserLng] = useState(0);
  const [bearing, setBearing] = useState(0);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [manualLat, setManualLat] = useState("");
  const [manualLng, setManualLng] = useState("");
  const [showAR, setShowAR] = useState(false);
  const [arCompassOnly, setArCompassOnly] = useState(false);
  const [citySearch, setCitySearch] = useState("");
  const [lastLocation, setLastLocation] = useState<SavedLocation | null>(null);
  const [activeCityName, setActiveCityName] = useState<string>("");
  const [savePrivacy, setSavePrivacy] = useState(true); // true = يحفظ, false = لا
  const [showAppPromo, setShowAppPromo] = useState(false);
  const promoCloseRef = useRef<HTMLButtonElement>(null);

  const L = useMemo(() => makeL(locale), [locale]);
  const dir = locale === "ar" ? "rtl" : "ltr";
  const faqs = faqsByLocale[locale];
  const seoContent = seoContentByLocale[locale];
  const relatedTools = relatedToolsByLocale[locale];

  /* استرجاع الإعدادات والموقع الأخير */
  useEffect(() => {
    try {
      const priv = localStorage.getItem(PRIVACY_KEY);
      if (priv === "off") setSavePrivacy(false);
      const raw = localStorage.getItem(LAST_LOCATION_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedLocation;
        if (Date.now() - parsed.timestamp < 30 * 24 * 60 * 60 * 1000) {
          setLastLocation(parsed);
        } else {
          localStorage.removeItem(LAST_LOCATION_KEY);
        }
      }
    } catch {}
  }, []);

  /* إعلان تطبيق Qibla Lens — يظهر مرة واحدة حتى يغلقه المستخدم */
  useEffect(() => {
    let dismissed = false;
    try { dismissed = localStorage.getItem(APP_PROMO_KEY) === "1"; } catch {}
    if (dismissed) return;
    const timer = setTimeout(() => setShowAppPromo(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const dismissAppPromo = useCallback(() => {
    setShowAppPromo(false);
    try { localStorage.setItem(APP_PROMO_KEY, "1"); } catch {}
  }, []);

  useEffect(() => {
    if (!showAppPromo) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismissAppPromo();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    const focusTimer = setTimeout(() => promoCloseRef.current?.focus(), 60);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      clearTimeout(focusTimer);
    };
  }, [showAppPromo, dismissAppPromo]);

  const togglePrivacy = useCallback(() => {
    setSavePrivacy(v => {
      const nv = !v;
      try {
        localStorage.setItem(PRIVACY_KEY, nv ? "" : "off");
        if (!nv) localStorage.removeItem(LAST_LOCATION_KEY);
      } catch {}
      if (!nv) setLastLocation(null);
      return nv;
    });
  }, []);

  const clearSavedLocation = useCallback(() => {
    try { localStorage.removeItem(LAST_LOCATION_KEY); } catch {}
    setLastLocation(null);
  }, []);

  const saveLocation = useCallback((loc: SavedLocation) => {
    if (!savePrivacy) return;
    try {
      // خصوصية: إذا GPS، نحفظ نسخة مقربة
      const stored: SavedLocation = loc.method === "gps"
        ? { ...loc, lat: Math.round(loc.lat * 10) / 10, lng: Math.round(loc.lng * 10) / 10, approx: true }
        : loc;
      localStorage.setItem(LAST_LOCATION_KEY, JSON.stringify(stored));
      setLastLocation(stored);
    } catch {}
  }, [savePrivacy]);

  const showResult = useCallback((lat: number, lng: number, opts: { method: "gps" | "city" | "manual"; cityKey?: string; cityName?: string; } = { method: "gps" }) => {
    const b = calcQiblaBearing(lat, lng);
    setUserLat(lat);
    setUserLng(lng);
    setBearing(b);
    setActiveCityName(opts.cityName || "");
    // ما نفتحش الكاميرا فوراً — نعرض شاشة preflight (نقرة مستخدم مباشرة قبل getUserMedia)
    setMode("preflight");
    saveLocation({
      lat, lng, bearing: b,
      cityKey: opts.cityKey,
      cityName: opts.cityName,
      method: opts.method,
      timestamp: Date.now(),
    });
  }, [saveLocation]);

  const openCamera = useCallback((compassOnly = false) => {
    setArCompassOnly(compassOnly);
    setShowAR(true);
  }, []);

  const handleGPS = () => {
    if (typeof window !== "undefined" && !window.isSecureContext) {
      setErrorMsg(L(
        "تحديد الموقع يتطلب اتصالاً آمناً (HTTPS).",
        "Geolocation requires a secure (HTTPS) connection.",
        "Konum HTTPS bağlantı gerektirir.",
        "Geolokasi memerlukan koneksi HTTPS.",
        "La géolocalisation nécessite HTTPS."
      ));
      setErrorHint("insecure");
      setMode("error");
      return;
    }
    if (!navigator.geolocation) {
      setErrorMsg(L(
        "متصفحك لا يدعم تحديد الموقع الجغرافي.",
        "Your browser doesn't support geolocation.",
        "Tarayıcınız konum belirlemeyi desteklemiyor.",
        "Browser Anda tidak mendukung geolokasi.",
        "Votre navigateur ne supporte pas la géolocalisation."
      ));
      setErrorHint("unavailable");
      setMode("error");
      return;
    }
    setMode("locating");
    navigator.geolocation.getCurrentPosition(
      (pos) => showResult(pos.coords.latitude, pos.coords.longitude, { method: "gps" }),
      (err) => {
        let hint: typeof errorHint = "";
        let msg = "";
        if (err.code === err.PERMISSION_DENIED) {
          hint = "denied";
          msg = L(
            "رفضت متصفحك مشاركة الموقع. اسمح به من إعدادات الموقع، أو اختر مدينة بدلاً من GPS.",
            "You denied location sharing. Allow it in site settings, or pick a city instead of GPS.",
            "Konum reddedildi. İzin verin veya şehir seçin.",
            "Lokasi ditolak. Izinkan atau pilih kota.",
            "Localisation refusée. Autorisez-la ou choisissez une ville."
          );
        } else if (err.code === err.TIMEOUT) {
          hint = "timeout";
          msg = L(
            "انتهت مهلة تحديد الموقع. جرب مرة أخرى أو اختر مدينة.",
            "Location timed out. Try again or pick a city.",
            "Zaman aşımı. Tekrar deneyin veya şehir seçin.",
            "Waktu habis. Coba lagi atau pilih kota.",
            "Délai dépassé. Réessayez ou choisissez une ville."
          );
        } else {
          hint = "unavailable";
          msg = L(
            "تعذر تحديد موقعك. تأكد أن GPS مفعل، أو اختر مدينة.",
            "Could not determine your location. Make sure GPS is enabled, or pick a city.",
            "Konumunuz belirlenemedi.",
            "Lokasi tidak dapat ditentukan.",
            "Impossible de déterminer votre position."
          );
        }
        setErrorMsg(msg);
        setErrorHint(hint);
        setMode("error");
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 }
    );
  };

  const handleCitySelect = () => {
    if (!selectedCity) return;
    const city = CITIES[selectedCity];
    if (city) showResult(city.lat, city.lng, {
      method: "city",
      cityKey: selectedCity,
      cityName: locale === "ar" ? city.ar : (city.en || city.ar),
    });
  };

  const handleManual = () => {
    const lat = parseFloat(manualLat);
    const lng = parseFloat(manualLng);
    if (isNaN(lat) || isNaN(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      setErrorMsg(L("إحداثيات غير صحيحة", "Invalid coordinates", "Geçersiz koordinatlar", "Koordinat tidak valid", "Coordonnées invalides"));
      setErrorHint("");
      setMode("error");
      return;
    }
    showResult(lat, lng, { method: "manual" });
  };

  const resumeLast = () => {
    if (!lastLocation) return;
    showResult(lastLocation.lat, lastLocation.lng, {
      method: lastLocation.method,
      cityKey: lastLocation.cityKey,
      cityName: lastLocation.cityName,
    });
  };

  const resetAll = () => {
    setMode("idle");
    setErrorMsg("");
    setErrorHint("");
    setSelectedCountry("");
    setSelectedCity("");
    setManualLat("");
    setManualLng("");
    setCitySearch("");
  };

  /* بحث المدن مع تطبيع العربية + إظهار الدولة */
  const filteredCities = useMemo(() => {
    if (!citySearch.trim()) {
      return selectedCountry
        ? COUNTRIES[selectedCountry].cities.map(k => ({ key: k, ...CITIES[k] }))
        : [];
    }
    const q = normalize(citySearch);
    // ترتيب النتائج: تطابق من البداية أعلى، ثم بحسب تكرار الأحرف
    const results: Array<{ key: string; info: CityInfo; score: number }> = [];
    for (const [key, c] of Object.entries(CITIES)) {
      const arN = normalize(c.ar);
      const enN = normalize(c.en || "");
      const altN = (c.alt || []).map(normalize);
      const keyN = key.toLowerCase();

      let score = 0;
      if (arN === q || enN === q) score = 100;
      else if (arN.startsWith(q) || enN.startsWith(q) || keyN.startsWith(q)) score = 80;
      else if (arN.includes(q) || enN.includes(q) || keyN.includes(q)) score = 60;
      else if (altN.some(a => a.includes(q))) score = 50;

      if (score > 0) results.push({ key, info: c, score });
    }
    results.sort((a, b) => b.score - a.score);
    return results.slice(0, 20).map(r => ({ key: r.key, ...r.info }));
  }, [citySearch, selectedCountry]);

  /* HowTo JSON-LD only. The page-level WebPage schema is server-rendered in
     page.tsx; FAQ and breadcrumbs are emitted by StructuredData below. */
  const jsonLd = useMemo(() => {
    const howTo = {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "inLanguage": locale,
      "name": L("كيفية استخدام كاميرا القبلة", "How to use Qibla Camera", "Kıble Kamerası nasıl kullanılır", "Cara menggunakan Kamera Kiblat", "Comment utiliser la Caméra Qibla"),
      "totalTime": "PT2M",
      "supply": [{ "@type": "HowToSupply", "name": L("هاتف بكاميرا وحساس بوصلة", "Phone with camera & compass sensor", "Kameralı ve pusulalı telefon", "Ponsel berkamera dan kompas", "Téléphone avec caméra et boussole") }],
      "step": [
        { "@type": "HowToStep", "name": L("تحديد الموقع", "Set location", "Konum ayarla", "Atur lokasi", "Définir la position"), "text": L("اختر GPS أو مدينتك أو أدخل الإحداثيات يدوياً", "Choose GPS, your city, or enter coordinates manually", "GPS, şehir veya manuel koordinat", "Pilih GPS, kota, atau manual", "GPS, ville ou coordonnées") },
        { "@type": "HowToStep", "name": L("السماح بالكاميرا والاتجاه", "Allow camera & orientation", "Kamera ve sensör izni", "Izin kamera dan sensor", "Autoriser caméra et capteur"), "text": L("انقر زر بدء الكاميرا ثم اسمح بالوصول", "Tap the start camera button and grant access", "Kamera başlat butonuna dokunun", "Ketuk mulai kamera lalu izinkan", "Touchez démarrer et autorisez") },
        { "@type": "HowToStep", "name": L("توجيه الجهاز", "Point device", "Cihazı yönlendirin", "Arahkan perangkat", "Orientez l'appareil"), "text": L("اتبع السهم لتدوير الهاتف حتى يشير إلى القبلة", "Follow the arrow to rotate the phone until it points to the Qibla", "Ok kıbleyi gösterene kadar telefonu döndürün", "Ikuti panah untuk memutar ponsel hingga mengarah ke kiblat", "Suivez la flèche pour tourner le téléphone jusqu'à ce qu'il pointe vers la Qibla") },
      ]
    };
    return [howTo];
  }, [L, locale]);

  /* ══════════════════════════ Render ══════════════════════════ */
  if (showAR) {
    return (
      <ARCamera
        lat={userLat}
        lng={userLng}
        bearing={bearing}
        onBack={() => { setShowAR(false); setMode("idle"); }}
        locale={locale}
        cityName={activeCityName}
        initialCompassOnly={arCompassOnly}
      />
    );
  }

  return (
    <>
      {/* JSON-LD — يُفضّل أن يُنقل إلى page.tsx (server) لتحسين الفهرسة */}
      {jsonLd.map((s, i) => (
        <Script
          key={i}
          id={`qibla-jsonld-${i}`}
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}

      <main className="max-w-[760px] mx-auto" dir={dir} lang={locale}>
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-8 mb-6">
          <header className="mb-6">
            <h1 className="text-2xl md:text-3xl font-extrabold mb-2 bg-gradient-to-r from-purple-700 via-purple-600 to-emerald-600 bg-clip-text text-transparent">
              📸 {L("اتجاه القبلة بالكاميرا بدون تحميل", "Qibla Camera — No Download", "Kameralı Kıble Yönü — İndirmeden", "Arah Kiblat Kamera — Tanpa Download", "Direction Qibla par Caméra — Sans Téléchargement")}
            </h1>
            <p className="text-sm md:text-base text-gray-600 leading-relaxed">
              {L(
                "وجّه كاميرتك نحو القبلة. الأداة تعرض شارة \"تقريبي\" أو \"جيد\" أو \"ممتاز\" حسب جودة حساس جهازك.",
                "Point your camera toward Qibla. The tool shows an Approximate / Good / Excellent badge based on your device sensor quality.",
                "Kameranızı Kıble yönüne çevirin. Sensör kalitesine göre bir doğruluk rozeti gösterilir.",
                "Arahkan kamera ke kiblat. Lencana akurasi ditampilkan sesuai kualitas sensor.",
                "Orientez votre caméra vers la Qibla. Un badge indique la qualité selon vos capteurs."
              )}
            </p>
          </header>

          {/* استئناف آخر موقع + حذف */}
          {mode === "idle" && lastLocation && (
            <div className="mb-4 flex items-center gap-2">
              <button
                onClick={resumeLast}
                className="flex-1 flex items-center gap-3 bg-gradient-to-r from-emerald-50 to-teal-50 hover:from-emerald-100 hover:to-teal-100 border-2 border-emerald-200 rounded-xl px-4 py-3 transition-all active:scale-[0.98]"
              >
                <span className="text-2xl" aria-hidden="true">↩️</span>
                <div className="flex-1 text-start">
                  <p className="text-sm font-bold text-emerald-800">
                    {L("متابعة الاتجاه السابق", "Resume last session", "Son oturuma devam et", "Lanjutkan sesi terakhir", "Reprendre")}
                  </p>
                  <p className="text-xs text-emerald-600 mt-0.5">
                    {lastLocation.cityName || `${lastLocation.lat.toFixed(2)}°, ${lastLocation.lng.toFixed(2)}°`}
                    {" · "}
                    {lastLocation.bearing.toFixed(1)}°
                    {lastLocation.approx && ` · ${L("(مقرّب)", "(approx)", "(yaklaşık)", "(perkiraan)", "(approx.)")}`}
                  </p>
                </div>
                <span className="text-emerald-500 font-bold" aria-hidden="true">→</span>
              </button>
              <button
                onClick={clearSavedLocation}
                className="text-xs text-gray-500 hover:text-red-600 underline px-2"
                aria-label={L("حذف الموقع المحفوظ", "Delete saved location", "Kaydedilen konumu sil", "Hapus lokasi tersimpan", "Supprimer la position enregistrée")}
              >
                {L("حذف", "Delete", "Sil", "Hapus", "Effacer")}
              </button>
            </div>
          )}

          {mode === "idle" && (
            <div className="space-y-3">
              <p className="text-sm font-semibold text-gray-700 mb-2">
                {L("اختر طريقة تحديد موقعك:", "Choose location method:", "Konum yöntemi:", "Metode lokasi:", "Méthode de localisation :")}
              </p>

              <button
                onClick={handleGPS}
                className="w-full flex items-center gap-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold px-5 py-4 rounded-xl transition-all active:scale-[0.98] shadow-sm hover:shadow-lg text-start"
              >
                <span className="text-3xl" aria-hidden="true">📍</span>
                <div className="flex-1">
                  <p className="font-bold">{L("GPS تلقائي", "Auto GPS", "Otomatik GPS", "GPS Otomatis", "GPS Auto")}</p>
                  <p className="text-xs opacity-90">{L("الأدق — يستخدم موقعك الحقيقي", "Most accurate — real location", "En doğru", "Paling akurat", "Le plus précis")}</p>
                </div>
                <span className="text-2xl opacity-70" aria-hidden="true">→</span>
              </button>

              <button
                onClick={() => setMode("city")}
                className="w-full flex items-center gap-4 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold px-5 py-4 rounded-xl transition-all active:scale-[0.98] shadow-sm hover:shadow-lg text-start"
              >
                <span className="text-3xl" aria-hidden="true">🏙️</span>
                <div className="flex-1">
                  <p className="font-bold">{L("اختيار مدينة", "Select city", "Şehir seç", "Pilih kota", "Sélectionner ville")}</p>
                  <p className="text-xs opacity-90">{L("من قائمة +150 مدينة", "From 150+ cities", "150+ şehir", "150+ kota", "150+ villes")}</p>
                </div>
                <span className="text-2xl opacity-70" aria-hidden="true">→</span>
              </button>

              <button
                onClick={() => setMode("manual")}
                className="w-full flex items-center gap-4 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-bold px-5 py-4 rounded-xl transition-all active:scale-[0.98] shadow-sm hover:shadow-lg text-start"
              >
                <span className="text-3xl" aria-hidden="true">📐</span>
                <div className="flex-1">
                  <p className="font-bold">{L("إدخال الإحداثيات", "Manual coordinates", "Manuel koordinat", "Koordinat manual", "Coordonnées manuelles")}</p>
                  <p className="text-xs opacity-90">{L("خط العرض وخط الطول", "Latitude and longitude", "Enlem/boylam", "Lintang/bujur", "Latitude/longitude")}</p>
                </div>
                <span className="text-2xl opacity-70" aria-hidden="true">→</span>
              </button>

              {/* إعداد الخصوصية */}
              <div className="mt-4 flex items-center justify-between bg-gray-50 border border-gray-200 rounded-xl px-4 py-3">
                <div className="text-xs text-gray-700 flex-1 leading-relaxed">
                  <p className="font-semibold">
                    🔒 {L("الخصوصية", "Privacy", "Gizlilik", "Privasi", "Confidentialité")}
                  </p>
                  <p className="mt-0.5">
                    {savePrivacy
                      ? L("سيُحفظ موقعك محلياً فقط (GPS يُقرّب) لمدة 30 يوم.", "Location saved locally only (GPS is rounded) for 30 days.", "Konum yalnızca yerel olarak, yuvarlanarak 30 gün saklanır.", "Lokasi disimpan lokal (dibulatkan) 30 hari.", "Position stockée localement (arrondie) pendant 30 jours.")
                      : L("لا يتم حفظ موقعك.", "Location is not saved.", "Konum kaydedilmiyor.", "Lokasi tidak disimpan.", "La position n'est pas enregistrée.")
                    }
                  </p>
                </div>
                <label className="ml-3 rtl:mr-3 rtl:ml-0 inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={savePrivacy}
                    onChange={togglePrivacy}
                    className="sr-only peer"
                    aria-label={L("حفظ الموقع محلياً لمدة 30 يوم", "Save location locally for 30 days", "Konumu 30 gün boyunca yerel olarak sakla", "Simpan lokasi secara lokal selama 30 hari", "Enregistrer la position localement pendant 30 jours")}
                  />
                  <div className="w-11 h-6 bg-gray-300 peer-checked:bg-emerald-500 rounded-full relative transition-colors">
                    <span className={`absolute top-0.5 ${savePrivacy ? (dir === "rtl" ? "right-0.5" : "left-[calc(100%-1.375rem)]") : (dir === "rtl" ? "right-[calc(100%-1.375rem)]" : "left-0.5")} w-5 h-5 bg-white rounded-full shadow transition-all`} />
                  </div>
                </label>
              </div>
            </div>
          )}

          {mode === "city" && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="city-search">
                  🔍 {L("ابحث عن مدينتك:", "Search your city:", "Şehir ara:", "Cari kota:", "Rechercher :")}
                </label>
                <input
                  id="city-search"
                  type="search"
                  value={citySearch}
                  onChange={(e) => setCitySearch(e.target.value)}
                  placeholder={L("مثال: القاهرة، دبي، لندن...", "e.g. Cairo, Dubai, London...", "Örn: İstanbul...", "Contoh: Jakarta...", "Ex: Paris...")}
                  className="w-full border-2 border-gray-200 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                  autoComplete="off"
                />
              </div>

              {!citySearch && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="country-select">
                    🌍 {L("أو اختر الدولة:", "Or select country:", "Ülke seç:", "Pilih negara:", "Pays :")}
                  </label>
                  <select
                    id="country-select"
                    value={selectedCountry}
                    onChange={(e) => { setSelectedCountry(e.target.value); setSelectedCity(""); }}
                    className="w-full border-2 border-gray-200 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm bg-white outline-none transition-colors"
                  >
                    <option value="">{L("-- اختر الدولة --", "-- Select country --", "-- Ülke --", "-- Negara --", "-- Pays --")}</option>
                    {Object.entries(COUNTRIES).map(([code, c]) => (
                      <option key={code} value={code}>
                        {locale === "ar" ? c.ar : c.en}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {filteredCities.length > 0 && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {L("اختر المدينة:", "Select city:", "Şehir:", "Kota:", "Ville :")}
                  </label>
                  <div className="max-h-64 overflow-y-auto border-2 border-gray-200 rounded-xl divide-y divide-gray-100">
                    {filteredCities.map((c) => {
                      const countryName = COUNTRIES[c.country] ? (locale === "ar" ? COUNTRIES[c.country].ar : COUNTRIES[c.country].en) : "";
                      return (
                        <button
                          key={c.key}
                          onClick={() => setSelectedCity(c.key)}
                          className={`w-full text-start px-4 py-3 hover:bg-emerald-50 transition-colors flex items-center gap-3 ${selectedCity === c.key ? "bg-emerald-100 font-bold" : ""}`}
                        >
                          <span className="text-lg" aria-hidden="true">📍</span>
                          <div className="flex-1">
                            <span className="text-sm">{locale === "ar" ? c.ar : (c.en || c.ar)}</span>
                            {countryName && <span className="text-xs text-gray-500 mx-2">— {countryName}</span>}
                            <span className="text-xs text-gray-400 block">{c.lat.toFixed(2)}°, {c.lng.toFixed(2)}°</span>
                          </div>
                          {selectedCity === c.key && <span className="text-emerald-500" aria-hidden="true">✓</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {citySearch && filteredCities.length === 0 && (
                <p className="text-center text-gray-500 text-sm py-6">
                  {L("لم يتم العثور على نتائج", "No results found", "Sonuç yok", "Tidak ditemukan", "Aucun résultat")}
                </p>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  onClick={handleCitySelect}
                  disabled={!selectedCity}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-500 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold px-6 py-3 rounded-xl transition-colors active:scale-[0.98]"
                >
                  ▶️ {L("متابعة", "Continue", "Devam", "Lanjut", "Continuer")}
                </button>
                <button
                  onClick={resetAll}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold px-6 py-3 rounded-xl transition-colors"
                >
                  {L("رجوع", "Back", "Geri", "Kembali", "Retour")}
                </button>
              </div>
            </div>
          )}

          {mode === "manual" && (
            <div className="space-y-4">
              <div>
                <label htmlFor="lat-input" className="block text-sm font-semibold text-gray-700 mb-2">
                  {L("خط العرض (Latitude):", "Latitude:", "Enlem:", "Lintang:", "Latitude :")}
                </label>
                <input
                  id="lat-input"
                  type="number"
                  step="any"
                  min="-90"
                  max="90"
                  value={manualLat}
                  onChange={(e) => setManualLat(e.target.value)}
                  placeholder="30.0444"
                  className="w-full border-2 border-gray-200 focus:border-amber-500 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                  inputMode="decimal"
                />
                <p className="text-xs text-gray-500 mt-1">{L("من -90 إلى 90", "From -90 to 90", "-90 ile 90 arası", "-90 hingga 90", "-90 à 90")}</p>
              </div>
              <div>
                <label htmlFor="lng-input" className="block text-sm font-semibold text-gray-700 mb-2">
                  {L("خط الطول (Longitude):", "Longitude:", "Boylam:", "Bujur:", "Longitude :")}
                </label>
                <input
                  id="lng-input"
                  type="number"
                  step="any"
                  min="-180"
                  max="180"
                  value={manualLng}
                  onChange={(e) => setManualLng(e.target.value)}
                  placeholder="31.2357"
                  className="w-full border-2 border-gray-200 focus:border-amber-500 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                  inputMode="decimal"
                />
                <p className="text-xs text-gray-500 mt-1">{L("من -180 إلى 180", "From -180 to 180", "-180 ile 180", "-180 hingga 180", "-180 à 180")}</p>
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={handleManual}
                  disabled={!manualLat || !manualLng}
                  className="flex-1 bg-amber-600 hover:bg-amber-500 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold px-6 py-3 rounded-xl transition-colors active:scale-[0.98]"
                >
                  ▶️ {L("متابعة", "Continue", "Devam", "Lanjut", "Continuer")}
                </button>
                <button
                  onClick={resetAll}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold px-6 py-3 rounded-xl transition-colors"
                >
                  {L("رجوع", "Back", "Geri", "Kembali", "Retour")}
                </button>
              </div>
            </div>
          )}

          {/* شاشة preflight — نطلب نقرة صريحة قبل تشغيل الكاميرا */}
          {mode === "preflight" && (
            <div className="text-center py-6" role="dialog" aria-labelledby="preflight-title">
              <div className="text-5xl mb-3" aria-hidden="true">📷</div>
              <h2 id="preflight-title" className="text-lg font-bold text-gray-800 mb-2">
                {L("جاهز لبدء الكاميرا", "Ready to start the camera", "Kamerayı başlatmaya hazır", "Siap memulai kamera", "Prêt à démarrer la caméra")}
              </h2>
              <p className="text-sm text-gray-600 mb-2">
                {L(
                  `اتجاه القبلة من موقعك: ${bearing.toFixed(1)}° من الشمال الجغرافي.`,
                  `Qibla bearing from your location: ${bearing.toFixed(1)}° from true north.`,
                  `Konumunuzdan Kıble açısı: ${bearing.toFixed(1)}°.`,
                  `Sudut kiblat dari lokasi Anda: ${bearing.toFixed(1)}°.`,
                  `Angle de la Qibla depuis votre position : ${bearing.toFixed(1)}°.`
                )}
              </p>
              <p className="text-xs text-gray-500 mb-6 max-w-md mx-auto leading-relaxed">
                {L(
                  "سنطلب إذن الكاميرا ومستشعر الاتجاه. يمكنك أيضاً استخدام الوضع الرقمي بدون كاميرا.",
                  "We'll ask for camera and orientation sensor permission. You can also use the numeric mode without a camera.",
                  "Kamera ve sensör izni istenecek. Kamerasız sayısal mod da kullanabilirsiniz.",
                  "Kami akan meminta izin kamera dan sensor. Anda juga bisa memakai mode numerik tanpa kamera.",
                  "Nous demanderons l'accès à la caméra et au capteur. Un mode numérique est aussi disponible."
                )}
              </p>
              <div className="flex flex-col gap-3 max-w-xs mx-auto">
                <button
                  onClick={() => openCamera(false)}
                  className="w-full bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white font-bold px-6 py-3 rounded-xl transition-colors active:scale-[0.98] shadow-md"
                  autoFocus
                >
                  📸 {L("بدء الكاميرا", "Start Camera", "Kamerayı Başlat", "Mulai Kamera", "Démarrer la caméra")}
                </button>
                <button
                  onClick={() => openCamera(true)}
                  className="w-full bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-600/25 font-bold px-6 py-3 rounded-xl transition-colors active:scale-[0.98]"
                >
                  🧭 {L("استخدم البوصلة بدون كاميرا", "Use the compass without camera", "Kamerayı kullanmadan pusulayı kullan", "Gunakan kompas tanpa kamera", "Utiliser la boussole sans caméra")}
                </button>
                <div className="text-sm text-gray-700 py-2 px-3 bg-gray-50 rounded-lg">
                  {L("أو استخدم بوصلة عادية للتوجه إلى:", "Or use a physical compass to point to:", "Fiziksel pusula ile hizalayın:", "Gunakan kompas fisik ke:", "Ou utilisez une boussole physique vers :")}
                  <span className="font-bold text-lg block mt-1 text-purple-700">{bearing.toFixed(1)}°</span>
                  <a
                    href={locale === "ar" ? "/tools/qibla-direction" : `/${locale}/tools/qibla-direction`}
                    className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-purple-600 hover:text-purple-800 underline decoration-purple-300 hover:decoration-purple-600 transition-colors"
                  >
                    🧭 {L("بوصلة القبلة الرقمية", "Digital Qibla Compass", "Dijital Kıble Pusulası", "Kompas Kiblat Digital", "Boussole Qibla Numérique")} →
                  </a>
                </div>
                <button
                  onClick={resetAll}
                  className="text-sm text-gray-600 hover:text-gray-800 underline"
                >
                  {L("اختيار موقع مختلف", "Choose a different location", "Farklı konum seç", "Pilih lokasi lain", "Autre position")}
                </button>
              </div>
            </div>
          )}

          {mode === "locating" && (
            <div className="text-center py-12" role="status" aria-live="polite">
              <div className="inline-block w-14 h-14 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" aria-hidden="true" />
              <p className="text-gray-700 font-semibold">
                {L("جاري تحديد موقعك...", "Detecting your location...", "Konum belirleniyor...", "Mendeteksi lokasi...", "Détection en cours...")}
              </p>
              <p className="text-gray-500 text-xs mt-2">
                {L("قد يستغرق ذلك بضع ثوانٍ", "This may take a few seconds", "Birkaç saniye sürebilir", "Mungkin memerlukan beberapa detik", "Peut prendre quelques secondes")}
              </p>
            </div>
          )}

          {mode === "error" && (
            <div className="text-center py-8">
              <div className="text-5xl mb-3" aria-hidden="true">
                {errorHint === "insecure" ? "🔒" : errorHint === "denied" ? "🚫" : errorHint === "timeout" ? "⏱️" : "⚠️"}
              </div>
              <p className="text-red-600 font-semibold mb-4 max-w-md mx-auto leading-relaxed">{errorMsg}</p>
              <div className="flex flex-col gap-2 items-center">
                <button
                  onClick={() => { setMode("city"); setErrorMsg(""); setErrorHint(""); }}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-3 rounded-xl transition-colors active:scale-[0.98]"
                >
                  🏙️ {L("استخدم مدينة بدلاً من GPS", "Use a city instead of GPS", "GPS yerine şehir kullan", "Gunakan kota alih-alih GPS", "Utiliser une ville plutôt que GPS")}
                </button>
                <button
                  onClick={resetAll}
                  className="text-sm text-blue-600 hover:text-blue-700 underline"
                >
                  🔄 {L("العودة للبداية", "Back to start", "Başa dön", "Kembali ke awal", "Retour au début")}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* SEO content, FAQ, related tools */}
        <SEOContent content={seoContent} lang={locale} />
        <StructuredData data={breadcrumbSchema([{"name":"الرئيسية","url":"https://adwatak.cloud/"},{"name":"الأدوات الإسلامية","url":"https://adwatak.cloud/category/islamic"},{"name":"اتجاه القبلة بالكاميرا بدون تحميل","url":"https://adwatak.cloud/tools/qibla-camera"}])} /><StructuredData data={faqSchema(faqs)} /><FAQSection faqs={faqs} lang={locale} />
        <RelatedTools tools={relatedTools} lang={locale} />
        <ShareButtons lang={locale} />
      </main>

      {showAppPromo && (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-[#04110D]/60 p-4 backdrop-blur-sm sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="qibla-app-promo-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) dismissAppPromo();
          }}
        >
          <div className="relative w-full max-w-md rounded-[28px] border border-[#0C5A46]/10 bg-[#FBF7EE] p-6 text-center shadow-[0_24px_60px_rgba(8,59,46,0.3)]">
            <button
              ref={promoCloseRef}
              type="button"
              onClick={dismissAppPromo}
              className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full text-lg text-[#5E6B66] transition-colors hover:bg-[#0C5A46]/10 hover:text-[#083B2E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
              aria-label={L("إغلاق", "Close")}
            >
              ✕
            </button>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6BE63]/25 px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-[#083B2E]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C89B3C]" aria-hidden="true" />
              {L("جديد على Google Play", "New on Google Play")}
            </span>

            <img
              src="/images/blog/qibla-lens/icon.webp"
              alt="Qibla Lens"
              width={64}
              height={64}
              className="mx-auto mt-4 h-16 w-16 rounded-2xl shadow-[0_10px_24px_rgba(8,59,46,0.18)]"
            />

            <h2 id="qibla-app-promo-title" className="mt-4 text-xl font-black leading-8 text-[#083B2E]">
              {L(
                "تطبيق Qibla Lens بقى متاح على Google Play",
                "Qibla Lens is now on Google Play"
              )}
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#5E6B66]">
              {L(
                "القبلة باتجاه الكاميرا، مواقيت الصلاة، القرآن والأذكار — في تطبيق واحد هادئ. حمّله الآن من Google Play.",
                "Camera Qibla, prayer times, Quran, and adhkar in one calm app. Get it now on Google Play."
              )}
            </p>

            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={dismissAppPromo}
              className="mt-5 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#0C5A46] px-5 py-4 text-sm font-black text-white shadow-lg shadow-[#0C5A46]/20 transition-colors hover:bg-[#083B2E] active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
            >
              <span aria-hidden="true">▶</span>
              {L("تحميل من Google Play", "Get it on Google Play")}
            </a>
            <button
              type="button"
              onClick={dismissAppPromo}
              className="mt-2 min-h-[44px] w-full rounded-xl px-4 py-3 text-xs font-bold text-[#5E6B66] underline decoration-[#5E6B66]/30 underline-offset-4 transition-colors hover:text-[#083B2E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
            >
              {L("لاحقًا", "Maybe later")}
            </button>
            <p className="mt-2 text-[10px] leading-4 text-[#5E6B66]">
              {L(
                "رابط التحميل يؤدي إلى صفحة التطبيق الرسمية على Google Play.",
                "The download link opens the app's official Google Play page."
              )}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
