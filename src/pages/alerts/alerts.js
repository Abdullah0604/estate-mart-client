import Swal from "sweetalert2";

function successAlert(title, text) {
  Swal.fire({
    title: title,
    text: text,
    icon: "success",
    confirmButtonText: "Great!",
  });
}
function errorAlert(title, text) {
  Swal.fire({
    title: title,
    text: text,
    icon: "error",
    confirmButtonText: "OK",
  });
}
function confirmAlert(text, btnText) {
  return Swal.fire({
    title: "Are you sure?",
    text: text,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: btnText,
    cancelButtonText: "Cancel",
  });
}

export { successAlert, errorAlert, confirmAlert };
