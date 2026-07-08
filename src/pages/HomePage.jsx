import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { logoutUser } from "../features/onboarding/onboardingSlice";

function HomePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userData } = useSelector((state) => state.onboarding);

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login");
  };

  return (
    <div className="card home-card">
      <h1>Welcome home, {userData.name || "friend"}!</h1>
      <p>Your onboarding is complete and your profile is ready.</p>
      <div className="summary">
        {userData.profilePicture ? (
          <img
            src={userData.profilePicture}
            alt="Profile preview"
            className="preview"
          />
        ) : null}
        <p>
          <strong>Name:</strong> {userData.name}
        </p>
        <p>
          <strong>Email:</strong> {userData.email}
        </p>
        <p>
          <strong>Favorite songs:</strong>{" "}
          {userData.favoriteSongs.join(", ") || "None added yet"}
        </p>
      </div>
      <div className="actions">
        <button type="button" className="secondary" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default HomePage;
