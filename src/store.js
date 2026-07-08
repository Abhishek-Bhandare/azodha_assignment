import { configureStore } from "@reduxjs/toolkit";
import onboardingReducer, {
  loadInitialState,
} from "./features/onboarding/onboardingSlice";

const store = configureStore({
  reducer: {
    onboarding: onboardingReducer,
  },
  preloadedState: {
    onboarding: loadInitialState(),
  },
});

store.subscribe(() => {
  localStorage.setItem(
    "azodha-onboarding-state",
    JSON.stringify(store.getState().onboarding),
  );
});

export default store;
