const AUTH_ERROR_MESSAGES = {
  "auth/email-already-in-use": "An account already exists for this email.",
  "auth/invalid-credential": "The email or password is incorrect.",
  "auth/invalid-email": "Enter a valid email address.",
  "auth/network-request-failed": "Network error. Check your connection and try again.",
  "auth/operation-not-allowed": "Email/password sign-in is not enabled in Firebase.",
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
