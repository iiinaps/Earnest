const STORAGE_KEY = "earnest-state-v2";
const STORAGE_BACKUP_KEY = "earnest-state-v2-backup";
const WALLET_STORAGE_KEY = "earnest-wallets-v1";
const WALLET_STORAGE_BACKUP_KEY = "earnest-wallets-v1-backup";
const BOOK_STORAGE_KEY = "earnest-books-v1";
const BOOK_STORAGE_BACKUP_KEY = "earnest-books-v1-backup";
const INDEXED_DB_NAME = "earnest-storage";
const INDEXED_DB_STORE = "keyval";
const AUTH_USERS_KEY = "earnest-users-v1";
const AUTH_SESSION_KEY = "earnest-active-user-v1";
const ADMIN_KEY_HASH = "af41af0d2ca0439f9dcf35e15c4ba561ab3cf1c7565bf53bb99f27313f0477db";
const ADMIN_KEY_FALLBACK_HASH = "3f2a3d18";
const MAX_PIN_ATTEMPTS = 5;
const LOCK_DURATION_MS = 5 * 60 * 1000;
const SESSION_TIMEOUT_MS = 15 * 60 * 1000;
const SESSION_ACTIVITY_EVENTS = ["click", "keydown", "pointerdown", "touchstart"];
const DEFAULT_CURRENCY = "PHP";
const NO_BOOK = "__no_book__";
const NO_BOOK_LABEL = "No current book";
const ADD_BOOK_OPTION = "__add_book__";
const CHAT_CREDIT_OPTION_PREFIX = "__credit__:";
const DEFAULT_BOOKS = ["General", "House Rent", "Food", "Grocery", "Transportation"];
const SUBSCRIPTION_CATALOG = [
  "Custom Subscription", "Custom Bills",
  "Netflix", "Amazon Prime", "Disney+", "YouTube Premium", "HBO Max", "Tencent Video", "iQIYI", "Paramount+", "Hulu", "Peacock",
  "Spotify", "Apple Music", "YouTube Music", "Amazon Music", "Audible",
  "Microsoft 365", "Google One", "Adobe Creative Cloud", "ChatGPT Plus", "Claude", "Dropbox", "Canva Pro", "Zoom", "Notion", "Grammarly", "Figma",
  "Strava", "Nike Run Club", "Fitbit Premium", "MyFitnessPal", "adidas Running", "Peloton",
  "Shopee VIP", "Lazada", "Xbox Game Pass", "PlayStation Plus", "Nintendo Switch Online",
  "Duolingo Plus", "Coursera Plus", "Skillshare", "LinkedIn Premium", "Tinder Plus", "Bumble Boost", "iCloud+",
  "Electricity (Meralco or local utility)", "Water (Maynilad / Manila Water / local provider)", "Rent / Housing", "Internet (PLDT, Converge, Globe Fiber)",
  "Mobile Postpaid Plan", "Prepaid Load", "LPG / Cooking Gas", "Home Association Dues", "Garbage / Waste Fees",
  "SSS contribution", "PhilHealth contribution", "Pag-IBIG contribution", "Taxes (BIR)",
  "Groceries / food budget", "Transportation (fuel or commute)", "School tuition / allowance", "Childcare / helper salary", "Gym / fitness apps", "Insurance",
  "Credit card payments", "Personal loans", "Car loan amortization", "Motorcycle loan", "Salary loan", "BNPL",
];
const CREDIT_CARD_SKINS = [
  {
    keywords: ["bpi rewards", "bpirewards"],
    url: "assets/icons/ccskins/BPIrewards.jpg",
  },
];
const FOOD_BOOK_NAME = "Food";
const FOOD_TAGS = [
  "breakfast",
  "brunch",
  "lunch",
  "dinner",
  "meal",
  "snack",
  "restaurant",
  "carinderia",
  "canteen",
  "jollibee",
  "jolibee",
  "kfc",
  "mcdonald",
  "mcdo",
  "chowking",
  "mang inasal",
  "greenwich",
  "shakey",
  "fishball",
  "fish ball",
  "kwek kwek",
  "pares",
  "siomai",
  "shawarma",
  "burger",
  "pizza",
  "coffee",
  "milktea",
  "milk tea",
  "grabfood",
  "foodpanda",
  "takeout",
  "eat out",
];
const DEFAULT_RATES = {
  PHP: 1,
  USD: 56,
  AED: 15.25,
  SGD: 41.3,
  EUR: 61,
  JPY: 0.38,
  GBP: 71.5,
  THB: 1.55,
  VND: 0.0022,
  HKD: 7.15,
};
const DEFAULT_RATE_SOURCE = "Manual starter rates";
const LIVE_RATE_SOURCE = "Frankfurter API (European Central Bank reference rates)";
const MORNINGSTAR_RATE_NOTE = "Morningstar/WM Refinitiv rates require licensed access.";
const PH_BANK_HOLIDAYS = {
  2025: [
    "2025-01-01","2025-01-29","2025-04-09","2025-04-17","2025-04-18","2025-04-19","2025-05-01","2025-06-12",
    "2025-08-21","2025-08-25","2025-11-01","2025-11-30","2025-12-08","2025-12-24","2025-12-25","2025-12-30","2025-12-31",
  ],
  2026: [
    "2026-01-01","2026-02-17","2026-03-20","2026-04-02","2026-04-03","2026-04-04","2026-04-09","2026-05-01","2026-06-12",
    "2026-08-21","2026-08-31","2026-11-01","2026-11-02","2026-11-30","2026-12-08","2026-12-24","2026-12-25","2026-12-30","2026-12-31",
  ],
};
const FRANKFURTER_ACTIVE_CURRENCIES = {
  AED: "United Arab Emirates Dirham",
  AFN: "Afghan Afghani",
  ALL: "Albanian Lek",
  AMD: "Armenian Dram",
  ANG: "Netherlands Antillean Gulden",
  AOA: "Angolan Kwanza",
  ARS: "Argentine Peso",
  AUD: "Australian Dollar",
  AWG: "Aruban Florin",
  AZN: "Azerbaijani Manat",
  BAM: "Bosnia and Herzegovina Convertible Mark",
  BBD: "Barbadian Dollar",
  BDT: "Bangladeshi Taka",
  BGN: "Bulgarian Lev",
  BHD: "Bahraini Dinar",
  BIF: "Burundian Franc",
  BMD: "Bermudian Dollar",
  BND: "Brunei Dollar",
  BOB: "Bolivian Boliviano",
  BRL: "Brazilian Real",
  BSD: "Bahamian Dollar",
  BTN: "Bhutanese Ngultrum",
  BWP: "Botswana Pula",
  BYN: "Belarusian Ruble",
  BZD: "Belize Dollar",
  CAD: "Canadian Dollar",
  CDF: "Congolese Franc",
  CHF: "Swiss Franc",
  CLP: "Chilean Peso",
  CNH: "Chinese Renminbi Yuan Offshore",
  CNY: "Chinese Renminbi Yuan",
  COP: "Colombian Peso",
  CRC: "Costa Rican Colon",
  CUP: "Cuban Peso",
  CVE: "Cape Verdean Escudo",
  CZK: "Czech Koruna",
  DJF: "Djiboutian Franc",
  DKK: "Danish Krone",
  DOP: "Dominican Peso",
  DZD: "Algerian Dinar",
  EGP: "Egyptian Pound",
  ERN: "Eritrean Nakfa",
  ETB: "Ethiopian Birr",
  EUR: "Euro",
  FJD: "Fijian Dollar",
  FKP: "Falkland Pound",
  GBP: "British Pound",
  GEL: "Georgian Lari",
  GGP: "Guernsey Pound",
  GHS: "Ghanaian Cedi",
  GIP: "Gibraltar Pound",
  GMD: "Gambian Dalasi",
  GNF: "Guinean Franc",
  GTQ: "Guatemalan Quetzal",
  GYD: "Guyanese Dollar",
  HKD: "Hong Kong Dollar",
  HNL: "Honduran Lempira",
  HTG: "Haitian Gourde",
  HUF: "Hungarian Forint",
  IDR: "Indonesian Rupiah",
  ILS: "Israeli New Shekel",
  IMP: "Isle of Man Pound",
  INR: "Indian Rupee",
  IQD: "Iraqi Dinar",
  IRR: "Iranian Rial",
  ISK: "Icelandic Krona",
  JEP: "Jersey Pound",
  JMD: "Jamaican Dollar",
  JOD: "Jordanian Dinar",
  JPY: "Japanese Yen",
  KES: "Kenyan Shilling",
  KGS: "Kyrgyzstani Som",
  KHR: "Cambodian Riel",
  KMF: "Comorian Franc",
  KRW: "South Korean Won",
  KWD: "Kuwaiti Dinar",
  KYD: "Cayman Islands Dollar",
  KZT: "Kazakhstani Tenge",
  LAK: "Lao Kip",
  LBP: "Lebanese Pound",
  LKR: "Sri Lankan Rupee",
  LRD: "Liberian Dollar",
  LSL: "Lesotho Loti",
  LYD: "Libyan Dinar",
  MAD: "Moroccan Dirham",
  MDL: "Moldovan Leu",
  MGA: "Malagasy Ariary",
  MKD: "Macedonian Denar",
  MMK: "Myanmar Kyat",
  MNT: "Mongolian Togrog",
  MOP: "Macanese Pataca",
  MRO: "Mauritanian Ouguiya",
  MRU: "Mauritanian Ouguiya",
  MUR: "Mauritian Rupee",
  MVR: "Maldivian Rufiyaa",
  MWK: "Malawian Kwacha",
  MXN: "Mexican Peso",
  MYR: "Malaysian Ringgit",
  MZN: "Mozambican Metical",
  NAD: "Namibian Dollar",
  NGN: "Nigerian Naira",
  NIO: "Nicaraguan Cordoba",
  NOK: "Norwegian Krone",
  NPR: "Nepalese Rupee",
  NZD: "New Zealand Dollar",
  OMR: "Omani Rial",
  PAB: "Panamanian Balboa",
  PEN: "Peruvian Sol",
  PGK: "Papua New Guinean Kina",
  PHP: "Philippine Peso",
  PKR: "Pakistani Rupee",
  PLN: "Polish Zloty",
  PYG: "Paraguayan Guarani",
  QAR: "Qatari Riyal",
  RON: "Romanian Leu",
  RSD: "Serbian Dinar",
  RUB: "Russian Ruble",
  RWF: "Rwandan Franc",
  SAR: "Saudi Riyal",
  SBD: "Solomon Islands Dollar",
  SCR: "Seychellois Rupee",
  SDG: "Sudanese Pound",
  SEK: "Swedish Krona",
  SGD: "Singapore Dollar",
  SHP: "Saint Helenian Pound",
  SLE: "New Leone",
  SOS: "Somali Shilling",
  SRD: "Surinamese Dollar",
  SSP: "South Sudanese Pound",
  STN: "Sao Tome and Principe Second Dobra",
  SVC: "Salvadoran Colon",
  SYP: "Syrian Pound",
  SZL: "Swazi Lilangeni",
  THB: "Thai Baht",
  TJS: "Tajikistani Somoni",
  TMT: "Turkmenistani Manat",
  TND: "Tunisian Dinar",
  TOP: "Tongan Pa'anga",
  TRY: "Turkish Lira",
  TTD: "Trinidad and Tobago Dollar",
  TWD: "New Taiwan Dollar",
  TZS: "Tanzanian Shilling",
  UAH: "Ukrainian Hryvnia",
  UGX: "Ugandan Shilling",
  USD: "United States Dollar",
  UYU: "Uruguayan Peso",
  UZS: "Uzbekistan Som",
  VES: "Venezuelan Bolivar Soberano",
  VND: "Vietnamese Dong",
  VUV: "Vanuatu Vatu",
  WST: "Samoan Tala",
  XAF: "Central African CFA Franc",
  XAG: "Silver",
  XAU: "Gold",
  XCD: "East Caribbean Dollar",
  XCG: "Caribbean Guilder",
  XOF: "West African CFA Franc",
  XPD: "Palladium",
  XPF: "CFP Franc",
  XPT: "Platinum",
  YER: "Yemeni Rial",
  ZAR: "South African Rand",
  ZMW: "Zambian Kwacha",
  ZWG: "Zimbabwe Gold",
};
const CURRENCY_META_OVERRIDES = {
  PHP: { locale: "en-PH", label: "Philippine Peso", flag: "PH" },
  USD: { locale: "en-US", label: "US Dollar", flag: "US" },
  AED: { locale: "en-AE", label: "UAE Dirham", flag: "AE" },
  SGD: { locale: "en-SG", label: "Singapore Dollar", flag: "SG" },
  EUR: { locale: "de-DE", label: "Euro", flag: "EU" },
  JPY: { locale: "ja-JP", label: "Japanese Yen", flag: "JP" },
  GBP: { locale: "en-GB", label: "British Pound", flag: "GB" },
  THB: { locale: "th-TH", label: "Thai Baht", flag: "TH" },
  VND: { locale: "vi-VN", label: "Vietnamese Dong", flag: "VN" },
  HKD: { locale: "zh-HK", label: "Hong Kong Dollar", flag: "HK" },
};
const CURRENCY_META = Object.fromEntries(Object.entries(FRANKFURTER_ACTIVE_CURRENCIES).map(([code, label]) => [
  code,
  {
    locale: "en-US",
    code,
    label,
    flag: code.slice(0, 2),
    ...(CURRENCY_META_OVERRIDES[code] || {}),
  },
]));
const DEFAULT_VISIBLE_CURRENCIES = ["PHP", "USD", "AED", "JPY", "SGD", "EUR", "GBP", "THB", "VND", "HKD"];
const BOOK_COLOR_PALETTE = [
  "#ff8fa3",
  "#ff9f6e",
  "#ffd166",
  "#f4e76e",
  "#b7f27a",
  "#63e6a7",
  "#70e1d7",
  "#67d5ff",
  "#7fb3ff",
  "#a5a6ff",
  "#c7a5ff",
  "#f0a6ff",
  "#ff95d6",
  "#ffaec0",
  "#9bf6c4",
];
const GOAL_ICONS = {
  money: "assets/icons/goals/money.svg",
  bank: "assets/icons/goals/bank.svg",
  house: "assets/icons/goals/house.svg",
  car: "assets/icons/goals/car.svg",
  plane: "assets/icons/goals/plane.svg",
  phone: "assets/icons/goals/phone.svg",
  target: "assets/icons/goals/target.svg",
  piggy: "assets/icons/goals/piggy.svg",
  briefcase: "assets/icons/goals/briefcase.svg",
  shield: "assets/icons/goals/shield.svg",
};
const LOGIN_MESSAGES = [
  "Turn every peso into a plan.",
  "Small logs. Big control.",
  "Your money, finally organized.",
  "Spend smarter. Save louder.",
  "Budget like future-you is watching.",
  "Know where every peso goes.",
  "Cash clarity starts here.",
  "Track less stress. Save more.",
  "A cockpit for your cash.",
  "Make spending visible.",
  "Your wallet, but wiser.",
  "Build wealth one log at a time.",
  "Less guessing. More saving.",
  "Every goal needs a tracker.",
  "Make your money behave.",
  "Save with intent.",
  "The budget tracker with bite.",
  "Your private money command center.",
];
const PROTECTED_ATTRIBUTION = {
  signature: "e9244512",
  parts: [
    "Q3JlYXRlZCBieSBOYXBvbGVvbiBJSUkgUC4gRGVsb3MgU2FudG9z",
    "aHR0cHM6Ly93d3cubGlua2VkaW4uY29tL2luL2lpaW5hcHMv",
    "bGlua2VkaW4uY29tL2luL2lpaW5hcHM=",
    "Rm9yIGZlZWRiYWNrLCBzdWdnZXN0aW9ucywgb3IgYnVnIGlzc3VlcywgcGxlYXNlIG1lc3NhZ2UgbWUu",
    "RG9uYXRlIHZpYSBHQ2FzaDo=",
    "MDkxNTc2ODczODE=",
    "QWxsIHRoZXNlIHdlcmUgY3JlYXRlZCB1c2luZyBDb2RleCBDaGF0R1BULiBQbGVhc2Ugc3VwcG9ydCBtZSBieSBkb25hdGluZyBhbnkgYW1vdW50IHRvIG1haW50YWluIHRoZSBzZXJ2ZXIgY29zdCBhbmQgdG8gbWFrZSBtb3JlIGFjY2Vzc2libGUgdG9vbHMgbGlrZSB0aGVzZS4=",
  ],
};

let activeUserId = readActiveUserId();
const state = loadState();
let chartHitRegions = [];
let draggedBookName = "";
let draggedWalletId = "";
let promotingWalletId = "";
let calculatorExpression = "";
let currencyPickerEventsBound = false;
let incomeActivityLimit = 4;
let expenseActivityLimit = 4;
const DEFAULT_WALLET_NAME = "Current Wallet";
let walletModalState = { mode: "add", walletId: "" };
let bookTabModalState = { bookName: "", color: "" };
let goalEditModalState = { goalId: "", color: "" };
let creditAccountModalState = { accountId: "", color: "#7ba6ff" };
let installmentModalState = { installmentId: "", manualDueDate: false };
let subscriptionModalState = { subscriptionId: "" };
let calendarEventModalState = { eventId: "", date: "" };
let pendingCurrencyChange = null;
let pendingWalletChoiceEntry = null;
let pendingDuplicateWallet = null;
const searchableCurrencyPickers = new Map();
const searchableCardTypePickers = new Map();
const searchableChatLogPickers = new Map();
let pendingImportedWallets = [];
let pendingImportedState = null;
let storageWarningShown = false;
let toastTimer = 0;
let loginFadeTimer = 0;
let loginQuoteTimer = 0;
let currentLoginMessage = "";
let sessionTimer = 0;
let sessionTimedOutNotice = false;
let cardTypePickerEventsBound = false;
let chatLogPickerEventsBound = false;
let creditAccountColorDrag = { active: false, pointerId: null, startX: 0, startScrollLeft: 0 };

const elements = {
  tabPages: document.querySelectorAll("[data-tab-page]"),
  dockItems: document.querySelectorAll("[data-tab-target]"),
  dock: document.querySelector(".dock"),
  toastMessage: document.querySelector("#toast-message"),
  loginScreen: document.querySelector("#login-screen"),
  loginTitle: document.querySelector("#login-title"),
  loginCopy: document.querySelector("#login-copy"),
  loginForm: document.querySelector("#login-form"),
  loginUser: document.querySelector("#login-user"),
  loginPin: document.querySelector("#login-pin"),
  loginError: document.querySelector("#login-error"),
  loginSubmit: document.querySelector("#login-submit"),
  createUserForm: document.querySelector("#create-user-form"),
  createUserName: document.querySelector("#create-user-name"),
  createUserPin: document.querySelector("#create-user-pin"),
  deleteLoginUser: document.querySelector("#delete-login-user"),
  settingsToggle: document.querySelector("#settings-toggle"),
  settingsPanel: document.querySelector("#settings-panel"),
  settingsClose: document.querySelector("#settings-close"),
  settingsCurrencySelect: document.querySelector("#settings-currency-select"),
  settingsCurrencyFlag: document.querySelector("#settings-currency-flag"),
  themeSelect: document.querySelector("#theme-select"),
  languageSelect: document.querySelector("#language-select"),
  activeUserLabel: document.querySelector("#active-user-label"),
  settingsAddUser: document.querySelector("#settings-add-user"),
  settingsDeleteUser: document.querySelector("#settings-delete-user"),
  accountDeleteModal: document.querySelector("#account-delete-modal"),
  accountDeleteModalClose: document.querySelector("#account-delete-modal-close"),
  accountDeleteModalCancel: document.querySelector("#account-delete-modal-cancel"),
  accountDeleteModalConfirm: document.querySelector("#account-delete-modal-confirm"),
  accountDeleteMpin: document.querySelector("#account-delete-mpin"),
  accountDeleteError: document.querySelector("#account-delete-error"),
  currencyChangeModal: document.querySelector("#currency-change-modal"),
  currencyChangeClose: document.querySelector("#currency-change-close"),
  currencyChangeCancel: document.querySelector("#currency-change-cancel"),
  currencyChangeConfirm: document.querySelector("#currency-change-confirm"),
  currencyChangeHeading: document.querySelector("#currency-change-heading"),
  currencyChangeCopy: document.querySelector("#currency-change-copy"),
  protectedAttribution: document.querySelector("#protected-attribution"),
  logoutUser: document.querySelector("#logout-user"),
  heroGreeting: document.querySelector("#hero-greeting"),
  heroPhotoPreview: document.querySelector("#hero-photo-preview"),
  heroPhotoUpload: document.querySelector("#hero-photo-upload"),
  heroPhotoRemove: document.querySelector("#hero-photo-remove"),
  heroPhotoInput: document.querySelector("#hero-photo-input"),
  chatFeed: document.querySelector("#chat-feed"),
  chatForm: document.querySelector("#chat-form"),
  chatInput: document.querySelector("#chat-input"),
  addCreditAccountHeader: document.querySelector("#add-credit-account-header"),
  chatLogTargetLabel: document.querySelector("#chat-log-target-label"),
  chatLogBookSelect: document.querySelector("#chat-log-book-select"),
  expenseCreditCardTabs: document.querySelector("#expense-credit-card-tabs"),
  walletPromptToggle: document.querySelector("#wallet-prompt-toggle"),
  walletPromptCopy: document.querySelector("#wallet-prompt-copy"),
  spentTotal: document.querySelector("#spent-total"),
  remainingBudget: document.querySelector("#remaining-budget"),
  editSpentTotal: document.querySelector("#edit-spent-total"),
  editBudgetTotal: document.querySelector("#edit-budget-total"),
  ledgerList: document.querySelector("#ledger-list"),
  logbookBookTabs: document.querySelector("#logbook-book-tabs"),
  entryCount: document.querySelector("#entry-count"),
  budgetInput: document.querySelector("#budget-input"),
  saveBudget: document.querySelector("#save-budget"),
  exportCsv: document.querySelector("#export-csv"),
  clearData: document.querySelector("#clear-data"),
  clearDataModal: document.querySelector("#clear-data-modal"),
  clearDataModalClose: document.querySelector("#clear-data-modal-close"),
  clearDataModalCancel: document.querySelector("#clear-data-modal-cancel"),
  clearDataModalConfirm: document.querySelector("#clear-data-modal-confirm"),
  clearDataMpin: document.querySelector("#clear-data-mpin"),
  clearDataError: document.querySelector("#clear-data-error"),
  backupModal: document.querySelector("#backup-modal"),
  backupModalClose: document.querySelector("#backup-modal-close"),
  backupModalCancel: document.querySelector("#backup-modal-cancel"),
  backupModalForm: document.querySelector("#backup-modal-form"),
  backupFileName: document.querySelector("#backup-file-name"),
  seedDemo: document.querySelector("#seed-demo"),
  currencySelect: document.querySelector("#currency-select"),
  currencySelectFlag: document.querySelector("#currency-select-flag"),
  converterAmount: document.querySelector("#converter-amount"),
  converterFrom: document.querySelector("#converter-from"),
  converterFromFlag: document.querySelector("#converter-from-flag"),
  converterTo: document.querySelector("#converter-to"),
  converterToFlag: document.querySelector("#converter-to-flag"),
  converterResult: document.querySelector("#converter-result"),
  converterOutputAmount: document.querySelector("#converter-output-amount"),
  converterSwap: document.querySelector("#converter-swap"),
  copyConverterInput: document.querySelector("#copy-converter-input"),
  copyConverterOutput: document.querySelector("#copy-converter-output"),
  calculatorDisplay: document.querySelector("#calculator-display"),
  copyCalculator: document.querySelector("#copy-calculator"),
  calculatorPad: document.querySelector("#calculator-pad"),
  scanReceipt: document.querySelector("#scan-receipt"),
  rateList: document.querySelector("#rate-list"),
  rateForm: document.querySelector("#rate-form"),
  rateCurrency: document.querySelector("#rate-currency"),
  rateCurrencyFlag: document.querySelector("#rate-currency-flag"),
  rateValue: document.querySelector("#rate-value"),
  refreshRates: document.querySelector("#refresh-rates"),
  ratesUpdated: document.querySelector("#rates-updated"),
  ratesSource: document.querySelector("#rates-source"),
  exchangeCurrencyOptions: document.querySelector("#exchange-currency-options"),
  bookSelect: document.querySelector("#book-select"),
  addBookHeader: document.querySelector("#add-book-header"),
  statsDateFrom: document.querySelector("#stats-date-from"),
  statsDateTo: document.querySelector("#stats-date-to"),
  statsDateClear: document.querySelector("#stats-date-clear"),
  addGoalQuick: document.querySelector("#add-goal-quick"),
  goalModal: document.querySelector("#goal-modal"),
  goalModalClose: document.querySelector("#goal-modal-close"),
  goalModalCancel: document.querySelector("#goal-modal-cancel"),
  goalTypeGrid: document.querySelector("#goal-type-grid"),
  goalForm: document.querySelector("#goal-form"),
  goalName: document.querySelector("#goal-name"),
  goalTarget: document.querySelector("#goal-target"),
  goalSaved: document.querySelector("#goal-saved"),
  goalIcon: document.querySelector("#goal-icon"),
  goalWallet: document.querySelector("#goal-wallet"),
  goalDeleteLock: document.querySelector("#goal-delete-lock"),
  goalList: document.querySelector("#goal-list"),
  goalEditModal: document.querySelector("#goal-edit-modal"),
  goalEditTitle: document.querySelector("#goal-edit-title"),
  goalEditForm: document.querySelector("#goal-edit-form"),
  goalEditName: document.querySelector("#goal-edit-name"),
  goalEditTarget: document.querySelector("#goal-edit-target"),
  goalEditSaved: document.querySelector("#goal-edit-saved"),
  goalEditIcon: document.querySelector("#goal-edit-icon"),
  goalEditWallet: document.querySelector("#goal-edit-wallet"),
  goalEditDeleteLock: document.querySelector("#goal-edit-delete-lock"),
  goalEditColorPalette: document.querySelector("#goal-edit-color-palette"),
  goalEditClose: document.querySelector("#goal-edit-close"),
  goalEditCancel: document.querySelector("#goal-edit-cancel"),
  noBookCta: document.querySelector("#no-book-cta"),
  bookForm: document.querySelector("#book-form"),
  bookInput: document.querySelector("#book-input"),
  bookModal: document.querySelector("#book-modal"),
  bookModalClose: document.querySelector("#book-modal-close"),
  bookModalCancel: document.querySelector("#book-modal-cancel"),
  bookModalForm: document.querySelector("#book-modal-form"),
  bookModalInput: document.querySelector("#book-modal-input"),
  bookTabModal: document.querySelector("#book-tab-modal"),
  bookTabModalTitle: document.querySelector("#book-tab-modal-title"),
  bookTabModalClose: document.querySelector("#book-tab-modal-close"),
  bookTabModalCancel: document.querySelector("#book-tab-modal-cancel"),
  bookTabModalForm: document.querySelector("#book-tab-modal-form"),
  bookTabModalInput: document.querySelector("#book-tab-modal-input"),
  bookTabPalette: document.querySelector("#book-tab-palette"),
  bookSuggestions: document.querySelector("#book-suggestions"),
  chatRenameBook: document.querySelector("#chat-rename-book"),
  chatDeleteBook: document.querySelector("#chat-delete-book"),
  activeBookTitle: document.querySelector("#active-book-title"),
  overviewBookSelect: document.querySelector("#overview-book-select"),
  addBookQuick: document.querySelector("#add-book-quick"),
  overviewBookChips: document.querySelector("#overview-book-chips"),
  overviewTrack: document.querySelector("#overview-track"),
  renameBook: document.querySelector("#rename-book"),
  deleteBook: document.querySelector("#delete-book"),
  booksChart: document.querySelector("#books-chart"),
  chartLegend: document.querySelector("#chart-legend"),
  chartTooltip: document.querySelector("#chart-tooltip"),
  chartDetail: document.querySelector("#chart-detail"),
  chartTotalValue: document.querySelector("#chart-total-value"),
  chartTotalLabel: document.querySelector("#chart-total-label"),
  chartLiquidCash: document.querySelector("#chart-liquid-cash"),
  tipsList: document.querySelector("#tips-list"),
  reminderForm: document.querySelector("#reminder-form"),
  reminderNote: document.querySelector("#reminder-note"),
  reminderTime: document.querySelector("#reminder-time"),
  reminderStatus: document.querySelector("#reminder-status"),
  calendarPrev: document.querySelector("#calendar-prev"),
  calendarNext: document.querySelector("#calendar-next"),
  calendarMonthLabel: document.querySelector("#calendar-month-label"),
  calendarGrid: document.querySelector("#calendar-grid"),
  calendarSummaryList: document.querySelector("#calendar-summary-list"),
  addWalletQuick: document.querySelector("#add-wallet-quick"),
  walletBackup: document.querySelector("#wallet-backup"),
  walletImportButton: document.querySelector("#wallet-import-button"),
  walletImportFile: document.querySelector("#wallet-import-file"),
  walletModal: document.querySelector("#wallet-modal"),
  walletModalTitle: document.querySelector("#wallet-modal-title"),
  walletModalClose: document.querySelector("#wallet-modal-close"),
  walletModalCancel: document.querySelector("#wallet-modal-cancel"),
  walletModalForm: document.querySelector("#wallet-modal-form"),
  walletModalCoreFields: document.querySelector("#wallet-modal-core-fields"),
  walletModalNameBlock: document.querySelector("#wallet-modal-name-block"),
  walletExpenseInstructions: document.querySelector("#wallet-expense-instructions"),
  walletModalSubmit: document.querySelector("#wallet-modal-submit"),
  walletModalType: document.querySelector("#wallet-modal-type"),
  walletModalName: document.querySelector("#wallet-modal-name"),
  walletModalAmount: document.querySelector("#wallet-modal-amount"),
  walletModalAmountError: document.querySelector("#wallet-modal-amount-error"),
  walletDuplicateModal: document.querySelector("#wallet-duplicate-modal"),
  walletDuplicateCopy: document.querySelector("#wallet-duplicate-copy"),
  walletDuplicateCancel: document.querySelector("#wallet-duplicate-cancel"),
  walletDuplicateKeep: document.querySelector("#wallet-duplicate-keep"),
  walletImportModal: document.querySelector("#wallet-import-modal"),
  walletImportCopy: document.querySelector("#wallet-import-copy"),
  walletImportCancel: document.querySelector("#wallet-import-cancel"),
  walletImportKeep: document.querySelector("#wallet-import-keep"),
  walletImportReplace: document.querySelector("#wallet-import-replace"),
  walletChoiceModal: document.querySelector("#wallet-choice-modal"),
  walletChoiceTitle: document.querySelector("#wallet-choice-title"),
  walletChoiceCopy: document.querySelector("#wallet-choice-copy"),
  walletChoiceList: document.querySelector("#wallet-choice-list"),
  walletChoiceClose: document.querySelector("#wallet-choice-close"),
  walletChoiceCancel: document.querySelector("#wallet-choice-cancel"),
  walletList: document.querySelector("#wallet-list"),
  walletTotal: document.querySelector("#wallet-total"),
  privacyToggle: document.querySelector("#privacy-toggle"),
  privacyToggleIcon: document.querySelector("#privacy-toggle-icon"),
  walletTotalSecondary: document.querySelector("#wallet-total-secondary"),
  walletCount: document.querySelector("#wallet-count"),
  walletTotalSpent: document.querySelector("#wallet-total-spent"),
  walletTransferForm: document.querySelector("#wallet-transfer-form"),
  transferFromWallet: document.querySelector("#transfer-from-wallet"),
  transferToWallet: document.querySelector("#transfer-to-wallet"),
  walletTransferSwap: document.querySelector("#wallet-transfer-swap"),
  transferMax: document.querySelector("#transfer-max"),
  transferAmount: document.querySelector("#transfer-amount"),
  transferError: document.querySelector("#transfer-error"),
  paydayForm: document.querySelector("#payday-form"),
  paydayModal: document.querySelector("#payday-modal"),
  paydayModalClose: document.querySelector("#payday-modal-close"),
  paydayModalCancel: document.querySelector("#payday-modal-cancel"),
  paydayToggle: document.querySelector("#payday-toggle"),
  paydayDate: document.querySelector("#payday-date"),
  paydayCountdown: document.querySelector("#payday-countdown"),
  paydayDateLabel: document.querySelector("#payday-date-label"),
  calendarEventModal: document.querySelector("#calendar-event-modal"),
  calendarEventClose: document.querySelector("#calendar-event-close"),
  calendarEventCancel: document.querySelector("#calendar-event-cancel"),
  calendarEventForm: document.querySelector("#calendar-event-form"),
  calendarEventDate: document.querySelector("#calendar-event-date"),
  calendarEventTitleInput: document.querySelector("#calendar-event-title-input"),
  calendarEventNote: document.querySelector("#calendar-event-note"),
  calendarEventTime: document.querySelector("#calendar-event-time"),
  calendarEventDueDate: document.querySelector("#calendar-event-due-date"),
  calendarEventReminderToggle: document.querySelector("#calendar-event-reminder-toggle"),
  calendarEventBlockToggle: document.querySelector("#calendar-event-block-toggle"),
  calendarEventList: document.querySelector("#calendar-event-list"),
  incomeForm: document.querySelector("#income-form"),
  incomeSource: document.querySelector("#income-source"),
  incomeAmount: document.querySelector("#income-amount"),
  incomeDate: document.querySelector("#income-date"),
  recentIncomeList: document.querySelector("#recent-income-list"),
  recentExpenseList: document.querySelector("#recent-expense-list"),
  incomeSeeMore: document.querySelector("#income-see-more"),
  expenseSeeMore: document.querySelector("#expense-see-more"),
  subscriptionForm: document.querySelector("#subscription-form"),
  addSubscription: document.querySelector("#add-subscription"),
  subscriptionModal: document.querySelector("#subscription-modal"),
  subscriptionClose: document.querySelector("#subscription-close"),
  subscriptionCancel: document.querySelector("#subscription-cancel"),
  subscriptionName: document.querySelector("#subscription-name"),
  subscriptionSuggestions: document.querySelector("#subscription-suggestions"),
  subscriptionCustomName: document.querySelector("#subscription-custom-name"),
  subscriptionAmount: document.querySelector("#subscription-amount"),
  subscriptionDate: document.querySelector("#subscription-date"),
  subscriptionWallet: document.querySelector("#subscription-wallet"),
  subscriptionCycle: document.querySelector("#subscription-cycle"),
  subscriptionList: document.querySelector("#subscription-list"),
  addCreditAccount: document.querySelector("#add-credit-account"),
  addInstallment: document.querySelector("#add-installment"),
  creditAccountList: document.querySelector("#credit-account-list"),
  creditAccountModal: document.querySelector("#credit-account-modal"),
  creditAccountForm: document.querySelector("#credit-account-form"),
  creditAccountClose: document.querySelector("#credit-account-close"),
  creditAccountCancel: document.querySelector("#credit-account-cancel"),
  creditAccountName: document.querySelector("#credit-account-name"),
  creditAccountLimit: document.querySelector("#credit-account-limit"),
  creditAccountDue: document.querySelector("#credit-account-due"),
  creditAccountStatement: document.querySelector("#credit-account-statement"),
  creditAccountAmountDue: document.querySelector("#credit-account-amount-due"),
  creditAccountType: document.querySelector("#credit-account-type"),
  creditAccountCustomTypeBlock: document.querySelector("#credit-account-custom-type-block"),
  creditAccountCustomType: document.querySelector("#credit-account-custom-type"),
  creditAccountColorPalette: document.querySelector("#credit-account-color-palette"),
  installmentModal: document.querySelector("#installment-modal"),
  installmentClose: document.querySelector("#installment-close"),
  installmentCancel: document.querySelector("#installment-cancel"),
  creditForm: document.querySelector("#credit-form"),
  creditItemName: document.querySelector("#credit-item-name"),
  creditCardUsed: document.querySelector("#credit-card-used"),
  creditStoreName: document.querySelector("#credit-store-name"),
  creditTotalTransaction: document.querySelector("#credit-total-transaction"),
  creditPurchaseDate: document.querySelector("#credit-purchase-date"),
  creditInstallmentMonths: document.querySelector("#credit-installment-months"),
  creditMonthlyPayment: document.querySelector("#credit-monthly-payment"),
  creditLeftToPay: document.querySelector("#credit-left-to-pay"),
  creditLastDueDate: document.querySelector("#credit-last-due-date"),
  creditInterestInfo: document.querySelector("#credit-interest-info"),
  creditInterestToggle: document.querySelector("#credit-interest-toggle"),
  creditBnplToggle: document.querySelector("#credit-bnpl-toggle"),
  creditBnplDelay: document.querySelector("#credit-bnpl-delay"),
  creditBnplOptionsRow: document.querySelector("#credit-bnpl-options-row"),
  creditBnplCustomBlock: document.querySelector("#credit-bnpl-custom-block"),
  creditBnplCustomDelay: document.querySelector("#credit-bnpl-custom-delay"),
  creditList: document.querySelector("#credit-list"),
  messageTemplate: document.querySelector("#message-template"),
  entryTemplate: document.querySelector("#entry-template"),
  assetTemplate: document.querySelector("#asset-template"),
};

window.handleNativeReceiptScan = handleNativeReceiptScan;
window.handleReminderPermissionResult = handleReminderPermissionResult;

bootstrap();

async function bootstrap() {
  await hydrateStateFromIndexedDb({ render: false });
  applyTheme(state.theme || "default");
  populateCurrencyControls();
  setupSearchableCreditAccountTypeSelect();
  populateBookControls();
  switchTab(state.activeTab || "chat", { persist: false });
  elements.themeSelect.value = state.theme || "default";
  elements.languageSelect.value = state.language || "en";
  populateSubscriptionSuggestions();

  if (state.chat.length === 0) {
    addAssistantMessage(
      [
        "Tell me what you spent and I will log it to your active book.",
        "Examples: \"monthly income is 43,000\", \"spent 20k on house rent\", \"spent 24 usd on groceries\", \"set budget 30k\".",
      ].join("\n")
    );
  }

  wireEvents();
  setupOverlayScrollLock();
  setupSearchableChatLogSelect();
  renderAuthScreen();
  renderAll();
  hydrateWalletsFromIndexedDb();
  startReminderWatcher();
}

