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
// --- Allowance Calculator Data ---
export const DATA_05TON_OUT_DHAKA = [
    { km: 1, driver: 115, helper: 81 }, { km: 21, driver: 130, helper: 91 },
    { km: 31, driver: 145, helper: 102 }, { km: 41, driver: 155, helper: 109 },
    { km: 51, driver: 170, helper: 119 }, { km: 61, driver: 185, helper: 130 },
    { km: 71, driver: 210, helper: 147 }, { km: 81, driver: 235, helper: 164 },
    { km: 91, driver: 245, helper: 172 }, { km: 101, driver: 260, helper: 182 },
    { km: 111, driver: 270, helper: 189 }, { km: 121, driver: 280, helper: 196 },
    { km: 131, driver: 295, helper: 207 }, { km: 141, driver: 310, helper: 217 },
    { km: 151, driver: 315, helper: 221 }, { km: 161, driver: 325, helper: 228 },
    { km: 171, driver: 335, helper: 235 }, { km: 181, driver: 350, helper: 245 },
    { km: 191, driver: 370, helper: 259 }, { km: 201, driver: 380, helper: 266 },
    { km: 211, driver: 405, helper: 284 }, { km: 221, driver: 440, helper: 308 },
    { km: 231, driver: 460, helper: 322 }, { km: 241, driver: 515, helper: 361 },
    { km: 251, driver: 530, helper: 371 }, { km: 261, driver: 540, helper: 378 },
    { km: 271, driver: 550, helper: 385 }, { km: 281, driver: 570, helper: 399 },
    { km: 291, driver: 595, helper: 417 }, { km: 301, driver: 630, helper: 441 },
    { km: 351, driver: 705, helper: 494 }, { km: 401, driver: 830, helper: 581 },
    { km: 501, driver: 910, helper: 637 }
];

export const DATA_SMALL_VEHICLE_DHAKA = [
    { min: 0, max: 20, in_d: 102, in_h: 72, out_d: 96, out_h: 67.2 },
    { min: 21, max: 30, in_d: 120, in_h: 84, out_d: 114, out_h: 80.4 },
    { min: 31, max: 40, in_d: 138, in_h: 97.2, out_d: 132, out_h: 92.4 },
    { min: 41, max: 50, in_d: 156, in_h: 109.2, out_d: 150, out_h: 105.6 },
    { min: 51, max: 60, in_d: 174, in_h: 122.4, out_d: 168, out_h: 117.6 },
    { min: 61, max: 70, in_d: 192, in_h: 134.4, out_d: 180, out_h: 126 },
    { min: 71, max: 80, in_d: 234, in_h: 164.4, out_d: 222, out_h: 156 },
    { min: 81, max: 90, in_d: 252, in_h: 176.4, out_d: 240, out_h: 168 },
    { min: 91, max: 100, in_d: 270, in_h: 189.6, out_d: 252, out_h: 176.4 },
    { min: 101, max: 110, in_d: 288, in_h: 201.6, out_d: 276, out_h: 193.2 },
    { min: 111, max: 120, in_d: 306, in_h: 214.8, out_d: 294, out_h: 206.4 },
    { min: 121, max: 130, in_d: 330, in_h: 231.6, out_d: 318, out_h: 223.2 },
    { min: 131, max: 140, in_d: 342, in_h: 240, out_d: 330, out_h: 231.6 },
    { min: 141, max: 150, in_d: 366, in_h: 256.8, out_d: 354, out_h: 248.4 },
    { min: 151, max: 170, in_d: 372, in_h: 260.4, out_d: 360, out_h: 252 },
    { min: 171, max: 180, in_d: 384, in_h: 268.8, out_d: 372, out_h: 260.4 },
    { min: 181, max: 190, in_d: 402, in_h: 282, out_d: 390, out_h: 273.6 },
    { min: 191, max: 200, in_d: 420, in_h: 294, out_d: 408, out_h: 285.6 }
];

