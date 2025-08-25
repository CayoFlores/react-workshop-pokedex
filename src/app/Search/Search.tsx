import { Form, useActionData, useNavigation } from "react-router-dom";
import Button from "../../components/Button";
import TextInput from "../../components/TextInput";
import type { PokemonBasicData } from "../../types/pokemon.type";
import Message from "../../components/Message";
import PokemonSearch from "./components/PokemonSearch";

export default function Search() {
  const result = useActionData() as {
    data?: PokemonBasicData;
    error?: string;
  } | null;
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  return (
    <div className="">
      <Form method="post" className="d-flex d-space-around">
        <div style={{ width: 192 }}>
          <TextInput name="name" type="text" placeholder="pokemon name" />
        </div>
        <div style={{ width: 83 }}>
          <Button disabled={isSubmitting} type="submit" variant="primary">
            Search
          </Button>
        </div>
      </Form>
      {!result && (
        <div className="mt-64 d-flex d-flex-column d-justify-center d-align-center">
          <img width={144} height={144} src="../src/assets/images/search.png" />{" "}
          <p>Ready to search</p>
        </div>
      )}
      {result?.error && (
        <div className="mt-64 d-flex d-flex-column d-justify-center d-align-center">
          <Message variant="error">{result.error}</Message>
        </div>
      )}
      {result?.data&&<PokemonSearch pokemon={result.data} />}
    </div>
  );
}
