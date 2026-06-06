// script.js
import { initializeLocalStorage, REASONS, STORAGE_KEYS, USER_CREDENTIALS } from './data.js';

// These constants are now local, imported variables
// No need for window. access anymore!


// --- Initial Setup and Utility Functions ---

document.addEventListener('DOMContentLoaded', () => {
    // initializeLocalStorage() is now a direct import
    if (typeof initializeLocalStorage === 'function') {
        initializeLocalStorage();
    } else {
        console.error("Error: initializeLocalStorage function is missing. Please check data.js.");
    }

    setupLogin();
    setupRouting();

    // Check for logged-in user and load app using the new LOGGED_IN_USER key
    const loggedInUserStr = localStorage.getItem(STORAGE_KEYS.LOGGED_IN_USER);
    if (loggedInUserStr) {
        const user = JSON.parse(loggedInUserStr);
        document.getElementById('login-container').style.display = 'none';
        document.getElementById('app').style.display = 'grid';

        // Update welcome message
        document.querySelector('.header-controls span').textContent = `Welcome, ${user.name} (${user.staffId})`;

        loadPage('dashboard');
    }
});

function getData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// --- Login & Routing Functions ---

function setupLogin() {
    const form = document.getElementById('loginForm');
    const errorMsg = document.getElementById('login-error');
    const app = document.getElementById('app');
    const loginContainer = document.getElementById('login-container');
    const headerWelcomeSpan = document.querySelector('.header-controls span');
    const logoutBtn = document.getElementById('logoutBtn');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const staffId = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();

        // Authenticate against the imported USER_CREDENTIALS
        const user = USER_CREDENTIALS.find(u => u.staffId === staffId && u.password === password);

        if (user) {
            // Store full user object for tracking who entered the job
            localStorage.setItem(STORAGE_KEYS.LOGGED_IN_USER, JSON.stringify(user));

            errorMsg.textContent = '';
            loginContainer.style.display = 'none';
            app.style.display = 'grid';

            headerWelcomeSpan.textContent = `Welcome, ${user.name} (${user.staffId})`;

            loadPage('dashboard');
        } else {
            errorMsg.textContent = 'Invalid Staff ID or Password.';
        }
    });

    logoutBtn.addEventListener('click', () => {
        // Clear the reliable logged-in user key
        localStorage.removeItem(STORAGE_KEYS.LOGGED_IN_USER);
        window.location.reload();
    });
}

function setupRouting() {
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const page = e.currentTarget.getAttribute('data-page');
            loadPage(page);
        });
    });
}

function loadPage(pageName) {
    const container = document.getElementById('page-container');
    container.innerHTML = PAGES[pageName];

    // Update active menu item in sidebar
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        if (item.getAttribute('data-page') === pageName) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Initialize specific page logic
    switch(pageName) {
        case 'dashboard':
            setupDashboardPage();
            break;
        case 'jobEntry':
            setupJobEntryPage();
            break;
        case 'output':
            setupOutputPage();
            break;
        case 'vehicleList':
            setupVehicleListPage();
            displayVehicleList();
            break;
        case 'staffList':
            setupStaffListPage();
            displayStaffList();
            break;
        case 'itemList':
            setupItemListPage();
            displayItemList();
            break;
        case 'report':
            setupReportPage();
            break;
        case 'individualReport':
            setupIndividualReportPage();
            break;
    }
}
// --- Dashboard & Navigation Logic ---

function setupDashboardPage() {
    const jobs = getData(STORAGE_KEYS.JOBS);
    const staff = getData(STORAGE_KEYS.STAFF);
    const vehicles = getData(STORAGE_KEYS.VEHICLES);
    const items = getData(STORAGE_KEYS.ITEMS);

    const totalAmount = jobs.reduce((sum, job) => sum + parseFloat(job.amount), 0);

    document.getElementById('totalEntries').textContent = jobs.length;
    document.getElementById('totalAmountStats').textContent = totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    document.getElementById('totalStaff').textContent = staff.length;
    document.getElementById('totalVehicles').textContent = vehicles.length;
}

// --- Lookup and Calculation Functions (Unchanged) ---
let currentJobData = {};

function lookupStaff() {
    const staffId = document.getElementById('staffId').value;
    const staffInfoDiv = document.getElementById('staffInfo');
    const staffList = getData(STORAGE_KEYS.STAFF);
    const staff = staffList.find(s => s.staffId === staffId);

    if (staff) {
        staffInfoDiv.textContent = `${staff.name}, ${staff.designation}`;
        currentJobData.staffName = staff.name;
        currentJobData.designation = staff.designation;
    } else {
        staffInfoDiv.textContent = 'Staff not found.';
        currentJobData.staffName = '';
        currentJobData.designation = '';
    }
}

