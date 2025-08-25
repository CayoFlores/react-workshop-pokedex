export async function actionSearch({ request }: { request: Request }) {
  const formData = await request.formData();
  const name = formData.get("name");
  if (!name) return null;

  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
  if (!res.ok) return { error: "Not found" };

  const data = await res.json();
  return { data };
}