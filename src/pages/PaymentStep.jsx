import { useDispatch, useSelector } from "react-redux";
import { updatePayment } from "../features/onboarding/onboardingSlice";

function PaymentStep() {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.onboarding);

  const handleChange = (event) => {
    const { name, value } = event.target;
    dispatch(updatePayment({ [name]: value }));
  };

  return (
    <div className="card">
      <h2>Step 3 • Payment Information</h2>
      <div className="stack">
        <label>
          Card Number
          <input
            name="cardNumber"
            value={userData.paymentInfo.cardNumber}
            onChange={handleChange}
            placeholder="1234 5678 9012 3456"
            required
          />
        </label>
        <label>
          Expiry Date
          <input
            name="expiry"
            value={userData.paymentInfo.expiry}
            onChange={handleChange}
            placeholder="MM/YY"
            required
          />
        </label>
        <label>
          CVV
          <input
            name="cvv"
            value={userData.paymentInfo.cvv}
            onChange={handleChange}
            placeholder="123"
            required
          />
        </label>
      </div>
    </div>
  );
}

export default PaymentStep;
