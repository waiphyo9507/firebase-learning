import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDuzhE3eqO323_9gUOQQpwXiVkBlUkQDho",
    authDomain: "fir-learning-806da.firebaseapp.com",
    projectId: "fir-learning-806da",
    storageBucket: "fir-learning-806da.firebasestorage.app",
    messagingSenderId: "169798256211",
    appId: "1:169798256211:web:c9f79f1549e919f4fd68a6"
};
const app = initializeApp(firebaseConfig);

const database = getFirestore(app);

const saveBtn = document.getElementById("save-btn");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");

saveBtn.addEventListener("click", () => {
    const userData = {
        name: nameInput.value,
        age: parseInt(ageInput.value)
    };

    const usersCollection = collection(database, "users");

    addDoc(usersCollection, userData);

    nameInput.value = "";
    ageInput.value = "";

});