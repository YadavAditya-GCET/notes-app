const API_URL = "http://localhost:3000/notes";

const noteForm = document.getElementById("noteForm");
const notesContainer = document.getElementById("notesContainer");

// Get All Notes
async function fetchNotes() {
    try {
        const res = await fetch(API_URL);
        const notes = await res.json();

        notesContainer.innerHTML = "";

        notes.forEach((note) => {
            notesContainer.innerHTML += `
        <div class="note">
            <h3>${note.title}</h3>
            <p>${note.content}</p>

            <button onclick="editNote('${note._id}')">
                Edit
            </button>

            <button onclick="deleteNote('${note._id}')">
                Delete
            </button>
        </div>
    `;
        });
    } catch (error) {
        console.log(error);
    }
}

// Add Note
noteForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;

    try {
        await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title,
                content
            })
        });

        noteForm.reset();
        fetchNotes();
    } catch (error) {
        console.log(error);
    }
});

// Delete Note
async function deleteNote(id) {
    try {
        await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        fetchNotes();
    } catch (error) {
        console.log(error);
    }
}


async function editNote(id) {

    const title = prompt("Enter New Title");
    const content = prompt("Enter New Content");

    if (!title || !content) return;

    try {
        await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title,
                content
            })
        });

        fetchNotes();

    } catch (error) {
        console.log(error);
    }
}

// Initial Load
fetchNotes();