function wireEvents() {
  setupSessionTimeout();
  elements.loginForm.addEventListener("submit", handleLoginSubmit);
  elements.createUserForm.addEventListener("submit", handleCreateUser);
  elements.deleteLoginUser.addEventListener("click", () => requestDeleteUser(elements.loginUser.value));
  elements.settingsAddUser.addEventListener("click", () => {
    logoutUser(false);
    elements.createUserName.focus();
  });
  elements.settingsDeleteUser.addEventListener("click", openAccountDeleteModal);
  elements.accountDeleteModalClose.addEventListener("click", closeAccountDeleteModal);
  elements.accountDeleteModalCancel.addEventListener("click", closeAccountDeleteModal);
  elements.accountDeleteModal.addEventListener("click", handleAccountDeleteModalBackdrop);
  elements.accountDeleteModalConfirm.addEventListener("click", handleAccountDeleteConfirm);
  elements.accountDeleteMpin.addEventListener("input", clearAccountDeleteError);
  elements.currencyChangeClose.addEventListener("click", cancelCurrencyChange);
  elements.currencyChangeCancel.addEventListener("click", cancelCurrencyChange);
  elements.currencyChangeConfirm.addEventListener("click", confirmCurrencyChange);
  elements.currencyChangeModal.addEventListener("click", handleCurrencyChangeModalClick);
  elements.logoutUser.addEventListener("click", () => logoutUser(true));
  elements.heroPhotoUpload.addEventListener("click", () => elements.heroPhotoInput.click());
  elements.heroPhotoInput.addEventListener("change", handleHeroPhotoUpload);
  elements.heroPhotoRemove.addEventListener("click", removeHeroPhoto);
  elements.privacyToggle.addEventListener("click", togglePrivacyMode);
  elements.dockItems.forEach((item) => item.addEventListener("click", handleDockClick));
  elements.settingsToggle.addEventListener("click", toggleSettingsPanel);
  elements.settingsClose.addEventListener("click", toggleSettingsPanel);
  elements.settingsCurrencySelect.addEventListener("change", handleCurrencyChange);
  elements.themeSelect.addEventListener("change", handleThemeChange);
  elements.languageSelect.addEventListener("change", handleLanguageChange);
  setupAmountInputFormatting();
  elements.chatForm.addEventListener("submit", handleChatSubmit);
  elements.chatFeed.addEventListener("click", handleChatAction);
  elements.walletPromptToggle.addEventListener("change", handleWalletPromptToggle);
  elements.saveBudget.addEventListener("click", handleSaveBudget);
  elements.editSpentTotal.addEventListener("click", handleSpentTotalEdit);
  elements.editBudgetTotal.addEventListener("click", handleBudgetTotalEdit);
  elements.exportCsv.addEventListener("click", exportStateAsCsv);
  elements.clearData.addEventListener("click", openClearDataModal);
  elements.clearDataModalClose.addEventListener("click", closeClearDataModal);
  elements.clearDataModalCancel.addEventListener("click", closeClearDataModal);
  elements.clearDataModal.addEventListener("click", handleClearDataModalBackdrop);
  elements.clearDataModalConfirm.addEventListener("click", handleClearDataConfirm);
  elements.clearDataMpin.addEventListener("input", clearClearDataError);
  elements.addBookHeader.addEventListener("click", handleQuickBookCreate);
  elements.currencySelect?.addEventListener("change", handleCurrencyChange);
  elements.converterAmount.addEventListener("input", () => {
    calculatorExpression = elements.converterAmount.value.trim();
    updateCalculatorDisplay(calculatorExpression || "0");
    renderConverterResult();
  });
  elements.converterFrom.addEventListener("change", () => {
    renderConverterResult();
    updateCurrencyBadges();
  });
  elements.converterTo.addEventListener("change", () => {
    renderConverterResult();
    updateCurrencyBadges();
  });
  elements.converterSwap.addEventListener("click", swapConverterCurrencies);
  elements.copyConverterInput.addEventListener("click", copyConverterInputValue);
  elements.copyConverterOutput.addEventListener("click", copyConverterOutputValue);
  elements.copyCalculator.addEventListener("click", copyCalculatorValue);
  elements.scanReceipt?.addEventListener("click", handleReceiptScan);
  elements.rateForm.addEventListener("submit", handleRateSave);
  elements.rateCurrency.addEventListener("change", updateCurrencyBadges);
  elements.refreshRates.addEventListener("click", refreshExchangeRates);
  elements.exchangeCurrencyOptions.addEventListener("change", handleVisibleCurrencyChange);
  elements.statsDateFrom.addEventListener("change", handleStatsDateChange);
  elements.statsDateTo.addEventListener("change", handleStatsDateChange);
  elements.statsDateClear.addEventListener("click", resetStatsDateFilter);
  elements.addGoalQuick.addEventListener("click", openGoalModal);
  elements.goalModalClose.addEventListener("click", closeGoalModal);
  elements.goalModalCancel.addEventListener("click", closeGoalModal);
  elements.goalModal.addEventListener("click", handleGoalModalClick);
  elements.goalTypeGrid.addEventListener("click", handleGoalTypePick);
  elements.goalForm.addEventListener("submit", handleGoalSave);
  elements.goalList.addEventListener("click", handleGoalAction);
  elements.goalEditClose.addEventListener("click", closeGoalEditModal);
  elements.goalEditCancel.addEventListener("click", closeGoalEditModal);
  elements.goalEditForm.addEventListener("submit", handleGoalEditSave);
  elements.goalEditModal.addEventListener("click", handleGoalEditModalClick);
  elements.goalEditColorPalette.addEventListener("click", handleGoalEditColorPick);
  elements.bookForm.addEventListener("submit", handleBookCreate);
  elements.noBookCta.addEventListener("click", handleQuickBookCreate);
  elements.bookSelect.addEventListener("change", handleBookChange);
  elements.chatLogBookSelect.addEventListener("change", handleChatLogBookChange);
  elements.addCreditAccountHeader.addEventListener("click", () => openCreditAccountModal());
  elements.bookModalClose.addEventListener("click", closeBookModal);
  elements.bookModalCancel.addEventListener("click", closeBookModal);
  elements.bookModal.addEventListener("click", handleBookModalBackdrop);
  elements.bookModalForm.addEventListener("submit", handleBookModalSave);
  elements.bookTabModalClose.addEventListener("click", closeBookTabModal);
  elements.bookTabModalCancel.addEventListener("click", closeBookTabModal);
  elements.bookTabModal.addEventListener("click", handleBookTabModalBackdrop);
  elements.bookTabModalForm.addEventListener("submit", handleBookTabModalSave);
  elements.bookTabPalette.addEventListener("click", handleBookTabPaletteClick);
  elements.overviewBookSelect.addEventListener("change", handleOverviewBookChange);
  elements.addBookQuick.addEventListener("click", handleQuickBookCreate);
  elements.renameBook.addEventListener("click", handleBookRename);
  elements.deleteBook.addEventListener("click", handleBookDelete);
  elements.chatRenameBook.addEventListener("click", handleBookRename);
  elements.chatDeleteBook.addEventListener("click", handleBookDelete);
  elements.logbookBookTabs.addEventListener("click", handleLogbookBookTabClick);
  elements.expenseCreditCardTabs.addEventListener("click", handleExpenseCreditCardTabClick);
  elements.reminderForm.addEventListener("submit", handleReminderSave);
  elements.calendarPrev.addEventListener("click", () => moveCalendarMonth(-1));
  elements.calendarNext.addEventListener("click", () => moveCalendarMonth(1));
  elements.calendarGrid.addEventListener("click", handleCalendarGridClick);
  elements.addWalletQuick.addEventListener("click", handleQuickWalletCreate);
  elements.walletModalClose.addEventListener("click", closeWalletModal);
  elements.walletModalCancel.addEventListener("click", closeWalletModal);
  elements.walletModalForm.addEventListener("submit", handleWalletModalSave);
  elements.walletModalType.addEventListener("change", renderWalletModalState);
  elements.walletModalAmount.addEventListener("input", () => validateWalletModalAmount(false));
  elements.walletModal.addEventListener("click", handleWalletModalBackdrop);
  elements.walletDuplicateCancel.addEventListener("click", closeDuplicateWalletModal);
  elements.walletDuplicateKeep.addEventListener("click", confirmDuplicateWalletName);
  elements.walletDuplicateModal.addEventListener("click", handleDuplicateWalletModalBackdrop);
  elements.walletImportCancel.addEventListener("click", closeWalletImportModal);
  elements.walletImportKeep.addEventListener("click", () => confirmWalletImport("merge"));
  elements.walletImportReplace.addEventListener("click", () => confirmWalletImport("replace"));
  elements.walletImportModal.addEventListener("click", handleWalletImportModalBackdrop);
  elements.walletChoiceClose.addEventListener("click", closeWalletChoiceModal);
  elements.walletChoiceCancel.addEventListener("click", closeWalletChoiceModal);
  elements.walletChoiceModal.addEventListener("click", handleWalletChoiceModalClick);
  elements.walletBackup.addEventListener("click", openBackupModal);
  elements.backupModalClose.addEventListener("click", closeBackupModal);
  elements.backupModalCancel.addEventListener("click", closeBackupModal);
  elements.backupModal.addEventListener("click", handleBackupModalBackdrop);
  elements.backupModalForm.addEventListener("submit", handleBackupDownload);
  elements.walletImportButton.addEventListener("click", () => elements.walletImportFile.click());
  elements.walletImportFile.addEventListener("change", importWalletsFromCsv);
  elements.walletTransferForm.addEventListener("submit", handleWalletTransfer);
  elements.walletTransferSwap.addEventListener("click", swapWalletTransferDirection);
  elements.transferMax.addEventListener("click", fillTransferMaxAmount);
  elements.transferAmount.addEventListener("input", clearTransferError);
  elements.transferFromWallet.addEventListener("change", clearTransferError);
  elements.transferToWallet.addEventListener("change", clearTransferError);
  elements.paydayToggle.addEventListener("click", togglePaydayForm);
  elements.paydayModalClose.addEventListener("click", closePaydayModal);
  elements.paydayModalCancel.addEventListener("click", closePaydayModal);
  elements.paydayModal.addEventListener("click", handlePaydayModalBackdrop);
  elements.paydayForm.addEventListener("submit", handlePaydaySave);
  elements.calendarEventClose.addEventListener("click", closeCalendarEventModal);
  elements.calendarEventCancel.addEventListener("click", closeCalendarEventModal);
  elements.calendarEventModal.addEventListener("click", handleCalendarEventModalBackdrop);
  elements.calendarEventForm.addEventListener("submit", handleCalendarEventSave);
  elements.calendarEventList.addEventListener("click", handleCalendarEventListClick);
  elements.incomeForm.addEventListener("submit", handleIncomeSave);
  elements.subscriptionForm.addEventListener("submit", handleSubscriptionSave);
  elements.addSubscription.addEventListener("click", () => openSubscriptionModal());
  elements.subscriptionClose.addEventListener("click", closeSubscriptionModal);
  elements.subscriptionCancel.addEventListener("click", closeSubscriptionModal);
  elements.subscriptionModal.addEventListener("click", handleSubscriptionModalClick);
  elements.addCreditAccount.addEventListener("click", () => openCreditAccountModal());
  elements.creditAccountClose.addEventListener("click", closeCreditAccountModal);
  elements.creditAccountCancel.addEventListener("click", closeCreditAccountModal);
  elements.creditAccountModal.addEventListener("click", handleCreditAccountModalClick);
  elements.creditAccountForm.addEventListener("submit", handleCreditAccountSave);
  elements.creditAccountType.addEventListener("change", handleCreditAccountTypeChange);
  elements.creditAccountColorPalette.addEventListener("click", handleCreditAccountColorPick);
  elements.creditAccountColorPalette.addEventListener("pointerdown", handleCreditAccountColorDragStart);
  elements.creditAccountColorPalette.addEventListener("pointermove", handleCreditAccountColorDragMove);
  elements.creditAccountColorPalette.addEventListener("pointerup", handleCreditAccountColorDragEnd);
  elements.creditAccountColorPalette.addEventListener("pointercancel", handleCreditAccountColorDragEnd);
  elements.creditAccountColorPalette.addEventListener("lostpointercapture", handleCreditAccountColorDragEnd);
  elements.addInstallment.addEventListener("click", () => openInstallmentModal());
  elements.installmentClose.addEventListener("click", closeInstallmentModal);
  elements.installmentCancel.addEventListener("click", closeInstallmentModal);
  elements.installmentModal.addEventListener("click", handleInstallmentModalClick);
  elements.creditTotalTransaction.addEventListener("input", updateInstallmentComputation);
  elements.creditCardUsed.addEventListener("change", handleCreditCardUsedChange);
  elements.creditPurchaseDate.addEventListener("change", updateInstallmentComputation);
  elements.creditInstallmentMonths.addEventListener("change", updateInstallmentComputation);
  elements.creditLastDueDate.addEventListener("input", handleInstallmentDueDateInput);
  elements.creditInterestInfo.addEventListener("input", updateInstallmentComputation);
  elements.creditInterestToggle.addEventListener("change", updateInstallmentComputation);
  elements.creditBnplToggle.addEventListener("change", handleBnplVisibilityChange);
  elements.creditBnplDelay.addEventListener("change", handleBnplDelayChange);
  elements.creditBnplCustomDelay.addEventListener("input", updateInstallmentComputation);
  elements.creditForm.addEventListener("submit", handleCreditSave);
  elements.ledgerList.addEventListener("click", handleEntryAction);
  elements.walletList.addEventListener("click", handleWalletAction);
  elements.walletList.addEventListener("dragstart", handleWalletDragStart);
  elements.walletList.addEventListener("dragover", handleWalletDragOver);
  elements.walletList.addEventListener("drop", handleWalletDrop);
  elements.walletList.addEventListener("dragend", handleWalletDragEnd);
  elements.subscriptionList.addEventListener("click", handleSubscriptionAction);
  elements.creditList.addEventListener("click", handleCreditAction);
  elements.creditAccountList.addEventListener("click", handleCreditAccountAction);
  elements.booksChart.addEventListener("click", handleChartInteract);
  elements.booksChart.addEventListener("mousemove", handleChartHover);
  elements.booksChart.addEventListener("mouseleave", hideChartTooltip);
  elements.overviewBookChips.addEventListener("click", handleOverviewChipClick);
  elements.overviewBookChips.addEventListener("dragstart", handleBookChipDragStart);
  elements.overviewBookChips.addEventListener("dragover", handleBookChipDragOver);
  elements.overviewBookChips.addEventListener("drop", handleBookChipDrop);
  elements.overviewBookChips.addEventListener("dragend", handleBookChipDragEnd);
  elements.chartLegend.addEventListener("click", handleChartInteract);
  elements.calculatorPad.addEventListener("click", handleCalculatorInput);
  elements.incomeSeeMore.addEventListener("click", () => {
    incomeActivityLimit += 6;
    renderWalletActivity();
  });
  elements.expenseSeeMore.addEventListener("click", () => {
    expenseActivityLimit += 6;
    renderWalletActivity();
  });
  window.addEventListener("resize", updateDockGlow);
}

function toggleSettingsPanel() {
  if (elements.settingsPanel.classList.contains("is-open")) {
    closeOverlay(elements.settingsPanel);
  } else {
    openOverlay(elements.settingsPanel);
  }
}

function openOverlay(overlay) {
  overlay.classList.remove("is-closing");
  overlay.classList.add("is-open");
  overlay.setAttribute("aria-hidden", "false");
}

function closeOverlay(overlay) {
  if (!overlay.classList.contains("is-open")) {
    overlay.setAttribute("aria-hidden", "true");
    return;
  }
  overlay.classList.add("is-closing");
  window.setTimeout(() => {
    if (!overlay.classList.contains("is-closing")) return;
    overlay.classList.remove("is-open", "is-closing");
    overlay.setAttribute("aria-hidden", "true");
  }, 210);
}

function setupOverlayScrollLock() {
  const overlays = [elements.settingsPanel, ...document.querySelectorAll(".modal-shell")].filter(Boolean);
  const observer = new MutationObserver(syncOverlayScrollLock);
  overlays.forEach((overlay) => observer.observe(overlay, { attributes: true, attributeFilter: ["class"] }));
  syncOverlayScrollLock();
}

function syncOverlayScrollLock() {
  const hasOpenOverlay = Boolean(document.querySelector(".modal-shell.is-open, .settings-panel.is-open"));
  document.body.classList.toggle("overlay-open", hasOpenOverlay);
}

function handleThemeChange() {
  const theme = elements.themeSelect.value;
  state.theme = theme;
  applyTheme(theme);
  persistState();
}

function handleLanguageChange() {
  state.language = elements.languageSelect.value;
  persistState();
  addAssistantMessage("Language is set to English. Other languages are soon to come.");
  renderAll();
}

function setupAmountInputFormatting() {
  [
    elements.budgetInput,
    elements.converterAmount,
    elements.goalTarget,
    elements.goalSaved,
    elements.goalEditTarget,
    elements.goalEditSaved,
    elements.walletModalAmount,
    elements.transferAmount,
    elements.incomeAmount,
    elements.subscriptionAmount,
    elements.creditAccountLimit,
    elements.creditAccountAmountDue,
    elements.creditTotalTransaction,
    elements.creditMonthlyPayment,
    elements.creditLeftToPay,
  ].filter(Boolean).forEach((input) => {
    input.addEventListener("input", () => formatAmountInput(input));
    input.addEventListener("blur", () => formatAmountInput(input));
  });
}

function formatAmountInput(input) {
  const previous = input.value;
  const cursor = input.selectionStart ?? previous.length;
  const formatted = formatAmountText(previous);
  if (formatted === previous) return;
  const digitsBeforeCursor = previous.slice(0, cursor).replace(/\D/g, "").length;
  input.value = formatted;
  const nextCursor = getCaretAfterDigitCount(formatted, digitsBeforeCursor);
  input.setSelectionRange(nextCursor, nextCursor);
}

function formatAmountText(value) {
  const text = String(value || "");
  const compact = text.replace(/,/g, "").replace(/\s+/g, "");
  if (!compact) return "";
  const match = compact.match(/^(-?)(\d*)(\.\d*)?([kKmM]?)$/);
  if (!match || !match[2]) return text;
  const [, sign, integerPart, decimalPart = "", suffix = ""] = match;
  const groupedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${sign}${groupedInteger}${decimalPart}${suffix}`;
}

function getCaretAfterDigitCount(value, digitCount) {
  if (digitCount <= 0) return 0;
  let seen = 0;
  for (let index = 0; index < value.length; index += 1) {
    if (/\d/.test(value[index])) {
      seen += 1;
      if (seen >= digitCount) return index + 1;
    }
  }
  return value.length;
}

async function handleHeroPhotoUpload(event) {
  const [file] = event.target.files || [];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    showToast("Please upload an image file.");
    elements.heroPhotoInput.value = "";
    return;
  }
  try {
    state.heroPhoto = await resizeHeroPhoto(file);
    persistState();
    renderHero();
    showToast("Home photo updated.");
  } catch (error) {
    console.warn("Earnest could not load the hero photo.", error);
    showToast("That photo could not be loaded.");
  } finally {
    elements.heroPhotoInput.value = "";
  }
}

function removeHeroPhoto() {
  if (!state.heroPhoto) return;
  state.heroPhoto = "";
  persistState();
  renderHero();
  showToast("Home photo removed.");
}

function resizeHeroPhoto(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const image = new Image();
      image.onerror = reject;
      image.onload = () => {
        const maxWidth = 1800;
        const maxHeight = 800;
        const scale = Math.min(1, maxWidth / image.width, maxHeight / image.height);
        const width = Math.max(1, Math.round(image.width * scale));
        const height = Math.max(1, Math.round(image.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.86));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function applyTheme(theme) {
  document.body.classList.remove("theme-default", "theme-light", "theme-dark");
  document.body.classList.add(`theme-${theme}`);
}

function handleDockClick(event) {
  switchTab(event.currentTarget.dataset.tabTarget);
}

function switchTab(tab, options = {}) {
  const nextTab = tab === "insurance" ? "reminders" : (tab === "overview" ? "chat" : tab);
  const isKnownTab = [...elements.tabPages].some((page) => page.dataset.tabPage === nextTab);
  state.activeTab = isKnownTab ? nextTab : "chat";
  elements.tabPages.forEach((page) => {
    page.classList.toggle("is-active", page.dataset.tabPage === state.activeTab);
  });
  elements.dockItems.forEach((item) => {
    item.classList.toggle("is-active", item.dataset.tabTarget === state.activeTab);
  });
  updateDockGlow();
  if (options.persist !== false) persistState();
}

function updateDockGlow() {
  const activeItem = [...elements.dockItems].find((item) => item.classList.contains("is-active"));
  if (!activeItem || !elements.dock) return;
  elements.dock.style.setProperty("--dock-glow-left", `${activeItem.offsetLeft}px`);
  elements.dock.style.setProperty("--dock-glow-width", `${activeItem.offsetWidth}px`);
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  elements.toastMessage.textContent = message;
  elements.toastMessage.classList.add("is-visible");
  toastTimer = window.setTimeout(() => {
    elements.toastMessage.classList.remove("is-visible");
  }, 2200);
}

function setupSessionTimeout() {
  SESSION_ACTIVITY_EVENTS.forEach((eventName) => {
    window.addEventListener(eventName, resetSessionTimeout, { passive: true });
  });
  resetSessionTimeout();
}

function resetSessionTimeout() {
  window.clearTimeout(sessionTimer);
  if (!activeUserId) return;
  sessionTimer = window.setTimeout(handleSessionTimeout, SESSION_TIMEOUT_MS);
}

function handleSessionTimeout() {
  if (!activeUserId) return;
  sessionTimedOutNotice = true;
  logoutUser(false);
}

function showLoginScreen() {
  window.clearTimeout(loginFadeTimer);
  document.body.classList.add("is-locked");
  elements.loginScreen.classList.remove("is-closing");
  elements.loginScreen.classList.add("is-visible");
  startLoginQuoteRotation();
}

function hideLoginScreen() {
  window.clearTimeout(loginFadeTimer);
  stopLoginQuoteRotation();
  document.body.classList.remove("is-locked");
  if (!elements.loginScreen.classList.contains("is-visible")) return;
  if (elements.loginScreen.classList.contains("is-closing")) return;
  elements.loginScreen.classList.add("is-closing");
  loginFadeTimer = window.setTimeout(() => {
    elements.loginScreen.classList.remove("is-visible", "is-closing");
  }, 240);
}

function startLoginQuoteRotation() {
  if (!currentLoginMessage) rotateLoginQuote();
  window.clearInterval(loginQuoteTimer);
  loginQuoteTimer = window.setInterval(rotateLoginQuote, 10000);
}

function stopLoginQuoteRotation() {
  window.clearInterval(loginQuoteTimer);
  loginQuoteTimer = 0;
}

function rotateLoginQuote() {
  const nextMessages = LOGIN_MESSAGES.filter((message) => message !== currentLoginMessage);
  currentLoginMessage = nextMessages[Math.floor(Math.random() * nextMessages.length)] || LOGIN_MESSAGES[0];
  if (elements.loginScreen.classList.contains("is-visible")) {
    elements.loginTitle.textContent = currentLoginMessage;
  }
}

function renderAuthScreen() {
  const users = getUsers();
  const activeUser = getCurrentUser();
  if (!activeUser || !activeUserId) {
    showLoginScreen();
  } else {
    hideLoginScreen();
  }
  elements.loginUser.innerHTML = "";
  users.forEach((user) => {
    const option = document.createElement("option");
    option.value = user.id;
    option.textContent = user.name;
    elements.loginUser.appendChild(option);
  });
  const hasUsers = users.length > 0;
  elements.loginForm.style.display = hasUsers ? "grid" : "none";
  elements.deleteLoginUser.style.display = hasUsers ? "inline-flex" : "none";
  if (!currentLoginMessage) {
    currentLoginMessage = LOGIN_MESSAGES[Math.floor(Math.random() * LOGIN_MESSAGES.length)];
  }
  elements.loginTitle.textContent = currentLoginMessage;
  elements.loginCopy.textContent = hasUsers
    ? "Select your user and enter your 4-digit MPIN."
    : "Create a local account with a 4-digit MPIN.";
  elements.loginSubmit.textContent = "Unlock";
  elements.activeUserLabel.textContent = activeUser ? `Logged in as ${activeUser.name}.` : "No user is logged in.";
}

function handleCreateUser(event) {
  event.preventDefault();
  const name = elements.createUserName.value.trim();
  const pin = elements.createUserPin.value.trim();
  if (!name) {
    showLoginError("Enter a user name first.");
    return;
  }
  if (!/^\d{4}$/.test(pin)) {
    showLoginError("MPIN must be exactly 4 numbers.");
    return;
  }
  const users = getUsers();
  const isFirstUser = users.length === 0;
  if (users.some((user) => user.name.toLowerCase() === name.toLowerCase())) {
    showLoginError("A user with that name already exists.");
    return;
  }
  const user = { id: crypto.randomUUID(), name, pin, attempts: 0, lockedUntil: 0 };
  users.push(user);
  saveUsers(users);
  activeUserId = user.id;
  saveActiveUserId(activeUserId);
  sessionTimedOutNotice = false;
  resetSessionTimeout();
  if (!isFirstUser) {
    Object.assign(state, freshState());
  }
  persistState();
  elements.createUserName.value = "";
  elements.createUserPin.value = "";
  elements.loginPin.value = "";
  clearLoginError();
  renderAuthScreen();
  renderAll();
  showToast(`Welcome, ${name}.`);
}

async function handleLoginSubmit(event) {
  event.preventDefault();
  const users = getUsers();
  const user = users.find((item) => item.id === elements.loginUser.value);
  if (!user) {
    showLoginError("Select a user first.");
    return;
  }
  const pin = elements.loginPin.value.trim();
  if (!pin) {
    showLoginError("Enter your 4-digit MPIN.");
    return;
  }
  if (!/^\d{4}$/.test(pin)) {
    showLoginError("MPIN must be exactly 4 numbers.");
    return;
  }
  const now = Date.now();
  if (user.lockedUntil && user.lockedUntil > now) {
    showLoginError(`Account locked. Try again in ${formatLockTime(user.lockedUntil - now)}.`);
    return;
  }
  if (pin !== user.pin) {
    user.attempts = (user.attempts || 0) + 1;
    const remaining = Math.max(0, MAX_PIN_ATTEMPTS - user.attempts);
    if (remaining <= 0) {
      user.lockedUntil = now + LOCK_DURATION_MS;
      user.attempts = 0;
      showLoginError("Too many wrong MPIN attempts. Account locked for 5 minutes.");
    } else {
      showLoginError(`Incorrect MPIN. You have ${remaining} attempt${remaining === 1 ? "" : "s"} left.`);
    }
    saveUsers(users);
    return;
  }
  user.attempts = 0;
  user.lockedUntil = 0;
  saveUsers(users);
  activeUserId = user.id;
  saveActiveUserId(activeUserId);
  sessionTimedOutNotice = false;
  resetSessionTimeout();
  Object.assign(state, loadState());
  await hydrateStateFromIndexedDb({ render: false });
  elements.loginPin.value = "";
  clearLoginError();
  renderAuthScreen();
  renderAll();
  hydrateWalletsFromIndexedDb();
}

function logoutUser(showMessage) {
  activeUserId = "";
  saveActiveUserId("");
  window.clearTimeout(sessionTimer);
  closeOverlay(elements.settingsPanel);
  renderAuthScreen();
  if (showMessage) {
    showToast("Logged out.");
  } else if (sessionTimedOutNotice) {
    showLoginError("Session timed out. Please log in again.");
    showToast("Session timed out. Please log in again.");
    sessionTimedOutNotice = false;
  }
}

async function requestDeleteUser(userId) {
  if (!userId) return;
  const adminKey = window.prompt("Enter admin key to delete this user");
  if (adminKey === null) return;
  if (!(await isValidAdminKey(adminKey))) {
    showToast("Admin key is incorrect. User was not deleted.");
    return;
  }
  deleteUser(userId);
}

async function isValidAdminKey(value) {
  if (!window.crypto?.subtle) return ownershipHash(value) === ADMIN_KEY_FALLBACK_HASH;
  const bytes = new TextEncoder().encode(value);
  const digest = await window.crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("") === ADMIN_KEY_HASH;
}

function deleteUser(userId) {
  deleteUserRecord(userId, { requireConfirm: true });
}

function deleteUserRecord(userId, options = {}) {
  if (!userId) return;
  const users = getUsers();
  const user = users.find((item) => item.id === userId);
  if (!user) return;
  if (options.requireConfirm !== false) {
    const confirmed = window.confirm(`Delete user "${user.name}" and all saved Earnest data for this user?`);
    if (!confirmed) return;
  }
  saveUsers(users.filter((item) => item.id !== userId));
  clearUserData(userId);
  if (activeUserId === userId) {
    activeUserId = "";
    saveActiveUserId("");
    Object.assign(state, freshState());
  }
  renderAuthScreen();
  renderAll();
  showToast(`User ${user.name} deleted successfully.`);
  addAssistantMessage(`User ${user.name} was deleted successfully.`);
}

function openAccountDeleteModal() {
  elements.accountDeleteMpin.value = "";
  clearAccountDeleteError();
  openOverlay(elements.accountDeleteModal);
  requestAnimationFrame(() => elements.accountDeleteMpin.focus());
}

function closeAccountDeleteModal() {
  elements.accountDeleteMpin.value = "";
  clearAccountDeleteError();
  closeOverlay(elements.accountDeleteModal);
}

function handleAccountDeleteModalBackdrop(event) {
  if (event.target.closest("[data-close-account-delete-modal='true']")) {
    closeAccountDeleteModal();
  }
}

function handleAccountDeleteConfirm() {
  const user = getCurrentUser();
  if (!user) {
    showAccountDeleteError("Log in again before deleting this account.");
    return;
  }
  const mpin = elements.accountDeleteMpin.value.trim();
  if (!/^\d{4}$/.test(mpin)) {
    showAccountDeleteError("Enter your 4-digit MPIN.");
    return;
  }
  if (mpin !== user.pin) {
    showAccountDeleteError("Incorrect MPIN. Account was not deleted.");
    return;
  }
  closeAccountDeleteModal();
  deleteUserRecord(user.id, { requireConfirm: false });
}

function showAccountDeleteError(message) {
  elements.accountDeleteError.textContent = message;
  elements.accountDeleteError.classList.add("is-visible");
}

function clearAccountDeleteError() {
  elements.accountDeleteError.textContent = "";
  elements.accountDeleteError.classList.remove("is-visible");
}

function togglePrivacyMode() {
  state.hideAmounts = !state.hideAmounts;
  persistState();
  renderAll();
  showToast(state.hideAmounts ? "Amounts hidden." : "Amounts visible.");
}

function updatePrivacyButton() {
  elements.privacyToggleIcon.src = state.hideAmounts ? "assets/icons/eye-closed.png" : "assets/icons/eye-open.png";
  elements.privacyToggle.setAttribute("aria-label", state.hideAmounts ? "Show amounts" : "Hide amounts");
  elements.privacyToggle.setAttribute("title", state.hideAmounts ? "Show amounts" : "Hide amounts");
  elements.privacyToggle.classList.toggle("is-private", Boolean(state.hideAmounts));
}

function getCurrentUser() {
  return getUsers().find((user) => user.id === activeUserId) || null;
}

function getUsers() {
  try {
    return JSON.parse(readStorageValue(getStorageArea("localStorage"), AUTH_USERS_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveUsers(users) {
  writeStorageValue(getStorageArea("localStorage"), AUTH_USERS_KEY, JSON.stringify(users));
}

function readActiveUserId() {
  return readStorageValue(getStorageArea("sessionStorage"), AUTH_SESSION_KEY);
}

function saveActiveUserId(userId) {
  const sessionStorageArea = getStorageArea("sessionStorage");
  if (userId) {
    writeStorageValue(sessionStorageArea, AUTH_SESSION_KEY, userId);
  } else {
    removeStorageValue(sessionStorageArea, AUTH_SESSION_KEY);
  }
}

function showLoginError(message) {
  elements.loginError.textContent = message;
  elements.loginError.classList.add("is-visible");
}

function clearLoginError() {
  elements.loginError.textContent = "";
  elements.loginError.classList.remove("is-visible");
}

function confirmCurrentUserMpin(promptText) {
  const user = getCurrentUser();
  if (!user) return false;
  const mpin = window.prompt(promptText);
  if (mpin === null) return false;
  return mpin.trim() === user.pin;
}

function formatLockTime(ms) {
  const seconds = Math.ceil(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${minutes}:${String(remainder).padStart(2, "0")}`;
}

function populateCurrencyControls() {
  const currencies = getCurrencyCodes();
  const selects = [
    elements.settingsCurrencySelect,
    elements.converterFrom,
    elements.converterTo,
    elements.rateCurrency,
  ].filter(Boolean);

  selects.forEach((select) => {
    select.innerHTML = "";
    currencies.forEach((currency) => {
      const option = document.createElement("option");
      option.value = currency;
      option.textContent = formatCurrencyOptionLabel(currency);
      select.appendChild(option);
    });
  });

  renderExchangeCurrencyOptions();
  if (elements.currencySelect) elements.currencySelect.value = state.preferredCurrency;
  elements.settingsCurrencySelect.value = state.preferredCurrency;
  elements.converterFrom.value = DEFAULT_CURRENCY;
  elements.converterTo.value = "USD";
  elements.rateCurrency.value = "USD";
  setupSearchableCurrencySelects();
  updateCurrencyBadges();
}

function populateSubscriptionSuggestions() {
  if (!elements.subscriptionSuggestions) return;
  elements.subscriptionSuggestions.innerHTML = SUBSCRIPTION_CATALOG.map((name) => `<option value="${escapeHtml(name)}"></option>`).join("");
}

function renderExchangeCurrencyOptions() {
  if (!elements.exchangeCurrencyOptions) return;
  const visible = getVisibleCurrencies();
  elements.exchangeCurrencyOptions.innerHTML = getCurrencyCodes().map((currency) => {
    const meta = CURRENCY_META[currency];
    return `
      <label class="currency-chip ${visible.includes(currency) ? "is-active" : ""}">
        <input type="checkbox" value="${currency}" ${visible.includes(currency) ? "checked" : ""}>
        <span>${meta.flag}</span>
        <strong>${currency}</strong>
      </label>
    `;
  }).join("");
}

function handleVisibleCurrencyChange() {
  const selected = [...elements.exchangeCurrencyOptions.querySelectorAll("input:checked")].map((input) => input.value);
  state.visibleCurrencies = selected.length ? selected : [...DEFAULT_VISIBLE_CURRENCIES];
  persistState();
  renderAll();
}

function getCurrencyCodes() {
  return [
    DEFAULT_CURRENCY,
    ...Object.keys(CURRENCY_META)
      .filter((currency) => currency !== DEFAULT_CURRENCY)
      .sort((a, b) => formatCurrencyOptionLabel(a).localeCompare(formatCurrencyOptionLabel(b))),
  ];
}

function setupSearchableCurrencySelects() {
  [
    elements.settingsCurrencySelect,
    elements.currencySelect,
    elements.converterFrom,
    elements.converterTo,
  ].filter(Boolean).forEach(enhanceCurrencySelect);

  if (!currencyPickerEventsBound) {
    document.addEventListener("click", handleCurrencyPickerOutsideClick);
    document.addEventListener("keydown", handleCurrencyPickerKeydown);
    currencyPickerEventsBound = true;
  }
  syncSearchableCurrencyPickers();
}

function setupSearchableCreditAccountTypeSelect() {
  if (!elements.creditAccountType) return;
  enhanceCreditAccountTypeSelect(elements.creditAccountType);
  if (!cardTypePickerEventsBound) {
    document.addEventListener("click", handleCardTypePickerOutsideClick);
    document.addEventListener("keydown", handleCardTypePickerKeydown);
    cardTypePickerEventsBound = true;
  }
  syncSearchableCreditAccountTypePicker(elements.creditAccountType);
}

function setupSearchableChatLogSelect() {
  if (!elements.chatLogBookSelect) return;
  enhanceChatLogSelect(elements.chatLogBookSelect);
  if (!chatLogPickerEventsBound) {
    document.addEventListener("click", handleChatLogPickerOutsideClick);
    document.addEventListener("keydown", handleChatLogPickerKeydown);
    chatLogPickerEventsBound = true;
  }
  syncSearchableChatLogPicker(elements.chatLogBookSelect);
}

function enhanceChatLogSelect(select) {
  if (!select) return;
  if (searchableChatLogPickers.has(select)) {
    renderChatLogPickerOptions(select);
    return;
  }
  select.classList.add("native-currency-select");
  const picker = document.createElement("div");
  picker.className = "currency-picker currency-picker-compact chat-log-picker";
  picker.innerHTML = `
    <button type="button" class="currency-picker-button" aria-haspopup="listbox" aria-expanded="false">
      <span class="currency-picker-code"></span>
      <span class="currency-picker-label"></span>
      <span class="currency-picker-chevron"></span>
    </button>
    <div class="currency-picker-panel" role="listbox">
      <label class="currency-picker-search">
        <span aria-hidden="true"></span>
        <input type="search" placeholder="Search book or card" autocomplete="off">
      </label>
      <div class="currency-picker-list"></div>
    </div>
  `;
  select.insertAdjacentElement("afterend", picker);
  const record = {
    picker,
    button: picker.querySelector(".currency-picker-button"),
    search: picker.querySelector("input"),
    list: picker.querySelector(".currency-picker-list"),
  };
  searchableChatLogPickers.set(select, record);
  record.button.addEventListener("click", () => toggleChatLogPicker(select));
  record.search.addEventListener("input", () => renderChatLogPickerOptions(select, record.search.value));
  record.list.addEventListener("click", (event) => {
    const option = event.target.closest("[data-chat-log-option]");
    if (!option) return;
    select.value = option.dataset.chatLogOption;
    select.dispatchEvent(new Event("change", { bubbles: true }));
    closeChatLogPicker(select);
  });
  renderChatLogPickerOptions(select);
}

function toggleChatLogPicker(select) {
  const record = searchableChatLogPickers.get(select);
  if (!record) return;
  if (record.picker.classList.contains("is-open")) {
    closeChatLogPicker(select);
    return;
  }
  closeAllChatLogPickers();
  record.picker.classList.add("is-open");
  record.button.setAttribute("aria-expanded", "true");
  record.search.value = "";
  renderChatLogPickerOptions(select);
  requestAnimationFrame(() => record.search.focus());
}

function closeChatLogPicker(select) {
  const record = searchableChatLogPickers.get(select);
  if (!record) return;
  record.picker.classList.remove("is-open");
  record.button.setAttribute("aria-expanded", "false");
}

function closeAllChatLogPickers() {
  searchableChatLogPickers.forEach((_, select) => closeChatLogPicker(select));
}

function handleChatLogPickerOutsideClick(event) {
  searchableChatLogPickers.forEach((record, select) => {
    if (!record.picker.contains(event.target) && event.target !== select) {
      closeChatLogPicker(select);
    }
  });
}

function handleChatLogPickerKeydown(event) {
  if (event.key === "Escape") closeAllChatLogPickers();
}

function renderChatLogPickerOptions(select, query = "") {
  const record = searchableChatLogPickers.get(select);
  if (!record) return;
  const normalizedQuery = query.trim().toLowerCase();
  const options = [...select.options].filter((option) => {
    const label = option.textContent.toLowerCase();
    return !normalizedQuery || label.includes(normalizedQuery);
  });
  record.list.innerHTML = options.length ? options.map((option) => {
    const selected = select.value === option.value;
    const label = option.textContent;
    const isCredit = option.value.startsWith(CHAT_CREDIT_OPTION_PREFIX);
    const code = option.value === ADD_BOOK_OPTION ? "ADD" : (isCredit ? "CARD" : "BOOK");
    return `
      <button type="button" class="currency-picker-option ${selected ? "is-selected" : ""}" data-chat-log-option="${escapeHtml(option.value)}" role="option" aria-selected="${selected}">
        <span class="currency-picker-option-code">${code}</span>
        <span class="currency-picker-option-label">${escapeHtml(label)}</span>
      </button>
    `;
  }).join("") : '<div class="currency-picker-empty">No book or card found.</div>';
}

