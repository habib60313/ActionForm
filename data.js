// data.js

// --- Data Keys ---
export const STORAGE_KEYS = {
    JOBS: 'pranApp_jobs',
    STAFF: 'pranApp_staff',
    VEHICLES: 'pranApp_vehicles',
    ITEMS: 'pranApp_items',
    // NEW KEY FOR LOGGED IN USER
    LOGGED_IN_USER: 'pranApp_loggedInUser' 
};

// --- User Credentials for Login ---
export const USER_CREDENTIALS = [
    // NEW ADMIN USER AS REQUESTED
    { staffId: 'admin', password: '1234', name: 'System Admin', designation: 'Administrator' },
    { staffId: '119299', password: 'Mannan', name: 'Md. Abdul Mannan', designation: 'Assistant Manager' },
    { staffId: '106668', password: 'Shamim', name: 'Md. Shamim P.K', designation: 'Sub Assistant Manager' },
    { staffId: '109186', password: 'Shibli', name: 'Md. Shibli Sadeek', designation: 'Deputy Manager' }
];

// --- Reason List
export const REASONS = [
    'Alter Delivery',
    'Excess Delivery',
    'Short Delivery',
    'Damaged Goods',
    'Other',
];

// Utility functions (for use within this file)
function getData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}
function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// Main function to initialize Local Storage (Exported for script.js)
export function initializeLocalStorage() {
    
    // Set a default user for the mock job entry (using the new admin)
    const defaultUser = USER_CREDENTIALS[0] || { staffId: '000000', name: 'System Admin' };
    
    if (!localStorage.getItem(STORAGE_KEYS.JOBS)) {
        const mockJob = {
            sl: 1,
            date: new Date().toISOString().slice(0, 10),
            shift: 'A',
            staffId: '60313',
            staffName: 'Md.Habibullah Habib',
            designation: 'Sub Assistant Manager',
            vehicleCode: '1124',
            vehicleRegNo: 'DHAKA METRO-AU-13-1124',
            itemCode: '47501', 
            itemName: 'STAYSAFE Belt Type Napkin_10PcsX24',
            ctnQty: 5,
            factor: 24,
            rate: 52.85,
            amount: (5 * 24 * 52.85).toFixed(2), 
            reason: 'Excess Delivery',
            // ADDED: Default entered by info
            enteredByStaffId: defaultUser.staffId,
            enteredByName: defaultUser.name
        };
        localStorage.setItem(STORAGE_KEYS.JOBS, JSON.stringify([mockJob]));
    }
    
    // Initialize staff, vehicles, and items if empty (to keep user-added data)
    saveData(STORAGE_KEYS.STAFF, [
    { staffId: '60313', name: 'Md.Habibullah Habib', designation: 'Sub Assistant Manager' },
    { staffId: '106668', name: 'Md. Shamim P.K', designation: 'Sub Assistant Manager' },
    { staffId: '106788', name: 'Md. Moshiur Rahman', designation: 'Junior Executive' },
    { staffId: '109186', name: 'Md. Shibli Sadeek', designation: 'Deputy Manager' },
    { staffId: '116558', name: 'Md. Rasheduzzaman Ripon', designation: 'Junior Executive' },
    { staffId: '118143', name: 'Mominur Rahman', designation: 'Junior Executive' },
    { staffId: '119299', name: 'Md. Abdul Mannan', designation: 'Assistant Manager' },
    { staffId: '181390', name: 'Md. Nirob', designation: 'Junior Executive' },
    { staffId: '201293', name: 'Md. Razib Sarder', designation: 'Sub Assistant Manager' },
    { staffId: '282003', name: 'Md. Mahbur Rahman', designation: 'Store Assistant' },
    { staffId: '305965', name: 'Monir Hossain Piare', designation: 'Shipping Assistant' },
    { staffId: '328804', name: 'Md. Ashrafuzzaman', designation: 'Shipping Assistant' },
    { staffId: '456239', name: 'Md. Mozammel Hossain', designation: 'Shipping Assistant' },
    { staffId: '486109', name: 'Yeasin Arafat', designation: 'Shipping Assistant' },
    { staffId: '521672', name: 'Sudipta Kuamr Das', designation: 'Trainee Executive' },
    { staffId: 'P0002013', name: 'Md. Minhajul Islam', designation: 'Junior Executive' },
    { staffId: 'P0002933', name: 'MD. Abu Anser', designation: 'Store Boy' },
    { staffId: 'P0003171', name: 'Habibur Rahman', designation: 'Shipping Assistant' },
    { staffId: 'P0003853', name: 'Habibur Rahman', designation: 'Shipping Assistant' },
    { staffId: 'P0005263', name: 'Taohidul Korim', designation: 'Store Boy' },
    { staffId: 'P0006273', name: 'Md. Manna', designation: 'Store Boy' },
    { staffId: 'P0006372', name: 'Md. Masud Rana', designation: 'Store Boy' },
    { staffId: 'P0006907', name: 'Md Rajib', designation: 'Store Boy' },
    { staffId: 'P0007002', name: 'Azizur Rahman', designation: 'Store Boy' },
    { staffId: 'P0007264', name: 'Md. Jahid Hasan', designation: 'Store DM' }
    ]); 
    saveData(STORAGE_KEYS.VEHICLES, [
        { code: '1124', registrationNo: 'DHAKA METRO-AU-13-1124' },
        { code: '1503', registrationNo: 'DHAKA METRO-AU-14-1503' },
        { code: '6093', registrationNo: 'DHAKA METRO-AU-11-6093' },
        { code: '1418', registrationNo: 'DHAKA METRO-AU-14-1418' },
        { code: '1182', registrationNo: 'DHAKA METRO-AU-13-1182' },
        { code: '6012', registrationNo: 'DHAKA METRO-AU-11-6012' },
        { code: '1139', registrationNo: 'DHAKA METRO-AU-13-1139' },
        { code: '3439', registrationNo: 'DHAKA METRO-U-12-3439' },
        { code: '341', registrationNo: 'DHAKA METRO-U-12-0341' },
        { code: '342', registrationNo: 'DHAKA METRO-U-12-0342' },
        { code: '1866', registrationNo: 'DHAKA METRO-U-14-1866' },
        { code: '3440', registrationNo: 'DHAKA METRO-U-12-3440' },
        { code: '3660', registrationNo: 'DHAKA METRO-U-11-3660' },
        { code: '3658', registrationNo: 'DHAKA METRO-U-11-3658' },
        { code: '3446', registrationNo: 'DHAKA METRO-U-12-3446' },
        { code: '7464', registrationNo: 'DHAKA METRO-U-11-7464' },
        { code: '1867', registrationNo: 'DHAKA METRO-U-14-1867' },
        { code: '6867', registrationNo: 'DHAKA METRO-U-11-6867' },
        { code: '1360', registrationNo: 'DHAKA METRO-U-14-1360' },
        { code: '1737', registrationNo: 'DHAKA METRO-U-14-1737' },
        { code: '2169', registrationNo: 'DHAKA METRO-U-14-2169' },
        { code: '3758', registrationNo: 'DHAKA METRO-U-14-3758' },
        { code: '3286', registrationNo: 'DHAKA METRO-U-12-3286' },
        { code: '1739', registrationNo: 'DHAKA METRO-U-14-1739' }
    ]);
    saveData(STORAGE_KEYS.ITEMS, [
        { code: '47501', name: 'STAYSAFE Belt Type Napkin_10PcsX24', factor: 24, rate: 52.85 },
        { code: '47533', name: 'Kidstar Baby Diaper Small- 32 Pcs(APCL)', factor: 6, rate: 424.5 },
        { code: '51497', name: 'KIDSTAR Pant Diaper-Ex Large(32pcsX6)', factor: 6, rate: 571 },
        { code: '47452', name: 'Kidstar Baby Diaper Small-5 Pcs (APCL)', factor: 24, rate: 75.45 },
        { code: '47461', name: 'Staysafe Saniatry Napkin Regular Flow Wings 12 Pcs_ Discontinued', factor: 24, rate: 80 },
        { code: '53338', name: 'Staysafe Sanitary Napkin-RF(15PadsX24)', factor: 24, rate: 117.9 },
        { code: '47505', name: 'Staysafe HF Sanitary Napkin(16X24) Pads', factor: 24, rate: 120.75 },
        { code: '47502', name: 'STAYSAFE Sanitary Napkin HF-Wing-8PadX24', factor: 24, rate: 67.9 },
        { code: '47456', name: 'Kidstar Baby Diaper Large-5 Pcs (APCL)', factor: 24, rate: 75.45 },
        { code: '47534', name: 'Kidstar Baby Diaper Medium- 30 Pcs(APCL)', factor: 6, rate: 424.5 },
        { code: '51245', name: 'SMILE Tooth Brush-12pcs BoxX12 (Discon)', factor: 144, rate: 25 },
        { code: '47536', name: 'Kidstar Baby Diaper Extra Large- 4 Pcs(APCL)', factor: 24, rate: 75.45 },
        { code: '53411', name: 'Kidstar Baby Wipes(Pouch)-120plyX12', factor: 12, rate: 167 },
        { code: '47546', name: 'Staysafe Sanitary Napkin HF_ CP Panty', factor: 24, rate: 84.1 },
        { code: '72391', name: 'Baby Wet Wipes(Canister)-240plyX12', factor: 12, rate: 201 },
        { code: '47464', name: 'Saniatry Napkin Non-Wings Value Pack 15 Pads (APCL)', factor: 24, rate: 64.15 },
        { code: '47479', name: 'STAYSAFE Belt Type Napkin-5PadsX48', factor: 48, rate: 26.4 },
        { code: '47454', name: 'Kidstar Baby Diaper Medium-5 Pcs (APCL)', factor: 24, rate: 75.45 },
        { code: '72429', name: 'Baby Wet Wipes(Canister)-170plyX18', factor: 18, rate: 117 },
        { code: '47463', name: 'Saniatry Napkin Non-Wings Super 08 Pads (APCL)', factor: 48, rate: 35.85 },
        { code: '53327', name: 'Staysafe Sanitary Napkin-HF(16+CP8 Combo)X12', factor: 12, rate: 151.89 },
        { code: '53173', name: 'Kidstar New Born Baby Diaper-5pcsX24', factor: 24, rate: 80 },
        { code: '51330', name: 'SMILE BABY Tooth Brush(107)-12pcsX12', factor: 144, rate: 17 },
        { code: '53545', name: 'Kidstar New Born Diaper-20PcsX12', factor: 12, rate: 310 },
        { code: '51244', name: 'SMILE Tooth Brush(105)-12pcs BoxX12', factor: 144, rate: 18 },
        { code: '51303', name: 'KIDSTAR Pant Diaper_Small_5PcsX24', factor: 24, rate: 87.6 },
        { code: '51493', name: 'Kidstar Pant Diaper Small 42PcsX6', factor: 6, rate: 571 },
        { code: '51496', name: 'KIDSTAR Pant Diaper-Ex Large(4PcsX24)', factor: 24, rate: 87.6 },
        { code: '51301', name: 'KIDSTAR Pant Diaper_Large_5PcsX24', factor: 24, rate: 87.6 },
        { code: '51302', name: 'KIDSTAR Pant Diaper_Medium_5PcsX24', factor: 24, rate: 87.6 },
        { code: '51492', name: 'Kidstar Pant Diaper Medium 40PcsX6', factor: 6, rate: 571 },
        { code: '51491', name: 'Kidstar Pant Diaper Large 34PcsX6', factor: 6, rate: 571 },
        { code: '52190', name: 'Dessert 25pcs X 12box', factor: 300, rate: 7.55 },
        { code: '72205', name: 'Bro Crispy Coconut Bar 40pcs x 12 Jar', factor: 480, rate: 4 },
        { code: '52571', name: 'Hurray Milk King Size 35 Pcs Jar', factor: 420, rate: 4.04 },
        { code: '52901', name: 'Xcel Mint Flavor 16 Pcs X 12 Display', factor: 192, rate: 8.4 },
        { code: '53478', name: 'M&S Feeder Small 25pcs Display', factor: 150, rate: 14 },
        { code: '52723', name: 'Treat Choco Caramel Coconut Bar 36 Pcs x 12 Box', factor: 432, rate: 4 },
        { code: '52759', name: 'Xcel Gum Strawberry (Chiclet) 100 pcs Jar', factor: 1800, rate: 1.42 },
        { code: '72206', name: 'Bro Crispy Coconut Bar 20pcs x 12 Box', factor: 240, rate: 4 },
        { code: '72367', name: 'Freshin Mint Candy 200pcs x 12 Jar', factor: 2400, rate: 1.25 },
        { code: '52711', name: 'Treat Choco Cup 30pcsX12jar', factor: 360, rate: 4 },
        { code: '50095', name: 'PRAN Éclair 120g gift box-M', factor: 24, rate: 66 },
        { code: '72347', name: 'Treat Bean Tube 12pcs Tray', factor: 144, rate: 11.3 },
        { code: '53449', name: 'PRAN Smart Gum 15 Pcs x 12 Jar', factor: 180, rate: 14 },
        { code: '53203', name: 'Atom Ripe Mango 200 Pcs X 15 Jar', factor: 3000, rate: 1.56 },
        { code: '52665', name: 'Bro Candy Coffee-Milk 150 pcs X 15 jar', factor: 2250, rate: 1.5 },
        { code: '51339', name: 'Pran Lollipop Hurray Variety 150pcs Jar', factor: 1200, rate: 1.68 },
        { code: '53260', name: 'Hurray Wafer Chocolate 72 Pcs Chain', factor: 72, rate: 4.04 },
        { code: '52191', name: 'Treat Milky Bar 25pcs X 12box', factor: 300, rate: 8 },
        { code: '72316', name: 'Peanut Candy Gift Box', factor: 24, rate: 85 },
        { code: '72464', name: 'Power Candy 100 pcs x 32 Box', factor: 3200, rate: 0.85 },
        { code: '53293', name: 'Koko-plus Center-filled Candy 150 pcs X 12 Containers', factor: 1800, rate: 1.5 },
        { code: '53505', name: 'Soft Bite Premium Chocolate Round Box', factor: 12, rate: 70 },
        { code: '51075', name: 'Dearly Candy 200 gm pouch', factor: 48, rate: 100 },
        { code: '52206', name: 'Xcel Mint Flavor 14pcsX20 Jar Compressed', factor: 280, rate: 8.4 },
        { code: '53139', name: 'Pran Soft Chew Candy Locomotive Car 6pcs X 6 Tray', factor: 36, rate: 75.2 },
        { code: '53580', name: 'Treat Different Shape Chocolate 20pcs x 12 Box', factor: 240, rate: 4 },
        { code: '52992', name: 'Hajom Candy ( 50 pcs X 48 poly )', factor: 2400, rate: 1.5 },
        { code: '53213', name: 'Treat Chocolate Twin Heart 10pcs X 20box', factor: 20, rate: 116 },
        { code: '51230', name: 'Plus_Plus Candy Tamarind_Masala 150_ Pcs Jar', factor: 2250, rate: 1.5 },
        { code: '53352', name: 'Pran Lollipop 12pcs Flower Bouquet', factor: 27, rate: 75 },
        { code: '50533', name: 'Chao_Chao Lollipop Coconut 100_Pcs Jar', factor: 800, rate: 3.5 },
        { code: '51319', name: 'MT- Henman\'s Candy Butter Scotch250 gm x 12 pouch', factor: 12, rate: 90 },
        { code: '52991', name: 'Pran Milk Kulfi Chocolate Lollipop 70 Pcs Jar', factor: 560, rate: 3.75 },
        { code: '52507', name: 'Premio chocolate coated wafer 20 pcs Jar', factor: 240, rate: 8 },
        { code: '72366', name: 'Freshin Mint Candy 50pcs x 20 Box', factor: 1000, rate: 1.25 },
        { code: '53144', name: 'Pran Lollipop Wonder POP 24 pcs x 6 Jar', factor: 144, rate: 10.5 },
        { code: '51248', name: 'Chao_Chao Lollipop Assorted 100_Pcs Jar', factor: 800, rate: 3.5 }
    ]);

    // Clear all old and new login status keys to force re-login on the next load
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem(STORAGE_KEYS.LOGGED_IN_USER); 
}