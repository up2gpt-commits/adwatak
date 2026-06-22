"use client";
import StructuredData, { toolSchema } from "../../../components/StructuredData";
import Breadcrumb from "../../../components/Breadcrumb";
import ShareButtons from "../../../components/ShareButtons";

const seoContent=[
  "Convert time across any time zone instantly.",
  "Find the exact time difference worldwide.",
  "Schedule meetings across continents easily.",
  "Supports all major cities and UTC offsets.",
  "Free online time zone converter tool.",
];

export default function Client() {
  return (
    <div className="max-w-[760px] mx-auto">
      <StructuredData data={toolSchema("Coming Soon", "New tool", "https://adwatak.cloud/en/tools/timezone-converter", "en", "Tools")} />
      <Breadcrumb lang="en" category="Tools" categorySlug="tools" toolName="Coming Soon" />
      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">
        <div className="text-center py-12">
          <span className="text-6xl">⏳</span>
          <h1 className="text-2xl font-bold mt-4 mb-2">Coming Soon</h1>
          <p className="text-gray-500">This tool is under development</p>
        </div>
      </div>
      <ShareButtons lang="en" />
    </div>
  );
}
