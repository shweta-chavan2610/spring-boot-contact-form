fetch("/contacts")
    .then(response => response.json())
    .then(data => {

        let tableBody = document.querySelector("#contactTable tbody");

        data.forEach(contact => {

            let row = `
                <tr>
                    <td>${contact.id}</td>
                    <td>${contact.name}</td>
                    <td>${contact.email}</td>
                    <td>${contact.message}</td>
                </tr>
            `;

            tableBody.innerHTML += row;

        });

    })
    .catch(error => console.log(error));