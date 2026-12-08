import { BANKS, type BankLocale, type LocalizedText } from "@/app/lib/best-bank-egypt";

function text(value: LocalizedText, lang: BankLocale): string {
  return value[lang];
}

const COPY = {
  ar: {
    bank: "البنك",
    account: "أشهر حساب للأفراد / الشباب",
    min: "الحد الأدنى",
    fees: "المصاريف الإدارية",
    highlight: "ميزة تنافسية بارزة",
  },
  en: {
    bank: "Bank",
    account: "Popular personal / youth account",
    min: "Minimum opening",
    fees: "Admin fees",
    highlight: "Standout advantage",
  },
} as const;

export default function BestBankStaticTable({
  lang,
}: {
  lang: BankLocale;
}) {
  const t = COPY[lang];

  return (
    <>
      <div className="mt-4 space-y-2 sm:hidden">
        {BANKS.map((bank) => (
          <div
            key={bank.id}
            className="rounded-2xl border border-[#E3D8C0] bg-[#FBF7EE] p-3"
          >
            <p className="text-sm font-black text-[#083B2E]">
              {text(bank.name, lang)}
            </p>
            <p className="mt-0.5 text-[11px] font-bold text-[#0C5A46]">
              {text(bank.account, lang)}
            </p>
            <dl className="mt-2 grid grid-cols-2 gap-2 text-[11px]">
              <div className="rounded-lg bg-white p-2">
                <dt className="text-[10px] text-[#6B5B45]">{t.min}</dt>
                <dd className="mt-0.5 font-bold text-[#083B2E]">
                  {text(bank.minBalance, lang)}
                </dd>
              </div>
              <div className="rounded-lg bg-white p-2">
                <dt className="text-[10px] text-[#6B5B45]">{t.fees}</dt>
                <dd className="mt-0.5 font-bold text-[#083B2E]">
                  {text(bank.fees, lang)}
                </dd>
              </div>
            </dl>
            <p className="mt-2 rounded-lg bg-[#0C5A46]/[0.06] px-2.5 py-2 text-[11px] leading-5 text-[#083B2E]">
              <strong>{t.highlight}:</strong> {text(bank.highlight, lang)}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 hidden overflow-x-auto rounded-2xl border border-[#E3D8C0] bg-white sm:block">
        <table className="w-full min-w-[720px] border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#EDE4D3] bg-[#FBF7EE] text-left text-[11px] text-[#6B5B45] rtl:text-right">
              <th className="px-3 py-2.5 font-bold">{t.bank}</th>
              <th className="px-3 py-2.5 font-bold">{t.account}</th>
              <th className="px-3 py-2.5 font-bold">{t.min}</th>
              <th className="px-3 py-2.5 font-bold">{t.fees}</th>
              <th className="px-3 py-2.5 font-bold">{t.highlight}</th>
            </tr>
          </thead>
          <tbody>
            {BANKS.map((bank) => (
              <tr
                key={bank.id}
                className="border-b border-[#F3EDE1] last:border-0"
              >
                <td className="px-3 py-2.5 font-black text-[#083B2E]">
                  {text(bank.name, lang)}
                </td>
                <td className="px-3 py-2.5 text-[#3A3129]">
                  {text(bank.account, lang)}
                </td>
                <td className="px-3 py-2.5 text-[#3A3129]">
                  {text(bank.minBalance, lang)}
                </td>
                <td className="px-3 py-2.5 text-[#3A3129]">
                  {text(bank.fees, lang)}
                </td>
                <td className="px-3 py-2.5 text-[#3A3129]">
                  {text(bank.highlight, lang)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
