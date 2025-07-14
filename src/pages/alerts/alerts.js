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
    icon: "success",
    confirmButtonText: "Great!",
  });
}

export { successAlert, errorAlert };
