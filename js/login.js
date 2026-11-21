
import { auth } from "./firebase.js";

import {
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

const ADMIN_UID = "btOhpjA4qRaUmQBFiWWU3LImi903";

const modal = document.getElementById("adminLoginModal");
const loginBtn = document.getElementById("adminLoginBtn");
const submitBtn = document.getElementById("adminLoginSubmit");
const closeBtn = document.getElementById("adminLoginClose");
const passwordInput = document.getElementById("adminPassword");
const errorText = document.getElementById("adminLoginError");

loginBtn.addEventListener("click", async (e) => {
    e.preventDefault();

    if (auth.currentUser?.uid === ADMIN_UID) {
        location.href = "behavior.html";
        return;
    }

    modal.style.display = "flex";
    passwordInput.focus();
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
    errorText.textContent = "";
});

submitBtn.addEventListener("click", async () => {
    const email = "region007@naver.com";
    const password = passwordInput.value;

    if (!password) {
        errorText.textContent = "비밀번호를 입력하세요.";
        return;
    }

    try {
        const result = await signInWithEmailAndPassword(auth, email, password);

        if (result.user.uid !== ADMIN_UID) {
            await signOut(auth);
            errorText.textContent = "관리자 계정이 아닙니다.";
            return;
        }

        location.href = "behavior.html";

    } catch (error) {
        errorText.textContent = "로그인에 실패했습니다. 비밀번호를 확인하세요.";
    }
});

passwordInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") submitBtn.click();
});
