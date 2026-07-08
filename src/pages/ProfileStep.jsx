import { useDispatch, useSelector } from "react-redux";
import { updateProfile } from "../features/onboarding/onboardingSlice";

function ProfileStep() {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.onboarding);

  const handleChange = (event) => {
    const { name, value } = event.target;
    dispatch(updateProfile({ [name]: value }));
  };

  const handlePicture = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      dispatch(updateProfile({ profilePicture: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="card">
      <h2>Step 1 • Personal Profile</h2>
      <div className="stack">
        <label>
          Name
          <input
            name="name"
            value={userData.name}
            onChange={handleChange}
            placeholder="Your name"
            required
          />
        </label>
        <label>
          Age
          <input
            name="age"
            type="number"
            value={userData.age}
            onChange={handleChange}
            placeholder="Your age"
            required
          />
        </label>
        <label>
          Email
          <input
            name="email"
            type="email"
            value={userData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
          />
        </label>
        <label>
          Profile Picture
          <input type="file" accept="image/*" onChange={handlePicture} />
        </label>
        {userData.profilePicture ? (
          <img
            src={userData.profilePicture}
            alt="Profile preview"
            className="preview"
          />
        ) : null}
      </div>
    </div>
  );
}

export default ProfileStep;
