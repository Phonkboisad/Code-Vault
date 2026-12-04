const AUTH_ERROR_MESSAGES = {
  "auth/email-already-in-use": "An account already exists for this email.",
  "auth/institutional-email-required": "Use a verified institutional email ending in .ac.bd.",
  "auth/institutional-email-unverified": "Verify your Google account email before continuing.",
  "auth/invalid-credential": "The email or password is incorrect.",
  "auth/invalid-email": "Enter a valid email address.",
  "auth/network-request-failed": "Network error. Check your connection and try again.",
  "auth/operation-not-allowed": "This sign-in method is not enabled in Firebase. Enable the required provider in Authentication settings.",
  "auth/unauthorized-domain": "This website domain is not authorized in Firebase Authentication settings.",
  "auth/cancelled-popup-request": "Another sign-in popup is already open.",
  "auth/popup-blocked": "Allow popups for this site, then try Google sign-in again.",
  "auth/popup-closed-by-user": "The Google sign-in window was closed before sign-in completed.",
  "auth/too-many-requests": "Too many attempts. Wait a little and try again.",
  "auth/weak-password": "Choose a stronger password.",
  "auth/user-disabled": "This account has been disabled.",
  "auth/user-not-found": "The email or password is incorrect.",
  "auth/wrong-password": "The email or password is incorrect.",
};

export function getFirebaseErrorMessage(error) {
  return (
    AUTH_ERROR_MESSAGES[error?.code] ||
    "Something went wrong. Check your connection and try again."
  );
}
