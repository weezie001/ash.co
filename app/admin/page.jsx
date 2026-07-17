import { readdirSync } from "node:fs";
import path from "node:path";
import { getSession } from "../../lib/auth";
import AdminLogin from "../../components/admin/AdminLogin";
import AdminDashboard from "../../components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata = { title: "Store admin — ASH.CO", robots: { index: false } };

function catalogSlugs() {
  try {
    return readdirSync(path.join(process.cwd(), "public", "catalog"))
      .filter((f) => f.endsWith(".webp"))
      .map((f) => f.replace(".webp", ""))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  } catch {
    return [];
  }
}

export default async function AdminPage() {
  const session = await getSession();
  if (!session) {
    return (
      <div className="admin-shell wrap">
        <AdminLogin />
      </div>
    );
  }
  return (
    <div className="admin-shell wrap">
      <AdminDashboard user={session.user} slugs={catalogSlugs()} />
    </div>
  );
}
