
import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js';
//파이어베이스 API를 활용하여 웹 서비스를 제공받기 위한 초기화 작업
const firebaseConfig = {
    apiKey: "AIzaSyAaM31Cc5RaDouVMFtZf_KkJOt8p6q4hFw",
    authDomain: "kosmo251110.firebaseapp.com",
    projectId: "kosmo251110",
    storageBucket: "kosmo251110.firebasestorage.app",
    messagingSenderId: "157385137587",
    appId: "1:157385137587:web:aa9c31b49ee87e633dbfc6"
};
// Initialize Firebase
//변수(app) 앞에 export를 붙여서 외부(html, js)에서 사용 가능하도록 구현***
export const app = initializeApp(firebaseConfig);