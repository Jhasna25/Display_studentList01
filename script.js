
function displayStudents() {
    const studentsContainer = document.getElementById("studentsContainer");
    for (let i = 0; i < students.length; i++) {
        studentsContainer.innerHTML += "";
        studentsContainer.innerHTML += `
            <div class="grid gap-3">
            <div id="studentsContainer" class="bg-blue-200/50 p-3 flex flex-col rounded-md shadow-lg">
                <div class="flex items-center gap-5">
                    <div class="bg-gray-600 px-3 py-2 rounded-[50%] text-gray-50 font-semibold">${students[i].student[0]}</div>
                        
                    <div class="grid mb-2">
                        <h1 class="text-[0.9rem] font-semibold text-gray-900">${students[i].student}</h1>
                        <p class="text-[0.9rem] font-semibold text-gray-600">${students[i].house}</p>
                    </div>
                </div>

                <div>
                    <h1 class="text-[0.9rem] font-semibold text-gray-900">Phone No.: ${students[i].phone}</h1>
                    <h1 class="text-[0.9rem] font-semibold text-blue-500">Email: ${students[i].email}</h1>
                </div>
            </div>
        </div>
        `;
        
    }
}


const students = [
    {
        student: "Harry Potter",
        house: "Grifindor",
        phone: 1234567890,
        email: "harrypotter@gmail.com"
    },

    {
        student: "Ron Weasley",
        house: "Grifindor",
        phone: 1234678950,
        email: "ronweasley@gmail.com"
    },

    {
        student: "Harmione Granger",
        house: "Grifindor",
        phone: 6781234950,
        email: "harmionegranger@gmail.com"
    },

    {
        student: "Draco Malfoy",
        house: "Slytherin",
        phone: 2349506781,
        email: "dracomalfoy@gmail.com"
    },

    {
        student: "Luna Lovegood",
        house: "Ravenclaw",
        phone: 2348195067,
        email: "lunaravenclaw@gmail.com"
    },

    {
        student: "Cho Chang",
        house: "Ravenclaw",
        phone: 2348195067,
        email: "chochang@gmail.com"
    },
]


