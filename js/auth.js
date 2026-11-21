
import { auth } from "./firebase.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

const ADMIN_UID = "btOhpjA4qRaUmQBFiWWU3LImi903";

export function checkAdmin(callback) {
    onAuthStateChanged(auth, async (user) => {
        if (!user || user.uid !== ADMIN_UID) {
            await signOut(auth);
            alert("관리자 로그인이 필요합니다.");
            location.href = "../index.html";
            return;
        }

        callback(user);
    });
}

export { ADMIN_UID };
