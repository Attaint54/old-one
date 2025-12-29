import { auth, db } from "./firebase.js";
import {
  collection,
  getDocs,
  addDoc,
  query,
  where
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// SHOW USERS
const usersSnap = await getDocs(collection(db, "users"));
usersSnap.forEach(docu => {
  if (docu.id !== auth.currentUser.uid) {
    users.innerHTML += `
      <div class="user-card">
        <span>${docu.data().name}</span>
        <button class="small-btn"
          onclick="sendReq('${docu.id}')">
          Add
        </button>
      </div>`;
  }
});

// SEND REQUEST
window.sendReq = async (to) => {
  await addDoc(collection(db, "friendRequests"), {
    from: auth.currentUser.uid,
    to
  });
  alert("Request Sent");
};

// RECEIVE REQUESTS
const q = query(
  collection(db, "friendRequests"),
  where("to", "==", auth.currentUser.uid)
);

const reqSnap = await getDocs(q);
reqSnap.forEach(r => {
  requests.innerHTML += `
    <div class="user-card">
      <span>Request from ${r.data().from}</span>
    </div>`;
});
