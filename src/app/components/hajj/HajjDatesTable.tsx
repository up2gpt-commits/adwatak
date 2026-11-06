import { HAJJ_DATES, type HajjLang } from "@/app/lib/hajj";

export default function HajjDatesTable({ lang = "ar" }: { lang?: HajjLang }) {
  return (
    <div className="hajj-table-wrap">
      <table className="hajj-date-table">
        <caption className="sr-only">
          {lang === "ar" ? "مواعيد الحج 1448 المتوقعة" : "Expected Hajj 1448 dates"}
        </caption>
        <thead>
          <tr>
            <th scope="col">{lang === "ar" ? "اليوم" : "Day"}</th>
            <th scope="col">{lang === "ar" ? "هجري" : "Hijri"}</th>
            <th scope="col">{lang === "ar" ? "ميلادي" : "Gregorian"}</th>
            <th scope="col">{lang === "ar" ? "أهم الأعمال" : "Key activity"}</th>
          </tr>
        </thead>
        <tbody>
          {HAJJ_DATES.map((date) => (
            <tr
              key={date.key}
              className={date.key === "arafah" || date.key === "eid" ? "is-highlight" : ""}
            >
              <th scope="row">{lang === "ar" ? date.ar : date.en}</th>
              <td>{date.hijri}</td>
              <td>{date.gregorian}</td>
              <td>{lang === "ar" ? date.detailAr : date.detailEn}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
