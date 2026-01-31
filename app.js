// app.js
import {
  db,
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot
} from "./firebase.js";

/* =======================
   TERMINE
======================= */
const terminCol = collection(db, "termine");

window.addTermin = async () => {
  const date = document.getElementById("date").value;
  const text = document.getElementById("text").value;
  if (!date || !text) return;

  await addDoc(terminCol, { date, text });
  document.getElementById("date").value = "";
  document.getElementById("text").value = "";
};

window.deleteTermin = async (id) => {
  await deleteDoc(doc(db, "termine", id));
};

onSnapshot(terminCol, (snapshot) => {
  const list = document.getElementById("terminListe");
  if (!list) return;

  let termine = [];
  snapshot.forEach(d => termine.push({ id: d.id, ...d.data() }));
  termine.sort((a, b) => new Date(a.date) - new Date(b.date));

  list.innerHTML = "";
  termine.forEach(t => {
    list.innerHTML += `
      <li>
        <span>${t.date} – ${t.text}</span>
        <button onclick="deleteTermin('${t.id}')">❌</button>
      </li>
    `;
  });
});

/* =======================
   PERSONEN
======================= */
const personenCol = collection(db, "personen");

window.addPerson = async () => {
  const person = document.getElementById("person").value;
  const wert = parseInt(document.getElementById("wert").value);
  const beschreibung = document.getElementById("beschreibung").value;

  await addDoc(personenCol, { person, wert, beschreibung });
  document.getElementById("beschreibung").value = "";
};

window.deletePerson = async (id) => {
  await deleteDoc(doc(db, "personen", id));
};

onSnapshot(personenCol, (snapshot) => {
  const div = document.getElementById("ergebnis");
  if (!div) return;

  let daten = [];
  snapshot.forEach(d => daten.push({ id: d.id, ...d.data() }));

  const summe = {};
  daten.forEach(e => {
    summe[e.person] = (summe[e.person] || 0) + e.wert;
  });

  div.innerHTML = "<h3>Summen</h3>";
  for (let p in summe) {
    div.innerHTML += `<p>${p}: ${summe[p]}</p>`;
  }

  div.innerHTML += "<h3>Einträge</h3>";
  daten.forEach(e => {
    div.innerHTML += `
      <p>
        <span><strong>${e.person}</strong> – ${e.wert}${e.beschreibung ? " – " + e.beschreibung : ""}</span>
        <button onclick="deletePerson('${e.id}')">❌</button>
      </p>
    `;
  });
});
