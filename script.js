// 🔹 Firebase Configuration (replace with yours)
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
};

// 🔹 Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// 🔹 CREATE – Add Contact
function addContact() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;

  db.collection("contacts").add({
    name: name,
    email: email,
    phone: phone,
  })
  .then(() => {
    alert("Contact added!");
    readContacts();
  });
}

// 🔹 READ – Get Contacts
function readContacts() {
  const list = document.getElementById("contactList");
  list.innerHTML = "";

  db.collection("contacts").get().then((snapshot) => {
    snapshot.forEach((doc) => {
      const data = doc.data();

      list.innerHTML += `
        <li>
          ${data.name} - ${data.email} - ${data.phone}
          <button onclick="updateContact('${doc.id}')">Edit</button>
          <button onclick="deleteContact('${doc.id}')">Delete</button>
        </li>
      `;
    });
  });
}

// 🔹 UPDATE – Edit Contact
function updateContact(id) {
  const newName = prompt("Enter new name");

  db.collection("contacts").doc(id).update({
    name: newName
  })
  .then(() => {
    alert("Contact updated!");
    readContacts();
  });
}

// 🔹 DELETE – Remove Contact
function deleteContact(id) {
  db.collection("contacts").doc(id).delete()
  .then(() => {
    alert("Contact deleted!");
    readContacts();
  });
}

// Load contacts on page load
readContacts();
