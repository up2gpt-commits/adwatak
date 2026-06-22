"use client";
import StructuredData, { toolSchema } from "../../../components/StructuredData";
import Breadcrumb from "../../../components/Breadcrumb";
import ShareButtons from "../../../components/ShareButtons";

const seoContent=[
  "تحويل البكسل إلى سنتيمتر وبوصة والمزيد.",
  "ضبط دقة الشاشة أو الطباعة (DPI) بدقة.",
  "مثالي للمصممين والمطورين.",
  "حساب أبعاد الصورة بوحدات حقيقية.",
  "محول مجاني لتحويل البكسل إلى الحجم الفعلي.",
];

export default function Client() {
  return (
    <div className="max-w-[760px] mx-auto">
      <StructuredData data={toolSchema("قريباً", "أداة جديدة", "https://adwatak.cloud/tools/pixel-converter", "ar", "Tools")} />
      <Breadcrumb lang="ar" category="Tools" categorySlug="tools" toolName="قريباً" />
      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">
        <div className="text-center py-12">
          <span className="text-6xl">⏳</span>
          <h1 className="text-2xl font-bold mt-4 mb-2">قريباً</h1>
          <p className="text-gray-500">هذه الأداة قيد التطوير</p>
        </div>
      </div>
      <ShareButtons lang="ar" />
    </div>
  );
}