function lookupVehicle() {
    const vehicleCode = document.getElementById('vehicleCode').value;
    const vehicleRegNoDiv = document.getElementById('vehicleRegNo');
    const vehicleList = getData(STORAGE_KEYS.VEHICLES);
    const vehicle = vehicleList.find(v => v.code === vehicleCode);

    if (vehicle) {
        vehicleRegNoDiv.textContent = vehicle.registrationNo;
        currentJobData.vehicleRegNo = vehicle.registrationNo;
    } else {
        vehicleRegNoDiv.textContent = 'Vehicle not found.';
        currentJobData.vehicleRegNo = '';
    }
}

function lookupItem() {
    const itemCode = document.getElementById('itemCode').value;
    const itemInfoDiv = document.getElementById('itemInfo');
    const itemList = getData(STORAGE_KEYS.ITEMS);
    const item = itemList.find(i => i.code === itemCode);

    if (item) {
        itemInfoDiv.textContent = `${item.name}, Factor: ${item.factor}, Rate: ${item.rate.toFixed(2)}`;
        currentJobData.itemName = item.name;
        currentJobData.factor = item.factor;
        currentJobData.rate = item.rate;
    } else {
        itemInfoDiv.textContent = 'Item not found.';
        currentJobData.itemName = '';
        currentJobData.factor = 0;
        currentJobData.rate = 0;
    }
    calculateAmount();
}

function calculateAmount() {
    const ctnQty = parseFloat(document.getElementById('ctnQty').value) || 0;
    const factor = currentJobData.factor || 0;
    const rate = currentJobData.rate || 0;

    const totalAmount = ctnQty * factor * rate;

    document.getElementById('totalAmount').textContent = totalAmount.toFixed(2);
    currentJobData.totalAmount = totalAmount.toFixed(2);
    currentJobData.ctnQty = ctnQty;
}
function updateDataLists(staffIdListId, vehicleCodeListId, itemCodeListId) {
    const staffList = getData(STORAGE_KEYS.STAFF);
    const vehicleList = getData(STORAGE_KEYS.VEHICLES);
    const itemList = getData(STORAGE_KEYS.ITEMS);

    const staffDatalist = document.getElementById(staffIdListId);
    if(staffDatalist) {
        staffDatalist.innerHTML = staffList.map(s =>
            `<option value="${s.staffId}"> ${s.name} (${s.designation})</option>`
        ).join('');
    }

    const vehicleDatalist = document.getElementById(vehicleCodeListId);
    if(vehicleDatalist) vehicleDatalist.innerHTML = vehicleList.map(v => `<option value="${v.code}">`).join('');

    const itemDatalist = document.getElementById(itemCodeListId);
    if(itemDatalist) itemDatalist.innerHTML = itemList.map(i => `<option value="${i.code}">`).join('');
}


// --- Job Entry Logic ---

function setupJobEntryPage() {
    updateDataLists('staffIdList', 'vehicleCodeList', 'itemCodeList');

    document.getElementById('jobEntryForm').addEventListener('submit', (e) => {
        e.preventDefault();

        // 1. Get logged-in user details (Required for tracking)
        const loggedInUserStr = localStorage.getItem(STORAGE_KEYS.LOGGED_IN_USER);
        if (!loggedInUserStr) {
             document.getElementById('jobEntryMessage').textContent = 'Error: No logged-in user session found. Please log in again.';
             return;
        }
        const loggedInUser = JSON.parse(loggedInUserStr);

        const jobs = getData(STORAGE_KEYS.JOBS);
        const newJobSerial = jobs.length + 1;

        const jobEntry = {
            sl: newJobSerial,
            date: document.getElementById('entryDate').value,
            shift: document.getElementById('shift').value,
            staffId: document.getElementById('staffId').value,
            staffName: currentJobData.staffName,
            designation: currentJobData.designation,
            vehicleCode: document.getElementById('vehicleCode').value,
            vehicleRegNo: currentJobData.vehicleRegNo,
            itemCode: document.getElementById('itemCode').value,
            itemName: currentJobData.itemName,
            ctnQty: currentJobData.ctnQty,
            factor: currentJobData.factor,
            rate: currentJobData.rate,
            amount: currentJobData.totalAmount,
            reason: document.getElementById('reason').value,
            // 2. ADDED FIELDS: Who entered the entry
            enteredByStaffId: loggedInUser.staffId,
            enteredByName: loggedInUser.name
        };

        if (!jobEntry.staffName || !jobEntry.vehicleRegNo || !jobEntry.itemName || jobEntry.amount === '0.00' || jobEntry.ctnQty < 1) {
            document.getElementById('jobEntryMessage').textContent = 'Error: Please check Staff ID, Vehicle Code, Item Code, and QTY fields.';
            return;
        }

        jobs.push(jobEntry);
        saveData(STORAGE_KEYS.JOBS, jobs);

        document.getElementById('jobEntryMessage').textContent = `Success! Job entry #${newJobSerial} saved.`;
        document.getElementById('jobEntryForm').reset();
        document.getElementById('staffInfo').textContent = '';
        document.getElementById('vehicleRegNo').textContent = '';
        document.getElementById('itemInfo').textContent = '';
        document.getElementById('totalAmount').textContent = '0';
        currentJobData = {};
        document.getElementById('entryDate').value = new Date().toISOString().slice(0, 10);
    });
}

