import { redirect } from "next/navigation";
import { getCurrentUser } from "../../lib/auth";

export default async function TrackRedirect() {
  const user = await getCurrentUser();
  if (user?.role === "admin") redirect("/admin/dashboard");
  if (user?.role === "client") redirect("/client/track");
  redirect("/login?next=%2Fclient%2Ftrack");
}
