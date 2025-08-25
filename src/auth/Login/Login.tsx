import {
  Form,
  useActionData,
  useNavigate,
  useNavigation,
  useSearchParams,
} from "react-router-dom";
import styles from "./Login.module.css";
import TextInput from "../../components/TextInput";
import Button from "../../components/Button";
import Message from "../../components/Message";
interface ActionData {
  error?: string;
}
export default function Login() {
  const navigate = useNavigate();
  const action = useActionData() as ActionData;
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  const [searchParams] = useSearchParams();
  const success = searchParams.get("success");
  return (
    <>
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

        <Button type="submit" variant="primary" loading={isSubmitting}>
          Login
        </Button>

        <Button
          type="button"
          children="Create Account"
          variant="link"
          onClick={() => navigate("/auth/signup")}
        />
      </Form>
      <div className="text-center">
        {action?.error && <Message variant="error">{action?.error}</Message>}
        {success && (
          <Message variant="success">Account created successfully!</Message>
        )}
      </div>
    </>
  );
}
