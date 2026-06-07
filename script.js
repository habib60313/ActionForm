// script.js
import {
    initializeLocalStorage,
    REASONS,
    STORAGE_KEYS,
    USER_CREDENTIALS,
    DATA_05TON_OUT_DHAKA,
    DATA_SMALL_VEHICLE_DHAKA,
    DATA_BIG_VEHICLE_DHAKA,
    DATA_GROUP_TRANSPORT
} from './data.js';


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
        
        loadPage('jobEntry');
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
            
            loadPage('jobEntry');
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
            menuItems.forEach(i => i.classList.remove('active'));
            e.target.classList.add('active');
            const page = e.target.getAttribute('data-page');
            loadPage(page);
        });
    });
}

function loadPage(pageName) {
    const container = document.getElementById('page-container');
    container.innerHTML = PAGES[pageName];

    // Initialize specific page logic
    switch(pageName) {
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
        case 'allowanceCalculator':
            setupAllowanceCalculatorPage();
            break;
    }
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
                    body { font-family: 'Arial', sans-serif; line-height: 1.5; padding: 30px; }
                    .header { text-align: center; margin-bottom: 30px; }
                    .info-line { margin-bottom: 15px; display: block; }
                    .info-section { margin-top: 20px; border-top: 1px solid #ccc; padding-top: 10px; }
                    .signature-grid { display: grid; grid-template-columns: repeat(3, 1fr); text-align: center; margin-top: 80px; }
                </style>
            </head>
            <body>
                <div class="header">
                    <h2>প্রাণ বিতরণ বিভাগ - রাজেন্দ্রপুর ডিপো</h2> <h3>অভিযোগ ফর্ম</h3>
                </div>

                <p class="info-line">অভিযুক্তের নামঃ **${job.staffName}**; অভিযুক্তের স্টাফ আইডিঃ **${job.staffId}**; পদবীঃ **${job.designation}**</p>
                
                <p class="info-line">ঘটনার তারিখঃ **${job.date}**; শিফটঃ **${job.shift}**</p>
                
                <div class="info-section">
                    <p style="font-weight: bold;">অভিযোগের বিবরনঃ</p>
                    <p>
                        "আপনি **${job.staffName}** গত **${job.date}** তারিখে **${job.vehicleRegNo}** গাড়ি লোড দেওয়ার সময় **${job.itemName}** **${job.ctnQty}** কার্টুন **${job.reason}** করেন।“
                    </p>

                    <p style="margin-top: 20px;">
                        এতে করে কোম্পানির **${job.amount}**/= টাকার ক্ষতি হয়। 
                    </p>

                    <p style="margin-top: 20px;">
                        এই মর্মে আপনাকে লিখিত ভাবে সতর্ক করা হল।
                    </p>
                </div>
                
                <div class="signature-grid">
                    <div>অভিযোগকারীর স্বাক্ষর</div>
                    <div>অভিযুক্তের স্বাক্ষর</div>
                    <div>ডি আই সি</div>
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

// --- Allowance Calculation Logic ---

function getRateForStep(km, dataTable) {
    let rate = dataTable[0];
    for (const entry of dataTable) {
        if (km >= entry.km) {
            rate = entry;
        } else {
            break;
        }
    }
    return rate;
}

function getRateForRange(km, dataTable) {
    for (const entry of dataTable) {
        if (km <= entry.max) {
            return entry;
        }
    }
    return dataTable[dataTable.length - 1];
}

function calculate05Ton(runKm, partyQty) {
    const numTrips = parseInt(document.getElementById('numTrips').value) || 1;
    const freshChallan = document.getElementById('freshChallan').checked;
    const is10Ton = document.getElementById('is10Ton').checked;
    const effectiveKm = runKm / 2;
    const baseRate = getRateForStep(effectiveKm, DATA_05TON_OUT_DHAKA);
    let driver = baseRate.driver;
    let helper = baseRate.helper;

    if (numTrips >= 2) {
        driver += 48;
        helper += 32;
    }

    if (partyQty > 3) {
        driver += (partyQty - 3) * 20;
        helper += (partyQty - 3) * 14;
    }

    if (partyQty > 2 && freshChallan) {
        helper += 30;
    }

    if (is10Ton) {
        helper += 75;
    }

    return [driver, helper];
}

function calculateSmallVehicle(runKm, partyQty) {
    const numTrips = parseInt(document.getElementById('smallNumTrips').value) || 1;
    const location = document.querySelector('input[name="location"]:checked').value;
    const freshChallan = document.getElementById('freshChallan').checked;
    const effectiveKm = runKm / 2;
    const baseRate = getRateForRange(effectiveKm, DATA_SMALL_VEHICLE_DHAKA);
    let driver = (location === 'in') ? baseRate.in_d : baseRate.out_d;
    let helper = (location === 'in') ? baseRate.in_h : baseRate.out_h;

    if (numTrips === 2) {
        driver += 24;
        helper += 16;
    } else if (numTrips >= 3) {
        driver += 48;
        helper += 32;
    }

    if (partyQty > 2) {
        driver += (partyQty - 2) * 20;
        helper += (partyQty - 2) * 14;
    }

    if (partyQty > 2 && freshChallan) {
        helper += 30;
    }

    return [driver, helper];
}

function calculateBigVehicle(runKm, partyQty) {
    const numTrips = parseInt(document.getElementById('numTrips').value) || 1;
    const location = document.querySelector('input[name="location"]:checked').value;
    const freshChallan = document.getElementById('freshChallan').checked;
    const is10Ton = document.getElementById('is10Ton').checked;
    const effectiveKm = runKm / 2;
    const baseRate = getRateForRange(effectiveKm, DATA_BIG_VEHICLE_DHAKA);
    let driver = (location === 'in') ? baseRate.in_d : baseRate.out_d;
    let helper = (location === 'in') ? baseRate.in_h : baseRate.out_h;

    if (numTrips >= 2) {
        driver += 48;
        helper += 32;
    }

    if (partyQty > 3) {
        driver += (partyQty - 3) * 20;
        helper += (partyQty - 3) * 14;
    }

    if (partyQty > 2 && freshChallan) {
        helper += 30;
    }

    if (is10Ton) {
        helper += 75;
    }

    return [driver, helper];
}

function calculateGroupTransport(runKm) {
    const haltOption = document.getElementById('haltOption').value;
    const isEmpty = document.getElementById('isEmpty').checked;
    const noHelper = document.getElementById('noHelper').checked;
    const isTrailer = document.getElementById('isTrailer').checked;
    const baseRate = getRateForRange(runKm, DATA_GROUP_TRANSPORT);
    let driver = baseRate.driver;
    let helper = baseRate.helper;

    switch (haltOption) {
        case 'depot_24':
            driver += 300;
            helper += 200;
            break;
        case 'depot_12':
            driver += 200;
            helper += 100;
            break;
        case 'land_port_24':
            driver += 300;
            helper += 250;
            break;
        case 'land_port_12':
            driver += 200;
            helper += 100;
            break;
        case 'sea_port_24':
            driver += 300;
            helper += 200;
            break;
        case 'sea_port_12':
            driver += 200;
            helper += 100;
            break;
    }

    if (isTrailer) {
        driver *= 1.5;
        helper *= 1.5;
    } else if (isEmpty) {
        driver *= 0.8;
        helper *= 0.8;
    }

    if (noHelper) {
        helper *= 0.5;
    }

    return [driver, helper];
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
    jobEntry: `
        <h2>1. Job Entry</h2>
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
        <h2>2. Output (Generate PDF)</h2>
        <p>Input Job Entry Number to generate the PDF output form.</p>
        <div class="grid-container" style="grid-template-columns: 1fr auto;">
            <div class="form-group">
                <label for="jobEntryNumber">Job Entry Number:</label>
                <input type="number" id="jobEntryNumber" min="1" required>
            </div>
            <button id="generatePdfBtn" style="align-self: flex-end;">Generate PDF</button>
        </div>
        <p id="pdfMessage" style="margin-top: 10px;"></p>
    `,
    vehicleList: `
        <h2>3. Vehicle List</h2>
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
        <h2>4. Staff List</h2>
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
        <h2>5. Item List</h2>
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
        <h2>6. Report (Overall)</h2>
        <p>Search Criteria:</p>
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
        <h2>7. Individual Report</h2>
        <p>Select Staff and Date Range for an individual performance report.</p>
        <form id="individualReportForm">
            <div class="grid-container" style="grid-template-columns: 1fr 1fr 1fr;">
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
    `,
    allowanceCalculator: `
        <div class="calculator-container">
            <div class="calculator-panel">
                <div class="pran-logo">
                    <h2>PRAN <span>DISTRIBUTION</span></h2>
                </div>
                <h1><i class="fas fa-calculator"></i> Allowance Calculator</h1>
                <form id="allowanceForm">
                    <div class="form-group">
                        <label for="vehicleCategory"><i class="fas fa-truck"></i> Vehicle Category</label>
                        <select id="vehicleCategory" name="vehicleCategory">
                            <option value="">-- Please choose an option --</option>
                            <option value="05_ton_out_dhaka">05 Ton Out Dhaka</option>
                            <option value="small_vehicle_dhaka">Small Vehicle Dhaka (&lt; 03 Ton)</option>
                            <option value="big_vehicle_dhaka">Big Vehicle Dhaka (03-05 Ton)</option>
                            <option value="group_transport">Group Transport</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label for="runKm"><i class="fas fa-road"></i> Enter Run KM</label>
                        <input type="number" id="runKm" name="runKm" placeholder="e.g., 18" min="0" required>
                    </div>

                    <div class="form-group" id="partyQtyGroup">
                        <label for="partyQty"><i class="fas fa-users"></i> Enter Party QTY</label>
                        <input type="number" id="partyQty" name="partyQty" placeholder="e.g., 4" min="0" value="1">
                    </div>

                    <div id="conditionalOptions">
                        <div id="sharedTripOptions" class="form-group">
                            <label for="numTrips"><i class="fas fa-route"></i> Number of Trips</label>
                            <input type="number" id="numTrips" name="numTrips" value="1" min="1">
                        </div>
                        <div id="smallVehicleTripOptions" class="form-group">
                            <label for="smallNumTrips"><i class="fas fa-route"></i> Number of Trips</label>
                            <input type="number" id="smallNumTrips" name="smallNumTrips" value="1" min="1">
                        </div>
                        <div id="locationOptions" class="form-group radio-group">
                            <label><i class="fas fa-map-marker-alt"></i> Location:</label><br>
                            <input type="radio" id="inDhaka" name="location" value="in" checked>
                            <label for="inDhaka"><i class="fas fa-city"></i> Inside Dhaka</label>
                            <input type="radio" id="outDhaka" name="location" value="out">
                            <label for="outDhaka"><i class="fas fa-mountain"></i> Outside Dhaka</label>
                        </div>
                        <div id="sharedCheckboxes" class="form-group checkbox-group">
                            <input type="checkbox" id="freshChallan" name="freshChallan">
                            <label for="freshChallan"><i class="fas fa-file-invoice"></i> Helper brought fresh challan?</label><br>
                            <input type="checkbox" id="is10Ton" name="is10Ton" style="margin-top: 10px;">
                            <label for="is10Ton"><i class="fas fa-weight-hanging"></i> Is the vehicle 10 Ton?</label>
                        </div>
                        <div id="groupTransportOptions">
                            <div class="form-group">
                                <label for="haltOption"><i class="fas fa-pause-circle"></i> Compulsory Halt</label>
                                <select id="haltOption" name="haltOption">
                                    <option value="none">None</option>
                                    <option value="depot_24">Depot / Factory (24 hrs)</option>
                                    <option value="depot_12">Depot / Factory (12 hrs)</option>
                                    <option value="land_port_24">Land Port (24 hrs)</option>
                                    <option value="land_port_12">Land Port (12 hrs)</option>
                                    <option value="sea_port_24">Sea Port (24 hrs)</option>
                                    <option value="sea_port_12">Sea Port (12 hrs)</option>
                                </select>
                            </div>
                            <div class="form-group checkbox-group">
                                <div>
                                    <input type="checkbox" id="isTrailer" name="isTrailer">
                                    <label for="isTrailer"><i class="fas fa-trailer"></i> Is it a Trailer?</label>
                                    <small>Gets 150% allowance for both load & empty.</small>
                                </div>
                                <div style="margin-top: 12px;">
                                    <input type="checkbox" id="isEmpty" name="isEmpty">
                                    <label for="isEmpty"><i class="fas fa-truck-moving"></i> Empty vehicle movement?</label>
                                    <small>Applies 80% allowance (not for Trailers).</small>
                                </div>
                                <div style="margin-top: 12px;">
                                    <input type="checkbox" id="noHelper" name="noHelper">
                                    <label for="noHelper"><i class="fas fa-user-minus"></i> Drive without helper?</label>
                                </div>
                            </div>
                        </div>
                    </div>

                    <button type="submit"><i class="fas fa-calculator"></i> Calculate Allowance</button>
                </form>
            </div>
            <div class="results-panel hidden" id="results">
                <div class="results-content">
                    <h2><i class="fas fa-chart-line"></i> Calculated Allowance</h2>
                    <div class="result-item">
                        <i class="fas fa-user-tie"></i> Driver Allowance
                        <span id="driverResult">Tk 0.00</span>
                    </div>
                    <div class="result-item">
                        <i class="fas fa-user"></i> Helper Allowance
                        <span id="helperResult">Tk 0.00</span>
                        <small id="helperNote" style="display: none;">(50% allowance for driving without helper)</small>
                    </div>
                </div>
            </div>
        </div>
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
// --- Allowance Calculator Page Setup ---

function setupAllowanceCalculatorPage() {
    const categorySelect = document.getElementById('vehicleCategory');
    const conditionalOptions = document.getElementById('conditionalOptions');
    const form = document.getElementById('allowanceForm');
    const elements = {
        sharedTripOptions: document.getElementById('sharedTripOptions'),
        smallVehicleTripOptions: document.getElementById('smallVehicleTripOptions'),
        locationOptions: document.getElementById('locationOptions'),
        sharedCheckboxes: document.getElementById('sharedCheckboxes'),
        groupTransportOptions: document.getElementById('groupTransportOptions'),
        partyQtyGroup: document.getElementById('partyQtyGroup')
    };

    const hideAllOptions = () => {
        Object.values(elements).forEach(el => {
            if (el && el !== elements.partyQtyGroup) el.style.display = 'none';
        });
        if (elements.partyQtyGroup) elements.partyQtyGroup.style.display = 'block';
    };

    hideAllOptions();

    categorySelect.addEventListener('change', e => {
        const category = e.target.value;
        hideAllOptions();

        if (!category) {
            conditionalOptions.classList.remove('visible');
            return;
        }

        conditionalOptions.classList.add('visible');

        if (category === '05_ton_out_dhaka') {
            elements.sharedTripOptions.style.display = 'block';
            elements.sharedCheckboxes.style.display = 'block';
        } else if (category === 'small_vehicle_dhaka') {
            elements.smallVehicleTripOptions.style.display = 'block';
            elements.locationOptions.style.display = 'block';
            elements.sharedCheckboxes.style.display = 'block';
        } else if (category === 'big_vehicle_dhaka') {
            elements.sharedTripOptions.style.display = 'block';
            elements.locationOptions.style.display = 'block';
            elements.sharedCheckboxes.style.display = 'block';
        } else if (category === 'group_transport') {
            elements.groupTransportOptions.style.display = 'block';
            elements.partyQtyGroup.style.display = 'none';
        }
        performCalculation();
    });

    const performCalculation = () => {
        const category = categorySelect.value;
        if (!category) return;

        const runKmInput = document.getElementById('runKm');
        const partyQtyInput = document.getElementById('partyQty');

        let runKm = parseFloat(runKmInput.value);
        let partyQty = parseInt(partyQtyInput.value) || 1;

        // Validation: clamp to 0
        if (isNaN(runKm) || runKm < 0) runKm = 0;
        if (isNaN(partyQty) || partyQty < 0) partyQty = 0;

        let driverAllowance = 0;
        let helperAllowance = 0;

        switch (category) {
            case '05_ton_out_dhaka':
                [driverAllowance, helperAllowance] = calculate05Ton(runKm, partyQty);
                break;
            case 'small_vehicle_dhaka':
                [driverAllowance, helperAllowance] = calculateSmallVehicle(runKm, partyQty);
                break;
            case 'big_vehicle_dhaka':
                [driverAllowance, helperAllowance] = calculateBigVehicle(runKm, partyQty);
                break;
            case 'group_transport':
                [driverAllowance, helperAllowance] = calculateGroupTransport(runKm);
                break;
        }

        document.getElementById('driverResult').textContent = `Tk ${driverAllowance.toFixed(2)}`;
        document.getElementById('helperResult').textContent = `Tk ${helperAllowance.toFixed(2)}`;

        const noHelperChecked = document.getElementById('noHelper').checked;
        const helperNote = document.getElementById('helperNote');
        if (category === 'group_transport' && noHelperChecked) {
            helperNote.style.display = 'block';
        } else {
            helperNote.style.display = 'none';
        }

        document.getElementById('results').classList.remove('hidden');
    };

    // Attach real-time listeners
    form.addEventListener('input', performCalculation);
    form.addEventListener('submit', e => {
        e.preventDefault();
        performCalculation();
    });
}
