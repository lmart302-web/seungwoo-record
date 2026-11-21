
import { app, auth } from "./firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

import {
    getFirestore,
    collection,
    getDocs,
    query,
    orderBy
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

const db = getFirestore(app);
const ADMIN_UID = "btOhpjA4qRaUmQBFiWWU3LImi903";

const visitorCount = document.getElementById("visitorCount");
const visitorList = document.getElementById("visitorList");

// 관리자 로그인 확인
onAuthStateChanged(auth, async (user) => {

    if (!user || user.uid !== ADMIN_UID) {
        alert("관리자 로그인이 필요합니다.");
        location.href = "./index.html";
        return;
    }

    await loadVisitors();
});

// 방문기록 불러오기
async function loadVisitors() {

    try {
        const q = query(
            collection(db, "accessLogs"),
            orderBy("visitedAt", "desc")
        );

        const snapshot = await getDocs(q);

        visitorCount.textContent = `전체 방문기록 ${snapshot.size}건`;
        visitorList.innerHTML = "";

        if (snapshot.empty) {
            visitorList.textContent = "저장된 방문기록이 없습니다.";
            return;
        }

        snapshot.forEach((doc) => {
            const data = doc.data();

            const item = document.createElement("div");
            item.style.padding = "14px";
            item.style.marginBottom = "10px";
            item.style.background = "#f5f8fc";
            item.style.borderRadius = "10px";
            item.style.border = "1px solid #e1e8f0";

            const date = data.visitedAt
                ? data.visitedAt.toDate().toLocaleString("ko-KR")
                : "시간 확인 불가";

            const timeText = document.createElement("div");
            timeText.textContent = date;
            timeText.style.fontWeight = "bold";

            const idText = document.createElement("div");
            idText.textContent = "방문자 ID: " + (data.visitorId || "없음");
            idText.style.marginTop = "6px";

            const pageText = document.createElement("div");
            pageText.textContent = "방문 페이지: " + (data.page || "없음");
            pageText.style.marginTop = "4px";
            pageText.style.color = "#666";

            item.append(timeText, idText, pageText);
            visitorList.appendChild(item);
        });

    } catch (error) {
        console.error("방문기록 조회 실패:", error);
        visitorCount.textContent = "방문기록을 불러오지 못했습니다.";
        visitorList.textContent = "오류: " + error.message;
    }
}
