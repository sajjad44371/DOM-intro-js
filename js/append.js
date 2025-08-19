// way 1
const mainSection = document.getElementById("main-container");

const bookSection = document.createElement("section");

mainSection.appendChild(bookSection);

const heading = document.createElement("h1");
heading.innerText = "This is my books collection";
bookSection.appendChild(heading);

const paragraph = document.createElement("p");
paragraph.innerText = "I loves books. Reading book is a very good habit. It's makes a man wise";
bookSection.appendChild(paragraph);

const orderedList = document.createElement("ol");
bookSection.appendChild(orderedList);

const list1 = document.createElement("li");
list1.innerText = "Maths";
const list2 = document.createElement("li");
list2.innerText = "Physics";
const list3 = document.createElement("li");
list3.innerText = "Numerical Analysis";
const list4 = document.createElement("li");
list4.innerText = "DSA";
const list5 = document.createElement("li");
list5.innerText = "SWE";
const list6 = document.createElement("li");
list6.innerText = "DBMS";

orderedList.appendChild(list1);
orderedList.appendChild(list2);
orderedList.appendChild(list3);
orderedList.appendChild(list4);
orderedList.appendChild(list5);
orderedList.appendChild(list6);

// way 2
const semesterSection = document.createElement("section");
mainSection.appendChild(semesterSection);

semesterSection.innerHTML = `
    <h2>I have completed following semester</h2>
    <p>My total semester is eight. Now I'm in sixth semester. My CGPA is 3.89 till now.</p>
    <ul type="disc">
        <li>Semester -01</li>
        <li>Semester -02</li>
        <li>Semester -03</li>
        <li>Semester -04</li>
        <li>Semester -05</li>
        <li>Semester -06</li>
    </ul>
`