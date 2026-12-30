import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, doc, deleteDoc } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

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
const studentUl = document.getElementById("student-ul")

saveBtn.addEventListener("click", async () => {

    saveBtn.disabled = true;
    saveBtn.textContent = "Saving...";

    const userData = {
        name: nameInput.value,
        age: parseInt(ageInput.value)
    };

    const usersCollection = collection(database, "users");
    const docRef = await addDoc(usersCollection, userData);

    if (docRef.id) {
        window.location.reload();
        nameInput.value = "";
        ageInput.value = "";
    }

});

async function renderUsers() {

    const docs = await getDocs(collection(database, "users"));

    docs.forEach((doc) => {

        const user = doc.data();

        studentUl.innerHTML += `
            <li class="flex items-center justify-between bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow p-4 mb-3">

                <div class="flex items-center gap-4">
                    <div class="w-11 h-11 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full font-bold text-lg">
                        ${user.name.charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <h3 class="text-gray-800 font-semibold text-base">
                            ${user.name}
                        </h3>
                        <p class="text-gray-500 text-sm">
                            Age: ${user.age} years old
                        </p>
                    </div>
                </div>

                <div class="flex items-center gap-2">
                    <button class="bg-amber-100 hover:bg-amber-200 text-amber-700 font-medium rounded-lg px-4 py-2 text-sm transition-colors cursor-pointer">
                        Edit
                    </button>

                    <button doc-id="${doc.id}" id="delete-btn" class="bg-red-100 hover:bg-red-200 text-red-700 font-medium rounded-lg px-4 py-2 text-sm transition-colors cursor-pointer">
                        Delete
                    </button>
                </div>

            </li>
        `;
    });

    const deleteBtns = document.querySelectorAll("#delete-btn");

    deleteBtns.forEach((btn) => {
        btn.addEventListener("click", async () => {
            const docId = btn.getAttribute("doc-id");

            btn.disabled = true;
            btn.textContent = "...";

            const docRef = doc(database, "users", docId);
            const deletePromise = await deleteDoc(docRef);

            if (deletePromise === undefined) {
                window.location.reload();
            }
        })
    });
}

renderUsers();