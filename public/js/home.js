const myModal = new bootstrap.Modal("#transactions-modal");
let logged = sessionStorage.getItem("logged");
const session = localStorage.getItem("session");
let data = {
    transactions: []
};

document.getElementById("button-logout").addEventListener("click", logout);
document.getElementById("transactions-button").addEventListener("click", function(){
    window.location.href = "transactions.html"
});


//Adicionar lançamentos
document.getElementById("transactions-form").addEventListener("submit", function(e) {
    e.preventDefault();

    const value = parseFloat(document.getElementById("value-imput").value);
    const description = document.getElementById("description-imput").value;
    const date = document.getElementById("date-imput").value;
    const type = document.querySelector('input[name="type-imput"]:checked').value;

    data.transactions.unshift({
        value: value,
        type: type,
        description: description,
        date: date
    });

    saveData(data);
    e.target.reset();
    myModal.hide();

    getCashIn();
    getCashOut();
    getTotal();

    alert("Lançamento adicionado com sucesso");
});

checkLogged();

function checkLogged() {
    if (session) {
        sessionStorage.setItem("logged", session);
        logged = session;
    }

    if (!logged) {
        window.location.href = "index.html";
        return;
    }

    const dataUser = localStorage.getItem(logged);
    if (dataUser) {
        data = JSON.parse(dataUser);
    }

    getCashIn();
    getCashOut();
    getTotal();
}

function logout() {
    sessionStorage.removeItem("logged");
    localStorage.removeItem("session");

    window.location.href = "index.html";
}

function getCashIn() {
    const cashIn = data.transactions.filter((item) => item.type === "1");

    if (!cashIn.length) {
        document.getElementById("cash-in-list").innerHTML = "";
        return;
    }

    let html = "";
    let limit = cashIn.length > 5 ? 5 : cashIn.length;

    for (let i = 0; i < limit; i++) {
        html += `
        <div class="row mb-4">
            <div class="col-12">
                <h3 class="fs-2">R$ ${cashIn[i].value.toFixed(2)}</h3>
                <div class="container p-0">
                    <div class="row">
                        <div class="col-12 col-md-8">
                            <p>${cashIn[i].description}</p>
                        </div>
                        <div class="col-12 col-md-3 d-flex justify-content-end">
                            ${cashIn[i].date}
                        </div>
                    </div>
                </div>                                            
            </div>
        </div>`;
    }

    document.getElementById("cash-in-list").innerHTML = html;
}

function getCashOut() {
    const cashOut = data.transactions.filter((item) => item.type === "2");

    if (!cashOut.length) {
        document.getElementById("cash-out-list").innerHTML = "";
        return;
    }

    let html = "";
    let limit = cashOut.length > 5 ? 5 : cashOut.length;

    for (let i = 0; i < limit; i++) {
        html += `
        <div class="row mb-4">
            <div class="col-12">
                <h3 class="fs-2">R$ ${cashOut[i].value.toFixed(2)}</h3>
                <div class="container p-0">
                    <div class="row">
                        <div class="col-12 col-md-8">
                            <p>${cashOut[i].description}</p>
                        </div>
                        <div class="col-12 col-md-3 d-flex justify-content-end">
                            ${cashOut[i].date}
                        </div>
                    </div>
                </div>                                            
            </div>
        </div>`;
    }

    document.getElementById("cash-out-list").innerHTML = html;
}

function getTotal() {
    let total = 0;

    data.transactions.forEach((item) => {
        if (item.type === "1") {
            total += item.value;
        } else {
            total -= item.value;
        }
    });

    document.getElementById("total").innerHTML = `R$ ${total.toFixed(2)}`;
}

function saveData(data) {
    localStorage.setItem(logged, JSON.stringify(data));
}
