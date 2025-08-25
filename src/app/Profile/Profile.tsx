import { Form, useActionData, useLoaderData, useNavigation } from "react-router-dom";
import TextInput from "../../components/TextInput";
import Button from "../../components/Button";
import styles from "./Profile.module.css";
import Message from "../../components/Message";
interface ActionData {
  error?: string;
  message?: string;
}
export default function Profile() {
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  const user = useLoaderData();
    const action = useActionData() as ActionData;
  return (
    <div
      className={`${styles["pt"]} d-flex d-flex-column d-justify-center d-align-center`}
    >
      <h3>Profile</h3>

      <Form
        method="PATCH"
        style={{ marginTop: 40 }}
        className={`${styles["box-form"]} d-flex d-flex-column d-space-between`}
      >
        <TextInput
          label="Email"
          name="email"
          type="email"
          placeholder="example@mail.com"
          defaultValue={user.email}
          disabled={true}
        />
        <TextInput
            label="Password"
            name="password"
            type="password"
            placeholder="****"
            defaultValue="*************"
            disabled={true}
          />

        <TextInput
          label="First Name"
          name="first_name"
          type="text"
          placeholder="Pepito"
          defaultValue={user.first_name}
        />
        <TextInput
          label="Last Name"
          name="last_name"
          type="text"
          placeholder="Flores"
          defaultValue={user.last_name}
        />
        <div style={{ display: "none" }}>
          <TextInput
            label="id"
            name="id"
            type="text"
            placeholder="id"
            defaultValue={user.id}
          />
        </div>

        <Button type="submit" variant="primary" loading={isSubmitting}>
          Update
        </Button>
      </Form>
      {action?.message && <Message variant="success">{action.message}</Message>}
      {action?.error && <Message variant="error">{action.error}</Message>}
    </div>
  );
}
