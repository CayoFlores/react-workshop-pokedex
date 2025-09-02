import { redirect } from "react-router-dom";
import { authProvider } from "../../auth";

export async function profileLoader() {
  if (authProvider.isAuthenticated) {
    const profile = await authProvider.show();
    return profile;
  }
  return redirect("/auth/login");
}
