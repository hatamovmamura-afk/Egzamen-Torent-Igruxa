
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js"
import { getAuth, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";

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
const provider = new GoogleAuthProvider();

let emailInput = document.querySelector("#email1")
let passwordInput = document.querySelector("#password1")
let btn = document.querySelector("#btn")
let btn2 = document.querySelector("#btn2")
console.log(emailInput)
console.log(passwordInput)
console.log(btn)

// let gogle = null


async function SingUp() {
    console.log("clicked")
    let email = emailInput.value
    let password = passwordInput.value


    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {

            const user = userCredential.user;
            console.log(user)
            // gogleUser = user
            

            if (user) {
                window.location.href = "signin.html"
            }
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            console.log(errorCode, errorMessage)
        });
}

function singupgoogle() {
    signInWithPopup(auth, provider)
        .then((result) => {
            const credential = GoogleAuthProvider.credentialFromResult(result);
            const token = credential.accessToken;
            const user = result.user;
            // gogle = user
            // localStorage.setItem("gogle",JSON.stringify(user))
            if (user) {
                window.location.href = "index.html"
            }
        }).catch((error) => {

            const errorCode = error.code;
            const errorMessage = error.message;
            const email = error.customData.email;
            const credential = GoogleAuthProvider.credentialFromError(error);
        });
}

btn2.addEventListener("click", singupgoogle);
btn.addEventListener("click", SingUp);


