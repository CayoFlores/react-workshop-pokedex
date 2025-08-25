import type { ActionFunctionArgs } from "react-router-dom";
import { authProvider } from "../../auth";

export async function profileAction({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
const first_name = formData.get("first_name") as string;
  const last_name = formData.get("last_name") as string;
  try {
    await authProvider.update({ first_name, last_name });
    return {message:'Profile updated successfully'}
  } catch (err) {
    return { error: (err as Error).message };
  }
}
