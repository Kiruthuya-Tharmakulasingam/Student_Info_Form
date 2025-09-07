function displayData(event) {
  event.preventDefault();      //stop page refresh


  //get form values
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const email = document.getElementById("email").value;
  const gender = document.querySelector('input[name="gender"]:checked')?.value;
  const subjectElems = document.querySelectorAll('input[type="checkbox"]:checked');
  const subjects = Array.from(subjectElems).map(el => el.value);


  if (!name || !age || !email || !gender || !subjects) {
    alert("Please fill all the fields before submitting");
  }


  //display values
  console.log(name);
  console.log(age);
  console.log(email);
  console.log(gender);
  console.log(subjects);

  document.getElementById("output").innerHTML =
    `
  <h2>Student List</h2>
  <p>
    Name: <b>${name}</b><br>
    Age: <b>${age}</b></br>
    Email: <b>${email}</b><br>
    Gender: <b>${gender}</b><br>
    Subjects: <b>${subjects.length > 0 ? subjects.join(", ") : "None"}</b>
  </p><hr>
  `;
}
function clearForm() {
  document.getElementById("studentForm").reset();
};