function syncSearchableChatLogPicker(select) {
  const record = searchableChatLogPickers.get(select);
  if (!record) return;
  const selectedOption = [...select.options].find((option) => option.value === select.value);
  const isCredit = String(select.value || "").startsWith(CHAT_CREDIT_OPTION_PREFIX);
  const code = select.value === ADD_BOOK_OPTION ? "ADD" : (isCredit ? "CARD" : "BOOK");
  record.picker.querySelector(".currency-picker-code").textContent = selectedOption ? code : "";
  record.picker.querySelector(".currency-picker-label").textContent = selectedOption ? selectedOption.textContent : "Choose book or card";
  renderChatLogPickerOptions(select, record.search.value);
}

function enhanceCreditAccountTypeSelect(select) {
  if (!select) return;
  if (searchableCardTypePickers.has(select)) {
    renderCreditAccountTypeOptions(select);
    return;
  }
  select.classList.add("native-currency-select");
  const picker = document.createElement("div");
  picker.className = "currency-picker credit-type-picker";
  picker.innerHTML = `
    <button type="button" class="currency-picker-button" aria-haspopup="listbox" aria-expanded="false">
      <span class="currency-picker-label"></span>
      <span class="currency-picker-chevron"></span>
    </button>
    <div class="currency-picker-panel" role="listbox">
      <label class="currency-picker-search">
        <span aria-hidden="true"></span>
        <input type="search" placeholder="Search card type" autocomplete="off">
      </label>
      <div class="currency-picker-list"></div>
    </div>
  `;
  select.insertAdjacentElement("afterend", picker);
  const record = {
    picker,
    button: picker.querySelector(".currency-picker-button"),
    search: picker.querySelector("input"),
    list: picker.querySelector(".currency-picker-list"),
  };
  searchableCardTypePickers.set(select, record);
  record.button.addEventListener("click", () => toggleCreditAccountTypePicker(select));
  record.search.addEventListener("input", () => renderCreditAccountTypeOptions(select, record.search.value));
  record.list.addEventListener("click", (event) => {
    const option = event.target.closest("[data-card-type-option]");
    if (!option) return;
    select.value = option.dataset.cardTypeOption;
    select.dispatchEvent(new Event("change", { bubbles: true }));
    closeCreditAccountTypePicker(select);
  });
  renderCreditAccountTypeOptions(select);
}

function toggleCreditAccountTypePicker(select) {
  const record = searchableCardTypePickers.get(select);
  if (!record) return;
  if (record.picker.classList.contains("is-open")) {
    closeCreditAccountTypePicker(select);
    return;
  }
  closeAllCreditAccountTypePickers();
  record.picker.classList.add("is-open");
  record.button.setAttribute("aria-expanded", "true");
  record.search.value = "";
  renderCreditAccountTypeOptions(select);
  requestAnimationFrame(() => record.search.focus());
}

function closeCreditAccountTypePicker(select) {
  const record = searchableCardTypePickers.get(select);
  if (!record) return;
  record.picker.classList.remove("is-open");
  record.button.setAttribute("aria-expanded", "false");
}

function closeAllCreditAccountTypePickers() {
  searchableCardTypePickers.forEach((_, select) => closeCreditAccountTypePicker(select));
}

function handleCardTypePickerOutsideClick(event) {
  searchableCardTypePickers.forEach((record, select) => {
    if (!record.picker.contains(event.target) && event.target !== select) {
      closeCreditAccountTypePicker(select);
    }
  });
}

function handleCardTypePickerKeydown(event) {
  if (event.key === "Escape") closeAllCreditAccountTypePickers();
}

function renderCreditAccountTypeOptions(select, query = "") {
  const record = searchableCardTypePickers.get(select);
  if (!record) return;
  const normalizedQuery = query.trim().toLowerCase();
  const options = [...select.options].map((option) => option.value).filter((value) => {
    const label = value.toLowerCase();
    return !normalizedQuery || label.includes(normalizedQuery);
  });
  record.list.innerHTML = options.length ? options.map((value) => {
    const selected = select.value === value;
    const safeValue = escapeHtml(value);
    return `
      <button type="button" class="currency-picker-option ${selected ? "is-selected" : ""}" data-card-type-option="${safeValue}" role="option" aria-selected="${selected}">
        <span class="currency-picker-option-label">${safeValue}</span>
      </button>
    `;
  }).join("") : '<div class="currency-picker-empty">No card type found.</div>';
}

function syncSearchableCreditAccountTypePicker(select) {
  const record = searchableCardTypePickers.get(select);
  if (!record) return;
  record.picker.querySelector(".currency-picker-label").textContent = select.value || "Choose card type";
  renderCreditAccountTypeOptions(select, record.search.value);
}

function handleCreditAccountTypeChange() {
  toggleCreditAccountCustomTypeField();
  syncSearchableCreditAccountTypePicker(elements.creditAccountType);
}

function toggleCreditAccountCustomTypeField() {
  const showCustomType = elements.creditAccountType.value === "Custom";
  elements.creditAccountCustomTypeBlock.hidden = !showCustomType;
  if (!showCustomType) {
    elements.creditAccountCustomType.value = "";
  }
}

function handleCreditAccountColorDragStart(event) {
  if (event.pointerType === "mouse" && event.button !== 0) return;
  if (event.target.closest("[data-credit-color]")) return;
  creditAccountColorDrag = {
    active: true,
    pointerId: event.pointerId,
    startX: event.clientX,
    startScrollLeft: elements.creditAccountColorPalette.scrollLeft,
  };
  elements.creditAccountColorPalette.classList.add("is-dragging");
  elements.creditAccountColorPalette.setPointerCapture?.(event.pointerId);
}

function handleCreditAccountColorDragMove(event) {
  if (!creditAccountColorDrag.active || event.pointerId !== creditAccountColorDrag.pointerId) return;
  const deltaX = event.clientX - creditAccountColorDrag.startX;
  elements.creditAccountColorPalette.scrollLeft = creditAccountColorDrag.startScrollLeft - deltaX;
}

function handleCreditAccountColorDragEnd(event) {
  if (!creditAccountColorDrag.active) return;
  if (event.pointerId && event.pointerId !== creditAccountColorDrag.pointerId) return;
  elements.creditAccountColorPalette.classList.remove("is-dragging");
  if (creditAccountColorDrag.pointerId !== null) {
    elements.creditAccountColorPalette.releasePointerCapture?.(creditAccountColorDrag.pointerId);
  }
  creditAccountColorDrag = { active: false, pointerId: null, startX: 0, startScrollLeft: 0 };
}

function enhanceCurrencySelect(select) {
  if (!select || select.closest(".exchange-hidden-controls")) return;
  if (searchableCurrencyPickers.has(select)) {
    renderCurrencyPickerOptions(select);
    return;
  }
  select.classList.add("native-currency-select");
  const picker = document.createElement("div");
  picker.className = `currency-picker ${select.classList.contains("converter-select") ? "currency-picker-compact" : ""}`;
  picker.innerHTML = `
    <button type="button" class="currency-picker-button" aria-haspopup="listbox" aria-expanded="false">
      <span class="currency-picker-code"></span>
      <span class="currency-picker-label"></span>
      <span class="currency-picker-chevron"></span>
    </button>
    <div class="currency-picker-panel" role="listbox">
      <label class="currency-picker-search">
        <span aria-hidden="true"></span>
        <input type="search" placeholder="Search currency or code" autocomplete="off">
      </label>
      <div class="currency-picker-list"></div>
    </div>
  `;
  select.insertAdjacentElement("afterend", picker);
  const record = {
    picker,
    button: picker.querySelector(".currency-picker-button"),
    search: picker.querySelector("input"),
    list: picker.querySelector(".currency-picker-list"),
  };
  searchableCurrencyPickers.set(select, record);
  record.button.addEventListener("click", () => toggleCurrencyPicker(select));
  record.search.addEventListener("input", () => renderCurrencyPickerOptions(select, record.search.value));
  record.list.addEventListener("click", (event) => {
    const option = event.target.closest("[data-currency-option]");
    if (!option) return;
    select.value = option.dataset.currencyOption;
    select.dispatchEvent(new Event("change", { bubbles: true }));
    closeCurrencyPicker(select);
  });
  renderCurrencyPickerOptions(select);
}

function toggleCurrencyPicker(select) {
  const record = searchableCurrencyPickers.get(select);
  if (!record) return;
  if (record.picker.classList.contains("is-open")) {
    closeCurrencyPicker(select);
    return;
  }
  closeAllCurrencyPickers();
  record.picker.classList.add("is-open");
  record.button.setAttribute("aria-expanded", "true");
  record.search.value = "";
  renderCurrencyPickerOptions(select);
  requestAnimationFrame(() => record.search.focus());
}

function closeCurrencyPicker(select) {
  const record = searchableCurrencyPickers.get(select);
  if (!record) return;
  record.picker.classList.remove("is-open");
  record.button.setAttribute("aria-expanded", "false");
}

function closeAllCurrencyPickers() {
  searchableCurrencyPickers.forEach((_, select) => closeCurrencyPicker(select));
}

function handleCurrencyPickerOutsideClick(event) {
  searchableCurrencyPickers.forEach((record, select) => {
    if (!record.picker.contains(event.target) && event.target !== select) {
      closeCurrencyPicker(select);
    }
  });
}

function handleCurrencyPickerKeydown(event) {
  if (event.key === "Escape") closeAllCurrencyPickers();
}

function renderCurrencyPickerOptions(select, query = "") {
  const record = searchableCurrencyPickers.get(select);
  if (!record) return;
  const normalizedQuery = query.trim().toLowerCase();
  const options = getCurrencyCodes().filter((currency) => {
    const label = formatCurrencyOptionLabel(currency).toLowerCase();
    return !normalizedQuery || currency.toLowerCase().includes(normalizedQuery) || label.includes(normalizedQuery);
  });
  record.list.innerHTML = options.length ? options.map((currency) => {
    const meta = CURRENCY_META[currency];
    const selected = select.value === currency;
    return `
      <button type="button" class="currency-picker-option ${selected ? "is-selected" : ""}" data-currency-option="${currency}" role="option" aria-selected="${selected}">
        <span class="currency-picker-option-code">${currency}</span>
        <span class="currency-picker-option-label">${meta?.label || currency}</span>
      </button>
    `;
  }).join("") : '<div class="currency-picker-empty">No currency found.</div>';
}

function syncSearchableCurrencyPickers() {
  searchableCurrencyPickers.forEach((record, select) => {
    const meta = CURRENCY_META[select.value] || CURRENCY_META[DEFAULT_CURRENCY];
    record.picker.querySelector(".currency-picker-code").textContent = meta.code;
    record.picker.querySelector(".currency-picker-label").textContent = meta.label;
    renderCurrencyPickerOptions(select, record.search.value);
  });
}

function formatCurrencyOptionLabel(currency) {
  const meta = CURRENCY_META[currency];
  if (!meta) return currency;
  return `${meta.label} - ${currency}`;
}

function normalizeVisibleCurrencies(currencies) {
  const list = Array.isArray(currencies) ? currencies : DEFAULT_VISIBLE_CURRENCIES;
  const valid = list.filter((currency) => CURRENCY_META[currency]);
  return valid.length ? valid : [...DEFAULT_VISIBLE_CURRENCIES];
}

function getVisibleCurrencies() {
  return normalizeVisibleCurrencies(state.visibleCurrencies);
}

function updateCurrencyBadges() {
  setCurrencyBadge(elements.settingsCurrencyFlag, elements.settingsCurrencySelect.value);
  if (elements.currencySelect) setCurrencyBadge(elements.currencySelectFlag, elements.currencySelect.value);
  setCurrencyBadge(elements.rateCurrencyFlag, elements.rateCurrency.value);
  setCurrencyBadge(elements.converterFromFlag, elements.converterFrom.value);
  setCurrencyBadge(elements.converterToFlag, elements.converterTo.value);
  syncSearchableCurrencyPickers();
}

function setCurrencyBadge(node, currency) {
  if (!node) return;
  const meta = CURRENCY_META[currency];
  const flag = meta?.flag || currency || "--";
  node.textContent = flag;
  node.setAttribute("aria-label", meta ? `${meta.label} ${currency}` : currency);
}

function populateBookControls() {
  const books = [NO_BOOK_LABEL, ...state.books];
  const chatBooks = [...state.books];
  elements.bookSelect.innerHTML = "";
  elements.chatLogBookSelect.innerHTML = "";
  elements.overviewBookSelect.innerHTML = "";
  elements.bookSuggestions.innerHTML = "";
  books.forEach((book) => {
    const option = document.createElement("option");
    option.value = book === NO_BOOK_LABEL ? NO_BOOK : book;
    option.textContent = book;
    elements.bookSelect.appendChild(option);
    const overviewOption = option.cloneNode(true);
    elements.overviewBookSelect.appendChild(overviewOption);
  });
  const addOption = document.createElement("option");
  addOption.value = ADD_BOOK_OPTION;
  addOption.textContent = "Add book";
  elements.bookSelect.appendChild(addOption);
  const overviewAddOption = addOption.cloneNode(true);
  elements.overviewBookSelect.appendChild(overviewAddOption);
  const chatBookGroup = document.createElement("optgroup");
  chatBookGroup.label = "Books";
  chatBooks.forEach((book) => {
    const option = document.createElement("option");
    option.value = book;
    option.textContent = book;
    chatBookGroup.appendChild(option);
  });
  chatBookGroup.appendChild(addOption.cloneNode(true));
  elements.chatLogBookSelect.appendChild(chatBookGroup);
  if (Array.isArray(state.creditAccounts) && state.creditAccounts.length) {
    const chatCardGroup = document.createElement("optgroup");
    chatCardGroup.label = "Credit Cards";
    state.creditAccounts.forEach((account) => {
      const option = document.createElement("option");
      option.value = `${CHAT_CREDIT_OPTION_PREFIX}${account.id}`;
      option.textContent = `Credit card · ${account.name}`;
      chatCardGroup.appendChild(option);
    });
    elements.chatLogBookSelect.appendChild(chatCardGroup);
  }
  [...DEFAULT_BOOKS, ...state.books]
    .filter((book, index, array) => array.indexOf(book) === index)
    .forEach((book) => {
      const suggestion = document.createElement("option");
      suggestion.value = book;
      elements.bookSuggestions.appendChild(suggestion);
  });
  elements.bookSelect.value = state.activeBook || NO_BOOK;
  const fallbackSelectorValue = state.activeBook || (state.activeExpenseCreditAccountId ? `${CHAT_CREDIT_OPTION_PREFIX}${state.activeExpenseCreditAccountId}` : "");
  state.chatLogSelectorValue = state.chatLogSelectorValue || fallbackSelectorValue;
  const selectorExists = [...elements.chatLogBookSelect.options].some((option) => option.value === state.chatLogSelectorValue);
  elements.chatLogBookSelect.value = selectorExists ? state.chatLogSelectorValue : fallbackSelectorValue;
  if (!selectorExists) {
    state.chatLogSelectorValue = elements.chatLogBookSelect.value;
  }
  elements.chatLogTargetLabel.textContent = "Logging in";
  elements.overviewBookSelect.value = state.activeBook || NO_BOOK;
  elements.noBookCta.style.display = state.activeBook ? "none" : "grid";
  syncSearchableChatLogPicker(elements.chatLogBookSelect);
}

function getActiveExpenseCreditAccount() {
  return (state.creditAccounts || []).find((account) => account.id === state.activeExpenseCreditAccountId) || null;
}

function ensureActiveExpenseCreditAccountSelection() {
  state.creditAccounts = Array.isArray(state.creditAccounts) ? state.creditAccounts : [];
  if (state.activeExpenseCreditAccountId && state.creditAccounts.some((account) => account.id === state.activeExpenseCreditAccountId)) {
    return;
  }
  state.activeExpenseCreditAccountId = state.creditAccounts.length === 1 ? state.creditAccounts[0].id : "";
}

function handleChatSubmit(event) {
  event.preventDefault();
  const text = elements.chatInput.value.trim();
  if (!text) return;

  addUserMessage(text);
  const reply = processMessage(text);
  if (typeof reply === "string") {
    addAssistantMessage(reply);
  } else if (reply?.text) {
    addAssistantMessage(reply.text, reply.action || null);
  }
  elements.chatInput.value = "";
  renderAll();
}

function handleChatAction(event) {
  const actionButton = event.target.closest("[data-chat-action]");
  if (!actionButton) return;
  if (actionButton.dataset.chatAction === "revert-transfer") {
    revertChatTransfer(actionButton.dataset.messageId);
  }
}

function revertChatTransfer(messageId) {
  const message = state.chat.find((item) => item.id === messageId);
  const action = message?.action;
  if (!action || action.type !== "revert-transfer" || action.reverted) return;
  const fromWallet = state.wallets.find((wallet) => wallet.id === action.fromWalletId);
  const toWallet = state.wallets.find((wallet) => wallet.id === action.toWalletId);
  const amount = Number(action.amount);
  if (!fromWallet || !toWallet || !Number.isFinite(amount) || amount <= 0) {
    showToast("This transfer can no longer be reverted.");
    return;
  }
  if (toWallet.amount < amount) {
    showToast(`${toWallet.name} no longer has enough balance to revert this transfer.`);
    return;
  }
  toWallet.amount = roundCurrency(toWallet.amount - amount);
  fromWallet.amount = roundCurrency(fromWallet.amount + amount);
  action.reverted = true;
  persistState();
  addAssistantMessage(`Transfer reverted. ${formatCurrency(amount, state.preferredCurrency)} is back in ${fromWallet.name}.`);
  renderAll();
}

function handleSaveBudget() {
  const parsed = parseFlexibleNumber(elements.budgetInput.value.trim());
  if (!Number.isFinite(parsed) || parsed < 0) {
    addAssistantMessage("Enter a valid budget amount such as 30000, 30k, or 43,000.");
    renderAll();
    return;
  }
  if (!state.activeBook) {
    addAssistantMessage("Create or select a book first before saving a budget.");
    renderAll();
    return;
  }
  state.bookBudgets[state.activeBook] = roundCurrency(parsed);
  persistState();
  addAssistantMessage(`Saved a monthly budget of ${formatCurrency(parsed, state.preferredCurrency)} for ${state.activeBook}.`);
  renderAll();
}

function handleSpentTotalEdit() {
  if (!state.activeBook) {
    addAssistantMessage("Create or select a book first before editing spent.");
    renderAll();
    return;
  }
  const currentSpent = calculateMonthlySummary().spent;
  const nextValue = window.prompt(
    "Set the spent total for this view",
    String(currentSpent || "")
  );
  if (nextValue === null) return;
  const parsed = parseFlexibleNumber(nextValue);
  if (!Number.isFinite(parsed) || parsed < 0) {
    addAssistantMessage("Enter a valid spent amount such as 3233, 3,233, or 3.2k.");
    renderAll();
    return;
  }
  const delta = roundCurrency(parsed - currentSpent);
  if (delta === 0) {
    addAssistantMessage("Spent total is already up to date.");
    renderAll();
    return;
  }
  applyBookSpendAdjustment(delta, state.activeBook);
  addAssistantMessage(`Spent total adjusted to ${formatCurrency(parsed, state.preferredCurrency)}.`);
  renderAll();
}

function handleBudgetTotalEdit() {
  if (!state.activeBook) {
    addAssistantMessage("Create or select a book first before editing its budget.");
    renderAll();
    return;
  }
  const nextValue = window.prompt(
    `Set the monthly budget for ${state.activeBook}`,
    String(getBudgetForBook(state.activeBook) ?? "")
  );
  if (nextValue === null) return;
  const parsed = parseFlexibleNumber(nextValue);
  if (!Number.isFinite(parsed) || parsed < 0) {
    addAssistantMessage("Enter a valid budget amount such as 30000, 30,000, or 30k.");
    renderAll();
    return;
  }
  state.bookBudgets[state.activeBook] = roundCurrency(parsed);
  persistState();
  addAssistantMessage(`Updated ${state.activeBook} budget to ${formatCurrency(parsed, state.preferredCurrency)}.`);
  renderAll();
}

function handleCurrencyChange() {
  const source = [elements.settingsCurrencySelect, elements.currencySelect].filter(Boolean).find((select) => select === document.activeElement) || elements.settingsCurrencySelect;
  const nextCurrency = source.value;
  if (nextCurrency === state.preferredCurrency) return;
  const previousCurrency = state.preferredCurrency;
  pendingCurrencyChange = { previousCurrency, nextCurrency };
  elements.currencyChangeHeading.textContent = `Change display currency from ${previousCurrency} to ${nextCurrency}?`;
  elements.currencyChangeCopy.textContent = "Earnest will convert saved wallet balances, budgets, goals, bills, credit trackers, and matching entries using your saved exchange rates.";
  openOverlay(elements.currencyChangeModal);
}

function cancelCurrencyChange() {
  pendingCurrencyChange = null;
  if (elements.currencySelect) elements.currencySelect.value = state.preferredCurrency;
  elements.settingsCurrencySelect.value = state.preferredCurrency;
  syncSearchableCurrencyPickers();
  closeOverlay(elements.currencyChangeModal);
}

function handleCurrencyChangeModalClick(event) {
  if (event.target.closest("[data-close-currency-change-modal='true']")) {
    cancelCurrencyChange();
  }
}

function confirmCurrencyChange() {
  if (!pendingCurrencyChange) return;
  const { previousCurrency, nextCurrency } = pendingCurrencyChange;
  convertStateCurrency(previousCurrency, nextCurrency);
  state.preferredCurrency = nextCurrency;
  pendingCurrencyChange = null;
  if (elements.currencySelect) elements.currencySelect.value = state.preferredCurrency;
  elements.settingsCurrencySelect.value = state.preferredCurrency;
  closeOverlay(elements.currencyChangeModal);
  persistState();
  showToast(`Display currency changed to ${state.preferredCurrency}.`);
  updateCurrencyBadges();
  renderAll();
}

function convertStateCurrency(fromCurrency, toCurrency) {
  const convert = (value) => roundCurrency(convertCurrency(Number(value) || 0, fromCurrency, toCurrency));
  state.wallets.forEach((wallet) => {
    wallet.amount = convert(wallet.amount);
  });
  Object.keys(state.bookBudgets || {}).forEach((book) => {
    state.bookBudgets[book] = convert(state.bookBudgets[book]);
  });
  state.goals.forEach((goal) => {
    goal.target = convert(goal.target);
    goal.saved = convert(goal.saved);
  });
  state.subscriptions.forEach((item) => {
    item.amount = convert(item.amount);
  });
  (state.creditAccounts || []).forEach((account) => {
    account.limit = convert(account.limit);
    account.amountDue = convert(account.amountDue);
  });
  state.creditCards.forEach((credit) => {
    credit.monthlyPayment = convert(credit.monthlyPayment);
    credit.leftToPay = convert(credit.leftToPay);
    credit.totalTransaction = convert(credit.totalTransaction || credit.leftToPay);
  });
  state.insuranceAssets.forEach((asset) => {
    asset.amount = convert(asset.amount);
  });
  state.entries.forEach((entry) => {
    if (entry.currency !== fromCurrency) return;
    entry.amount = convert(entry.amount);
    entry.currency = toCurrency;
    if (Array.isArray(entry.items)) {
      entry.items.forEach((item) => {
        if (typeof item.price === "number") item.price = convert(item.price);
      });
    }
  });
}

function handleRateSave(event) {
  event.preventDefault();
  const currency = elements.rateCurrency.value;
  const rateValue = Number(elements.rateValue.value);
  if (!Number.isFinite(rateValue) || rateValue <= 0) {
    addAssistantMessage("Exchange rate must be a positive number.");
    renderAll();
    return;
  }
  state.exchangeRates[currency] = roundCurrency(rateValue);
  state.exchangeRatesAsOf = state.exchangeRatesAsOf || toIsoDate(new Date());
  state.exchangeRatesSource = "Manual user-entered rate";
  persistState();
  addAssistantMessage(`Saved manual rate: 1 ${currency} = ${rateValue} PHP.`);
  elements.rateValue.value = "";
  renderAll();
}

async function refreshExchangeRates() {
  elements.refreshRates.disabled = true;
  elements.refreshRates.textContent = "Refreshing...";
  try {
    const response = await fetch("https://api.frankfurter.dev/v2/rates?base=PHP");
    if (!response.ok) throw new Error("Rate refresh failed");
    const data = await response.json();
    state.exchangeRates.PHP = 1;
    if (Array.isArray(data)) {
      data.forEach((entry) => {
        if (!entry?.quote || !Number.isFinite(Number(entry.rate))) return;
        state.exchangeRates[entry.quote] = roundCurrency(1 / Number(entry.rate));
      });
      state.exchangeRatesAsOf = data[0]?.date || new Date().toISOString().slice(0, 10);
    } else {
      Object.entries(data.rates || {}).forEach(([currency, rate]) => {
        if (!Number.isFinite(Number(rate))) return;
        state.exchangeRates[currency] = roundCurrency(1 / Number(rate));
      });
      state.exchangeRatesAsOf = data.date || new Date().toISOString().slice(0, 10);
    }
    state.exchangeRatesSource = LIVE_RATE_SOURCE;
    persistState();
    showToast(`Exchange rates refreshed. Source date: ${state.exchangeRatesAsOf}.`);
  } catch (error) {
    showToast("Could not refresh live rates. Saved rates are still in place.");
  } finally {
    elements.refreshRates.disabled = false;
    elements.refreshRates.textContent = "Refresh live rates";
    renderAll();
  }
}

function handleBookCreate(event) {
  event.preventDefault();
  const created = createBook(elements.bookInput.value.trim());
  if (!created) return;
  elements.bookInput.value = "";
  toggleBookCreation(false);
  addAssistantMessage(`Created a new book named ${created}.`);
  renderAll();
}

function handleBookChange() {
  if (elements.bookSelect.value === ADD_BOOK_OPTION) {
    toggleBookCreation(false);
    openBookModal();
    elements.bookSelect.value = state.activeBook || NO_BOOK;
    return;
  }
  toggleBookCreation(false);
  state.activeBook = elements.bookSelect.value === NO_BOOK ? "" : elements.bookSelect.value;
  state.chatLogSelectorValue = state.activeBook || "";
  persistState();
  renderAll();
}

function handleChatLogBookChange() {
  if (elements.chatLogBookSelect.value === ADD_BOOK_OPTION) {
    openBookModal();
    elements.chatLogBookSelect.value = state.chatLogSelectorValue || state.activeBook || "";
    syncSearchableChatLogPicker(elements.chatLogBookSelect);
    return;
  }
  const nextValue = elements.chatLogBookSelect.value;
  state.chatLogSelectorValue = nextValue;
  if (nextValue.startsWith(CHAT_CREDIT_OPTION_PREFIX)) {
    state.activeExpenseCreditAccountId = nextValue.replace(CHAT_CREDIT_OPTION_PREFIX, "");
    persistState();
    renderAll();
    const activeCard = getActiveExpenseCreditAccount();
    if (activeCard) {
      showToast(`${activeCard.name} is ready for chat charges.`);
    }
    return;
  }
  state.activeBook = nextValue === NO_BOOK ? "" : nextValue;
  persistState();
  renderAll();
}

function handleWalletPromptToggle() {
  state.useDefaultWalletForChat = elements.walletPromptToggle.checked;
  persistState();
  renderWalletPromptPreference();
  showToast(state.useDefaultWalletForChat ? "Default wallet mode enabled." : "Wallet prompt mode enabled.");
}

function handleOverviewBookChange() {
  if (elements.overviewBookSelect.value === ADD_BOOK_OPTION) {
    handleQuickBookCreate();
    elements.overviewBookSelect.value = state.activeBook || NO_BOOK;
    return;
  }
  state.activeBook = elements.overviewBookSelect.value === NO_BOOK ? "" : elements.overviewBookSelect.value;
  persistState();
  renderAll();
}

function handleQuickBookCreate() {
  openBookModal();
}

function openBookModal() {
  openOverlay(elements.bookModal);
  elements.bookModalInput.value = "";
  elements.bookModalInput.focus();
}

function closeBookModal() {
  closeOverlay(elements.bookModal);
}

function handleBookModalBackdrop(event) {
  if (event.target.closest("[data-close-book-modal='true']")) {
    closeBookModal();
  }
}

function handleBookModalSave(event) {
  event.preventDefault();
  const created = createBook(elements.bookModalInput.value.trim());
  if (!created) return;
  closeBookModal();
  addAssistantMessage(`Created a new book named ${created}.`);
  renderAll();
}

function createBook(rawName) {
  const bookName = capitalizeWords(String(rawName).trim());
  if (!bookName) return "";
  state.bookColors = state.bookColors || {};
  if (state.books.includes(bookName) || bookName === NO_BOOK_LABEL) {
    addAssistantMessage(`The book "${bookName}" already exists.`);
    renderAll();
    return "";
  }
  state.books.push(bookName);
  state.bookColors[bookName] = state.bookColors[bookName] || pickBookColor(bookName);
  state.activeBook = bookName;
  persistState();
  populateBookControls();
  return bookName;
}

function getDefaultWallet() {
  return state.wallets.find((item) => item.isPrimary) || null;
}

function setDefaultWallet(walletId) {
  const wallet = state.wallets.find((item) => item.id === walletId);
  if (!wallet) return null;
  state.wallets.forEach((item) => {
    item.isPrimary = item.id === wallet.id;
  });
  return wallet;
}

function ensureDefaultIncomeWallet() {
  const existing = getDefaultWallet();
  if (existing) return existing;
  const wallet = {
    id: crypto.randomUUID(),
    name: "Income Wallet",
    type: "Custom",
    amount: 0,
    isPrimary: true,
    isPinned: false,
  };
  state.wallets.push(wallet);
  if (!state.wallets.some((item) => item.id !== wallet.id && item.isPrimary)) {
    wallet.isPrimary = true;
  }
  return wallet;
}

function getWalletByName(name) {
  return state.wallets.find((wallet) => wallet.name.toLowerCase() === String(name).toLowerCase());
}

function toggleBookCreation(visible) {
  elements.bookForm.classList.toggle("is-visible", visible);
}

function getBookOrder() {
  return state.books;
}

function getBookPosition(book = state.activeBook) {
  return getBookOrder().indexOf(book);
}

function handleBookRename() {
  if (!state.activeBook) {
    addAssistantMessage("Select a specific book before renaming it.");
    renderAll();
    return;
  }
  const nextName = window.prompt("Rename selected book", state.activeBook);
  if (nextName === null) return;
  const trimmed = capitalizeWords(nextName.trim());
  if (!trimmed) return;
  if (state.books.includes(trimmed)) {
    addAssistantMessage(`The book "${trimmed}" already exists.`);
    renderAll();
    return;
  }
  renameBookRecord(state.activeBook, trimmed);
  state.activeBook = trimmed;
  persistState();
  addAssistantMessage(`Renamed the book to ${trimmed}.`);
  renderAll();
}

function renameBookRecord(oldName, nextName) {
  state.bookColors = state.bookColors || {};
  state.books = state.books.map((book) => (book === oldName ? nextName : book));
  state.entries.forEach((entry) => {
    if (entry.book === oldName) entry.book = nextName;
  });
  if (Object.prototype.hasOwnProperty.call(state.bookBudgets, oldName)) {
    state.bookBudgets[nextName] = state.bookBudgets[oldName];
    delete state.bookBudgets[oldName];
  }
  if (Object.prototype.hasOwnProperty.call(state.bookColors, oldName)) {
    state.bookColors[nextName] = state.bookColors[oldName];
    delete state.bookColors[oldName];
  } else {
    state.bookColors[nextName] = pickBookColor(nextName);
  }
}

function handleBookDelete() {
  if (!state.activeBook) {
    addAssistantMessage("Select a specific book before deleting it.");
    renderAll();
    return;
  }
  const bookToDelete = state.activeBook;
  const confirmed = window.confirm(`Delete the book "${bookToDelete}" and keep its transactions unassigned?`);
  if (!confirmed) return;
  state.bookColors = state.bookColors || {};
  state.books = state.books.filter((book) => book !== bookToDelete);
  delete state.bookColors[bookToDelete];
  state.entries.forEach((entry) => {
    if (entry.book === bookToDelete) entry.book = "";
  });
  state.activeBook = state.books[0] || "";
  persistState();
  addAssistantMessage(`Deleted ${bookToDelete}. Its transactions are now unassigned.`);
  renderAll();
}

function handleLogbookBookTabClick(event) {
  const editButton = event.target.closest("[data-edit-book-tab]");
  if (editButton) {
    openBookTabModal(editButton.dataset.editBookTab);
    return;
  }
  const tab = event.target.closest("[data-book-tab]");
  if (!tab) return;
  state.activeBook = tab.dataset.bookTab === NO_BOOK ? "" : tab.dataset.bookTab;
  state.chatLogSelectorValue = state.activeBook || "";
  persistState();
  renderAll();
}

function handleExpenseCreditCardTabClick(event) {
  if (event.target.closest("[data-open-credit-card-modal='true']")) {
    openCreditAccountModal();
    return;
  }
  const tab = event.target.closest("[data-expense-credit-card-tab]");
  if (!tab) return;
  state.activeExpenseCreditAccountId = tab.dataset.expenseCreditCardTab;
  state.chatLogSelectorValue = `${CHAT_CREDIT_OPTION_PREFIX}${state.activeExpenseCreditAccountId}`;
  persistState();
  renderAll();
  const activeCard = getActiveExpenseCreditAccount();
  if (activeCard) {
    showToast(`${activeCard.name} is now selected for chat expenses.`);
  }
}

function openBookTabModal(bookName) {
  if (!bookName || !state.books.includes(bookName)) return;
  const currentColor = normalizeColor(state.bookColors?.[bookName]);
  bookTabModalState = {
    bookName,
    color: BOOK_COLOR_PALETTE.includes(currentColor) ? currentColor : pickBookColor(bookName),
  };
  elements.bookTabModalTitle.textContent = `Edit ${bookName}`;
  elements.bookTabModalInput.value = bookName;
  renderBookTabPalette();
  openOverlay(elements.bookTabModal);
  elements.bookTabModalInput.focus();
  elements.bookTabModalInput.select();
}

function closeBookTabModal() {
  closeOverlay(elements.bookTabModal);
}

function handleBookTabModalBackdrop(event) {
  if (event.target.closest("[data-close-book-tab-modal='true']")) {
    closeBookTabModal();
  }
}

function handleBookTabPaletteClick(event) {
  const button = event.target.closest("[data-book-tab-color]");
  if (!button) return;
  const color = button.dataset.bookTabColor;
  if (!BOOK_COLOR_PALETTE.includes(color)) return;
  bookTabModalState.color = color;
  renderBookTabPalette();
}

function renderBookTabPalette() {
  elements.bookTabPalette.innerHTML = BOOK_COLOR_PALETTE.map((color, index) => `
    <button
      type="button"
      class="book-color-dot ${color === bookTabModalState.color ? "is-selected" : ""}"
      style="--book-color-choice:${color}"
      data-book-tab-color="${color}"
      aria-label="Choose book color ${index + 1}"
      aria-pressed="${color === bookTabModalState.color ? "true" : "false"}"
    ></button>
  `).join("");
}

function handleBookTabModalSave(event) {
  event.preventDefault();
  const bookName = bookTabModalState.bookName;
  if (!bookName || !state.books.includes(bookName)) return;
  const trimmed = capitalizeWords(elements.bookTabModalInput.value.trim()) || bookName;
  if (trimmed !== bookName && state.books.includes(trimmed)) {
    addAssistantMessage(`The book "${trimmed}" already exists.`);
    renderAll();
    return;
  }
  const color = BOOK_COLOR_PALETTE.includes(bookTabModalState.color)
    ? bookTabModalState.color
    : pickBookColor(trimmed);
  if (trimmed !== bookName) {
    renameBookRecord(bookName, trimmed);
    if (state.activeBook === bookName) state.activeBook = trimmed;
  }
  state.bookColors[trimmed] = color;
  persistState();
  closeBookTabModal();
  showToast(`Updated ${trimmed} tab.`);
  renderAll();
}

function handleOverviewChipClick(event) {
  const chip = event.target.closest("[data-book-chip]");
  if (!chip) return;
  state.activeBook = chip.dataset.bookChip;
  persistState();
  renderAll();
}

function handleBookChipDragStart(event) {
  const chip = event.target.closest("[data-book-chip]");
  if (!chip) return;
  const book = chip.dataset.bookChip;
  draggedBookName = book;
  chip.classList.add("is-dragging");
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", book);
}

function handleBookChipDragOver(event) {
  const chip = event.target.closest("[data-book-chip]");
  if (!chip) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = "move";
}

function handleBookChipDrop(event) {
  const chip = event.target.closest("[data-book-chip]");
  if (!chip || !draggedBookName) return;
  event.preventDefault();
  const targetBook = chip.dataset.bookChip;
  if (targetBook === draggedBookName) return;
  const fromIndex = state.books.indexOf(draggedBookName);
  const toIndex = state.books.indexOf(targetBook);
  if (fromIndex < 0 || toIndex < 0) return;
  const [movedBook] = state.books.splice(fromIndex, 1);
  state.books.splice(toIndex, 0, movedBook);
  persistState();
  renderAll();
}

function handleBookChipDragEnd() {
  draggedBookName = "";
  elements.overviewBookChips.querySelectorAll(".is-dragging").forEach((chip) => {
    chip.classList.remove("is-dragging");
  });
}

function handleReminderSave(event) {
  event.preventDefault();
  const note = elements.reminderNote.value.trim() || "Log today's expenses in Earnest.";
  const time = elements.reminderTime.value || "20:00";
  state.reminder = {
    enabled: true,
    note,
    time,
    lastTriggeredOn: state.reminder?.lastTriggeredOn || "",
  };
  persistState();
  if (window.webkit?.messageHandlers?.reminderScheduler) {
    window.webkit.messageHandlers.reminderScheduler.postMessage(state.reminder);
    addAssistantMessage(`Daily reminder saved for ${time}.`);
  } else if ("Notification" in window) {
    Notification.requestPermission().then((permission) => {
      handleReminderPermissionResult(permission);
    });
  }
  renderAll();
}

function handleReminderPermissionResult(permission) {
  if (permission === "granted") {
    addAssistantMessage(`Reminder saved for ${state.reminder.time}.`);
  } else {
    addAssistantMessage("Reminder saved, but notification permission was not granted.");
  }
  renderAll();
}

function startReminderWatcher() {
  setInterval(maybeTriggerBrowserReminder, 60000);
  maybeTriggerBrowserReminder();
}

