async function api(path, options) {

    const response = await fetch(path, options);

    if (!response.ok) {

        throw new Error(await response.text());

    }

    return response;

}

async function refresh() {

    const status =
        await (await api("/api/status")).json();

    document.getElementById("cur").textContent =
        status.currentStudent || "None";


    const students =
        await (await api("/api/students")).json();

    const studentTable =
        document.querySelector("#students tbody");

    studentTable.innerHTML = "";

    students.forEach(student => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.tag}</td>
            <td>
                <button class="btn red"
                    onclick="delStudent('${student.tag}')">
                    Delete
                </button>
            </td>`;

        studentTable.appendChild(row);

    });


    const books =
        await (await api("/api/books")).json();

    const bookTable =
        document.querySelector("#books tbody");

    bookTable.innerHTML = "";

    books.forEach(book => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${book.id}</td>
            <td>${book.title}</td>
            <td>${book.rfidTag}</td>
            <td>${book.qrCode}</td>
            <td>${book.status}</td>
            <td>
                <button class="btn red"
                    onclick="delBook('${book.rfidTag}')">
                    Delete
                </button>
            </td>`;

        bookTable.appendChild(row);

    });


    document.getElementById("log").textContent =
        await (await api("/log.csv")).text();

}

async function addStudent() {

    const name =
        document.getElementById("n").value;

    const tag =
        document.getElementById("t").value.toUpperCase();

    await api("/api/students", {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify({

            name,

            tag

        })

    });

    refresh();

}

async function delStudent(tag) {

    await api("/api/students?tag=" +
        encodeURIComponent(tag), {

        method: "DELETE"

    });

    refresh();

}

async function addBook() {

    const id =
        document.getElementById("bid").value;

    const title =
        document.getElementById("btitle").value;

    const rfid =
        document.getElementById("brfid").value.toUpperCase();

    const qr =
        document.getElementById("bqr").value;

    await api("/api/books", {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify({

            id,

            title,

            rfidTag: rfid,

            qrCode: qr

        })

    });

    refresh();

}

async function delBook(rfid) {

    await api("/api/books?rfid=" +
        encodeURIComponent(rfid), {

        method: "DELETE"

    });

    refresh();

}

async function clearLogs() {

    await api("/api/logs/clear", {

        method: "POST"

    });

    refresh();

}

refresh();