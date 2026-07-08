import { useSelector } from "react-redux";

function SuccessStep() {
  const { userData } = useSelector((state) => state.onboarding);

  return (
    <div className="card success-card">
      <h2>Onboarding complete</h2>
      <p>Welcome aboard, {userData.name || "there"}!</p>
      <p>
        Your onboarding details were saved locally and you can continue from
        here next time.
      </p>
    </div>
  );
}

export default SuccessStep;
