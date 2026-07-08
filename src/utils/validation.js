export function validateProfile(data) {
  if (!data.name?.trim()) return "Please enter your name.";
  if (!data.age || Number(data.age) <= 0) return "Please enter a valid age.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email || "")) {
    return "Please enter a valid email address.";
  }
  return "";
}

export function validateSongs(songs) {
  const hasValue = songs.some((song) => song?.trim());
  return hasValue ? "" : "Please add at least one favorite song.";
}

export function validatePayment(info) {
  const cardNumber = (info.cardNumber || "").replace(/\s+/g, "");
  if (!/^\d{12,19}$/.test(cardNumber)) {
    return "Please enter a valid card number with 12 to 19 digits.";
  }
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(info.expiry || "")) {
    return "Please enter an expiry date in MM/YY format.";
  }
  if (!/^\d{3,4}$/.test(info.cvv || "")) {
    return "Please enter a valid CVV.";
  }
  return "";
}

export function validateStep(step, userData) {
  switch (step) {
    case 0:
      return validateProfile(userData);
    case 1:
      return validateSongs(userData.favoriteSongs || []);
    case 2:
      return validatePayment(userData.paymentInfo || {});
    default:
      return "";
  }
}
