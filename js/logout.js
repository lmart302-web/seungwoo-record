
import { auth } from "./firebase.js";

import {
    signOut
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", async () => {
    const check = confirm("로그아웃하시겠습니까?");

    if (!check) return;

    await signOut(auth);

    alert("로그아웃되었습니다.");
    location.href = "index.html";
});
