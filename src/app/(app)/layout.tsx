import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Sidebar } from "@/components/app/Sidebar";
import { Topbar } from "@/components/app/Topbar";
import { SESSION_COOKIE, decodeSession } from "@/lib/auth";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const session = cookies().get(SESSION_COOKIE)?.value;
  const user = decodeSession(session);
  if (!user) redirect("/login");

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar user={user} />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-7 md:px-6">{children}</main>
      </div>
    </div>
  );
}
