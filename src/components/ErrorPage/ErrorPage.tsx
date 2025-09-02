// components/ErrorPage.jsx

import { useNavigate } from "react-router-dom";
import Button from "../Button";
import Message from "../Message";

export default function ErrorPage() {
    const navigate = useNavigate()
  return (
    <div style={{ padding: "2rem" }}>
      <h3>Oops! Something went wrong.</h3>
      <div className="mt-64 text-center">
        <Message variant="error">Page not found</Message>  
      </div>
      <div className="mt-64">
         <Button onClick={()=>navigate('/auth/login')}>Go to home</Button>
      </div>
    </div>
  );
}