export const DATA_BIG_VEHICLE_DHAKA = [
    { min: 0.1, max: 20, in_d: 144, in_h: 100.8, out_d: 138, out_h: 97.2 },
    { min: 21, max: 30, in_d: 162, in_h: 112.8, out_d: 156, out_h: 109.2 },
    { min: 31, max: 40, in_d: 180, in_h: 126, out_d: 174, out_h: 122.4 },
    { min: 41, max: 50, in_d: 198, in_h: 139.2, out_d: 186, out_h: 130.8 },
    { min: 51, max: 60, in_d: 210, in_h: 147.6, out_d: 204, out_h: 142.8 },
    { min: 61, max: 70, in_d: 234, in_h: 164.4, out_d: 222, out_h: 156 },
    { min: 71, max: 80, in_d: 270, in_h: 189.6, out_d: 252, out_h: 176.4 },
    { min: 81, max: 90, in_d: 300, in_h: 210, out_d: 282, out_h: 196.8 },
    { min: 91, max: 100, in_d: 312, in_h: 218.4, out_d: 294, out_h: 206.4 },
    { min: 101, max: 110, in_d: 336, in_h: 235.2, out_d: 312, out_h: 218.4 },
    { min: 111, max: 120, in_d: 348, in_h: 243.6, out_d: 324, out_h: 226.8 },
    { min: 121, max: 130, in_d: 372, in_h: 260.4, out_d: 336, out_h: 235.2 },
    { min: 131, max: 140, in_d: 384, in_h: 268.8, out_d: 354, out_h: 248.4 },
    { min: 141, max: 150, in_d: 396, in_h: 277.2, out_d: 372, out_h: 260.4 },
    { min: 151, max: 160, in_d: 378, in_h: 265.2, out_d: 378, out_h: 265.2 },
    { min: 161, max: 170, in_d: 402, in_h: 282, out_d: 390, out_h: 273.6 },
    { min: 171, max: 180, in_d: 414, in_h: 290.4, out_d: 402, out_h: 282 },
    { min: 181, max: 190, in_d: 432, in_h: 302.4, out_d: 420, out_h: 294 },
    { min: 191, max: 200, in_d: 456, in_h: 319.2, out_d: 444, out_h: 310.8 },
    { min: 201, max: 210, in_d: 468, in_h: 327.6, out_d: 456, out_h: 319.2 },
    { min: 211, max: 220, in_d: 498, in_h: 349.2, out_d: 486, out_h: 340.8 },
    { min: 221, max: 230, in_d: 540, in_h: 378, out_d: 528, out_h: 369.6 },
    { min: 231, max: 240, in_d: 564, in_h: 394.8, out_d: 552, out_h: 386.4 },
    { min: 241, max: 250, in_d: 630, in_h: 441.6, out_d: 618, out_h: 433.2 },
    { min: 251, max: 260, in_d: 648, in_h: 453.6, out_d: 636, out_h: 445.2 },
    { min: 261, max: 270, in_d: 660, in_h: 462, out_d: 648, out_h: 453.6 },
    { min: 271, max: 280, in_d: 672, in_h: 470.4, out_d: 660, out_h: 462 },
    { min: 281, max: 290, in_d: 696, in_h: 487.2, out_d: 684, out_h: 478.8 },
    { min: 291, max: 300, in_d: 726, in_h: 508.8, out_d: 714, out_h: 500.4 },
    { min: 301, max: 350, in_d: 768, in_h: 537.6, out_d: 756, out_h: 529.2 },
    { min: 351, max: 400, in_d: 858, in_h: 601.2, out_d: 846, out_h: 592.8 },
    { min: 401, max: 500, in_d: 1008, in_h: 705.6, out_d: 996, out_h: 697.2 },
    { min: 501, max: Infinity, in_d: 1104, in_h: 772.8, out_d: 1092, out_h: 764.4 }
];

export const DATA_GROUP_TRANSPORT = [
    { min: 0, max: 10, driver: 85, helper: 60 }, { min: 11, max: 20, driver: 100, helper: 70 },
    { min: 21, max: 30, driver: 100, helper: 70 }, { min: 31, max: 40, driver: 100, helper: 70 },
    { min: 41, max: 110, driver: 150, helper: 105 }, { min: 111, max: 120, driver: 155, helper: 109 },
    { min: 121, max: 130, driver: 160, helper: 112 }, { min: 131, max: 140, driver: 165, helper: 115 },
    { min: 141, max: 150, driver: 170, helper: 119 }, { min: 151, max: 160, driver: 175, helper: 123 },
    { min: 161, max: 170, driver: 180, helper: 126 }, { min: 171, max: 180, driver: 195, helper: 137 },
    { min: 181, max: 190, driver: 205, helper: 143 }, { min: 191, max: 200, driver: 215, helper: 151 },
    { min: 201, max: 210, driver: 225, helper: 158 }, { min: 211, max: 220, driver: 240, helper: 168 },
    { min: 221, max: 230, driver: 250, helper: 175 }, { min: 231, max: 250, driver: 270, helper: 189 },
    { min: 251, max: 260, driver: 280, helper: 196 }, { min: 261, max: 280, driver: 305, helper: 213 },
    { min: 281, max: 300, driver: 330, helper: 231 }, { min: 301, max: 320, driver: 350, helper: 245 },
    { min: 321, max: 340, driver: 362, helper: 253 }, { min: 341, max: 360, driver: 375, helper: 263 },
    { min: 361, max: 380, driver: 380, helper: 266 }, { min: 381, max: 400, driver: 385, helper: 270 },
    { min: 401, max: 440, driver: 390, helper: 273 }, { min: 441, max: 480, driver: 420, helper: 294 },
    { min: 481, max: 500, driver: 425, helper: 298 }, { min: 501, max: 530, driver: 450, helper: 315 },
    { min: 531, max: 560, driver: 470, helper: 329 }, { min: 561, max: 590, driver: 480, helper: 336 },
    { min: 591, max: 650, driver: 560, helper: 392 }, { min: 651, max: 800, driver: 700, helper: 490 }
];
