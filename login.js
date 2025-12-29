import { auth } from "./firebase.js";
import { signInWithEmailAndPassword } from
"https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

window.login = async (e) => {
  e.preventDefault();

  await signInWithEmailAndPassword(
    auth,
    email.value,
    password.value
  );

  window.location = "friends.html";
};
