import { type ActionFunctionArgs, redirect } from "react-router-dom";
import { authProvider } from "../../auth";

export async function loginAction({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  try {
    await authProvider.login(email, password);
  } catch (err) {
    console.log(err)
    return { error: (err as Error).message };
  }
  return redirect("/search");
}
