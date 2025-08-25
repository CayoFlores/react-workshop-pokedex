import { redirect } from "react-router-dom";
import { authProvider } from "../../auth";

export async function appLoader() {
  if (!authProvider.isAuthenticated) {

    return redirect("/auth/login");
  }

  return null;
}