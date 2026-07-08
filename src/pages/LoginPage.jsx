import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginSuccess } from "../features/onboarding/onboardingSlice";

const DEMO_CREDENTIALS = {
  username: "user123",
  password: "password123",
};

function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const onboardingState = useSelector((state) => state.onboarding);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const username = formData.get("username");
    const password = formData.get("password");

    if (
      username === DEMO_CREDENTIALS.username &&
      password === DEMO_CREDENTIALS.password
    ) {
      setErrorMessage("");
      dispatch(loginSuccess());
      navigate(onboardingState.completed ? "/home" : "/onboarding");
    } else {
      setErrorMessage("Please enter the correct demo credentials.");
    }
  };

  return (
    <div className="card">
      <h1>Welcome back</h1>
      <p>Use the demo credentials to continue.</p>
      <p className="hint">Username: user123 • Password: password123</p>
      {errorMessage ? <p className="error-message">{errorMessage}</p> : null}
      <form onSubmit={handleSubmit} className="stack">
        <label>
          Username
          <input
            name="username"
            type="text"
            placeholder="Enter username"
            required
          />
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            placeholder="Enter password"
            required
          />
        </label>
        <button type="submit">Log in</button>
      </form>
    </div>
  );
}

export default LoginPage;
