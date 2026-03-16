import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyDICtIlmkH2Ea7mIUmFd81iniKrslLBQug",
    authDomain: "torent-igruxa.firebaseapp.com",
    projectId: "torent-igruxa",
    storageBucket: "torent-igruxa.firebasestorage.app",
    messagingSenderId: "369962684920",
    appId: "1:369962684920:web:e214a47a3b51545e55860d"
};

const app = initializeApp(firebaseConfig);
let auth = getAuth(app);


let emailInput1 = document.querySelector("#email2")
let passwordInput1 = document.querySelector("#password2");
let btn2 = document.querySelector("#btn2")
console.log(emailInput1)
console.log(passwordInput1)
console.log(btn2)


async function SingIn() {
    console.log("clicked")
    let email = emailInput1.value
    let password = passwordInput1.value

    signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {

            const user = userCredential.user;
            console.log(user)
            if (user) {
                window.location.href = "admin.html"
            }
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            console.log(errorCode, errorMessage)
        });
}
btn2.addEventListener("click", SingIn)