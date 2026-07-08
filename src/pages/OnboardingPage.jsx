import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  completeOnboarding,
  goToStep,
} from "../features/onboarding/onboardingSlice";
import { validateStep } from "../utils/validation";
import ProfileStep from "./ProfileStep";
import SongStep from "./SongStep";
import PaymentStep from "./PaymentStep";
import SuccessStep from "./SuccessStep";

function OnboardingPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentStep, userData } = useSelector((state) => state.onboarding);
  const [errorMessage, setErrorMessage] = useState("");

  const steps = useMemo(
    () => [
      <ProfileStep key="profile" />,
      <SongStep key="songs" />,
      <PaymentStep key="payment" />,
      <SuccessStep key="success" />,
    ],
    [],
  );

  const handleNext = () => {
    const validationMessage = validateStep(currentStep, userData);
    if (validationMessage) {
      setErrorMessage(validationMessage);
      return;
    }

    setErrorMessage("");
    if (currentStep < steps.length - 1) {
      dispatch(goToStep(currentStep + 1));
    }
  };

  const handleBack = () => {
    setErrorMessage("");
    if (currentStep > 0) {
      dispatch(goToStep(currentStep - 1));
    }
  };

  const handleComplete = () => {
    const validationMessage = validateStep(currentStep, userData);
    if (validationMessage) {
      setErrorMessage(validationMessage);
      return;
    }

    setErrorMessage("");
    dispatch(completeOnboarding());
    navigate("/home");
  };

  return (
    <div className="shell">
      <div className="stepper">
        {["Profile", "Songs", "Payment", "Success"].map((label, index) => (
          <span
            key={label}
            className={index === currentStep ? "step active" : "step"}
          >
            {label}
          </span>
        ))}
      </div>
      {steps[currentStep]}
      {errorMessage ? <p className="error-message">{errorMessage}</p> : null}
      <div className="actions">
        <button
          type="button"
          className="ghost"
          onClick={handleBack}
          disabled={currentStep === 0}
        >
          Back
        </button>
        {currentStep < 2 ? (
          <button type="button" onClick={handleNext}>
            Continue
          </button>
        ) : currentStep === 2 ? (
          <button type="button" onClick={handleComplete}>
            Complete onboarding
          </button>
        ) : (
          <button type="button" onClick={() => navigate("/home")}>
            Go to home
          </button>
        )}
      </div>
    </div>
  );
}

export default OnboardingPage;