function setupOutputPage() {
    document.getElementById('generatePdfBtn').addEventListener('click', () => {
        const jobNo = parseInt(document.getElementById('jobEntryNumber').value);
        const jobs = getData(STORAGE_KEYS.JOBS);
        const job = jobs.find(j => j.sl === jobNo);
        const messageDiv = document.getElementById('pdfMessage');

        if (isNaN(jobNo) || jobNo < 1) {
            messageDiv.textContent = 'Error: Please enter a valid Job Entry Number.';
            return;
        }

        if (!job) {
            messageDiv.textContent = `Error: Job Entry Number ${jobNo} not found.`;
            return;
        }

        const pdfContent = `
            <!DOCTYPE html>
            <html lang="bn">
            <head>
                <meta charset="UTF-8">
                <title>অভিযোগ ফর্ম - SL ${job.sl}</title>
                <style>
                    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; padding: 40px; color: #333; }
                    .header { text-align: center; border-bottom: 2px solid #00796B; padding-bottom: 20px; margin-bottom: 30px; }
                    .header h2 { color: #00796B; margin: 0; font-size: 24px; }
                    .header h3 { margin: 5px 0; color: #555; }
                    .info-table { width: 100%; margin-bottom: 25px; border-collapse: collapse; }
                    .info-table td { padding: 8px 0; }
                    .label { font-weight: bold; color: #555; }
                    .content-box { border: 1px solid #DEE2E6; padding: 25px; border-radius: 8px; background-color: #F8F9FA; min-height: 200px; }
                    .footer-note { margin-top: 30px; font-style: italic; color: #666; font-size: 14px; }
                    .signature-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; text-align: center; margin-top: 100px; }
                    .sig-line { border-top: 1px solid #333; padding-top: 10px; font-weight: bold; font-size: 14px; }
                    @media print {
                        body { padding: 20px; }
                        .content-box { border: none; padding: 0; background: none; }
                    }
                </style>
            </head>
            <body>
                <div class="header">
                    <h2>প্রাণ বিতরণ বিভাগ</h2>
                    <h3>রাজেন্দ্রপুর ডিপো</h3>
                    <h3 style="text-decoration: underline;">অভিযোগ ফর্ম</h3>
                </div>

                <table class="info-table">
                    <tr>
                        <td width="50%"><span class="label">অভিযুক্তের নামঃ</span> ${job.staffName}</td>
                        <td width="50%"><span class="label">স্টাফ আইডিঃ</span> ${job.staffId}</td>
                    </tr>
                    <tr>
                        <td><span class="label">পদবীঃ</span> ${job.designation}</td>
                        <td><span class="label">শিফটঃ</span> ${job.shift}</td>
                    </tr>
                    <tr>
                        <td><span class="label">ঘটনার তারিখঃ</span> ${job.date}</td>
                        <td><span class="label">ক্রমিক নং (SL):</span> ${job.sl}</td>
                    </tr>
                </table>

                <div class="content-box">
                    <p style="font-weight: bold; margin-bottom: 15px;">অভিযোগের বিবরণঃ</p>
                    <p>
                        আপনি <strong>${job.staffName}</strong>, গত <strong>${job.date}</strong> তারিখে <strong>${job.vehicleRegNo}</strong> নং গাড়ি লোড দেওয়ার সময় <strong>${job.itemName}</strong> <strong>${job.ctnQty}</strong> কার্টুন <strong>${job.reason}</strong> করেছেন।
                    </p>

                    <p style="margin-top: 20px;">
                        এতে করে কোম্পানির <strong>${parseFloat(job.amount).toLocaleString()}</strong>/= টাকার আর্থিক ক্ষতি হয়েছে।
                    </p>

                    <p style="margin-top: 20px;">
                        এই অনিয়মের জন্য আপনাকে লিখিতভাবে সতর্ক করা হচ্ছে এবং ভবিষ্যতে এ ধরণের ভুলের পুনরাবৃত্তি না করার জন্য নির্দেশ দেওয়া হলো।
                    </p>
                </div>

                <p class="footer-note">* এটি একটি সিস্টেম জেনারেটেড রিপোর্ট।</p>

                <div class="signature-grid">
                    <div><div class="sig-line">অভিযোগকারীর স্বাক্ষর</div></div>
                    <div><div class="sig-line">অভিযুক্তের স্বাক্ষর</div></div>
                    <div><div class="sig-line">ডি আই সি (DIC)</div></div>
                </div>
            </body>
            </html>
        `;

        const printWindow = window.open('', '_blank');
        printWindow.document.write(pdfContent);
        printWindow.document.close();
        printWindow.print();

        messageDiv.textContent = `PDF for Job Entry #${jobNo} generated in a new window/tab (Use Print/Save as PDF).`;
    });
}