function maybeTriggerBrowserReminder() {
  if (!state.reminder?.enabled || !("Notification" in window) || Notification.permission !== "granted") return;
  const now = new Date();
  const current = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  const today = toIsoDate(now);
  if (current === state.reminder.time && state.reminder.lastTriggeredOn !== today) {
    new Notification("Earnest Reminder", { body: state.reminder.note });
    state.reminder.lastTriggeredOn = today;
    persistState();
    renderAll();
  }
  maybeTriggerCalendarReminders(today, current);
}

function maybeTriggerCalendarReminders(today, currentTime) {
  if (!Array.isArray(state.calendarEntries)) return;
  let changed = false;
  state.calendarEntries.forEach((entry) => {
    if (!entry?.reminderEnabled || !entry.time || !entry.date) return;
    if (entry.date !== today) return;
    if (entry.time !== currentTime) return;
    if (entry.lastTriggeredOn === today) return;
    new Notification("Earnest Calendar", {
      body: `${entry.title || "Reminder"}${entry.note ? ` - ${entry.note}` : ""}`,
    });
    entry.lastTriggeredOn = today;
    changed = true;
  });
  if (changed) {
    persistState();
    renderAll();
  }

}

function handleQuickWalletCreate() {
  openWalletModal("add");
}

function normalizeWalletType(type) {
  const cleaned = String(type).replace(/\s+/g, "").toLowerCase();
  const map = {
    defaultwallet: "Default Wallet",
    custom: "Custom",
    gcash: "GCash",
    bpi: "BPI",
    metrobank: "Metrobank",
    unionbank: "UnionBank",
    rcbc: "RCBC",
    maribank: "MariBank",
    bdo: "BDO",
    landbank: "LandBank",
    securitybank: "SecurityBank",
  };
  return map[cleaned] || "Custom";
}

function resolveWalletRecordName(type, rawName) {
  const isPrimary = type === "Default Wallet";
  return isPrimary
    ? (capitalizeWords(String(rawName).trim()) || DEFAULT_WALLET_NAME)
    : (type === "Custom" ? (capitalizeWords(String(rawName).trim()) || "Custom Wallet") : type);
}

function saveWalletRecord(type, rawName, amount) {
  const isPrimary = type === "Default Wallet";
  const name = resolveWalletRecordName(type, rawName);
  if (isPrimary) {
    state.wallets.forEach((wallet) => {
      wallet.isPrimary = false;
    });
  }
  const existing = state.wallets.find((wallet) => wallet.name === name);
  if (existing) {
    existing.amount = roundCurrency(amount);
    existing.type = isPrimary ? "Custom" : type;
    existing.isPrimary = isPrimary || Boolean(existing.isPrimary);
  } else {
    state.wallets.push({ id: crypto.randomUUID(), name, type: isPrimary ? "Custom" : type, amount: roundCurrency(amount), isPrimary: isPrimary || state.wallets.length === 0 });
  }
  persistState();
}

function getCreditAccountForEntry(entry) {
  if (!entry?.creditAccountId) return null;
  return state.creditAccounts?.find((account) => account.id === entry.creditAccountId) || null;
}

function applyEntryToCreditAccount(entry, direction = 1) {
  if (!entry || entry.type !== "expense" || entry.meta?.affectsIncomeOnly || entry.meta?.affectsSpendOnly) return null;
  const account = getCreditAccountForEntry(entry);
  if (!account) return null;
  const amountInPreferred = convertCurrency(entry.amount, entry.currency, state.preferredCurrency);
  account.amountDue = roundCurrency(Math.max(0, (account.amountDue || 0) + (amountInPreferred * direction)));
  entry.creditAccountName = account.name;
  return account;
}

function applyEntryToWallet(entry, direction = 1) {
  if (!entry || entry.meta?.affectsIncomeOnly || entry.meta?.affectsSpendOnly) return;
  const wallet = getWalletForEntry(entry);
  if (!wallet) return;
  const amountInPreferred = convertCurrency(entry.amount, entry.currency, state.preferredCurrency);
  const signedAmount = entry.type === "income" ? amountInPreferred : -amountInPreferred;
  wallet.amount = roundCurrency(Math.max(0, wallet.amount + (signedAmount * direction)));
}

function applyEntryFunding(entry, direction = 1) {
  if (entry?.creditAccountId && entry.type === "expense") {
    return applyEntryToCreditAccount(entry, direction);
  }
  return applyEntryToWallet(entry, direction);
}

function getWalletForEntry(entry) {
  if (entry.walletId) {
    const byId = state.wallets.find((wallet) => wallet.id === entry.walletId);
    if (byId) return byId;
  }
  if (entry.walletName) {
    const byName = getWalletByName(entry.walletName);
    if (byName) return byName;
  }
  return getDefaultWallet();
}

function prepareExpenseWallet(entry, options = {}) {
  if (!entry || entry.meta?.affectsIncomeOnly || entry.meta?.affectsSpendOnly) {
    return { ok: true, wallet: null };
  }
  const source = options.source || "general";
  const activeCard = source === "chat" ? getActiveExpenseCreditAccount() : null;
  if (entry.type === "expense" && activeCard) {
    entry.creditAccountId = activeCard.id;
    entry.creditAccountName = activeCard.name;
    return { ok: true, wallet: null, creditAccount: activeCard };
  }
  if (entry.type === "expense" && source === "chat") {
    return {
      ok: false,
      message: "Select a credit card above before logging expenses in chat.",
    };
  }
  if (!state.wallets.length) {
    openWalletModal("add", "", { source: entry.type === "income" ? "income" : "expense" });
    return {
      ok: false,
      message: `Create a wallet first before logging ${entry.type === "income" ? "income" : "an expense"}. I opened Add wallet for you, then send it again.`,
    };
  }
  const amountInPreferred = convertCurrency(entry.amount, entry.currency, state.preferredCurrency);
  const eligibleWallets = entry.type === "expense" ? getExpenseEligibleWallets() : state.wallets;
  if (entry.type === "expense" && !eligibleWallets.length) {
    return {
      ok: false,
      message: "All wallets are reserved for savings goals. Add another wallet or detach a goal wallet before logging expenses.",
    };
  }
  let wallet = null;
  if (eligibleWallets.length === 1) {
    wallet = eligibleWallets[0];
  } else if (state.useDefaultWalletForChat) {
    wallet = getDefaultWallet();
    if (wallet && entry.type === "expense" && isWalletReservedForGoal(wallet.id)) {
      wallet = null;
    }
    if (!wallet) {
      openWalletChoiceModal(entry, amountInPreferred);
      return {
        ok: false,
        pending: true,
        message: `No available default wallet is selected. Choose a wallet for ${formatCurrency(amountInPreferred, state.preferredCurrency)} or tap Set default on a non-goal wallet card.`,
      };
    }
  } else {
    openWalletChoiceModal(entry, amountInPreferred);
    return {
      ok: false,
      pending: true,
      message: `Choose a wallet for ${formatCurrency(amountInPreferred, state.preferredCurrency)} in the wallet window.`,
    };
  }
  if (entry.type === "expense" && wallet.amount < amountInPreferred) {
    return {
      ok: false,
      message: `${wallet.name} only has ${formatCurrency(wallet.amount, state.preferredCurrency)}. I did not log this expense because ${formatCurrency(amountInPreferred, state.preferredCurrency)} cannot be deducted.`,
    };
  }
  entry.walletId = wallet.id;
  entry.walletName = wallet.name;
  return { ok: true, wallet };
}

function prepareEntriesWallet(entries, options = {}) {
  const source = options.source || "general";
  const activeCard = source === "chat" ? getActiveExpenseCreditAccount() : null;
  const hasExpense = entries.some((entry) => entry?.type === "expense");
  if (source === "chat" && hasExpense && !activeCard) {
    return {
      ok: false,
      message: "Select a credit card above before logging expenses in chat.",
    };
  }
  if (activeCard) {
    entries
      .filter((entry) => entry && entry.type === "expense" && !entry.meta?.affectsIncomeOnly && !entry.meta?.affectsSpendOnly)
      .forEach((entry) => {
        entry.creditAccountId = activeCard.id;
        entry.creditAccountName = activeCard.name;
      });
  }
  const walletEntries = entries.filter((entry) => entry && !entry.meta?.affectsIncomeOnly && !entry.meta?.affectsSpendOnly && !(entry.type === "expense" && entry.creditAccountId));
  if (!walletEntries.length) {
    return { ok: true, wallet: null, creditAccount: activeCard };
  }
  if (!state.wallets.length) {
    openWalletModal("add", "", { source: "expense" });
    return {
      ok: false,
      message: "Create a wallet first before logging this list. I opened Add wallet for you, then send the list again.",
    };
  }
  const totalExpense = walletEntries
    .filter((entry) => entry.type === "expense")
    .reduce((sum, entry) => sum + convertCurrency(entry.amount, entry.currency, state.preferredCurrency), 0);
  const walletHasExpense = walletEntries.some((entry) => entry.type === "expense");
  const eligibleWallets = walletHasExpense ? getExpenseEligibleWallets() : state.wallets;
  if (walletHasExpense && !eligibleWallets.length) {
    return {
      ok: false,
      message: "All wallets are reserved for savings goals. Add another wallet or detach a goal wallet before logging expenses.",
    };
  }
  let wallet = null;
  if (eligibleWallets.length === 1) {
    wallet = eligibleWallets[0];
  } else if (state.useDefaultWalletForChat) {
    wallet = getDefaultWallet();
    if (wallet && walletHasExpense && isWalletReservedForGoal(wallet.id)) {
      wallet = null;
    }
    if (!wallet) {
      openWalletChoiceModal(walletEntries, totalExpense);
      return {
        ok: false,
        pending: true,
        message: `No available default wallet is selected. Choose a wallet for this list or tap Set default on a non-goal wallet card.`,
      };
    }
  } else {
    openWalletChoiceModal(walletEntries, totalExpense);
    return {
      ok: false,
      pending: true,
      message: `Choose a wallet for this ${walletEntries.length}-item list in the wallet window.`,
    };
  }
  if (totalExpense && wallet.amount < totalExpense) {
    return {
      ok: false,
      message: `${wallet.name} only has ${formatCurrency(wallet.amount, state.preferredCurrency)}. I did not log this list because ${formatCurrency(totalExpense, state.preferredCurrency)} cannot be deducted.`,
    };
  }
  walletEntries.forEach((entry) => {
    entry.walletId = wallet.id;
    entry.walletName = wallet.name;
  });
  return { ok: true, wallet, creditAccount: activeCard };
}

function openWalletChoiceModal(entry, amountInPreferred) {
  const entries = Array.isArray(entry) ? entry.map((item) => ({ ...item })) : [{ ...entry }];
  pendingWalletChoiceEntry = entries.length === 1 ? entries[0] : entries;
  const isBatch = entries.length > 1;
  const isExpense = entries.some((item) => item.type === "expense");
  const amountCopy = formatCurrency(amountInPreferred, state.preferredCurrency);
  elements.walletChoiceTitle.textContent = isExpense ? "Deduct from wallet" : "Add income to wallet";
  elements.walletChoiceCopy.textContent = isBatch
    ? `Choose which wallet should handle this ${entries.length}-item list${amountInPreferred ? ` totaling ${amountCopy}` : ""}.`
    : (isExpense
      ? `Choose which wallet should deduct ${amountCopy}.`
      : `Choose which wallet should receive ${amountCopy}.`);
  elements.walletChoiceList.innerHTML = state.wallets.map((wallet) => {
    const reservedGoal = getGoalForWallet(wallet.id);
    const disabled = isExpense && (wallet.amount < amountInPreferred || Boolean(reservedGoal));
    const smallText = reservedGoal
      ? `Reserved for goal: ${reservedGoal.name}`
      : (wallet.type || "Custom wallet");
    return `
      <button type="button" class="wallet-choice-card" data-wallet-choice="${wallet.id}" ${disabled ? "disabled" : ""}>
        <span>
          <strong>${wallet.name}</strong>
          <small>${smallText}</small>
        </span>
        <em>${formatCurrency(wallet.amount, state.preferredCurrency)}</em>
      </button>
    `;
  }).join("");
  openOverlay(elements.walletChoiceModal);
}

function closeWalletChoiceModal() {
  pendingWalletChoiceEntry = null;
  closeOverlay(elements.walletChoiceModal);
}

function handleWalletChoiceModalClick(event) {
  if (event.target.closest("[data-close-wallet-choice-modal='true']")) {
    closeWalletChoiceModal();
    return;
  }
  const choice = event.target.closest("[data-wallet-choice]");
  if (!choice || !pendingWalletChoiceEntry) return;
  const wallet = state.wallets.find((item) => item.id === choice.dataset.walletChoice);
  if (!wallet) return;
  const entries = Array.isArray(pendingWalletChoiceEntry)
    ? pendingWalletChoiceEntry.map((entry) => ({ ...entry, walletId: wallet.id, walletName: wallet.name }))
    : [{ ...pendingWalletChoiceEntry, walletId: wallet.id, walletName: wallet.name }];
  if (entries.some((entry) => entry.type === "expense") && isWalletReservedForGoal(wallet.id)) {
    addAssistantMessage(`${wallet.name} is reserved for a savings goal and cannot be used for expenses.`);
    return;
  }
  const totalExpense = entries
    .filter((entry) => entry.type === "expense")
    .reduce((sum, entry) => sum + convertCurrency(entry.amount, entry.currency, state.preferredCurrency), 0);
  if (totalExpense && wallet.amount < totalExpense) {
    addAssistantMessage(`${wallet.name} only has ${formatCurrency(wallet.amount, state.preferredCurrency)}. I did not log this because ${formatCurrency(totalExpense, state.preferredCurrency)} cannot be deducted.`);
    closeWalletChoiceModal();
    renderAll();
    return;
  }
  state.entries.unshift(...entries);
  entries.forEach((entry) => applyEntryFunding(entry));
  persistState();
  closeWalletChoiceModal();
  if (entries.length > 1) {
    addAssistantMessage(`Logged ${entries.length} entries from your list. Deducted/added through ${wallet.name}.`);
  } else {
    const [entry] = entries;
    addAssistantMessage(`${entry.type === "expense" ? "Logged expense" : "Logged income"}: ${formatEntryAmount(entry)} for ${entry.category} in ${entry.book} on ${formatDate(entry.date)}. ${entry.type === "expense" ? "Deducted from" : "Added to"} ${wallet.name}.`);
  }
  renderAll();
}

function populateWalletTransferControls() {
  const wallets = [...state.wallets];
  const transferCard = elements.walletTransferForm.closest(".wallet-transfer-card");
  transferCard.classList.toggle("has-no-wallets", wallets.length === 0);
  transferCard.classList.toggle("has-one-wallet", wallets.length === 1);
  const selects = [elements.transferFromWallet, elements.transferToWallet];
  selects.forEach((select) => {
    select.innerHTML = "";
    wallets.forEach((wallet) => {
      const option = document.createElement("option");
      option.value = wallet.name;
      option.textContent = `${wallet.name} - ${formatCurrency(wallet.amount, state.preferredCurrency)}`;
      select.appendChild(option);
    });
  });
  elements.transferFromWallet.disabled = wallets.length === 0;
  elements.transferToWallet.disabled = wallets.length < 2;
  elements.walletTransferSwap.disabled = wallets.length < 2;
  elements.transferAmount.disabled = wallets.length < 2;
  elements.walletTransferForm.querySelector("button[type='submit']").disabled = wallets.length < 2;
  if (wallets.length >= 2) {
    elements.transferFromWallet.value = wallets[0].name;
    elements.transferToWallet.value = wallets[1].name;
  } else if (wallets.length === 1) {
    elements.transferFromWallet.value = wallets[0].name;
    elements.transferToWallet.value = wallets[0].name;
  }
}

function swapWalletTransferDirection() {
  const fromValue = elements.transferFromWallet.value;
  const toValue = elements.transferToWallet.value;
  elements.transferFromWallet.value = toValue;
  elements.transferToWallet.value = fromValue;
  clearTransferError();
  elements.walletTransferSwap.classList.add("is-swapped");
  window.setTimeout(() => {
    elements.walletTransferSwap.classList.remove("is-swapped");
  }, 180);
}

function showTransferError(message) {
  elements.transferError.textContent = message;
  elements.transferError.classList.add("is-visible");
  elements.transferAmount.classList.add("is-invalid");
  elements.transferAmount.setAttribute("aria-invalid", "true");
}

function clearTransferError() {
  elements.transferError.textContent = "";
  elements.transferError.classList.remove("is-visible");
  elements.transferAmount.classList.remove("is-invalid");
  elements.transferAmount.removeAttribute("aria-invalid");
}

function handleWalletTransfer(event) {
  event.preventDefault();
  clearTransferError();
  const fromWallet = getWalletByName(elements.transferFromWallet.value);
  const toWallet = getWalletByName(elements.transferToWallet.value);
  const amount = parseFlexibleNumber(elements.transferAmount.value.trim());
  if (!fromWallet || !toWallet || fromWallet.id === toWallet.id) {
    showTransferError("Choose two different wallets before transferring.");
    return;
  }
  if (!Number.isFinite(amount) || amount <= 0) {
    showTransferError("Transfer amount must be a valid number such as 1000 or 1k.");
    return;
  }
  if (fromWallet.amount < amount) {
    showTransferError(`${fromWallet.name} only has ${formatCurrency(fromWallet.amount, state.preferredCurrency)}. You cannot transfer ${formatCurrency(amount, state.preferredCurrency)}.`);
    return;
  }
  fromWallet.amount = roundCurrency(fromWallet.amount - amount);
  toWallet.amount = roundCurrency(toWallet.amount + amount);
  elements.transferAmount.value = "";
  persistState();
  addAssistantMessage(`Transferred ${formatCurrency(amount, state.preferredCurrency)} from ${fromWallet.name} to ${toWallet.name}. Tap Revert if this was a mistake.`, {
    type: "revert-transfer",
    fromWalletId: fromWallet.id,
    toWalletId: toWallet.id,
    amount: roundCurrency(amount),
    reverted: false,
  });
  renderAll();
}

function fillTransferMaxAmount() {
  const fromWallet = getWalletByName(elements.transferFromWallet.value);
  if (!fromWallet) return;
  elements.transferAmount.value = formatAmountText(String(fromWallet.amount));
  clearTransferError();
}

function togglePaydayForm() {
  openOverlay(elements.paydayModal);
  elements.paydayDate.value = state.paydayDate || "";
}

function closePaydayModal() {
  closeOverlay(elements.paydayModal);
}

function handlePaydayModalBackdrop(event) {
  if (event.target.closest("[data-close-payday-modal='true']")) {
    closePaydayModal();
  }
}

function openWalletModal(mode = "add", walletId = "", options = {}) {
  walletModalState = { mode, walletId, source: options.source || "" };
  const wallet = walletId ? state.wallets.find((item) => item.id === walletId) : null;
  const modalWalletType = wallet ? normalizeWalletType(wallet.type) : "Custom";
  clearWalletModalAmountError();
  openOverlay(elements.walletModal);
  elements.walletModalType.value = modalWalletType === "Default Wallet" ? "Custom" : modalWalletType;
  elements.walletModalName.value = wallet ? wallet.name : "";
  elements.walletModalName.dataset.autoName = wallet ? "false" : "false";
  elements.walletModalAmount.value = wallet ? formatAmountText(String(wallet.amount)) : "";
  renderWalletModalState();
  if (mode === "rename") {
    elements.walletModalName.focus();
  } else {
    elements.walletModalAmount.focus();
  }
}

function closeWalletModal() {
  walletModalState = { mode: "add", walletId: "", source: "" };
  clearWalletModalAmountError();
  closeDuplicateWalletModal();
  closeOverlay(elements.walletModal);
}

function handleWalletModalBackdrop(event) {
  if (event.target.closest("[data-close-wallet-modal='true']")) {
    closeWalletModal();
  }
}

function openDuplicateWalletModal(walletName, type, rawName, amount) {
  pendingDuplicateWallet = { walletName, type, rawName, amount };
  elements.walletDuplicateCopy.textContent = `A wallet named "${walletName}" already exists. Keep this name and update that wallet, or cancel to choose another name.`;
  openOverlay(elements.walletDuplicateModal);
}

function closeDuplicateWalletModal() {
  pendingDuplicateWallet = null;
  closeOverlay(elements.walletDuplicateModal);
}

function handleDuplicateWalletModalBackdrop(event) {
  if (event.target.closest("[data-close-wallet-duplicate-modal='true']")) {
    closeDuplicateWalletModal();
  }
}

function confirmDuplicateWalletName() {
  if (!pendingDuplicateWallet) return;
  const { walletName, type, rawName, amount } = pendingDuplicateWallet;
  saveWalletRecord(type, rawName, amount);
  addAssistantMessage(`Kept the wallet name "${walletName}" and updated the existing wallet balance to ${formatCurrency(amount, state.preferredCurrency)}.`);
  closeDuplicateWalletModal();
  closeWalletModal();
  renderAll();
}

function renderWalletModalState() {
  const isEdit = walletModalState.mode === "edit";
  const isRename = walletModalState.mode === "rename";
  const isExpensePrompt = walletModalState.source === "expense" && !isEdit && !isRename;
  const isIncomePrompt = walletModalState.source === "income" && !isEdit && !isRename;
  const type = elements.walletModalType.value;
  const isCustom = type === "Custom";
  if (!isEdit && !isRename) {
    if (isCustom) {
      if (elements.walletModalName.dataset.autoName === "true") {
        elements.walletModalName.value = "";
      }
      elements.walletModalName.dataset.autoName = "false";
    } else {
      elements.walletModalName.value = type;
      elements.walletModalName.dataset.autoName = "true";
    }
  }
  elements.walletModalCoreFields.style.display = isRename ? "none" : "flex";
  elements.walletModalNameBlock.style.display = isEdit || (!isRename && !isCustom) ? "none" : "grid";
  elements.walletExpenseInstructions.hidden = !(isExpensePrompt || isIncomePrompt);
  if (isExpensePrompt || isIncomePrompt) {
    elements.walletExpenseInstructions.querySelector("strong").textContent = isIncomePrompt
      ? "Wallet needed for this income"
      : "Wallet needed for this expense";
    elements.walletExpenseInstructions.querySelector("p").textContent = isIncomePrompt
      ? "Add a wallet first so Earnest knows where to place your income. After saving the wallet, send the income again."
      : "Add a wallet first so Earnest knows where to deduct your spending. After saving the wallet, send the expense again and it will be deducted from that wallet.";
  }
  elements.walletModalType.disabled = isRename;
  elements.walletModalAmount.disabled = isRename;
  elements.walletModalName.readOnly = isEdit ? true : (!isCustom && !isRename);
  elements.walletModalName.placeholder = isRename
    ? "Rename wallet"
    : (isCustom ? "Custom wallet name" : "Wallet name");
  elements.walletModalTitle.textContent = isEdit ? "Edit wallet" : isRename ? "Rename wallet" : "Add wallet";
  elements.walletModalSubmit.textContent = isEdit ? "Save changes" : isRename ? "Save name" : "Save wallet";
  if (isRename) {
    clearWalletModalAmountError();
  }
}

function clearWalletModalAmountError() {
  elements.walletModalAmount.classList.remove("is-invalid");
  elements.walletModalAmount.removeAttribute("aria-invalid");
  elements.walletModalAmountError.textContent = "";
  elements.walletModalAmountError.classList.remove("is-visible");
}

function validateWalletModalAmount(showEmptyError = true) {
  if (walletModalState.mode === "rename") {
    clearWalletModalAmountError();
    return true;
  }
  const rawAmount = elements.walletModalAmount.value.trim();
  const parsedAmount = parseFlexibleNumber(rawAmount);
  const hasLetters = /[a-z]/i.test(rawAmount.replace(/[km]/gi, ""));
  const isValid = rawAmount
    && Number.isFinite(parsedAmount)
    && parsedAmount >= 0
    && !hasLetters;
  if (isValid || (!rawAmount && !showEmptyError)) {
    clearWalletModalAmountError();
    return isValid;
  }
  elements.walletModalAmount.classList.add("is-invalid");
  elements.walletModalAmount.setAttribute("aria-invalid", "true");
  elements.walletModalAmountError.textContent = rawAmount
    ? "Please input numbers only. You can use commas, decimals, or k like 15,000 or 15k."
    : "Please enter a starting balance using numbers only.";
  elements.walletModalAmountError.classList.add("is-visible");
  return false;
}

function handleWalletModalSave(event) {
  event.preventDefault();
  const editingWallet = walletModalState.walletId
    ? state.wallets.find((item) => item.id === walletModalState.walletId)
    : null;
  if (walletModalState.mode === "rename") {
    if (!editingWallet) return;
    const nextName = capitalizeWords(elements.walletModalName.value.trim());
    if (!nextName) {
      addAssistantMessage("Enter a wallet name first.");
      renderAll();
      return;
    }
    const nameTaken = state.wallets.find((wallet) => wallet.id !== editingWallet.id && wallet.name.toLowerCase() === nextName.toLowerCase());
    if (nameTaken) {
      addAssistantMessage(`A wallet named ${nextName} already exists.`);
      renderAll();
      return;
    }
    editingWallet.name = nextName;
    editingWallet.type = "Custom";
    persistState();
    addAssistantMessage(`Renamed wallet to ${nextName}.`);
    closeWalletModal();
    renderAll();
    return;
  }
  const type = elements.walletModalType.value;
  if (!validateWalletModalAmount(true)) {
    elements.walletModalAmount.focus();
    return;
  }
  const amount = parseFlexibleNumber(elements.walletModalAmount.value.trim());
  if (walletModalState.mode === "edit" && editingWallet) {
    const linkedGoal = getGoalForWallet(editingWallet.id);
    if (linkedGoal && amount < linkedGoal.saved) {
      const approved = window.confirm(
        `${editingWallet.name} is tied to the goal "${linkedGoal.name}". Reducing this wallet to ${formatCurrency(amount, state.preferredCurrency)} will also reduce the saved goal amount from ${formatCurrency(linkedGoal.saved, state.preferredCurrency)}. Continue?`
      );
      if (!approved) return;
      linkedGoal.saved = roundCurrency(amount);
    }
    const isPrimary = type === "Default Wallet";
    if (isPrimary) {
      state.wallets.forEach((wallet) => {
        wallet.isPrimary = wallet.id === editingWallet.id;
      });
    }
    editingWallet.type = isPrimary ? "Custom" : type;
    editingWallet.amount = roundCurrency(amount);
    persistState();
    addAssistantMessage(`Updated ${editingWallet.name} to ${formatCurrency(amount, state.preferredCurrency)}.`);
  } else {
    const rawName = type === "Custom"
      ? elements.walletModalName.value.trim()
      : type;
    const walletName = resolveWalletRecordName(type, rawName);
    const existingWallet = state.wallets.find((wallet) => wallet.name.toLowerCase() === walletName.toLowerCase());
    if (existingWallet) {
      openDuplicateWalletModal(walletName, type, rawName, amount);
      return;
    }
    saveWalletRecord(type, rawName, amount);
    addAssistantMessage(`Saved wallet ${capitalizeWords(rawName)} with ${formatCurrency(amount, state.preferredCurrency)}.`);
  }
  closeWalletModal();
  renderAll();
}

function handlePaydaySave(event) {
  event.preventDefault();
  if (!elements.paydayDate.value) {
    addAssistantMessage("Select a payday date first.");
    renderAll();
    return;
  }
  state.paydayDate = elements.paydayDate.value;
  persistState();
  addAssistantMessage(`Payday saved for ${formatDate(state.paydayDate)}.`);
  closePaydayModal();
  renderAll();
}

function handleIncomeSave(event) {
  event.preventDefault();
  const source = capitalizeWords(elements.incomeSource.value.trim()) || "Income";
  const amount = parseFlexibleNumber(elements.incomeAmount.value.trim());
  const date = elements.incomeDate.value || toIsoDate(new Date());
  if (!Number.isFinite(amount) || amount < 0) {
    addAssistantMessage("Income amount must be a valid number such as 4500 or 4.5k.");
    renderAll();
    return;
  }
  const defaultWallet = getDefaultWallet();
  const walletNotice = defaultWallet
    ? `This income will be added to your default wallet: ${defaultWallet.name}.`
    : "This income will create and use a default wallet named Income Wallet.";
  const approved = window.confirm(`Add income entry for ${source} worth ${formatCurrency(amount, state.preferredCurrency)} on ${formatDate(date)}?\n\n${walletNotice}`);
  if (!approved) return;
  const entry = {
    id: crypto.randomUUID(),
    type: "income",
    amount: roundCurrency(amount),
    currency: state.preferredCurrency,
    book: state.activeBook || "",
    category: source,
    note: `Manual income entry: ${source}`,
    date,
    createdAt: new Date().toISOString(),
    items: [],
    merchant: source,
  };
  if (entry.book && !state.books.includes(entry.book)) {
    state.books.push(entry.book);
  }
  ensureDefaultIncomeWallet();
  state.entries.unshift(entry);
  applyEntryFunding(entry);
  elements.incomeSource.value = "";
  elements.incomeAmount.value = "";
  elements.incomeDate.value = toIsoDate(new Date());
  persistState();
  addAssistantMessage(`Income logged: ${formatEntryAmount(entry)} from ${source}.`);
  renderAll();
}

function openSubscriptionModal(subscriptionId = "") {
  subscriptionModalState = { subscriptionId };
  const item = subscriptionId ? state.subscriptions.find((entry) => entry.id === subscriptionId) : null;
  elements.subscriptionName.value = item?.name || "";
  elements.subscriptionAmount.value = item ? formatAmountText(String(item.amount)) : "";
  elements.subscriptionDate.value = item?.dueDate || toIsoDate(new Date());
  elements.subscriptionCycle.value = item?.cycle || "monthly";
  populateWalletSelect(elements.subscriptionWallet, item?.walletId || getDefaultWallet()?.id || "");
  openOverlay(elements.subscriptionModal);
  elements.subscriptionName.focus();
}

function closeSubscriptionModal() {
  subscriptionModalState = { subscriptionId: "" };
  closeOverlay(elements.subscriptionModal);
}

function handleSubscriptionModalClick(event) {
  if (event.target.closest("[data-close-subscription-modal='true']")) {
    closeSubscriptionModal();
  }
}

function populateWalletSelect(select, selectedId = "") {
  if (!select) return;
  select.innerHTML = "";
  if (!state.wallets.length) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "Add a wallet first";
    select.appendChild(option);
    select.disabled = true;
    return;
  }
  select.disabled = false;
  state.wallets.forEach((wallet) => {
    const option = document.createElement("option");
    option.value = wallet.id;
    option.textContent = `${wallet.name} - ${formatCurrency(wallet.amount, state.preferredCurrency)}`;
    select.appendChild(option);
  });
  select.value = selectedId && state.wallets.some((wallet) => wallet.id === selectedId)
    ? selectedId
    : state.wallets[0].id;
}

function handleSubscriptionSave(event) {
  event.preventDefault();
  const name = elements.subscriptionName.value.trim() || "Custom Subscription";
  const amount = parseFlexibleNumber(elements.subscriptionAmount.value.trim());
  const dueDate = elements.subscriptionDate.value || toIsoDate(new Date());
  const walletId = elements.subscriptionWallet.value;
  if (!Number.isFinite(amount) || amount < 0) {
    addAssistantMessage("Subscription amount must be a valid number such as 249 or 249.00.");
    renderAll();
    return;
  }
  if (!walletId) {
    showToast("Add or select a wallet before saving this bill.");
    return;
  }
  const existing = subscriptionModalState.subscriptionId
    ? state.subscriptions.find((item) => item.id === subscriptionModalState.subscriptionId)
    : state.subscriptions.find((item) => item.name.toLowerCase() === name.toLowerCase());
  if (existing) {
    Object.assign(existing, {
      name,
      amount: roundCurrency(amount),
      dueDate,
      walletId,
      cycle: elements.subscriptionCycle.value || "monthly",
    });
  } else {
    state.subscriptions.push({
      id: crypto.randomUUID(),
      name,
      amount: roundCurrency(amount),
      dueDate,
      walletId,
      cycle: elements.subscriptionCycle.value || "monthly",
      paidCount: 0,
    });
  }
  persistState();
  closeSubscriptionModal();
  addAssistantMessage(`Saved subscription ${name}.`);
  renderAll();
}

function openCreditAccountModal(accountId = "") {
  const account = accountId ? state.creditAccounts?.find((item) => item.id === accountId) : null;
  creditAccountModalState = { accountId, color: account?.color || BOOK_COLOR_PALETTE[2] };
  elements.creditAccountName.value = account?.name || "";
  elements.creditAccountLimit.value = account ? formatAmountText(String(account.limit || "")) : "";
  elements.creditAccountDue.value = account?.dueDate || "";
  elements.creditAccountStatement.value = account?.statementDate || "";
  elements.creditAccountAmountDue.value = account ? formatAmountText(String(account.amountDue || "")) : "";
  elements.creditAccountType.value = account?.type && [...elements.creditAccountType.options].some((option) => option.value === account.type) ? account.type : "Custom";
  elements.creditAccountCustomType.value = account?.customType || (elements.creditAccountType.value === "Custom" ? account?.type || "" : "");
  renderCreditAccountColorPalette();
  toggleCreditAccountCustomTypeField();
  syncSearchableCreditAccountTypePicker(elements.creditAccountType);
  openOverlay(elements.creditAccountModal);
  elements.creditAccountName.focus();
}

function closeCreditAccountModal() {
  creditAccountModalState = { accountId: "", color: "#7ba6ff" };
  closeAllCreditAccountTypePickers();
  closeOverlay(elements.creditAccountModal);
}

function handleCreditAccountModalClick(event) {
  if (event.target.closest("[data-close-credit-account-modal='true']")) {
    closeCreditAccountModal();
  }
}

function renderCreditAccountColorPalette() {
  elements.creditAccountColorPalette.innerHTML = BOOK_COLOR_PALETTE.map((color, index) => `
    <button type="button" class="book-color-dot ${color === creditAccountModalState.color ? "is-selected" : ""}" style="--book-color-choice:${color}" data-credit-color="${color}" aria-label="Choose card color ${index + 1}"></button>
  `).join("");
}

function handleCreditAccountColorPick(event) {
  const button = event.target.closest("[data-credit-color]");
  if (!button) return;
  creditAccountModalState.color = button.dataset.creditColor;
  renderCreditAccountColorPalette();
}

function handleCreditAccountSave(event) {
  event.preventDefault();
  const name = elements.creditAccountName.value.trim();
  const limit = parseFlexibleNumber(elements.creditAccountLimit.value.trim());
  const amountDue = parseFlexibleNumber(elements.creditAccountAmountDue.value.trim() || "0");
  const customTypeValue = elements.creditAccountCustomType.value.trim();
  if (elements.creditAccountType.value === "Custom" && !customTypeValue) {
    showToast("Enter a custom card type before saving.");
    elements.creditAccountCustomType.focus();
    return;
  }
  const type = elements.creditAccountType.value === "Custom"
    ? (customTypeValue || "Custom")
    : elements.creditAccountType.value;
  if (!name || !Number.isFinite(limit) || limit < 0 || !Number.isFinite(amountDue) || amountDue < 0) {
    showToast("Enter a card name and valid card limit/amount due.");
    return;
  }
  state.creditAccounts = Array.isArray(state.creditAccounts) ? state.creditAccounts : [];
  const existing = creditAccountModalState.accountId
    ? state.creditAccounts.find((item) => item.id === creditAccountModalState.accountId)
    : null;
  const computedDueDate = elements.creditAccountDue.value || computeCreditAccountDueDate(elements.creditAccountStatement.value);
  const payload = {
    name,
    limit: roundCurrency(limit),
    dueDate: computedDueDate || toIsoDate(new Date()),
    statementDate: elements.creditAccountStatement.value || "",
    amountDue: roundCurrency(amountDue),
    type,
    customType: customTypeValue,
    color: creditAccountModalState.color,
    skinUrl: getCreditCardSkinUrl(name, type, customTypeValue),
  };
  if (existing) {
    Object.assign(existing, payload);
    if (!state.activeExpenseCreditAccountId) {
      state.activeExpenseCreditAccountId = existing.id;
    }
  } else {
    const nextId = crypto.randomUUID();
    state.creditAccounts.push({ id: nextId, ...payload });
    if (!state.activeExpenseCreditAccountId) {
      state.activeExpenseCreditAccountId = nextId;
    }
  }
  persistState();
  closeCreditAccountModal();
  renderAll();
  showToast("Credit card saved.");
}

function notifyCreditLimitExceeded(account) {
  if (!account || !(account.amountDue > account.limit)) return;
  const overBy = roundCurrency(account.amountDue - account.limit);
  showToast(`${account.name} is over the credit limit by ${formatCurrency(overBy, state.preferredCurrency)}.`);
  addAssistantMessage(
    `${account.name} is over the credit limit by ${formatCurrency(overBy, state.preferredCurrency)}. Please pay the due as soon as possible to help avoid interest or surcharge fees. Contact your bank for full details and available options.`
  );
}

function getCreditCardSkinUrl(...values) {
  const haystack = values.join(" ").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const compact = haystack.replace(/\s+/g, "");
  const match = CREDIT_CARD_SKINS.find((skin) => skin.keywords.some((keyword) => {
    const normalized = keyword.toLowerCase();
    return haystack.includes(normalized) || compact.includes(normalized.replace(/\s+/g, ""));
  }));
  return match?.url || "";
}

function openInstallmentModal(installmentId = "") {
  const installment = installmentId ? state.creditCards.find((item) => item.id === installmentId) : null;
  installmentModalState = { installmentId, manualDueDate: Boolean(installment?.manualDueDate) };
  populateCreditCardSelect(installment?.creditAccountId || "");
  elements.creditItemName.value = installment?.itemName || "";
  elements.creditStoreName.value = installment?.storeName || "";
  elements.creditTotalTransaction.value = installment ? formatAmountText(String(installment.totalTransaction || installment.leftToPay || "")) : "";
  elements.creditPurchaseDate.value = installment?.purchaseDate || toIsoDate(new Date());
  elements.creditInstallmentMonths.value = [3, 6, 12, 18, 24, 36].includes(Number(installment?.installmentMonths)) ? String(installment.installmentMonths) : "12";
  elements.creditInterestToggle.checked = Boolean(installment?.hasInterest);
  elements.creditInterestInfo.value = installment?.interestInfo || "";
  elements.creditBnplToggle.checked = Boolean(installment?.bnpl);
  elements.creditBnplDelay.value = installment?.bnplDelay && [1, 3].includes(Number(installment.bnplDelay)) ? String(installment.bnplDelay) : (installment?.bnplDelay ? "custom" : "0");
  elements.creditBnplCustomDelay.value = elements.creditBnplDelay.value === "custom" ? String(installment.bnplDelay || "") : "";
  elements.creditLastDueDate.value = installment?.lastDueDate || "";
  elements.creditMonthlyPayment.value = installment ? formatAmountText(String(installment.monthlyPayment || "")) : "";
  elements.creditLeftToPay.value = installment ? formatAmountText(String(installment.leftToPay || "")) : "";
  syncBnplVisibility();
  updateInstallmentComputation();
  openOverlay(elements.installmentModal);
  elements.creditItemName.focus();
}

