import { redirect } from "react-router-dom";
import { authProvider } from "../../auth";

export async function authLoader() {
  if (authProvider.isAuthenticated) {

    return redirect("/search");
  }

  return null;
}