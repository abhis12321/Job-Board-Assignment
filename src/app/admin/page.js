import React from "react";
import { getJWTUser } from "@/utils/helper";
import SignInForm from "@/components/admin/SignInForm";
import AdminDashboard from "@/components/admin/admin-dashboard";

export const dynamic = "force-dynamic"; // 👈 tell Next.js to render on each request

export default async function page() {
  const user = await getJWTUser();
  // console.log({ user });

  return <>{!user ? <SignInForm /> : <AdminDashboard />}</>;
}
