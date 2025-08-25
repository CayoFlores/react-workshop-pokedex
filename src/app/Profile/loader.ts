import { authProvider } from "../../auth";

export async function profileLoader() {
  const profile = await authProvider.show()
  return profile;
}