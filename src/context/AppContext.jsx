import React, { createContext, useState, useEffect } from 'react';
import { defaultListings, defaultUsers, defaultSettings } from '../data/mockData';
import { supabase } from '../lib/supabase';

export const AppContext = createContext();

// Bilingual Translation Dictionary
const translations = {
  en: {
    appName: 'KhmerStore',
    tagline: 'Leading Multi-Category Marketplace in Cambodia',
    home: 'Home',
    postAd: 'Post Free Ad',
    searchPlaceholder: 'Search phones, cars, houses, laptops, furniture...',
    allCategories: 'All Categories',
    allLocations: 'All Locations',
    price: 'Price',
    condition: 'Condition',
    location: 'Location',
    phone: 'Phone',
    telegram: 'Telegram',
    description: 'Description',
    specifications: 'Specifications',
    contactSeller: 'Contact Seller',
    login: 'Login',
    register: 'Register',
    logout: 'Logout',
    profile: 'Profile',
    myAds: 'My Ads',
    favorites: 'Favorites',
    adminDashboard: 'Admin Dashboard',
    users: 'Users',
    listings: 'Listings',
    settings: 'Settings',
    viewDetails: 'View Details',
    showPhone: 'Click to show phone',
    recentAds: 'Recent Listings',
    featuredAds: 'Featured Products',
    all: 'All',
    new: 'New',
    used: 'Used',
    likeNew: 'Like New',
    laptop: 'Laptop',
    desktop: 'Desktop',
    monitor: 'Monitor',
    phone_tablet: 'Phones & Tablets',
    car: 'Cars',
    motorcycle: 'Motorcycles',
    real_estate: 'Properties',
    furniture: 'Furniture',
    fashion: 'Fashion',
    accessories: 'Accessories',
    noProducts: 'No products found matching your filters.',
    sellerInfo: 'Seller Information',
    joined: 'Joined',
    activeAds: 'Active Ads',
    writeMessage: 'Write a chat message...',
    sendMessage: 'Send',
    adPostedSuccess: 'Your listing has been posted successfully!',
    profileUpdated: 'Profile updated successfully!',
    fillRequired: 'Please fill in all required fields.',
    emailTaken: 'This email is already registered.',
    invalidCredentials: 'Invalid email or password.',
    accountBlocked: 'Your account has been suspended. Please contact admin.',
    adminSettings: 'Admin Settings',
    totalUsers: 'Total Users',
    totalListings: 'Total Listings',
    totalViews: 'Total Views',
    featuredFee: 'Featured Ad Fee ($)',
    announcement: 'Banner Announcement',
    saveSettings: 'Save Settings',
    userManagement: 'User Account Management',
    status: 'Status',
    actions: 'Actions',
    block: 'Block',
    unblock: 'Unblock',
    delete: 'Delete',
    active: 'Active',
    blocked: 'Suspended',
    role: 'Role',
    managePosts: 'Manage Listings',
    title: 'Title',
    category: 'Category',
    featured: 'Featured',
    promote: 'Promote',
    unpromote: 'Unpromote',
    searchUser: 'Search users...',
    searchListing: 'Search listings...',
    chatTitle: 'Direct Seller Chat',
    welcomeBanner: 'Welcome to KhmerStore',
    guestAlert: 'Please login to perform this action.',
    // --- Seller Shop (share only my own ads) ---
    sellerShop: "Seller's Shop",
    viewSellerShop: "View Seller's Shop",
    myShop: 'My Shop',
    shareShop: 'Share Shop',
    shareMyShop: 'Share My Shop',
    shopLinkCopied: 'Shop link copied to clipboard!',
    yourShopLink: 'Your shop link',
    shopShareHint: 'Send this link to your customers. They will only see your own listings — not the rest of the marketplace.',
    shareVia: 'Share via',
    moreOptions: 'More options',
    copyLink: 'Copy Link',
    copied: 'Copied',
    backToMarket: 'Back to Marketplace',
    browseMarketplace: 'Browse full marketplace',
    shopNotFound: 'This shop does not exist',
    shopNotFoundDesc: 'The link may be wrong, or the seller account has been removed.',
    noShopAds: 'This shop has no listings yet.',
    noShopAdsFiltered: 'No listing in this shop matches your filters.',
    searchInShop: 'Search in this shop...',
    adsInShop: 'Listings in shop',
    previewShop: 'Preview my shop',
    shopOwner: 'Shop owner',
    poweredBy: 'Powered by',
    sortBy: 'Sort by',
    sortNewest: 'Newest first',
    sortOldest: 'Oldest first',
    sortPriceLow: 'Price: Low to High',
    sortPriceHigh: 'Price: High to Low',
    sortMostViewed: 'Most viewed',

    // --- Home / filters ---
    filters: 'Filters',
    reset: 'Reset',
    priceRangeUsd: 'Price Range (USD)',
    minLabel: 'Min',
    maxLabel: 'Max',
    toLabel: 'to',
    anyCondition: 'Any Condition',
    productsListed: 'products listed',
    showingCategory: 'Showing category',
    clearAllFilters: 'Clear All Filters',
    noProductsHint: 'Try searching something else or clearing the active filters.',
    heroTitle: 'Find Best Electronics in',
    heroSubtitle: 'Browse and post verified laptops, gaming setups, monitors, and computer accessories.',

    // --- Product detail ---
    save: 'Save',
    close: 'Close',
    views: 'views',
    cambodia: 'Cambodia',
    phnomPenh: 'Phnom Penh',
    locationMap: 'Location Map',
    productNotFound: 'Product not found',
    goHome: 'Go Home',
    chatWithSeller: 'Chat with Seller',
    closeChat: 'Close Live Chat',
    noMessagesYet: 'No messages yet. Say hello to',
    confirmDeleteListing: 'Are you sure you want to delete this listing?',

    // --- Profile / dashboard ---
    profileSettings: 'Profile Settings',
    fullName: 'Full Name',
    emailAddress: 'Email Address',
    readOnly: 'read-only',
    phoneNumber: 'Phone Number',
    primaryLocation: 'Primary Location',
    newPasswordLabel: 'New Password (leave blank to keep current)',
    updateProfile: 'Update Profile',
    noAdsYet: "You haven't posted any listings yet.",
    postAdNow: 'Post an ad now',
    noFavoritesYet: 'No saved listings. Tap the heart icon on any ad to bookmark it.',
    deleteAd: 'Delete listing',
    removeBookmark: 'Remove bookmark',
    adminPanelAccess: 'Admin panel access',

    // --- Post ad form ---
    adTitle: 'Ad Title',
    adTitlePlaceholder: 'e.g. MacBook Pro M3 Max 16-inch 36GB/1TB',
    priceUsd: 'Price (USD)',
    pricePlaceholder: 'e.g. 1200',
    phonePlaceholder: 'e.g. 099 888 777',
    telegramUsername: 'Telegram Username (optional)',
    telegramPlaceholder: 'e.g. dara_username',
    descPlaceholder: 'Describe the product details, features, warranty, and why you are selling...',
    specsBuilder: 'Product Specifications',
    addSpec: 'Add Spec',
    specKeyPlaceholder: 'e.g. RAM, GPU, CPU',
    specValuePlaceholder: 'e.g. 16GB, RTX 4060',
    uploadPhotos: 'Upload Product Photos (max 5)',
    uploadClick: 'Click to upload product images',
    uploadFormats: 'JPG, PNG or WEBP (max 2MB per file)',
    imageTooLarge: 'Each image must be under 2MB.',

    // --- Auth ---
    passwordLabel: 'Password',
    confirmPassword: 'Confirm Password',
    loginSuccess: 'Logged in successfully!',
    registerSuccess: 'Registration successful! Logging you in...',
    passwordMismatch: 'Passwords do not match.',
    quickLoginTitle: 'Quick sandbox login for testing',
    demoAdmin: 'Admin Control Panel',
    demoSeller: 'Regular Seller (Dara)',
    minChars: 'Min 6 characters',
    verifyPassword: 'Verify password',

    // --- Admin ---
    adminPanelTitle: 'Admin Control Panel',
    adminPanelDesc: 'Monitor platform statistics, accounts, listings and configuration.',
    overview: 'Overview & Charts',
    platformSettings: 'Platform Settings',
    registeredUsers: 'Registered Users',
    electronicsListed: 'Electronics Listed',
    userSignupTimeline: 'User Sign Up Timeline',
    listingsByCategory: 'Listings by Category',
    userDetails: 'User Details',
    email: 'Email',
    joinedDate: 'Joined Date',
    productDetails: 'Product Details',
    seller: 'Seller',
    accessDenied: 'Access Denied',
    accessDeniedDesc: 'You do not have administrative permission to open this panel.',
    platformConfigs: 'Platform Configuration',
    featuredPriceLabel: 'Featured Ad Promotion Price (USD)',
    bannerEn: 'Banner Announcement (English)',
    bannerKh: 'Banner Announcement (Khmer)',
    contactAddressEnLabel: 'Contact Address (English)',
    contactAddressKhLabel: 'Contact Address (Khmer)',
    contactPhoneLabel: 'Contact Phone Number',
    contactEmailLabel: 'Contact Email Address',
    contactTelegramLabel: 'Contact Telegram Username',
    settingsSaved: 'Settings saved successfully!',
    deleteAccountPosts: 'Delete account and all its listings',
    adminPortalRequired: 'Admin accounts must log in through the admin portal.',
    safetyAlertTitle: '⚠️ Safety Alert & Buyer Protection',
    safetyAlertDesc: 'Please be extremely cautious when buying and selling. Never send money or pay in advance! Meet the seller in a safe, public place to inspect the product thoroughly before making a payment.',

    // --- Footer ---
    footerDesc: 'Buy, sell and trade phones, cars, real estate, laptops, furniture and accessories in a secure environment.',
    quickNav: 'Quick Navigation',
    contactUs: 'Contact KhmerStore',
    privacyPolicy: 'Privacy Policy',
    termsOfUse: 'Terms of Use',
    allRights: 'All Rights Reserved.'
  },
  kh: {
    appName: 'KhmerStore',
    tagline: 'ផ្សារចម្រុះមុខទំនិញឈានមុខគេនៅកម្ពុជា',
    home: 'ទំព័រដើម',
    postAd: 'បង្ហោះលក់ឥតគិតថ្លៃ',
    searchPlaceholder: 'ស្វែងរក ទូរស័ព្ទ, ឡាន, ម៉ូតូ, ផ្ទះ, គ្រឿងសង្ហារឹម, កុំព្យូទ័រ...',
    allCategories: 'គ្រប់ប្រភេទ',
    allLocations: 'គ្រប់ទីតាំង',
    price: 'តម្លៃ',
    condition: 'ស្ថានភាព',
    location: 'ទីតាំង',
    phone: 'លេខទូរស័ព្ទ',
    telegram: 'តេឡេក្រាម',
    description: 'ការពិពណ៌នា',
    specifications: 'លក្ខណៈបច្ចេកទេស',
    contactSeller: 'ទាក់ទងអ្នកលក់',
    login: 'ចូលគណនី',
    register: 'ចុះឈ្មោះ',
    logout: 'ចាកចេញ',
    profile: 'ប្រវត្តិរូប',
    myAds: 'ការផ្សាយរបស់ខ្ញុំ',
    favorites: 'ផលិតផលពេញចិត្ត',
    adminDashboard: 'ផ្ទាំងគ្រប់គ្រង Admin',
    users: 'អ្នកប្រើប្រាស់',
    listings: 'ការផ្សាយលក់',
    settings: 'ការកំណត់',
    viewDetails: 'មើលលម្អិត',
    showPhone: 'ចុចដើម្បីបង្ហាញលេខទូរស័ព្ទ',
    recentAds: 'ផលិតផលដាក់លក់ថ្មីៗ',
    featuredAds: 'ផលិតផលពិសេសៗ',
    all: 'ទាំងអស់',
    new: 'ថ្មី',
    used: 'មួយទឹក',
    likeNew: 'ស្ទើរតែថ្មី',
    laptop: 'កុំព្យូទ័រយួរដៃ',
    desktop: 'កុំព្យូទ័រលើតុ',
    monitor: 'អេក្រង់កុំព្យូទ័រ',
    phone_tablet: 'ទូរស័ព្ទ និងថេប្លេត',
    car: 'ឡាន/រថយន្ត',
    motorcycle: 'ម៉ូតូ/កង់',
    real_estate: 'ផ្ទះ/អចលនទ្រព្យ',
    furniture: 'គ្រឿងសង្ហារឹម',
    fashion: 'សម្លៀកបំពាក់ និងម៉ូត',
    accessories: 'គ្រឿងបន្លាស់/ឧបករណ៍ជំនួយ',
    noProducts: 'រកមិនឃើញផលិតផលដែលត្រូវនឹងការស្វែងរករបស់អ្នកទេ។',
    sellerInfo: 'ព័ត៌មានអ្នកលក់',
    joined: 'បានចូលរួម',
    activeAds: 'ការផ្សាយសកម្ម',
    writeMessage: 'សរសេរសារ...',
    sendMessage: 'ផ្ញើ',
    adPostedSuccess: 'ការផ្សាយលក់របស់អ្នកត្រូវបានបង្ហោះដោយជោគជ័យ!',
    profileUpdated: 'ប្រវត្តិរូបត្រូវបានធ្វើបច្ចុប្បន្នភាពដោយជោគជ័យ!',
    fillRequired: 'សូមបំពេញព័ត៌មានដែលចាំបាច់ទាំងអស់។',
    emailTaken: 'អ៊ីមែលនេះត្រូវបានចុះឈ្មោះរួចហើយ។',
    invalidCredentials: 'អ៊ីមែល ឬពាក្យសម្ងាត់មិនត្រឹមត្រូវទេ។',
    accountBlocked: 'គណនីរបស់អ្នកត្រូវបានផ្អាកជាបណ្តោះអាសន្ន។ សូមទាក់ទង Admin។',
    adminSettings: 'ការកំណត់សម្រាប់ Admin',
    totalUsers: 'ចំនួនអ្នកប្រើប្រាស់សរុប',
    totalListings: 'ការផ្សាយលក់សរុប',
    totalViews: 'ចំនួនចូលមើលសរុប',
    featuredFee: 'ថ្លៃផ្សាយពិសេស ($)',
    announcement: 'សេចក្តីប្រកាសព័ត៌មាន',
    saveSettings: 'រក្សាទុកការកំណត់',
    userManagement: 'ការគ្រប់គ្រងគណនីអ្នកប្រើប្រាស់',
    status: 'ស្ថានភាព',
    actions: 'សកម្មភាព',
    block: 'ផ្អាកគណនី',
    unblock: 'បើកគណនីវិញ',
    delete: 'លុប',
    active: 'សកម្ម',
    blocked: 'ផ្អាកដំណើរការ',
    role: 'តួនាទី',
    managePosts: 'ការគ្រប់គ្រងការផ្សាយលក់',
    title: 'ចំណងជើង',
    category: 'ប្រភេទ',
    featured: 'ការផ្សាយពិសេស',
    promote: 'ផ្សាយពិសេស',
    unpromote: 'ឈប់ផ្សាយពិសេស',
    searchUser: 'ស្វែងរកអ្នកប្រើប្រាស់...',
    searchListing: 'ស្វែងរកការផ្សាយលក់...',
    chatTitle: 'ប្រអប់ជជែកជាមួយអ្នកលក់',
    welcomeBanner: 'សូមស្វាគមន៍មកកាន់ KhmerStore',
    guestAlert: 'សូមចូលគណនីរបស់អ្នកជាមុនសិន។',
    // --- ហាងអ្នកលក់ (ចែករំលែកតែការផ្សាយរបស់ខ្លួន) ---
    sellerShop: 'ហាងលក់របស់គណនីនេះ',
    viewSellerShop: 'មើលហាងលក់របស់គណនីនេះ',
    myShop: 'ហាងរបស់ខ្ញុំ',
    shareShop: 'ចែករំលែកហាង',
    shareMyShop: 'ចែករំលែកហាងរបស់ខ្ញុំ',
    shopLinkCopied: 'តំណភ្ជាប់ហាងត្រូវបានចម្លងរួចរាល់!',
    yourShopLink: 'តំណភ្ជាប់ហាងរបស់អ្នក',
    shopShareHint: 'ផ្ញើតំណភ្ជាប់នេះទៅអតិថិជនរបស់អ្នក។ ពួកគាត់នឹងឃើញតែការផ្សាយលក់របស់អ្នកប៉ុណ្ណោះ មិនឃើញការផ្សាយលក់ទាំងមូលរបស់វេទិកាឡើយ។',
    shareVia: 'ចែករំលែកតាម',
    moreOptions: 'ជម្រើសផ្សេងទៀត',
    copyLink: 'ចម្លងតំណភ្ជាប់',
    copied: 'បានចម្លង',
    backToMarket: 'ត្រឡប់ទៅកាន់ទំព័រដើមវិញ',
    browseMarketplace: 'រកមើលផ្សារទាំងមូល',
    shopNotFound: 'រកមិនឃើញហាងនេះទេ',
    shopNotFoundDesc: 'តំណភ្ជាប់អាចមិនត្រឹមត្រូវ ឬគណនីអ្នកលក់ត្រូវបានលុបចោលហើយ។',
    noShopAds: 'ហាងនេះមិនទាន់មានការផ្សាយលក់នៅឡើយទេ។',
    noShopAdsFiltered: 'គ្មានការផ្សាយលក់ណាមួយក្នុងហាងនេះត្រូវនឹងតម្រងរបស់អ្នកទេ។',
    searchInShop: 'ស្វែងរកក្នុងហាងនេះ...',
    adsInShop: 'ការផ្សាយលក់ក្នុងហាង',
    previewShop: 'មើលហាងរបស់ខ្ញុំ',
    shopOwner: 'ម្ចាស់ហាង',
    poweredBy: 'ដំណើរការដោយ',
    sortBy: 'តម្រៀបតាម',
    sortNewest: 'ថ្មីបំផុតមុន',
    sortOldest: 'ចាស់បំផុតមុន',
    sortPriceLow: 'តម្លៃ៖ ទាបទៅខ្ពស់',
    sortPriceHigh: 'តម្លៃ៖ ខ្ពស់ទៅទាប',
    sortMostViewed: 'មើលច្រើនបំផុត',

    // --- ទំព័រដើម / តម្រង ---
    filters: 'តម្រង',
    reset: 'កំណត់ឡើងវិញ',
    priceRangeUsd: 'ចន្លោះតម្លៃ (ដុល្លារ)',
    minLabel: 'ទាបបំផុត',
    maxLabel: 'ខ្ពស់បំផុត',
    toLabel: 'ដល់',
    anyCondition: 'គ្រប់ស្ថានភាព',
    productsListed: 'ផលិតផលក្នុងបញ្ជី',
    showingCategory: 'កំពុងបង្ហាញប្រភេទ',
    clearAllFilters: 'សម្អាតតម្រងទាំងអស់',
    noProductsHint: 'សូមសាកល្បងស្វែងរកពាក្យផ្សេង ឬសម្អាតតម្រងដែលកំពុងប្រើ។',
    heroTitle: 'ស្វែងរកឧបករណ៍អេឡិចត្រូនិចល្អបំផុតនៅ',
    heroSubtitle: 'រកមើល និងបង្ហោះលក់កុំព្យូទ័រយួរដៃ ឈុតលេងហ្គេម អេក្រង់ និងគ្រឿងបន្លាស់កុំព្យូទ័រដែលបានផ្ទៀងផ្ទាត់។',

    // --- ព័ត៌មានលម្អិតផលិតផល ---
    save: 'រក្សាទុក',
    close: 'បិទ',
    views: 'ដងនៃការមើល',
    cambodia: 'កម្ពុជា',
    phnomPenh: 'ភ្នំពេញ',
    locationMap: 'ផែនទីទីតាំង',
    productNotFound: 'រកមិនឃើញផលិតផលនេះទេ',
    goHome: 'ត្រឡប់ទៅទំព័រដើម',
    chatWithSeller: 'ជជែកជាមួយអ្នកលក់',
    closeChat: 'បិទប្រអប់ជជែក',
    noMessagesYet: 'មិនទាន់មានសារនៅឡើយទេ។ សូមផ្ញើសារជម្រាបសួរទៅ',
    confirmDeleteListing: 'តើអ្នកប្រាកដជាចង់លុបការផ្សាយនេះមែនទេ?',

    // --- ប្រវត្តិរូប / ផ្ទាំងគ្រប់គ្រងផ្ទាល់ខ្លួន ---
    profileSettings: 'ការកំណត់ប្រវត្តិរូប',
    fullName: 'ឈ្មោះពេញ',
    emailAddress: 'អាសយដ្ឋានអ៊ីមែល',
    readOnly: 'មិនអាចកែបាន',
    phoneNumber: 'លេខទូរស័ព្ទ',
    primaryLocation: 'ទីតាំងចម្បង',
    newPasswordLabel: 'ពាក្យសម្ងាត់ថ្មី (ទុកឱ្យទទេ បើមិនចង់ប្តូរ)',
    updateProfile: 'ធ្វើបច្ចុប្បន្នភាពប្រវត្តិរូប',
    noAdsYet: 'អ្នកមិនទាន់មានការផ្សាយលក់នៅឡើយទេ។',
    postAdNow: 'បង្ហោះលក់ឥឡូវនេះ',
    noFavoritesYet: 'គ្មានការផ្សាយដែលបានរក្សាទុកទេ។ សូមចុចរូបបេះដូងលើការផ្សាយណាមួយដើម្បីរក្សាទុក។',
    deleteAd: 'លុបការផ្សាយ',
    removeBookmark: 'ដកចេញពីបញ្ជីពេញចិត្ត',
    adminPanelAccess: 'សិទ្ធិចូលផ្ទាំងគ្រប់គ្រង',

    // --- ទម្រង់បង្ហោះលក់ ---
    adTitle: 'ចំណងជើងការផ្សាយ',
    adTitlePlaceholder: 'ឧ. MacBook Pro M3 Max 16-inch 36GB/1TB',
    priceUsd: 'តម្លៃ (ដុល្លារ)',
    pricePlaceholder: 'ឧ. 1200',
    phonePlaceholder: 'ឧ. 099 888 777',
    telegramUsername: 'ឈ្មោះអ្នកប្រើតេឡេក្រាម (មិនចាំបាច់)',
    telegramPlaceholder: 'ឧ. dara_username',
    descPlaceholder: 'សូមពិពណ៌នាអំពីព័ត៌មានលម្អិត លក្ខណៈពិសេស ការធានា និងមូលហេតុដែលអ្នកចង់លក់...',
    specsBuilder: 'លក្ខណៈបច្ចេកទេសផលិតផល',
    addSpec: 'បន្ថែម',
    specKeyPlaceholder: 'ឧ. RAM, GPU, CPU',
    specValuePlaceholder: 'ឧ. 16GB, RTX 4060',
    uploadPhotos: 'បញ្ចូលរូបភាពផលិតផល (អតិបរមា ៥)',
    uploadClick: 'ចុចដើម្បីបញ្ចូលរូបភាពផលិតផល',
    uploadFormats: 'ទម្រង់ JPG, PNG ឬ WEBP (អតិបរមា ២MB ក្នុងមួយឯកសារ)',
    imageTooLarge: 'រូបភាពនីមួយៗត្រូវតែតូចជាង ២MB។',

    // --- គណនី ---
    passwordLabel: 'ពាក្យសម្ងាត់',
    confirmPassword: 'បញ្ជាក់ពាក្យសម្ងាត់',
    loginSuccess: 'ចូលគណនីដោយជោគជ័យ!',
    registerSuccess: 'ចុះឈ្មោះជោគជ័យ! កំពុងនាំអ្នកចូលគណនី...',
    passwordMismatch: 'ពាក្យសម្ងាត់មិនត្រូវគ្នាទេ។',
    quickLoginTitle: 'ចូលគណនីសាកល្បងរហ័ស',
    demoAdmin: 'ផ្ទាំងគ្រប់គ្រង Admin',
    demoSeller: 'អ្នកលក់ធម្មតា (ដារ៉ា)',
    minChars: 'យ៉ាងតិច ៦ តួអក្សរ',
    verifyPassword: 'បញ្ជាក់ពាក្យសម្ងាត់ម្តងទៀត',

    // --- ផ្ទាំងគ្រប់គ្រង Admin ---
    adminPanelTitle: 'ផ្ទាំងគ្រប់គ្រងប្រព័ន្ធ',
    adminPanelDesc: 'តាមដានស្ថិតិវេទិកា គណនី ការផ្សាយលក់ និងការកំណត់នានា។',
    overview: 'ទិដ្ឋភាពរួម និងគំនូសតាង',
    platformSettings: 'ការកំណត់វេទិកា',
    registeredUsers: 'អ្នកប្រើប្រាស់ដែលបានចុះឈ្មោះ',
    electronicsListed: 'ផលិតផលដែលបានដាក់លក់',
    userSignupTimeline: 'កាលវិភាគចុះឈ្មោះអ្នកប្រើប្រាស់',
    listingsByCategory: 'ការផ្សាយលក់តាមប្រភេទ',
    userDetails: 'ព័ត៌មានអ្នកប្រើប្រាស់',
    email: 'អ៊ីមែល',
    joinedDate: 'ថ្ងៃចូលរួម',
    productDetails: 'ព័ត៌មានផលិតផល',
    seller: 'អ្នកលក់',
    accessDenied: 'គ្មានសិទ្ធិចូល',
    accessDeniedDesc: 'អ្នកគ្មានសិទ្ធិជាអ្នកគ្រប់គ្រង ដើម្បីបើកផ្ទាំងនេះទេ។',
    platformConfigs: 'ការកំណត់រចនាសម្ព័ន្ធវេទិកា',
    featuredPriceLabel: 'តម្លៃផ្សព្វផ្សាយពិសេស (ដុល្លារ)',
    bannerEn: 'សេចក្តីប្រកាស (ភាសាអង់គ្លេស)',
    bannerKh: 'សេចក្តីប្រកាស (ភាសាខ្មែរ)',
    contactAddressEnLabel: 'អាសយដ្ឋានទំនាក់ទំនង (ភាសាអង់គ្លេស)',
    contactAddressKhLabel: 'អាសយដ្ឋានទំនាក់ទំនង (ភាសាខ្មែរ)',
    contactPhoneLabel: 'លេខទូរស័ព្ទទំនាក់ទំនង',
    contactEmailLabel: 'អាសយដ្ឋានអ៊ីមែលទំនាក់ទំនង',
    contactTelegramLabel: 'ឈ្មោះគណនីតេឡេក្រាម (Telegram Username)',
    settingsSaved: 'ការកំណត់ត្រូវបានរក្សាទុកដោយជោគជ័យ!',
    adminPortalRequired: 'គណនីអ្នកគ្រប់គ្រង (Admin) ត្រូវតែចូលគណនីតាមរយៈច្រកចូល Admin ផ្ទាល់។',
    deleteAccountPosts: 'លុបគណនី និងការផ្សាយលក់ទាំងអស់',
    safetyAlertTitle: '⚠️ សេចក្តីជូនដំណឹងអំពីសុវត្ថិភាពក្នុងការទិញលក់',
    safetyAlertDesc: 'សូមមានការប្រុងប្រយ័ត្នខ្ពស់ក្នុងការទិញលក់ទំនិញ! ជៀសវាងការផ្ញើប្រាក់ ឬបង់លុយកក់មុនគ្រប់ករណី! គួរជួបគ្នាដោយផ្ទាល់នៅទីកន្លែងសាធារណៈដែលមានសុវត្ថិភាព ដើម្បីពិនិត្យមើលទំនិញឱ្យបានច្បាស់លាស់ មុននឹងសម្រេចចិត្តទូទាត់ប្រាក់។',

    // --- ជើងទំព័រ ---
    footerDesc: 'ទិញ លក់ និងដូរទូរស័ព្ទ រថយន្ត ផ្ទះសម្បែង គ្រឿងសង្ហារឹម កុំព្យូទ័រ និងគ្រឿងបន្លាស់ ក្នុងបរិយាកាសដែលមានសុវត្ថិភាព។',
    quickNav: 'ការរុករករហ័ស',
    contactUs: 'ទំនាក់ទំនង KhmerStore',
    privacyPolicy: 'គោលការណ៍ឯកជនភាព',
    termsOfUse: 'លក្ខខណ្ឌប្រើប្រាស់',
    allRights: 'រក្សាសិទ្ធិគ្រប់យ៉ាង។'
  }
};

