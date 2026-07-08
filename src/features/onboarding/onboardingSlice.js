import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "azodha-onboarding-state";

const emptyUserData = {
  name: "",
  age: "",
  email: "",
  profilePicture: "",
  favoriteSongs: [],
  paymentInfo: {
    cardNumber: "",
    expiry: "",
    cvv: "",
  },
};

const initialState = {
  isAuthenticated: false,
  completed: false,
  currentStep: 0,
  userData: emptyUserData,
};

export const loadInitialState = () => {
  if (typeof window === "undefined") {
    return initialState;
  }

  try {
    const persisted = window.localStorage.getItem(STORAGE_KEY);
    return persisted ? JSON.parse(persisted) : initialState;
  } catch {
    return initialState;
  }
};

const onboardingSlice = createSlice({
  name: "onboarding",
  initialState: loadInitialState(),
  reducers: {
    loginSuccess: (state) => {
      state.isAuthenticated = true;
      state.completed = false;
      state.currentStep = 0;
      state.userData = {
        ...emptyUserData,
        paymentInfo: { ...emptyUserData.paymentInfo },
      };
    },
    updateProfile: (state, action) => {
      state.userData = {
        ...state.userData,
        ...action.payload,
      };
    },
    updateSongs: (state, action) => {
      state.userData.favoriteSongs = action.payload;
    },
    updatePayment: (state, action) => {
      state.userData.paymentInfo = {
        ...state.userData.paymentInfo,
        ...action.payload,
      };
    },
    goToStep: (state, action) => {
      state.currentStep = action.payload;
    },
    completeOnboarding: (state) => {
      state.completed = true;
      state.currentStep = 3;
    },
    logoutUser: (state) => {
      state.isAuthenticated = false;
      state.completed = false;
      state.currentStep = 0;
      state.userData = {
        ...emptyUserData,
        paymentInfo: { ...emptyUserData.paymentInfo },
      };
    },
    resetProgress: (state) => {
      Object.assign(state, initialState);
    },
  },
});

export const {
  loginSuccess,
  updateProfile,
  updateSongs,
  updatePayment,
  goToStep,
  completeOnboarding,
  logoutUser,
  resetProgress,
} = onboardingSlice.actions;

export default onboardingSlice.reducer;