function closeInstallmentModal() {
  installmentModalState = { installmentId: "", manualDueDate: false };
  closeOverlay(elements.installmentModal);
}

function handleInstallmentModalClick(event) {
  if (event.target.closest("[data-close-installment-modal='true']")) {
    closeInstallmentModal();
  }
}

function populateCreditCardSelect(selectedId = "") {
  state.creditAccounts = Array.isArray(state.creditAccounts) ? state.creditAccounts : [];
  elements.creditCardUsed.innerHTML = "";
  if (!state.creditAccounts.length) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "Add a credit card first";
    elements.creditCardUsed.appendChild(option);
    return;
  }
  state.creditAccounts.forEach((account) => {
    const option = document.createElement("option");
    option.value = account.id;
    option.textContent = `${account.name} - due ${formatCurrency(account.amountDue || 0, state.preferredCurrency)}`;
    elements.creditCardUsed.appendChild(option);
  });
  elements.creditCardUsed.value = selectedId && state.creditAccounts.some((account) => account.id === selectedId)
    ? selectedId
    : state.creditAccounts[0].id;
}

function getInstallmentMonths() {
  return Number(elements.creditInstallmentMonths.value || 0);
}

function getBnplDelayMonths() {
  if (!elements.creditBnplToggle.checked) return 0;
  return elements.creditBnplDelay.value === "custom"
    ? Number(elements.creditBnplCustomDelay.value || 0)
    : Number(elements.creditBnplDelay.value || 0);
}

function syncBnplVisibility() {
  const showBnpl = Boolean(elements.creditBnplToggle.checked);
  elements.creditBnplOptionsRow.hidden = !showBnpl;
  const showCustomDelay = showBnpl && elements.creditBnplDelay.value === "custom";
  elements.creditBnplCustomBlock.hidden = !showCustomDelay;
  if (!showBnpl) {
    elements.creditBnplDelay.value = "0";
    elements.creditBnplCustomDelay.value = "";
  } else if (!showCustomDelay) {
    elements.creditBnplCustomDelay.value = "";
  }
}

function handleBnplVisibilityChange() {
  syncBnplVisibility();
  updateInstallmentComputation();
}

function handleBnplDelayChange() {
  syncBnplVisibility();
  updateInstallmentComputation();
}

function parseInterestRate(text) {
  const value = parseFlexibleNumber(String(text || "").replace("%", ""));
  if (!Number.isFinite(value) || value <= 0) return 0;
  return value / 100;
}

function handleCreditCardUsedChange() {
  installmentModalState.manualDueDate = false;
  updateInstallmentComputation();
}

function handleInstallmentDueDateInput() {
  installmentModalState.manualDueDate = Boolean(elements.creditLastDueDate.value);
}

