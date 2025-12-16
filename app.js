const cl = console.log;

const stdForm = document.getElementById("stdForm");
const studentContainer = document.getElementById("studentContainer");
const fnameCntrl = document.getElementById("fname");
const lnameCntrl = document.getElementById("lname");
const emailCntrl = document.getElementById("email");
const contactCntrl = document.getElementById("contact");
const submitDataBtn = document.getElementById("submitDataBtn");
const updateDataBtn = document.getElementById("updateDataBtn");

let stdArr = []

const getAllStudents = async () => {
    try {
        const res = await fetch('http://localhost:3000/api/users');
        const data = await res.json();

        stdArr = data;
        createStdArr(stdArr);
    } catch (err) {
        console.error('API Error:', err);
    }
};
getAllStudents()



// const uuid = () => {
//     return String("xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx").replace(/[xy]/g, (character) => {
//         const random = (Math.random() * 16) | 0;
//         const value = character === "x" ? random : (random & 0x3) | 0x8;
//         return value.toString(16);
//     })
// };


const createStdArr = (arr) => {
    let res = "";
    arr.forEach((std, i) => {
        res += `
      <tr id="${std.stdId}">
        <td>${i + 1}</td>
        <td>${std.fname}</td>
        <td>${std.lname}</td>
        <td>${std.email}</td>
        <td>${std.contact}</td>
        <td><i class="fa-solid fa-pen-to-square text-success" onclick="onEdit(this)"></i></td>
        <td><i class="fa-solid fa-trash text-danger" onclick="onRemove(this)"></i></td>
      </tr>`;
    });
    studentContainer.innerHTML = res;
};

// createStdArr(stdArr);

const getStudent = async (id) => {
    try {
        const res = await fetch(`http://localhost:3000/api/users/${id}`);
        return res.json();
    } catch (error) {
        console.log(error);
    }
}

let EDIT_ID;
const onEdit = async (ele) => {
    EDIT_ID = ele.closest("tr").id;
    sessionStorage.setItem("edit_id", JSON.stringify(EDIT_ID));
    const EDIT_OBJ = await getStudent(EDIT_ID)

    fnameCntrl.value = EDIT_OBJ.fname;
    lnameCntrl.value = EDIT_OBJ.lname;
    emailCntrl.value = EDIT_OBJ.email;
    contactCntrl.value = EDIT_OBJ.contact;

    updateDataBtn.classList.remove("d-none")
    submitDataBtn.classList.add("d-none");
}


// const onRemove = (ele) => {
//     Swal.fire({
//         title: "Are you sure?",
//         text: "You won't this todo Item!",
//         icon: "warning",
//         showCancelButton: true,
//         confirmButtonColor: "#3085d6",
//         cancelButtonColor: "#d33",
//         confirmButtonText: "Yes, Remove it!"
//     }).then((result) => {
//         if (result.isConfirmed) {
//             let REMOVE_ID = ele.closest("tr").id
//             cl(REMOVE_ID);

//             //ten remove object from array
//             let getIndex = stdArr.findIndex(std => std.stdId === REMOVE_ID)
//             cl(getIndex);
//             stdArr.splice(getIndex, 1)

//             //update array in localStorage
//             localStorage.setItem("stdArr", JSON.stringify(stdArr));

//             //remove from ui
//             ele.closest("tr").remove();

//             Swal.fire({
//                 title: "Deleted!",
//                 text: "Data Deleted Successfully.",
//                 timer: 3000,
//                 icon: "success"
//             });
//         }
//     });
// }
const onRemove = async (ele) => {
    const REMOVE_ID = Number(ele.closest("tr").id);

    Swal.fire({
        title: "Are you sure?",
        text: "You won't recover this data!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, remove it!"
    }).then(async (result) => {
        if (result.isConfirmed) {
            try {
                const res = await fetch(`http://localhost:3000/api/users/${REMOVE_ID}`, {
                    method: "DELETE"
                });

                const result = await res.json();

                if (!res.ok) {
                    throw new Error(result.message || "Unable to delete user");
                }

                // remove row from UI
                getAllStudents();

                Swal.fire({
                    title: "Deleted!",
                    text: "Data deleted successfully.",
                    timer: 1500,
                    icon: "success"
                });

            } catch (err) {
                Swal.fire({
                    title: "Error!",
                    text: err.message || err,
                    icon: "error"
                });
            }
        }
    });
};

const onSubmit = async (eve) => {
    eve.preventDefault();

    const stdObj = {
        fname: fnameCntrl.value,
        lname: lnameCntrl.value,
        email: emailCntrl.value,
        contact: contactCntrl.value,
        stdId: null,
    };

    try {
        const res = await fetch('http://localhost:3000/api/users', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(stdObj)
        });

        const result = await res.json();

        if (!res.ok) {
            throw new Error(result.message || "Failed to add student");
        }

        stdForm.reset();
        getAllStudents();

        Swal.fire({
            title: "DATA ADDED SUCCESSFULLY!",
            timer: 3000,
            icon: "success"
        });

    } catch (error) {

        Swal.fire({
            title: "Error!",
            text: error.message,
            icon: "error"
        });
    }
};


const onUpdate = async () => {
    let edit_Id = Number(JSON.parse(sessionStorage.getItem('edit_id')))
    const UPDATE_OBJ = {
        fname: fnameCntrl.value,
        lname: lnameCntrl.value,
        email: emailCntrl.value,
        contact: contactCntrl.value,
        stdId: edit_Id
    }

    try {
        const res = await fetch(`http://localhost:3000/api/users/${edit_Id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(UPDATE_OBJ)
        })

        const result = await res.json();

        if (!res.ok) {
            throw new Error(result.message || "Unable to udpate student");
        }
        stdForm.reset();
        updateDataBtn.classList.add("d-none");
        submitDataBtn.classList.remove("d-none");
        getAllStudents();
        Swal.fire({
            title: "Updeted",
            text: " Updated Successfully.",
            timer: 3000,
            icon: "success"
        });


    } catch (err) {
        Swal.fire({
            title: "Error!",
            text: err,
            icon: "error"
        });
    }

}



stdForm.addEventListener("submit", onSubmit);
updateDataBtn.addEventListener("click", onUpdate); 