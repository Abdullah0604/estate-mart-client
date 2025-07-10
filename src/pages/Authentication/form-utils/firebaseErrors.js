import Swal from "sweetalert2";

function fbRegisterError(error) {
  if (error) {
    let errorMessage = "Something went wrong!";

    if (error.code === "auth/email-already-in-use") {
      errorMessage = "This email is already registered.";
    } else if (error.code === "auth/invalid-email") {
      errorMessage = "Please enter a valid email address.";
    } else if (error.code === "auth/weak-password") {
      errorMessage = "Password should be at least 6 characters.";
    }

    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: errorMessage,
    });
  }
}
function fbLoginError(error) {
  if (error) {
    let errorMessage = "Something went wrong!";

    if (error.code === "auth/user-not-found") {
      errorMessage = "No account found with this email.";
    } else if (error.code === "auth/wrong-password") {
      errorMessage = "Incorrect password. Please try again.";
    } else if (error.code === "auth/invalid-email") {
      errorMessage = "Please enter a valid email address.";
    } else if (error.code === "auth/too-many-requests") {
      errorMessage = "Too many attempts. Please try again later.";
    }

    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: errorMessage,
    });
  }
}
function fbSocialError(error) {
  if (error) {
    let errorMessage = "Something went wrong!";

    if (error.code === "auth/user-not-found") {
      errorMessage = "No account found with this email.";
    } else if (error.code === "auth/wrong-password") {
      errorMessage = "Incorrect password. Please try again.";
    } else if (error.code === "auth/invalid-email") {
      errorMessage = "Please enter a valid email address.";
    } else if (error.code === "auth/too-many-requests") {
      errorMessage = "Too many attempts. Please try again later.";
    }

    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: errorMessage,
    });
  }
}

export { fbRegisterError, fbLoginError, fbSocialError };