function parseIsoDateValue(value) {
  if (!value) return null;
  const parsed = new Date(`${value}T00:00:00`);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function createDateWithDay(year, monthIndex, dayOfMonth) {
  const lastDay = new Date(year, monthIndex + 1, 0).getDate();
  return new Date(year, monthIndex, Math.min(dayOfMonth, lastDay));
}

function addMonthsClamped(date, months) {
  return createDateWithDay(date.getFullYear(), date.getMonth() + months, date.getDate());
}

function addDays(date, days) {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
}

function isPhilippineBankingHoliday(date) {
  const iso = toIsoDate(date);
  const year = date.getFullYear();
  const known = PH_BANK_HOLIDAYS[year];
  if (Array.isArray(known) && known.includes(iso)) return true;
  return false;
}

function adjustToNextPhilippineBankingDay(date) {
  const adjusted = new Date(date);
  while (adjusted.getDay() === 0 || adjusted.getDay() === 6 || isPhilippineBankingHoliday(adjusted)) {
    adjusted.setDate(adjusted.getDate() + 1);
  }
  return adjusted;
}

function getInstallmentStatementDay(account, purchaseDate) {
  const statementDate = parseIsoDateValue(account?.statementDate);
  if (statementDate) return statementDate.getDate();
  return purchaseDate.getDate();
}

function computeCreditAccountDueDate(statementDateValue) {
  const statementDate = parseIsoDateValue(statementDateValue);
  if (!statementDate) return "";
  return toIsoDate(adjustToNextPhilippineBankingDay(addDays(statementDate, 20)));
}

function computeInstallmentSchedule({ purchaseDate, account, bnplDelay, months, manualDueDate }) {
  const statementDay = getInstallmentStatementDay(account, purchaseDate);
  let firstStatementDate = createDateWithDay(purchaseDate.getFullYear(), purchaseDate.getMonth(), statementDay);
  if (purchaseDate > firstStatementDate) {
    firstStatementDate = addMonthsClamped(firstStatementDate, 1);
  }
  firstStatementDate = addMonthsClamped(firstStatementDate, Math.max(0, bnplDelay));
  const autoFirstDueDate = adjustToNextPhilippineBankingDay(addDays(firstStatementDate, 20));
  const firstDueDate = manualDueDate || autoFirstDueDate;
  const dueDates = [];
  for (let index = 0; index < months; index += 1) {
    const cycleDate = manualDueDate
      ? adjustToNextPhilippineBankingDay(addMonthsClamped(firstDueDate, index))
      : adjustToNextPhilippineBankingDay(addDays(addMonthsClamped(firstStatementDate, index), 20));
    dueDates.push(cycleDate);
  }
  const today = parseIsoDateValue(toIsoDate(new Date())) || new Date();
  const paidCycles = dueDates.filter((date) => date <= today).length;
  const nextDueDate = dueDates.find((date) => date >= today) || dueDates[dueDates.length - 1] || firstDueDate;
  return {
    statementDay,
    firstStatementDate,
    autoFirstDueDate,
    firstDueDate,
    dueDates,
    paidCycles: Math.min(Math.max(0, paidCycles), months),
    nextDueDate,
  };
}

function updateInstallmentComputation() {
  const total = parseFlexibleNumber(elements.creditTotalTransaction.value.trim());
  const months = getInstallmentMonths();
  const interestRate = elements.creditInterestToggle.checked ? parseInterestRate(elements.creditInterestInfo.value) : 0;
  const account = state.creditAccounts?.find((item) => item.id === elements.creditCardUsed.value);
  const purchaseDate = parseIsoDateValue(elements.creditPurchaseDate.value) || new Date();
  const delayMonths = getBnplDelayMonths();
  const schedule = Number.isFinite(months) && months > 0
    ? computeInstallmentSchedule({
      purchaseDate,
      account,
      bnplDelay: delayMonths,
      months,
      manualDueDate: installmentModalState.manualDueDate ? parseIsoDateValue(elements.creditLastDueDate.value) : null,
    })
    : null;
  if (schedule && !installmentModalState.manualDueDate) {
    elements.creditLastDueDate.value = toIsoDate(schedule.nextDueDate);
  }
  if (Number.isFinite(total) && total > 0 && Number.isFinite(months) && months > 0) {
    const monthlyPayment = roundCurrency((total * (1 + (interestRate * months))) / months);
    const remainingCycles = Math.max(0, months - schedule.paidCycles);
    const leftToPay = roundCurrency(remainingCycles <= 0 ? 0 : monthlyPayment * remainingCycles);
    elements.creditMonthlyPayment.value = formatAmountText(String(monthlyPayment));
    elements.creditLeftToPay.value = formatAmountText(String(leftToPay));
  }
}

function handleCreditSave(event) {
  event.preventDefault();
  const itemName = elements.creditItemName.value.trim() || "Installment";
  const account = state.creditAccounts?.find((item) => item.id === elements.creditCardUsed.value);
  const cardUsed = account?.name || "Credit Card";
  const installmentMonths = getInstallmentMonths();
  const monthlyPayment = parseFlexibleNumber(elements.creditMonthlyPayment.value.trim());
  const leftToPay = parseFlexibleNumber(elements.creditLeftToPay.value.trim()) || parseFlexibleNumber(elements.creditTotalTransaction.value.trim());
  const totalTransaction = parseFlexibleNumber(elements.creditTotalTransaction.value.trim());
  const lastDueDate = elements.creditLastDueDate.value || "";
  const purchaseDate = elements.creditPurchaseDate.value || toIsoDate(new Date());
  const interestInfo = elements.creditInterestToggle.checked ? (elements.creditInterestInfo.value.trim() || "Interest added") : "0% or no interest added.";
  if (!Number.isFinite(monthlyPayment) || monthlyPayment < 0 || !Number.isFinite(leftToPay) || leftToPay < 0) {
    addAssistantMessage("Monthly payment and left to pay must be valid numbers such as 4500 or 4.5k.");
    renderAll();
    return;
  }
  if (!account) {
    showToast("Add or select a credit card first.");
    return;
  }
  const existing = installmentModalState.installmentId
    ? state.creditCards.find((item) => item.id === installmentModalState.installmentId)
    : null;
  const payload = {
    itemName,
    creditAccountId: account.id,
    cardUsed,
    storeName: elements.creditStoreName.value.trim(),
    purchaseDate,
    totalTransaction: roundCurrency(totalTransaction || leftToPay),
    installmentMonths: Number.isFinite(installmentMonths) ? installmentMonths : 0,
    monthlyPayment: roundCurrency(monthlyPayment),
    leftToPay: roundCurrency(leftToPay),
    lastDueDate,
    manualDueDate: Boolean(installmentModalState.manualDueDate),
    interestInfo,
    hasInterest: Boolean(elements.creditInterestToggle.checked),
    bnpl: Boolean(elements.creditBnplToggle.checked),
    bnplDelay: getBnplDelayMonths(),
  };
  if (existing) {
    Object.assign(existing, payload);
  } else {
    state.creditCards.unshift({ id: crypto.randomUUID(), ...payload });
  }
  persistState();
  closeInstallmentModal();
  addAssistantMessage(`Tracked ${itemName} on ${cardUsed} with ${formatCurrency(monthlyPayment, state.preferredCurrency)} per month.`);
  renderAll();
}

function handleEntryAction(event) {
  const button = event.target.closest("button");
  if (!button) return;
  const card = event.target.closest(".entry-card");
  if (!card) return;
  const entry = state.entries.find((item) => item.id === card.dataset.entryId);
  if (!entry) return;
  if (button.classList.contains("edit-entry")) {
    editEntry(entry.id);
  }
  if (button.classList.contains("delete-entry")) {
    deleteEntry(entry.id);
  }
}

function handleWalletAction(event) {
  const button = event.target.closest("button");
  if (!button) return;
  const card = event.target.closest(".wallet-item");
  if (!card) return;
  const wallet = state.wallets.find((item) => item.id === card.dataset.assetId);
  if (!wallet) return;
  if (button.classList.contains("wallet-rename-button")) {
    openWalletModal("rename", wallet.id);
  }
  if (button.classList.contains("wallet-pin-button")) {
    const willPin = !wallet.isPinned;
    wallet.isPinned = !wallet.isPinned;
    promotingWalletId = willPin ? wallet.id : "";
    persistState();
    renderAll();
    showToast(`${wallet.name} ${willPin ? "pinned" : "unpinned"}.`);
  }
  if (button.classList.contains("wallet-default-button")) {
    const linkedGoal = getGoalForWallet(wallet.id);
    if (linkedGoal) {
      showToast(`${wallet.name} is reserved for ${linkedGoal.name} and cannot be used for expenses.`);
      return;
    }
    const wasDefault = Boolean(wallet.isPrimary);
    if (wasDefault) {
      showToast(`${wallet.name} is already the default expenses wallet.`);
      return;
    }
    setDefaultWallet(wallet.id);
    persistState();
    renderAll();
    showToast(`${wallet.name} is now the default expenses wallet.`);
  }
  if (button.classList.contains("edit-asset")) {
    editWallet(wallet.id);
  }
  if (button.classList.contains("delete-asset")) {
    const copy = wallet.isPrimary
      ? `Remove default wallet "${wallet.name}" and its balance of ${formatCurrency(wallet.amount, state.preferredCurrency)}? Income will no longer auto-post to a wallet until you add another default wallet.`
      : `Remove wallet "${wallet.name}" and its balance of ${formatCurrency(wallet.amount, state.preferredCurrency)}?`;
    const confirmed = window.confirm(copy);
    if (!confirmed) return;
    state.wallets = state.wallets.filter((item) => item.id !== wallet.id);
    if (!state.wallets.length) {
      clearStoredWallets();
    }
    persistState();
    renderAll();
  }
}

function handleWalletDragStart(event) {
  const card = event.target.closest(".wallet-item");
  if (!card) return;
  draggedWalletId = card.dataset.assetId;
  card.classList.add("is-dragging");
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", draggedWalletId);
}

function handleWalletDragOver(event) {
  if (!draggedWalletId) return;
  const card = event.target.closest(".wallet-item");
  if (!card || card.dataset.assetId === draggedWalletId) return;
  event.preventDefault();
  card.classList.add("is-drop-target");
}

function handleWalletDrop(event) {
  const card = event.target.closest(".wallet-item");
  if (!card || !draggedWalletId || card.dataset.assetId === draggedWalletId) return;
  event.preventDefault();
  const fromIndex = state.wallets.findIndex((wallet) => wallet.id === draggedWalletId);
  const toIndex = state.wallets.findIndex((wallet) => wallet.id === card.dataset.assetId);
  if (fromIndex < 0 || toIndex < 0) return;
  const [movedWallet] = state.wallets.splice(fromIndex, 1);
  state.wallets.splice(toIndex, 0, movedWallet);
  persistState();
  renderAll();
}

function handleWalletDragEnd() {
  draggedWalletId = "";
  elements.walletList.querySelectorAll(".is-dragging, .is-drop-target").forEach((card) => {
    card.classList.remove("is-dragging", "is-drop-target");
  });
}

function handleCreditAction(event) {
  const button = event.target.closest("button");
  if (!button) return;
  const card = event.target.closest(".wallet-item");
  if (!card) return;
  const credit = state.creditCards.find((item) => item.id === card.dataset.assetId);
  if (!credit) return;
  if (button.classList.contains("edit-asset")) {
    openInstallmentModal(credit.id);
  }
  if (button.classList.contains("delete-asset")) {
    const confirmed = window.confirm(`Remove the debt tracker "${credit.itemName}"?`);
    if (!confirmed) return;
    state.creditCards = state.creditCards.filter((item) => item.id !== credit.id);
    persistState();
    renderAll();
  }
}

function handleCreditAccountAction(event) {
  const button = event.target.closest("button");
  if (!button) return;
  const card = event.target.closest(".wallet-item");
  if (!card) return;
  const account = state.creditAccounts?.find((item) => item.id === card.dataset.assetId);
  if (!account) return;
  if (button.classList.contains("edit-asset")) {
    openCreditAccountModal(account.id);
  }
  if (button.classList.contains("delete-asset")) {
    const hasInstallments = state.creditCards.some((credit) => credit.creditAccountId === account.id);
    if (hasInstallments) {
      showToast(`${account.name} cannot be removed while installments are still tied to it.`);
      addAssistantMessage(`${account.name} still has installment records tied to it. Remove or reassign those installments first before deleting the credit card.`);
      return;
    }
    const confirmed = window.confirm(`Remove credit card "${account.name}"?`);
    if (!confirmed) return;
    state.creditAccounts = state.creditAccounts.filter((item) => item.id !== account.id);
    if (state.activeExpenseCreditAccountId === account.id) {
      state.activeExpenseCreditAccountId = "";
      if (state.chatLogSelectorValue === `${CHAT_CREDIT_OPTION_PREFIX}${account.id}`) {
        state.chatLogSelectorValue = state.activeBook || NO_BOOK;
      }
    }
    persistState();
    renderAll();
  }
}

function handleSubscriptionAction(event) {
  const button = event.target.closest("button");
  if (!button) return;
  const card = event.target.closest(".wallet-item");
  if (!card) return;
  const item = state.subscriptions.find((entry) => entry.id === card.dataset.assetId);
  if (!item) return;
  if (button.classList.contains("edit-asset")) {
    openSubscriptionModal(item.id);
  }
  if (button.classList.contains("paid-asset")) {
    paySubscription(item.id);
  }
  if (button.classList.contains("delete-asset")) {
    const confirmed = window.confirm(`Remove subscription "${item.name}"?`);
    if (!confirmed) return;
    state.subscriptions = state.subscriptions.filter((entry) => entry.id !== item.id);
    persistState();
    renderAll();
  }
}

function paySubscription(subscriptionId) {
  const item = state.subscriptions.find((entry) => entry.id === subscriptionId);
  if (!item) return;
  const wallet = state.wallets.find((entry) => entry.id === item.walletId) || getDefaultWallet();
  if (!wallet) {
    showToast("Add or select a wallet before paying this bill.");
    openSubscriptionModal(item.id);
    return;
  }
  const amount = convertCurrency(item.amount, state.preferredCurrency, state.preferredCurrency);
  if (wallet.amount < amount) {
    showToast(`${wallet.name} only has ${formatCurrency(wallet.amount, state.preferredCurrency)}. Payment not marked paid.`);
    return;
  }
  const confirmed = window.confirm(`Pay ${item.name} for ${formatCurrency(amount, state.preferredCurrency)} from ${wallet.name}?`);
  if (!confirmed) return;
  wallet.amount = roundCurrency(wallet.amount - amount);
  item.walletId = wallet.id;
  item.lastPaidOn = toIsoDate(new Date());
  item.paidCount = (item.paidCount || 0) + 1;
  item.dueDate = advanceDueDate(item.dueDate, item.cycle || "monthly");
  persistState();
  renderAll();
  showToast(`${item.name} paid. Next due date updated.`);
}

function advanceDueDate(value, cycle) {
  const date = new Date(`${value || toIsoDate(new Date())}T00:00:00`);
  if (cycle === "weekly") {
    date.setDate(date.getDate() + 7);
  } else if (cycle === "yearly") {
    date.setFullYear(date.getFullYear() + 1);
  } else {
    date.setMonth(date.getMonth() + 1);
  }
  return toIsoDate(date);
}

function editEntry(entryId) {
  const entry = state.entries.find((item) => item.id === entryId);
  if (!entry) return;
  const previousAmount = entry.amount;
  const newAmountInput = window.prompt("Edit amount", String(entry.amount));
  if (newAmountInput === null) return;
  const parsedAmount = parseFlexibleNumber(newAmountInput);
  if (!Number.isFinite(parsedAmount) || parsedAmount < 0) {
    addAssistantMessage("Entry update cancelled because the amount was invalid.");
    renderAll();
    return;
  }
  const newName = window.prompt("Edit transaction name/category", entry.category);
  if (newName === null) return;
  const trimmedName = capitalizeWords(newName.trim()) || entry.category;
  const matchingBook = state.books.find((book) => book.toLowerCase() === trimmedName.toLowerCase());
  if (matchingBook && matchingBook !== entry.book) {
    const shouldMove = window.confirm(`A book named "${matchingBook}" already exists. Move this transaction into that book as well?`);
    if (shouldMove) {
      entry.book = matchingBook;
    }
  }
  const newNote = window.prompt("Edit note", entry.note);
  if (newNote !== null) {
    entry.note = newNote.trim() || entry.note;
  }
  entry.amount = roundCurrency(parsedAmount);
  entry.category = trimmedName;
  if (!entry.meta?.affectsIncomeOnly && !entry.meta?.affectsSpendOnly) {
    if (entry.creditAccountId && entry.type === "expense") {
      const account = getCreditAccountForEntry(entry);
      if (!account) {
        persistState();
        addAssistantMessage(`Updated ${entry.category} manually.`);
        renderAll();
        return;
      }
      const previousConverted = convertCurrency(previousAmount, entry.currency, state.preferredCurrency);
      const nextConverted = convertCurrency(entry.amount, entry.currency, state.preferredCurrency);
      account.amountDue = roundCurrency(Math.max(0, account.amountDue + (nextConverted - previousConverted)));
      persistState();
      addAssistantMessage(`Updated ${entry.category} manually.`);
      renderAll();
      return;
    }
    const wallet = getWalletForEntry(entry);
    if (!wallet) {
      persistState();
      addAssistantMessage(`Updated ${entry.category} manually.`);
      renderAll();
      return;
    }
    const previousConverted = convertCurrency(previousAmount, entry.currency, state.preferredCurrency);
    const nextConverted = convertCurrency(entry.amount, entry.currency, state.preferredCurrency);
    const priorSigned = entry.type === "income" ? previousConverted : -previousConverted;
    const nextSigned = entry.type === "income" ? nextConverted : -nextConverted;
    if (entry.type === "expense" && wallet.amount + previousConverted < nextConverted) {
      addAssistantMessage(`${wallet.name} does not have enough balance for that edited expense amount.`);
      entry.amount = previousAmount;
      renderAll();
      return;
    }
    wallet.amount = roundCurrency(Math.max(0, wallet.amount + (nextSigned - priorSigned)));
  }
  persistState();
  addAssistantMessage(`Updated ${entry.category} manually.`);
  renderAll();
}

function editWallet(walletId) {
  const wallet = state.wallets.find((item) => item.id === walletId);
  if (!wallet) return;
  openWalletModal("edit", wallet.id);
}

function editCredit(creditId) {
  const credit = state.creditCards.find((item) => item.id === creditId);
  if (!credit) return;
  const itemName = window.prompt("Edit item name", credit.itemName);
  if (itemName === null) return;
  const cardUsed = window.prompt("Edit credit card used", credit.cardUsed);
  if (cardUsed === null) return;
  const monthlyPayment = parseFlexibleNumber(window.prompt("Edit monthly payment", String(credit.monthlyPayment)) || "");
  if (!Number.isFinite(monthlyPayment) || monthlyPayment < 0) return;
  const leftToPay = parseFlexibleNumber(window.prompt("Edit amount left to pay", String(credit.leftToPay)) || "");
  if (!Number.isFinite(leftToPay) || leftToPay < 0) return;
  const installmentMonths = Number(window.prompt("Edit installment months", String(credit.installmentMonths || 0)) || 0);
  const lastDueDate = window.prompt("Edit last due date (YYYY-MM-DD)", credit.lastDueDate || "");
  const interestInfo = window.prompt("Edit interest information", credit.interestInfo || "");
  credit.itemName = capitalizeWords(itemName.trim()) || credit.itemName;
  credit.cardUsed = capitalizeWords(cardUsed.trim()) || credit.cardUsed;
  credit.monthlyPayment = roundCurrency(monthlyPayment);
  credit.leftToPay = roundCurrency(leftToPay);
  credit.installmentMonths = Number.isFinite(installmentMonths) ? installmentMonths : credit.installmentMonths;
  credit.lastDueDate = lastDueDate === null ? credit.lastDueDate : lastDueDate;
  credit.interestInfo = interestInfo === null ? credit.interestInfo : interestInfo;
  persistState();
  renderAll();
}

function deleteEntry(entryId) {
  const entry = state.entries.find((item) => item.id === entryId);
  if (!entry) return;
  const confirmed = window.confirm(`Delete this ${entry.type} entry for ${entry.category}?`);
  if (!confirmed) return;
  if (entry) {
    applyEntryFunding(entry, -1);
  }
  state.entries = state.entries.filter((entry) => entry.id !== entryId);
  persistState();
  renderAll();
}

function processMessage(text) {
  const normalized = text.toLowerCase().trim();
  if (normalized === "help") {
    return [
      "You can say:",
      "- monthly income is 43,000",
      "- spent 20k on house rent",
      "- spent 24 usd on groceries",
      "- set budget 30k",
      "- deduct 5k from income",
      "- remove 2,500 from budget",
      "- transfer 1,000 from GCash to BPI",
      "- delete last",
      "- show summary",
    ].join("\n");
  }
  const transferResult = processWalletTransferCommand(text);
  if (transferResult) {
    return transferResult;
  }
  const adjustmentResult = processAdjustmentCommand(text);
  if (adjustmentResult) {
    return adjustmentResult;
  }
  const installmentPaymentResult = processInstallmentPaymentCommand(text);
  if (installmentPaymentResult) {
    return installmentPaymentResult;
  }
  if (normalized.startsWith("set budget")) {
    const amount = extractFirstAmount(text);
    if (amount === null) return "I could not find the budget amount. Try: set budget 30k";
    const targetBook = inferBook(text);
    if (!targetBook) {
      return "Create or select a book first, or mention the book name when setting a budget, for example: set budget 30k for Grocery";
    }
    state.bookBudgets[targetBook] = roundCurrency(amount);
    persistState();
    return `Budget for ${targetBook} updated to ${formatCurrency(amount, state.preferredCurrency)} for this month.`;
  }
  if (/\badd\b/.test(normalized) && /\bbudget\b/.test(normalized)) {
    const amount = extractFirstAmount(text);
    const targetBook = inferBook(text);
    if (amount === null || !targetBook) {
      return "Create or select a book first, then try something like: add 2,000 to budget";
    }
    const currentBudget = getBudgetForBook(targetBook) || 0;
    state.bookBudgets[targetBook] = roundCurrency(currentBudget + amount);
    persistState();
    return `Added ${formatCurrency(amount, state.preferredCurrency)} to ${targetBook} budget. New budget: ${formatCurrency(state.bookBudgets[targetBook], state.preferredCurrency)}.`;
  }
  if (normalized === "delete last" || normalized === "undo") {
    return deleteLastEntry();
  }
  if (normalized === "show summary" || normalized === "summary") {
    return buildSummaryMessage();
  }
  const semanticBook = getSemanticBookSuggestion(text);
  if (!state.activeBook && semanticBook && shouldAskForSemanticBook(text, semanticBook)) {
    const shouldUseBook = window.confirm(`This looks like ${semanticBook}. Do you want to log it under "${semanticBook}"?`);
    if (shouldUseBook) {
      if (!state.books.includes(semanticBook)) {
        createBook(semanticBook);
      } else {
        state.activeBook = semanticBook;
        persistState();
      }
    }
  }
  const missingBook = state.activeBook ? "" : extractMissingBookCandidate(text);
  if (missingBook) {
    const shouldCreate = window.confirm(`No book is recognized. Do you want to create a new book named "${missingBook}"?`);
    if (!shouldCreate) {
      return `I did not log this because the book "${missingBook}" was not recognized.`;
    }
    createBook(missingBook);
  }
  if (!state.activeBook) {
    return "Create or select a book first before logging expenses, income, or budgets in chat.";
  }

  const batchEntries = parseEntryBatch(text);
  if (batchEntries.length > 1) {
    return processEntryBatch(batchEntries);
  }

  const parsedEntry = parseEntry(text);
  if (!parsedEntry) {
    return "I could not confidently log that. Try \"monthly income is 43,000\", \"spent 20k on rent\", or use receipt scan in the iPhone app.";
  }

  const walletPreparation = prepareExpenseWallet(parsedEntry, { source: "chat" });
  if (!walletPreparation.ok) {
    return walletPreparation.message;
  }
  state.entries.unshift(parsedEntry);
  const fundedCard = applyEntryFunding(parsedEntry);
  persistState();
  const direction = parsedEntry.type === "expense" ? "Logged expense" : "Logged income";
  const fundingCopy = parsedEntry.creditAccountName
    ? ` Charged to ${parsedEntry.creditAccountName}.`
    : (parsedEntry.walletName
      ? ` ${parsedEntry.type === "expense" ? "Deducted from" : "Added to"} ${parsedEntry.walletName}.`
      : "");
  const overLimitCopy = fundedCard && fundedCard.amountDue > fundedCard.limit
    ? ` ${fundedCard.name} is over the limit. Pay the due as soon as possible to help avoid interest or surcharge fees, and contact your bank for full details.`
    : "";
  return `${direction}: ${formatEntryAmount(parsedEntry)} for ${parsedEntry.category} in ${parsedEntry.book} on ${formatDate(parsedEntry.date)}.${fundingCopy}${overLimitCopy}`;
}

function parseEntryBatch(text) {
  const lines = String(text || "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  if (lines.length < 2) return [];
  const entries = lines
    .filter((line) => extractFirstAmount(line) !== null)
    .map((line) => parseEntry(line))
    .filter(Boolean);
  return entries.length > 1 ? entries : [];
}

function processWalletTransferCommand(text) {
  const normalized = text.toLowerCase();
  if (!/\b(transfer|move)\b/.test(normalized) || !/\bfrom\b/.test(normalized) || !/\bto\b/.test(normalized)) return null;
  const amount = extractFirstAmount(text);
  if (!Number.isFinite(amount) || amount <= 0) {
    return "I found a transfer request, but not the amount. Try: transfer 1,000 from GCash to BPI.";
  }
  const match = text.match(/\bfrom\s+(.+?)\s+\bto\s+(.+)$/i);
  if (!match) {
    return "I found a transfer request, but not the wallets. Try: transfer 1,000 from GCash to BPI.";
  }
  const fromName = cleanupWalletNameFromTransfer(match[1], amount);
  const toName = cleanupWalletNameFromTransfer(match[2], amount);
  const fromWallet = findWalletByLooseName(fromName);
  const toWallet = findWalletByLooseName(toName);
  if (!fromWallet || !toWallet || fromWallet.id === toWallet.id) {
    return "I could not match those wallets. Use wallet names exactly as shown in My Wallet.";
  }
  if (fromWallet.amount < amount) {
    return `${fromWallet.name} only has ${formatCurrency(fromWallet.amount, state.preferredCurrency)}. I did not transfer ${formatCurrency(amount, state.preferredCurrency)}.`;
  }
  fromWallet.amount = roundCurrency(fromWallet.amount - amount);
  toWallet.amount = roundCurrency(toWallet.amount + amount);
  persistState();
  return {
    text: `Transferred ${formatCurrency(amount, state.preferredCurrency)} from ${fromWallet.name} to ${toWallet.name}. Tap Revert if this was a mistake.`,
    action: {
      type: "revert-transfer",
      fromWalletId: fromWallet.id,
      toWalletId: toWallet.id,
      amount: roundCurrency(amount),
      reverted: false,
    },
  };
}

function cleanupWalletNameFromTransfer(value, amount) {
  const amountPatterns = [
    String(amount),
    formatAmountText(String(amount)),
  ];
  return amountPatterns
    .reduce((text, pattern) => text.replace(new RegExp(`\\b${escapeRegExp(pattern)}\\b`, "gi"), ""), String(value || ""))
    .replace(/\b(transfer|move|wallet|pesos|peso|php)\b/gi, "")
    .trim();
}

function findWalletByLooseName(name) {
  const cleaned = String(name || "").trim().toLowerCase();
  return state.wallets.find((wallet) => wallet.name.toLowerCase() === cleaned)
    || state.wallets.find((wallet) => wallet.name.toLowerCase().includes(cleaned) || cleaned.includes(wallet.name.toLowerCase()));
}

function processEntryBatch(entries) {
  const walletPreparation = prepareEntriesWallet(entries, { source: "chat" });
  if (!walletPreparation.ok) {
    return walletPreparation.message;
  }
  state.entries.unshift(...entries);
  entries.forEach((entry) => applyEntryFunding(entry));
  persistState();
  const totalExpense = entries
    .filter((entry) => entry.type === "expense")
    .reduce((sum, entry) => sum + convertCurrency(entry.amount, entry.currency, state.preferredCurrency), 0);
  const totalIncome = entries
    .filter((entry) => entry.type === "income")
    .reduce((sum, entry) => sum + convertCurrency(entry.amount, entry.currency, state.preferredCurrency), 0);
  const fundingCopy = [
    walletPreparation.creditAccount ? ` Charged expenses to ${walletPreparation.creditAccount.name}.` : "",
    walletPreparation.wallet ? ` Wallet: ${walletPreparation.wallet.name}.` : "",
  ].join("");
  const totals = [
    totalExpense ? `expenses ${formatCurrency(totalExpense, state.preferredCurrency)}` : "",
    totalIncome ? `income ${formatCurrency(totalIncome, state.preferredCurrency)}` : "",
  ].filter(Boolean).join(", ");
  return `Logged ${entries.length} entries${totals ? ` (${totals})` : ""}.${fundingCopy}`;
}

function processInstallmentPaymentCommand(text) {
  const normalized = String(text || "").toLowerCase();
  if (!/\b(pay|paid|settle|settled)\b/.test(normalized)) return "";
  const installment = findInstallmentByText(text);
  if (!installment) return "";
  const linkedAccount = state.creditAccounts?.find((account) => account.id === installment.creditAccountId);
  const activeCard = getActiveExpenseCreditAccount();
  if (activeCard && linkedAccount && activeCard.id !== linkedAccount.id) {
    return `Switch the selected credit card to ${linkedAccount.name} first before paying ${installment.itemName}.`;
  }
  const requestedAmount = extractFirstAmount(text);
  const paymentAmount = roundCurrency(Math.min(
    Number.isFinite(requestedAmount) && requestedAmount > 0 ? requestedAmount : (installment.monthlyPayment || installment.leftToPay || 0),
    installment.leftToPay || 0
  ));
  if (!Number.isFinite(paymentAmount) || paymentAmount <= 0) {
    return `I could not find a valid payment amount for ${installment.itemName}.`;
  }
  installment.leftToPay = roundCurrency(Math.max(0, (installment.leftToPay || 0) - paymentAmount));
  if (linkedAccount) {
    linkedAccount.amountDue = roundCurrency(Math.max(0, (linkedAccount.amountDue || 0) - paymentAmount));
  }
  if (installment.leftToPay > 0 && installment.lastDueDate) {
    const nextDue = new Date(`${installment.lastDueDate}T00:00:00`);
    if (!Number.isNaN(nextDue.getTime())) {
      nextDue.setMonth(nextDue.getMonth() + 1);
      installment.lastDueDate = toIsoDate(nextDue);
    }
  }
  persistState();
  return `${installment.itemName} payment recorded for ${formatCurrency(paymentAmount, state.preferredCurrency)}.${linkedAccount ? ` ${linkedAccount.name} due is now ${formatCurrency(linkedAccount.amountDue || 0, state.preferredCurrency)}.` : ""} ${installment.leftToPay > 0 ? `${formatCurrency(installment.leftToPay, state.preferredCurrency)} left on this installment.` : "This installment is fully paid."}`;
}

function parseEntry(text) {
  const amount = extractFirstAmount(text);
  if (amount === null) return null;

  const lowerText = text.toLowerCase();
  let type = "expense";
  if (/(income|earned|received|salary|got paid|deposit)/.test(lowerText) && !/(remove|deduct|subtract|lessen|reduce)/.test(lowerText)) {
    type = "income";
  }

  const currency = extractCurrency(text);
  const dateInfo = extractDate(text);
  const book = inferBook(text);
  const category = extractCategory(text, currency, dateInfo.sourceText) || (type === "income" ? "Income" : book);

  return {
    id: crypto.randomUUID(),
    type,
    amount: roundCurrency(amount),
    currency,
    book,
    category,
    note: text,
    date: dateInfo.isoDate,
    createdAt: new Date().toISOString(),
    items: [],
    merchant: "",
  };
}

function findInstallmentByText(text) {
  const normalized = String(text || "").toLowerCase();
  return [...(state.creditCards || [])]
    .sort((a, b) => String(b.itemName || "").length - String(a.itemName || "").length)
    .find((credit) => {
      const item = String(credit.itemName || "").toLowerCase().trim();
      return item && normalized.includes(item);
    }) || null;
}

function processAdjustmentCommand(text) {
  const normalized = text.toLowerCase().trim();
  if (!/(remove|deduct|subtract|lessen|reduce)/.test(normalized)) return "";
  const amount = extractFirstAmount(text);
  if (amount === null) {
    return "I could not find the amount to deduct. Try \"deduct 5k from income\" or \"remove 2,000 from budget\".";
  }
  if (/\bbudget\b/.test(normalized)) {
    const targetBook = state.activeBook ? state.activeBook : inferBook(text);
    const currentBudget = getBudgetForBook(targetBook);
    if (!targetBook || currentBudget === null) {
      return "Set a budget on a specific book first before deducting from it.";
    }
    state.bookBudgets[targetBook] = roundCurrency(Math.max(0, currentBudget - amount));
    persistState();
    return `Budget for ${targetBook} reduced by ${formatCurrency(amount, state.preferredCurrency)}. New budget: ${formatCurrency(state.bookBudgets[targetBook], state.preferredCurrency)}.`;
  }
  if (/\b(income|salary|pay)\b/.test(normalized)) {
    applyMonthlyIncomeAdjustment(-amount, `Income reduced by ${formatCurrency(amount, state.preferredCurrency)}.`);
    return `Income reduced by ${formatCurrency(amount, state.preferredCurrency)} for this month.`;
  }
  if (state.activeBook) {
    applyBookSpendAdjustment(-amount);
    return `Removed ${formatCurrency(amount, state.preferredCurrency)} from ${state.activeBook} spending for this month.`;
  }
  return "";
}

function applyMonthlyIncomeAdjustment(delta, assistantNote = "") {
  if (!delta) return;
  const adjustmentEntry = {
    id: crypto.randomUUID(),
    type: delta >= 0 ? "income" : "expense",
    amount: roundCurrency(Math.abs(delta)),
    currency: state.preferredCurrency,
    book: state.activeBook || "",
    category: delta >= 0 ? "Income Adjustment" : "Income Deduction",
    note: assistantNote || (delta >= 0 ? "Manual income adjustment" : "Manual income deduction"),
    date: toIsoDate(new Date()),
    createdAt: new Date().toISOString(),
    items: [],
    merchant: "",
    meta: {
      affectsIncomeOnly: true,
      direction: delta >= 0 ? "add" : "subtract",
    },
  };
  state.entries.unshift(adjustmentEntry);
  persistState();
}

function applyBookSpendAdjustment(delta, targetBook = state.activeBook) {
  if (!delta || !targetBook) return;
  const adjustmentEntry = {
    id: crypto.randomUUID(),
    type: delta >= 0 ? "expense" : "income",
    amount: roundCurrency(Math.abs(delta)),
    currency: state.preferredCurrency,
    book: targetBook,
    category: delta >= 0 ? "Spend Adjustment" : "Spend Deduction",
    note: delta >= 0 ? "Manual spending adjustment" : "Manual spending deduction",
    date: toIsoDate(new Date()),
    createdAt: new Date().toISOString(),
    items: [],
    merchant: "",
    meta: {
      affectsSpendOnly: true,
      direction: delta >= 0 ? "add" : "subtract",
    },
  };
  state.entries.unshift(adjustmentEntry);
  persistState();
}

function extractExplicitBookReference(text) {
  const explicitPatterns = [
    /\bbook(?: named| called)?\s+(.+)$/i,
    /\b(?:to|for|under|in|into)\s+([a-z][a-z0-9\s-]+)$/i,
  ];
  for (const pattern of explicitPatterns) {
    const match = text.match(pattern);
    if (match?.[1]) {
      return sanitizeCandidateBook(match[1]);
    }
  }
  return "";
}

function inferBook(text) {
  const lowerText = text.toLowerCase();
  const matched = state.books.find((book) => lowerText.includes(book.toLowerCase()));
  if (matched) return matched;
  const explicit = extractExplicitBookReference(text);
  if (explicit) {
    const matchedExplicit = state.books.find((book) => book.toLowerCase() === explicit.toLowerCase());
    if (matchedExplicit) return matchedExplicit;
  }
  const semanticBook = getSemanticBookSuggestion(text);
  if (semanticBook && state.books.includes(semanticBook)) return semanticBook;
  if (state.activeBook) return state.activeBook;
  return "";
}

function extractMissingBookCandidate(text) {
  const lowerText = text.toLowerCase();
  const matched = state.books.find((book) => lowerText.includes(book.toLowerCase()));
  if (matched) return "";
  if (getSemanticBookSuggestion(text)) return "";

  const explicitName = extractExplicitBookReference(text);
  if (explicitName && !state.books.includes(explicitName)) {
    return explicitName;
  }

  const inferredName = sanitizeCandidateBook(extractCategory(text, extractCurrency(text), extractDate(text).sourceText));
  if (!inferredName) return "";
  if (state.activeBook && inferredName === state.activeBook) return "";
  if (state.books.includes(inferredName)) return "";
  return inferredName;
}

function getSemanticBookSuggestion(text) {
  if (!isLikelyExpenseText(text)) return "";
  const lowerText = ` ${String(text || "").toLowerCase()} `;
  const isFood = FOOD_TAGS.some((tag) => {
    const normalizedTag = tag.replace(/\s+/g, "\\s+");
    return new RegExp(`(^|[^a-z0-9])${normalizedTag}([^a-z0-9]|$)`, "i").test(lowerText);
  });
  return isFood ? FOOD_BOOK_NAME : "";
}

function shouldAskForSemanticBook(text, semanticBook) {
  if (!semanticBook) return false;
  const lowerText = text.toLowerCase();
  if (state.books.some((book) => lowerText.includes(book.toLowerCase()))) return false;
  if (state.activeBook === semanticBook) return false;
  return true;
}

function isLikelyExpenseText(text) {
  const lowerText = String(text || "").toLowerCase();
  if (/(income|earned|received|salary|got paid|deposit)/.test(lowerText)) return false;
  return extractFirstAmount(text) !== null || /(spent|paid|bought|ate|eat|ordered|cost|purchase)/.test(lowerText);
}

function sanitizeCandidateBook(value) {
  const candidate = capitalizeWords(
    String(value)
      .replace(/\b(today|yesterday)\b/gi, "")
      .replace(/^\s*(add|put|move|save|log|record|transfer)\s+(to|in|into|under|for)\s+/i, "")
      .replace(/^\s*(add|put|move|save|log|record|transfer)\s+/i, "")
      .replace(/^\s*(to|for|in|into|under)\s+/i, "")
      .replace(/\b(from|using|with)\b.*$/i, "")
      .replace(/\s+(book|budget|entry|expense|income)\s*$/i, "")
      .trim()
  );
  if (!candidate || candidate === NO_BOOK_LABEL) return "";
  return candidate;
}

function extractCurrency(text) {
  if (/peso|php|₱/i.test(text)) return "PHP";
  if (/\$|usd/i.test(text)) return "USD";
  if (/sgd|s\$/i.test(text)) return "SGD";
  if (/eur|€/i.test(text)) return "EUR";
  if (/jpy|¥/i.test(text)) return "JPY";
  if (/gbp|£/i.test(text)) return "GBP";
  return state.preferredCurrency || DEFAULT_CURRENCY;
}

function extractFirstAmount(text) {
  const match = text.match(/(?:₱|\$|€|¥|£|php|usd|sgd|eur|jpy|gbp)?\s*([\d,]+(?:\.\d+)?)([km])?/i);
  if (!match) return null;
  return parseFlexibleNumber(`${match[1]}${match[2] || ""}`);
}

function parseFlexibleNumber(text) {
  const value = String(text).trim().toLowerCase().replace(/,/g, "");
  const match = value.match(/^(\d+(?:\.\d+)?)([km])?$/);
  if (!match) {
    const numeric = Number(value);
    return Number.isFinite(numeric) ? numeric : null;
  }
  let amount = Number(match[1]);
  if (match[2] === "k") amount *= 1000;
  if (match[2] === "m") amount *= 1000000;
  return amount;
}

function extractDate(text) {
  const lowerText = text.toLowerCase();
  const target = new Date();
  let sourceText = "";
  if (lowerText.includes("yesterday")) {
    target.setDate(target.getDate() - 1);
    sourceText = "yesterday";
  } else if (lowerText.includes("today")) {
    sourceText = "today";
  }
  return { isoDate: toIsoDate(target), sourceText };
}

function extractCategory(text, currency, dateText) {
  const cleaned = text
    .replace(/₱|\$|€|¥|£|php|usd|sgd|eur|jpy|gbp/gi, "")
    .replace(/\b(monthly income is|income is|income|earned|received|salary|got paid|deposit|spent|paid|bought|expense|cost|purchase|set budget|budget|remove|deduct|subtract|reduce|lessen|add|transfer)\b/gi, "")
    .replace(/\b(on|for|at|from|into|to|is|as|using|with)\b/gi, " ")
    .replace(/\b(today|yesterday)\b/gi, " ")
    .replace(/\b[\d,]+(?:\.\d+)?[km]?\b/gi, "")
    .replace(new RegExp(dateText, "gi"), "")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned ? capitalizeWords(cleaned) : "";
}

function deleteLastEntry() {
  const entries = getEntriesForActiveBook();
  if (!entries.length) return "There is no entry to delete in this view yet.";
  deleteEntry(entries[0].id);
  return "Removed the last entry from the current view.";
}

function buildSummaryMessage() {
  const summary = calculateMonthlySummary();
  const scope = state.activeBook || NO_BOOK_LABEL.toLowerCase();
  const tips = buildTips();
  return [
    `In ${scope}, you spent ${formatCurrency(summary.spent, state.preferredCurrency)} and received ${formatCurrency(summary.income, state.preferredCurrency)} this month.`,
    summary.budgetTotal !== null
      ? `Remaining budget: ${formatCurrency(summary.remainingBudget, state.preferredCurrency)}.`
      : "You have not set a monthly budget yet.",
    tips[0] ? `Tip: ${tips[0]}` : "",
  ].filter(Boolean).join(" ");
}

function renderAll() {
  ensureActiveExpenseCreditAccountSelection();
  updatePrivacyButton();
  renderProtectedAttribution();
  renderAuthScreen();
  renderHero();
  populateBookControls();
  populateWalletTransferControls();
  renderChat();
  renderLedger();
  renderExpenseCreditCardTabs();
  renderSummary();
  renderOverview();
  renderConverterResult();
  renderRates();
  renderExchangeCurrencyOptions();
  renderTips();
  renderChart();
  renderGoals();
  renderReminderStatus();
  renderReminderCalendar();
  renderReminderSummary();
  renderWallets();
  renderWalletPromptPreference();
  renderPaydayCountdown();
  renderWalletActivity();
  renderCreditAccounts();
  renderCreditCardsV2();
  renderSubscriptions();
  elements.budgetInput.value = state.activeBook ? formatAmountText(String(getBudgetForBook(state.activeBook) ?? "")) : "";
  if (elements.currencySelect) elements.currencySelect.value = state.preferredCurrency;
  elements.incomeDate.value = elements.incomeDate.value || toIsoDate(new Date());
  elements.paydayDate.value = state.paydayDate || "";
  elements.subscriptionDate.value = elements.subscriptionDate.value || toIsoDate(new Date());
  elements.creditLastDueDate.value = elements.creditLastDueDate.value || toIsoDate(new Date());
  elements.activeBookTitle.textContent = state.activeBook ? `${state.activeBook} notebook` : NO_BOOK_LABEL;
  elements.chatRenameBook.disabled = !state.activeBook;
  elements.chatDeleteBook.disabled = !state.activeBook;
  elements.ratesUpdated.textContent = `Rates date: ${state.exchangeRatesAsOf || "not refreshed yet"}.`;
  elements.ratesSource.textContent = `Source: ${state.exchangeRatesSource || DEFAULT_RATE_SOURCE}`;
  syncCalculatorFromConverter();
  updateCurrencyBadges();
}

function renderWalletPromptPreference() {
  elements.walletPromptToggle.checked = Boolean(state.useDefaultWalletForChat);
  const defaultWallet = getDefaultWallet();
  const activeCard = getActiveExpenseCreditAccount();
  if (activeCard) {
    elements.walletPromptCopy.textContent = state.useDefaultWalletForChat
      ? (defaultWallet
        ? `Expenses charge ${activeCard.name}. Income uses ${defaultWallet.name} automatically.`
        : `Expenses charge ${activeCard.name}. Choose a default wallet if you want income to land automatically.`)
      : `Expenses charge ${activeCard.name}. Income still asks which wallet to use.`;
    return;
  }
  elements.walletPromptCopy.textContent = state.useDefaultWalletForChat
    ? (defaultWallet ? `On: use ${defaultWallet.name} automatically.` : "On: choose a default wallet from My Wallet to deduct automatically.")
    : "Off: ask which wallet to use for each entry.";
}

function decodeProtectedText(value) {
  try {
    const binary = atob(value);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  } catch {
    return "";
  }
}

function ownershipHash(text) {
  let hash = 2166136261;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

function renderProtectedAttribution() {
  if (!elements.protectedAttribution || elements.protectedAttribution.dataset.rendered === "true") return;
  const [createdBy, linkedInUrl, linkedInLabel, feedback, donateLabel, donateNumber, codexSupport] = PROTECTED_ATTRIBUTION.parts.map(decodeProtectedText);
  const signature = ownershipHash([createdBy, linkedInUrl, linkedInLabel, feedback, donateLabel, donateNumber, codexSupport].join("|"));
  elements.protectedAttribution.innerHTML = "";
  if (signature !== PROTECTED_ATTRIBUTION.signature || elements.protectedAttribution.dataset.ownerSig !== PROTECTED_ATTRIBUTION.signature) {
    const warning = document.createElement("p");
    warning.className = "attribution-warning";
    warning.textContent = "Creator attribution integrity check failed.";
    elements.protectedAttribution.appendChild(warning);
    return;
  }
  const creator = document.createElement("p");
  const creatorStrong = document.createElement("strong");
  creatorStrong.textContent = createdBy;
  creator.appendChild(creatorStrong);
  const linkedIn = document.createElement("p");
  linkedIn.append("LinkedIn: ");
  const linkedInAnchor = document.createElement("a");
  linkedInAnchor.href = linkedInUrl;
  linkedInAnchor.target = "_blank";
  linkedInAnchor.rel = "noopener noreferrer";
  linkedInAnchor.textContent = linkedInLabel;
  linkedIn.appendChild(linkedInAnchor);
  const feedbackCopy = document.createElement("p");
  feedbackCopy.textContent = feedback;
  const donation = document.createElement("p");
  donation.append(`${donateLabel} `);
  const donationStrong = document.createElement("strong");
  donationStrong.textContent = donateNumber;
  donation.appendChild(donationStrong);
  const supportCopy = document.createElement("p");
  supportCopy.textContent = codexSupport;
  elements.protectedAttribution.append(creator, linkedIn, feedbackCopy, donation, supportCopy);
  elements.protectedAttribution.dataset.rendered = "true";
}

function renderHero() {
  const activeUser = getCurrentUser();
  elements.heroGreeting.textContent = activeUser ? `Hi, ${activeUser.name}` : "Hi";
  if (state.heroPhoto) {
    elements.heroPhotoPreview.src = state.heroPhoto;
    elements.heroPhotoPreview.closest(".hero-card")?.classList.add("has-photo");
    elements.heroPhotoRemove.hidden = false;
  } else {
    elements.heroPhotoPreview.removeAttribute("src");
    elements.heroPhotoPreview.closest(".hero-card")?.classList.remove("has-photo");
    elements.heroPhotoRemove.hidden = true;
  }
}

function renderChat() {
  elements.chatFeed.innerHTML = "";
  state.chat.forEach((message) => {
    const fragment = elements.messageTemplate.content.cloneNode(true);
    const article = fragment.querySelector(".message");
    article.classList.add(message.role);
    const avatar = fragment.querySelector(".avatar");
    const avatarImg = document.createElement("img");
    avatarImg.src = message.role === "assistant" ? "assets/icons/Logo.png" : "assets/icons/defaultprofile.png";
    avatarImg.alt = "";
    avatarImg.setAttribute("aria-hidden", "true");
    avatar.appendChild(avatarImg);
    fragment.querySelector(".message-role").textContent = message.role === "assistant" ? "Earnest" : "You";
    fragment.querySelector(".bubble").textContent = message.text;
    if (message.action?.type === "revert-transfer" && !message.action.reverted) {
      const actionButton = document.createElement("button");
      actionButton.type = "button";
      actionButton.className = "chat-action-button";
      actionButton.dataset.chatAction = "revert-transfer";
      actionButton.dataset.messageId = message.id;
      actionButton.textContent = "Revert transfer";
      fragment.querySelector(".bubble-wrap").appendChild(actionButton);
    }
    elements.chatFeed.appendChild(fragment);
  });
  elements.chatFeed.scrollTop = elements.chatFeed.scrollHeight;
}

function renderLedger() {
  const entries = getEntriesForActiveBook();
  elements.ledgerList.innerHTML = "";
  renderLogbookBookTabs();
  elements.entryCount.textContent = `${entries.length} ${entries.length === 1 ? "entry" : "entries"}`;
  if (!entries.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No entries yet in this view. Start by typing an expense or income in chat.";
    elements.ledgerList.appendChild(empty);
    return;
  }
  entries.forEach((entry) => {
    const fragment = elements.entryTemplate.content.cloneNode(true);
    const card = fragment.querySelector(".entry-card");
    card.dataset.entryId = entry.id;
    fragment.querySelector(".entry-title").textContent = `${entry.category} · ${entry.book}`;
    fragment.querySelector(".entry-meta").textContent = buildEntryMeta(entry);
    const amountNode = fragment.querySelector(".entry-amount");
    const isSpendSubtraction = entry.meta?.affectsSpendOnly && entry.meta.direction === "subtract";
    const sign = (entry.type === "expense" || isSpendSubtraction) ? "-" : "+";
    amountNode.textContent = `${sign}${formatEntryAmount(entry)}`;
    amountNode.classList.add(sign === "-" ? "expense" : "income");
    elements.ledgerList.appendChild(fragment);
  });
}

function renderLogbookBookTabs() {
  if (!elements.logbookBookTabs) return;
  if (!state.books.length) {
    elements.logbookBookTabs.innerHTML = '<div class="empty-state book-tabs-empty">Create a book to see folder tabs here.</div>';
    return;
  }
  elements.logbookBookTabs.innerHTML = state.books.map((book) => {
    const color = getBookColor(book);
    return `
      <div class="book-folder-tab ${book === state.activeBook ? "is-active" : ""}" style="--book-tab-color:${color}">
        <button type="button" class="book-folder-main" data-book-tab="${book}">
          <span class="book-folder-dot"></span>
          <span>${book}</span>
        </button>
        <button type="button" class="book-folder-edit" data-edit-book-tab="${book}" aria-label="Edit ${book} tab">✎</button>
      </div>
    `;
  }).join("");
}

function renderExpenseCreditCardTabs() {
  if (!elements.expenseCreditCardTabs) return;
  const accounts = Array.isArray(state.creditAccounts) ? state.creditAccounts : [];
  if (!accounts.length) {
    elements.expenseCreditCardTabs.innerHTML = `
      <button type="button" class="premium-credit-empty" data-open-credit-card-modal="true">
        <span class="premium-credit-badge empty" aria-hidden="true">+</span>
        <span>
          <strong>No credit card selected yet</strong>
          <small>Add a card first, then tap it here before logging expenses.</small>
        </span>
      </button>
    `;
    return;
  }
  elements.expenseCreditCardTabs.innerHTML = accounts.map((account) => {
    const isActive = account.id === state.activeExpenseCreditAccountId;
    const due = formatCurrency(account.amountDue || 0, state.preferredCurrency);
    return `
      <div class="book-folder-tab premium-credit-tab ${isActive ? "is-active" : ""}" style="--book-tab-color:${account.color || BOOK_COLOR_PALETTE[2]}">
        <button type="button" class="book-folder-main premium-credit-main" data-expense-credit-card-tab="${account.id}">
          <span class="premium-credit-badge" aria-hidden="true">${escapeHtml((account.name || "?").trim().charAt(0).toUpperCase() || "?")}</span>
          <span class="premium-credit-copy">
            <strong>${escapeHtml(account.name)}</strong>
            <small>${escapeHtml(due)} due</small>
          </span>
        </button>
      </div>
    `;
  }).join("");
}

function getBookColor(book) {
  const existing = normalizeColor(state.bookColors?.[book]);
  if (existing) return existing;
  const generated = pickBookColor(book);
  state.bookColors[book] = generated;
  return generated;
}

function normalizeBookColors(colors, books = []) {
  const normalized = {};
  if (colors && typeof colors === "object") {
    Object.entries(colors).forEach(([book, color]) => {
      const validColor = normalizeColor(color);
      if (validColor) normalized[book] = validColor;
    });
  }
  books.forEach((book) => {
    normalized[book] = normalized[book] || pickBookColor(book);
  });
  return normalized;
}

function pickBookColor(book) {
  const seed = String(book || "").split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return BOOK_COLOR_PALETTE[seed % BOOK_COLOR_PALETTE.length];
}

function normalizeColor(value) {
  const color = String(value || "").trim();
  if (/^#[0-9a-f]{6}$/i.test(color)) return color;
  if (/^[0-9a-f]{6}$/i.test(color)) return `#${color}`;
  return "";
}

function renderSummary() {
  const summary = calculateMonthlySummary();
  elements.spentTotal.textContent = formatCurrency(summary.spent, state.preferredCurrency);
  elements.remainingBudget.textContent = summary.budgetTotal === null
    ? "No budget"
    : formatCurrency(summary.remainingBudget, state.preferredCurrency);
}

function renderOverview() {
  const order = getBookOrder();
  const activeIndex = Math.max(0, getBookPosition() === -1 ? 0 : getBookPosition());
  const liquidCash = state.wallets.reduce((sum, wallet) => sum + wallet.amount, 0);
  if (!order.length) {
    elements.overviewTrack.innerHTML = '<article class="overview-page"><div class="empty-state">Create a book first to start tracking budgets and spending.</div></article>';
    elements.overviewBookChips.innerHTML = "";
    elements.renameBook.disabled = true;
    elements.deleteBook.disabled = true;
    return;
  }
  elements.overviewTrack.innerHTML = order.map((book) => {
    const scoped = calculateMonthlySummary(book);
    const budgetCopy = scoped.budgetTotal === null
      ? "No budget set"
      : formatCurrency(scoped.budgetTotal, state.preferredCurrency);
    const percentLeft = scoped.budgetTotal ? Math.max(0, Math.min(100, Math.round((scoped.remainingBudget / scoped.budgetTotal) * 100))) : 0;
    const spentPercent = scoped.budgetTotal ? Math.max(0, Math.min(100, Math.round((scoped.spent / scoped.budgetTotal) * 100))) : 0;
    const isOverspent = scoped.budgetTotal !== null && scoped.remainingBudget < 0;
    const warning = isOverspent
      ? '<p class="budget-warning is-danger">Overspent budget. Pause flexible spending and adjust your plan before logging more.</p>'
      : (scoped.budgetTotal !== null && percentLeft <= 20
        ? '<p class="budget-warning">Budget is low. Be careful with spending and stick to the plan.</p>'
        : "");
    return `
      <article class="overview-page ${book === state.activeBook ? "is-active" : ""} ${isOverspent ? "is-overspent" : ""}">
        <div class="stats-grid overview-stats">
          <article class="stat-card">
            <p>Spent this month</p>
            <strong>${formatCurrency(scoped.spent, state.preferredCurrency)}</strong>
          </article>
          <article class="stat-card accent">
            <p>Remaining budget</p>
            <strong>${scoped.budgetTotal === null ? "No budget set" : formatCurrency(scoped.remainingBudget, state.preferredCurrency)}</strong>
            <p class="entry-meta">Budget: ${budgetCopy}</p>
          </article>
          <article class="stat-card">
            <p>Total liquid cash</p>
            <strong>${formatCurrency(liquidCash, state.preferredCurrency)}</strong>
          </article>
        </div>
        <div class="overview-budget-visual">
          <div class="budget-gauge" style="--budget-left:${percentLeft}">
            <span>${scoped.budgetTotal === null ? "--" : `${percentLeft}%`}</span>
            <small>budget left</small>
          </div>
          <div class="overview-mini-chart">
            <span style="height:${Math.max(8, spentPercent)}%"></span>
            <span style="height:${Math.max(8, percentLeft)}%"></span>
          </div>
        </div>
        ${warning}
      </article>
    `;
  }).join("");
  elements.overviewTrack.style.transform = `translateX(-${activeIndex * 100}%)`;
  renderOverviewBookChips(order);
  elements.renameBook.disabled = !state.activeBook;
  elements.deleteBook.disabled = !state.activeBook;
}

function renderOverviewBookChips(order) {
  elements.overviewBookChips.innerHTML = order.map((book) => `
    <button
      type="button"
      class="overview-book-chip ${book === state.activeBook ? "is-active" : ""}"
      data-book-chip="${book}"
      draggable="true"
    >${book}</button>
  `).join("");
}

function renderConverterResult() {
  const amount = parseFlexibleNumber(elements.converterAmount.value.trim());
  const from = elements.converterFrom.value;
  const to = elements.converterTo.value;
  if (!Number.isFinite(amount)) {
    elements.converterResult.textContent = "Enter an amount to convert.";
    elements.converterOutputAmount.textContent = "0.00";
    return;
  }
  const converted = convertCurrency(amount, from, to);
  const rate = amount ? converted / amount : convertCurrency(1, from, to);
  elements.converterOutputAmount.textContent = formatCurrency(converted, to);
  elements.converterResult.textContent = `1 ${from} = ${formatCurrency(rate, to)}`;
}

function swapConverterCurrencies() {
  const from = elements.converterFrom.value;
  elements.converterFrom.value = elements.converterTo.value;
  elements.converterTo.value = from;
  elements.converterSwap.classList.add("is-swapped");
  window.setTimeout(() => elements.converterSwap.classList.remove("is-swapped"), 180);
  renderConverterResult();
  updateCurrencyBadges();
}

function handleCalculatorInput(event) {
  const button = event.target.closest("[data-calc-value], [data-calc-action]");
  if (!button) return;
  const action = button.dataset.calcAction;
  const value = button.dataset.calcValue;
  if (action === "clear") {
    calculatorExpression = "";
    updateCalculatorDisplay("0");
    updateConverterFromCalculator();
    return;
  }
  if (action === "backspace") {
    calculatorExpression = calculatorExpression.slice(0, -1);
    updateCalculatorDisplay(calculatorExpression || "0");
    updateConverterFromCalculator();
    return;
  }
  if (action === "percent") {
    const evaluated = safeEvaluateExpression(calculatorExpression || "0");
    if (evaluated !== null) {
      calculatorExpression = String(roundCurrency(evaluated / 100));
      updateCalculatorDisplay(calculatorExpression);
      updateConverterFromCalculator();
    }
    return;
  }
  if (action === "equals") {
    const evaluated = safeEvaluateExpression(calculatorExpression || "0");
    if (evaluated !== null) {
      calculatorExpression = String(roundCurrency(evaluated));
      updateCalculatorDisplay(calculatorExpression);
      updateConverterFromCalculator();
    }
    return;
  }
  calculatorExpression += value;
  updateCalculatorDisplay(calculatorExpression);
}

function updateCalculatorDisplay(text) {
  elements.calculatorDisplay.textContent = text || "0";
}

async function copyConverterInputValue() {
  const amount = parseFlexibleNumber(elements.converterAmount.value.trim());
  if (!Number.isFinite(amount)) {
    showToast("Enter an amount first.");
    return;
  }
  await copyTextToClipboard(formatCopyNumber(amount), "Source amount copied.");
}

async function copyConverterOutputValue() {
  const output = elements.converterOutputAmount.textContent.trim();
  if (!output || output === "0.00") {
    showToast("Convert an amount first.");
    return;
  }
  await copyTextToClipboard(extractCopyNumber(output), "Converted amount copied.");
}

async function copyCalculatorValue() {
  await copyTextToClipboard(elements.calculatorDisplay.textContent.trim() || "0", "Calculator value copied.");
}

async function copyTextToClipboard(text, successMessage) {
  const value = String(text || "").trim();
  if (!value) {
    showToast("Nothing to copy yet.");
    return;
  }
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
    } else {
      copyTextWithFallback(value);
    }
    showToast(successMessage);
  } catch (error) {
    copyTextWithFallback(value);
    showToast(successMessage);
  }
}

function copyTextWithFallback(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  textarea.style.pointerEvents = "none";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

function extractCopyNumber(text) {
  const match = String(text || "").match(/-?[\d,]+(?:\.\d+)?/);
  return match ? match[0].replace(/,/g, "") : "";
}

function formatCopyNumber(value) {
  return String(roundCurrency(Number(value))).replace(/\.00$/, "");
}

function updateConverterFromCalculator() {
  const evaluated = safeEvaluateExpression(calculatorExpression || "0");
  elements.converterAmount.value = evaluated === null ? "" : String(roundCurrency(evaluated));
  renderConverterResult();
}

function syncCalculatorFromConverter() {
  const current = elements.converterAmount.value.trim();
  if (current) {
    calculatorExpression = current;
  }
  updateCalculatorDisplay(calculatorExpression || "0");
}

function safeEvaluateExpression(expression) {
  const sanitized = String(expression).replace(/[^0-9+\-*/.()]/g, "");
  if (!sanitized) return 0;
  try {
    const result = Function(`"use strict"; return (${sanitized});`)();
    return Number.isFinite(result) ? result : null;
  } catch {
    return null;
  }
}

function renderRates() {
  elements.rateList.innerHTML = "";
  getVisibleCurrencies().forEach((currency) => {
    const item = document.createElement("div");
    item.className = "rate-item";
    item.textContent = `1 ${currency} = ${state.exchangeRates[currency]} PHP`;
    elements.rateList.appendChild(item);
  });
}

function renderTips() {
  elements.tipsList.innerHTML = "";
  buildTips().forEach((tip) => {
    const item = document.createElement("li");
    item.textContent = tip;
    elements.tipsList.appendChild(item);
  });
}

function renderChart() {
  const breakdown = getBookSpendBreakdown();
  const liquidCash = state.wallets.reduce((sum, wallet) => sum + wallet.amount, 0);
  const defaultRange = getCurrentMonthRange();
  elements.statsDateFrom.value = state.statsDateFrom || defaultRange.from;
  elements.statsDateTo.value = state.statsDateTo || defaultRange.to;
  elements.chartLiquidCash.textContent = `Liquid cash: ${formatCurrency(liquidCash, state.preferredCurrency)}`;
  if (elements.walletTotalSpent) {
    const filteredSpent = breakdown.reduce((sum, item) => sum + item.value, 0);
    elements.walletTotalSpent.textContent = formatCurrency(filteredSpent, state.preferredCurrency);
  }
  chartHitRegions = [];
  if (!breakdown.length) {
    elements.booksChart.style.background = "rgba(255, 255, 255, 0.18)";
    elements.chartLegend.innerHTML = '<div class="empty-state">No spending data yet for this date range.</div>';
    elements.chartTotalValue.textContent = "0%";
    elements.chartTotalLabel.textContent = "No spend";
    elements.chartDetail.textContent = "Tap a circle segment or legend item to see the amount.";
    return;
  }
  const total = breakdown.reduce((sum, item) => sum + item.value, 0);
  let start = 0;
  const segments = breakdown.map((item) => {
    const share = total === 0 ? 0 : (item.value / total) * 100;
    const from = start;
    const to = start + share;
    start = to;
    return { ...item, share, color: getBookColor(item.label), from, to };
  });
  elements.booksChart.style.background = `conic-gradient(${segments.map((segment) => `${segment.color} ${segment.from}% ${segment.to}%`).join(", ")})`;
  const lead = segments[0];
  elements.chartTotalValue.textContent = `${Math.round(lead.share)}%`;
  elements.chartTotalLabel.textContent = lead.label;
  elements.chartLegend.innerHTML = segments.map((segment) => `
    <button type="button" class="legend-row" data-chart-label="${segment.label}">
      <span class="legend-dot" style="background:${segment.color}"></span>
      <span class="legend-name">${segment.label}</span>
      <span class="legend-value">${formatCurrency(segment.value, state.preferredCurrency)}</span>
    </button>
  `).join("");
  chartHitRegions = segments;
}

function handleStatsDateChange() {
  state.statsDateFrom = elements.statsDateFrom.value || "";
  state.statsDateTo = elements.statsDateTo.value || "";
  persistState();
  renderChart();
}

function resetStatsDateFilter() {
  const range = getCurrentMonthRange();
  state.statsDateFrom = range.from;
  state.statsDateTo = range.to;
  persistState();
  renderChart();
}

function getCurrentMonthRange() {
  const now = new Date();
  const from = new Date(now.getFullYear(), now.getMonth(), 1);
  const to = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  return { from: toIsoDate(from), to: toIsoDate(to) };
}

function handleChartInteract(event) {
  if (!chartHitRegions.length) return;
  const label = event.target.closest("[data-chart-label]")?.dataset.chartLabel;
  if (label) {
    const hit = chartHitRegions.find((item) => item.label === label);
    elements.chartDetail.textContent = hit
      ? `${hit.label}: ${formatCurrency(hit.value, state.preferredCurrency)} spent this month.`
      : "Tap a circle segment or legend item to see the amount.";
    return;
  }
  const rect = elements.booksChart.getBoundingClientRect();
  const x = event.clientX - rect.left - rect.width / 2;
  const y = event.clientY - rect.top - rect.height / 2;
  const distance = Math.sqrt((x ** 2) + (y ** 2));
  const radius = rect.width / 2;
  const innerRadius = rect.width * 0.23;
  if (distance < innerRadius || distance > radius) {
    elements.chartDetail.textContent = "Tap a circle segment or legend item to see the amount.";
    return;
  }
  let angle = Math.atan2(y, x) * (180 / Math.PI);
  angle = (angle + 450) % 360;
  const percent = (angle / 360) * 100;
  const hit = chartHitRegions.find((item) => percent >= item.from && percent <= item.to);
  elements.chartDetail.textContent = hit
    ? `${hit.label}: ${formatCurrency(hit.value, state.preferredCurrency)} spent this month.`
    : "Tap a circle segment or legend item to see the amount.";
}

function handleChartHover(event) {
  if (!chartHitRegions.length) return;
  const hit = getChartHitFromPointer(event);
  if (!hit) {
    hideChartTooltip();
    return;
  }
  elements.chartTooltip.textContent = `${Math.round(hit.share)}% · ${hit.label} · ${formatCurrency(hit.value, state.preferredCurrency)}`;
  elements.chartTooltip.style.left = `${event.clientX + 12}px`;
  elements.chartTooltip.style.top = `${event.clientY + 12}px`;
  elements.chartTooltip.classList.add("is-visible");
}

function hideChartTooltip() {
  elements.chartTooltip.classList.remove("is-visible");
}

function getChartHitFromPointer(event) {
  const rect = elements.booksChart.getBoundingClientRect();
  const x = event.clientX - rect.left - rect.width / 2;
  const y = event.clientY - rect.top - rect.height / 2;
  const distance = Math.sqrt((x ** 2) + (y ** 2));
  const radius = rect.width / 2;
  const innerRadius = rect.width * 0.23;
  if (distance < innerRadius || distance > radius) return null;
  let angle = Math.atan2(y, x) * (180 / Math.PI);
  angle = (angle + 450) % 360;
  const percent = (angle / 360) * 100;
  return chartHitRegions.find((item) => percent >= item.from && percent <= item.to) || null;
}

function openGoalModal() {
  elements.goalForm.reset();
  elements.goalIcon.value = "target";
  populateGoalWalletSelect(elements.goalWallet);
  openOverlay(elements.goalModal);
  requestAnimationFrame(() => elements.goalName.focus());
}

function closeGoalModal() {
  closeOverlay(elements.goalModal);
}

function populateGoalWalletSelect(select, currentWalletId = "") {
  if (!select) return;
  const linkedWalletIds = new Set(state.goals
    .filter((goal) => goal.walletId && goal.walletId !== currentWalletId)
    .map((goal) => goal.walletId));
  const availableWallets = state.wallets.filter((wallet) => !linkedWalletIds.has(wallet.id));
  select.innerHTML = "";
  if (!availableWallets.length) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "Add a wallet first";
    select.appendChild(option);
    select.disabled = true;
    return;
  }
  select.disabled = false;
  availableWallets.forEach((wallet) => {
    const option = document.createElement("option");
    option.value = wallet.id;
    option.textContent = `${wallet.name} - ${formatCurrency(wallet.amount, state.preferredCurrency)}`;
    select.appendChild(option);
  });
  select.value = currentWalletId && availableWallets.some((wallet) => wallet.id === currentWalletId)
    ? currentWalletId
    : availableWallets[0].id;
}

function handleGoalModalClick(event) {
  if (event.target.closest("[data-close-goal-modal='true']")) {
    closeGoalModal();
  }
}

function handleGoalTypePick(event) {
  const button = event.target.closest("[data-goal-type]");
  if (!button) return;
  elements.goalName.value = button.dataset.goalType || "";
  elements.goalIcon.value = button.dataset.goalIcon || "target";
  elements.goalName.focus();
}

function handleGoalSave(event) {
  event.preventDefault();
  const name = elements.goalName.value.trim();
  const target = parseFlexibleNumber(elements.goalTarget.value.trim());
  const saved = parseFlexibleNumber(elements.goalSaved.value.trim() || "0");
  const walletId = elements.goalWallet.value;
  if (!name) {
    showToast("Tell Earnest what the goal is for.");
    elements.goalName.focus();
    return;
  }
  if (!walletId) {
    showToast("Select a wallet for this savings goal first.");
    elements.goalWallet.focus();
    return;
  }
  if (!Number.isFinite(target) || target <= 0) {
    showToast("Enter a valid target amount for the goal.");
    elements.goalTarget.focus();
    return;
  }
  if (!Number.isFinite(saved) || saved < 0) {
    showToast("Enter numbers only for saved amount.");
    elements.goalSaved.focus();
    return;
  }
  const goal = {
    id: crypto.randomUUID(),
    name,
    icon: elements.goalIcon.value || "target",
    color: pickBookColor(name),
    target: roundCurrency(target),
    saved: roundCurrency(saved),
    locked: saved >= target,
    deleteLocked: Boolean(elements.goalDeleteLock.checked),
    walletId,
    notified: false,
    createdAt: new Date().toISOString(),
  };
  state.goals.unshift(goal);
  elements.goalForm.reset();
  closeGoalModal();
  persistState();
  renderAll();
  if (goal.locked) {
    notifyGoalReached(goal);
  } else {
    showToast(`Goal added: ${goal.name}.`);
  }
}

function getGoalIconMarkup(iconKey) {
  const src = GOAL_ICONS[iconKey] || GOAL_ICONS.target;
  return `<img src="${src}" alt="Savings goal icon" loading="lazy">`;
}

function getGoalForWallet(walletId) {
  return state.goals.find((goal) => goal.walletId === walletId) || null;
}

function isWalletReservedForGoal(walletId) {
  return Boolean(getGoalForWallet(walletId));
}

function getExpenseEligibleWallets() {
  return state.wallets.filter((wallet) => !isWalletReservedForGoal(wallet.id));
}

function renderGoals() {
  if (!elements.goalList) return;
  elements.goalList.innerHTML = "";
  if (!state.goals.length) {
    elements.goalList.innerHTML = '<div class="empty-state">No savings goals yet. Tap + Add Goal to set your first target.</div>';
    return;
  }
  state.goals.forEach((goal) => {
    const percent = goal.target > 0 ? Math.min(100, Math.round((goal.saved / goal.target) * 100)) : 0;
    if (!goal.locked && goal.saved >= goal.target) {
      goal.locked = true;
      notifyGoalReached(goal);
    }
    const wallet = state.wallets.find((item) => item.id === goal.walletId);
    const color = normalizeColor(goal.color) || pickBookColor(goal.name);
    const card = document.createElement("article");
    card.className = `goal-card ${goal.locked ? "is-locked" : ""}`;
    card.dataset.goalId = goal.id;
    card.style.setProperty("--goal-color", color);
    const goalWalletMeta = wallet ? `Reserved wallet: ${wallet.name}` : "No wallet linked";
    card.innerHTML = `
      <div class="goal-icon">${getGoalIconMarkup(goal.icon)}</div>
      <div class="goal-copy">
        <div class="goal-title-row">
          <strong>${goal.name}</strong>
          <span>${percent}%</span>
        </div>
        <div class="goal-progress"><span style="width:${percent}%"></span></div>
        <p class="entry-meta">${goalWalletMeta}${goal.deleteLocked ? " · MPIN delete lock" : ""}</p>
        <p class="entry-meta">${formatCurrency(goal.saved, state.preferredCurrency)} saved of ${formatCurrency(goal.target, state.preferredCurrency)}${goal.locked ? " · Locked" : ""}</p>
      </div>
      <div class="mini-actions">
        <button type="button" class="mini-button" data-goal-edit="${goal.id}">Edit</button>
        <button type="button" class="mini-button danger" data-goal-delete="${goal.id}">Delete</button>
      </div>
    `;
    elements.goalList.appendChild(card);
  });
}

function handleGoalAction(event) {
  const editId = event.target.closest("[data-goal-edit]")?.dataset.goalEdit;
  if (editId) {
    openGoalEditModal(editId);
    return;
  }
  const deleteId = event.target.closest("[data-goal-delete]")?.dataset.goalDelete;
  if (!deleteId) return;
  const goal = state.goals.find((item) => item.id === deleteId);
  if (!goal) return;
  const confirmed = window.confirm(`Delete savings goal "${goal.name}"?`);
  if (!confirmed) return;
  if ((goal.deleteLocked || goal.locked) && !confirmCurrentUserMpin("Enter your MPIN to delete this locked savings goal")) {
    showToast("MPIN is incorrect. Goal was not deleted.");
    return;
  }
  state.goals = state.goals.filter((item) => item.id !== deleteId);
  persistState();
  renderAll();
  showToast("Goal deleted.");
}

function openGoalEditModal(goalId) {
  const goal = state.goals.find((item) => item.id === goalId);
  if (!goal) return;
  goalEditModalState = { goalId, color: normalizeColor(goal.color) || pickBookColor(goal.name) };
  elements.goalEditTitle.textContent = `Edit ${goal.name}`;
  elements.goalEditName.value = goal.name;
  elements.goalEditTarget.value = formatAmountText(String(goal.target));
  elements.goalEditSaved.value = formatAmountText(String(goal.saved));
  elements.goalEditIcon.value = goal.icon || "target";
  populateGoalWalletSelect(elements.goalEditWallet, goal.walletId || "");
  elements.goalEditDeleteLock.checked = Boolean(goal.deleteLocked);
  renderGoalEditColorPalette();
  openOverlay(elements.goalEditModal);
  elements.goalEditSaved.focus();
}

function closeGoalEditModal() {
  goalEditModalState = { goalId: "", color: "" };
  closeOverlay(elements.goalEditModal);
}

function handleGoalEditModalClick(event) {
  if (event.target.closest("[data-close-goal-edit-modal='true']")) {
    closeGoalEditModal();
  }
}

function renderGoalEditColorPalette() {
  elements.goalEditColorPalette.innerHTML = BOOK_COLOR_PALETTE.map((color, index) => `
    <button type="button" class="book-color-dot ${color === goalEditModalState.color ? "is-selected" : ""}" style="--book-color-choice:${color}" data-goal-color="${color}" aria-label="Choose goal color ${index + 1}"></button>
  `).join("");
}

function handleGoalEditColorPick(event) {
  const button = event.target.closest("[data-goal-color]");
  if (!button) return;
  goalEditModalState.color = button.dataset.goalColor;
  renderGoalEditColorPalette();
}

function handleGoalEditSave(event) {
  event.preventDefault();
  const goal = state.goals.find((item) => item.id === goalEditModalState.goalId);
  if (!goal) return;
  const name = elements.goalEditName.value.trim();
  const target = parseFlexibleNumber(elements.goalEditTarget.value.trim());
  const saved = parseFlexibleNumber(elements.goalEditSaved.value.trim());
  const walletId = elements.goalEditWallet.value;
  if (!name || !Number.isFinite(target) || target <= 0 || !Number.isFinite(saved) || saved < 0 || !walletId) {
    showToast("Please enter a goal name and valid numbers.");
    return;
  }
  goal.name = name;
  goal.target = roundCurrency(target);
  goal.saved = roundCurrency(saved);
  goal.icon = elements.goalEditIcon.value || "target";
  goal.color = goalEditModalState.color || goal.color || pickBookColor(name);
  goal.walletId = walletId;
  goal.deleteLocked = Boolean(elements.goalEditDeleteLock.checked);
  goal.locked = goal.saved >= goal.target;
  if (!goal.locked) goal.notified = false;
  persistState();
  closeGoalEditModal();
  renderAll();
  if (goal.locked) notifyGoalReached(goal);
}

function notifyGoalReached(goal) {
  if (goal.notified) return;
  goal.notified = true;
  persistState();
  showToast(`Goal reached: ${goal.name}. Savings locked.`);
  addAssistantMessage(`Goal reached: ${goal.name}. I marked this savings goal as locked so you know it has reached the target.`);
}

function renderReminderStatus() {
  elements.reminderStatus.textContent = state.reminder?.enabled
    ? `Daily reminder at ${state.reminder.time}: ${state.reminder.note}`
    : "No reminder saved yet.";
}

function renderWallets() {
  elements.walletList.innerHTML = "";
  const orderedWallets = [
    ...state.wallets.filter((wallet) => wallet.isPinned),
    ...state.wallets.filter((wallet) => !wallet.isPinned),
  ];
  const liquid = orderedWallets.reduce((sum, wallet) => sum + wallet.amount, 0);
  elements.walletTotal.textContent = formatCurrency(liquid, state.preferredCurrency);
  if (elements.walletTotalSecondary) {
    elements.walletTotalSecondary.textContent = formatCurrency(liquid, state.preferredCurrency);
  }
  if (elements.walletCount) {
    elements.walletCount.textContent = String(state.wallets.length);
  }
  if (!state.wallets.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No wallets yet. Add a wallet or create a default wallet to auto-track income.";
    elements.walletList.appendChild(empty);
    return;
  }
  orderedWallets.forEach((wallet) => {
    const linkedGoal = getGoalForWallet(wallet.id);
    const fragment = elements.assetTemplate.content.cloneNode(true);
    const card = fragment.querySelector(".wallet-item");
    card.dataset.assetId = wallet.id;
    card.draggable = true;
    card.classList.toggle("is-pinned", Boolean(wallet.isPinned));
    card.classList.toggle("is-goal-wallet", Boolean(linkedGoal));
    card.classList.toggle("is-promoting", wallet.id === promotingWalletId);
    card.classList.add(`wallet-tone-${wallet.type.toLowerCase().replace(/\s+/g, "-")}`);
    const titleNode = fragment.querySelector(".entry-title");
    titleNode.innerHTML = "";
    const titleRow = document.createElement("span");
    titleRow.className = "wallet-title-row";
    const titleText = document.createElement("span");
    titleText.className = "wallet-title-text";
    titleText.textContent = wallet.name;
    const renameButton = document.createElement("button");
    renameButton.type = "button";
    renameButton.className = "wallet-rename-button";
    renameButton.setAttribute("aria-label", `Rename ${wallet.name}`);
    renameButton.textContent = "";
    titleRow.append(titleText);
    titleNode.appendChild(titleRow);
    const walletMeta = fragment.querySelector(".entry-meta");
    const typeLabel = wallet.isPrimary
      ? "Default wallet"
      : (wallet.type === "Custom" ? "Custom wallet" : wallet.type);
    if (wallet.type === "Custom" || wallet.isPrimary || typeLabel.toLowerCase() !== wallet.name.toLowerCase()) {
      walletMeta.textContent = typeLabel;
    } else {
      walletMeta.remove();
    }
    fragment.querySelector(".entry-amount").textContent = formatCurrency(wallet.amount, state.preferredCurrency);
    if (linkedGoal) {
      const goalBadge = document.createElement("div");
      goalBadge.className = "wallet-goal-badge";
      goalBadge.innerHTML = `${getGoalIconMarkup(linkedGoal.icon)}<span>${linkedGoal.name}</span>`;
      fragment.querySelector(".entry-actions").appendChild(goalBadge);
    }
    const pinButton = document.createElement("button");
    pinButton.type = "button";
    pinButton.className = "wallet-pin-button";
    pinButton.setAttribute("aria-label", wallet.isPinned ? `Unpin ${wallet.name}` : `Pin ${wallet.name}`);
    pinButton.classList.toggle("is-pinned", Boolean(wallet.isPinned));
    const defaultButton = document.createElement("button");
    defaultButton.type = "button";
    defaultButton.className = "wallet-default-button";
    defaultButton.textContent = wallet.isPrimary ? "Default" : "Set default";
    defaultButton.disabled = Boolean(linkedGoal);
    defaultButton.setAttribute("aria-label", linkedGoal ? `${wallet.name} is reserved for ${linkedGoal.name}` : (wallet.isPrimary ? `${wallet.name} is the default expenses wallet` : `Make ${wallet.name} the default expenses wallet`));
    defaultButton.classList.toggle("is-default", Boolean(wallet.isPrimary));
    const defaultArea = document.createElement("div");
    defaultArea.className = "wallet-default-area";
    defaultArea.appendChild(defaultButton);
    const actionRail = document.createElement("div");
    actionRail.className = "wallet-action-rail";
    const miniActions = fragment.querySelector(".mini-actions");
    actionRail.append(renameButton, pinButton, ...miniActions.querySelectorAll("button"));
    miniActions.remove();
    card.append(defaultArea, actionRail);
    elements.walletList.appendChild(fragment);
  });
  if (promotingWalletId) {
    window.setTimeout(() => {
      const promotedCard = elements.walletList.querySelector(`[data-asset-id="${promotingWalletId}"]`);
      promotedCard?.classList.remove("is-promoting");
      promotingWalletId = "";
    }, 620);
  }
}

function renderCreditAccounts() {
  elements.creditAccountList.innerHTML = "";
  const accounts = Array.isArray(state.creditAccounts) ? state.creditAccounts : [];
  if (!accounts.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No credit cards saved yet. Add a card before tracking installments.";
    elements.creditAccountList.appendChild(empty);
    return;
  }
  accounts.forEach((account) => {
    {
      const card = document.createElement("article");
      const amountDue = roundCurrency(account.amountDue || 0);
      const limit = roundCurrency(account.limit || 0);
      const isOverLimit = amountDue > limit;
      const utilization = limit ? Math.min(100, Math.max(0, Math.round((amountDue / limit) * 100))) : 0;
      const available = Math.max(0, roundCurrency(limit - amountDue));
      const dueInDays = account.dueDate ? daysUntil(account.dueDate) : Number.POSITIVE_INFINITY;
      const usageTone = isOverLimit || utilization >= 85 ? "danger" : (utilization >= 60 ? "warn" : "safe");
      const dueTone = dueInDays <= 2 ? "danger" : (dueInDays <= 5 ? "warn" : "safe");
      const dueLabel = account.dueDate
        ? (dueInDays < 0 ? `Past due · ${formatDateShort(account.dueDate)}` : `Due ${formatDateShort(account.dueDate)}`)
        : "No due date";
      const statementLabel = account.statementDate ? `Statement ${formatDateShort(account.statementDate)}` : "";
      const subtitle = [account.type || "Credit card", statementLabel].filter(Boolean).join(" · ");
      const initial = (account.name || "?").trim().charAt(0).toUpperCase() || "?";
      card.className = `wallet-item credit-account-item credit-usage-${usageTone} credit-due-${dueTone}${isOverLimit ? " is-over-limit" : ""}`;
      card.dataset.assetId = account.id;
      card.style.setProperty("--credit-card-color", account.color || "#7ba6ff");
      card.innerHTML = `
        <div class="credit-account-shell">
          <div class="credit-account-top">
            <div class="credit-account-badge" aria-hidden="true">${escapeHtml(initial)}</div>
            <div class="credit-account-heading">
              <p class="credit-account-name">${escapeHtml(account.name)}</p>
              <p class="credit-account-subtitle">${escapeHtml(subtitle)}</p>
            </div>
            <div class="credit-account-actions">
              <button class="mini-button edit-asset" type="button">Edit</button>
              <button class="mini-button danger delete-asset" type="button">Remove</button>
            </div>
          </div>
          ${isOverLimit ? `
            <div class="credit-account-alert">
              <strong>Over credit limit</strong>
              <span>Pay as soon as possible to help avoid interest or surcharge fees. Contact your bank for full details.</span>
            </div>
          ` : ""}
          <div class="credit-account-divider"></div>
          <div class="credit-account-balance-row">
            <div class="credit-account-balance-main">
              <span class="credit-account-label">Amount Owed</span>
              <strong class="credit-account-owed">${escapeHtml(formatCurrency(amountDue, state.preferredCurrency))}</strong>
            </div>
            <div class="credit-account-balance-side">
              <strong class="credit-account-limit">${escapeHtml(formatCurrency(limit, state.preferredCurrency))}</strong>
              <span class="credit-account-side-label">credit limit</span>
            </div>
          </div>
          <div class="credit-account-progress" aria-label="${utilization}% used">
            <span class="credit-account-progress-fill" style="width:${utilization}%"></span>
          </div>
          <div class="credit-account-summary-row">
            <span class="credit-account-used">${utilization}% used</span>
            <span class="credit-account-available">${escapeHtml(formatCurrency(available, state.preferredCurrency))} available</span>
          </div>
          <div class="credit-account-due-row">
            <span class="credit-account-due-copy ${dueTone === "danger" ? "is-danger" : dueTone === "warn" ? "is-warn" : ""}">${escapeHtml(dueLabel)}</span>
            ${isOverLimit ? `<span class="credit-account-limit-warning">Over limit by ${escapeHtml(formatCurrency(roundCurrency(amountDue - limit), state.preferredCurrency))}</span>` : ""}
          </div>
        </div>
      `;
      elements.creditAccountList.appendChild(card);
      return;
    }
    const fragment = elements.assetTemplate.content.cloneNode(true);
    const card = fragment.querySelector(".wallet-item");
    card.dataset.assetId = account.id;
    card.classList.add("credit-account-item");
    card.style.setProperty("--credit-card-color", account.color || "#7ba6ff");
    const skinUrl = account.skinUrl || getCreditCardSkinUrl(account.name, account.type, account.customType);
    if (skinUrl) {
      card.classList.add("has-card-skin");
      card.style.setProperty("--credit-card-skin", `url("${skinUrl}")`);
    }
    const utilization = account.limit ? Math.min(100, Math.round(((account.amountDue || 0) / account.limit) * 100)) : 0;
    fragment.querySelector(".entry-title").textContent = account.name;
    fragment.querySelector(".entry-meta").textContent = [
      account.type || "Credit card",
      account.statementDate ? `Statement ${formatDate(account.statementDate)}` : "",
      account.dueDate ? `Due ${formatDate(account.dueDate)}` : "",
      `${utilization}% utilization`,
    ].filter(Boolean).join(" · ");
    fragment.querySelector(".entry-amount").textContent = `${formatCurrency(account.amountDue || 0, state.preferredCurrency)} due`;
    elements.creditAccountList.appendChild(fragment);
  });
}

function renderSubscriptions() {
  elements.subscriptionList.innerHTML = "";
  if (!state.subscriptions.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No subscriptions saved yet.";
    elements.subscriptionList.appendChild(empty);
    return;
  }
  [...state.subscriptions]
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .forEach((item) => {
      const fragment = elements.assetTemplate.content.cloneNode(true);
      const card = fragment.querySelector(".wallet-item");
      card.dataset.assetId = item.id;
      card.classList.add("subscription-item");
      const remainingDays = daysUntil(item.dueDate);
      const statusClass = remainingDays <= 2 ? "danger" : (remainingDays <= 7 ? "warn" : "safe");
      card.classList.add(`due-${statusClass}`);
      const wallet = state.wallets.find((entry) => entry.id === item.walletId);
      fragment.querySelector(".entry-title").textContent = item.name;
      fragment.querySelector(".entry-meta").textContent = [
        `Due ${formatDate(item.dueDate)}`,
        `${Math.max(0, remainingDays)} day${remainingDays === 1 ? "" : "s"} left`,
        wallet ? `Wallet: ${wallet.name}` : "No wallet selected",
        item.cycle || "monthly",
      ].join(" · ");
      fragment.querySelector(".entry-amount").textContent = formatCurrency(item.amount, state.preferredCurrency);
      const paidButton = document.createElement("button");
      paidButton.type = "button";
      paidButton.className = "mini-button paid-asset";
      paidButton.textContent = "Paid";
      fragment.querySelector(".mini-actions").prepend(paidButton);
      elements.subscriptionList.appendChild(fragment);
    });
}

function renderCreditCards() {
  elements.creditList.innerHTML = "";
  if (!state.creditCards.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No debts or installment plans tracked yet.";
    elements.creditList.appendChild(empty);
    return;
  }
  [...state.creditCards]
    .sort((a, b) => new Date(a.lastDueDate || "2999-12-31") - new Date(b.lastDueDate || "2999-12-31"))
    .forEach((credit) => {
      {
        const total = credit.totalTransaction || credit.leftToPay || 0;
        const paidPercent = total ? Math.max(0, Math.min(100, Math.round(((total - credit.leftToPay) / total) * 100))) : 0;
        const monthlyPayment = roundCurrency(credit.monthlyPayment || 0);
        const monthsLeft = monthlyPayment > 0 ? Math.max(0, Math.ceil((credit.leftToPay || 0) / monthlyPayment)) : 0;
        const dueInDays = credit.lastDueDate ? daysUntil(credit.lastDueDate) : Number.POSITIVE_INFINITY;
        const dueTone = dueInDays <= 2 ? "danger" : (dueInDays <= 5 ? "warn" : "safe");
        const progressTone = paidPercent >= 80 ? "safe" : (paidPercent >= 40 ? "warn" : "danger");
        const linkedAccount = state.creditAccounts?.find((account) => account.id === credit.creditAccountId);
        const linkedCardName = linkedAccount?.name || credit.cardUsed || "Credit card";
        const card = document.createElement("article");
        card.className = `wallet-item credit-card-item installment-card installment-progress-${progressTone} installment-due-${dueTone}`;
        card.dataset.assetId = credit.id;
        card.innerHTML = `
          <div class="credit-account-shell installment-shell">
            <div class="credit-account-top installment-top">
              <div class="credit-account-badge installment-badge" aria-hidden="true">${escapeHtml((linkedCardName || "?").trim().charAt(0).toUpperCase() || "?")}</div>
              <div class="credit-account-heading installment-heading">
                <p class="credit-account-name installment-name">${escapeHtml(credit.itemName)}</p>
                <p class="credit-account-subtitle installment-subtitle">${escapeHtml(linkedCardName)}${credit.storeName ? ` · Store: ${escapeHtml(credit.storeName)}` : ""}</p>
              </div>
              <div class="credit-account-actions installment-actions">
                <button class="mini-button edit-asset" type="button">Edit</button>
                <button class="mini-button danger delete-asset" type="button">Remove</button>
              </div>
            </div>
            <div class="credit-account-divider"></div>
            <div class="credit-account-balance-row installment-balance-row">
              <div class="credit-account-balance-main">
                <span class="credit-account-label">Amount left</span>
                <strong class="credit-account-owed">${escapeHtml(formatCurrency(credit.leftToPay, state.preferredCurrency))}</strong>
              </div>
              <div class="credit-account-balance-side installment-side">
                <strong class="credit-account-limit">${escapeHtml(formatCurrency(monthlyPayment, state.preferredCurrency))}</strong>
                <span class="credit-account-side-label">monthly payment</span>
              </div>
            </div>
            <div class="credit-account-progress installment-progress" aria-label="${paidPercent}% paid">
              <span class="credit-account-progress-fill" style="width:${paidPercent}%"></span>
            </div>
            <div class="credit-account-summary-row installment-summary-row">
              <span class="credit-account-used">${monthsLeft} out of ${credit.installmentMonths || 0} months left</span>
              <span class="credit-account-available">${paidPercent}% paid</span>
            </div>
            <div class="credit-account-due-row installment-due-row">
              <span class="credit-account-due-copy ${dueTone === "danger" ? "is-danger" : dueTone === "warn" ? "is-warn" : ""}">${credit.lastDueDate ? escapeHtml(`Next due ${formatDateShort(credit.lastDueDate)}`) : "No due date"}</span>
              <span class="credit-account-limit-warning installment-card-link">Linked card: ${escapeHtml(linkedCardName)}</span>
            </div>
            <div class="installment-meta-row">
              <span>${escapeHtml(credit.interestInfo || "0% or no interest added.")}</span>
              ${credit.bnpl ? `<span>BNPL delay ${credit.bnplDelay || 0} month(s)</span>` : ""}
              ${credit.purchaseDate ? `<span>Purchased ${escapeHtml(formatDateShort(credit.purchaseDate))}</span>` : ""}
            </div>
          </div>
        `;
        elements.creditList.appendChild(card);
        return;
      }
      const fragment = elements.assetTemplate.content.cloneNode(true);
      const card = fragment.querySelector(".wallet-item");
      card.dataset.assetId = credit.id;
      card.classList.add("credit-card-item");
      fragment.querySelector(".entry-title").textContent = credit.itemName;
      fragment.querySelector(".entry-meta").textContent = [
        credit.cardUsed,
        credit.installmentMonths ? `${credit.installmentMonths} months installment` : "",
        `Monthly ${formatCurrency(credit.monthlyPayment, state.preferredCurrency)}`,
        credit.lastDueDate ? `Last due ${formatDate(credit.lastDueDate)}` : "",
        credit.interestInfo || "",
      ].filter(Boolean).join(" · ");
      fragment.querySelector(".entry-amount").textContent = `${formatCurrency(credit.leftToPay, state.preferredCurrency)} left`;
      elements.creditList.appendChild(fragment);
    });
}

function renderCreditCardsV2() {
  elements.creditList.innerHTML = "";
  if (!state.creditCards.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No debts or installment plans tracked yet.";
    elements.creditList.appendChild(empty);
    return;
  }
  [...state.creditCards]
    .sort((a, b) => new Date(a.lastDueDate || "2999-12-31") - new Date(b.lastDueDate || "2999-12-31"))
    .forEach((credit) => {
      const fragment = elements.assetTemplate.content.cloneNode(true);
      const card = fragment.querySelector(".wallet-item");
      card.dataset.assetId = credit.id;
      card.classList.add("credit-card-item");
      const total = credit.totalTransaction || credit.leftToPay || 0;
      const paidPercent = total ? Math.max(0, Math.min(100, Math.round(((total - credit.leftToPay) / total) * 100))) : 0;
      fragment.querySelector(".entry-title").textContent = credit.itemName;
      fragment.querySelector(".entry-meta").textContent = [
        credit.cardUsed,
        credit.storeName ? `Store: ${credit.storeName}` : "",
        credit.installmentMonths ? `${credit.installmentMonths} months installment` : "",
        `Monthly ${formatCurrency(credit.monthlyPayment, state.preferredCurrency)}`,
        credit.lastDueDate ? `Next due ${formatDate(credit.lastDueDate)}` : "",
        credit.bnpl ? `BNPL delay ${credit.bnplDelay || 0} month(s)` : "",
        credit.interestInfo || "",
      ].filter(Boolean).join(" · ");
      fragment.querySelector(".entry-amount").textContent = `${formatCurrency(credit.leftToPay, state.preferredCurrency)} left`;
      const gauge = document.createElement("div");
      gauge.className = "debt-gauge";
      gauge.innerHTML = `<span style="width:${paidPercent}%"></span><small>${paidPercent}% paid</small>`;
      fragment.querySelector(".entry-actions").prepend(gauge);
      elements.creditList.appendChild(fragment);
    });
}

function renderPaydayCountdown() {
  if (!state.paydayDate) {
    elements.paydayCountdown.textContent = "No payday set";
    elements.paydayDateLabel.textContent = "-";
    elements.paydayToggle.textContent = "Add now";
    return;
  }
  const today = new Date(toIsoDate(new Date()));
  const payday = new Date(state.paydayDate);
  let diffDays = Math.ceil((payday - today) / 86400000);
  if (diffDays < 0) {
    diffDays = 0;
  }
  elements.paydayCountdown.textContent = `${diffDays} day${diffDays === 1 ? "" : "s"} until payday`;
  elements.paydayDateLabel.textContent = formatDate(state.paydayDate);
  elements.paydayToggle.textContent = "Edit";
  elements.paydayForm.classList.add("is-hidden");
}

function getCalendarMonthBase() {
  const value = state.calendarViewMonth || toIsoDate(new Date()).slice(0, 7);
  const parsed = new Date(`${value}-01T00:00:00`);
  return Number.isNaN(parsed.getTime()) ? new Date(`${toIsoDate(new Date()).slice(0, 7)}-01T00:00:00`) : parsed;
}

function moveCalendarMonth(delta) {
  const base = getCalendarMonthBase();
  base.setMonth(base.getMonth() + delta);
  state.calendarViewMonth = toIsoDate(base).slice(0, 7);
  persistState();
  renderAll();
}

function getCalendarEntriesForDate(date) {
  return (state.calendarEntries || [])
    .filter((entry) => entry.date === date || entry.dueDate === date)
    .sort((a, b) => `${a.date} ${a.time || "23:59"}`.localeCompare(`${b.date} ${b.time || "23:59"}`));
}

function renderReminderCalendar() {
  if (!elements.calendarGrid) return;
  const base = getCalendarMonthBase();
  elements.calendarMonthLabel.textContent = new Intl.DateTimeFormat("en-PH", {
    month: "long",
    year: "numeric",
  }).format(base);
  const monthStart = new Date(base.getFullYear(), base.getMonth(), 1);
  const monthEnd = new Date(base.getFullYear(), base.getMonth() + 1, 0);
  const gridStart = new Date(monthStart);
  gridStart.setDate(gridStart.getDate() - gridStart.getDay());
  const todayIso = toIsoDate(new Date());
  const tiles = [];
  for (let index = 0; index < 42; index += 1) {
    const date = new Date(gridStart);
    date.setDate(gridStart.getDate() + index);
    const iso = toIsoDate(date);
    const entries = getCalendarEntriesForDate(iso);
    const inMonth = date.getMonth() === base.getMonth();
    const isToday = iso === todayIso;
    const blocked = entries.some((entry) => entry.isBlocked);
    const dueCount = entries.filter((entry) => entry.dueDate === iso).length;
    const noteCount = entries.length;
    tiles.push(`
      <button type="button" class="calendar-tile ${inMonth ? "" : "is-muted"} ${isToday ? "is-today" : ""} ${blocked ? "is-blocked" : ""}" data-calendar-date="${iso}">
        <span class="calendar-day">${date.getDate()}</span>
        <span class="calendar-badges">
          ${blocked ? '<span class="calendar-pill blocked">Blocked</span>' : ""}
          ${dueCount ? `<span class="calendar-pill due">${dueCount} due</span>` : ""}
          ${noteCount ? `<span class="calendar-pill">${noteCount} note${noteCount === 1 ? "" : "s"}</span>` : ""}
        </span>
      </button>
    `);
  }
  elements.calendarGrid.innerHTML = tiles.join("");
}

function renderReminderSummary() {
  if (!elements.calendarSummaryList) return;
  const todayIso = toIsoDate(new Date());
  const upcoming = [...(state.calendarEntries || [])]
    .filter((entry) => (entry.date || entry.dueDate) >= todayIso)
    .sort((a, b) => `${a.date || ""} ${a.time || "23:59"}`.localeCompare(`${b.date || ""} ${b.time || "23:59"}`))
    .slice(0, 8);
  if (!upcoming.length) {
    elements.calendarSummaryList.innerHTML = '<div class="empty-state">No scheduled notes yet. Tap a day on the calendar to add one.</div>';
    return;
  }
  elements.calendarSummaryList.innerHTML = upcoming.map((entry) => `
    <article class="calendar-summary-item ${entry.isBlocked ? "is-blocked" : ""}">
      <div>
        <strong>${escapeHtml(entry.title || "Calendar note")}</strong>
        <p>${escapeHtml(formatDate(entry.date))}${entry.time ? ` · ${escapeHtml(entry.time)}` : ""}${entry.dueDate ? ` · Due ${escapeHtml(formatDate(entry.dueDate))}` : ""}</p>
      </div>
      <button type="button" class="mini-button" data-calendar-open-date="${entry.date}" data-calendar-edit-id="${entry.id}">Open</button>
    </article>
  `).join("");
}

function openCalendarEventModal(date = toIsoDate(new Date()), eventId = "") {
  const entry = eventId ? state.calendarEntries.find((item) => item.id === eventId) : null;
  calendarEventModalState = { eventId, date: entry?.date || date };
  elements.calendarEventDate.value = entry?.date || date;
  elements.calendarEventTitleInput.value = entry?.title || "";
  elements.calendarEventNote.value = entry?.note || "";
  elements.calendarEventTime.value = entry?.time || "";
  elements.calendarEventDueDate.value = entry?.dueDate || "";
  elements.calendarEventReminderToggle.checked = Boolean(entry?.reminderEnabled);
  elements.calendarEventBlockToggle.checked = Boolean(entry?.isBlocked);
  renderCalendarEventList(elements.calendarEventDate.value);
  openOverlay(elements.calendarEventModal);
  elements.calendarEventTitleInput.focus();
}

function closeCalendarEventModal() {
  calendarEventModalState = { eventId: "", date: "" };
  closeOverlay(elements.calendarEventModal);
}

function handleCalendarGridClick(event) {
  const tile = event.target.closest("[data-calendar-date]");
  if (!tile) return;
  openCalendarEventModal(tile.dataset.calendarDate);
}

function handleCalendarEventModalBackdrop(event) {
  if (event.target.closest("[data-close-calendar-event-modal='true']")) {
    closeCalendarEventModal();
  }
}

function renderCalendarEventList(date) {
  const entries = getCalendarEntriesForDate(date);
  if (!entries.length) {
    elements.calendarEventList.innerHTML = '<div class="empty-state">No entries for this date yet.</div>';
    return;
  }
  elements.calendarEventList.innerHTML = entries.map((entry) => `
    <article class="calendar-event-item ${entry.isBlocked ? "is-blocked" : ""}">
      <div>
        <strong>${escapeHtml(entry.title || "Calendar note")}</strong>
        <p>${entry.time ? `${escapeHtml(entry.time)} · ` : ""}${entry.dueDate ? `Due ${escapeHtml(formatDate(entry.dueDate))} · ` : ""}${entry.reminderEnabled ? "Reminder on" : "No reminder"}${entry.isBlocked ? " · Blocked day" : ""}</p>
      </div>
      <div class="mini-actions">
        <button type="button" class="mini-button" data-calendar-edit-id="${entry.id}">Edit</button>
        <button type="button" class="mini-button danger" data-calendar-delete-id="${entry.id}">Delete</button>
      </div>
    </article>
  `).join("");
}

function handleCalendarEventSave(event) {
  event.preventDefault();
  const date = elements.calendarEventDate.value || calendarEventModalState.date || toIsoDate(new Date());
  const title = elements.calendarEventTitleInput.value.trim() || "Calendar note";
  const payload = {
    date,
    title,
    note: elements.calendarEventNote.value.trim(),
    time: elements.calendarEventTime.value || "",
    dueDate: elements.calendarEventDueDate.value || "",
    reminderEnabled: Boolean(elements.calendarEventReminderToggle.checked),
    isBlocked: Boolean(elements.calendarEventBlockToggle.checked),
    lastTriggeredOn: "",
  };
  state.calendarEntries = Array.isArray(state.calendarEntries) ? state.calendarEntries : [];
  const existing = calendarEventModalState.eventId
    ? state.calendarEntries.find((item) => item.id === calendarEventModalState.eventId)
    : null;
  if (existing) {
    Object.assign(existing, payload);
  } else {
    state.calendarEntries.push({ id: crypto.randomUUID(), ...payload });
  }
  persistState();
  renderCalendarEventList(date);
  renderAll();
  showToast("Calendar entry saved.");
}

function handleCalendarEventListClick(event) {
  const editButton = event.target.closest("[data-calendar-edit-id]");
  if (editButton) {
    openCalendarEventModal(calendarEventModalState.date || toIsoDate(new Date()), editButton.dataset.calendarEditId);
    return;
  }
  const deleteButton = event.target.closest("[data-calendar-delete-id]");
  if (deleteButton) {
    const entry = state.calendarEntries.find((item) => item.id === deleteButton.dataset.calendarDeleteId);
    if (!entry) return;
    const confirmed = window.confirm(`Delete "${entry.title}" from the calendar?`);
    if (!confirmed) return;
    state.calendarEntries = state.calendarEntries.filter((item) => item.id !== entry.id);
    persistState();
    renderCalendarEventList(calendarEventModalState.date || entry.date);
    renderAll();
    showToast("Calendar entry removed.");
    return;
  }
  const openButton = event.target.closest("[data-calendar-open-date]");
  if (openButton) {
    state.calendarViewMonth = (openButton.dataset.calendarOpenDate || toIsoDate(new Date())).slice(0, 7);
    persistState();
    openCalendarEventModal(openButton.dataset.calendarOpenDate, openButton.dataset.calendarEditId || "");
    renderAll();
  }
}

function renderWalletActivity() {
  const recent = [...state.entries]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 12);
  const incomes = recent.filter((entry) => entry.type === "income").slice(0, incomeActivityLimit);
  const expenses = recent.filter((entry) => entry.type === "expense").slice(0, expenseActivityLimit);
  renderActivityList(elements.recentIncomeList, incomes, "income");
  renderActivityList(elements.recentExpenseList, expenses, "expense");
  elements.incomeSeeMore.style.display = recent.filter((entry) => entry.type === "income").length > incomes.length ? "inline-flex" : "none";
  elements.expenseSeeMore.style.display = recent.filter((entry) => entry.type === "expense").length > expenses.length ? "inline-flex" : "none";
}

function renderActivityList(container, entries, type) {
  container.innerHTML = "";
  if (!entries.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = type === "income" ? "No income entries yet." : "No expense entries yet.";
    container.appendChild(empty);
    return;
  }
  entries.forEach((entry) => {
    const item = document.createElement("article");
    item.className = "activity-item";
    const icon = getEntryIconMeta(entry);
    const convertedAmount = convertCurrency(entry.amount, entry.currency, state.preferredCurrency);
    item.innerHTML = `
      <div class="activity-icon ${icon.className}">${icon.label}</div>
      <div class="activity-copy">
        <p class="activity-title">${entry.category}</p>
        <p class="activity-date">${formatDateShort(entry.date)}</p>
      </div>
      <div class="activity-amount ${type}">${formatCurrency(convertedAmount, state.preferredCurrency)}</div>
    `;
    container.appendChild(item);
  });
}

function getEntryIconMeta(entry) {
  const key = `${entry.category} ${entry.note || ""}`.toLowerCase();
  if (key.includes("netflix")) return { className: "netflix", label: "N" };
  if (key.includes("spotify")) return { className: "spotify", label: "S" };
  if (key.includes("youtube")) return { className: "youtube", label: "Y" };
  if (key.includes("grab")) return { className: "grab", label: "G" };
  if (key.includes("shopee")) return { className: "shopee", label: "S" };
  if (key.includes("globe")) return { className: "globe", label: "G" };
  if (key.includes("internet") || key.includes("converge")) return { className: "internet", label: "Wi" };
  return { className: "custom", label: shorten(entry.category, 2).toUpperCase() };
}

function renderInsurance() {
  elements.insuranceList.innerHTML = "";
  const liquid = state.wallets.reduce((sum, wallet) => sum + wallet.amount, 0);
  const insuranceTotal = state.insuranceAssets.reduce((sum, asset) => sum + asset.amount, 0);
  const total = state.includeInsuranceInNetWorth ? liquid + insuranceTotal : liquid;
  elements.liquidTotal.textContent = `Liquid assets: ${formatCurrency(liquid, state.preferredCurrency)}`;
  elements.netWorthTotal.textContent = formatCurrency(total, state.preferredCurrency);
  if (!state.insuranceAssets.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No insurance assets added yet.";
    elements.insuranceList.appendChild(empty);
    return;
  }
  state.insuranceAssets.forEach((asset) => {
    const fragment = elements.assetTemplate.content.cloneNode(true);
    const card = fragment.querySelector(".wallet-item");
    card.dataset.assetId = asset.id;
    fragment.querySelector(".entry-title").textContent = asset.name;
    fragment.querySelector(".entry-meta").textContent = [
      "Non-liquid asset",
      asset.termMonths ? `${asset.termMonths} month term` : "",
      asset.existingMonths ? `${asset.existingMonths} months active` : "",
      asset.dueDate ? `Due ${asset.dueDate}` : "",
      asset.reminderNote || "",
    ].filter(Boolean).join(" · ");
    fragment.querySelector(".entry-amount").textContent = formatCurrency(asset.amount, state.preferredCurrency);
    elements.insuranceList.appendChild(fragment);
  });
}

function buildTips() {
  const summary = calculateMonthlySummary();
  const spendByBook = getBookSpendBreakdown();
  const topBook = spendByBook[0];
  const liquidCash = state.wallets.reduce((sum, wallet) => sum + wallet.amount, 0);
  const upcomingSubscriptions = state.subscriptions
    .filter((item) => daysUntil(item.dueDate) <= 7)
    .sort((a, b) => daysUntil(a.dueDate) - daysUntil(b.dueDate));
  const creditDue = state.creditCards.reduce((sum, card) => sum + (Number(card.leftToPay) || 0), 0);
  const underfundedGoal = state.goals.find((goal) => {
    if (!goal.walletId) return false;
    const wallet = state.wallets.find((item) => item.id === goal.walletId);
    return wallet && wallet.amount < goal.saved;
  });
  const tips = [];
  if (summary.budgetTotal !== null && summary.remainingBudget < 0) {
    tips.push("You are over budget this month. Review your biggest spending book before adding new flexible expenses.");
  } else if (summary.budgetTotal !== null && summary.remainingBudget < summary.budgetTotal * 0.25) {
    tips.push("You have less than 25% of your current budget left. Slow discretionary spending for the rest of the month.");
  } else {
    tips.push("Your budget is still healthy. Keep logging expenses daily so your view stays accurate.");
  }
  if (topBook) {
    tips.push(`${topBook.label} is your biggest spending book this month. Audit the last few transactions there.`);
  }
  if (upcomingSubscriptions.length) {
    const nearest = upcomingSubscriptions[0];
    tips.push(`${nearest.name} is due in ${Math.max(0, daysUntil(nearest.dueDate))} day(s). Keep the payment wallet funded before pressing Paid.`);
  } else if (state.subscriptions.length) {
    tips.push("No subscriptions are due this week. Nice window to move a small amount toward savings.");
  }
  if (creditDue > 0) {
    tips.push(`Tracked credit card/installment balance is ${formatCurrency(creditDue, state.preferredCurrency)}. Avoid adding new debt until the next due item is covered.`);
  }
  if (underfundedGoal) {
    tips.push(`${underfundedGoal.name} is linked to a wallet below its saved amount. Top it up or adjust the goal so the tracker stays honest.`);
  } else if (state.goals.length) {
    tips.push("Your goals are active. Treat goal wallets like locked jars, not emergency snack money.");
  }
  if (state.wallets.length) {
    tips.push(`Your total liquid cash is ${formatCurrency(liquidCash, state.preferredCurrency)}. Keep at least one non-goal wallet ready for expenses.`);
  }
  tips.push("Before a big purchase, wait 24 hours and log the reason. If it still looks useful tomorrow, it probably earned its place.");
  return tips.slice(0, 5);
}

function calculateMonthlySummary(book = state.activeBook) {
  const entries = getEntriesForBook(book).filter(isCurrentMonthEntry);
  const spent = entries
    .filter((entry) => (entry.type === "expense" || entry.meta?.affectsSpendOnly) && !entry.meta?.affectsIncomeOnly)
    .reduce((sum, entry) => {
      const converted = convertCurrency(entry.amount, entry.currency, state.preferredCurrency);
      if (entry.meta?.affectsSpendOnly && entry.meta.direction === "subtract") {
        return sum - converted;
      }
      return entry.type === "expense" ? sum + converted : sum;
    }, 0);
  const income = entries
    .filter((entry) => (entry.type === "income" || entry.meta?.affectsIncomeOnly) && !entry.meta?.affectsSpendOnly)
    .reduce((sum, entry) => {
      const converted = convertCurrency(entry.amount, entry.currency, state.preferredCurrency);
      if (entry.meta?.affectsIncomeOnly && entry.meta.direction === "subtract") {
        return sum - converted;
      }
      return sum + converted;
    }, 0);
  const budgetTotal = getBudgetForBook(book);
  const remainingBudget = budgetTotal === null ? null : budgetTotal - spent;
  return {
    spent: roundCurrency(spent),
    income: roundCurrency(income),
    budgetTotal: budgetTotal === null ? null : roundCurrency(budgetTotal),
    remainingBudget: remainingBudget === null ? null : roundCurrency(remainingBudget),
  };
}

function getBudgetForBook(book = state.activeBook) {
  if (!book) return null;
  return typeof state.bookBudgets[book] === "number" ? state.bookBudgets[book] : null;
}

function getBookSpendBreakdown() {
  return state.books
    .map((book) => ({
      label: book,
      value: roundCurrency(
        state.entries
          .filter((entry) => entry.book === book && (entry.type === "expense" || entry.meta?.affectsSpendOnly) && isEntryInStatsRange(entry))
          .reduce((sum, entry) => {
            const converted = convertCurrency(entry.amount, entry.currency, state.preferredCurrency);
            if (entry.meta?.affectsSpendOnly && entry.meta.direction === "subtract") {
              return sum - converted;
            }
            return entry.type === "expense" ? sum + converted : sum;
          }, 0)
      ),
    }))
    .filter((item) => item.value > 0)
    .sort((a, b) => b.value - a.value);
}

function isEntryInStatsRange(entry) {
  if (!state.statsDateFrom && !state.statsDateTo) return isCurrentMonthEntry(entry);
  const date = new Date(entry.date);
  if (state.statsDateFrom && date < new Date(`${state.statsDateFrom}T00:00:00`)) return false;
  if (state.statsDateTo && date > new Date(`${state.statsDateTo}T23:59:59`)) return false;
  return true;
}

function isCurrentMonthEntry(entry) {
  const now = new Date();
  const date = new Date(entry.date);
  return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
}

function getEntriesForActiveBook() {
  return getEntriesForBook(state.activeBook);
}

function getEntriesForBook(book) {
  return book
    ? state.entries.filter((entry) => entry.book === book)
    : [];
}

function convertCurrency(amount, fromCurrency, toCurrency) {
  if (fromCurrency === toCurrency) return roundCurrency(amount);
  const fromRate = state.exchangeRates[fromCurrency];
  const toRate = state.exchangeRates[toCurrency];
  if (!fromRate || !toRate) return roundCurrency(amount);
  const amountInPhp = amount * fromRate;
  return roundCurrency(amountInPhp / toRate);
}

function formatEntryAmount(entry) {
  const primary = formatCurrency(entry.amount, entry.currency);
  if (entry.currency === state.preferredCurrency) return primary;
  return `${primary} (${formatCurrency(convertCurrency(entry.amount, entry.currency, state.preferredCurrency), state.preferredCurrency)})`;
}

function buildEntryMeta(entry) {
  const parts = [entry.type, formatDate(entry.date), entry.note];
  if (entry.creditAccountName) parts.push(`Card: ${entry.creditAccountName}`);
  if (entry.walletName) parts.push(`Wallet: ${entry.walletName}`);
  if (entry.items?.length) parts.push(`${entry.items.length} receipt items`);
  return parts.join(" · ");
}

function exportStateAsCsv() {
  const header = [
    "id","date","type","book","category","amount","currency","amount_in_preferred_currency","preferred_currency","merchant","items","note"
  ];
  const rows = state.entries.map((entry) => [
    entry.id,
    entry.date,
    entry.type,
    entry.book,
    entry.category,
    entry.amount,
    entry.currency,
    convertCurrency(entry.amount, entry.currency, state.preferredCurrency),
    state.preferredCurrency,
    entry.merchant || "",
    (entry.items || []).map((item) => `${item.name}${item.price ? ` (${item.price})` : ""}`).join("; "),
    entry.note,
  ]);
  const csv = [header, ...rows].map((row) => row.map(escapeCsv).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `earnest-logbook-${toIsoDate(new Date())}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function exportWalletsAsCsv() {
  const filename = sanitizeBackupFilename(elements.backupFileName.value.trim() || `earnest-full-backup-${toIsoDate(new Date())}`);
  const header = ["section", "payload_json"];
  const rows = [
    ["app", { version: 2, exportedAt: new Date().toISOString() }],
    ["settings", {
      preferredCurrency: state.preferredCurrency,
      exchangeRates: state.exchangeRates,
      exchangeRatesAsOf: state.exchangeRatesAsOf,
      exchangeRatesSource: state.exchangeRatesSource,
      theme: state.theme,
      language: state.language,
      visibleCurrencies: getVisibleCurrencies(),
      heroPhoto: state.heroPhoto,
      useDefaultWalletForChat: state.useDefaultWalletForChat,
    }],
    ["books", state.books],
    ["bookColors", state.bookColors],
    ["bookBudgets", state.bookBudgets],
    ["entries", state.entries],
    ["wallets", state.wallets],
    ["subscriptions", state.subscriptions],
    ["creditAccounts", state.creditAccounts],
    ["creditCards", state.creditCards],
    ["reminder", state.reminder],
    ["paydayDate", state.paydayDate],
    ["goals", state.goals],
  ].map(([section, payload]) => [section, JSON.stringify(payload)]);
  const csv = [header, ...rows].map((row) => row.map(escapeCsv).join(",")).join("\n");
  downloadTextFile(`${filename}.csv`, csv, "text/csv;charset=utf-8;");
}

function openBackupModal() {
  elements.backupFileName.value = `earnest-full-backup-${toIsoDate(new Date())}`;
  openOverlay(elements.backupModal);
  elements.backupFileName.focus();
  elements.backupFileName.select();
}

function closeBackupModal() {
  closeOverlay(elements.backupModal);
}

function handleBackupModalBackdrop(event) {
  if (event.target.closest("[data-close-backup-modal='true']")) {
    closeBackupModal();
  }
}

function handleBackupDownload(event) {
  event.preventDefault();
  exportWalletsAsCsv();
  closeBackupModal();
}

function sanitizeBackupFilename(value) {
  return String(value || "earnest-full-backup")
    .replace(/\.csv$/i, "")
    .replace(/[<>:"/\\|?*\x00-\x1F]/g, "-")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80) || "earnest-full-backup";
}

function importWalletsFromCsv(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const rows = parseCsv(String(reader.result || ""));
    if (rows[0]?.[0] === "section" && rows[0]?.[1] === "payload_json") {
      pendingImportedState = parseFullBackupRows(rows);
      pendingImportedWallets = pendingImportedState.wallets || [];
      elements.walletImportFile.value = "";
      openWalletImportModal(pendingImportedWallets.length, true);
      return;
    }
    const [, ...dataRows] = rows;
    const imported = dataRows
      .map((row) => ({
        id: row[0] || crypto.randomUUID(),
        name: capitalizeWords(row[1] || "Imported Wallet"),
        type: normalizeWalletType(row[2] || "Custom"),
        amount: roundCurrency(parseFlexibleNumber(row[3] || "0") || 0),
        isPrimary: String(row[4] || "").toLowerCase() === "yes",
      }))
      .filter((wallet) => wallet.name);
    if (!imported.length) {
      addAssistantMessage("No wallet rows were found in that CSV.");
      renderAll();
      return;
    }
    if (imported.some((wallet) => wallet.isPrimary)) {
      let primaryUsed = false;
      imported.forEach((wallet) => {
        if (wallet.isPrimary && !primaryUsed) {
          primaryUsed = true;
        } else {
          wallet.isPrimary = false;
        }
      });
    }
    pendingImportedWallets = imported;
    elements.walletImportFile.value = "";
    if (state.wallets.length) {
      openWalletImportModal(imported.length);
      return;
    }
    applyImportedWallets("replace");
  };
  reader.readAsText(file);
}

function openWalletImportModal(importCount, isFullBackup = false) {
  elements.walletImportCopy.textContent = isFullBackup
    ? `This full Earnest backup includes wallets, income, expenses, books, subscriptions, credit cards, reminders, goals, and settings. Keep current data and merge it, or replace current data before importing?`
    : `This CSV has ${importCount} wallet${importCount === 1 ? "" : "s"}. Keep your current wallets and add these, or remove current wallets before importing?`;
  openOverlay(elements.walletImportModal);
}

function closeWalletImportModal() {
  pendingImportedWallets = [];
  pendingImportedState = null;
  closeOverlay(elements.walletImportModal);
}

function handleWalletImportModalBackdrop(event) {
  if (event.target.closest("[data-close-wallet-import-modal='true']")) {
    closeWalletImportModal();
  }
}

function confirmWalletImport(mode) {
  if (pendingImportedState) {
    applyImportedFullBackup(mode);
  } else {
    applyImportedWallets(mode);
  }
  closeWalletImportModal();
}

function parseFullBackupRows(rows) {
  const imported = {};
  rows.slice(1).forEach((row) => {
    if (!row[0]) return;
    try {
      imported[row[0]] = JSON.parse(row[1] || "null");
    } catch {
      imported[row[0]] = null;
    }
  });
  return {
    books: Array.isArray(imported.books) ? imported.books : [],
    bookColors: imported.bookColors && typeof imported.bookColors === "object" ? imported.bookColors : {},
    bookBudgets: imported.bookBudgets && typeof imported.bookBudgets === "object" ? imported.bookBudgets : {},
    entries: Array.isArray(imported.entries) ? imported.entries : [],
    wallets: normalizeStoredWallets(Array.isArray(imported.wallets) ? imported.wallets : []),
    subscriptions: Array.isArray(imported.subscriptions) ? imported.subscriptions : [],
    creditAccounts: Array.isArray(imported.creditAccounts) ? imported.creditAccounts : [],
    creditCards: Array.isArray(imported.creditCards) ? imported.creditCards : [],
    reminder: imported.reminder || { enabled: false, note: "", time: "20:00", lastTriggeredOn: "" },
    paydayDate: typeof imported.paydayDate === "string" ? imported.paydayDate : "",
    goals: Array.isArray(imported.goals) ? imported.goals : [],
    settings: imported.settings && typeof imported.settings === "object" ? imported.settings : {},
  };
}

function applyImportedFullBackup(mode) {
  const imported = pendingImportedState;
  if (!imported) return;
  if (mode === "replace") {
    state.books = imported.books;
    state.bookColors = imported.bookColors;
    state.bookBudgets = imported.bookBudgets;
    state.entries = imported.entries;
    state.wallets = imported.wallets;
    state.subscriptions = imported.subscriptions;
    state.creditAccounts = imported.creditAccounts;
    state.creditCards = imported.creditCards;
    state.reminder = imported.reminder;
    state.paydayDate = imported.paydayDate;
    state.goals = imported.goals;
  } else {
    state.books = mergeUniqueByValue(state.books, imported.books);
    state.bookColors = { ...state.bookColors, ...imported.bookColors };
    state.bookBudgets = { ...state.bookBudgets, ...imported.bookBudgets };
    state.entries = mergeById(state.entries, imported.entries);
    mergeImportedWallets(imported.wallets);
    state.subscriptions = mergeById(state.subscriptions, imported.subscriptions);
    state.creditAccounts = mergeById(state.creditAccounts, imported.creditAccounts);
    state.creditCards = mergeById(state.creditCards, imported.creditCards);
    state.goals = mergeById(state.goals, imported.goals);
    if (!state.reminder?.enabled && imported.reminder?.enabled) state.reminder = imported.reminder;
    if (!state.paydayDate && imported.paydayDate) state.paydayDate = imported.paydayDate;
  }
  applyImportedSettings(imported.settings);
  pendingImportedState = null;
  pendingImportedWallets = [];
  persistState();
  addAssistantMessage(`${mode === "replace" ? "Replaced current data with" : "Merged"} full Earnest backup from CSV.`);
  renderAll();
}

function mergeUniqueByValue(current, incoming) {
  const set = new Set(current);
  incoming.forEach((item) => {
    if (item && !set.has(item)) {
      current.push(item);
      set.add(item);
    }
  });
  return current;
}

function mergeById(current, incoming) {
  const ids = new Set(current.map((item) => item.id));
  incoming.forEach((item) => {
    if (!item?.id || !ids.has(item.id)) current.push(item);
  });
  return current;
}

function mergeImportedWallets(wallets) {
  wallets.forEach((wallet) => {
    const existing = state.wallets.find((item) => item.name.toLowerCase() === wallet.name.toLowerCase());
    if (existing) {
      existing.type = wallet.type;
      existing.amount = wallet.amount;
      existing.isPrimary = wallet.isPrimary || existing.isPrimary;
      existing.isPinned = existing.isPinned || wallet.isPinned;
    } else {
      state.wallets.push(wallet);
    }
  });
}

function applyImportedSettings(settings) {
  if (!settings) return;
  state.preferredCurrency = settings.preferredCurrency || state.preferredCurrency;
  state.exchangeRates = { ...DEFAULT_RATES, ...(settings.exchangeRates || state.exchangeRates) };
  state.exchangeRatesAsOf = settings.exchangeRatesAsOf || state.exchangeRatesAsOf;
  state.exchangeRatesSource = settings.exchangeRatesSource || state.exchangeRatesSource;
  state.theme = settings.theme || state.theme;
  state.language = settings.language || state.language;
  state.visibleCurrencies = normalizeVisibleCurrencies(settings.visibleCurrencies);
  state.heroPhoto = typeof settings.heroPhoto === "string" ? settings.heroPhoto : state.heroPhoto;
  state.useDefaultWalletForChat = typeof settings.useDefaultWalletForChat === "boolean" ? settings.useDefaultWalletForChat : state.useDefaultWalletForChat;
  applyTheme(state.theme);
}

function applyImportedWallets(mode) {
  if (!pendingImportedWallets.length) return;
  const imported = pendingImportedWallets;
  if (mode === "replace") {
    state.wallets = imported;
  } else {
    mergeImportedWallets(imported);
  }
  persistState();
  pendingImportedWallets = [];
  addAssistantMessage(`${mode === "replace" ? "Replaced current wallets and imported" : "Kept current wallets and imported"} ${imported.length} wallet${imported.length === 1 ? "" : "s"} from CSV.`);
  renderAll();
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let value = "";
  let quoted = false;
  const input = String(text || "");
  for (let index = 0; index < input.length; index += 1) {
    const char = input[index];
    const next = input[index + 1];
    if (char === '"' && quoted && next === '"') {
      value += '"';
      index += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      row.push(value);
      value = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") index += 1;
      row.push(value);
      if (row.some((cell) => cell !== "")) rows.push(row);
      row = [];
      value = "";
    } else {
      value += char;
    }
  }
  row.push(value);
  if (row.some((cell) => cell !== "")) rows.push(row);
  return rows;
}

function downloadTextFile(filename, contents, type) {
  const blob = new Blob([contents], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function escapeCsv(value) {
  const text = String(value ?? "");
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, "\"\"")}"` : text;
}

function handleReceiptScan() {
  if (window.webkit?.messageHandlers?.receiptScanner) {
    window.webkit.messageHandlers.receiptScanner.postMessage({});
    addAssistantMessage("Open the camera, take a receipt photo, and I will pull the line items into your logbook if OCR can read them.");
  } else {
    addAssistantMessage("Receipt scan is available in the iPhone app build. The browser version does not have OCR wired in.");
  }
  renderAll();
}

function handleNativeReceiptScan(payload) {
  if (!payload || !payload.total) {
    addAssistantMessage("I scanned the receipt, but I could not find a usable total.");
    renderAll();
    return;
  }
  const entry = {
    id: crypto.randomUUID(),
    type: "expense",
    amount: roundCurrency(Number(payload.total)),
    currency: payload.currency || state.preferredCurrency,
    book: payload.book || inferBook(payload.merchant || payload.items?.map((item) => item.name).join(" ") || ""),
    category: payload.merchant || "Receipt purchase",
    note: `Receipt scan${payload.merchant ? ` from ${payload.merchant}` : ""}`,
    date: payload.date || toIsoDate(new Date()),
    createdAt: new Date().toISOString(),
    items: Array.isArray(payload.items) ? payload.items : [],
    merchant: payload.merchant || "",
  };
  if (!state.books.includes(entry.book)) state.books.push(entry.book);
  const walletPreparation = prepareExpenseWallet(entry);
  if (!walletPreparation.ok) {
    addAssistantMessage(walletPreparation.message);
    renderAll();
    return;
  }
  state.entries.unshift(entry);
  applyEntryFunding(entry);
  persistState();
  addAssistantMessage(`Receipt logged: ${formatEntryAmount(entry)} for ${entry.category} in ${entry.book}. Deducted from ${entry.walletName}.`);
  renderAll();
}

function openClearDataModal() {
  elements.clearDataMpin.value = "";
  clearClearDataError();
  renderClearDataLockState();
  openOverlay(elements.clearDataModal);
  requestAnimationFrame(() => elements.clearDataMpin.focus());
}

function closeClearDataModal() {
  elements.clearDataMpin.value = "";
  clearClearDataError();
  closeOverlay(elements.clearDataModal);
}

function handleClearDataModalBackdrop(event) {
  if (event.target.closest("[data-close-clear-modal='true']")) {
    closeClearDataModal();
  }
}

function handleClearDataConfirm() {
  const users = getUsers();
  const user = users.find((item) => item.id === activeUserId);
  if (!user) {
    showClearDataError("Log in again before clearing data.");
    return;
  }
  const now = Date.now();
  if (user.clearDataLockedUntil && user.clearDataLockedUntil > now) {
    showClearDataError(`Clear data is locked. Try again in ${formatLockTime(user.clearDataLockedUntil - now)}.`);
    renderClearDataLockState(user);
    return;
  }
  const mpin = elements.clearDataMpin.value.trim();
  if (!/^\d{4}$/.test(mpin)) {
    showClearDataError("Enter your 4-digit MPIN.");
    return;
  }
  if (mpin !== user.pin) {
    user.clearDataAttempts = (user.clearDataAttempts || 0) + 1;
    const remaining = Math.max(0, MAX_PIN_ATTEMPTS - user.clearDataAttempts);
    if (remaining <= 0) {
      user.clearDataLockedUntil = now + LOCK_DURATION_MS;
      user.clearDataAttempts = 0;
      showClearDataError("Too many wrong MPIN attempts. Clear data is locked for 5 minutes.");
    } else {
      showClearDataError(`Incorrect MPIN. You have ${remaining} attempt${remaining === 1 ? "" : "s"} left.`);
    }
    saveUsers(users);
    renderClearDataLockState(user);
    return;
  }
  user.clearDataAttempts = 0;
  user.clearDataLockedUntil = 0;
  saveUsers(users);
  clearAllData();
}

function renderClearDataLockState(user = getCurrentUser()) {
  const lockedMs = user?.clearDataLockedUntil ? user.clearDataLockedUntil - Date.now() : 0;
  const isLocked = lockedMs > 0;
  elements.clearDataMpin.disabled = isLocked;
  elements.clearDataModalConfirm.disabled = isLocked;
  if (isLocked) {
    showClearDataError(`Clear data is locked. Try again in ${formatLockTime(lockedMs)}.`);
  }
}

function showClearDataError(message) {
  elements.clearDataError.textContent = message;
  elements.clearDataError.classList.add("is-visible");
}

function clearClearDataError() {
  elements.clearDataError.textContent = "";
  elements.clearDataError.classList.remove("is-visible");
  elements.clearDataMpin.disabled = false;
  elements.clearDataModalConfirm.disabled = false;
}

function clearAllData() {
  const pinnedWallets = state.wallets.filter((wallet) => wallet.isPinned);
  if (!pinnedWallets.length) {
    clearStoredWallets();
  }
  clearStoredBooks();
  Object.assign(state, freshState(), { wallets: pinnedWallets });
  closeClearDataModal();
  persistState();
  addAssistantMessage(pinnedWallets.length
    ? `Everything is cleared, but ${pinnedWallets.length} pinned wallet${pinnedWallets.length === 1 ? "" : "s"} stayed saved. Use Remove to delete pinned wallets.`
    : "Everything is cleared. Wallets, including any default wallet, were deleted too.");
  showToast("Clear data completed successfully.");
  renderAll();
}

function seedDemoData() {
  if (state.entries.length > 0 || state.chat.length > 1) {
    addAssistantMessage("Demo data only loads into an empty tracker. Clear data first if you want the sample set.");
    renderAll();
    return;
  }
  state.bookBudgets = {
    "General": 30000,
    "House Rent": 20000,
    "Grocery": 6000,
    "Transportation": 2000,
  };
  state.entries = [
    createDemoEntry("expense", 20000, "PHP", "House Rent", "Monthly Rent", "spent 20k on house rent"),
    createDemoEntry("expense", 2450, "PHP", "Grocery", "Weekly Groceries", "spent 2,450 on grocery run"),
    createDemoEntry("expense", 900, "PHP", "Transportation", "Ride Shares", "spent 900 on transportation"),
    createDemoEntry("income", 43000, "PHP", "General", "Monthly Income", "monthly income is 43,000"),
  ];
  state.wallets = [
    { id: crypto.randomUUID(), name: "GCash", type: "GCash", amount: 15000 },
    { id: crypto.randomUUID(), name: "BPI", type: "BPI", amount: 8200 },
  ];
  state.creditCards = [
    {
      id: crypto.randomUUID(),
      itemName: "Abenson Appliance",
      cardUsed: "BPI",
      installmentMonths: 3,
      monthlyPayment: 4500,
      leftToPay: 9000,
      lastDueDate: toIsoDate(new Date()),
      interestInfo: "0% installment",
    },
  ];
  addAssistantMessage("Loaded demo data with corrected comma parsing, wallets, and credit tracking.");
  persistState();
  renderAll();
}

function createDemoEntry(type, amount, currency, book, category, note) {
  return {
    id: crypto.randomUUID(),
    type,
    amount,
    currency,
    book,
    category,
    note,
    date: toIsoDate(new Date()),
    createdAt: new Date().toISOString(),
    items: [],
    merchant: "",
  };
}

function addUserMessage(text) {
  state.chat.push({ id: crypto.randomUUID(), role: "user", text });
  persistState();
}

function addAssistantMessage(text, action = null) {
  state.chat.push({ id: crypto.randomUUID(), role: "assistant", text, ...(action ? { action } : {}) });
  persistState();
}

function loadState() {
  try {
    const saved = readStoredState();
    if (!saved) {
      const fresh = freshState();
      fresh.wallets = readStoredWallets();
      const bookBackup = readStoredBooks();
      fresh.books = bookBackup.books || [];
      fresh.bookColors = normalizeBookColors(bookBackup.bookColors, fresh.books);
      fresh.bookBudgets = bookBackup.bookBudgets || {};
      fresh.activeBook = bookBackup.activeBook || "";
      return fresh;
    }
    const parsed = JSON.parse(saved);
    const walletBackup = readStoredWallets();
    const bookBackup = readStoredBooks();
    return normalizeStoredState(parsed, walletBackup, bookBackup);
  } catch (error) {
    console.warn("Earnest could not load saved state.", error);
    return freshState();
  }
}

function normalizeStoredState(parsed, walletBackup = [], bookBackup = {}) {
  const parsedWallets = Array.isArray(parsed.wallets) ? parsed.wallets : [];
  const parsedBooks = Array.isArray(parsed.books) && parsed.books.length ? parsed.books : (bookBackup.books || []);
  const migratedBudgets = parsed.bookBudgets && typeof parsed.bookBudgets === "object"
    ? parsed.bookBudgets
    : (bookBackup.bookBudgets || (typeof parsed.monthlyBudget === "number" ? {} : {}));
  return {
    entries: Array.isArray(parsed.entries) ? parsed.entries : [],
    chat: Array.isArray(parsed.chat) ? parsed.chat : [],
    bookBudgets: migratedBudgets,
    bookColors: normalizeBookColors({ ...(bookBackup.bookColors || {}), ...(parsed.bookColors || {}) }, parsedBooks),
    preferredCurrency: parsed.preferredCurrency || DEFAULT_CURRENCY,
    exchangeRates: { ...DEFAULT_RATES, ...(parsed.exchangeRates || {}) },
    exchangeRatesAsOf: parsed.exchangeRatesAsOf || "",
    exchangeRatesSource: parsed.exchangeRatesSource || DEFAULT_RATE_SOURCE,
    books: parsedBooks,
    activeBook: parsed.activeBook && parsed.activeBook !== "All Books" ? parsed.activeBook : (bookBackup.activeBook || ""),
    activeExpenseCreditAccountId: parsed.activeExpenseCreditAccountId || "",
    chatLogSelectorValue: parsed.chatLogSelectorValue || "",
    reminder: parsed.reminder || { enabled: false, note: "", time: "20:00", lastTriggeredOn: "" },
    calendarEntries: Array.isArray(parsed.calendarEntries) ? parsed.calendarEntries : [],
    calendarViewMonth: parsed.calendarViewMonth || toIsoDate(new Date()).slice(0, 7),
    wallets: normalizeStoredWallets(parsedWallets.length ? parsedWallets : walletBackup),
    paydayDate: parsed.paydayDate || "",
    subscriptions: Array.isArray(parsed.subscriptions) ? parsed.subscriptions : [],
    creditAccounts: Array.isArray(parsed.creditAccounts) ? parsed.creditAccounts : [],
    creditCards: Array.isArray(parsed.creditCards) ? parsed.creditCards : [],
    goals: Array.isArray(parsed.goals) ? parsed.goals : [],
    statsDateFrom: parsed.statsDateFrom || "",
    statsDateTo: parsed.statsDateTo || "",
    visibleCurrencies: normalizeVisibleCurrencies(parsed.visibleCurrencies),
    activeTab: parsed.activeTab === "insurance" ? "reminders" : (parsed.activeTab || "chat"),
    theme: parsed.theme || "default",
    language: parsed.language || "en",
    hideAmounts: Boolean(parsed.hideAmounts),
    heroPhoto: typeof parsed.heroPhoto === "string" ? parsed.heroPhoto : "",
    useDefaultWalletForChat: Boolean(parsed.useDefaultWalletForChat),
  };
}

function freshState() {
  return {
    entries: [],
    chat: [],
    bookBudgets: {},
    bookColors: {},
    preferredCurrency: DEFAULT_CURRENCY,
    exchangeRates: { ...DEFAULT_RATES },
    exchangeRatesAsOf: "",
    exchangeRatesSource: DEFAULT_RATE_SOURCE,
    books: [],
    activeBook: "",
    activeExpenseCreditAccountId: "",
    chatLogSelectorValue: "",
    reminder: { enabled: false, note: "", time: "20:00", lastTriggeredOn: "" },
    calendarEntries: [],
    calendarViewMonth: toIsoDate(new Date()).slice(0, 7),
    wallets: [],
    paydayDate: "",
    subscriptions: [],
    creditAccounts: [],
    creditCards: [],
    goals: [],
    statsDateFrom: "",
    statsDateTo: "",
    visibleCurrencies: [...DEFAULT_VISIBLE_CURRENCIES],
    activeTab: "chat",
    theme: "default",
    language: "en",
    hideAmounts: false,
    heroPhoto: "",
    useDefaultWalletForChat: false,
  };
}

function normalizeStoredWallets(wallets) {
  if (!Array.isArray(wallets)) return [];
  return wallets
    .filter((wallet) => wallet && wallet.name)
    .map((wallet) => ({
      id: wallet.id || crypto.randomUUID(),
      name: wallet.name,
      type: wallet.type || "Custom",
      amount: roundCurrency(parseFlexibleNumber(wallet.amount) || 0),
      isPrimary: Boolean(wallet.isPrimary || wallet.name === DEFAULT_WALLET_NAME),
      isPinned: Boolean(wallet.isPinned),
    }));
}

function persistState() {
  const serialized = JSON.stringify(state);
  const saved = writeStoredState(serialized);
  const walletsSaved = state.wallets.length ? writeStoredWallets(JSON.stringify(state.wallets)) : true;
  const booksSaved = state.books.length ? writeStoredBooks(JSON.stringify({
    books: state.books,
    bookColors: state.bookColors,
    bookBudgets: state.bookBudgets,
    activeBook: state.activeBook,
  })) : true;
  if (!saved && !walletsSaved && !booksSaved) {
    showStorageWarning();
  }
}

async function hydrateStateFromIndexedDb(options = {}) {
  const shouldRender = options.render !== false;
  if (!activeUserId) return;
  if (state.books.length || state.entries.length || state.chat.length > 1) return;
  const saved = await readIndexedValue(getScopedKey(STORAGE_KEY)) || await readIndexedValue(getScopedKey(STORAGE_BACKUP_KEY));
  const bookBackupRaw = await readIndexedValue(getScopedKey(BOOK_STORAGE_KEY)) || await readIndexedValue(getScopedKey(BOOK_STORAGE_BACKUP_KEY));
  if (!saved && !bookBackupRaw) return;
  try {
    const indexedBookBackup = bookBackupRaw ? JSON.parse(bookBackupRaw) : {};
    const restored = saved
      ? normalizeStoredState(JSON.parse(saved), readStoredWallets(), indexedBookBackup)
      : normalizeStoredState({ books: indexedBookBackup.books || [] }, readStoredWallets(), indexedBookBackup);
    if (!restored.books.length && !restored.entries.length) return;
    Object.assign(state, restored);
    writeStoredState(JSON.stringify(state));
    if (shouldRender) renderAll();
  } catch (error) {
    console.warn("Earnest could not restore app state from IndexedDB.", error);
  }
}

async function hydrateWalletsFromIndexedDb() {
  if (!activeUserId) return;
  if (state.wallets.length) return;
  const saved = await readIndexedValue(getScopedKey(WALLET_STORAGE_KEY));
  if (!saved) return;
  try {
    const wallets = normalizeStoredWallets(JSON.parse(saved));
    if (!wallets.length || state.wallets.length) return;
    state.wallets = wallets;
    persistState();
    renderAll();
  } catch (error) {
    console.warn("Earnest could not restore wallets from IndexedDB.", error);
  }
}

function readStoredWallets() {
  const local = getStorageArea("localStorage");
  const session = getStorageArea("sessionStorage");
  const saved = readStorageValue(local, getScopedKey(WALLET_STORAGE_KEY))
    || readStorageValue(local, getScopedKey(WALLET_STORAGE_BACKUP_KEY))
    || readStorageValue(session, getScopedKey(WALLET_STORAGE_KEY))
    || readStorageValue(session, getScopedKey(WALLET_STORAGE_BACKUP_KEY));
  if (!saved) return [];
  try {
    return normalizeStoredWallets(JSON.parse(saved));
  } catch (error) {
    console.warn("Earnest could not load wallet backup.", error);
    return [];
  }
}

function writeStoredWallets(serializedWallets) {
  const local = getStorageArea("localStorage");
  const session = getStorageArea("sessionStorage");
  const localSaved = writeStorageValue(local, getScopedKey(WALLET_STORAGE_KEY), serializedWallets)
    && writeStorageValue(local, getScopedKey(WALLET_STORAGE_BACKUP_KEY), serializedWallets);
  const sessionSaved = writeStorageValue(session, getScopedKey(WALLET_STORAGE_KEY), serializedWallets)
    && writeStorageValue(session, getScopedKey(WALLET_STORAGE_BACKUP_KEY), serializedWallets);
  writeIndexedValue(getScopedKey(WALLET_STORAGE_KEY), serializedWallets);
  writeIndexedValue(getScopedKey(WALLET_STORAGE_BACKUP_KEY), serializedWallets);
  return localSaved || sessionSaved;
}

function clearStoredWallets() {
  const local = getStorageArea("localStorage");
  const session = getStorageArea("sessionStorage");
  [local, session].forEach((storage) => {
    removeStorageValue(storage, getScopedKey(WALLET_STORAGE_KEY));
    removeStorageValue(storage, getScopedKey(WALLET_STORAGE_BACKUP_KEY));
  });
  removeIndexedValue(getScopedKey(WALLET_STORAGE_KEY));
  removeIndexedValue(getScopedKey(WALLET_STORAGE_BACKUP_KEY));
}

function readStoredBooks() {
  const local = getStorageArea("localStorage");
  const session = getStorageArea("sessionStorage");
  const saved = readStorageValue(local, getScopedKey(BOOK_STORAGE_KEY))
    || readStorageValue(local, getScopedKey(BOOK_STORAGE_BACKUP_KEY))
    || readStorageValue(session, getScopedKey(BOOK_STORAGE_KEY))
    || readStorageValue(session, getScopedKey(BOOK_STORAGE_BACKUP_KEY));
  if (!saved) return {};
  try {
    const parsed = JSON.parse(saved);
    return {
      books: Array.isArray(parsed.books) ? parsed.books : [],
      bookColors: parsed.bookColors && typeof parsed.bookColors === "object" ? parsed.bookColors : {},
      bookBudgets: parsed.bookBudgets && typeof parsed.bookBudgets === "object" ? parsed.bookBudgets : {},
      activeBook: parsed.activeBook || "",
    };
  } catch (error) {
    console.warn("Earnest could not load book backup.", error);
    return {};
  }
}

function writeStoredBooks(serializedBooks) {
  const local = getStorageArea("localStorage");
  const session = getStorageArea("sessionStorage");
  const localSaved = writeStorageValue(local, getScopedKey(BOOK_STORAGE_KEY), serializedBooks)
    && writeStorageValue(local, getScopedKey(BOOK_STORAGE_BACKUP_KEY), serializedBooks);
  const sessionSaved = writeStorageValue(session, getScopedKey(BOOK_STORAGE_KEY), serializedBooks)
    && writeStorageValue(session, getScopedKey(BOOK_STORAGE_BACKUP_KEY), serializedBooks);
  writeIndexedValue(getScopedKey(BOOK_STORAGE_KEY), serializedBooks);
  writeIndexedValue(getScopedKey(BOOK_STORAGE_BACKUP_KEY), serializedBooks);
  return localSaved || sessionSaved;
}

function clearStoredBooks() {
  const local = getStorageArea("localStorage");
  const session = getStorageArea("sessionStorage");
  [local, session].forEach((storage) => {
    removeStorageValue(storage, getScopedKey(BOOK_STORAGE_KEY));
    removeStorageValue(storage, getScopedKey(BOOK_STORAGE_BACKUP_KEY));
  });
  removeIndexedValue(getScopedKey(BOOK_STORAGE_KEY));
  removeIndexedValue(getScopedKey(BOOK_STORAGE_BACKUP_KEY));
}

function readStoredState() {
  const local = getStorageArea("localStorage");
  const session = getStorageArea("sessionStorage");
  return readStorageValue(local, getScopedKey(STORAGE_KEY))
    || readStorageValue(local, getScopedKey(STORAGE_BACKUP_KEY))
    || readStorageValue(session, getScopedKey(STORAGE_KEY))
    || readStorageValue(session, getScopedKey(STORAGE_BACKUP_KEY));
}

function writeStoredState(serialized) {
  const local = getStorageArea("localStorage");
  const session = getStorageArea("sessionStorage");
  const localSaved = writeStorageValue(local, getScopedKey(STORAGE_KEY), serialized)
    && writeStorageValue(local, getScopedKey(STORAGE_BACKUP_KEY), serialized);
  const sessionSaved = writeStorageValue(session, getScopedKey(STORAGE_KEY), serialized)
    && writeStorageValue(session, getScopedKey(STORAGE_BACKUP_KEY), serialized);
  writeIndexedValue(getScopedKey(STORAGE_KEY), serialized);
  writeIndexedValue(getScopedKey(STORAGE_BACKUP_KEY), serialized);
  return localSaved || sessionSaved;
}

function getScopedKey(key, userId = activeUserId) {
  return userId ? `${key}:${userId}` : key;
}

function clearUserData(userId) {
  const local = getStorageArea("localStorage");
  const session = getStorageArea("sessionStorage");
  [STORAGE_KEY, STORAGE_BACKUP_KEY, WALLET_STORAGE_KEY, WALLET_STORAGE_BACKUP_KEY, BOOK_STORAGE_KEY, BOOK_STORAGE_BACKUP_KEY].forEach((key) => {
    removeStorageValue(local, getScopedKey(key, userId));
    removeStorageValue(session, getScopedKey(key, userId));
    removeIndexedValue(getScopedKey(key, userId));
  });
}

function getStorageArea(name) {
  try {
    return window[name];
  } catch (error) {
    console.warn(`Earnest could not access ${name}.`, error);
    return null;
  }
}

function readStorageValue(storage, key) {
  try {
    return storage?.getItem(key) || "";
  } catch (error) {
    console.warn(`Earnest could not read ${key}.`, error);
    return "";
  }
}

function writeStorageValue(storage, key, value) {
  if (!storage) return false;
  try {
    storage.setItem(key, value);
    return true;
  } catch (error) {
    console.warn(`Earnest could not save ${key}.`, error);
    return false;
  }
}

function removeStorageValue(storage, key) {
  if (!storage) return false;
  try {
    storage.removeItem(key);
    return true;
  } catch (error) {
    console.warn(`Earnest could not remove ${key}.`, error);
    return false;
  }
}

function openIndexedDb() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error("IndexedDB is not available."));
      return;
    }
    const request = window.indexedDB.open(INDEXED_DB_NAME, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(INDEXED_DB_STORE);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function readIndexedValue(key) {
  try {
    const db = await openIndexedDb();
    return await new Promise((resolve, reject) => {
      const transaction = db.transaction(INDEXED_DB_STORE, "readonly");
      const request = transaction.objectStore(INDEXED_DB_STORE).get(key);
      request.onsuccess = () => resolve(request.result || "");
      request.onerror = () => reject(request.error);
      transaction.oncomplete = () => db.close();
      transaction.onerror = () => db.close();
    });
  } catch (error) {
    console.warn(`Earnest could not read IndexedDB key ${key}.`, error);
    return "";
  }
}

async function writeIndexedValue(key, value) {
  try {
    const db = await openIndexedDb();
    await new Promise((resolve, reject) => {
      const transaction = db.transaction(INDEXED_DB_STORE, "readwrite");
      transaction.objectStore(INDEXED_DB_STORE).put(value, key);
      transaction.oncomplete = () => {
        db.close();
        resolve();
      };
      transaction.onerror = () => {
        db.close();
        reject(transaction.error);
      };
    });
    return true;
  } catch (error) {
    console.warn(`Earnest could not write IndexedDB key ${key}.`, error);
    return false;
  }
}

async function removeIndexedValue(key) {
  try {
    const db = await openIndexedDb();
    await new Promise((resolve, reject) => {
      const transaction = db.transaction(INDEXED_DB_STORE, "readwrite");
      transaction.objectStore(INDEXED_DB_STORE).delete(key);
      transaction.oncomplete = () => {
        db.close();
        resolve();
      };
      transaction.onerror = () => {
        db.close();
        reject(transaction.error);
      };
    });
    return true;
  } catch (error) {
    console.warn(`Earnest could not remove IndexedDB key ${key}.`, error);
    return false;
  }
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  }[char]));
}