function setupVehicleListPage() {
    const form = document.getElementById('vehicleForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const code = document.getElementById('vehicleCodeAdd').value;
        const registrationNo = document.getElementById('vehicleRegAdd').value;
        const vehicles = getData(STORAGE_KEYS.VEHICLES);

        if (vehicles.some(v => v.code === code)) {
            document.getElementById('vehicleMessage').textContent = 'Error: Vehicle Code already exists.';
            return;
        }

        vehicles.push({ code, registrationNo });
        saveData(STORAGE_KEYS.VEHICLES, vehicles);
        document.getElementById('vehicleMessage').textContent = `Success: Vehicle ${code} added.`;
        form.reset();
        displayVehicleList();
    });
}

function displayVehicleList() {
    const vehicles = getData(STORAGE_KEYS.VEHICLES);
    const tableDiv = document.getElementById('vehicleListTable');
    if (!vehicles.length) {
        tableDiv.innerHTML = '<p>No vehicles added yet.</p>';
        return;
    }

    tableDiv.innerHTML = `
        <h3>Total Vehicles: ${vehicles.length}</h3>
        <table>
            <thead>
                <tr>
                    <th>Code</th>
                    <th>Registration No</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                ${vehicles.map(v => `
                    <tr>
                        <td>${v.code}</td>
                        <td>${v.registrationNo}</td>
                        <td><button onclick="deleteVehicle('${v.code}')">Delete</button></td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function deleteVehicle(code) {
    if (!confirm(`Are you sure you want to delete Vehicle Code ${code}?`)) return;
    let vehicles = getData(STORAGE_KEYS.VEHICLES);
    vehicles = vehicles.filter(v => v.code !== code);
    saveData(STORAGE_KEYS.VEHICLES, vehicles);
    document.getElementById('vehicleMessage').textContent = `Vehicle Code ${code} deleted.`;
    displayVehicleList();
}


function setupStaffListPage() {
    const form = document.getElementById('staffForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const staffId = document.getElementById('staffIdAdd').value;
        const name = document.getElementById('staffNameAdd').value;
        const designation = document.getElementById('staffDesignationAdd').value;
        let staff = getData(STORAGE_KEYS.STAFF);

        if (staff.some(s => s.staffId === staffId)) {
            document.getElementById('staffMessage').textContent = 'Error: Staff ID already exists.';
            return;
        }

        staff.push({ staffId, name, designation });
        saveData(STORAGE_KEYS.STAFF, staff);
        document.getElementById('staffMessage').textContent = `Success: Staff ${name} added.`;
        form.reset();
        displayStaffList();
    });
}

function displayStaffList() {
    const staff = getData(STORAGE_KEYS.STAFF);
    const tableDiv = document.getElementById('staffListTable');
    if (!staff.length) {
        tableDiv.innerHTML = '<p>No staff added yet.</p>';
        return;
    }

    tableDiv.innerHTML = `
        <h3>Total Staff: ${staff.length}</h3>
        <table>
            <thead>
                <tr>
                    <th>Staff ID</th>
                    <th>Name</th>
                    <th>Designation</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                ${staff.map(s => `
                    <tr>
                        <td>${s.staffId}</td>
                        <td>${s.name}</td>
                        <td>${s.designation}</td>
                        <td><button onclick="deleteStaff('${s.staffId}')">Delete/Remove</button></td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function deleteStaff(staffId) {
    if (!confirm(`Are you sure you want to delete Staff ID ${staffId}?`)) return;
    let staff = getData(STORAGE_KEYS.STAFF);
    staff = staff.filter(s => s.staffId !== staffId);
    saveData(STORAGE_KEYS.STAFF, staff);
    document.getElementById('staffMessage').textContent = `Staff ID ${staffId} deleted.`;
    displayStaffList();
}


function setupItemListPage() {
    const form = document.getElementById('itemForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const code = document.getElementById('itemCodeAdd').value;
        const name = document.getElementById('itemNameAdd').value;
        const factor = parseInt(document.getElementById('itemFactorAdd').value);
        const rate = parseFloat(document.getElementById('itemRateAdd').value);
        let items = getData(STORAGE_KEYS.ITEMS);

        if (items.some(i => i.code === code)) {
            document.getElementById('itemMessage').textContent = 'Error: Item Code already exists.';
            return;
        }

        items.push({ code, name, factor, rate });
        saveData(STORAGE_KEYS.ITEMS, items);
        document.getElementById('itemMessage').textContent = `Success: Item ${name} added.`;
        form.reset();
        displayItemList();
    });
}

