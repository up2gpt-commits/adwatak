"use client";
import StructuredData, { toolSchema } from "../../../components/StructuredData";
import Breadcrumb from "../../../components/Breadcrumb";
import ShareButtons from "../../../components/ShareButtons";

const seoContent=[
  "Konversi waktu di seluruh zona waktu secara instan.",
  "Temukan perbedaan waktu yang tepat di seluruh dunia.",
  "Jadwalkan rapat lintas benua dengan mudah.",
  "Mendukung semua kota besar dan offset UTC.",
  "Alat konverter zona waktu online gratis.",
];

export default function Client() {
  return (
    <div className="max-w-[760px] mx-auto">
      <StructuredData data={toolSchema("Segera Hadir", "Alat Baru", "https://adwatak.cloud/id/tools/timezone-converter", "id", "Alat")} />
      <Breadcrumb lang="id" category="Alat" categorySlug="tools" toolName="Segera Hadir" />
      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">
        <div className="text-center py-12">
          <span className="text-6xl">⏳</span>
          <h1 className="text-2xl font-bold mt-4 mb-2">Segera Hadir</h1>
          <p className="text-gray-500">Alat ini sedang dalam pengembangan</p>
        </div>
      </div>
      <ShareButtons lang="id" />
    </div>
  );
}
