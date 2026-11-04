import type { ToolSeoMap } from "./types";

/**
 * Batch C parity content: one ordered English H2 set per Arabic body H2 for
 * calorie-calculator, ideal-weight and image-to-pdf. The English FAQ sets are
 * translations of the Arabic search-intent FAQs; the page-level FAQ arrays hold
 * the Arabic page-level set, so the rendered totals match the Arabic pages.
 */
export const batchC: Record<string, ToolSeoMap> = {
  "calorie-calculator": {
    en: {
      headings: [
        {
          h: "Daily calorie needs: how your body uses energy",
          p: [
            `Your daily calorie need = basal metabolic rate (BMR) × daily activity factor. BMR is the energy your body burns at complete rest to keep the heart beating, the lungs breathing, the brain working and body temperature stable — roughly 60–70% of your total daily burn. The rest comes from movement, exercise and digesting food itself.`,
            `That is why two people of the same weight and height can need completely different calories: someone who works at a desk and drives does not burn the same as someone who walks daily or lifts weights. The calorie calculator works out both numbers and ties them to your activity level; the final result is called total daily energy expenditure (TDEE), the number that keeps your weight stable if you eat exactly that much every day.`,
          ],
        },
        {
          h: "The Mifflin-St Jeor equation with a worked example",
          p: [
            `The most accurate equation for ordinary people is Mifflin-St Jeor: for men = (10 × weight in kg) + (6.25 × height in cm) − (5 × age) + 5; for women = the same calculation with −161 instead of +5. Example: a man aged 30, 80 kg and 175 cm = (800) + (1,093.75) − (150) + 5 = 1,748 calories as his basal burn.`,
            `Then multiply the result by the activity factor: 1.2 for a sedentary person, 1.375 for light activity (exercise 1–3 days a week), 1.55 for moderate activity (3–5 days), 1.725 for high activity (6–7 days), and 1.9 for a physically demanding job or twice-daily training. In the example above, moderate activity = 1,748 × 1.55 ≈ 2,709 calories a day to maintain weight.`,
            `The equation is approximate within about ±10% and does not distinguish muscle from fat, so after two weeks of sticking to it, check the result on the scale and adjust the number by 100–200 calories up or down according to what you see.`,
          ],
        },
        {
          h: "Ministry of Health calorie guidance and official recommendations",
          p: [
            `Official bodies do not give one number for everyone; they give indicative averages: about 2,000 calories for adult women and 2,500 for men in reference diets. These figures are used for meal planning, not as a personal prescription. The difference between them and the calorie calculator is that they assume an average-weight, average-activity person.`,
            `So if you want your personal number, use the calculator; if you want a general health framework, follow the distribution published by the Egyptian or Saudi Ministry of Health or nutrition societies: 45–60% complex carbohydrates, 20–35% fat and 10–35% protein. In special cases such as diabetes, kidney failure or pregnancy, the number is set by a doctor or dietitian because the calculation depends on medical inputs that a general calculator does not include.`,
          ],
        },
        {
          h: "How to count calories in food",
          p: [
            `The correct method is to weigh food raw, because the nutrition label is written for the raw weight — and note that weight changes with cooking. Example: 100 g of raw white rice ≈ 360 calories, but it becomes 130 calories per 100 g after cooking because it absorbs water. Anyone who measures rice cooked must know which of the two numbers they are using.`,
            `Approximate values per 100 g: chicken breast 165, lean beef 190, fish 120, whole egg 155 (about 78 per egg), olive oil 884 (one tablespoon ≈ 120 calories), baladi bread 250–280 per loaf, cooked lentils 116, fava beans 110, dates 282, banana 89, whole milk 61, white cheese 264.`,
            `The biggest mistakes are ignoring oils, fried food and sauces because they are calorie-dense; estimating portions by eye instead of weighing; and overlooking sweet drinks and juices. Use a kitchen scale for two weeks only, and you will learn to estimate weights by eye well enough afterwards.`,
          ],
        },
        {
          h: "Calorie targets for losing weight or gaining mass",
          p: [
            `To lose weight: start with a deficit of 300–500 calories a day from your total burn, which gives a loss of about 0.5 kg a week — the safe recommended rate. A larger deficit lowers muscle mass, slows metabolism and makes you very hungry, which is why going below 1,200 calories for women or 1,500 for men is not advised without supervision.`,
            `To gain weight or muscle: add 250–500 calories with protein at 1.6–2.2 g per kg of body weight and resistance training 3–4 times a week; fast gain without training means fat, not muscle.`,
            `Track everything for two consecutive weeks, then compare the weekly average on the scale. If nothing changes, the problem is measurement accuracy, not the equation; adjust the number by one small step at a time.`,
          ],
        },
        {
          h: "Body calorie needs: the number that actually matters",
          p: [
            `Calculating calories for the body does not mean one number but two: the weight-maintenance number (total daily burn) and the target number you choose. The first is BMR multiplied by your activity factor; the second is built on it with a deficit or surplus. Mixing the two is the reason for most weight plateaus: a person thinks they ate 1,800 calories while their true number is 2,200, so they created no deficit at all.`,
            `Adjusting the number needs measurement, not estimation: log what you eat accurately for two weeks, weigh yourself under the same conditions (in the morning after the bathroom, before food, in minimal clothing), and if the weight does not move, adjust 150–200 calories and watch for another two weeks. The body adapts slowly, so rapid weekly changes stop you from ever finding the right number.`,
            `The number does not work in isolation from sleep, stress and spontaneous activity: lack of sleep increases hunger, raises ghrelin and lowers leptin, the hormone responsible for fullness, so a person eats more than their number without noticing. That is why people who keep the calculation on paper but do not sleep fail — and not because of the equation.`,
          ],
        },
        {
          h: "The Riyadh group calculator and how it differs from a body calculator",
          p: [
            `The name "Riyadh group calorie calculation" spreads among users because it is a large real-world experience, not because it is a scientific reference: gathering specialists in one place and talking about the number and progress measurement brought the subject closer to people. The difference is that there each case needs a file and field follow-up, while here the calculator gives you a starting point in seconds without an appointment.`,
            `The best way to use both is together: start with the number from the calculator, work with it for two weeks, then use a specialist visit or a follow-up group if the number does not move for a reason you do not know, or if you have a chronic illness, are pregnant or breastfeeding, or are under 18. These groups need inputs that a general calculator does not include.`,
            `The other practical difference is that groups add weekly monitoring and adjustment based on actual measurements (waist circumference, skinfold measurements, body-composition analysis), while the calculator relies on what you enter. The accuracy of the input is the ceiling of the result's accuracy, and the body calculation inherits all your errors in estimating portions and calories.`,
          ],
        },
      ],
      faqs: [
        {
          question: "How do I calculate the calories my body needs each day?",
          answer: `Calculate your basal metabolic rate with the Mifflin-St Jeor equation (10 × weight in kg + 6.25 × height in cm − 5 × age + 5 for men, or − 161 for women), then multiply the result by an activity factor from 1.2 for a sedentary day up to 1.9 for very high activity. The result is your daily need for weight maintenance; enter your numbers in the calculator above for an immediate figure.`,
        },
        {
          question: "What is the difference between basal metabolic rate and total daily energy expenditure?",
          answer: `BMR is what your body burns at complete rest with no movement, about 60–70% of your burn. TDEE is the actual total: BMR + daily movement + exercise + the energy used to digest food. TDEE is the number you build an eating plan on; BMR is only the base of the calculation.`,
        },
        {
          question: "Does a Ministry of Health calorie calculator give a different result?",
          answer: `Official guidance gives general averages such as 2,000 calories for women and 2,500 for men because it is meant for planning meals for a broad population. The calculator here derives your personal number from your weight, height, age and activity using Mifflin-St Jeor. A difference is normal because your individual case differs from the average person in the guidance.`,
        },
        {
          question: "How do I count calories in food without a scale?",
          answer: `Use approximate household measures: one palm ≈ 100 g of protein or starch, one thumb ≈ 30 g of cheese or fat, one tablespoon of oil ≈ 120 calories, one cup of cooked rice ≈ 200 calories, one baladi loaf ≈ 250–280 calories. Eyeballing is off by about 20–30%, so use a scale for two weeks to learn the estimates and then rely on them.`,
        },
        {
          question: "How many fewer calories a day to lose one kilogram a week?",
          answer: `One kilogram of fat ≈ 7,700 calories, so losing a kilogram a week needs a deficit of about 1,100 calories a day. That is a high rate that is hard to sustain and costs muscle. A better target is a 300–500 calorie daily deficit for 0.25–0.5 kg a week while keeping protein and training; the result is steadier and less likely to rebound.`,
        },
        {
          question: "Do the numbers differ for women, pregnant and breastfeeding people?",
          answer: `Yes. Women use the −161 value in the equation because their muscle mass is usually lower. Pregnant and breastfeeding people need extra calories (about 340 in the second trimester and 450 in the third for pregnancy, and 400–500 for breastfeeding), and a calorie deficit is not advised without medical supervision. Children and adolescents need growth-curve assessment, not adult equations.`,
        },
        {
          question: "Is the calorie calculator free and without registration?",
          answer: `Yes. The calculation runs directly in your browser with no registration and no data sent to any server, and you can use it unlimited times on mobile and desktop.`,
        },
        {
          question: "Does the Riyadh group calorie calculator give a different number from this calculator?",
          answer: `It is likely to be close because both rely on the same equations (Mifflin-St Jeor or Harris-Benedict) and then multiply by an activity factor. The real difference is how activity level is estimated: the group estimates it from field observation, while the calculator takes the answer you enter.`,
        },
        {
          question: "How often should I recalculate my body's calorie needs?",
          answer: `Recalculate after every 5 kg change in weight, after a change in your daily activity (a new job, an injury, starting regular training), or every ten years of age, because metabolism slows gradually after 30.`,
        },
        {
          question: "What is the difference between calculating calories for the body and for a meal?",
          answer: `The body calculation sets your full daily requirement; the meal calculation distributes that requirement across what you actually eat. The first answers how to set the target, the second answers whether you met it today, and neither replaces the other.`,
        },
      ],
    },
  },

  "ideal-weight": {
    en: {
      headings: [
        {
          h: "How ideal weight is calculated from height",
          p: [
            `All ideal-weight equations started from American insurance-company tables that linked the lowest health risk to certain weights. The four best known are Devine (for men, 50 + 2.3 kg for every inch above 5 feet), Robinson, Miller and Hamwi. The differences between them range from 1 to 4 kg for the same height, because each was built on a different sample.`,
            `The most practical method is to use the normal body-mass-index range (18.5–24.9) for your height: your lowest weight = 18.5 × height in metres squared, and your highest = 24.9 × height squared. For someone 1.75 m tall the range is 56.7 to 76.3 kg, and the midpoint (BMI 22) ≈ 67 kg is what is often called ideal weight.`,
            `This range is better than a single number because it respects differences in frame and muscle; ideal weight is not one point but a space in which your health can breathe.`,
          ],
        },
        {
          h: "Ideal weight chart by height for men and women",
          p: [
            `Approximate healthy-weight values (in kg) at BMI 22: height 150 cm ≈ 49.5, 155 ≈ 52.8, 160 ≈ 56.3, 165 ≈ 59.9, 170 ≈ 63.6, 175 ≈ 67.4, 180 ≈ 71.3, 185 ≈ 75.3, 190 ≈ 79.4.`,
            `The full range (18.5–24.9): height 160 cm = 47–64, 170 cm = 53–72, 180 cm = 60–81. Men are usually in the upper part of the range and women in the middle because muscle mass differs, and the gap at the same height reaches 3–5 kg in favour of men without either being unhealthy.`,
            `Use the calculator above to get your exact range for your height, and do not compare yourself with a general table because 2 cm of height is worth about 1.5 kg in the range.`,
          ],
        },
        {
          h: "Ministry of Health ideal weight and waist circumference",
          p: [
            `All Ministry of Health recommendations point to a weight range and waist circumference together, because weight alone does not reveal how fat is distributed. The common limits are: waist below 102 cm for men and 88 cm for women is low risk, and above that is high risk, with stricter limits for Arab and Asian populations (94 cm for men and 80 cm for women).`,
            `The simplest measure recommended is the waist-to-height ratio below 0.5, meaning your waist is smaller than half your height. This measure predicts cardiac risk more accurately than weight alone and needs only a tape measure.`,
            `Combine the three: a weight inside the range, a waist inside the limit, and reasonable fitness (150 minutes of activity a week). That is the real meaning of a healthy ideal weight.`,
          ],
        },
        {
          h: "Ideal weight, healthy weight, and usual weight: the difference",
          p: [
            `Ideal weight is a number calculated from an equation; healthy weight is a wider range based on research and includes BMI, waist circumference and chronic disease; usual weight is what your body settled at for years without much effort. Intervention is needed when your weight leaves the healthy range or approaches risks (blood sugar, blood pressure, lipids).`,
            `Someone whose weight is inside the range and who has no health problem does not need to lose weight even if the equation says they are a few kilograms higher; more dangerous than weight is lifestyle: inactivity, too little sleep and smoking.`,
          ],
        },
        {
          h: "A practical plan to reach a healthy weight",
          p: [
            `Calculate your range first, then choose a realistic goal: losing 5–10% of your current weight produces a measurable improvement in blood sugar, blood pressure and lipids, and is easier than aiming for the full ideal weight immediately. Start with a 300–500 calorie daily deficit, protein at 1.6 g/kg and resistance training twice a week to preserve muscle.`,
            `Set sleep at 7–9 hours because short sleep raises the hunger hormone and lowers the burn. Increase daily steps to 7,000–10,000, then add 150 minutes of aerobic activity a week. Measure every two weeks under the same conditions and on the same scale, and measure your waist first because it moves before the scale.`,
            `Expect the weight to stay flat for weeks despite adherence; this is normal because of changes in water and glycogen. Judge the direction over three weeks, not a single day.`,
          ],
        },
        {
          h: "Ministry of Health ideal weight and official standards",
          p: [
            `The term "Ministry of Health ideal weight calculation" spreads because people trust an official reference. The truth is that ideal weight can be taken from any health reference as long as the standard used is clear: either the BMI range from 18.5 to 24.9, or ideal-weight equations such as Lorenz, Devine and Hamwi, or the Danish tables that combine height, age and sex.`,
            `Health bodies prefer a range to a single number because the body does not work with one ideal figure: for a height of 170 cm the healthy range is approximately 53 to 72 kg, and the gap between the ends is large while people inside it are usually in good health. The equations give you one number near the middle of the range, and that is all they do.`,
            `The common mistake is to treat ideal weight as a single goal to reach and then stop: reaching the number while losing muscle is worse than staying inside the range with muscle preserved. The more accurate approach is to choose a goal inside the healthy range with a reasonable fat percentage and preserved physical strength, not a scale number at any cost.`,
          ],
        },
        {
          h: "Ideal weight by height and age for women",
          p: [
            `Searching for ideal weight by height and age for women is common because many women face a number that seems unrealistic after pregnancy or after 40. The logic is that muscle mass falls with age and fat rises gradually, so the suitable range at 40 is slightly lower than at 20, not higher; female hormones and reproductive stages change fat distribution more than they change the amount.`,
            `Two points matter when measuring for women: a previous pregnancy raises weight by several kilograms permanently for some women because it increases muscle, fat and the body's support tissues, and this is not a failure but a natural change. After menopause, bone density falls and fat concentrates in the abdomen, so waist circumference becomes more important than the number on the scale.`,
            `In certain cases none of these equations are used: pregnancy, breastfeeding, a history of eating disorders, competitive sport, and some medications such as cortisone, antidepressants and hormones. Range numbers are read here only within a full medical assessment.`,
          ],
        },
      ],
      faqs: [
        {
          question: "How do I calculate my ideal weight from my height?",
          answer: `The easiest way is to multiply your height in metres squared by 22 to get the midpoint of the healthy range. Example: 1.68 m → 2.82 × 22 ≈ 62 kg. For the full range, multiply by 18.5 and 24.9, which gives a healthy weight of 52–70 kg. Enter your numbers in the calculator above for an immediate result.`,
        },
        {
          question: "Does ideal weight differ between men and women?",
          answer: `The BMI range is the same for everyone, but men usually sit in the upper part of the range and women in the middle because men have more muscle mass, a difference of about 3–5 kg at the same height. Separate equations such as Devine give men a base of 50 kg and women 45.5 kg at 5 feet.`,
        },
        {
          question: "What is the healthy weight range for my body?",
          answer: `The healthy range runs from the weight at BMI 18.5 to the weight at BMI 24.9 for your height, so the gap between the ends can be about 30% of the lower weight. Example for 1.75 m: 56.7 to 76.3 kg. Any weight inside that range is healthy from the weight standpoint, provided your waist is also normal.`,
        },
        {
          question: "My weight is 5 kg above ideal — what should I do?",
          answer: `You do not need a strict diet: a 300–500 calorie daily deficit with enough protein and resistance training will take you down by about 0.25–0.5 kg a week, reaching the goal in 10–20 weeks. Measure your waist too because it improves before the scale moves, and follow a three-week trend rather than a single day's reading.`,
        },
        {
          question: "What is the ideal weight for children and older adults?",
          answer: `Children are assessed with growth curves by age and sex, not with adult equations. Adults aged 65 and over do better with a slightly wider BMI range (23–28) because muscle mass falls with age; preserving muscle and movement matters more than reaching a numeric ideal.`,
        },
        {
          question: "Is the ideal weight calculator free?",
          answer: `Yes, it is completely free and needs no registration. It works on mobile and desktop, and the calculation runs inside your browser without sending your weight or height to any server.`,
        },
        {
          question: "Does a Ministry of Health ideal weight calculator give me a personal number?",
          answer: `No. Health authorities publish ranges by height and sex, not personal numbers, because a personal figure requires body-fat measurement and body-composition analysis. Any site that gives you one number is using a standard equation, whatever it calls it.`,
        },
        {
          question: "Does ideal weight change after pregnancy and after 40?",
          answer: `The range itself does not change much, but the starting point and the accuracy of the equations do: pregnancy and age change fat distribution and muscle mass, so it is better to track weight together with waist circumference rather than rely on the scale alone.`,
        },
        {
          question: "Which equation gives the most accurate ideal weight by height and age for women?",
          answer: `The equations differ by about 3–5 kg and all are partly accepted. The most accurate practical approach is to read the BMI range together with waist circumference and an approximate body-fat percentage; the combination gives a truer picture than any single equation.`,
        },
      ],
    },
  },

  "image-to-pdf": {
    en: {
      headings: [
        {
          h: "What happens to each image before output?",
          p: [
            `Each image is drawn on a canvas and exported as JPEG at quality 0.95, then scaled to fit an A4 page while preserving the width-to-height ratio. This is a re-encoding of the image, not a copy of the original pixels.`,
            `Images with a transparent background are flattened onto a background during the JPEG conversion, and sharp text or fine graphics may lose some clarity when enlarged. Use a high-quality original copy if clarity matters.`,
          ],
        },
        {
          h: "Order and removal",
          p: [
            `Add the images, delete the ones you do not want, and they will appear in the PDF in the order they were added. Each image becomes a separate A4 page, and its aspect ratio is preserved inside the page.`,
            `There are no page-size or orientation options; the size is fixed at A4. For more control over size or cropping, use an image editor before converting.`,
          ],
        },
        {
          h: "What the tool does not do",
          p: [
            `It does not preserve the original resolution or colour depth, and it does not keep transparency. The tool does not let you set DPI or choose a page size, and it does not output images in their original format inside the PDF.`,
            `If your goal is a smaller file, compress the images before converting. If your goal is a searchable document, a PDF made from images has no text layer.`,
          ],
        },
      ],
      faqs: [
        {
          question: "Does the tool preserve the original image resolution?",
          answer: `No. Each image is re-encoded to JPEG at quality 0.95 and scaled to fit an A4 page, so some fine detail may be lost.`,
        },
        {
          question: "Can I set the page size or orientation?",
          answer: `No. The page size is fixed at A4, and this tool has no orientation or size options.`,
        },
        {
          question: "Is a transparent PNG background preserved?",
          answer: `No. Converting to JPEG flattens transparency onto a background, so use a suitable white or dark background before conversion.`,
        },
        {
          question: "How do I convert several images into one file?",
          answer: `Add the images in the order you want, remove the ones you do not need, then press convert. Each image becomes an A4 page in one PDF file.`,
        },
      ],
    },
  },
};