function displayItemList() {
    const items = getData(STORAGE_KEYS.ITEMS);
    const tableDiv = document.getElementById('itemListTable');
    if (!items.length) {
        tableDiv.innerHTML = '<p>No items added yet.</p>';
        return;
    }

    tableDiv.innerHTML = `
        <h3>Total Items: ${items.length}</h3>
        <table>
            <thead>
                <tr>
                    <th>Code</th>
                    <th>Name</th>
                    <th>Factor (Pcs/CTN)</th>
                    <th>Rate (Per Pcs)</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                ${items.map(i => `
                    <tr>
                        <td>${i.code}</td>
                        <td>${i.name}</td>
                        <td>${i.factor}</td>
                        <td>${i.rate.toFixed(2)}</td>
                        <td><button onclick="deleteItem('${i.code}')">Delete</button></td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function deleteItem(code) {
    if (!confirm(`Are you sure you want to delete Item Code ${code}?`)) return;
    let items = getData(STORAGE_KEYS.ITEMS);
    items = items.filter(i => i.code !== code);
    saveData(STORAGE_KEYS.ITEMS, items);
    document.getElementById('itemMessage').textContent = `Item Code ${code} deleted.`;
    displayItemList();
}


// --- Report Logic ---

function setupReportPage() {
    updateDataLists('staffIdListReport', 'vehicleCodeListReport', null);

    document.getElementById('reportForm').addEventListener('submit', (e) => {
        e.preventDefault();

        const staffId = document.getElementById('reportStaffId').value;
        const vehicleCode = document.getElementById('reportVehicleId').value;
        const reason = document.getElementById('reportReason').value;
        const fromDateStr = document.getElementById('reportFromDate').value;
        const toDateStr = document.getElementById('reportToDate').value;

        let jobs = getData(STORAGE_KEYS.JOBS);

        const filteredJobs = jobs.filter(job => {
            let match = true;

            if (staffId && job.staffId !== staffId.split(' ')[0]) match = false;
            if (vehicleCode && job.vehicleCode !== vehicleCode) match = false;
            if (reason && job.reason !== reason) match = false;

            if (fromDateStr) {
                const jobDate = new Date(job.date);
                const fromDate = new Date(fromDateStr);
                if (jobDate < fromDate) match = false;
            }

            if (toDateStr) {
                const jobDate = new Date(job.date);
                const toDate = new Date(toDateStr);
                let dayAfterToDate = new Date(toDate.getTime());
                dayAfterToDate.setDate(dayAfterToDate.getDate() + 1);

                if (jobDate >= dayAfterToDate) match = false;
            }

            return match;
        });

        if (filteredJobs.length === 0) {
            document.getElementById('reportMessage').textContent = 'No records found matching the criteria.';
            document.getElementById('reportOutput').innerHTML = '';
            return;
        }

        document.getElementById('reportMessage').textContent = `${filteredJobs.length} records found. Downloading...`;

        const headers = [
            'SL', 'Date', 'Shift', 'Staff ID', 'Staff Name', 'Designation', 'Vehicle Code',
            'Vehicle Reg. No', 'Item Code', 'Item Name', 'CTN QTY', 'Factor', 'Rate',
            'Amount', 'Reason', 'Entered By ID', 'Entered By Name'
        ];

        const rows = filteredJobs.map(job => [
            job.sl,
            job.date,
            job.shift,
            job.staffId,
            job.staffName,
            job.designation,
            job.vehicleCode,
            job.vehicleRegNo,
            job.itemCode,
            job.itemName,
            job.ctnQty,
            job.factor,
            job.rate,
            job.amount,
            job.reason,
            job.enteredByStaffId || '',
            job.enteredByName || ''
        ]);

        const csvContent = [
            headers.join(','),
            ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", `Overall_Report_Pran_Vitorn_Division_${new Date().toISOString().slice(0, 10)}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });
}

// --- Individual Report Logic ---
function setupIndividualReportPage() {
    updateDataLists('staffIdListIndividual', null, null);

    // Helper function to get and filter data from the form
    const getFilteredData = () => {
        const fullStaffIdInput = document.getElementById('individualStaffId').value;
        const staffId = fullStaffIdInput.split(' ')[0]; // Extract ID
        const fromDateStr = document.getElementById('individualFromDate').value;
        const toDateStr = document.getElementById('individualToDate').value;
        const messageDiv = document.getElementById('individualReportMessage');

        if (!staffId || !fromDateStr || !toDateStr) {
            messageDiv.textContent = 'Error: Please select a Staff ID, From Date, and To Date.';
            return null;
        }

        let jobs = getData(STORAGE_KEYS.JOBS);
        const filteredJobs = jobs.filter(job => {
            let match = true;
            if (job.staffId !== staffId) match = false;

            const jobDate = new Date(job.date);
            const fromDate = new Date(fromDateStr);
            if (jobDate < fromDate) match = false;

            const toDate = new Date(toDateStr);
            let dayAfterToDate = new Date(toDate.getTime());
            dayAfterToDate.setDate(dayAfterToDate.getDate() + 1);
            if (jobDate >= dayAfterToDate) match = false;

            return match;
        });

        return { filteredJobs, staffId, fromDateStr, toDateStr };
    };

    // "Show Report" button logic
    document.getElementById('showReportBtn').addEventListener('click', () => {
        const reportData = getFilteredData();
        if (!reportData) return;

        const { filteredJobs, staffId } = reportData;
        const outputDiv = document.getElementById('individualReportOutput');
        const messageDiv = document.getElementById('individualReportMessage');

        if (filteredJobs.length === 0) {
            messageDiv.textContent = `No records found for Staff ID ${staffId} in the selected date range.`;
            outputDiv.innerHTML = '';
            return;
        }

        messageDiv.textContent = `${filteredJobs.length} records found.`;

        let totalAmount = filteredJobs.reduce((sum, job) => sum + parseFloat(job.amount), 0);

        // ADDED: 'Entered By' column to the display table
        outputDiv.innerHTML = `
            <h3>Report for Staff ID: ${staffId}</h3>
            <table>
                <thead>
                    <tr>
                        <th>SL</th>
                        <th>Date</th>
                        <th>Shift</th>
                        <th>Item Name</th>
                        <th>CTN QTY</th>
                        <th>Amount</th>
                        <th>Reason</th>
                        <th>Entered By Name</th>
                    </tr>
                </thead>
                <tbody>
                    ${filteredJobs.map(job => `
                        <tr>
                            <td>${job.sl}</td>
                            <td>${job.date}</td>
                            <td>${job.shift}</td>
                            <td>${job.itemName}</td>
                            <td>${job.ctnQty}</td>
                            <td>${parseFloat(job.amount).toFixed(2)}</td>
                            <td>${job.reason}</td>
                            <td>${job.enteredByName || 'N/A'}</td>
                        </tr>
                    `).join('')}
                </tbody>
                <tfoot>
                    <tr>
                        <td colspan="5" style="text-align: right; font-weight: bold;">Total Amount:</td>
                        <td style="font-weight: bold;">${totalAmount.toFixed(2)}</td>
                        <td colspan="2"></td>
                    </tr>
                </tfoot>
            </table>
        `;
    });

    // "Export to Excel" button logic
    document.getElementById('exportExcelBtn').addEventListener('click', () => {
        const reportData = getFilteredData();
        if (!reportData) return;

        const { filteredJobs, staffId, fromDateStr, toDateStr } = reportData;
        const messageDiv = document.getElementById('individualReportMessage');

        if (filteredJobs.length === 0) {
            messageDiv.textContent = `No records to export for Staff ID ${staffId}.`;
            return;
        }

        const staffInfo = getData(STORAGE_KEYS.STAFF).find(s => s.staffId === staffId);
        const staffName = staffInfo ? staffInfo.name : 'Unknown';
        messageDiv.textContent = `Exporting ${filteredJobs.length} records for ${staffName}...`;

        // ADDED: 'Entered By' fields to headers
        const headers = [
            'SL', 'Date', 'Shift', 'Staff ID', 'Staff Name', 'Designation', 'Vehicle Code',
            'Vehicle Reg. No', 'Item Code', 'Item Name', 'CTN QTY', 'Factor', 'Rate',
            'Amount', 'Reason', 'Entered By ID', 'Entered By Name'
        ];

        // ADDED: 'Entered By' fields to rows
        const rows = filteredJobs.map(job => [
            job.sl, job.date, job.shift, job.staffId, job.staffName, job.designation,
            job.vehicleCode, job.vehicleRegNo, job.itemCode, job.itemName,
            job.ctnQty, job.factor, job.rate, job.amount, job.reason,
            job.enteredByStaffId || '',
            job.enteredByName || ''
        ]);

        const csvContent = [
            headers.join(','),
            ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", `Individual_Report_${staffId}_${fromDateStr}_to_${toDateStr}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        messageDiv.textContent = `Download complete for ${staffName}.`;
    });
}
// ... PAGES object below ...
const PAGES = {
    dashboard: `
        <h2><i class="fas fa-th-large"></i> Dashboard Summary</h2>
        <div class="dashboard-grid">
            <div class="stat-card">
                <span class="label">Total Job Entries</span>
                <span class="value" id="totalEntries">0</span>
            </div>
            <div class="stat-card">
                <span class="label">Total Loss (BDT)</span>
                <span class="value" id="totalAmountStats">0.00</span>
            </div>
            <div class="stat-card">
                <span class="label">Registered Staff</span>
                <span class="value" id="totalStaff">0</span>
            </div>
            <div class="stat-card">
                <span class="label">Registered Vehicles</span>
                <span class="value" id="totalVehicles">0</span>
            </div>
        </div>

        <div class="grid-container" style="display: block;">
            <h3>Quick Actions</h3>
            <div style="display: flex; gap: 15px; margin-top: 15px;">
                <button onclick="loadPage('jobEntry')"><i class="fas fa-plus-circle"></i> New Job Entry</button>
                <button onclick="loadPage('report')"><i class="fas fa-chart-bar"></i> Overall Report</button>
                <button onclick="loadPage('output')"><i class="fas fa-file-pdf"></i> Generate PDF</button>
            </div>
        </div>
    `,
    jobEntry: `
        <h2><i class="fas fa-plus-circle"></i> 1. Job Entry</h2>
        <form id="jobEntryForm">
            <div class="grid-container">
                <div class="form-group">
                    <label for="entryDate">Date:</label>
                    <input type="date" id="entryDate" required value="${new Date().toISOString().slice(0, 10)}">
                </div>
                <div class="form-group">
                    <label for="shift">Shift (A, B, C, G):</label>
                    <select id="shift" required>
                        <option value="">Select Shift</option>
                        <option value="A">A</option>
                        <option value="B">B</option>
                        <option value="C">C</option>
                        <option value="G">G</option>
                    </select>
                </div>

                <div class="form-group">
                    <label for="staffId">Staff ID:</label>
                    <input type="text" id="staffId" list="staffIdList" required oninput="lookupStaff()">
                    <datalist id="staffIdList"></datalist>
                </div>
                <div class="form-group">
                    <label>Staff Name & Designation:</label>
                    <div id="staffInfo" class="info-display"></div>
                </div>

                <div class="form-group">
                    <label for="vehicleCode">Vehicle Code:</label>
                    <input type="text" id="vehicleCode" list="vehicleCodeList" required oninput="lookupVehicle()">
                    <datalist id="vehicleCodeList"></datalist>
                </div>
                <div class="form-group">
                    <label>Vehicle Reg. No:</label>
                    <div id="vehicleRegNo" class="info-display"></div>
                </div>

                <div class="form-group">
                    <label for="itemCode">Item Code:</label>
                    <input type="text" id="itemCode" list="itemCodeList" required oninput="lookupItem()">
                    <datalist id="itemCodeList"></datalist>
                </div>
                <div class="form-group">
                    <label>Item Name, Factor, Rate:</label>
                    <div id="itemInfo" class="info-display"></div>
                </div>

                <div class="form-group">
                    <label for="ctnQty">CTN QTY:</label>
                    <input type="number" id="ctnQty" required min="1" oninput="calculateAmount()">
                </div>
                <div class="form-group">
                    <label>Total Amount (BDT):</label>
                    <div id="totalAmount" class="info-display">0</div>
                </div>

                <div class="form-group">
                    <label for="reason">Reason:</label>
                    <select id="reason" required>
                        <option value="">Select Reason</option>
                        ${REASONS.map(r => `<option value="${r}">${r}</option>`).join('')}
                    </select>
                </div>
            </div>
            <button type="submit" style="margin-top: 20px;">Save Job Entry</button>
            <p id="jobEntryMessage" style="margin-top: 10px;"></p>
        </form>
    `,
    output: `
        <h2><i class="fas fa-file-pdf"></i> 2. Output (Generate PDF)</h2>
        <div class="grid-container" style="grid-template-columns: 1fr auto; align-items: flex-end;">
            <div class="form-group">
                <label for="jobEntryNumber">Job Entry Number:</label>
                <input type="number" id="jobEntryNumber" min="1" required placeholder="Enter SL Number">
            </div>
            <button id="generatePdfBtn"><i class="fas fa-file-export"></i> Generate PDF</button>
        </div>
        <p id="pdfMessage" style="margin-top: 10px;"></p>
    `,
    vehicleList: `
        <h2><i class="fas fa-truck"></i> 3. Vehicle List</h2>
        <form id="vehicleForm">
            <div class="grid-container">
                <div class="form-group">
                    <label for="vehicleCodeAdd">Vehicle Code:</label>
                    <input type="text" id="vehicleCodeAdd" required>
                </div>
                <div class="form-group">
                    <label for="vehicleRegAdd">Full Registration No:</label>
                    <input type="text" id="vehicleRegAdd" required>
                </div>
            </div>
            <button type="submit" style="margin-top: 10px;">Save Vehicle</button>
            <button type="button" onclick="displayVehicleList()" style="margin-top: 10px;">Check Total Vehicles</button>
            <p id="vehicleMessage" style="margin-top: 10px;"></p>
        </form>
        <div id="vehicleListTable" style="margin-top: 20px;"></div>
    `,
    staffList: `
        <h2><i class="fas fa-users"></i> 4. Staff List</h2>
        <form id="staffForm">
            <div class="grid-container">
                <div class="form-group">
                    <label for="staffIdAdd">Staff ID:</label>
                    <input type="text" id="staffIdAdd" required>
                </div>
                <div class="form-group">
                    <label for="staffNameAdd">Name:</label>
                    <input type="text" id="staffNameAdd" required>
                </div>
                <div class="form-group">
                    <label for="staffDesignationAdd">Designation:</label>
                    <input type="text" id="staffDesignationAdd" required>
                </div>
            </div>
            <button type="submit" style="margin-top: 10px;">Save Staff</button>
            <button type="button" onclick="displayStaffList()" style="margin-top: 10px;">Check Total Staff</button>
            <p id="staffMessage" style="margin-top: 10px;"></p>
        </form>
        <div id="staffListTable" style="margin-top: 20px;"></div>
    `,
    itemList: `
        <h2><i class="fas fa-box"></i> 5. Item List</h2>
        <form id="itemForm">
            <div class="grid-container">
                <div class="form-group">
                    <label for="itemCodeAdd">Item Code:</label>
                    <input type="text" id="itemCodeAdd" required>
                </div>
                <div class="form-group">
                    <label for="itemNameAdd">Name:</label>
                    <input type="text" id="itemNameAdd" required>
                </div>
                <div class="form-group">
                    <label for="itemFactorAdd">Factor (Pcs/CTN):</label>
                    <input type="number" id="itemFactorAdd" min="1" required>
                </div>
                <div class="form-group">
                    <label for="itemRateAdd">Rate (Per Pcs):</label>
                    <input type="number" id="itemRateAdd" step="0.01" min="0" required>
                </div>
            </div>
            <button type="submit" style="margin-top: 10px;">Save Item</button>
            <button type="button" onclick="displayItemList()" style="margin-top: 10px;">Check Total Items</button>
            <p id="itemMessage" style="margin-top: 10px;"></p>
        </form>
        <div id="itemListTable" style="margin-top: 20px;"></div>
    `,
    report: `
        <h2><i class="fas fa-chart-bar"></i> 6. Report (Overall)</h2>
        <form id="reportForm">
            <div class="grid-container">
                <div class="form-group">
                    <label for="reportStaffId">Staff ID:</label>
                    <input type="text" id="reportStaffId" list="staffIdListReport">
                    <datalist id="staffIdListReport"></datalist>
                </div>
                <div class="form-group">
                    <label for="reportVehicleId">Vehicle ID (Code):</label>
                    <input type="text" id="reportVehicleId" list="vehicleCodeListReport">
                    <datalist id="vehicleCodeListReport"></datalist>
                </div>
                <div class="form-group">
                    <label for="reportReason">Reason:</label>
                    <select id="reportReason">
                        <option value="">Select Reason</option>
                        ${REASONS.map(r => `<option value="${r}">${r}</option>`).join('')}
                    </select>
                </div>
                <div class="form-group">
                    <label for="reportFromDate">From Date:</label>
                    <input type="date" id="reportFromDate">
                </div>
                <div class="form-group">
                    <label for="reportToDate">To Date:</label>
                    <input type="date" id="reportToDate">
                </div>
            </div>
            <button type="submit" style="margin-top: 20px;">Get Report (Download Excel)</button>
            <p id="reportMessage" style="margin-top: 10px;"></p>
        </form>
        <div id="reportOutput" style="margin-top: 20px;"></div>
    `,
    individualReport: `
        <h2><i class="fas fa-user-chart"></i> 7. Individual Report</h2>
        <form id="individualReportForm">
            <div class="grid-container" style="grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));">
                <div class="form-group">
                    <label for="individualStaffId">Staff ID / Name:</label>
                    <input type="text" id="individualStaffId" list="staffIdListIndividual" required>
                    <datalist id="staffIdListIndividual"></datalist>
                </div>
                <div class="form-group">
                    <label for="individualFromDate">From Date:</label>
                    <input type="date" id="individualFromDate" required>
                </div>
                <div class="form-group">
                    <label for="individualToDate">To Date:</label>
                    <input type="date" id="individualToDate" required>
                </div>
            </div>
            <button type="button" id="showReportBtn" style="margin-top: 20px;">Show Report</button>
            <button type="button" id="exportExcelBtn" style="margin-top: 20px; margin-left: 10px;">Export to Excel</button>
            <p id="individualReportMessage" style="margin-top: 10px;"></p>
        </form>
        <div id="individualReportOutput" style="margin-top: 20px;"></div>
    `
};

// CRITICAL: Attach global functions to window so they can be called from HTML onclick attributes
// (e.g., in staffList or jobEntry page template).
window.deleteVehicle = deleteVehicle;
window.displayVehicleList = displayVehicleList;
window.deleteStaff = deleteStaff;
window.displayStaffList = displayStaffList;
window.deleteItem = deleteItem;
window.displayItemList = displayItemList;
window.lookupStaff = lookupStaff;
window.lookupVehicle = lookupVehicle;
window.lookupItem = lookupItem;
window.calculateAmount = calculateAmount;