function showStorageWarning() {
  if (storageWarningShown) return;
  storageWarningShown = true;
  addAssistantMessage("Heads up: this browser is blocking local saving, so data may disappear after refresh. Use Backup CSV before closing the app.");
}

function formatCurrency(value, currency) {
  const meta = CURRENCY_META[currency] || CURRENCY_META[DEFAULT_CURRENCY];
  if (state?.hideAmounts) {
    const code = meta.code;
    return `${code} ••••`;
  }
  try {
    return new Intl.NumberFormat(meta.locale, {
      style: "currency",
      currency: meta.code,
      currencyDisplay: "code",
      maximumFractionDigits: 2,
    }).format(value);
  } catch (error) {
    return `${meta.code} ${Number(value || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }
}

function formatDate(value) {
  return new Intl.DateTimeFormat("en-PH", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

function formatDateShort(value) {
  return new Intl.DateTimeFormat("en-PH", {
    month: "short",
    day: "numeric",
  }).format(new Date(value));
}

function toIsoDate(value) {
  return value.toISOString().split("T")[0];
}

function daysUntil(value) {
  const today = new Date(`${toIsoDate(new Date())}T00:00:00`);
  const target = new Date(`${value}T00:00:00`);
  if (Number.isNaN(target.getTime())) return Number.POSITIVE_INFINITY;
  return Math.ceil((target - today) / 86400000);
}

function roundCurrency(value) {
  return Math.round(value * 100) / 100;
}

function capitalizeWords(text) {
  return text.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function shorten(text, maxLength) {
  return text.length > maxLength ? `${text.slice(0, maxLength - 1)}…` : text;
}
