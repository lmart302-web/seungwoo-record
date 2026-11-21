
import { app } from "./firebase.js";

import {
    getFirestore,
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

const db = getFirestore(app);

// 방문자 고유 ID 생성 및 유지
let visitorId = localStorage.getItem("visitorId");

if (!visitorId) {
    visitorId = crypto.randomUUID();
    localStorage.setItem("visitorId", visitorId);
}

// 같은 브라우저 탭 세션에서는 한 번만 기록
if (!sessionStorage.getItem("visitLogged")) {
    try {
        await addDoc(collection(db, "accessLogs"), {
            visitorId: visitorId,
            page: location.pathname,
            visitedAt: serverTimestamp()
        });

        sessionStorage.setItem("visitLogged", "true");

    } catch (error) {
        console.error("방문기록 저장 실패:", error);
    }
}
