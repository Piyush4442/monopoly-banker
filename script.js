let gameData = JSON.parse(localStorage.getItem("monopolyGame")) || {
    players: [],
    transactions: []
};

const currency = "M$";

function saveGame() {
    localStorage.setItem("monopolyGame", JSON.stringify(gameData));
}

function addPlayer() {
    let nameInput = document.getElementById("playerName");
    let name = nameInput.value.trim();
    if (!name) return alert("Enter player name");

    gameData.players.push({ name: name, balance: 1500 });
    nameInput.value = "";
    saveGame();
    render();
}

function render() {
    populateDropdown();
    renderSelectedPlayer();
    renderTransactions();
}

function populateDropdown() {
    let select = document.getElementById("playerSelect");
    select.innerHTML = "";

    gameData.players.forEach((player, index) => {
        select.innerHTML += `<option value="${index}">${player.name}</option>`;
    });
}

function renderSelectedPlayer() {
    let select = document.getElementById("playerSelect");
    let index = select.value;

    if (index === "" || gameData.players.length === 0) {
        document.getElementById("selectedPlayerCard").innerHTML = "";
        return;
    }

    let player = gameData.players[index];

    document.getElementById("selectedPlayerCard").innerHTML = `
        <div class="player-card">
            <h3>${player.name}</h3>
            <p><strong>Balance:</strong> ${currency}${player.balance}</p>

            <button class="green" onclick="passGO(${index})">+200 Pass GO</button>
            <button class="blue" onclick="receiveFromBank(${index})">Receive</button>
            <button class="red" onclick="payBank(${index})">Pay</button>

            <br>

            <select id="transferTo"></select>
            <button class="yellow" onclick="transferMoney(${index})">Transfer</button>

            <br><br>
            <button onclick="editName(${index})">Edit Name</button>
        </div>
    `;

    populateTransferDropdown(index);
}

function populateTransferDropdown(fromIndex) {
    let dropdown = document.getElementById("transferTo");
    dropdown.innerHTML = "";

    gameData.players.forEach((player, index) => {
        if (index != fromIndex) {
            dropdown.innerHTML += `<option value="${index}">${player.name}</option>`;
        }
    });
}

function passGO(index) {
    gameData.players[index].balance += 200;
    gameData.transactions.push(
        `${gameData.players[index].name} received ${currency}200 (Pass GO)`
    );
    saveGame();
    render();
}

function receiveFromBank(index) {
    let amount = parseInt(prompt("Enter amount to receive:"));
    if (!amount || amount <= 0) return;

    gameData.players[index].balance += amount;
    gameData.transactions.push(
        `${gameData.players[index].name} received ${currency}${amount} from Bank`
    );
    saveGame();
    render();
}

function payBank(index) {
    let amount = parseInt(prompt("Enter amount to pay:"));
    if (!amount || amount <= 0) return;

    gameData.players[index].balance -= amount;
    gameData.transactions.push(
        `${gameData.players[index].name} paid ${currency}${amount} to Bank`
    );
    saveGame();
    render();
}

function transferMoney(fromIndex) {
    let toIndex = document.getElementById("transferTo").value;
    let amount = parseInt(prompt("Enter amount to transfer:"));

    if (!amount || amount <= 0) return;

    if (gameData.players[fromIndex].balance < amount)
        return alert("Not enough balance");

    gameData.players[fromIndex].balance -= amount;
    gameData.players[toIndex].balance += amount;

    gameData.transactions.push(
        `${gameData.players[fromIndex].name} transferred ${currency}${amount} to ${gameData.players[toIndex].name}`
    );

    saveGame();
    render();
}

function editName(index) {
    let newName = prompt("Enter new name:");
    if (!newName) return;

    let oldName = gameData.players[index].name;
    gameData.players[index].name = newName;

    gameData.transactions.push(
        `${oldName} changed name to ${newName}`
    );

    saveGame();
    render();
}

function renderTransactions() {
    let container = document.getElementById("transactions");
    container.innerHTML = "";

    gameData.transactions.forEach(t => {
        container.innerHTML += `<p>${t}</p>`;
    });
}

function showLedger() {
    document.getElementById("mainPage").style.display = "none";
    document.getElementById("ledgerPage").style.display = "block";
}

function showMain() {
    document.getElementById("ledgerPage").style.display = "none";
    document.getElementById("mainPage").style.display = "block";
}

function endGame() {
    if (confirm("Are you sure you want to end the game?")) {
        localStorage.removeItem("monopolyGame");
        location.reload();
    }
}

render();