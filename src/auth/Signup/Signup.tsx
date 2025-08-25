import { Form, useNavigate, useNavigation } from "react-router-dom";
import TextInput from "../../components/TextInput";
import Button from "../../components/Button";
import styles from "./Signup.module.css";
export default function Signup() {
  const navigate = useNavigate();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  return (
    <Form
      method="post"
      className={`${styles["box-form"]} d-flex d-flex-column d-space-between`}
    >
      <TextInput
        label="Email"
        name="email"
        type="email"
        placeholder="example@mail.com"
      />
      <TextInput
        label="Password"
        name="password"
        type="password"
        placeholder="****"
      />

      <TextInput
        label="First Name"
        name="first_name"
        type="text"
        placeholder="Pepito"
      />
      <TextInput
        label="Last Name"
        name="last_name"
        type="text"
        placeholder="Flores"
      />

      <Button type="submit" children="Create Account" loading={isSubmitting} variant="primary" />
      <Button
        type="button"
        children="Log in"
        variant="link"
        onClick={() => navigate("/auth/login")}
      />
    </Form>
  );
}
