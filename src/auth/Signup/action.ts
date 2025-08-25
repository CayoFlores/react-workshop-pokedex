import { type ActionFunctionArgs, redirect } from "react-router-dom";
import { authProvider } from "../../auth";

export async function signupAction({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const first_name = formData.get("first_name") as string;
  const last_name = formData.get("last_name") as string;

  try {
    await authProvider.signup(email, password, first_name, last_name);
  } catch (err) {
    console.log(err);
    return { error: (err as Error).message };
  }
  return redirect("/auth/login?success=1");
}
