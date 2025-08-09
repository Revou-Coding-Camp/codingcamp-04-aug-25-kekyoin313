let tasks = [];

function addTask() {
    const pekerjaanInput = document.getElementById('pekerjaanInput').value;
    const tanggalInput = document.getElementById('tanggalInput').value;
    const Status = 'pending'

    if (pekerjaanInput && tanggalInput) {
        tasks.push({ pekerjaan: pekerjaanInput, tanggal : tanggalInput, status : Status})
        console.log(tasks)
        displayTasks();
    }
}

function applyFilter() {
    const statusFilter = document.getElementById('filterStatus').value.toLowerCase();

    const filteredTasks = tasks.filter(task => {
        const matchStatus = statusFilter ? task.status.toLowerCase() === statusFilter : true;
        return matchStatus;
    })

    displayTasks(filteredTasks);
}

function displayTasks(data = tasks) {
    const tbody = document.querySelector('#tableDisplay tbody')
    tbody.innerHTML = ''

    data.forEach((task, index) => {
        const row = document.createElement('tr');
        row.innerHTML =`
        <td>${task.pekerjaan}</td>
        <td>${task.tanggal}</td>
        <td>${task.status}</td>
        <td><button onclick='editTask(${index})'>Ubah Selesai</button></td>
        `; 
        tbody.appendChild(row);
    });
}

function editTask(index) {
    tasks[index].status = 'Selesai';
    displayTasks()
}

function deleteTask() {
    if (tasks.length === 0) {
        alert('Tidak ada Data');
        return;
    }
    const konfirmasi = confirm('Ingin menghapus semua data?');
    if (konfirmasi) {
        tasks = [];
        displayTasks()
    }
}

function debug() {
    console.log('kek mana nihh')
}