import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function AdminDashboard() {
  const session = await auth();
  if (!session) redirect("/auth/signin");

  // Get stats from blog files
  const { getAllPosts } = await import("@/lib/blog");
  const posts = getAllPosts();

  const stats = {
    totalPosts: posts.length,
    publishedPosts: posts.filter(p => !p.draft).length,
    draftPosts: posts.filter(p => p.draft).length,
    categories: [...new Set(posts.map(p => p.category))].length,
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">📊 لوحة تحكم أدواتك</h1>
          <p className="text-gray-500 mt-1">مرحباً، {session.user?.name || "Admin"}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/admin/shortener"
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-emerald-700"
          >
            🔗 اختصار الروابط
          </a>
          <a href="/auth/signout" className="text-blue-600 hover:underline">تسجيل خروج</a>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <StatCard title="إجمالي المقالات" value={stats.totalPosts} icon="📝" color="blue" />
        <StatCard title="منشورة" value={stats.publishedPosts} icon="✅" color="green" />
        <StatCard title="مسودات" value={stats.draftPosts} icon="📝" color="orange" />
        <StatCard title="تصنيفات" value={stats.categories} icon="📁" color="purple" />
      </div>

      {/* Posts Table */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">إدارة المقالات</h2>
          <a href="/admin/posts/new" className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
            + مقال جديد
          </a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">العنوان</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">التصنيف</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">الحالة</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">التاريخ</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {posts.slice(0, 20).map((post) => (
                <tr key={post.slug} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{post.title}</div>
                    <div className="text-sm text-gray-500 truncate max-w-xs">{post.slug}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded-full">{post.category}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${post.draft ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700"}`}>
                      {post.draft ? "مسودة" : "منشور"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{post.date}</td>
                  <td className="px-6 py-4">
                    <a href={`/admin/posts/${post.slug}/edit`} className="text-blue-600 hover:underline text-sm">تعديل</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {posts.length > 20 && (
            <div className="p-4 text-center text-gray-500">
              عرض أول 20 مقال من {posts.length} — <a href="/admin/posts" className="text-blue-600">عرض الكل</a>
            </div>
          )}
        </div>
      </div>

      {/* Analytics Placeholder */}
      <div className="mt-8 bg-white rounded-2xl border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">📈 إحصائيات الزيارات (Vercel Analytics)</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="text-3xl font-bold text-gray-900">—</div>
            <div className="text-sm text-gray-500">الزوار هذا الشهر</div>
            <p className="text-xs text-gray-400 mt-1">فعّل Vercel Analytics من لوحة Vercel</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="text-3xl font-bold text-gray-900">—</div>
            <div className="text-sm text-gray-500">مشاهدات الصفحات</div>
            <p className="text-xs text-gray-400 mt-1">بيانات حقيقية بعد التفعيل</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="text-3xl font-bold text-gray-900">—</div>
            <div className="text-sm text-gray-500">معدل الارتداد</div>
            <p className="text-xs text-gray-400 mt/1">مجاناً مع خطة Vercel Hobby</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color }: { title: string; value: number; icon: string; color: string }) {
  const colors = {
    blue: "bg-blue-100 text-blue-700",
    green: "bg-green-100 text-green-700",
    orange: "bg-orange-100 text-orange-700",
    purple: "bg-purple-100 text-purple-700",
  };
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
        </div>
        <div className={`${colors[color as keyof typeof colors]} p-3 rounded-xl text-2xl`}>{icon}</div>
      </div>
    </div>
  );
}