export const AppProvider = ({ children }) => {
  // Supabase dynamic state hooks
  const [listings, setListings] = useState([]);
  const [users, setUsers] = useState([]);
  const [activeUser, setActiveUser] = useState(null);
  const [settings, setSettings] = useState(defaultSettings);

  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('ks_language');
    return saved ? saved : 'en';
  });

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('ks_theme');
    if (saved) return saved;
    // System match detection
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 5000 });
  const [selectedCondition, setSelectedCondition] = useState('all');

  const [chats, setChats] = useState([]);

  // Initialize & update theme & language attributes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-lang', language);
    document.documentElement.lang = language === 'kh' ? 'km' : 'en';
  }, [theme, language]); // Run on any theme/language change

  // Fetch initial data from Supabase tables
  useEffect(() => {
    const fetchSettings = async () => {
      const { data, error } = await supabase
        .from('settings')
        .select('*')
        .eq('id', 1)
        .single();
      if (!error && data) {
        // Map database snake_case back to frontend camelCase keys
        setSettings({
          platformName: data.platform_name,
          featuredAdPrice: Number(data.featured_ad_price),
          allowGuestViewing: data.allow_guest_viewing,
          announcementEn: data.announcement_en,
          announcementKh: data.announcement_kh,
          contactAddressEn: data.contact_address_en,
          contactAddressKh: data.contact_address_kh,
          contactPhone: data.contact_phone,
          contactEmail: data.contact_email,
          contactTelegram: data.contact_telegram
        });
      }
    };
    fetchSettings();
  }, []);

  useEffect(() => {
    const fetchListings = async () => {
      const { data, error } = await supabase
        .from('listings')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && data) {
        const mapped = data.map(l => ({
          id: l.id,
          title: l.title,
          category: l.category,
          price: Number(l.price),
          condition: l.condition,
          description: l.description,
          specs: l.specs,
          location: l.location,
          phone: l.phone,
          telegram: l.telegram,
          userId: l.user_id,
          images: l.images,
          views: l.views,
          featured: l.featured,
          sold: l.sold,
          createdAt: l.created_at
        }));
        setListings(mapped);
      }
    };
    fetchListings();
  }, []);

  useEffect(() => {
    const fetchProfiles = async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('*');
      if (!error && data) {
        const mapped = data.map(p => ({
          id: p.id,
          name: p.name,
          phone: p.phone,
          location: p.location,
          role: p.role,
          status: p.status,
          avatar: p.avatar,
          registeredAt: p.registered_at
        }));
        setUsers(mapped);
      }
    };
    fetchProfiles();
  }, []);

  useEffect(() => {
    const fetchChats = async () => {
      const { data, error } = await supabase
        .from('chats')
        .select('*')
        .order('timestamp', { ascending: true });
      if (!error && data) {
        const mapped = data.map(c => ({
          id: c.id,
          listingId: c.listing_id,
          senderId: c.sender_id,
          senderName: c.sender_name,
          receiverId: c.receiver_id,
          text: c.text,
          timestamp: c.timestamp
        }));
        setChats(mapped);
      }
    };
    fetchChats();
  }, []);

  // Monitor auth state and synchronize activeUser profile details
  useEffect(() => {
    const syncSessionUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const { data: profile, error } = await supabase
          .from('profiles')
          .select('id,name,phone,location,role,status,avatar')
          .eq('id', session.user.id)
          .single();
        if (profile && !error) {
          const { data: favs } = await supabase
            .from('favorites')
            .select('listing_id')
            .eq('user_id', session.user.id);
          const favoritesArray = favs ? favs.map(f => f.listing_id) : [];
          setActiveUser({
            id: profile.id,
            name: profile.name,
            phone: profile.phone,
            location: profile.location,
            role: profile.role,
            status: profile.status,
            avatar: profile.avatar,
            email: session.user.email,
            favorites: favoritesArray
          });
        }
      } else {
        setActiveUser(null);
      }
    };

    syncSessionUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        const { data: profile, error } = await supabase
          .from('profiles')
          .select('id,name,phone,location,role,status,avatar')
          .eq('id', session.user.id)
          .single();
        if (profile && !error) {
          const { data: favs } = await supabase
            .from('favorites')
            .select('listing_id')
            .eq('user_id', session.user.id);
          const favoritesArray = favs ? favs.map(f => f.listing_id) : [];
          setActiveUser({
            id: profile.id,
            name: profile.name,
            phone: profile.phone,
            location: profile.location,
            role: profile.role,
            status: profile.status,
            avatar: profile.avatar,
            email: session.user.email,
            favorites: favoritesArray
          });
        }
      } else {
        setActiveUser(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    localStorage.setItem('ks_language', language);
    // `lang` drives font selection / hyphenation for screen readers and the
    // :lang() CSS rules; `data-lang` drives the Khmer typography overrides.
    // Khmer's BCP-47 code is "km" even though the app stores it as "kh".
    document.documentElement.lang = language === 'kh' ? 'km' : 'en';
    document.documentElement.setAttribute('data-lang', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('ks_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('ks_chats', JSON.stringify(chats));
  }, [chats]);

  // Translation function — falls back to English when a Khmer string is missing
  // so a new key never renders as a raw identifier.
  const t = (key) => {
    return translations[language]?.[key] ?? translations.en[key] ?? key;
  };

  // Shareable, bookmarkable link to a single seller's storefront.
  const getShopUrl = (userId) => {
    const { origin, pathname, search } = window.location;
    const sellerProfile = users.find(u => u.id === userId);
    const nameOrId = sellerProfile ? sellerProfile.name : userId;
    return `${origin}${pathname}${search}#/shop/${encodeURIComponent(nameOrId)}`;
  };

  // Auth Operations
  const login = async (email, password, isAdminPortal = false) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      return { success: false, errorKey: 'invalidCredentials' };
    }

    // Fetch profile
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('id,name,phone,location,role,status,avatar')
      .eq('id', data.user.id)
      .single();

    if (!profile || profileError) {
      return { success: false, errorKey: 'invalidCredentials' };
    }
    
    if (profile.status === 'blocked') {
      await supabase.auth.signOut();
      return { success: false, errorKey: 'accountBlocked' };
    }
    
    if (profile.role === 'admin' && !isAdminPortal) {
      await supabase.auth.signOut();
      return { success: false, errorKey: 'adminPortalRequired' };
    }
    
    // Fetch favorites
    const { data: favs } = await supabase
      .from('favorites')
      .select('listing_id')
      .eq('user_id', data.user.id);
      
    const favoritesArray = favs ? favs.map(f => f.listing_id) : [];

    setActiveUser({
      id: profile.id,
      name: profile.name,
      phone: profile.phone,
      location: profile.location,
      role: profile.role,
      status: profile.status,
      avatar: profile.avatar,
      email: data.user.email,
      favorites: favoritesArray
    });
    
    return { success: true };
  };

  const register = async (name, email, password, phone, location) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password
    });

    if (error) {
      console.error('Auth signup error:', error);
      return { success: false, errorKey: 'emailTaken' };
    }

    if (!data?.user?.id) {
      console.error('No user ID returned from signup');
      return { success: false, errorKey: 'fillRequired' };
    }

    const avatar = `/images/user_avatar_${Math.floor(Math.random() * 3) + 1}.jpg`;

    const { error: profileError } = await supabase
      .from('profiles')
      .upsert({
        id: data.user.id,
        name,
        phone,
        location,
        role: 'user',
        status: 'active',
        avatar
      }, { onConflict: 'id' });

    if (profileError) {
      console.error('Profile upsert error:', profileError);
      return { success: false, errorKey: 'fillRequired' };
    }

    // Auto-login after successful registration
    const favs = [];

    setActiveUser({
      id: data.user.id,
      name,
      phone,
      location,
      role: 'user',
      status: 'active',
      avatar,
      email: data.user.email,
      favorites: favs
    });

    return { success: true };
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setActiveUser(null);
  };

  const updateProfile = async (updatedData) => {
    if (!activeUser) return { success: false };
    
    const { error } = await supabase
      .from('profiles')
      .update({
        name: updatedData.name,
        phone: updatedData.phone,
        location: updatedData.location,
        avatar: updatedData.avatar
      })
      .eq('id', activeUser.id);
      
    if (error) return { success: false };
    
    const updated = { ...activeUser, ...updatedData };
    setActiveUser(updated);
    setUsers(prev => prev.map(u => u.id === activeUser.id ? updated : u));
    
    await supabase
      .from('listings')
      .update({
        phone: updatedData.phone,
        location: updatedData.location
      })
      .eq('user_id', activeUser.id);
      
    return { success: true };
  };

  // Listing Operations
  const addListing = async (listingData) => {
    if (!activeUser) return { success: false, errorKey: 'guestAlert' };

    const { data, error } = await supabase
      .from('listings')
      .insert({
        title: listingData.title,
        category: listingData.category,
        price: Number(listingData.price),
        condition: listingData.condition,
        description: listingData.description,
        specs: listingData.specs,
        location: listingData.location,
        phone: listingData.phone,
        telegram: listingData.telegram,
        user_id: activeUser.id,
        images: listingData.images,
        views: 0,
        featured: false,
        sold: false
      })
      .select()
      .single();

    if (error || !data) {
      return { success: false, errorKey: 'fillRequired' };
    }

    const mappedListing = {
      id: data.id,
      title: data.title,
      category: data.category,
      price: Number(data.price),
      condition: data.condition,
      description: data.description,
      specs: data.specs,
      location: data.location,
      phone: data.phone,
      telegram: data.telegram,
      userId: data.user_id,
      images: data.images,
      views: data.views,
      featured: data.featured,
      sold: data.sold,
      createdAt: data.created_at
    };

    setListings(prev => [mappedListing, ...prev]);
    return { success: true, listingId: mappedListing.id };
  };

  const deleteListing = async (listingId) => {
    const target = listings.find(l => l.id === listingId);
    if (!target) return false;
    
    if (activeUser && (activeUser.id === target.userId || activeUser.role === 'admin')) {
      const { error } = await supabase
        .from('listings')
        .delete()
        .eq('id', listingId);
        
      if (!error) {
        setListings(prev => prev.filter(l => l.id !== listingId));
        return true;
      }
    }
    return false;
  };

  const markAsSold = async (listingId) => {
    const target = listings.find(l => l.id === listingId);
    if (!target) return false;
    
    if (activeUser && (activeUser.id === target.userId || activeUser.role === 'admin')) {
      const { error } = await supabase
        .from('listings')
        .update({ sold: true })
        .eq('id', listingId);
        
      if (!error) {
        setListings(prev => prev.map(l => l.id === listingId ? { ...l, sold: true } : l));
        return true;
      }
    }
    return false;
  };

  const toggleFavorite = async (listingId) => {
    if (!activeUser) return false;

    const currentFavs = activeUser.favorites || [];
    const isFav = currentFavs.includes(listingId);
    
    if (isFav) {
      const { error } = await supabase
        .from('favorites')
        .delete()
        .eq('user_id', activeUser.id)
        .eq('listing_id', listingId);
        
      if (error) return false;
      
      const updatedFavs = currentFavs.filter(id => id !== listingId);
      setActiveUser(prev => ({ ...prev, favorites: updatedFavs }));
    } else {
      const { error } = await supabase
        .from('favorites')
        .insert({
          user_id: activeUser.id,
          listing_id: listingId
        });
        
      if (error) return false;
      
      const updatedFavs = [...currentFavs, listingId];
      setActiveUser(prev => ({ ...prev, favorites: updatedFavs }));
    }
    return true;
  };

  const incrementViews = async (listingId) => {
    const target = listings.find(l => l.id === listingId);
    if (!target) return;
    
    const { error } = await supabase
      .from('listings')
      .update({ views: (target.views || 0) + 1 })
      .eq('id', listingId);
      
    if (!error) {
      setListings(prev => prev.map(l => {
        if (l.id === listingId) {
          return { ...l, views: (l.views || 0) + 1 };
        }
        return l;
      }));
    }
  };

  // Chats / Messaging Operations
  const sendChatMessage = async (listingId, receiverId, text) => {
    if (!activeUser) return false;
    
    const { data, error } = await supabase
      .from('chats')
      .insert({
        listing_id: listingId,
        sender_id: activeUser.id,
        sender_name: activeUser.name,
        receiver_id: receiverId,
        text: text
      })
      .select()
      .single();
      
    if (error || !data) return false;
    
    const mappedMsg = {
      id: data.id,
      listingId: data.listing_id,
      senderId: data.sender_id,
      senderName: data.sender_name,
      receiverId: data.receiver_id,
      text: data.text,
      timestamp: data.timestamp
    };
    
    setChats(prev => [...prev, mappedMsg]);
    return true;
  };

  // Admin Controls
  const adminUpdateUserStatus = async (userId, status) => {
    if (!activeUser || activeUser.role !== 'admin') return false;
    
    const { error } = await supabase
      .from('profiles')
      .update({ status })
      .eq('id', userId);
      
    if (error) return false;
    
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        return { ...u, status };
      }
      return u;
    }));
    return true;
  };

  const adminDeleteUser = async (userId) => {
    if (!activeUser || activeUser.role !== 'admin') return false;
    
    const { error } = await supabase
      .from('profiles')
      .delete()
      .eq('id', userId);
      
    if (error) return false;
    
    setUsers(prev => prev.filter(u => u.id !== userId));
    setListings(prev => prev.filter(l => l.userId !== userId));
    return true;
  };

  const adminToggleFeatured = async (listingId) => {
    if (!activeUser || activeUser.role !== 'admin') return false;
    
    const target = listings.find(l => l.id === listingId);
    if (!target) return false;
    
    const { error } = await supabase
      .from('listings')
      .update({ featured: !target.featured })
      .eq('id', listingId);
      
    if (error) return false;
    
    setListings(prev => prev.map(l => {
      if (l.id === listingId) {
        return { ...l, featured: !l.featured };
      }
      return l;
    }));
    return true;
  };

  const adminUpdateSettings = async (newSettings) => {
    if (!activeUser || activeUser.role !== 'admin') return false;
    
    const { error } = await supabase
      .from('settings')
      .update({
        featured_ad_price: newSettings.featuredAdPrice,
        announcement_en: newSettings.announcementEn,
        announcement_kh: newSettings.announcementKh,
        contact_address_en: newSettings.contactAddressEn,
        contact_address_kh: newSettings.contactAddressKh,
        contact_phone: newSettings.contactPhone,
        contact_email: newSettings.contactEmail,
        contact_telegram: newSettings.contactTelegram
      })
      .eq('id', 1);
      
    if (error) return false;
    
    setSettings(prev => ({ ...prev, ...newSettings }));
    return true;
  };

  return (
    <AppContext.Provider value={{
      listings,
      users,
      activeUser,
      settings,
      language,
      theme,
      chats,
      searchQuery,
      selectedCategory,
      selectedLocation,
      priceRange,
      selectedCondition,
      setSearchQuery,
      setSelectedCategory,
      setSelectedLocation,
      setPriceRange,
      setSelectedCondition,
      setLanguage,
      setTheme,
      t,
      getShopUrl,
      login,
      register,
      logout,
      updateProfile,
      addListing,
      deleteListing,
      markAsSold,
      toggleFavorite,
      incrementViews,
      sendChatMessage,
      adminUpdateUserStatus,
      adminDeleteUser,
      adminToggleFeatured,
      adminUpdateSettings
    }}>
      {children}
    </AppContext.Provider>
  );
};
