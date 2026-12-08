const defaultEmployees = [
  { id: "enrique", firstName: "Enrique", lastName: "", rate: 0 },
  { id: "victor", firstName: "Victor", lastName: "", rate: 0 },
  { id: "martin", firstName: "Martin", lastName: "", rate: 0 },
];

const locations = [
  "Centerville Fremont",
  "Danville",
  "Dublin Ranch",
  "Dublin Silvergate",
  "Dusterberry Fremont",
  "Hercules",
  "Irvington Fremont",
  "Maple Fremont",
  "Milpitas",
  "Moraga",
  "Niles Fremont",
  "Palo Alto",
  "Pleasant Hill",
  "Pleasant Hill North",
  "Pleasanton",
  "San Carlos",
  "South Fremont",
  "Sunnyvale",
];

const screens = {
  home: document.getElementById("home-screen"),
  schedule: document.getElementById("schedule-screen"),
  "record-day": document.getElementById("record-day-screen"),
  "record-purchase": document.getElementById("record-purchase-screen"),
  "check-hours": document.getElementById("check-hours-screen"),
  "selected-days": document.getElementById("selected-days-screen"),
  "check-receipts": document.getElementById("check-receipts-screen"),
  tickets: document.getElementById("tickets-screen"),
  "archived-items": document.getElementById("archived-items-screen"),
  settings: document.getElementById("settings-screen"),
};

const employeeList = document.getElementById("employee-list");
const newEmployeeDrawer = document.getElementById("new-employee-drawer");
const toggleNewEmployeeButton = document.getElementById("toggle-new-employee-button");
const newEmployeePanel = document.getElementById("new-employee-panel");
const newEmployeeFirstNameInput = document.getElementById("new-employee-first-name");
const newEmployeeLastNameInput = document.getElementById("new-employee-last-name");
const newEmployeeRateInput = document.getElementById("new-employee-rate");
const addEmployeeButton = document.getElementById("add-employee-button");
const hoursFields = document.getElementById("hours-fields");
const recordDayForm = document.getElementById("record-day-form");
const recordDayStepTitle = document.getElementById("record-day-step-title");
const recordDayProgressBar = document.getElementById("record-day-progress-bar");
const recordDayPrevButton = document.getElementById("record-day-prev");
const recordDayCancelButton = document.getElementById("record-day-cancel");
const recordDayNextButton = document.getElementById("record-day-next");
const recordDaySaveButton = document.getElementById("record-day-save");
const recordDayScreen = document.getElementById("record-day-screen");
const recordDaySteps = [...recordDayScreen.querySelectorAll(".wizard-step")];
const workDateInput = document.getElementById("work-date");
const workDateStatus = document.getElementById("work-date-status");
const dayScheduleImportCard = document.getElementById("day-schedule-import");
const dayScheduleImportSummary = document.getElementById("day-schedule-import-summary");
const dayScheduleImportButton = document.getElementById("day-schedule-import-button");
const dayScheduleSkipButton = document.getElementById("day-schedule-skip-button");
const dayRelatedInputs = [...document.querySelectorAll('input[name="day-related"]')];
const dayReferenceField = document.getElementById("day-reference-field");
const dayReferenceText = document.getElementById("day-reference-text");
const dayTicketPicker = document.getElementById("day-ticket-picker");
const dayTicketFilterButton = document.getElementById("day-ticket-filter-button");
const dayTicketFilterPanel = document.getElementById("day-ticket-filter-panel");
const dayTicketStatusFilter = document.getElementById("day-ticket-status-filter");
const dayTicketSearchInput = document.getElementById("day-ticket-search");
const loadDayTicketsButton = document.getElementById("load-day-tickets-button");
const dayTicketPickerStatus = document.getElementById("day-ticket-picker-status");
const dayTicketSelected = document.getElementById("day-ticket-selected");
const dayTicketList = document.getElementById("day-ticket-list");
const commentsText = document.getElementById("comments-text");
const commentsPreview = document.getElementById("comments-preview");
const voiceCommentButton = document.getElementById("voice-comment-button");
const clearCommentsButton = document.getElementById("clear-comments-button");
const voiceStatus = document.getElementById("voice-status");
const voiceModal = document.getElementById("voice-modal");
const voiceStopButton = document.getElementById("voice-stop-button");
const locationList = document.getElementById("location-list");
const locationEmptyState = document.getElementById("location-empty-state");
const savedEntryPanel = document.getElementById("saved-entry-panel");
const savedEntryTitle = document.getElementById("saved-entry-title");
const savedEntryOutput = document.getElementById("saved-entry-output");
const savedEntryHomeButton = document.getElementById("saved-entry-home");
const savedEntryAnotherButton = document.getElementById("saved-entry-another");
const saveStatus = document.getElementById("save-status");
const attachmentInput = document.getElementById("day-attachments");
const attachmentList = document.getElementById("attachment-list");
const scheduleStatus = document.getElementById("schedule-status");
const scheduleDateInput = document.getElementById("schedule-date");
const schedulePickerPanel = document.getElementById("schedule-picker-panel");
const scheduleCalendarPanel = document.getElementById("schedule-calendar-panel");
const scheduleCalendarTitle = document.getElementById("schedule-calendar-title");
const scheduleCalendarPrevButton = document.getElementById("schedule-calendar-prev");
const scheduleCalendarNextButton = document.getElementById("schedule-calendar-next");
const scheduleCalendarGrid = document.getElementById("schedule-calendar-grid");
const scheduleCalendarSummary = document.getElementById("schedule-calendar-summary");
const scheduleDayPanel = document.getElementById("schedule-day-panel");
const scheduleDayTitle = document.getElementById("schedule-day-title");
const scheduleDaySummary = document.getElementById("schedule-day-summary");
const scheduleBackToCalendarButton = document.getElementById("schedule-back-to-calendar-button");
const scheduleEditDayButton = document.getElementById("schedule-edit-day-button");
const scheduleDeleteDayButton = document.getElementById("schedule-delete-day-button");
const scheduleTaskBuilder = document.getElementById("schedule-task-builder");
const scheduleTaskTypeInputs = [...document.querySelectorAll('input[name="schedule-task-type"]')];
const scheduleTicketPanel = document.getElementById("schedule-ticket-panel");
const scheduleSiteFilter = document.getElementById("schedule-site-filter");
const scheduleTicketSearchInput = document.getElementById("schedule-ticket-search");
const scheduleDateSortSelect = document.getElementById("schedule-date-sort");
const schedulePagePrevButton = document.getElementById("schedule-page-prev");
const schedulePageJump = document.getElementById("schedule-page-jump");
const schedulePageNextButton = document.getElementById("schedule-page-next");
const schedulePageStatus = document.getElementById("schedule-page-status");
const scheduleTicketResults = document.getElementById("schedule-ticket-results");
const scheduleCustomPanel = document.getElementById("schedule-custom-panel");
const scheduleCustomText = document.getElementById("schedule-custom-text");
const scheduleAddCustomTaskButton = document.getElementById("schedule-add-custom-task");
const scheduleCancelCustomTaskButton = document.getElementById("schedule-cancel-custom-task");
const scheduleFetchOlderButton = document.getElementById("schedule-fetch-older-button");
const scheduleTasksPanel = document.getElementById("schedule-tasks-panel");
const scheduleTasksList = document.getElementById("schedule-tasks-list");
const recordPurchaseForm = document.getElementById("record-purchase-form");
const recordPurchaseStepTitle = document.getElementById("record-purchase-step-title");
const recordPurchaseProgressBar = document.getElementById("record-purchase-progress-bar");
const recordPurchasePrevButton = document.getElementById("record-purchase-prev");
const recordPurchaseNextButton = document.getElementById("record-purchase-next");
const recordPurchaseSaveButton = document.getElementById("record-purchase-save");
const recordPurchaseScreen = document.getElementById("record-purchase-screen");
const recordPurchaseSteps = [...recordPurchaseScreen.querySelectorAll("[data-purchase-step]")];
const purchaseRelatedInputs = [...document.querySelectorAll('input[name="purchase-related"]')];
const purchaseReferenceField = document.getElementById("purchase-reference-field");
const purchaseReferenceText = document.getElementById("purchase-reference-text");
const purchaseLocationSelect = document.getElementById("purchase-location-select");
const purchaseReceiptInput = document.getElementById("purchase-receipts");
const purchaseReceiptList = document.getElementById("purchase-receipt-list");
const analyzeReceiptButton = document.getElementById("analyze-receipt-button");
const receiptAnalysisStatus = document.getElementById("receipt-analysis-status");
const receiptTotalInput = document.getElementById("receipt-total");
const receiptAnalysisOutput = document.getElementById("receipt-analysis-output");
const purchaseSaveStatus = document.getElementById("purchase-save-status");
const purchaseSavedPanel = document.getElementById("purchase-saved-panel");
const purchaseSavedTitle = document.getElementById("purchase-saved-title");
const purchaseSavedOutput = document.getElementById("purchase-saved-output");
const purchaseSavedHomeButton = document.getElementById("purchase-saved-home");
const purchaseSavedAnotherButton = document.getElementById("purchase-saved-another");
const selectAllReceiptsButton = document.getElementById("select-all-receipts-button");
const showDaysButton = document.getElementById("show-days-button");
const archiveDaysButton = document.getElementById("archive-days-button");
const selectAllDaysButton = document.getElementById("select-all-days-button");
const checkHoursStatus = document.getElementById("check-hours-status");
const checkHoursDashboard = document.getElementById("check-hours-dashboard");
const checkHoursList = document.getElementById("check-hours-list");
const selectedDaysOutput = document.getElementById("selected-days-output");
const archiveSelectedDaysButton = document.getElementById("archive-selected-days-button");
const copySelectedDaysButton = document.getElementById("copy-selected-days-button");
const archiveReceiptsButton = document.getElementById("archive-receipts-button");
const checkReceiptsStatus = document.getElementById("check-receipts-status");
const checkReceiptsDashboard = document.getElementById("check-receipts-dashboard");
const checkReceiptsList = document.getElementById("check-receipts-list");
const receiptViewer = document.getElementById("receipt-viewer");
const receiptViewerImage = document.getElementById("receipt-viewer-image");
const receiptViewerScroll = document.getElementById("receipt-viewer-scroll");
const receiptViewerZoomLabel = document.getElementById("receipt-viewer-zoom-label");
const receiptViewerCloseButton = document.getElementById("receipt-viewer-close");
const receiptViewerZoomInButton = document.getElementById("receipt-viewer-zoom-in");
const receiptViewerZoomOutButton = document.getElementById("receipt-viewer-zoom-out");
const receiptViewerResetButton = document.getElementById("receipt-viewer-reset");
const syncTicketsButton = document.getElementById("sync-tickets-button");
const ticketSearchInput = document.getElementById("ticket-search-input");
const ticketsFilterButton = document.getElementById("tickets-filter-button");
const ticketsFilterPanel = document.getElementById("tickets-filter-panel");
const ticketsByTimeButton = document.getElementById("tickets-by-time-button");
const ticketsByLocationButton = document.getElementById("tickets-by-location-button");
const ticketStatusFilter = document.getElementById("ticket-status-filter");
const ticketSiteFilterField = document.getElementById("ticket-site-filter-field");
const ticketSiteFilter = document.getElementById("ticket-site-filter");
const resetTicketFiltersButton = document.getElementById("reset-ticket-filters-button");
const ticketsStatus = document.getElementById("tickets-status");
const ticketsList = document.getElementById("tickets-list");
const archivedSearchInput = document.getElementById("archived-search-input");
const archivedItemsEyebrow = document.getElementById("archived-items-eyebrow");
const archivedItemsTitle = document.getElementById("archived-items-title");
const archivedSearchLabel = document.getElementById("archived-search-label");
const retrieveArchivedButton = document.getElementById("retrieve-archived-button");
const archivedItemsStatus = document.getElementById("archived-items-status");
const archivedItemsList = document.getElementById("archived-items-list");
const settingsStatus = document.getElementById("settings-status");
const settingsEmployeeList = document.getElementById("settings-employee-list");
const saveSettingsButton = document.getElementById("save-settings-button");
const developerCreditCard = document.getElementById("developer-credit-card");
const authScreen = document.getElementById("auth-screen");
const authForm = document.getElementById("auth-form");
const authPinInput = document.getElementById("auth-pin");
const authUsernameInput = document.getElementById("auth-username");
const authPasswordInput = document.getElementById("auth-password");
const authDebugEmail = document.getElementById("auth-debug-email");
const authStatus = document.getElementById("auth-status");
const signOutButton = document.getElementById("sign-out-button");
const magicLinkButton = document.getElementById("magic-link-button");
const staticLoginButton = document.getElementById("static-login-button");
const resetPasswordButton = document.getElementById("reset-password-button");
const passwordResetForm = document.getElementById("password-reset-form");
const newPasswordInput = document.getElementById("new-password");
const confirmNewPasswordInput = document.getElementById("confirm-new-password");
const sessionEmailTargets = [
  document.getElementById("session-email"),
  document.getElementById("record-day-session-email"),
  document.getElementById("record-purchase-session-email"),
  document.getElementById("check-hours-session-email"),
];

const appConfig = window.APP_CONFIG || {};
const hasSupabaseConfig = Boolean(
  appConfig.supabaseUrl && appConfig.supabaseAnonKey && window.supabase
);
const supabaseClient = hasSupabaseConfig
  ? window.supabase.createClient(appConfig.supabaseUrl, appConfig.supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;
const magicLinkRedirectTo =
  appConfig.magicLinkRedirectTo || `${window.location.origin}${window.location.pathname}`;
const allowedEmails = (appConfig.allowedEmails || ["montessoripropertyservices@gmail.com"]).map(
  (email) => email.toLowerCase().trim()
);
const ownerEmail = allowedEmails[0];
const authPinCode = String(appConfig.authPinCode || "2740");
const staticUsers = {
  erik: { username: "erik", password: "E1976", email: "erik.nuno@gmail.com", displayName: "Erik" },
  martin: {
    username: "martin",
    password: "M2026",
    email: "montessoripropertyservices@gmail.com",
    displayName: "Martin",
  },
};

let currentSession = null;
let passwordRecoveryMode = false;
let speechRecognition = null;
let speechSessionActive = false;
let speechBaseText = "";
let recordDayStepIndex = 0;
let recordPurchaseStepIndex = 0;
let receiptAnalysisText = "";
let recordedDayDates = new Set();
let purchaseSupabaseReady = null;
let dayEntriesCache = [];
let purchaseEntriesCache = [];
let receiptViewerZoom = 1;
let receiptViewerReturnFocus = null;
let archivedItemsCache = [];
let hoursDashboardExpanded = false;
let recordDayCompleted = false;
let employees = [];
let dayCommentDraft = "";
let editingDayEntryId = null;
let editingDayOriginalDate = "";
let editingDayCreatedAt = null;
let editingDayExistingAttachments = [];
let editingPurchaseEntryId = null;
let editingPurchaseCreatedAt = null;
let editingPurchaseExistingReceipts = [];
let archivedItemsFilter = "day";
let ticketViewMode = "time";
let ticketDiscoveryData = null;
let ticketFilterOpen = false;
let dayTicketFilterOpen = false;
let openTicketActionId = "";
let selectedTicketActionIds = new Set();
let selectedDayTickets = [];
let scheduleEntries = {};
let scheduleSelectedDate = "";
let scheduleSwipeStartX = 0;
let scheduleCalendarMonth = "";
let dismissedScheduleImportDate = "";
let scheduleTicketsLoading = false;
let scheduleEntriesLoading = false;
let editingScheduleCustomTaskId = "";
let scheduleTicketPageDepth = 10;
let scheduleDayOpened = false;
let currentScreenName = null;
const defaultVisibleTicketStatuses = [
  "service pending",
  "engineer assigned",
  "service in progress",
  "service paused",
  "service incomplete",
  "works approval",
  "closed",
];
const defaultDayTicketStatuses = ["works approval", "closed"];

function canUseSupabaseSession() {
  return Boolean(supabaseClient && currentSession?.user);
}

const recordedDayDatesStorageKey = "recordedDayDates";
const dayEntriesStorageKey = "dayEntriesHistory";
const purchaseEntriesStorageKey = "purchaseEntriesHistory";
const employeeProfilesStorageKey = "employeeProfiles";
const archivedDayIdsStorageKey = "archivedDayIds";
const archivedReceiptIdsStorageKey = "archivedReceiptIds";
const deletedDayIdsStorageKey = "deletedDayIds";
const ticketDiscoveryStorageKey = "expansiveTicketDiscovery";
const scheduleEntriesStorageKey = "scheduleEntries";
const scheduleSelectedDateStorageKey = "scheduleSelectedDate";

const recordDayStepMeta = [
  { title: "Step 1 of 7: Day" },
  { title: "Step 2 of 7: Invoice or Ticket" },
  { title: "Step 3 of 7: Employees" },
  { title: "Step 4 of 7: Hours" },
  { title: "Step 5 of 7: Comments" },
  { title: "Step 6 of 7: Location" },
  { title: "Step 7 of 7: Attachments" },
];

const recordPurchaseStepMeta = [{ title: "Take or Upload a Picture" }];

function setStatusMessage(element, message, tone) {
  element.textContent = message;
  element.className = `save-status ${tone}`;
  element.classList.remove("hidden");
}

function setSaveStatus(message, tone) {
  setStatusMessage(saveStatus, message, tone);
}

function setPurchaseSaveStatus(message, tone) {
  setStatusMessage(purchaseSaveStatus, message, tone);
}

function setAuthStatus(message, tone) {
  setStatusMessage(authStatus, message, tone);
}

function setCheckHoursStatus(message, tone) {
  setStatusMessage(checkHoursStatus, message, tone);
}

function setCheckReceiptsStatus(message, tone) {
  setStatusMessage(checkReceiptsStatus, message, tone);
}

function setArchivedItemsStatus(message, tone) {
  setStatusMessage(archivedItemsStatus, message, tone);
}

function setTicketsStatus(message, tone) {
  setStatusMessage(ticketsStatus, message, tone);
}

function setSettingsStatus(message, tone) {
  setStatusMessage(settingsStatus, message, tone);
}

function setScheduleStatus(message, tone) {
  setStatusMessage(scheduleStatus, message, tone);
}

function hideScheduleStatus() {
  scheduleStatus.classList.add("hidden");
}

function formatInputDateValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getTodayIsoDate() {
  return "2026-07-23";
}

function getTomorrowIsoDate() {
  return "2026-07-24";
}

function isFutureScheduleDate(dateValue) {
  return Boolean(dateValue) && dateValue >= getTomorrowIsoDate();
}

function formatMonthLabel(dateValue) {
  const parsedDate = new Date(`${dateValue}T12:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return dateValue;
  }

  return parsedDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

function getMonthKey(dateValue) {
  return String(dateValue || "").slice(0, 7);
}

function getMonthStartFromKey(monthKey) {
  if (!/^\d{4}-\d{2}$/.test(String(monthKey || ""))) {
    return `${getTomorrowIsoDate().slice(0, 7)}-01`;
  }

  return `${monthKey}-01`;
}

function shiftMonthKey(monthKey, offset) {
  const monthStart = new Date(`${getMonthStartFromKey(monthKey)}T12:00:00`);
  monthStart.setMonth(monthStart.getMonth() + offset);
  return formatInputDateValue(monthStart).slice(0, 7);
}

function readStoredScheduleEntries() {
  try {
    const rawValue = localStorage.getItem(scheduleEntriesStorageKey);
    const parsedValue = rawValue ? JSON.parse(rawValue) : {};
    return parsedValue && typeof parsedValue === "object" ? parsedValue : {};
  } catch (_error) {
    return {};
  }
}

function writeStoredScheduleEntries(entries) {
  localStorage.setItem(scheduleEntriesStorageKey, JSON.stringify(entries));
}

function readStoredScheduleSelectedDate() {
  return String(localStorage.getItem(scheduleSelectedDateStorageKey) || "").trim();
}

function writeStoredScheduleSelectedDate(dateValue) {
  if (!dateValue) {
    localStorage.removeItem(scheduleSelectedDateStorageKey);
    return;
  }

  localStorage.setItem(scheduleSelectedDateStorageKey, dateValue);
}

function shouldPersistScheduleState(state) {
  return Boolean(
    (state.tasks || []).length ||
      state.ticketSite ||
      state.ticketSearch ||
      state.ticketSort !== "desc" ||
      Number(state.ticketPage || 1) !== 1
  );
}

function getEmptyScheduleDayState() {
  return {
    tasks: [],
    ticketSite: "",
    ticketSearch: "",
    ticketSort: "desc",
    ticketPage: 1,
  };
}

function sanitizeScheduleTask(task) {
  if (!task || typeof task !== "object") {
    return null;
  }

  if (task.type === "custom") {
    const text = String(task.text || "").trim();

    if (!text) {
      return null;
    }

    return {
      id: String(task.id || `custom-${Date.now()}`),
      type: "custom",
      text,
      createdAt: String(task.createdAt || new Date().toISOString()),
    };
  }

  const ticketNumber = String(task.ticketNumber || task.number || "").trim();
  const description = String(task.description || task.title || "").trim();

  if (!ticketNumber && !description) {
    return null;
  }

  return {
    id: String(task.id || task.ticketId || `ticket-${Date.now()}`),
    type: "ticket",
    ticketId: String(task.ticketId || task.id || ticketNumber),
    ticketNumber,
    description,
    site: String(task.site || "").trim(),
    status: String(task.status || "").trim(),
    createdAt: String(task.createdAt || new Date().toISOString()),
    dueAt: String(task.dueAt || "").trim(),
  };
}

function getScheduleDayState(dateValue) {
  const storedValue = scheduleEntries[dateValue] || {};
  return {
    ...getEmptyScheduleDayState(),
    ...storedValue,
    tasks: Array.isArray(storedValue.tasks)
      ? storedValue.tasks.map(sanitizeScheduleTask).filter(Boolean)
      : [],
    ticketSite: String(storedValue.ticketSite || "").trim(),
    ticketSearch: String(storedValue.ticketSearch || "").trim(),
    ticketSort: storedValue.ticketSort === "asc" ? "asc" : "desc",
    ticketPage: Math.max(1, Number(storedValue.ticketPage || 1)),
  };
}

function setLocalScheduleDayState(dateValue, nextState) {
  if (!dateValue) {
    return;
  }

  if (!shouldPersistScheduleState(nextState)) {
    const nextEntries = { ...scheduleEntries };
    delete nextEntries[dateValue];
    scheduleEntries = nextEntries;
    writeStoredScheduleEntries(scheduleEntries);
    return;
  }

  scheduleEntries = {
    ...scheduleEntries,
    [dateValue]: {
      ...nextState,
      tasks: Array.isArray(nextState.tasks)
        ? nextState.tasks.map(sanitizeScheduleTask).filter(Boolean)
        : [],
    },
  };
  writeStoredScheduleEntries(scheduleEntries);
}

function buildScheduleDayState(dateValue, updates = {}) {
  const nextState = {
    ...getScheduleDayState(dateValue),
    ...updates,
  };

  return {
    ...nextState,
    tasks: Array.isArray(nextState.tasks)
      ? nextState.tasks.map(sanitizeScheduleTask).filter(Boolean)
      : [],
    ticketSite: String(nextState.ticketSite || "").trim(),
    ticketSearch: String(nextState.ticketSearch || "").trim(),
    ticketSort: nextState.ticketSort === "asc" ? "asc" : "desc",
    ticketPage: Math.max(1, Number(nextState.ticketPage || 1)),
  };
}

function getScheduleSupabaseMessage(error, fallbackMessage) {
  const message = `${error?.message || ""} ${error?.details || ""}`.toLowerCase();

  if (message.includes("schedule_entries")) {
    return "Supabase is missing the schedule table. Run the updated SQL in supabase/schema.sql, then try again.";
  }

  return fallbackMessage;
}

async function persistScheduleDayState(dateValue, updates = {}, options = {}) {
  if (!dateValue) {
    return false;
  }

  const nextState = buildScheduleDayState(dateValue, updates);
  setLocalScheduleDayState(dateValue, nextState);

  if (!canUseSupabaseSession()) {
    if (!options.silent) {
      setScheduleStatus("Schedule saved on this device. Sign in to save it online too.", "warning");
    }
    return false;
  }

  if (!shouldPersistScheduleState(nextState)) {
    const { error } = await supabaseClient.from("schedule_entries").delete().eq("work_date", dateValue);

    if (error && !options.silent) {
      setScheduleStatus(
        getScheduleSupabaseMessage(
          error,
          "Schedule cleared on this device, but the online copy could not be removed."
        ),
        "warning"
      );
      return false;
    }

    return true;
  }

  const payload = {
    work_date: dateValue,
    tasks: nextState.tasks,
    ticket_site: nextState.ticketSite,
    ticket_search: nextState.ticketSearch,
    ticket_sort: nextState.ticketSort,
    ticket_page: nextState.ticketPage,
  };
  const { error } = await supabaseClient.from("schedule_entries").upsert(payload, {
    onConflict: "created_by,work_date",
  });

  if (error) {
    if (!options.silent) {
      setScheduleStatus(
        getScheduleSupabaseMessage(
          error,
          "Schedule was saved in this browser, but the online schedule could not be updated."
        ),
        "warning"
      );
    }
    return false;
  }

  return true;
}

async function loadScheduleEntriesFromSupabase() {
  if (!canUseSupabaseSession() || scheduleEntriesLoading) {
    return false;
  }

  scheduleEntriesLoading = true;

  try {
    const { data, error } = await supabaseClient
      .from("schedule_entries")
      .select("work_date, tasks, ticket_site, ticket_search, ticket_sort, ticket_page")
      .order("work_date", { ascending: true });

    if (error) {
      setScheduleStatus(
        getScheduleSupabaseMessage(
          error,
          "Could not load the online schedule. Showing browser-saved schedule instead."
        ),
        "warning"
      );
      return false;
    }

    const nextEntries = {};
    (Array.isArray(data) ? data : []).forEach((entry) => {
      if (!entry.work_date) {
        return;
      }

      nextEntries[entry.work_date] = buildScheduleDayState(entry.work_date, {
        tasks: Array.isArray(entry.tasks) ? entry.tasks : [],
        ticketSite: entry.ticket_site || "",
        ticketSearch: entry.ticket_search || "",
        ticketSort: entry.ticket_sort || "desc",
        ticketPage: entry.ticket_page || 1,
      });
    });

    scheduleEntries = nextEntries;
    writeStoredScheduleEntries(scheduleEntries);
    renderScheduleScreen();
    return true;
  } finally {
    scheduleEntriesLoading = false;
  }
}

function getSelectedScheduleTaskType() {
  return scheduleTaskTypeInputs.find((input) => input.checked)?.value || "ticket";
}

function updateScheduleTaskTypePanels() {
  const isTicket = getSelectedScheduleTaskType() === "ticket";
  scheduleTicketPanel.classList.toggle("hidden", !isTicket);
  scheduleCustomPanel.classList.toggle("hidden", isTicket);
}

function getSelectedScheduleDayTasks() {
  return scheduleSelectedDate ? getScheduleDayState(scheduleSelectedDate).tasks : [];
}

function getScheduleTasksForDate(dateValue) {
  return dateValue ? getScheduleDayState(dateValue).tasks : [];
}

function getScheduledDateKeys() {
  return Object.keys(scheduleEntries)
    .filter((dateValue) => getScheduleTasksForDate(dateValue).length)
    .sort((left, right) => left.localeCompare(right));
}

function getScheduleTaskSummary(tasks) {
  const ticketCount = tasks.filter((task) => task.type === "ticket").length;
  const customCount = tasks.filter((task) => task.type === "custom").length;
  const parts = [];

  if (ticketCount) {
    parts.push(`${ticketCount} ticket${ticketCount === 1 ? "" : "s"}`);
  }

  if (customCount) {
    parts.push(`${customCount} custom task${customCount === 1 ? "" : "s"}`);
  }

  return parts.join(" and ") || "No tasks";
}

function ensureScheduleCalendarMonth() {
  const preferredDate = scheduleSelectedDate || getScheduledDateKeys()[0] || getTomorrowIsoDate();
  scheduleCalendarMonth = getMonthKey(preferredDate);
}

function syncScheduleCalendarToDate(dateValue) {
  if (!dateValue) {
    return;
  }

  scheduleCalendarMonth = getMonthKey(dateValue);
}

function getScheduledTicketIdsForSelectedDay() {
  return new Set(
    getSelectedScheduleDayTasks()
      .filter((task) => task.type === "ticket")
      .map((task) => String(task.ticketId || task.id || ""))
  );
}

function getScheduleTicketSearchTerms() {
  return String(scheduleTicketSearchInput.value || "")
    .toLowerCase()
    .split(/\s+/)
    .map((term) => term.trim())
    .filter(Boolean);
}

function getScheduleFilteredTickets() {
  const selectedSite = String(scheduleSiteFilter.value || "").trim();
  const searchTerms = getScheduleTicketSearchTerms();
  const ticketSort = scheduleSelectedDate ? getScheduleDayState(scheduleSelectedDate).ticketSort : "desc";

  return getAvailableTickets()
    .filter((ticket) => {
      if (!selectedSite) {
        return true;
      }

      return getTicketSiteCandidates(ticket).includes(selectedSite);
    })
    .filter((ticket) => ticketMatchesSearch(ticket, searchTerms))
    .sort((left, right) => {
      const leftDate = String(left.createdAt || "");
      const rightDate = String(right.createdAt || "");
      return ticketSort === "asc"
        ? leftDate.localeCompare(rightDate)
        : rightDate.localeCompare(leftDate);
    });
}

function renderScheduleSiteOptions() {
  const selectedSite = scheduleSelectedDate ? getScheduleDayState(scheduleSelectedDate).ticketSite : "";
  const siteNames = [...new Set(getAvailableTickets().flatMap(getTicketSiteCandidates))].sort((left, right) =>
    left.localeCompare(right)
  );

  scheduleSiteFilter.innerHTML = [
    '<option value="">All Sites</option>',
    ...siteNames.map(
      (siteName) =>
        `<option value="${escapeTicketFilterValue(siteName)}" ${
          selectedSite === siteName ? "selected" : ""
        }>${escapeTicketFilterValue(siteName)}</option>`
    ),
  ].join("");
}

function renderScheduleTasks() {
  if (!scheduleSelectedDate) {
    scheduleTasksPanel.classList.add("hidden");
    scheduleTasksList.className = "entry-list empty-state";
    scheduleTasksList.textContent = "No tasks scheduled yet.";
    return;
  }

  scheduleTasksPanel.classList.remove("hidden");
  const tasks = getSelectedScheduleDayTasks();

  if (!tasks.length) {
    scheduleTasksList.className = "entry-list empty-state";
    scheduleTasksList.textContent = "No tasks scheduled yet.";
    return;
  }

  scheduleTasksList.className = "entry-list";
  scheduleTasksList.innerHTML = tasks
    .map((task) => {
      if (task.type === "custom") {
        return `
          <article class="entry-card schedule-task-card">
            <div class="entry-meta">
              <p class="entry-pill">Custom Task</p>
              <p class="schedule-custom-task-text">${escapeTicketFilterValue(task.text)}</p>
            </div>
            <div class="entry-inline-actions">
              <button class="submit-button" type="button" data-schedule-task-edit="${task.id}">
                Edit
              </button>
              <button class="back-button archive-button" type="button" data-schedule-task-delete="${task.id}">
                Remove
              </button>
            </div>
          </article>
        `;
      }

      return `
        <article class="entry-card ticket-picker-card schedule-ticket-card">
          <div class="entry-meta">
            ${task.site ? `<p class="ticket-site-pill">Site: ${escapeTicketFilterValue(task.site)}</p>` : ""}
            <p class="ticket-number-pill">Ticket # ${escapeTicketFilterValue(task.ticketNumber || task.ticketId || "Unknown")}</p>
            <p class="ticket-description">${escapeTicketFilterValue(task.description || "No description")}</p>
            ${task.status ? `<p class="entry-pill">Status: ${escapeTicketFilterValue(task.status)}</p>` : ""}
            ${task.createdAt ? `<p>Created: ${escapeTicketFilterValue(formatDisplayDate(task.createdAt.slice(0, 10)))}</p>` : ""}
            ${task.dueAt ? `<p>Due: ${escapeTicketFilterValue(formatDisplayDate(task.dueAt.slice(0, 10)))}</p>` : ""}
          </div>
          <div class="entry-inline-actions">
            <button class="back-button archive-button" type="button" data-schedule-task-delete="${task.id}">
              Remove
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderScheduleCalendar() {
  if (!scheduleCalendarGrid || !scheduleCalendarTitle || !scheduleCalendarSummary) {
    return;
  }

  ensureScheduleCalendarMonth();
  const monthStartValue = getMonthStartFromKey(scheduleCalendarMonth);
  const monthStart = new Date(`${monthStartValue}T12:00:00`);
  const firstVisible = new Date(monthStart);
  const scheduledDates = new Set(getScheduledDateKeys());
  firstVisible.setDate(firstVisible.getDate() - firstVisible.getDay());
  const cells = [];

  for (let index = 0; index < 42; index += 1) {
    const cellDate = new Date(firstVisible);
    cellDate.setDate(firstVisible.getDate() + index);
    const dateValue = formatInputDateValue(cellDate);
    const inMonth = getMonthKey(dateValue) === scheduleCalendarMonth;
    const isSelected = dateValue === scheduleSelectedDate;
    const isScheduled = scheduledDates.has(dateValue);
    const isPast = dateValue < getTomorrowIsoDate();
    const tasks = isScheduled ? getScheduleTasksForDate(dateValue) : [];

    cells.push(`
      <button
        type="button"
        class="schedule-calendar-day ${inMonth ? "" : "is-outside-month"} ${isSelected ? "is-selected" : ""} ${
          isScheduled ? "is-scheduled" : ""
        } ${isPast ? "is-past" : ""}"
        data-schedule-calendar-date="${dateValue}"
      >
        <strong>${cellDate.getDate()}</strong>
        <span>${isScheduled ? getScheduleTaskSummary(tasks) : isPast ? "Past" : "Open"}</span>
      </button>
    `);
  }

  const visibleScheduledCount = [...scheduledDates].filter(
    (dateValue) => getMonthKey(dateValue) === scheduleCalendarMonth
  ).length;

  scheduleCalendarTitle.textContent = formatMonthLabel(monthStartValue);
  scheduleCalendarGrid.innerHTML = cells.join("");
  scheduleCalendarSummary.textContent = visibleScheduledCount
    ? `${visibleScheduledCount} scheduled day${visibleScheduledCount === 1 ? "" : "s"} in this month.`
    : "No scheduled days in this month yet.";
}

function renderScheduleTicketResults() {
  if (!scheduleSelectedDate || !isFutureScheduleDate(scheduleSelectedDate)) {
    scheduleTicketResults.className = "entry-list schedule-ticket-results empty-state";
    scheduleTicketResults.textContent = "Choose a future day to load tickets.";
    schedulePageStatus.textContent = "";
    schedulePageJump.innerHTML = "";
    schedulePagePrevButton.disabled = true;
    schedulePageNextButton.disabled = true;
    return;
  }

  if (!getAvailableTickets().length) {
    scheduleTicketResults.className = "entry-list schedule-ticket-results empty-state";
    scheduleTicketResults.textContent = "Loading Expansive tickets for this future day.";
    schedulePageStatus.textContent = "No tickets loaded yet.";
    schedulePageJump.innerHTML = "";
    schedulePagePrevButton.disabled = true;
    schedulePageNextButton.disabled = true;
    return;
  }

  const filteredTickets = getScheduleFilteredTickets();
  const dayState = getScheduleDayState(scheduleSelectedDate);
  const pageCount = Math.max(1, Math.ceil(filteredTickets.length / 3));
  const currentPage = Math.min(Math.max(1, Number(dayState.ticketPage || 1)), pageCount);

  if (currentPage !== dayState.ticketPage) {
    persistScheduleDayState(scheduleSelectedDate, { ticketPage: currentPage }, { silent: true });
  }

  schedulePageJump.innerHTML = Array.from({ length: pageCount }, (_item, index) => {
    const pageNumber = index + 1;
    return `<option value="${pageNumber}" ${pageNumber === currentPage ? "selected" : ""}>Page ${pageNumber}</option>`;
  }).join("");

  schedulePagePrevButton.disabled = currentPage <= 1;
  schedulePageNextButton.disabled = currentPage >= pageCount;
  schedulePageJump.disabled = filteredTickets.length <= 3;

  if (!filteredTickets.length) {
    scheduleTicketResults.className = "entry-list schedule-ticket-results empty-state";
    scheduleTicketResults.textContent = "No tickets match that site and search.";
    schedulePageStatus.textContent = "0 tickets found.";
    return;
  }

  const pageStart = (currentPage - 1) * 3;
  const visibleTickets = filteredTickets.slice(pageStart, pageStart + 3);
  const scheduledTicketIds = getScheduledTicketIdsForSelectedDay();

  schedulePageStatus.textContent = `Page ${currentPage} of ${pageCount} • Showing ${
    pageStart + 1
  }-${pageStart + visibleTickets.length} of ${filteredTickets.length}`;

  scheduleTicketResults.className = "entry-list schedule-ticket-results";
  scheduleTicketResults.innerHTML = visibleTickets
    .map((ticket, index) => {
      const ticketKey = getTicketKey(ticket);
      const isAdded = scheduledTicketIds.has(ticketKey);
      const locationLabel = getTicketDisplayLocation(ticket);
      const colorClass = `schedule-ticket-card-variant-${index % 3}`;

      return `
        <article class="entry-card ticket-picker-card schedule-ticket-card ${colorClass}">
          <div class="entry-meta">
            ${locationLabel ? `<p class="ticket-site-pill">Site: ${escapeTicketFilterValue(locationLabel)}</p>` : ""}
            <p class="ticket-number-pill">Ticket # ${escapeTicketFilterValue(ticket.number || ticket.id || "Unknown")}</p>
            <p class="ticket-description">${escapeTicketFilterValue(getTicketDescription(ticket))}</p>
            ${ticket.status ? `<p class="entry-pill">Status: ${escapeTicketFilterValue(ticket.status)}</p>` : ""}
            ${ticket.createdAt ? `<p>Created: ${escapeTicketFilterValue(formatDisplayDate(ticket.createdAt.slice(0, 10)))}</p>` : ""}
            ${ticket.dueAt ? `<p>Due: ${escapeTicketFilterValue(formatDisplayDate(ticket.dueAt.slice(0, 10)))}</p>` : ""}
          </div>
          <div class="entry-inline-actions">
            <button
              class="${isAdded ? "back-button ticket-selected-button" : "submit-button"}"
              type="button"
              data-schedule-ticket-add="${escapeTicketFilterValue(ticketKey)}"
              ${isAdded ? "disabled" : ""}
            >
              ${isAdded ? "Added" : "Add Ticket"}
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderScheduleScreen() {
  ensureScheduleCalendarMonth();
  scheduleDateInput.min = getTomorrowIsoDate();
  scheduleDateInput.value = scheduleSelectedDate;
  updateScheduleTaskTypePanels();
  scheduleCancelCustomTaskButton.classList.toggle("hidden", !editingScheduleCustomTaskId);
  scheduleAddCustomTaskButton.textContent = editingScheduleCustomTaskId ? "Save Custom Task" : "Add Custom Task";
  renderScheduleCalendar();

  const hasOpenDay = scheduleDayOpened && isFutureScheduleDate(scheduleSelectedDate);
  schedulePickerPanel.classList.toggle("hidden", hasOpenDay);
  scheduleCalendarPanel.classList.toggle("hidden", hasOpenDay);

  if (!isFutureScheduleDate(scheduleSelectedDate)) {
    scheduleDayOpened = false;
    hideScheduleStatus();
    scheduleDayPanel.classList.add("hidden");
    scheduleTaskBuilder.classList.add("hidden");
    scheduleTasksPanel.classList.add("hidden");
    renderScheduleTasks();
    renderScheduleTicketResults();
    return;
  }

  const dayState = getScheduleDayState(scheduleSelectedDate);
  const tasks = dayState.tasks;
  scheduleDayPanel.classList.remove("hidden");
  scheduleTaskBuilder.classList.remove("hidden");
  scheduleDayTitle.textContent = formatDisplayDate(scheduleSelectedDate);
  scheduleDaySummary.textContent = `${tasks.length} task${tasks.length === 1 ? "" : "s"} scheduled for this day.`;
  scheduleDeleteDayButton.disabled = !tasks.length;
  scheduleTicketSearchInput.value = dayState.ticketSearch;
  scheduleDateSortSelect.value = dayState.ticketSort;
  renderScheduleSiteOptions();
  renderScheduleTasks();
  renderScheduleTicketResults();
}

async function fetchTicketDiscoveryData(options = {}) {
  const pageDepth = Math.max(1, Number(options.pages || scheduleTicketPageDepth || 10));
  const result = await fetch(`/api/sync-tickets?pages=${encodeURIComponent(pageDepth)}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });
  const data = await result.json();

  if (!result.ok || !data.ok) {
    const error = new Error(data.message || "Ticket sync failed.");
    error.detail = data.detail || "No ticket data loaded.";
    throw error;
  }

  ticketDiscoveryData = data;
  writeStoredTicketDiscovery(data);
  return data;
}

async function ensureScheduleTicketsLoaded() {
  if (!scheduleSelectedDate || !isFutureScheduleDate(scheduleSelectedDate)) {
    return;
  }

  if (scheduleTicketsLoading) {
    return;
  }

  if (getAvailableTickets().length) {
    hideScheduleStatus();
    renderScheduleScreen();
    return;
  }

  scheduleTicketsLoading = true;
  setScheduleStatus("Loading Expansive tickets for the schedule...", "warning");

  try {
    const data = await fetchTicketDiscoveryData();
    renderScheduleScreen();
    setScheduleStatus(data.message || "Expansive tickets loaded for scheduling.", "success");
  } catch (error) {
    console.error(error);
    renderScheduleScreen();
    setScheduleStatus(
      error?.message || "Could not load Expansive tickets for the schedule.",
      "error"
    );
  } finally {
    scheduleTicketsLoading = false;
  }
}

async function fetchOlderScheduleTickets() {
  if (scheduleTicketsLoading) {
    return;
  }

  scheduleTicketPageDepth = Math.min(scheduleTicketPageDepth + 10, 40);
  setScheduleStatus(`Loading older tickets up to ${scheduleTicketPageDepth} pages...`, "warning");

  try {
    const data = await fetchTicketDiscoveryData({ pages: scheduleTicketPageDepth });
    renderScheduleScreen();
    setScheduleStatus(data.message || "Older Expansive tickets loaded.", "success");
  } catch (error) {
    console.error(error);
    setScheduleStatus(error?.message || "Could not load older Expansive tickets.", "error");
  }
}

function clearDayScheduleImportPrompt() {
  if (!dayScheduleImportCard || !dayScheduleImportSummary) {
    return;
  }

  dayScheduleImportCard.classList.add("hidden");
  dayScheduleImportSummary.textContent = "This day has scheduled tasks ready to import.";
}

function showDayScheduleImportPrompt(dateValue) {
  if (!dayScheduleImportCard || !dayScheduleImportSummary) {
    return;
  }

  const tasks = getScheduleTasksForDate(dateValue);

  if (!tasks.length || dismissedScheduleImportDate === dateValue || editingDayEntryId) {
    dayScheduleImportCard.classList.add("hidden");
    return;
  }

  dayScheduleImportSummary.textContent = `${formatDisplayDate(dateValue)} has ${getScheduleTaskSummary(
    tasks
  )} ready to import.`;
  dayScheduleImportCard.classList.remove("hidden");
}

function refreshDayScheduleImportPrompt() {
  const selectedDate = String(workDateInput.value || "").trim();

  if (!selectedDate) {
    clearDayScheduleImportPrompt();
    return;
  }

  showDayScheduleImportPrompt(selectedDate);
}

function buildImportedScheduleTicket(task) {
  const matchingTicket = findTicketById(task.ticketId || task.ticketNumber || task.id);

  if (matchingTicket) {
    return matchingTicket;
  }

  return {
    id: String(task.ticketId || task.id || task.ticketNumber || ""),
    number: String(task.ticketNumber || task.ticketId || task.id || ""),
    title: String(task.description || "").trim(),
    description: String(task.description || "").trim(),
    location: String(task.site || "").trim(),
    status: String(task.status || "").trim(),
    createdAt: String(task.createdAt || "").trim(),
    dueAt: String(task.dueAt || "").trim(),
  };
}

function importScheduleIntoDay() {
  const selectedDate = String(workDateInput.value || "").trim();
  const tasks = getScheduleTasksForDate(selectedDate);

  if (!selectedDate || !tasks.length) {
    clearDayScheduleImportPrompt();
    return;
  }

  const ticketTasks = tasks.filter((task) => task.type === "ticket");
  const customTasks = tasks.filter((task) => task.type === "custom");

  if (ticketTasks.length) {
    dayRelatedInputs.forEach((input) => {
      input.checked = input.value === "expansive";
    });

    ticketTasks.forEach((task) => {
      const importedTicket = buildImportedScheduleTicket(task);
      const ticketKey = getTicketKey(importedTicket);

      if (!selectedDayTickets.some((item) => getTicketKey(item) === ticketKey)) {
        selectedDayTickets.push(importedTicket);
      }
    });

    updateDayReferenceField();
    syncDayTicketReferenceText();
    renderSelectedDayTicket();
    renderDayTicketPicker();
  }

  if (customTasks.length) {
    const existingText = String(commentsText.value || "").trim();
    const customText = customTasks.map((task) => task.text).filter(Boolean).join("\n");
    commentsText.value = [existingText, customText].filter(Boolean).join(existingText ? "\n" : "");
    updateCommentsPreview();
  }

  dismissedScheduleImportDate = selectedDate;
  clearDayScheduleImportPrompt();
  setSaveStatus("Schedule imported. You can still add more tickets, comments, and attachments.", "success");
}

function updateSelectedScheduleDate(dateValue) {
  scheduleSelectedDate = dateValue;
  writeStoredScheduleSelectedDate(scheduleSelectedDate);
}

async function openScheduledDate(dateValue) {
  if (!dateValue) {
    return;
  }

  scheduleDayOpened = true;
  scheduleDateInput.value = dateValue;
  updateSelectedScheduleDate(dateValue);
  syncScheduleCalendarToDate(dateValue);
  renderScheduleScreen();

  await ensureScheduleTicketsLoaded();

  requestAnimationFrame(() => {
    scheduleDayPanel?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function closeScheduledDateView() {
  scheduleDayOpened = false;
  renderScheduleScreen();
  requestAnimationFrame(() => {
    scheduleCalendarPanel?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function goToSchedulePage(nextPage) {
  if (!scheduleSelectedDate) {
    return;
  }

  const filteredTickets = getScheduleFilteredTickets();
  const pageCount = Math.max(1, Math.ceil(filteredTickets.length / 3));
  const clampedPage = Math.min(Math.max(1, Number(nextPage || 1)), pageCount);
  persistScheduleDayState(scheduleSelectedDate, { ticketPage: clampedPage }, { silent: true });
  renderScheduleTicketResults();
}

function clearScheduleCustomTaskEdit() {
  editingScheduleCustomTaskId = "";
  scheduleCustomText.value = "";
  renderScheduleScreen();
}

async function addScheduleCustomTask() {
  if (!scheduleSelectedDate || !isFutureScheduleDate(scheduleSelectedDate)) {
    setScheduleStatus("Choose a future day before adding a custom task.", "error");
    return;
  }

  const text = String(scheduleCustomText.value || "").trim();
  const isEditingCustomTask = Boolean(editingScheduleCustomTaskId);

  if (!text) {
    setScheduleStatus("Please type the custom task before adding it.", "error");
    return;
  }

  const dayState = getScheduleDayState(scheduleSelectedDate);
  const nextTasks = editingScheduleCustomTaskId
    ? dayState.tasks.map((task) =>
        task.id === editingScheduleCustomTaskId
          ? {
              ...task,
              type: "custom",
              text,
            }
          : task
      )
    : [
        ...dayState.tasks,
        {
          id: `custom-${Date.now()}`,
          type: "custom",
          text,
          createdAt: new Date().toISOString(),
        },
      ];
  const savedOnline = await persistScheduleDayState(scheduleSelectedDate, {
    tasks: nextTasks,
  });
  editingScheduleCustomTaskId = "";
  scheduleCustomText.value = "";
  renderScheduleScreen();
  setScheduleStatus(
    savedOnline
      ? isEditingCustomTask
        ? "Custom task updated online."
        : "Custom task added to the online schedule."
      : isEditingCustomTask
        ? "Custom task updated in this browser."
        : "Custom task added in this browser.",
    savedOnline ? "success" : "warning"
  );
}

async function addScheduleTicketTask(ticketId) {
  if (!scheduleSelectedDate || !isFutureScheduleDate(scheduleSelectedDate)) {
    setScheduleStatus("Choose a future day before adding a ticket.", "error");
    return;
  }

  const ticket = getAvailableTickets().find(
    (item) => String(item.id) === String(ticketId) || String(item.number) === String(ticketId)
  );

  if (!ticket) {
    setScheduleStatus("That ticket could not be found. Try loading tickets again.", "error");
    return;
  }

  const dayState = getScheduleDayState(scheduleSelectedDate);
  const ticketKey = getTicketKey(ticket);

  if (dayState.tasks.some((task) => String(task.ticketId || "") === ticketKey)) {
    setScheduleStatus("That ticket is already scheduled for this day.", "warning");
    return;
  }

  const savedOnline = await persistScheduleDayState(scheduleSelectedDate, {
    tasks: [
      ...dayState.tasks,
      {
        id: `ticket-${ticketKey}`,
        type: "ticket",
        ticketId: ticketKey,
        ticketNumber: String(ticket.number || ticket.id || ""),
        description: getTicketDescription(ticket),
        site: getTicketDisplayLocation(ticket),
        status: String(ticket.status || ""),
        createdAt: String(ticket.createdAt || ""),
        dueAt: String(ticket.dueAt || ""),
      },
    ],
  });
  renderScheduleScreen();
  setScheduleStatus(
    `Ticket # ${ticket.number || ticket.id || "Unknown"} added to the ${
      savedOnline ? "online schedule" : "browser schedule"
    }.`,
    savedOnline ? "success" : "warning"
  );
}

async function removeScheduleTask(taskId) {
  if (!scheduleSelectedDate) {
    return;
  }

  const dayState = getScheduleDayState(scheduleSelectedDate);

  if (editingScheduleCustomTaskId === taskId) {
    editingScheduleCustomTaskId = "";
    scheduleCustomText.value = "";
  }

  const savedOnline = await persistScheduleDayState(scheduleSelectedDate, {
    tasks: dayState.tasks.filter((task) => task.id !== taskId),
  });
  renderScheduleScreen();
  setScheduleStatus(
    savedOnline ? "Task removed from the online schedule." : "Task removed in this browser.",
    savedOnline ? "success" : "warning"
  );
}

function editScheduleTask(taskId) {
  if (!scheduleSelectedDate) {
    return;
  }

  const task = getScheduleDayState(scheduleSelectedDate).tasks.find((item) => item.id === taskId);

  if (!task || task.type !== "custom") {
    setScheduleStatus("Only custom tasks can be edited directly right now.", "warning");
    return;
  }

  editingScheduleCustomTaskId = taskId;
  scheduleTaskTypeInputs.forEach((input) => {
    input.checked = input.value === "custom";
  });
  scheduleCustomText.value = task.text;
  updateScheduleTaskTypePanels();
  renderScheduleScreen();
  scheduleCustomText.focus();
  setScheduleStatus("Editing custom task.", "warning");
}

async function deleteScheduledDay() {
  if (!scheduleSelectedDate) {
    return;
  }

  const dayState = getScheduleDayState(scheduleSelectedDate);

  if (!dayState.tasks.length) {
    setScheduleStatus("There is nothing scheduled on this day yet.", "warning");
    return;
  }

  const confirmed = window.confirm(
    `Delete all scheduled tasks for ${formatDisplayDate(scheduleSelectedDate)}?`
  );

  if (!confirmed) {
    return;
  }

  const savedOnline = await persistScheduleDayState(scheduleSelectedDate, {
    ...getEmptyScheduleDayState(),
    tasks: [],
    ticketSite: "",
    ticketSearch: "",
    ticketSort: "desc",
    ticketPage: 1,
  });
  editingScheduleCustomTaskId = "";
  scheduleCustomText.value = "";
  renderScheduleScreen();
  setScheduleStatus(
    savedOnline ? "Scheduled day cleared online." : "Scheduled day cleared in this browser.",
    savedOnline ? "success" : "warning"
  );
}

function editSelectedScheduledDay() {
  if (!scheduleSelectedDate) {
    return;
  }

  scheduleTaskBuilder.scrollIntoView({ behavior: "smooth", block: "start" });
  setScheduleStatus("Edit this day below. You can add tickets, edit custom tasks, or remove items.", "success");
}

async function handleScheduleDateChange() {
  const nextDate = String(scheduleDateInput.value || "").trim();

  if (!nextDate) {
    updateSelectedScheduleDate("");
    renderScheduleScreen();
    hideScheduleStatus();
    return;
  }

  if (!isFutureScheduleDate(nextDate)) {
    scheduleDateInput.value = "";
    updateSelectedScheduleDate("");
    renderScheduleScreen();
    setScheduleStatus("Please choose a future day after July 23, 2026.", "error");
    return;
  }

  await openScheduledDate(nextDate);
}

function setArchivedItemsFilter(filterValue = "day") {
  archivedItemsFilter = filterValue === "receipt" ? "receipt" : "day";

  if (archivedItemsFilter === "receipt") {
    archivedItemsEyebrow.textContent = "Invoiced Receipts";
    archivedItemsTitle.textContent = "Search and Retrieve Receipts";
    archivedSearchLabel.textContent = "Search invoiced receipts";
    archivedSearchInput.placeholder =
      "Search by date, location, QuickBooks invoice, ticket, receipt file name";
    return;
  }

  archivedItemsEyebrow.textContent = "Invoiced Days";
  archivedItemsTitle.textContent = "Search and Retrieve Days";
  archivedSearchLabel.textContent = "Search invoiced days";
  archivedSearchInput.placeholder =
    "Search by date, location, QuickBooks invoice, comment, ticket, employee, file name";
}

function showScreen(screenName) {
  currentScreenName = screenName;
  Object.entries(screens).forEach(([name, element]) => {
    element.classList.toggle("hidden", name !== screenName);
  });

  developerCreditCard.classList.toggle("hidden", screenName !== "home");

  if (screenName === "record-day") {
    updateRecordDayStep();
  }

  if (screenName === "record-purchase") {
    if (!editingPurchaseEntryId) {
      resetRecordPurchaseForm();
    }
    updateRecordPurchaseStep();
    checkPurchaseSupabaseReady();
  }

  if (screenName === "check-hours") {
    loadCheckHoursEntries();
  }

  if (screenName === "check-receipts") {
    loadCheckReceiptsEntries();
  }

  if (screenName === "tickets") {
    renderTicketsPlaceholder();
  }

  if (screenName === "schedule") {
    scheduleDayOpened = false;
    renderScheduleScreen();
    loadScheduleEntriesFromSupabase();
    ensureScheduleTicketsLoaded();
  }

  if (screenName === "archived-items") {
    loadArchivedItems();
  }

  if (screenName === "settings") {
    renderSettingsEmployees();
    loadEmployeeProfilesFromSupabase();
  }
}

function maybeStartFreshRecordPurchase() {
  if (!editingPurchaseEntryId) {
    resetRecordPurchaseForm();
  }
}

function maybeStartFreshRecordDay() {
  if (recordDayCompleted || !savedEntryPanel.classList.contains("hidden")) {
    resetRecordDayForm();
  }
}

function formatSavedDayTitle(dateValue) {
  if (!dateValue) {
    return "Day Recorded";
  }

  const parsedDate = new Date(`${dateValue}T12:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return `Day ${dateValue} Recorded`;
  }

  return `Day ${parsedDate.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })} Recorded`;
}

function formatSavedPurchaseTitle(dateValue) {
  if (!dateValue) {
    return "Purchase Recorded";
  }

  const parsedDate = new Date(`${dateValue}T12:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return `Purchase ${dateValue} Recorded`;
  }

  return `Purchase ${parsedDate.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })} Recorded`;
}

function formatDisplayDate(dateValue) {
  if (!dateValue) {
    return "Unknown date";
  }

  const parsedDate = new Date(`${dateValue}T12:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return dateValue;
  }

  return parsedDate.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function formatShortDate(dateValue) {
  if (!dateValue) {
    return "";
  }

  const parsedDate = new Date(`${dateValue}T12:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return dateValue;
  }

  return parsedDate.toLocaleDateString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
  });
}

function formatCurrency(value) {
  return Number(value || 0).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}

function slugifyEmployeeName(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeEmployeeProfile(employee, fallbackIndex = 0) {
  const firstName = String(employee.firstName || employee.name || "").trim();
  const lastName = String(employee.lastName || "").trim();
  const id =
    String(employee.id || "").trim() ||
    slugifyEmployeeName(`${firstName}-${lastName}`) ||
    `employee-${fallbackIndex}`;

  return {
    id,
    firstName,
    lastName,
    rate: Number(employee.rate || 0),
  };
}

function readStoredEmployees() {
  try {
    const rawValue = localStorage.getItem(employeeProfilesStorageKey);
    const parsedValue = rawValue ? JSON.parse(rawValue) : null;

    if (!Array.isArray(parsedValue) || !parsedValue.length) {
      return defaultEmployees.map((employee, index) => normalizeEmployeeProfile(employee, index));
    }

    return parsedValue.map((employee, index) => normalizeEmployeeProfile(employee, index));
  } catch (_error) {
    return defaultEmployees.map((employee, index) => normalizeEmployeeProfile(employee, index));
  }
}

function writeStoredEmployees(nextEmployees) {
  localStorage.setItem(employeeProfilesStorageKey, JSON.stringify(nextEmployees));
}

function saveEmployees(nextEmployees) {
  employees = nextEmployees.map((employee, index) => normalizeEmployeeProfile(employee, index));
  writeStoredEmployees(employees);
}

function mergeEmployeeProfiles(baseEmployees, overrideEmployees) {
  const employeeMap = new Map();

  baseEmployees.forEach((employee, index) => {
    const normalized = normalizeEmployeeProfile(employee, index);
    employeeMap.set(normalized.id, normalized);
  });

  overrideEmployees.forEach((employee, index) => {
    const normalized = normalizeEmployeeProfile(employee, index);
    const existing = employeeMap.get(normalized.id) || {};
    employeeMap.set(normalized.id, {
      ...existing,
      ...normalized,
    });
  });

  return [...employeeMap.values()];
}

function getEmployeeFullName(employee) {
  return `${employee.firstName} ${employee.lastName}`.trim();
}

function getEmployeeLabel(employee) {
  return getEmployeeFullName(employee) || employee.firstName || "Unnamed employee";
}

function getEmployeeRate(employee) {
  return Number(employee.rate || 0);
}

function getEmployeeById(employeeId) {
  return employees.find((employee) => employee.id === employeeId) || null;
}

function readStoredDayEntries() {
  try {
    const rawValue = localStorage.getItem(dayEntriesStorageKey);
    const parsedValue = rawValue ? JSON.parse(rawValue) : [];
    return Array.isArray(parsedValue) ? parsedValue : [];
  } catch (_error) {
    return [];
  }
}

function writeStoredDayEntries(entries) {
  localStorage.setItem(dayEntriesStorageKey, JSON.stringify(entries));
}

function readStoredPurchaseEntries() {
  try {
    const rawValue = localStorage.getItem(purchaseEntriesStorageKey);
    const parsedValue = rawValue ? JSON.parse(rawValue) : [];
    return Array.isArray(parsedValue) ? parsedValue : [];
  } catch (_error) {
    return [];
  }
}

function writeStoredPurchaseEntries(entries) {
  localStorage.setItem(purchaseEntriesStorageKey, JSON.stringify(entries));
}

function readStoredArchivedIds(storageKey) {
  try {
    const rawValue = localStorage.getItem(storageKey);
    const parsedValue = rawValue ? JSON.parse(rawValue) : [];
    return new Set(Array.isArray(parsedValue) ? parsedValue.filter(Boolean) : []);
  } catch (_error) {
    return new Set();
  }
}

function writeStoredArchivedIds(storageKey, values) {
  localStorage.setItem(storageKey, JSON.stringify([...values].sort()));
}

function upsertStoredDayEntry(entry) {
  const entries = readStoredDayEntries();
  const nextEntries = entries.filter((item) => item.id !== entry.id);
  nextEntries.unshift(entry);
  writeStoredDayEntries(nextEntries);
  unhideDeletedDayEntry(entry.id);

  if (!entry.archivedAt) {
    const archivedIds = readStoredArchivedIds(archivedDayIdsStorageKey);
    archivedIds.delete(entry.id);
    writeStoredArchivedIds(archivedDayIdsStorageKey, archivedIds);
  }
}

function deleteStoredDayEntry(entryId) {
  const nextEntries = readStoredDayEntries().filter((entry) => entry.id !== entryId);
  writeStoredDayEntries(nextEntries);
  const archivedIds = readStoredArchivedIds(archivedDayIdsStorageKey);
  archivedIds.delete(entryId);
  writeStoredArchivedIds(archivedDayIdsStorageKey, archivedIds);
}

function hideDeletedDayEntry(entryId) {
  const deletedIds = readStoredArchivedIds(deletedDayIdsStorageKey);
  deletedIds.add(entryId);
  writeStoredArchivedIds(deletedDayIdsStorageKey, deletedIds);
}

function unhideDeletedDayEntry(entryId) {
  const deletedIds = readStoredArchivedIds(deletedDayIdsStorageKey);
  deletedIds.delete(entryId);
  writeStoredArchivedIds(deletedDayIdsStorageKey, deletedIds);
}

function replaceEditedDayEntry(previousEntryId, nextEntry) {
  if (previousEntryId && previousEntryId !== nextEntry.id) {
    deleteStoredDayEntry(previousEntryId);
  }

  upsertStoredDayEntry(nextEntry);
  dayEntriesCache = dayEntriesCache
    .filter((entry) => entry.id !== previousEntryId && entry.id !== nextEntry.id)
    .concat(nextEntry)
    .sort((left, right) => right.date.localeCompare(left.date));
}

function upsertStoredPurchaseEntry(entry) {
  const entries = readStoredPurchaseEntries();
  const nextEntries = entries.filter((item) => item.id !== entry.id);
  nextEntries.unshift(entry);
  writeStoredPurchaseEntries(nextEntries);

  if (!entry.archivedAt) {
    const archivedIds = readStoredArchivedIds(archivedReceiptIdsStorageKey);
    archivedIds.delete(entry.id);
    writeStoredArchivedIds(archivedReceiptIdsStorageKey, archivedIds);
  }
}

function replaceEditedPurchaseEntry(previousEntryId, nextEntry) {
  if (previousEntryId && previousEntryId !== nextEntry.id) {
    const nextEntries = readStoredPurchaseEntries().filter((entry) => entry.id !== previousEntryId);
    writeStoredPurchaseEntries(nextEntries);
  }

  upsertStoredPurchaseEntry(nextEntry);
  purchaseEntriesCache = purchaseEntriesCache
    .filter((entry) => entry.id !== previousEntryId && entry.id !== nextEntry.id)
    .concat(nextEntry)
    .sort((left, right) => right.date.localeCompare(left.date));
}

function deleteStoredPurchaseEntry(entryId) {
  const nextEntries = readStoredPurchaseEntries().filter((entry) => entry.id !== entryId);
  writeStoredPurchaseEntries(nextEntries);
  const archivedIds = readStoredArchivedIds(archivedReceiptIdsStorageKey);
  archivedIds.delete(entryId);
  writeStoredArchivedIds(archivedReceiptIdsStorageKey, archivedIds);
}

function archiveStoredDayEntries(entryIds, quickbooksInvoiceNumber = "") {
  const entryIdSet = new Set(entryIds);
  const nextEntries = readStoredDayEntries().map((entry) =>
    entryIdSet.has(entry.id)
      ? {
          ...entry,
          archivedAt: new Date().toISOString(),
          quickbooksInvoiceNumber: quickbooksInvoiceNumber || entry.quickbooksInvoiceNumber || "",
        }
      : entry
  );
  writeStoredDayEntries(nextEntries);
  const archivedIds = readStoredArchivedIds(archivedDayIdsStorageKey);
  entryIds.forEach((id) => archivedIds.add(id));
  writeStoredArchivedIds(archivedDayIdsStorageKey, archivedIds);
}

function archiveStoredPurchaseEntries(entryIds, quickbooksInvoiceNumber = "") {
  const entryIdSet = new Set(entryIds);
  const nextEntries = readStoredPurchaseEntries().map((entry) =>
    entryIdSet.has(entry.id)
      ? {
          ...entry,
          archivedAt: new Date().toISOString(),
          quickbooksInvoiceNumber: quickbooksInvoiceNumber || entry.quickbooksInvoiceNumber || "",
        }
      : entry
  );
  writeStoredPurchaseEntries(nextEntries);
  const archivedIds = readStoredArchivedIds(archivedReceiptIdsStorageKey);
  entryIds.forEach((id) => archivedIds.add(id));
  writeStoredArchivedIds(archivedReceiptIdsStorageKey, archivedIds);
}

function restoreStoredDayEntries(entryIds) {
  const entryIdSet = new Set(entryIds);
  const nextEntries = readStoredDayEntries().map((entry) =>
    entryIdSet.has(entry.id) ? { ...entry, archivedAt: null } : entry
  );
  writeStoredDayEntries(nextEntries);
  const archivedIds = readStoredArchivedIds(archivedDayIdsStorageKey);
  entryIds.forEach((id) => archivedIds.delete(id));
  writeStoredArchivedIds(archivedDayIdsStorageKey, archivedIds);
}

function restoreStoredPurchaseEntries(entryIds) {
  const entryIdSet = new Set(entryIds);
  const nextEntries = readStoredPurchaseEntries().map((entry) =>
    entryIdSet.has(entry.id) ? { ...entry, archivedAt: null } : entry
  );
  writeStoredPurchaseEntries(nextEntries);
  const archivedIds = readStoredArchivedIds(archivedReceiptIdsStorageKey);
  entryIds.forEach((id) => archivedIds.delete(id));
  writeStoredArchivedIds(archivedReceiptIdsStorageKey, archivedIds);
}

function buildLocalDayEntry(payload, saveResult) {
  return {
    id: saveResult.id || payload.id || `local-${payload.date}-${Date.now()}`,
    date: payload.date,
    location: payload.location,
    comments: payload.comments,
    relatedReference: payload.relatedReference,
    relatedDescription: payload.relatedDescription || "",
    quickbooksInvoiceNumber: payload.quickbooksInvoiceNumber || "",
    employees: payload.employees,
    attachments: payload.attachments,
    createdAt: payload.createdAt || saveResult.createdAt || new Date().toISOString(),
    archivedAt: payload.archivedAt || null,
  };
}

function buildLocalPurchaseEntry(payload, saveResult) {
  return {
    id: saveResult.id || payload.id || `purchase-${payload.date}-${Date.now()}`,
    date: payload.date,
    location: payload.location || "",
    relatedReference: payload.relatedReference,
    receipts: payload.receipts,
    total: Number(payload.total || 0),
    analysisText: payload.analysisText || "",
    notes: payload.notes || "",
    quickbooksInvoiceNumber: payload.quickbooksInvoiceNumber || "",
    createdAt: payload.createdAt || saveResult.createdAt || new Date().toISOString(),
    archivedAt: payload.archivedAt || null,
  };
}

function parsePurchaseReceiptText(rawValue) {
  const text = String(rawValue || "").trim();

  if (!text) {
    return { analysisText: "", notes: "" };
  }

  if (text.startsWith("{")) {
    try {
      const parsed = JSON.parse(text);
      return {
        analysisText: String(parsed.analysisText || ""),
        notes: String(parsed.notes || ""),
      };
    } catch (_error) {
      // Fall back to legacy plain-text behavior.
    }
  }

  return { analysisText: text, notes: "" };
}

function serializePurchaseReceiptText(payload) {
  const analysisText = String(payload.analysisText || "").trim();
  const notes = String(payload.notes || "").trim();

  if (!analysisText && !notes) {
    return "";
  }

  return JSON.stringify({ analysisText, notes });
}

function formatLocationDisplay(locationValue) {
  return String(locationValue || "")
    .split("|")
    .map((part) => part.trim())
    .filter(Boolean)
    .join(", ");
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function dedupeEntryEmployees(items) {
  const nextItems = [];
  const seen = new Set();

  (items || []).forEach((item) => {
    const key = String(item.employeeId || item.employee || "")
      .trim()
      .toLowerCase();

    if (!key || seen.has(key)) {
      return;
    }

    seen.add(key);
    nextItems.push(item);
  });

  return nextItems;
}

function isUuid(value) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    String(value || "").trim()
  );
}

function getEntryTotalHours(entry) {
  return dedupeEntryEmployees(entry.employees || []).reduce((sum, item) => sum + Number(item.hours || 0), 0);
}

function shouldUseLiveEmployeeRates(entry) {
  return Boolean(entry && !entry.archivedAt && !entry.quickbooksInvoiceNumber);
}

function getEntryEmployeeRate(item, entry) {
  if (shouldUseLiveEmployeeRates(entry)) {
    return Number(getEmployeeById(item.employeeId || "")?.rate ?? item.rate ?? 0);
  }

  return Number(item.rate ?? getEmployeeById(item.employeeId || "")?.rate ?? 0);
}

function getEntryEmployeeCost(item, entry) {
  const rate = getEntryEmployeeRate(item, entry);
  return Number(item.hours || 0) * rate;
}

function getEntryTotalCost(entry) {
  return dedupeEntryEmployees(entry.employees || []).reduce(
    (sum, item) => sum + getEntryEmployeeCost(item, entry),
    0
  );
}

function formatDaySummary(entry) {
  const employeeLine = dedupeEntryEmployees(entry.employees || [])
    .map((item) => `${item.employee}: ${item.hours} hours`)
    .join(", ");
  const attachmentLinks = (entry.attachments || [])
    .map((item) => (item.url ? `${item.name}: ${item.url}` : item.name))
    .join("\n");

  return [
    `Date: ${formatDisplayDate(entry.date)}`,
    `Location: ${formatLocationDisplay(entry.location) || "None"}`,
    `Employees: ${employeeLine || "None"}`,
    `Total Hours: ${getEntryTotalHours(entry).toFixed(2)}`,
    `Total Day: ${formatCurrency(getEntryTotalCost(entry))}`,
    `Ticket #: ${entry.relatedReference || "None"}`,
    `Ticket Description: ${entry.relatedDescription || "None"}`,
    `QuickBooks Invoice #: ${entry.quickbooksInvoiceNumber || "None"}`,
    `Comment: ${entry.comments || "None"}`,
    `Attachment Links: ${attachmentLinks || "None"}`,
  ].join("\n");
}

function formatPurchaseSummary(entry) {
  const attachmentCount = entry.receipts?.length || 0;
  const receiptLinks = (entry.receipts || [])
    .map((item) => (item.url ? `${item.name}: ${item.url}` : item.name))
    .join("\n");

  return [
    `Date: ${formatDisplayDate(entry.date)}`,
    `Location: ${formatLocationDisplay(entry.location) || "None"}`,
    `Reference: ${entry.relatedReference || "None"}`,
    `QuickBooks Invoice #: ${entry.quickbooksInvoiceNumber || "None"}`,
    `Total: ${formatCurrency(entry.total)}`,
    `Note: ${entry.notes || "None"}`,
    `Receipt images: ${attachmentCount}`,
    `Receipt links: ${receiptLinks || "None"}`,
  ].join("\n");
}

function readStoredTicketDiscovery() {
  try {
    const rawValue = localStorage.getItem(ticketDiscoveryStorageKey);
    return rawValue ? JSON.parse(rawValue) : null;
  } catch (_error) {
    return null;
  }
}

function writeStoredTicketDiscovery(data) {
  try {
    localStorage.setItem(ticketDiscoveryStorageKey, JSON.stringify(data));
  } catch (_error) {
    // Ticket sync still works without local caching.
  }
}

function getAvailableTickets() {
  return ticketDiscoveryData?.tickets || readStoredTicketDiscovery()?.tickets || [];
}

function getArchivedDayIds() {
  return readStoredArchivedIds(archivedDayIdsStorageKey);
}

function getArchivedReceiptIds() {
  return readStoredArchivedIds(archivedReceiptIdsStorageKey);
}

function getDeletedDayIds() {
  return readStoredArchivedIds(deletedDayIdsStorageKey);
}

function readStoredRecordedDayDates() {
  try {
    const rawValue = localStorage.getItem(recordedDayDatesStorageKey);
    const parsedValue = rawValue ? JSON.parse(rawValue) : [];
    return Array.isArray(parsedValue) ? parsedValue.filter(Boolean) : [];
  } catch (_error) {
    return [];
  }
}

function writeStoredRecordedDayDates(dates) {
  localStorage.setItem(recordedDayDatesStorageKey, JSON.stringify([...dates].sort()));
}

function addRecordedDayDate(dateValue) {
  if (!dateValue) {
    return;
  }

  recordedDayDates.add(dateValue);
  writeStoredRecordedDayDates(recordedDayDates);
  updateWorkDateLockState();
}

function removeRecordedDayDate(dateValue) {
  if (!dateValue) {
    return;
  }

  recordedDayDates.delete(dateValue);
  writeStoredRecordedDayDates(recordedDayDates);
  updateWorkDateLockState();
}

function isRecordedDay(dateValue) {
  return Boolean(dateValue) && recordedDayDates.has(dateValue);
}

function shouldLockDayEntry(entry) {
  return Boolean(entry && !entry.archivedAt && !entry.quickbooksInvoiceNumber);
}

function updateWorkDateLockState() {
  const selectedDate = workDateInput.value;

  const isEditingSameDate = Boolean(
    editingDayEntryId && editingDayOriginalDate && selectedDate === editingDayOriginalDate
  );

  if (selectedDate && isRecordedDay(selectedDate) && !isEditingSameDate) {
    const message = "That day has already been recorded and is locked.";
    workDateInput.setCustomValidity(message);
    workDateStatus.textContent = message;
    workDateStatus.classList.remove("hidden");
    return;
  }

  workDateInput.setCustomValidity("");
  workDateStatus.textContent = "";
  workDateStatus.classList.add("hidden");
  refreshDayScheduleImportPrompt();
}

async function loadRecordedDayDates() {
  const nextDates = new Set();
  const archivedDayIds = getArchivedDayIds();
  const deletedDayIds = getDeletedDayIds();

  readStoredDayEntries()
    .filter(
      (entry) =>
        shouldLockDayEntry(entry) && !archivedDayIds.has(entry.id) && !deletedDayIds.has(entry.id)
    )
    .forEach((entry) => {
      if (entry.date) {
        nextDates.add(entry.date);
      }
    });

  if (canUseSupabaseSession()) {
    const { data, error } = await supabaseClient
      .from("day_entries")
      .select("work_date, archived_at, quickbooks_invoice_number");

    if (!error && Array.isArray(data)) {
      data.forEach((entry) => {
        if (entry.work_date && !entry.archived_at && !entry.quickbooks_invoice_number) {
          nextDates.add(entry.work_date);
        }
      });
    }
  }

  recordedDayDates = nextDates;
  writeStoredRecordedDayDates(recordedDayDates);
  updateWorkDateLockState();
}

function renderSettingsEmployees() {
  settingsEmployeeList.innerHTML = employees
    .map(
      (employee) => `
        <section class="settings-card" data-employee-settings-id="${employee.id}">
          <label class="field-group field-group-large">
            <span>First name</span>
            <input type="text" data-field="firstName" value="${employee.firstName}" />
          </label>
          <label class="field-group field-group-large">
            <span>Last name</span>
            <input type="text" data-field="lastName" value="${employee.lastName}" />
          </label>
          <label class="field-group field-group-large">
            <span>Rate</span>
            <input
              type="number"
              inputmode="decimal"
              min="0"
              step="0.01"
              data-field="rate"
              value="${Number(employee.rate || 0).toFixed(2)}"
            />
          </label>
        </section>
      `
    )
    .join("");
}

function saveSettings() {
  const nextEmployees = [...settingsEmployeeList.querySelectorAll("[data-employee-settings-id]")]
    .map((card, index) =>
      normalizeEmployeeProfile(
        {
          id: card.dataset.employeeSettingsId,
          firstName: card.querySelector('[data-field="firstName"]').value,
          lastName: card.querySelector('[data-field="lastName"]').value,
          rate: card.querySelector('[data-field="rate"]').value,
        },
        index
      )
    )
    .filter((employee) => employee.firstName);

  persistEmployeeSettings(nextEmployees);
}

async function loadEmployeeProfilesFromSupabase() {
  if (!canUseSupabaseSession()) {
    return false;
  }

  const { data, error } = await supabaseClient
    .from("employee_profiles")
    .select("id, first_name, last_name, hourly_rate")
    .order("created_at", { ascending: true });

  if (error) {
    console.error(error);
    return false;
  }

  const normalizedProfiles = (Array.isArray(data) ? data : []).map((profile, index) =>
    normalizeEmployeeProfile(
      {
        id: profile.id,
        firstName: profile.first_name,
        lastName: profile.last_name,
        rate: profile.hourly_rate,
      },
      index
    )
  );

  if (!normalizedProfiles.length) {
    return true;
  }

  saveEmployees(mergeEmployeeProfiles(defaultEmployees, normalizedProfiles));
  renderEmployees();
  renderHoursFields();
  renderSettingsEmployees();
  return true;
}

async function persistEmployeeSettings(nextEmployees) {
  saveEmployees(nextEmployees);
  renderEmployees();
  renderHoursFields();
  renderSettingsEmployees();
  loadCheckHoursEntries();

  if (!canUseSupabaseSession()) {
    setSettingsStatus("Employee settings saved on this device.", "warning");
    return;
  }

  const rows = nextEmployees.map((employee, index) => {
    const normalized = normalizeEmployeeProfile(employee, index);
    return {
      id: normalized.id,
      first_name: normalized.firstName,
      last_name: normalized.lastName,
      hourly_rate: Number(normalized.rate || 0),
    };
  });

  if (!rows.length) {
    setSettingsStatus("Employee settings saved on this device.", "warning");
    return;
  }

  const { error } = await supabaseClient.from("employee_profiles").upsert(rows, {
    onConflict: "id",
  });

  if (error) {
    console.error(error);
    setSettingsStatus(
      "Employee settings saved on this device, but Supabase could not save them online. Run the latest SQL and check your login.",
      "warning"
    );
    return;
  }

  setSettingsStatus("Employee settings saved online.", "success");
  await loadEmployeeProfilesFromSupabase();
}

function toggleNewEmployeePanel() {
  newEmployeePanel.classList.toggle("hidden");
}

function renderCheckHoursDashboard(entries) {
  if (!checkHoursDashboard) {
    return;
  }

  if (!entries.length) {
    checkHoursDashboard.innerHTML = '<div class="empty-state">No active day stats yet.</div>';
    return;
  }

  const activeLocations = new Set();
  const employeeTotals = new Map();
  const locationTotals = new Map();

  entries.forEach((entry) => {
    const locationName = formatLocationDisplay(entry.location) || "No location";
    activeLocations.add(locationName);

    if (!locationTotals.has(locationName)) {
      locationTotals.set(locationName, { totalHours: 0, employees: new Map() });
    }

    const locationStat = locationTotals.get(locationName);

    (entry.employees || []).forEach((item) => {
      const hours = Number(item.hours || 0);
      const label =
        item.employee || getEmployeeLabel(getEmployeeById(item.employeeId || "") || { firstName: "" });

      locationStat.totalHours += hours;
      locationStat.employees.set(label, (locationStat.employees.get(label) || 0) + hours);
      employeeTotals.set(label, (employeeTotals.get(label) || 0) + hours);
    });
  });

  const totalHours = entries.reduce((sum, entry) => sum + getEntryTotalHours(entry), 0);
  const totalPay = entries.reduce((sum, entry) => sum + getEntryTotalCost(entry), 0);
  const averageHours = entries.length ? totalHours / entries.length : 0;
  const topEmployeeEntry =
    [...employeeTotals.entries()].sort((left, right) => right[1] - left[1])[0] || null;

  const palette = ["#73c98b", "#4f8cff", "#f2a64b", "#d96c8c", "#7d6cff", "#40bfb4"];
  const employeeColors = new Map();
  [...employeeTotals.keys()].forEach((name, index) => {
    employeeColors.set(name, palette[index % palette.length]);
  });

  const summaryCards = [
    { label: "Active Days", value: String(entries.length) },
    { label: "Total Amount", value: formatCurrency(totalPay) },
    { label: "Total Hours", value: totalHours.toFixed(2) },
  ];

  const topEmployees = [...employeeTotals.entries()]
    .sort((left, right) => right[1] - left[1])
    .slice(0, 6)
    .map(
      ([name, hours]) => `
        <div class="hours-dashboard-mini-card">
          <strong>${name}</strong>
          <span>${hours.toFixed(2)} hours</span>
        </div>
      `
    )
    .join("");

  const locationPalette = [
    "#73c98b",
    "#4f8cff",
    "#f2a64b",
    "#d96c8c",
    "#7d6cff",
    "#40bfb4",
    "#f07f4f",
    "#96b94f",
  ];
  const locationEntries = [...locationTotals.entries()].sort(
    (left, right) => right[1].totalHours - left[1].totalHours
  );
  const locationColors = new Map();
  locationEntries.forEach(([locationName], index) => {
    locationColors.set(locationName, locationPalette[index % locationPalette.length]);
  });

  const pieSegments = [];
  let pieOffset = 0;
  locationEntries.forEach(([locationName, stats]) => {
    const color = locationColors.get(locationName) || locationPalette[0];
    const slice = totalHours ? (stats.totalHours / totalHours) * 100 : 0;
    const end = pieOffset + slice;
    pieSegments.push(`${color} ${pieOffset.toFixed(2)}% ${end.toFixed(2)}%`);
    pieOffset = end;
  });

  const locationPieStyle = `background: conic-gradient(${pieSegments.join(", ")});`;
  const locationLegend = locationEntries
    .map(([locationName, stats]) => {
      const color = locationColors.get(locationName) || locationPalette[0];
      const percentage = totalHours ? (stats.totalHours / totalHours) * 100 : 0;

      return `
        <div class="hours-location-legend-item">
          <span class="hours-location-swatch" style="background:${color};"></span>
          <span>${locationName}</span>
          <strong>${stats.totalHours.toFixed(2)}h (${percentage.toFixed(1)}%)</strong>
        </div>
      `;
    })
    .join("");

  const locationCards = locationEntries
    .map(([locationName, stats]) => {
      const segments = [...stats.employees.entries()]
        .sort((left, right) => right[1] - left[1])
        .map(([employeeName, hours]) => {
          const width = stats.totalHours ? Math.max((hours / stats.totalHours) * 100, 8) : 0;
          const color = employeeColors.get(employeeName) || palette[0];

          return `
            <div
              class="hours-location-bar-segment"
              style="width:${width}%; background:${color};"
              title="${employeeName}: ${hours.toFixed(2)} hours"
            ></div>
          `;
        })
        .join("");

      const legend = [...stats.employees.entries()]
        .sort((left, right) => right[1] - left[1])
        .map(([employeeName, hours]) => {
          const color = employeeColors.get(employeeName) || palette[0];
          return `
            <div class="hours-location-legend-item">
              <span class="hours-location-swatch" style="background:${color};"></span>
              <span>${employeeName}</span>
              <strong>${hours.toFixed(2)}h</strong>
            </div>
          `;
        })
        .join("");

      return `
        <article class="hours-location-card">
          <div class="hours-location-head">
            <h3>${locationName}</h3>
            <p>${stats.totalHours.toFixed(2)} total hours</p>
          </div>
          <div class="hours-location-bar">${segments}</div>
          <div class="hours-location-legend">${legend}</div>
        </article>
      `;
    })
    .join("");

  checkHoursDashboard.innerHTML = `
    <section class="hours-summary-card">
      <div class="hours-summary-grid">
        ${summaryCards
          .map(
            (card) => `
              <div class="hours-summary-item">
                <p>${card.label}</p>
                <strong>${card.value}</strong>
              </div>
            `
          )
          .join("")}
      </div>
      <button
        type="button"
        class="back-button hours-dashboard-toggle"
        id="toggle-hours-dashboard-details"
      >
        ${hoursDashboardExpanded ? "Hide Stats" : "See More"}
      </button>
    </section>
    <div class="hours-dashboard-details ${hoursDashboardExpanded ? "" : "hidden"}">
      <div class="hours-dashboard-grid">
        <article class="hours-dashboard-card">
          <p>Locations</p>
          <strong>${activeLocations.size}</strong>
        </article>
        <article class="hours-dashboard-card">
          <p>Average Hours / Day</p>
          <strong>${averageHours.toFixed(2)}</strong>
        </article>
        <article class="hours-dashboard-card">
          <p>Top Person</p>
          <strong>${topEmployeeEntry ? `${topEmployeeEntry[0]} (${topEmployeeEntry[1].toFixed(2)}h)` : "None"}</strong>
        </article>
      </div>
      <section class="hours-dashboard-section">
      <div class="hours-dashboard-heading">
        <h3>Hours by Person</h3>
        <p>Active totals across all recorded days</p>
      </div>
      <div class="hours-dashboard-mini-grid">
        ${topEmployees || '<div class="empty-state">No people totals yet.</div>'}
      </div>
      </section>
      <section class="hours-dashboard-section">
      <div class="hours-dashboard-heading">
        <h3>Combined Location Hours</h3>
        <p>All active hours grouped by location</p>
      </div>
      <div class="hours-pie-layout">
        <div class="hours-location-pie-card">
          <div class="hours-location-pie" style="${locationPieStyle}">
            <div class="hours-location-pie-center">
              <strong>${totalHours.toFixed(2)}</strong>
              <span>Total Hours</span>
            </div>
          </div>
        </div>
        <div class="hours-location-legend">
          ${locationLegend}
        </div>
      </div>
      </section>
      <section class="hours-dashboard-section">
      <div class="hours-dashboard-heading">
        <h3>Hours by Location and Person</h3>
        <p>Each bar shows where the active hours are going</p>
      </div>
      <div class="hours-location-grid">
        ${locationCards}
      </div>
      </section>
    </div>
  `;
}

function toggleHoursDashboardDetails() {
  hoursDashboardExpanded = !hoursDashboardExpanded;
  renderCheckHoursDashboard(dayEntriesCache.filter((entry) => !entry.archivedAt));
}

function renderCheckReceiptsDashboard(entries) {
  if (!checkReceiptsDashboard) {
    return;
  }

  if (!entries.length) {
    checkReceiptsDashboard.innerHTML = '<div class="empty-state">No active receipt stats yet.</div>';
    return;
  }

  const locationTotals = new Map();
  let totalAmount = 0;

  entries.forEach((entry) => {
    const amount = Number(entry.total || 0);
    const locationName = formatLocationDisplay(entry.location) || "No location";
    totalAmount += amount;
    locationTotals.set(locationName, (locationTotals.get(locationName) || 0) + amount);
  });

  const locationEntries = [...locationTotals.entries()].sort((left, right) => right[1] - left[1]);
  const averageReceipt = entries.length ? totalAmount / entries.length : 0;
  const largestReceipt = [...entries].sort((left, right) => Number(right.total || 0) - Number(left.total || 0))[0];
  const palette = ["#73c98b", "#4f8cff", "#f2a64b", "#d96c8c", "#7d6cff", "#40bfb4", "#f07f4f", "#96b94f"];

  const pieSegments = [];
  let pieOffset = 0;
  locationEntries.forEach(([locationName, amount], index) => {
    const color = palette[index % palette.length];
    const slice = totalAmount ? (amount / totalAmount) * 100 : 0;
    const end = pieOffset + slice;
    pieSegments.push(`${color} ${pieOffset.toFixed(2)}% ${end.toFixed(2)}%`);
    pieOffset = end;
  });

  const summaryCards = [
    { label: "Active Receipts", value: String(entries.length) },
    { label: "Total Receipt Value", value: formatCurrency(totalAmount) },
    { label: "Locations", value: String(locationEntries.length) },
    { label: "Average Receipt", value: formatCurrency(averageReceipt) },
    {
      label: "Largest Receipt",
      value: largestReceipt ? formatCurrency(largestReceipt.total) : formatCurrency(0),
    },
    {
      label: "Top Location",
      value: locationEntries[0]
        ? `${locationEntries[0][0]} (${formatCurrency(locationEntries[0][1])})`
        : "None",
    },
  ];

  const legend = locationEntries
    .map(([locationName, amount], index) => {
      const color = palette[index % palette.length];
      const percentage = totalAmount ? (amount / totalAmount) * 100 : 0;
      return `
        <div class="hours-location-legend-item">
          <span class="hours-location-swatch" style="background:${color};"></span>
          <span>${locationName}</span>
          <strong>${formatCurrency(amount)} (${percentage.toFixed(1)}%)</strong>
        </div>
      `;
    })
    .join("");

  checkReceiptsDashboard.innerHTML = `
    <div class="hours-dashboard-grid">
      ${summaryCards
        .map(
          (card) => `
            <article class="hours-dashboard-card">
              <p>${card.label}</p>
              <strong>${card.value}</strong>
            </article>
          `
        )
        .join("")}
    </div>
    <section class="hours-dashboard-section">
      <div class="hours-dashboard-heading">
        <h3>Receipt Value by Location</h3>
        <p>Active receipt totals grouped by location</p>
      </div>
      <div class="hours-pie-layout">
        <div class="hours-location-pie-card">
          <div class="hours-location-pie" style="background: conic-gradient(${pieSegments.join(", ")});">
            <div class="hours-location-pie-center">
              <strong>${formatCurrency(totalAmount)}</strong>
              <span>Total Value</span>
            </div>
          </div>
        </div>
        <div class="hours-location-legend">
          ${legend}
        </div>
      </div>
    </section>
  `;
}

function renderCheckHoursEntries() {
  const visibleEntries = dayEntriesCache.filter((entry) => !entry.archivedAt);

  renderCheckHoursDashboard(visibleEntries);

  if (!visibleEntries.length) {
    checkHoursList.className = "entry-list empty-state";
    checkHoursList.textContent = "No recorded days yet.";
    if (selectAllDaysButton) {
      selectAllDaysButton.textContent = "Select All";
      selectAllDaysButton.disabled = true;
    }
    return;
  }

  checkHoursList.className = "entry-list";
  checkHoursList.innerHTML = visibleEntries
    .map((entry) => {
      const employees = dedupeEntryEmployees(entry.employees || [])
        .map((item) => {
          const label =
            item.employee || getEmployeeLabel(getEmployeeById(item.employeeId || "") || { firstName: "" });
          const liveRate = getEntryEmployeeRate(item, entry);
          return `${label}: ${item.hours}h x $${liveRate.toFixed(2)} = $${getEntryEmployeeCost(item, entry).toFixed(2)}`;
        })
        .join("<br />");
      const attachments = (entry.attachments || [])
        .map((item) => {
          if (item.url) {
            return `<a href="${item.url}" target="_blank" rel="noreferrer">${item.url}</a>`;
          }

          return item.name;
        })
        .join("<br />");

      return `
        <div class="entry-card">
          <div class="entry-select-row">
            <input type="checkbox" data-entry-id="${entry.id}" />
            <div class="entry-meta">
              <h3>${formatDisplayDate(entry.date)}</h3>
              <p>${formatLocationDisplay(entry.location) || "No location"}</p>
              <p class="entry-pill">Total Hours: ${getEntryTotalHours(entry).toFixed(2)}</p>
              <p class="entry-pill">Total Day: $${getEntryTotalCost(entry).toFixed(2)}</p>
              ${entry.relatedReference ? `<p>Ticket #: ${entry.relatedReference}</p>` : ""}
              ${entry.relatedDescription ? `<p>Ticket Description: ${entry.relatedDescription}</p>` : ""}
              ${entry.comments ? `<p>Comment: ${entry.comments}</p>` : ""}
              <div class="entry-employees"><strong>People</strong><span>${employees}</span></div>
              <div class="entry-attachments"><strong>Attachments</strong><span>${attachments || "None"}</span></div>
            </div>
          </div>
          <div class="entry-inline-actions">
            <button class="back-button" type="button" data-edit-day-id="${entry.id}">Edit Day</button>
            <button class="back-button archive-button" type="button" data-delete-day-id="${entry.id}">Delete Day</button>
          </div>
        </div>
      `;
    })
    .join("");

  updateSelectAllDaysButton();
}

function renderCheckReceiptsEntries() {
  const visibleEntries = purchaseEntriesCache.filter((entry) => !entry.archivedAt);

  renderCheckReceiptsDashboard(visibleEntries);

  if (!visibleEntries.length) {
    checkReceiptsList.className = "entry-list empty-state";
    checkReceiptsList.textContent = "No recorded receipts yet.";
    if (selectAllReceiptsButton) {
      selectAllReceiptsButton.textContent = "Select All";
      selectAllReceiptsButton.disabled = true;
    }
    return;
  }

  checkReceiptsList.className = "entry-list";
  checkReceiptsList.innerHTML = visibleEntries
    .map((entry) => {
      const safeId = escapeHtml(entry.id);
      const receiptImage = (entry.receipts || []).find((item) => item.url)?.url || "";
      const receipts = (entry.receipts || [])
        .map((item, index) =>
          item.url
            ? `<div class="receipt-link-row"><a href="${escapeHtml(item.url)}" target="_blank" rel="noreferrer">${escapeHtml(item.name)}</a><button class="back-button receipt-copy-button" type="button" data-copy-receipt-image-index="${index}" data-receipt-id="${safeId}">Copy Link</button></div>`
            : escapeHtml(item.name)
        )
        .join("");
      const analysisText = escapeHtml(entry.analysisText || "No analysis found yet.");
      const safeDisplayDate = escapeHtml(formatDisplayDate(entry.date));
      const safeLocation = escapeHtml(formatLocationDisplay(entry.location) || "No location yet");
      const safeReference = escapeHtml(entry.relatedReference || "");
      const safeInvoice = escapeHtml(entry.quickbooksInvoiceNumber || "");
      const safeDateValue = escapeHtml(entry.date || "");
      const safeNotes = escapeHtml(entry.notes || "");
      const safeTotalValue = escapeHtml(Number(entry.total || 0).toFixed(2));
      return `
        <section class="entry-card receipt-review-card">
          <div class="entry-select-row">
            <input type="checkbox" data-receipt-id="${safeId}" />
            <div class="entry-meta">
              <h3>${safeDisplayDate}</h3>
              <p>${safeLocation}</p>
              <p class="entry-pill">Total Receipt: ${formatCurrency(entry.total)}</p>
              ${entry.relatedReference ? `<p>Ticket #: ${safeReference}</p>` : ""}
              ${entry.quickbooksInvoiceNumber ? `<p>QuickBooks Invoice #: ${safeInvoice}</p>` : ""}
              ${
                receiptImage
                  ? `<button class="receipt-preview-button" type="button" data-view-receipt="${escapeHtml(receiptImage)}" aria-label="Open receipt picture from ${safeDisplayDate}"><img class="receipt-preview-image" src="${escapeHtml(receiptImage)}" alt="Receipt uploaded on ${safeDisplayDate}" /><span>Tap picture to enlarge</span></button>`
                  : ""
              }
              <div class="analysis-block receipt-review-analysis">
                <p class="analysis-label">Receipt analysis</p>
                <pre class="receipt-analysis-output">${analysisText}</pre>
              </div>
              <div class="receipt-review-fields">
                <div class="receipt-copy-field"><label class="field-group"><span>Date</span><input type="date" data-review-receipt-date="${safeId}" value="${safeDateValue}" /></label><button class="back-button receipt-copy-button" type="button" data-copy-receipt-field="date" data-receipt-id="${safeId}">Copy Date</button></div>
                <div class="receipt-copy-field"><label class="field-group"><span>Location</span><select data-review-receipt-location="${safeId}">${buildLocationOptions(entry.location || "")}</select></label><button class="back-button receipt-copy-button" type="button" data-copy-receipt-field="location" data-receipt-id="${safeId}">Copy Location</button></div>
                <div class="receipt-copy-field"><label class="field-group"><span>Total</span><input type="text" inputmode="decimal" autocomplete="off" data-review-receipt-total="${safeId}" value="${safeTotalValue}" /></label><button class="back-button receipt-copy-button" type="button" data-copy-receipt-field="total" data-receipt-id="${safeId}">Copy Total</button></div>
                <label class="field-group receipt-note-field">
                  <span>Notes</span>
                  <textarea data-review-receipt-notes="${safeId}" rows="4" placeholder="Type or dictate notes">${safeNotes}</textarea>
                </label>
              </div>
              <div class="receipt-review-note-actions">
                <button class="submit-button" type="button" data-dictate-receipt-note="${safeId}">Dictate Note</button>
                <button class="back-button archive-button" type="button" data-clear-receipt-note="${safeId}">Clear Note</button>
              </div>
              <div class="entry-attachments"><strong>Receipt Links</strong><div class="receipt-link-list">${receipts || "None"}</div></div>
            </div>
          </div>
          <div class="entry-inline-actions">
            <button class="submit-button" type="button" data-save-receipt-id="${safeId}">Save Receipt</button>
            <button class="back-button" type="button" data-copy-receipt-id="${safeId}">Copy Info</button>
            <button class="back-button archive-button" type="button" data-delete-receipt-id="${safeId}">Delete Receipt</button>
          </div>
          <p class="save-status hidden" data-review-save-status="${safeId}" aria-live="polite"></p>
        </section>
      `;
    })
    .join("");

  updateSelectAllReceiptsButton();
}

function updateSelectAllReceiptsButton() {
  if (!selectAllReceiptsButton) {
    return;
  }

  const checkboxes = [...checkReceiptsList.querySelectorAll('input[type="checkbox"][data-receipt-id]')];

  if (!checkboxes.length) {
    selectAllReceiptsButton.textContent = "Select All";
    selectAllReceiptsButton.disabled = true;
    return;
  }

  const allChecked = checkboxes.every((checkbox) => checkbox.checked);
  selectAllReceiptsButton.textContent = allChecked ? "Clear All" : "Select All";
  selectAllReceiptsButton.disabled = false;
}

function toggleSelectAllReceipts() {
  const checkboxes = [...checkReceiptsList.querySelectorAll('input[type="checkbox"][data-receipt-id]')];

  if (!checkboxes.length) {
    return;
  }

  const shouldSelectAll = checkboxes.some((checkbox) => !checkbox.checked);
  checkboxes.forEach((checkbox) => {
    checkbox.checked = shouldSelectAll;
  });

  updateSelectAllReceiptsButton();
}

function renderTicketsPlaceholder() {
  if (!ticketsList || ticketsList.dataset.loaded === "true") {
    return;
  }

  ticketsList.className = "entry-list empty-state";
  ticketsList.textContent = "Use the big buttons or search box to organize tickets after syncing.";
}

function setTicketViewMode(nextMode) {
  ticketViewMode = nextMode === "location" ? "location" : "time";
  ticketsByTimeButton.classList.toggle("primary", ticketViewMode === "time");
  ticketsByLocationButton.classList.toggle("primary", ticketViewMode === "location");
  ticketSiteFilterField.classList.toggle("hidden", ticketViewMode !== "location");

  if (ticketDiscoveryData) {
    renderTicketsDiscovery(ticketDiscoveryData);
  }
}

function toggleTicketFilterPanel() {
  ticketFilterOpen = !ticketFilterOpen;
  ticketsFilterPanel.classList.toggle("hidden", !ticketFilterOpen);
  ticketsFilterButton.classList.toggle("primary", ticketFilterOpen);
  ticketsFilterButton.textContent = ticketFilterOpen ? "Hide Filter" : "Filter";

  if (ticketFilterOpen && ticketViewMode === "location") {
    ticketSiteFilter.focus();
  }
}

function getSelectedTicketSites() {
  return [...ticketSiteFilter.selectedOptions].map((option) => option.value);
}

function getSelectedTicketStatuses() {
  const selectedStatuses = [...ticketStatusFilter.selectedOptions].map((option) => option.value);
  return selectedStatuses.length ? selectedStatuses : defaultVisibleTicketStatuses;
}

function resetTicketFilters() {
  ticketSearchInput.value = "";
  [...ticketStatusFilter.options].forEach((option) => {
    option.selected = defaultVisibleTicketStatuses.includes(option.value);
  });
  [...ticketSiteFilter.options].forEach((option) => {
    option.selected = false;
  });
  selectedTicketActionIds.clear();
  openTicketActionId = "";
  setTicketViewMode("time");
  setTicketsStatus("Filters reset.", "success");

  if (ticketDiscoveryData) {
    renderTicketsDiscovery(ticketDiscoveryData);
  }
}

function getTicketSiteLabel(ticket) {
  return getTicketDisplayLocation(ticket) || "No site";
}

function getTicketDisplayLocation(ticket) {
  const locationValue = String(ticket.location || "").trim();
  const statusValue = String(ticket.status || "").trim();
  return locationValue && locationValue !== statusValue ? locationValue : "";
}

function getTicketSiteCandidates(ticket) {
  return [getTicketDisplayLocation(ticket)]
    .map((value) => String(value || "").trim())
    .filter(Boolean);
}

function getTicketGroupLabel(ticket) {
  const selectedSites = getSelectedTicketSites();
  const candidates = getTicketSiteCandidates(ticket);
  const selectedMatch = selectedSites.find((site) => candidates.includes(site));
  return selectedMatch || getTicketSiteLabel(ticket);
}

function escapeTicketFilterValue(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function updateTicketSiteFilterOptions(tickets) {
  const selectedSites = new Set(getSelectedTicketSites());
  const siteNames = [...new Set(tickets.flatMap(getTicketSiteCandidates))].sort((left, right) =>
    left.localeCompare(right)
  );

  ticketSiteFilter.innerHTML = siteNames
    .map((siteName) => {
      const safeSiteName = escapeTicketFilterValue(siteName);
      return `<option value="${safeSiteName}" ${selectedSites.has(siteName) ? "selected" : ""}>${safeSiteName}</option>`;
    })
    .join("");

  if (!siteNames.length) {
    ticketSiteFilter.innerHTML = '<option value="">No sites found</option>';
  }
}

function filterTicketsBySelectedSites(tickets) {
  const selectedSites = getSelectedTicketSites();

  if (ticketViewMode !== "location" || !selectedSites.length) {
    return tickets;
  }

  return tickets.filter((ticket) => {
    const candidates = getTicketSiteCandidates(ticket);
    return selectedSites.some((site) => candidates.includes(site));
  });
}

function hasDefaultTicketStatus(ticket) {
  const status = String(ticket.status || "").trim().toLowerCase();
  return getSelectedTicketStatuses().includes(status);
}

function getTicketSearchTerms() {
  return ticketSearchInput.value
    .toLowerCase()
    .split(/\s+/)
    .map((term) => term.trim())
    .filter(Boolean);
}

function ticketMatchesSearch(ticket, terms) {
  if (!terms.length) {
    return true;
  }

  const haystack = [
    ticket.number,
    ticket.title,
    ticket.location,
    ticket.status,
    ticket.priority,
    ticket.createdAt,
    ticket.dueAt,
  ]
    .join(" ")
    .toLowerCase();

  return terms.every((term) => haystack.includes(term));
}

function getTicketDescription(ticket) {
  return (
    ticket.title ||
    ticket.raw?.description ||
    ticket.raw?.summary ||
    ticket.raw?.name ||
    "No description"
  );
}

function setDayTicketStatus(message, tone = "warning") {
  if (!dayTicketPickerStatus) {
    return;
  }

  dayTicketPickerStatus.textContent = message || "";
  dayTicketPickerStatus.className = `helper-text ${tone}`;
  dayTicketPickerStatus.classList.toggle("hidden", !message);
}

function getDayReferenceMode() {
  return dayRelatedInputs.find((input) => input.checked)?.value || "no";
}

function getDayTicketSearchTerms() {
  return String(dayTicketSearchInput?.value || "")
    .toLowerCase()
    .split(/\s+/)
    .map((term) => term.trim())
    .filter(Boolean);
}

function getSelectedDayTicketStatuses() {
  const selectedStatuses = [...dayTicketStatusFilter.selectedOptions].map((option) => option.value);
  return selectedStatuses.length ? selectedStatuses : defaultDayTicketStatuses;
}

function ticketMatchesSelectedDayStatuses(ticket) {
  const status = String(ticket.status || "").trim().toLowerCase();
  return getSelectedDayTicketStatuses().includes(status);
}

function renderDayTicketFilterPanel() {
  dayTicketFilterPanel.classList.toggle("hidden", !dayTicketFilterOpen);
  dayTicketFilterButton.classList.toggle("primary", dayTicketFilterOpen);
  dayTicketFilterButton.textContent = dayTicketFilterOpen ? "Hide Filter" : "Filter";
}

function toggleDayTicketFilterPanel() {
  dayTicketFilterOpen = !dayTicketFilterOpen;
  renderDayTicketFilterPanel();
}

function renderSelectedDayTicket() {
  if (!dayTicketSelected) {
    return;
  }

  if (!selectedDayTickets.length) {
    dayTicketSelected.classList.add("hidden");
    dayTicketSelected.innerHTML = "";
    return;
  }

  dayTicketSelected.classList.remove("hidden");
  dayTicketSelected.innerHTML = `
    <strong>${selectedDayTickets.length} selected ticket${selectedDayTickets.length === 1 ? "" : "s"}</strong>
    ${selectedDayTickets
      .map(
        (ticket) => `
          <span>
            <b>Ticket # ${ticket.number || ticket.id || "Unknown"}:</b>
            ${getTicketDescription(ticket)}
          </span>
        `
      )
      .join("")}
  `;
}

function getTicketKey(ticket) {
  return String(ticket?.id || ticket?.number || "").trim();
}

function getSelectedTicketActionItems() {
  return getAvailableTickets().filter((ticket) => selectedTicketActionIds.has(getTicketKey(ticket)));
}

function isTicketStarted(ticket) {
  const status = String(ticket?.status || "").toLowerCase();
  return /start|progress|assigned|route|working|service/.test(status);
}

function renderSelectedTicketActions() {
  const selectedTickets = getSelectedTicketActionItems();

  if (!selectedTickets.length) {
    return "";
  }

  const hasStartedTicket = selectedTickets.some(isTicketStarted);
  const ticketList = selectedTickets
    .map((ticket) => `#${ticket.number || ticket.id || "Unknown"}`)
    .join(", ");

  return `
    <article class="ticket-selected-actions">
      <div class="entry-meta">
        <p class="step-kicker">Selected Tickets</p>
        <h3>${selectedTickets.length} selected</h3>
        <p>${ticketList}</p>
      </div>
      <div class="ticket-actions-grid">
        <button class="submit-button" type="button" data-ticket-bulk-action="start">Start Service</button>
        ${hasStartedTicket ? `<button class="back-button ticket-pause-button" type="button" data-ticket-bulk-action="pause">Pause Service</button>` : ""}
        <button class="back-button ticket-return-button" type="button" data-ticket-bulk-action="return">Return</button>
        <button class="submit-button" type="button" data-ticket-bulk-action="complete">Mark as Completed</button>
        <button class="submit-button" type="button" data-ticket-bulk-action="engineer">Change Engineer</button>
        <button class="back-button ticket-cancel-button" type="button" data-ticket-bulk-action="cancel">Cancel</button>
      </div>
      <p class="helper-text">Preview only. These actions will apply to all selected tickets when we connect the Expansive update API.</p>
    </article>
  `;
}

function toggleTicketActionSelection(ticketId) {
  if (selectedTicketActionIds.has(ticketId)) {
    selectedTicketActionIds.delete(ticketId);
  } else {
    selectedTicketActionIds.add(ticketId);
  }

  openTicketActionId = "";

  if (ticketDiscoveryData) {
    renderTicketsDiscovery(ticketDiscoveryData);
  }
}

function getSelectedDayTicketNumbers() {
  return selectedDayTickets
    .map((ticket) => ticket.number || ticket.id || "")
    .filter(Boolean)
    .join(", ");
}

function getSelectedDayTicketDescriptions() {
  return selectedDayTickets
    .map((ticket) => `Ticket # ${ticket.number || ticket.id || "Unknown"}: ${getTicketDescription(ticket)}`)
    .join("\n");
}

function syncDayTicketReferenceText() {
  dayReferenceText.value = getSelectedDayTicketNumbers();
}

function renderDayTicketPicker() {
  if (!dayTicketList) {
    return;
  }

  const tickets = getAvailableTickets();

  if (!tickets.length) {
    dayTicketList.className = "entry-list ticket-picker-list empty-state";
    dayTicketList.textContent = "No tickets loaded yet. Press Load Tickets.";
    renderSelectedDayTicket();
    return;
  }

  const terms = getDayTicketSearchTerms();
  const statusFilteredTickets = tickets.filter(ticketMatchesSelectedDayStatuses);
  const visibleTickets = tickets
    .filter(ticketMatchesSelectedDayStatuses)
    .filter((ticket) => ticketMatchesSearch(ticket, terms))
    .slice(0, 30);

  if (!visibleTickets.length) {
    dayTicketList.className = "entry-list ticket-picker-list empty-state";
    dayTicketList.textContent = statusFilteredTickets.length
      ? "No tickets match that search."
      : "No tickets match the selected statuses.";
    renderSelectedDayTicket();
    return;
  }

  dayTicketList.className = "entry-list ticket-picker-list";
  dayTicketList.innerHTML = visibleTickets
    .map(
      (ticket) => {
        const ticketKey = getTicketKey(ticket);
        const isSelected = selectedDayTickets.some((item) => getTicketKey(item) === ticketKey);
        const locationLabel = getTicketDisplayLocation(ticket);

        return `
        <article class="entry-card ticket-picker-card">
          <div class="entry-meta">
            ${locationLabel ? `<p class="ticket-site-pill">Site: ${locationLabel}</p>` : ""}
            <p class="ticket-number-pill">Ticket # ${ticket.number || ticket.id || "Unknown"}</p>
            <p class="ticket-description">${getTicketDescription(ticket)}</p>
            ${ticket.status ? `<p class="entry-pill">Status: ${ticket.status}</p>` : ""}
            ${ticket.createdAt ? `<p>Created: ${formatDisplayDate(ticket.createdAt.slice(0, 10))}</p>` : ""}
          </div>
          <div class="entry-inline-actions">
            <button
              class="${isSelected ? "back-button archive-button" : "submit-button"}"
              type="button"
              data-day-ticket-select="${ticketKey}"
            >
              ${isSelected ? "Remove This Ticket" : "Add This Ticket"}
            </button>
          </div>
        </article>
      `;
      }
    )
    .join("");
  renderSelectedDayTicket();
}

function selectDayTicket(ticketId) {
  const ticket = getAvailableTickets().find(
    (item) => String(item.id) === String(ticketId) || String(item.number) === String(ticketId)
  );

  if (!ticket) {
    setDayTicketStatus("That ticket could not be selected. Try loading tickets again.", "error");
    return;
  }

  const ticketKey = getTicketKey(ticket);
  const existingIndex = selectedDayTickets.findIndex((item) => getTicketKey(item) === ticketKey);

  if (existingIndex >= 0) {
    selectedDayTickets.splice(existingIndex, 1);
    setDayTicketStatus(`Ticket # ${ticket.number || ticket.id || "Unknown"} removed.`, "warning");
  } else {
    selectedDayTickets.push(ticket);
    setDayTicketStatus(`Ticket # ${ticket.number || ticket.id || "Unknown"} added.`, "success");
  }

  syncDayTicketReferenceText();
  renderDayTicketPicker();
  renderSelectedDayTicket();
}

function findTicketById(ticketId) {
  return getAvailableTickets().find(
    (item) => String(item.id) === String(ticketId) || String(item.number) === String(ticketId)
  );
}

async function loadTicketsForDayPicker() {
  if (getAvailableTickets().length) {
    renderDayTicketPicker();
    setDayTicketStatus("Tickets are ready. Search or select one below.", "success");
    return;
  }

  loadDayTicketsButton.disabled = true;
  setDayTicketStatus("Loading Expansive tickets...", "warning");

  try {
    const data = await fetchTicketDiscoveryData();

    if (!(data.tickets || []).length) {
      setDayTicketStatus(data.message || "No tickets could be loaded.", "error");
      renderDayTicketPicker();
      return;
    }

    renderDayTicketPicker();
    setDayTicketStatus(`${data.tickets.length} tickets loaded.`, "success");
  } catch (error) {
    console.error(error);
    setDayTicketStatus(error?.message || "Could not reach the ticket sync service.", "error");
  } finally {
    loadDayTicketsButton.disabled = false;
  }
}

function renderTicketCard(ticket) {
  const ticketId = String(ticket.id || ticket.number || "");
  const isActionsOpen = openTicketActionId === ticketId;
  const isSelected = selectedTicketActionIds.has(ticketId);
  const locationLabel = getTicketDisplayLocation(ticket);
  const compactStatus = String(ticket.status || "").trim().toLowerCase();
  const isCompactTicket = compactStatus === "closed" || compactStatus === "works approval";
  const ticketStatusClass =
    compactStatus === "service pending" || compactStatus === "engineer assigned"
      ? "ticket-card-attention"
      : "";

  if (isCompactTicket) {
    const isExpanded = openTicketActionId === `compact-${ticketId}`;

    return `
      <article class="entry-card ticket-card ticket-card-compact">
        <button class="ticket-compact-row" type="button" data-ticket-compact="${ticketId}">
          <p class="ticket-number-pill">Ticket # ${ticket.number || ticket.id || "Unknown"}</p>
          <p class="ticket-status-pill">Status: ${ticket.status}</p>
          <span class="ticket-expand-hint">${isExpanded ? "Hide Details" : "Show Details"}</span>
        </button>
        <div class="entry-meta ticket-compact-details ${isExpanded ? "" : "hidden"}">
          ${locationLabel ? `<p class="ticket-site-pill">Site: ${locationLabel}</p>` : ""}
          <p class="ticket-description">${ticket.title || "No title"}</p>
          ${ticket.priority ? `<p class="entry-pill">Priority: ${ticket.priority}</p>` : ""}
          ${ticket.createdAt ? `<p>Created: ${formatDisplayDate(ticket.createdAt.slice(0, 10))}</p>` : ""}
          ${ticket.dueAt ? `<p>Due: ${formatDisplayDate(ticket.dueAt.slice(0, 10))}</p>` : ""}
        </div>
      </article>
    `;
  }

  return `
    <article class="entry-card ticket-card ${ticketStatusClass} ${isSelected ? "ticket-card-selected" : ""}">
      <div class="entry-meta">
        ${locationLabel ? `<p class="ticket-site-pill">Site: ${locationLabel}</p>` : ""}
        <p class="ticket-number-pill">Ticket # ${ticket.number || ticket.id || "Unknown"}</p>
        <p class="ticket-description">${ticket.title || "No title"}</p>
        ${ticket.status ? `<p class="entry-pill">Status: ${ticket.status}</p>` : ""}
        ${ticket.priority ? `<p class="entry-pill">Priority: ${ticket.priority}</p>` : ""}
        ${ticket.createdAt ? `<p>Created: ${formatDisplayDate(ticket.createdAt.slice(0, 10))}</p>` : ""}
        ${ticket.dueAt ? `<p>Due: ${formatDisplayDate(ticket.dueAt.slice(0, 10))}</p>` : ""}
      </div>
      <div class="entry-inline-actions">
        <button
          class="${isSelected ? "back-button ticket-selected-button" : "submit-button"}"
          type="button"
          data-ticket-select="${ticketId}"
        >
          ${isSelected ? "Selected" : "Select Ticket"}
        </button>
        <button
          class="ticket-actions-button"
          type="button"
          data-ticket-actions="${ticketId}"
        >
          ${isActionsOpen ? "Hide Actions" : "Actions"}
        </button>
      </div>
      <div class="ticket-actions-inline ${isActionsOpen ? "" : "hidden"}">
        <p class="step-kicker">Ticket Actions</p>
        <div class="ticket-actions-grid">
          <button class="submit-button" type="button" data-ticket-action="start">Start Service</button>
          ${isTicketStarted(ticket) ? `<button class="back-button ticket-pause-button" type="button" data-ticket-action="pause">Pause Service</button>` : ""}
          <button class="back-button ticket-return-button" type="button" data-ticket-action="return">Return</button>
          <button class="submit-button" type="button" data-ticket-action="complete">Mark as Completed</button>
          <button class="submit-button" type="button" data-ticket-action="engineer">Change Engineer</button>
        </div>
        <p class="helper-text">Preview only. No changes are sent to Expansive yet.</p>
      </div>
    </article>
  `;
}

function renderTicketGroups(tickets) {
  if (!tickets.length) {
    return '<div class="entry-list empty-state">No tickets match that search.</div>';
  }

  if (ticketViewMode === "location") {
    const groups = new Map();

    tickets.forEach((ticket) => {
      const groupName = getTicketGroupLabel(ticket);
      groups.set(groupName, [...(groups.get(groupName) || []), ticket]);
    });

    return [...groups.entries()]
      .sort(([left], [right]) => left.localeCompare(right))
      .map(
        ([locationName, groupTickets]) => `
          <section class="ticket-group">
            <h3>${locationName}</h3>
            <div class="entry-list">
              ${groupTickets.map(renderTicketCard).join("")}
            </div>
          </section>
        `
      )
      .join("");
  }

  return tickets
    .sort((left, right) => String(right.createdAt || "").localeCompare(String(left.createdAt || "")))
    .map(renderTicketCard)
    .join("");
}

function renderTicketsDiscovery(data) {
  ticketDiscoveryData = data;
  const searchTerms = getTicketSearchTerms();
  const allTickets = data.tickets || [];
  const defaultStatusTickets = allTickets.filter(hasDefaultTicketStatus);
  updateTicketSiteFilterOptions(defaultStatusTickets);
  const searchedTickets = defaultStatusTickets.filter((ticket) => ticketMatchesSearch(ticket, searchTerms));
  const tickets = filterTicketsBySelectedSites(searchedTickets);

  if (allTickets.length) {
    const viewLabel = ticketViewMode === "location" ? "Tickets by Location" : "Tickets by Time";
    const siteCount = getSelectedTicketSites().length;
    const filterLabel =
      ticketViewMode === "location" && siteCount
        ? `${tickets.length} of ${searchedTickets.length} searched tickets shown for ${siteCount} selected site${siteCount === 1 ? "" : "s"}.`
        : `${tickets.length} of ${defaultStatusTickets.length} tickets shown for selected statuses.`;
    ticketsList.dataset.loaded = "true";
    ticketsList.className = "entry-list";
    ticketsList.innerHTML = `
      <article class="entry-card">
        <div class="entry-meta">
          <h3>${viewLabel}</h3>
          <p>${filterLabel}</p>
        </div>
      </article>
      ${renderSelectedTicketActions()}
      ${renderTicketGroups(tickets)}
    `;
    return;
  }

  const scriptItems = (data.scripts || [])
    .filter((url) => {
      if (!searchTerms.length) {
        return true;
      }

      return searchTerms.every((term) => url.toLowerCase().includes(term));
    })
    .map((url) => `<li><a href="${url}" target="_blank" rel="noreferrer">${url}</a></li>`)
    .join("");
  const linkItems = (data.usefulLinks || [])
    .filter((item) => {
      if (!searchTerms.length) {
        return true;
      }

      const haystack = `${item.label || ""} ${item.url || ""}`.toLowerCase();
      return searchTerms.every((term) => haystack.includes(term));
    })
    .map(
      (item) =>
        `<li><a href="${item.url}" target="_blank" rel="noreferrer">${item.label || item.url}</a></li>`
    )
    .join("");
  const viewLabel = ticketViewMode === "location" ? "Organized by Location" : "Organized by Time";
  const viewDescription =
    ticketViewMode === "location"
      ? "Once ticket data is available, this view will group tickets under large location headings."
      : "Once ticket data is available, this view will sort newest and urgent tickets first.";

  ticketsList.dataset.loaded = "true";
  ticketsList.className = "entry-list";
  ticketsList.innerHTML = `
    <article class="entry-card">
      <div class="entry-meta">
        <h3>${viewLabel}</h3>
        <p>${viewDescription}</p>
      </div>
    </article>
    <article class="entry-card">
      <div class="entry-meta">
        <h3>Expansive FM Connected</h3>
        <p>${data.message || "Connection checked."}</p>
        <p class="entry-pill">Status: ${data.status || "Unknown"}</p>
        <p class="entry-pill">Checked: ${formatDisplayDate(data.checkedAt?.slice(0, 10) || "")}</p>
      </div>
    </article>
    <article class="entry-card">
      <div class="entry-meta">
        <h3>Next Discovery Targets</h3>
        <p>These app files are where the ticket login/API calls are likely defined.</p>
        <ul class="ticket-link-list">${scriptItems || "<li>No app scripts found.</li>"}</ul>
      </div>
    </article>
    <article class="entry-card">
      <div class="entry-meta">
        <h3>Ticket-Like Links Found</h3>
        <ul class="ticket-link-list">${linkItems || "<li>No ticket links found on the first page.</li>"}</ul>
      </div>
    </article>
  `;
}

async function syncTickets() {
  syncTicketsButton.disabled = true;
  setTicketsStatus("Checking Expansive FM connection...", "warning");

  try {
    const data = await fetchTicketDiscoveryData();
    renderTicketsDiscovery(data);
    setTicketsStatus(data.message || "Expansive FM tickets checked.", "success");
  } catch (error) {
    console.error(error);
    setTicketsStatus(error?.message || "Could not reach the ticket sync service.", "error");
    ticketsList.className = "entry-list empty-state";
    ticketsList.textContent = error?.detail || "No ticket data loaded.";
  } finally {
    syncTicketsButton.disabled = false;
  }
}

function buildArchivedSearchText(item) {
  if (item.kind === "day") {
    const employees = dedupeEntryEmployees(item.employees || [])
      .map((employee) => `${employee.employee || ""} ${employee.firstName || ""} ${employee.lastName || ""}`)
      .join(" ");
    const attachments = (item.attachments || []).map((attachment) => attachment.name || "").join(" ");

    return [
      item.date,
      item.location,
      item.relatedReference,
      item.relatedDescription,
      item.quickbooksInvoiceNumber,
      item.comments,
      employees,
      attachments,
      "day",
    ]
      .join(" ")
      .toLowerCase();
  }

  const receipts = (item.receipts || []).map((receipt) => receipt.name || "").join(" ");
  return [
    item.date,
    item.location,
    item.relatedReference,
    item.quickbooksInvoiceNumber,
    item.analysisText,
    receipts,
    "receipt",
  ]
    .join(" ")
    .toLowerCase();
}

function renderArchivedItems() {
  const terms = archivedSearchInput.value
    .toLowerCase()
    .split(/\s+/)
    .map((term) => term.trim())
    .filter(Boolean);

  const visibleItems = archivedItemsCache.filter((item) => {
    if (item.kind !== archivedItemsFilter) {
      return false;
    }

    if (!terms.length) {
      return true;
    }

    const haystack = buildArchivedSearchText(item);
    return terms.every((term) => haystack.includes(term));
  });

  if (!visibleItems.length) {
    archivedItemsList.className = "entry-list empty-state";
    archivedItemsList.textContent =
      archivedItemsFilter === "receipt"
        ? "No invoiced receipts match that search."
        : "No invoiced days match that search.";
    return;
  }

  archivedItemsList.className = "entry-list";
  archivedItemsList.innerHTML = visibleItems
    .map((item) => {
      if (item.kind === "day") {
        const employees = (item.employees || [])
          .map((employee) => `${employee.employee || "Unknown"}: ${employee.hours}h`)
          .join("<br />");
        const attachments = (item.attachments || [])
          .map((attachment) =>
            attachment.url
              ? `<a href="${attachment.url}" target="_blank" rel="noreferrer">${attachment.url}</a>`
              : attachment.name
          )
          .join("<br />");

        return `
          <label class="entry-card">
            <div class="entry-select-row">
              <input type="checkbox" data-archived-kind="day" data-archived-id="${item.id}" />
              <div class="entry-meta">
                <h3>${formatDisplayDate(item.date)}</h3>
                <p class="entry-pill">Invoiced Day</p>
                <p>${item.location || ""}</p>
                ${item.relatedReference ? `<p>Ticket #: ${item.relatedReference}</p>` : ""}
                ${item.relatedDescription ? `<p>Ticket Description: ${item.relatedDescription}</p>` : ""}
                ${
                  item.quickbooksInvoiceNumber
                    ? `<p>QuickBooks Invoice #: ${item.quickbooksInvoiceNumber}</p>`
                    : ""
                }
                ${item.comments ? `<p>Comment: ${item.comments}</p>` : ""}
                <p class="entry-pill">Total Hours: ${getEntryTotalHours(item).toFixed(2)}</p>
                <p class="entry-pill">Total Day: ${formatCurrency(getEntryTotalCost(item))}</p>
                <div class="entry-employees"><strong>People</strong><span>${employees || "None"}</span></div>
                <div class="entry-attachments"><strong>Attachments</strong><span>${attachments || "None"}</span></div>
              </div>
            </div>
          </label>
        `;
      }

      const receipts = (item.receipts || [])
        .map((receipt) =>
          receipt.url
            ? `<a href="${receipt.url}" target="_blank" rel="noreferrer">${receipt.name}</a>`
            : receipt.name
        )
        .join("<br />");

      return `
        <label class="entry-card">
          <div class="entry-select-row">
            <input type="checkbox" data-archived-kind="receipt" data-archived-id="${item.id}" />
            <div class="entry-meta">
              <h3>${formatDisplayDate(item.date)}</h3>
              <p class="entry-pill">Invoiced Receipt</p>
              ${item.relatedReference ? `<p>Ticket / Invoice: ${item.relatedReference}</p>` : ""}
              ${
                item.quickbooksInvoiceNumber
                  ? `<p>QuickBooks Invoice #: ${item.quickbooksInvoiceNumber}</p>`
                  : ""
              }
              <p class="entry-pill">Total Receipt: ${formatCurrency(item.total)}</p>
              <div class="entry-attachments"><strong>Receipts</strong><span>${receipts || "None"}</span></div>
            </div>
          </div>
        </label>
      `;
    })
    .join("");
}

async function loadArchivedItems() {
  const localArchivedDays = readStoredDayEntries()
    .filter((entry) => entry.archivedAt)
    .map((entry) => ({ ...entry, kind: "day" }));
  const localArchivedReceipts = readStoredPurchaseEntries()
    .filter((entry) => entry.archivedAt)
    .map((entry) => ({ ...entry, kind: "receipt" }));

  let nextItems = [...localArchivedDays, ...localArchivedReceipts];

  if (canUseSupabaseSession()) {
    const archivedDayQueryVariants = [
      "id, work_date, location, comments, related_reference, related_description, quickbooks_invoice_number, attachments, archived_at, created_at, day_entry_employees(employee_id, employee_name, first_name, last_name, hours, hourly_rate, total_pay)",
      "id, work_date, location, comments, related_reference, quickbooks_invoice_number, attachments, archived_at, created_at, day_entry_employees(employee_id, employee_name, first_name, last_name, hours, hourly_rate, total_pay)",
    ];
    let dayResult = { data: null, error: null };

    for (const selectClause of archivedDayQueryVariants) {
      dayResult = await supabaseClient
        .from("day_entries")
        .select(selectClause)
        .not("archived_at", "is", null)
        .order("work_date", { ascending: false });

      if (!dayResult.error) {
        break;
      }
    }

    if (!dayResult.error && Array.isArray(dayResult.data)) {
      const remoteDays = dayResult.data.map((entry) => ({
        kind: "day",
        id: entry.id,
        date: entry.work_date,
        location: entry.location,
        comments: entry.comments || "",
        relatedReference: entry.related_reference || "",
        relatedDescription: entry.related_description || "",
        quickbooksInvoiceNumber: entry.quickbooks_invoice_number || "",
        attachments: Array.isArray(entry.attachments) ? entry.attachments : [],
        employees: dedupeEntryEmployees(
          (entry.day_entry_employees || []).map((item) => ({
            employeeId: item.employee_id || slugifyEmployeeName(item.employee_name || ""),
            employee: item.employee_name,
            firstName: item.first_name || item.employee_name || "",
            lastName: item.last_name || "",
            hours: Number(item.hours),
            rate: Number(item.hourly_rate || getEmployeeById(item.employee_id || "")?.rate || 0),
          }))
        ),
        archivedAt: entry.archived_at || null,
        createdAt: entry.created_at,
      }));
      nextItems = [...nextItems.filter((item) => !(item.kind === "day" && isUuid(item.id))), ...remoteDays];
    }

    const receiptQueryVariants = [
      "id, purchase_date, location, related_reference, quickbooks_invoice_number, receipt_total, receipt_files, receipt_text, archived_at, created_at",
      "id, purchase_date, location, related_reference, receipt_total, receipt_files, receipt_text, archived_at, created_at",
    ];
    let receiptData = null;

    for (const selectClause of receiptQueryVariants) {
      const receiptResult = await supabaseClient
        .from("purchase_entries")
        .select(selectClause)
        .not("archived_at", "is", null)
        .order("purchase_date", { ascending: false });

      if (!receiptResult.error) {
        receiptData = receiptResult.data;
        break;
      }
    }

    if (Array.isArray(receiptData)) {
      const remoteReceipts = receiptData.map((entry) => ({
        kind: "receipt",
        id: entry.id,
        date: entry.purchase_date,
        location: entry.location || "",
        relatedReference: entry.related_reference || "",
        quickbooksInvoiceNumber: entry.quickbooks_invoice_number || "",
        receipts: Array.isArray(entry.receipt_files) ? entry.receipt_files : [],
        total: Number(entry.receipt_total || 0),
        analysisText: entry.receipt_text || "",
        archivedAt: entry.archived_at || null,
        createdAt: entry.created_at,
      }));
      nextItems = [
        ...nextItems.filter((item) => !(item.kind === "receipt" && isUuid(item.id))),
        ...remoteReceipts,
      ];
    }
  }

  archivedItemsCache = nextItems.sort((left, right) =>
    String(right.date || "").localeCompare(String(left.date || ""))
  );
  renderArchivedItems();
}

function getSelectedArchivedItems() {
  const selectedKeys = [...archivedItemsList.querySelectorAll('input[type="checkbox"]:checked')].map(
    (input) => `${input.dataset.archivedKind}:${input.dataset.archivedId}`
  );

  return archivedItemsCache.filter((item) => selectedKeys.includes(`${item.kind}:${item.id}`));
}

async function retrieveSelectedArchivedItems() {
  const selectedItems = getSelectedArchivedItems();

  if (!selectedItems.length) {
    setArchivedItemsStatus("Please select at least one archived item to retrieve.", "error");
    return;
  }

  const dayIds = selectedItems.filter((item) => item.kind === "day").map((item) => item.id);
  const receiptIds = selectedItems
    .filter((item) => item.kind === "receipt")
    .map((item) => item.id);
  const onlineDayIds = dayIds.filter(isUuid);
  const onlineReceiptIds = receiptIds.filter(isUuid);

  if (canUseSupabaseSession() && onlineDayIds.length) {
    const { error } = await supabaseClient
      .from("day_entries")
      .update({ archived_at: null })
      .in("id", onlineDayIds);

    if (error) {
      setArchivedItemsStatus("Could not retrieve the selected invoiced days online.", "error");
      return;
    }
  }

  if (canUseSupabaseSession() && onlineReceiptIds.length) {
    const { error } = await supabaseClient
      .from("purchase_entries")
      .update({ archived_at: null })
      .in("id", onlineReceiptIds);

    if (error) {
      setArchivedItemsStatus("Could not retrieve the selected archived receipts online.", "error");
      return;
    }
  }

  restoreStoredDayEntries(dayIds);
  restoreStoredPurchaseEntries(receiptIds);
  await loadCheckHoursEntries();
  await loadCheckReceiptsEntries();
  await loadArchivedItems();
  setArchivedItemsStatus("Selected invoiced or archived items were retrieved.", "success");
}

async function loadCheckHoursEntries() {
  const localEntries = readStoredDayEntries().filter((entry) => !entry.archivedAt);
  const archivedDayIds = getArchivedDayIds();
  const deletedDayIds = getDeletedDayIds();
  const localEntryMap = new Map(localEntries.map((entry) => [entry.id, entry]));
  let nextEntries = [...localEntries].filter((entry) => !deletedDayIds.has(entry.id));

  if (canUseSupabaseSession()) {
    const queryVariants = [
      "id, work_date, location, comments, related_reference, related_description, quickbooks_invoice_number, attachments, archived_at, created_at, day_entry_employees(employee_id, employee_name, first_name, last_name, hours, hourly_rate, total_pay)",
      "id, work_date, location, comments, related_reference, quickbooks_invoice_number, attachments, archived_at, created_at, day_entry_employees(employee_id, employee_name, first_name, last_name, hours, hourly_rate, total_pay)",
      "id, work_date, location, comments, related_reference, quickbooks_invoice_number, attachments, archived_at, created_at, day_entry_employees(employee_name, hours)",
      "id, work_date, location, comments, related_reference, quickbooks_invoice_number, attachments, created_at, day_entry_employees(employee_name, hours)",
      "id, work_date, location, comments, related_reference, quickbooks_invoice_number, created_at, day_entry_employees(employee_name, hours)",
      "id, work_date, location, comments, related_reference, attachments, archived_at, created_at, day_entry_employees(employee_name, hours)",
      "id, work_date, location, comments, related_reference, attachments, created_at, day_entry_employees(employee_name, hours)",
      "id, work_date, location, comments, related_reference, created_at, day_entry_employees(employee_name, hours)",
      "id, work_date, location, created_at, day_entry_employees(employee_name, hours)",
    ];

    let data = null;
    let error = null;

    for (const selectClause of queryVariants) {
      let query = supabaseClient
        .from("day_entries")
        .select(selectClause)
        .order("work_date", { ascending: false });

      if (selectClause.includes("archived_at")) {
        query = query.is("archived_at", null);
      }

      const result = await query;

      if (!result.error) {
        data = result.data;
        error = null;
        break;
      }

      error = result.error;
    }

    if (!error && Array.isArray(data)) {
      nextEntries = data
        .map((entry) => {
          const localEntry = localEntryMap.get(entry.id);

          return {
            id: entry.id,
            date: entry.work_date,
            location: entry.location || localEntry?.location || "",
            comments: entry.comments || localEntry?.comments || "",
            relatedReference: entry.related_reference || localEntry?.relatedReference || "",
            relatedDescription: entry.related_description || localEntry?.relatedDescription || "",
            quickbooksInvoiceNumber:
              entry.quickbooks_invoice_number || localEntry?.quickbooksInvoiceNumber || "",
            attachments:
              (Array.isArray(entry.attachments) && entry.attachments.length
                ? entry.attachments
                : localEntry?.attachments) || [],
            employees:
              (entry.day_entry_employees || []).length
                ? dedupeEntryEmployees(
                    (entry.day_entry_employees || []).map((item) => ({
                      employeeId: item.employee_id || slugifyEmployeeName(item.employee_name || ""),
                      employee: item.employee_name,
                      firstName: item.first_name || item.employee_name || "",
                      lastName: item.last_name || "",
                      hours: Number(item.hours),
                      rate: Number(item.hourly_rate || getEmployeeById(item.employee_id || "")?.rate || 0),
                    }))
                  )
                : dedupeEntryEmployees(localEntry?.employees || []),
            archivedAt: entry.archived_at || localEntry?.archivedAt || null,
            createdAt: entry.created_at || localEntry?.createdAt || null,
          };
        })
        .filter(
          (entry) => !entry.archivedAt && !archivedDayIds.has(entry.id) && !deletedDayIds.has(entry.id)
        );
    } else if (error) {
      setCheckHoursStatus(
        "Could not load online day entries. Showing browser-saved entries instead.",
        "warning"
      );
    }
  }

  dayEntriesCache = nextEntries.sort((left, right) => right.date.localeCompare(left.date));
  renderCheckHoursEntries();
}

async function loadCheckReceiptsEntries() {
  const localEntries = readStoredPurchaseEntries().filter((entry) => !entry.archivedAt);
  const archivedReceiptIds = getArchivedReceiptIds();
  let nextEntries = [...localEntries];

  if (supabaseClient && currentSession?.user) {
    const queryVariants = [
      "id, purchase_date, location, related_reference, quickbooks_invoice_number, receipt_total, receipt_files, receipt_text, archived_at, created_at",
      "id, purchase_date, location, related_reference, quickbooks_invoice_number, receipt_total, receipt_files, created_at",
      "id, purchase_date, location, related_reference, receipt_total, receipt_files, receipt_text, archived_at, created_at",
      "id, purchase_date, location, related_reference, receipt_total, receipt_files, created_at",
      "id, purchase_date, related_reference, receipt_total, receipt_files, created_at",
      "id, purchase_date, receipt_total, created_at",
    ];

    let data = null;
    let error = null;

    for (const selectClause of queryVariants) {
      let query = supabaseClient
        .from("purchase_entries")
        .select(selectClause)
        .order("purchase_date", { ascending: false });

      if (selectClause.includes("archived_at")) {
        query = query.is("archived_at", null);
      }

      const result = await query;

      if (!result.error) {
        data = result.data;
        error = null;
        break;
      }

      error = result.error;
    }

    if (!error && Array.isArray(data)) {
      nextEntries = data
        .map((entry) => {
          const localEntry = localEntries.find((item) => item.id === entry.id);
          const parsedReceiptText = parsePurchaseReceiptText(
            entry.receipt_text || localEntry?.analysisText || ""
          );
          return {
            id: entry.id,
            date: entry.purchase_date,
            location: entry.location || localEntry?.location || "",
            relatedReference: entry.related_reference || localEntry?.relatedReference || "",
            quickbooksInvoiceNumber:
              entry.quickbooks_invoice_number || localEntry?.quickbooksInvoiceNumber || "",
            receipts:
              (Array.isArray(entry.receipt_files) && entry.receipt_files.length
                ? entry.receipt_files
                : localEntry?.receipts) || [],
            total: Number(entry.receipt_total ?? localEntry?.total ?? 0),
            analysisText: parsedReceiptText.analysisText || localEntry?.analysisText || "",
            notes: parsedReceiptText.notes || localEntry?.notes || "",
            archivedAt: entry.archived_at || localEntry?.archivedAt || null,
            createdAt: entry.created_at || localEntry?.createdAt,
          };
        })
        .filter((entry) => !entry.archivedAt && !archivedReceiptIds.has(entry.id));
    } else if (error) {
      setCheckReceiptsStatus(
        "Could not load online receipt entries. Showing browser-saved entries instead.",
        "warning"
      );
    }
  }

  purchaseEntriesCache = nextEntries.sort((left, right) => right.date.localeCompare(left.date));
  renderCheckReceiptsEntries();
}

function getSelectedReceiptEntries() {
  const selectedIds = [
    ...checkReceiptsList.querySelectorAll('input[type="checkbox"]:checked'),
  ].map((input) => input.dataset.receiptId);

  return purchaseEntriesCache.filter((entry) => selectedIds.includes(entry.id));
}

function buildReceiptsEmailBody(entries) {
  return entries
    .map((entry) => {
      const receipts = (entry.receipts || [])
        .map((item) => `- ${item.name}${item.url ? `: ${item.url}` : ""}`)
        .join("\n");

      return [
        `Date: ${formatDisplayDate(entry.date)}`,
        `Location: ${formatLocationDisplay(entry.location) || "None"}`,
        `Reference: ${entry.relatedReference || "None"}`,
        `Total Receipt: ${formatCurrency(entry.total)}`,
        `Note: ${entry.notes || "None"}`,
        "Receipts:",
        receipts || "- None",
      ].join("\n");
    })
    .join("\n\n--------------------\n\n");
}

function emailSelectedReceipts() {
  const selectedEntries = getSelectedReceiptEntries();

  if (!selectedEntries.length) {
    setCheckReceiptsStatus("Please select at least one recorded receipt to email.", "error");
    return;
  }

  const totalAmount = selectedEntries.reduce((sum, entry) => sum + Number(entry.total || 0), 0);
  const subject = encodeURIComponent(`Recorded Receipt Details (${formatCurrency(totalAmount)})`);
  const body = encodeURIComponent(
    `${buildReceiptsEmailBody(selectedEntries)}\n\nTotal Receipts: ${formatCurrency(totalAmount)}`
  );
  window.location.href = `mailto:${ownerEmail}?subject=${subject}&body=${body}`;
  setCheckReceiptsStatus("Opening your email app with the selected receipt details.", "success");
}

async function archiveSelectedReceipts() {
  const selectedEntries = getSelectedReceiptEntries();

  if (!selectedEntries.length) {
    setCheckReceiptsStatus("Please select at least one recorded receipt to invoice.", "error");
    return;
  }

  const invoiceNumber = window.prompt("Invoice #");

  if (invoiceNumber === null) {
    return;
  }

  const trimmedInvoiceNumber = invoiceNumber.trim();

  if (!trimmedInvoiceNumber) {
    setCheckReceiptsStatus("Please enter an Invoice # before recording invoiced receipts.", "error");
    return;
  }

  const selectedIds = selectedEntries.map((entry) => entry.id);
  const onlineIds = selectedIds.filter(isUuid);
  const archivedAt = new Date().toISOString();

  if (canUseSupabaseSession() && onlineIds.length) {
    const { error } = await supabaseClient
      .from("purchase_entries")
      .update({ archived_at: archivedAt, quickbooks_invoice_number: trimmedInvoiceNumber })
      .in("id", onlineIds);

    if (error) {
      const message = `${error.message || ""} ${error.details || ""}`.toLowerCase();
      setCheckReceiptsStatus(
        message.includes("quickbooks_invoice_number")
          ? "Supabase is missing the QuickBooks invoice field for receipts. Run the latest supabase/schema.sql, then try again."
          : "Could not record the selected receipts as invoiced online. They were kept active.",
        "error"
      );
      return;
    }
  }

  archiveStoredPurchaseEntries(selectedIds, trimmedInvoiceNumber);
  purchaseEntriesCache = purchaseEntriesCache.map((entry) =>
    selectedIds.includes(entry.id)
      ? { ...entry, archivedAt, quickbooksInvoiceNumber: trimmedInvoiceNumber }
      : entry
  );
  renderCheckReceiptsEntries();
  setCheckReceiptsStatus(
    `Selected receipts were recorded as invoiced under QuickBooks Invoice # ${trimmedInvoiceNumber}.`,
    "success"
  );
}

function getSelectedCheckHoursEntries() {
  const selectedIds = [...checkHoursList.querySelectorAll('input[type="checkbox"]:checked')].map(
    (input) => input.dataset.entryId
  );

  return dayEntriesCache.filter((entry) => selectedIds.includes(entry.id));
}

function updateSelectAllDaysButton() {
  if (!selectAllDaysButton) {
    return;
  }

  const checkboxes = [...checkHoursList.querySelectorAll('input[type="checkbox"][data-entry-id]')];

  if (!checkboxes.length) {
    selectAllDaysButton.textContent = "Select All";
    selectAllDaysButton.disabled = true;
    return;
  }

  const allChecked = checkboxes.every((checkbox) => checkbox.checked);
  selectAllDaysButton.textContent = allChecked ? "Clear All" : "Select All";
  selectAllDaysButton.disabled = false;
}

function toggleSelectAllDays() {
  const checkboxes = [...checkHoursList.querySelectorAll('input[type="checkbox"][data-entry-id]')];

  if (!checkboxes.length) {
    return;
  }

  const shouldSelectAll = checkboxes.some((checkbox) => !checkbox.checked);
  checkboxes.forEach((checkbox) => {
    checkbox.checked = shouldSelectAll;
  });

  updateSelectAllDaysButton();
}

function buildSelectedDaysReport(entries) {
  const escapeHtml = (value) =>
    String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");

  const sortedDates = entries
    .map((entry) => String(entry.date || "").trim())
    .filter(Boolean)
    .sort((left, right) => left.localeCompare(right));
  const earliestDate = sortedDates[0] || "";
  const latestDate = sortedDates[sortedDates.length - 1] || "";

  const dayBlocks = entries
    .map((entry) => {
      const attachments = (entry.attachments || [])
        .map((item) => {
          if (item.url) {
            const safeUrl = escapeHtml(item.url);
            return `- <a href="${safeUrl}" target="_blank" rel="noreferrer">${safeUrl}</a>`;
          }

          return escapeHtml(`- ${item.name || "Attachment"}`);
        })
        .join("<br>");

      return [
        escapeHtml(
          `------------------------- ${formatDisplayDate(entry.date)} -------------------------`
        ),
        escapeHtml(`Location: ${formatLocationDisplay(entry.location) || "None"}`),
        escapeHtml(`Ticket #: ${entry.relatedReference || "None"}`),
        entry.relatedDescription ? escapeHtml(`Ticket Description: ${entry.relatedDescription}`) : "",
        entry.comments ? escapeHtml(`Comment: ${entry.comments}`) : "",
        attachments ? "Attachments:" : "",
        attachments || "",
      ].join("<br>");
    })
    .join("<br><br>");

  return [
    escapeHtml(
      `Work period ${formatShortDate(earliestDate)} --- ${formatShortDate(latestDate)}`
    ),
    "",
    dayBlocks,
    escapeHtml("------------------------- Overall Total -------------------------"),
    escapeHtml(`Days Selected: ${entries.length}`),
  ].join("<br><br>");
}

function showSelectedDays() {
  const selectedEntries = getSelectedCheckHoursEntries();

  if (!selectedEntries.length) {
    setCheckHoursStatus("Please select at least one recorded day to show.", "error");
    return;
  }

  selectedDaysOutput.innerHTML = buildSelectedDaysReport(selectedEntries);
  setCheckHoursStatus("Showing the selected day details.", "success");
  showScreen("selected-days");
}

async function archiveSelectedDaysFromSelectedScreen() {
  const archived = await archiveSelectedDays();

  if (archived) {
    showScreen("check-hours");
  }
}

async function copySelectedDaysReport() {
  const reportText = selectedDaysOutput.innerText.trim();

  if (!reportText) {
    return;
  }

  let copied = false;

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(reportText);
      copied = true;
    }
  } catch (_error) {}

  if (!copied) {
    const tempTextArea = document.createElement("textarea");
    tempTextArea.value = reportText;
    tempTextArea.setAttribute("readonly", "");
    tempTextArea.style.position = "fixed";
    tempTextArea.style.left = "-9999px";
    tempTextArea.style.top = "0";
    document.body.appendChild(tempTextArea);
    tempTextArea.focus();
    tempTextArea.select();
    copied = document.execCommand("copy");
    document.body.removeChild(tempTextArea);
  }

  const originalLabel = copySelectedDaysButton.textContent;
  copySelectedDaysButton.textContent = copied ? "Copied" : "Copy Failed";

  window.setTimeout(() => {
    copySelectedDaysButton.textContent = originalLabel;
  }, 1200);
}

async function archiveSelectedDays() {
  const selectedEntries = getSelectedCheckHoursEntries();

  if (!selectedEntries.length) {
    setCheckHoursStatus("Please select at least one recorded day to invoice.", "error");
    return false;
  }

  const invoiceNumber = window.prompt("Invoice #");

  if (invoiceNumber === null) {
    return false;
  }

  const trimmedInvoiceNumber = invoiceNumber.trim();

  if (!trimmedInvoiceNumber) {
    setCheckHoursStatus("Please enter an Invoice # before recording invoiced days.", "error");
    return false;
  }

  const selectedIds = selectedEntries.map((entry) => entry.id);
  const onlineIds = selectedIds.filter(isUuid);
  const archivedAt = new Date().toISOString();

  if (canUseSupabaseSession() && onlineIds.length) {
    const { error } = await supabaseClient
      .from("day_entries")
      .update({ archived_at: archivedAt, quickbooks_invoice_number: trimmedInvoiceNumber })
      .in("id", onlineIds);

    if (error) {
      const message = `${error.message || ""} ${error.details || ""}`.toLowerCase();
      setCheckHoursStatus(
        message.includes("quickbooks_invoice_number")
          ? "Supabase is missing the QuickBooks invoice field. Run the latest supabase/schema.sql, then try again."
          : "Could not record the selected days as invoiced online. They were kept active.",
        "error"
      );
      return false;
    }
  }

  archiveStoredDayEntries(selectedIds, trimmedInvoiceNumber);
  dayEntriesCache = dayEntriesCache.map((entry) =>
    selectedIds.includes(entry.id)
      ? { ...entry, archivedAt, quickbooksInvoiceNumber: trimmedInvoiceNumber }
      : entry
  );
  renderCheckHoursEntries();
  setCheckHoursStatus(
    `Selected day entries were recorded as invoiced under QuickBooks Invoice # ${trimmedInvoiceNumber}.`,
    "success"
  );
  return true;
}

async function deleteReceiptEntry(entryId) {
  const entry =
    purchaseEntriesCache.find((item) => item.id === entryId) ||
    readStoredPurchaseEntries().find((item) => item.id === entryId);

  if (!entry) {
    setCheckReceiptsStatus("That receipt could not be found to delete.", "error");
    return;
  }

  const confirmed = window.confirm(
    `Delete receipt from ${formatDisplayDate(entry.date)}? This will permanently remove the receipt entry.`
  );

  if (!confirmed) {
    return;
  }

  if (canUseSupabaseSession() && isUuid(entryId)) {
    const { error } = await supabaseClient.from("purchase_entries").delete().eq("id", entryId);

    if (error) {
      deleteStoredPurchaseEntry(entryId);
      purchaseEntriesCache = purchaseEntriesCache.filter((item) => item.id !== entryId);
      renderCheckReceiptsEntries();
      setCheckReceiptsStatus(
        "Supabase blocked the online delete, but the receipt is hidden on this device. Run the latest SQL to make deletes permanent online.",
        "warning"
      );
      return;
    }
  }

  deleteStoredPurchaseEntry(entryId);
  purchaseEntriesCache = purchaseEntriesCache.filter((item) => item.id !== entryId);

  if (editingPurchaseEntryId === entryId) {
    resetRecordPurchaseForm();
  }

  renderCheckReceiptsEntries();
  setCheckReceiptsStatus("Receipt deleted.", "success");
}

async function deleteDayEntry(entryId) {
  const entry = dayEntriesCache.find((item) => item.id === entryId) || readStoredDayEntries().find((item) => item.id === entryId);

  if (!entry) {
    setCheckHoursStatus("That day could not be found to delete.", "error");
    return;
  }

  const confirmed = window.confirm(
    `Delete ${formatDisplayDate(entry.date)}? This will permanently remove the day entry.`
  );

  if (!confirmed) {
    return;
  }

  if (canUseSupabaseSession() && isUuid(entryId)) {
    const { error } = await supabaseClient.from("day_entries").delete().eq("id", entryId);

    if (error) {
      hideDeletedDayEntry(entryId);
      deleteStoredDayEntry(entryId);
      removeRecordedDayDate(entry.date);
      dayEntriesCache = dayEntriesCache.filter((item) => item.id !== entryId);
      renderCheckHoursEntries();
      setCheckHoursStatus(
        "Supabase blocked the online delete, but the day is hidden on this device. Run the latest SQL to make deletes permanent online.",
        "warning"
      );
      return;
    }
  }

  unhideDeletedDayEntry(entryId);
  deleteStoredDayEntry(entryId);
  removeRecordedDayDate(entry.date);
  dayEntriesCache = dayEntriesCache.filter((item) => item.id !== entryId);

  if (editingDayEntryId === entryId) {
    resetRecordDayForm();
  }

  renderCheckHoursEntries();
  setCheckHoursStatus("Day entry deleted.", "success");
}

function setSignedInEmail(email) {
  sessionEmailTargets.forEach((target) => {
    if (target) {
      target.textContent = email || "Unknown user";
    }
  });
}

function isAllowedEmail(email) {
  const normalizedEmail = (email || "").toLowerCase().trim();
  const usernameEmails = Object.values(staticUsers).map((user) => user.email.toLowerCase().trim());
  return allowedEmails.includes(normalizedEmail) || usernameEmails.includes(normalizedEmail);
}

function applyAuthState(session) {
  const hadSession = Boolean(currentSession?.user?.email);
  currentSession = session;

  if (passwordRecoveryMode && session?.user?.email) {
    showPasswordResetForm(session);
    return;
  }

  if (session?.user?.email) {
    if (!isAllowedEmail(session.user.email)) {
      if (supabaseClient) {
        supabaseClient.auth.signOut();
      }
      authScreen.classList.remove("hidden");
      Object.values(screens).forEach((element) => element.classList.add("hidden"));
      setSignedInEmail("Not signed in");
      setAuthStatus("That email is not allowed to use this app.", "error");
      return;
    }

    authScreen.classList.add("hidden");
    setSignedInEmail(session.user.email);

    if (!hadSession || !currentScreenName || !screens[currentScreenName]) {
      showScreen("home");
    }

    return;
  }

  authScreen.classList.remove("hidden");
  Object.values(screens).forEach((element) => element.classList.add("hidden"));
  developerCreditCard.classList.add("hidden");
  setSignedInEmail("Not signed in");
  currentScreenName = null;
}

async function initializeAuth() {
  if (!supabaseClient) {
    authScreen.classList.remove("hidden");
    Object.values(screens).forEach((element) => element.classList.add("hidden"));
    await loadRecordedDayDates();
    return;
  }

  const {
    data: { session },
    error,
  } = await supabaseClient.auth.getSession();

  if (error) {
    console.error(error);
    setAuthStatus("We could not load the login session. Please refresh and try again.", "error");
  }

  if (session && isPasswordRecoveryUrl()) {
    showPasswordResetForm(session);
  } else {
    applyAuthState(session);
  }
  await loadRecordedDayDates();
  await checkPurchaseSupabaseReady();
  await loadEmployeeProfilesFromSupabase();
  await loadScheduleEntriesFromSupabase();

  supabaseClient.auth.onAuthStateChange((event, nextSession) => {
    if (event === "PASSWORD_RECOVERY") {
      showPasswordResetForm(nextSession);
      return;
    }

    applyAuthState(nextSession);
    loadRecordedDayDates();
    checkPurchaseSupabaseReady();
    loadEmployeeProfilesFromSupabase();
    loadScheduleEntriesFromSupabase();
  });
}

async function sendMagicLink(event) {
  event.preventDefault();

  if (!supabaseClient) {
    setAuthStatus("Supabase is not configured yet.", "error");
    return;
  }

  const pin = authPinInput.value.trim();

  if (!pin) {
    setAuthStatus("Enter the PIN first.", "error");
    return;
  }

  if (pin !== authPinCode) {
    setAuthStatus("That PIN is not correct.", "error");
    return;
  }

  const { error } = await supabaseClient.auth.signInWithOtp({
    email: ownerEmail,
    options: {
      emailRedirectTo: magicLinkRedirectTo,
    },
  });

  if (error) {
    console.error(error);
    setAuthStatus(
      "We could not send the magic link. Check the email address and Supabase auth settings.",
      "error"
    );
    return;
  }

  authForm.reset();
  updateMagicLinkButton();
  setAuthStatus("Magic link sent. Open your email and tap the link to enter the app.", "success");
}

async function signInWithStaticCredentials() {
  const username = authUsernameInput.value.trim().toLowerCase();
  const password = authPasswordInput.value;
  const matchedUser = staticUsers[username];

  if (!matchedUser) {
    setAuthStatus("That username is not recognized.", "error");
    return;
  }

  updateAuthDebugEmail();

  if (!supabaseClient) {
    setAuthStatus("Supabase is not configured yet.", "error");
    return;
  }

  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email: matchedUser.email,
    password,
  });

  if (error || !data.session) {
    const detail = error?.message ? ` Supabase says: ${error.message}` : "";
    setAuthStatus(`Login failed for ${matchedUser.email}.${detail}`, "error");
    return;
  }

  authForm.reset();
  updateMagicLinkButton();
  applyAuthState(data.session);
  await loadRecordedDayDates();
  await checkPurchaseSupabaseReady();
  await loadEmployeeProfilesFromSupabase();
  setAuthStatus("Signed in with username and password.", "success");
}

function updateMagicLinkButton() {
  magicLinkButton.disabled = authPinInput.value.trim() !== authPinCode;
}

function updateAuthDebugEmail() {
  const username = authUsernameInput.value.trim().toLowerCase();
  const matchedUser = staticUsers[username];
  authDebugEmail.textContent = matchedUser
    ? `Trying email: ${matchedUser.email}`
    : "";
}

function getAuthUsernameEmail() {
  const username = authUsernameInput.value.trim().toLowerCase();
  return staticUsers[username]?.email || "";
}

function isPasswordRecoveryUrl() {
  const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  const searchParams = new URLSearchParams(window.location.search);
  return hashParams.get("type") === "recovery" || searchParams.get("type") === "recovery";
}

function showPasswordResetForm(session) {
  passwordRecoveryMode = true;
  currentSession = session || currentSession;
  authScreen.classList.remove("hidden");
  authForm.classList.add("hidden");
  passwordResetForm.classList.remove("hidden");
  Object.values(screens).forEach((element) => element.classList.add("hidden"));
  developerCreditCard.classList.add("hidden");
  setSignedInEmail(currentSession?.user?.email || "Password reset");
  setAuthStatus("Enter your new password to finish the reset.", "warning");
  requestAnimationFrame(() => newPasswordInput.focus({ preventScroll: true }));
}

function hidePasswordResetForm() {
  passwordRecoveryMode = false;
  passwordResetForm.classList.add("hidden");
  authForm.classList.remove("hidden");
  passwordResetForm.reset();
}

async function requestPasswordReset() {
  if (!supabaseClient) {
    setAuthStatus("Supabase is not configured yet.", "error");
    return;
  }

  const email = getAuthUsernameEmail();

  if (!email) {
    setAuthStatus("Type your username first, then press Reset Password.", "error");
    return;
  }

  const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
    redirectTo: magicLinkRedirectTo,
  });

  if (error) {
    console.error(error);
    setAuthStatus(`We could not send the password reset email. Supabase says: ${error.message}`, "error");
    return;
  }

  setAuthStatus("Password reset email sent. Open it, then this page will ask for the new password.", "success");
}

async function saveNewPassword(event) {
  event.preventDefault();

  if (!supabaseClient) {
    setAuthStatus("Supabase is not configured yet.", "error");
    return;
  }

  const newPassword = newPasswordInput.value;
  const confirmPassword = confirmNewPasswordInput.value;

  if (newPassword.length < 6) {
    setAuthStatus("Use at least 6 characters for the new password.", "error");
    return;
  }

  if (newPassword !== confirmPassword) {
    setAuthStatus("The two passwords do not match.", "error");
    return;
  }

  const { data, error } = await supabaseClient.auth.updateUser({ password: newPassword });

  if (error) {
    console.error(error);
    setAuthStatus(`Could not change the password. Supabase says: ${error.message}`, "error");
    return;
  }

  window.history.replaceState({}, document.title, `${window.location.origin}${window.location.pathname}`);
  hidePasswordResetForm();
  applyAuthState(data.user ? { ...currentSession, user: data.user } : currentSession);
  setAuthStatus("Password changed. You are signed in.", "success");
}

async function signOut() {
  if (!supabaseClient) {
    return;
  }

  const { error } = await supabaseClient.auth.signOut();

  if (error) {
    console.error(error);
    setSaveStatus("Sign-out failed. Please try again.", "error");
    return;
  }

  recordedDayDates = new Set(readStoredRecordedDayDates());
  purchaseSupabaseReady = null;
  updateWorkDateLockState();
  saveStatus.classList.add("hidden");
  savedEntryPanel.classList.add("hidden");
  setAuthStatus("You have been signed out.", "warning");
}

function renderEmployees() {
  const selectedEmployeeIds = new Set(getSelectedEmployees());
  employeeList.innerHTML = "";

  employees.forEach((employee) => {
    const label = document.createElement("label");
    label.className = "checkbox-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.name = "employee";
    checkbox.value = employee.id;
    checkbox.checked = selectedEmployeeIds.has(employee.id);
    checkbox.addEventListener("change", renderHoursFields);

    const text = document.createElement("span");
    text.textContent = `${getEmployeeLabel(employee)}${getEmployeeRate(employee) ? ` - $${getEmployeeRate(employee).toFixed(2)}/hr` : ""}`;

    label.append(checkbox, text);
    employeeList.appendChild(label);
  });
}

function renderLocations() {
  locationList.innerHTML = "";
  if (purchaseLocationSelect) {
    purchaseLocationSelect.innerHTML = "";
  }

  if (!locations.length) {
    locationList.className = "checkbox-list checkbox-list-large empty-state";
    locationList.textContent = "No locations added yet.";
    if (purchaseLocationSelect) {
      const placeholderOption = document.createElement("option");
      placeholderOption.value = "";
      placeholderOption.textContent = "No locations added yet";
      purchaseLocationSelect.appendChild(placeholderOption);
      purchaseLocationSelect.disabled = true;
    }
    locationEmptyState.classList.remove("hidden");
    return;
  }

  locationList.className = "checkbox-list checkbox-list-large";
  if (purchaseLocationSelect) {
    const placeholderOption = document.createElement("option");
    placeholderOption.value = "";
    placeholderOption.textContent = "Choose a location";
    purchaseLocationSelect.appendChild(placeholderOption);
    purchaseLocationSelect.disabled = false;
  }
  locationEmptyState.classList.add("hidden");

  locations.forEach((location) => {
    const label = document.createElement("label");
    label.className = "checkbox-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.name = "day-location";
    checkbox.value = location;

    const text = document.createElement("span");
    text.textContent = location;

    label.append(checkbox, text);
    locationList.appendChild(label);

    if (purchaseLocationSelect) {
      const purchaseOption = document.createElement("option");
      purchaseOption.value = location;
      purchaseOption.textContent = location;
      purchaseLocationSelect.appendChild(purchaseOption);
    }
  });
}

function buildLocationOptions(selectedValue = "") {
  const normalizedSelectedValue = String(selectedValue || "").trim();
  const options = ['<option value="">Choose a location</option>'];

  locations.forEach((location) => {
    const selected = location === normalizedSelectedValue ? " selected" : "";
    const safeLocation = escapeHtml(location);
    options.push(`<option value="${safeLocation}"${selected}>${safeLocation}</option>`);
  });

  return options.join("");
}

function getSelectedDayLocations() {
  return [...locationList.querySelectorAll('input[name="day-location"]:checked')].map(
    (checkbox) => checkbox.value
  );
}

function renderAttachmentList() {
  const attachments = [...attachmentInput.files];
  const existingAttachments = editingDayExistingAttachments || [];

  if (!attachments.length && !existingAttachments.length) {
    attachmentList.className = "attachment-list empty-state";
    attachmentList.textContent = "No attachments selected yet.";
    return;
  }

  attachmentList.className = "attachment-list";
  attachmentList.innerHTML = "";

  existingAttachments.forEach((file) => {
    const item = document.createElement("div");
    item.className = "attachment-item";
    item.textContent = file.url ? `${file.name} (saved link)` : `${file.name} (saved)`;
    attachmentList.appendChild(item);
  });

  attachments.forEach((file) => {
    const item = document.createElement("div");
    item.className = "attachment-item";
    item.textContent = `${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`;
    attachmentList.appendChild(item);
  });
}

function updateDayReferenceField() {
  const referenceMode = getDayReferenceMode();
  const isManual = referenceMode === "manual";
  const isExpansive = referenceMode === "expansive";
  const isRelated = isManual || isExpansive;

  dayReferenceField.classList.toggle("hidden", !isManual);
  dayTicketPicker.classList.toggle("hidden", !isExpansive);
  dayReferenceText.readOnly = false;
  dayReferenceText.required = isManual;

  if (!isRelated) {
    dayReferenceText.value = "";
    selectedDayTickets = [];
    dayTicketFilterOpen = false;
    renderDayTicketFilterPanel();
    renderSelectedDayTicket();
    setDayTicketStatus("");
  }

  if (isManual) {
    selectedDayTickets = [];
    renderSelectedDayTicket();
    setDayTicketStatus("");
  }

  if (isExpansive) {
    renderDayTicketPicker();
  }
}

function updatePurchaseReferenceField() {
  const isRelated = purchaseRelatedInputs.find((input) => input.checked)?.value === "yes";
  purchaseReferenceField.classList.toggle("hidden", !isRelated);
  purchaseReferenceText.required = isRelated;

  if (!isRelated) {
    purchaseReferenceText.value = "";
  }
}

function focusCurrentRecordDayStep() {
  const currentStep = recordDaySteps[recordDayStepIndex];
  const focusTarget = currentStep.querySelector("input, textarea, select, button");

  if (focusTarget) {
    focusTarget.focus();
  }
}

function focusCurrentRecordPurchaseStep() {
  const currentStep = recordPurchaseSteps[recordPurchaseStepIndex];
  const focusTarget = currentStep.querySelector("input, textarea, select, button");

  if (focusTarget) {
    focusTarget.focus();
  }
}

function updateRecordDayStep() {
  recordDaySteps.forEach((step, index) => {
    step.classList.toggle("hidden", index !== recordDayStepIndex);
  });

  newEmployeeDrawer.classList.toggle("hidden", recordDayStepIndex !== 2);

  if (recordDayStepIndex === 4 && commentsText.value !== dayCommentDraft) {
    commentsText.value = dayCommentDraft;
    updateCommentsPreview();
  }

  const progress = ((recordDayStepIndex + 1) / recordDaySteps.length) * 100;
  recordDayStepTitle.textContent = recordDayStepMeta[recordDayStepIndex].title;
  recordDayProgressBar.style.width = `${progress}%`;
  recordDayPrevButton.classList.toggle("hidden", recordDayStepIndex === 0);
  recordDayNextButton.classList.toggle("hidden", recordDayStepIndex === recordDaySteps.length - 1);
  recordDaySaveButton.classList.toggle("hidden", recordDayStepIndex !== recordDaySteps.length - 1);
  refreshDayScheduleImportPrompt();
}

function updateRecordPurchaseStep() {
  recordPurchaseSteps.forEach((step, index) => {
    step.classList.toggle("hidden", index !== recordPurchaseStepIndex);
  });

  const progress = ((recordPurchaseStepIndex + 1) / recordPurchaseSteps.length) * 100;
  recordPurchaseStepTitle.textContent = recordPurchaseStepMeta[recordPurchaseStepIndex].title;
  recordPurchaseProgressBar.style.width = `${progress}%`;
  recordPurchasePrevButton.classList.toggle("hidden", recordPurchaseStepIndex === 0);
  recordPurchaseNextButton.classList.toggle(
    "hidden",
    recordPurchaseStepIndex === recordPurchaseSteps.length - 1
  );
  recordPurchaseSaveButton.classList.toggle(
    "hidden",
    recordPurchaseStepIndex !== recordPurchaseSteps.length - 1
  );
}

function validateCurrentRecordDayStep() {
  if (recordDayStepIndex === 0) {
    if (!workDateInput.value) {
      setSaveStatus("Please choose the day before continuing.", "error");
      return false;
    }

    const isEditingSameDate = Boolean(
      editingDayEntryId && editingDayOriginalDate && workDateInput.value === editingDayOriginalDate
    );

    if (isRecordedDay(workDateInput.value) && !isEditingSameDate) {
      updateWorkDateLockState();
      setSaveStatus("That day has already been recorded. Please choose a different day.", "error");
      return false;
    }
  }

  if (recordDayStepIndex === 1) {
    const referenceMode = getDayReferenceMode();
    const isRelated = referenceMode !== "no";

    if (isRelated && !dayReferenceText.value.trim()) {
      setSaveStatus("Please select or enter the ticket number before continuing.", "error");
      return false;
    }

    if (referenceMode === "expansive" && !selectedDayTickets.length) {
      setSaveStatus("Please choose at least one Expansive ticket before continuing.", "error");
      return false;
    }
  }

  if (recordDayStepIndex === 2 && !getSelectedEmployees().length) {
    setSaveStatus("Please select at least one employee before continuing.", "error");
    return false;
  }

  if (recordDayStepIndex === 3) {
    const selectedEmployees = getSelectedEmployees();
    const hasAllHours = selectedEmployees.every((employee) =>
      document.getElementById(`hours-${employee}`)?.value
    );

    if (!selectedEmployees.length || !hasAllHours) {
      setSaveStatus("Please enter hours for each selected person before continuing.", "error");
      return false;
    }
  }

  if (recordDayStepIndex === 4 && !dayCommentDraft.trim()) {
    const confirmed = window.confirm("No Comment?");

    if (!confirmed) {
      setSaveStatus("Add a comment if you want it included before continuing.", "warning");
      return false;
    }
  }

  if (recordDayStepIndex === 5 && !getSelectedDayLocations().length) {
    setSaveStatus("Please choose at least one location before continuing.", "error");
    return false;
  }

  if (
    recordDayStepIndex === 6 &&
    !attachmentInput.files.length &&
    !(editingDayExistingAttachments || []).length
  ) {
    const confirmed = window.confirm("No attachments?");

    if (!confirmed) {
      setSaveStatus("Add attachments if you want them included before saving.", "warning");
      return false;
    }
  }

  saveStatus.classList.add("hidden");
  return true;
}

function goToNextRecordDayStep() {
  if (!validateCurrentRecordDayStep()) {
    return;
  }

  if (recordDayStepIndex < recordDaySteps.length - 1) {
    recordDayStepIndex += 1;
    updateRecordDayStep();
    focusCurrentRecordDayStep();
  }
}

function goToPreviousRecordDayStep() {
  if (recordDayStepIndex > 0) {
    recordDayStepIndex -= 1;
    updateRecordDayStep();
    focusCurrentRecordDayStep();
  }
}

function validateCurrentRecordPurchaseStep() {
  if (recordPurchaseStepIndex === 0 && !document.getElementById("purchase-date").value) {
    setPurchaseSaveStatus("Please choose the purchase date before continuing.", "error");
    return false;
  }

  if (recordPurchaseStepIndex === 1) {
    const isRelated = purchaseRelatedInputs.find((input) => input.checked)?.value === "yes";

    if (isRelated && !purchaseReferenceText.value.trim()) {
      setPurchaseSaveStatus(
        "Please enter the invoice or ticket reference before continuing.",
        "error"
      );
      return false;
    }
  }

  if (recordPurchaseStepIndex === 2 && !purchaseLocationSelect.value) {
    setPurchaseSaveStatus("Please choose the location before continuing.", "error");
    return false;
  }

  if (
    recordPurchaseStepIndex === 3 &&
    !purchaseReceiptInput.files.length &&
    !(editingPurchaseExistingReceipts || []).length
  ) {
    setPurchaseSaveStatus("Please add at least one receipt image before continuing.", "error");
    return false;
  }

  if (recordPurchaseStepIndex === 4 && !receiptTotalInput.value) {
    setPurchaseSaveStatus("Please confirm the total before saving.", "error");
    return false;
  }

  purchaseSaveStatus.classList.add("hidden");
  return true;
}

function goToNextRecordPurchaseStep() {
  if (!validateCurrentRecordPurchaseStep()) {
    return;
  }

  if (recordPurchaseStepIndex < recordPurchaseSteps.length - 1) {
    recordPurchaseStepIndex += 1;
    updateRecordPurchaseStep();
    focusCurrentRecordPurchaseStep();
  }
}

function goToPreviousRecordPurchaseStep() {
  if (recordPurchaseStepIndex > 0) {
    recordPurchaseStepIndex -= 1;
    updateRecordPurchaseStep();
    focusCurrentRecordPurchaseStep();
  }
}

function renderPurchaseReceiptList() {
  const receipts = [...purchaseReceiptInput.files];
  const existingReceipts = editingPurchaseExistingReceipts || [];

  if (!receipts.length && !existingReceipts.length) {
    purchaseReceiptList.className = "attachment-list empty-state";
    purchaseReceiptList.textContent = "No receipt images selected yet.";
    return;
  }

  purchaseReceiptList.className = "attachment-list";
  purchaseReceiptList.innerHTML = "";

  existingReceipts.forEach((receipt) => {
    const item = document.createElement("div");
    item.className = "attachment-item";
    item.textContent = receipt.url ? `${receipt.name || "Receipt"} (already uploaded)` : receipt.name || "Receipt";
    purchaseReceiptList.appendChild(item);
  });

  receipts.forEach((file) => {
    const item = document.createElement("div");
    item.className = "attachment-item";
    item.textContent = `${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`;
    purchaseReceiptList.appendChild(item);
  });
}

function updateCommentsPreview() {
  dayCommentDraft = commentsText.value;
  const text = dayCommentDraft.trim();

  if (!text) {
    commentsPreview.className = "comments-preview";
    commentsPreview.textContent = "";
    return;
  }

  commentsPreview.className = "comments-preview";
  commentsPreview.textContent = text;
}

function resetRecordDayForm() {
  recordDayForm.reset();
  recordDayForm.classList.remove("hidden");
  savedEntryPanel.classList.add("hidden");
  saveStatus.classList.add("hidden");
  recordDaySaveButton.classList.remove("hidden");
  recordDayCompleted = false;
  editingDayEntryId = null;
  editingDayOriginalDate = "";
  editingDayCreatedAt = null;
  editingDayExistingAttachments = [];
  selectedDayTickets = [];
  dismissedScheduleImportDate = "";
  dayCommentDraft = "";
  updateVoiceStatus("");
  renderEmployees();
  renderHoursFields();
  renderLocations();
  renderAttachmentList();
  updateCommentsPreview();
  updateDayReferenceField();
  updateWorkDateLockState();
  clearDayScheduleImportPrompt();
  recordDayStepIndex = 0;
  updateRecordDayStep();
  recordDayStepTitle.textContent = recordDayStepMeta[recordDayStepIndex].title;
}

function loadDayEntryForEditing(entryId) {
  const sourceEntry = dayEntriesCache.find((item) => item.id === entryId);

  if (!sourceEntry) {
    setCheckHoursStatus("That day could not be loaded for editing.", "error");
    return;
  }

  const entry = {
    ...sourceEntry,
    employees: dedupeEntryEmployees(sourceEntry.employees || []),
  };

  resetRecordDayForm();
  editingDayEntryId = entry.id;
  editingDayOriginalDate = entry.date;
  editingDayCreatedAt = entry.createdAt || null;
  editingDayExistingAttachments = Array.isArray(entry.attachments) ? [...entry.attachments] : [];
  dismissedScheduleImportDate = entry.date || "";

  workDateInput.value = entry.date || "";
  const isRelated = Boolean(entry.relatedReference);
  dayRelatedInputs.forEach((input) => {
    input.checked = input.value === (isRelated ? (entry.relatedDescription ? "expansive" : "manual") : "no");
  });
  updateDayReferenceField();
  dayReferenceText.value = entry.relatedReference || "";
  selectedDayTickets =
    entry.relatedDescription && entry.relatedReference
      ? entry.relatedReference
          .split(",")
          .map((reference, index) => {
            const number = reference.trim();
            const descriptionLine = String(entry.relatedDescription || "")
              .split("\n")
              .find((line) => line.includes(number));
            const fallbackDescription = String(entry.relatedDescription || "").split("\n")[index] || "";
            return {
              id: number,
              number,
              title: (descriptionLine || fallbackDescription).replace(/^Ticket\s*#?\s*[^:]+:\s*/i, ""),
            };
          })
          .filter((ticket) => ticket.number)
      : [];
  renderSelectedDayTicket();
  commentsText.value = entry.comments || "";
  dayCommentDraft = commentsText.value;

  renderEmployees();
  const employeeIds = new Set((entry.employees || []).map((item) => item.employeeId));
  employeeList.querySelectorAll('input[name="employee"]').forEach((checkbox) => {
    checkbox.checked = employeeIds.has(checkbox.value);
  });
  renderHoursFields();
  (entry.employees || []).forEach((item) => {
    const hoursInput = document.getElementById(`hours-${item.employeeId}`);
    if (hoursInput) {
      hoursInput.value = item.hours;
    }
  });

  const selectedLocations = new Set(
    String(entry.location || "")
      .split("|")
      .map((part) => part.trim())
      .filter(Boolean)
  );
  locationList.querySelectorAll('input[name="day-location"]').forEach((checkbox) => {
    checkbox.checked = selectedLocations.has(checkbox.value);
  });

  renderAttachmentList();
  updateCommentsPreview();
  updateWorkDateLockState();
  recordDayStepIndex = 0;
  updateRecordDayStep();
  setSaveStatus(`Editing ${formatDisplayDate(entry.date)}. Save when you are done.`, "warning");
  showScreen("record-day");
  focusCurrentRecordDayStep();
}

function startAnotherDay() {
  resetRecordDayForm();
  showScreen("record-day");
  focusCurrentRecordDayStep();
}

function cancelRecordDay() {
  resetRecordDayForm();
  showScreen("home");
}

function updateReceiptAnalysisStatus(message) {
  receiptAnalysisStatus.textContent = message;
}

function extractLikelyReceiptTotal(rawText) {
  const normalizedText = rawText.replace(/\r/g, "");
  const lines = normalizedText
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const parseAmounts = (line) =>
    (line.match(/\d{1,5}(?:[.,]\d{2})/g) || [])
      .map((value) => Number(value.replace(",", ".")))
      .filter((value) => Number.isFinite(value));

  const isBadContext = (line) =>
    /subtotal|sales\s*tax|tax|change|cash|debit|credit|auth|survey|policy|expires/i.test(line);
  const isTaxLikeLine = (line) => /sales\s*tax|\btax\b/i.test(line);
  const isSubtotalLikeLine = (line) => /\bsubtotal\b/i.test(line);
  const isTotalLikeLine = (line) => /\bgrand\s*total\b|\btotal\b|\bamount\s*due\b|\bbalance\s*due\b/i.test(line);

  const candidates = [];

  lines.forEach((line, index) => {
    const amounts = parseAmounts(line);

    if (!amounts.length) {
      return;
    }

    const previousLine = lines[index - 1] || "";
    const nextLine = lines[index + 1] || "";
    const combinedLine = `${previousLine} ${line} ${nextLine}`;
    const lineLooksLikeTax = isTaxLikeLine(line);
    const lineLooksLikeSubtotal = isSubtotalLikeLine(line);
    const lineLooksLikeTotal = isTotalLikeLine(line);
    const previousLooksLikeTotal = isTotalLikeLine(previousLine);
    const nextLooksLikeTotal = isTotalLikeLine(nextLine);
    let score = 0;

    if (/grand\s*total/i.test(line)) {
      score += 180;
    } else if (/grand\s*total/i.test(combinedLine)) {
      score += 120;
    }

    if (/amount\s*due|balance\s*due/i.test(line)) {
      score += 170;
    } else if (/amount\s*due|balance\s*due/i.test(combinedLine)) {
      score += 110;
    }

    if (/\btotal\b/i.test(line) && !lineLooksLikeTax && !lineLooksLikeSubtotal) {
      score += 160;
    } else if (/\btotal\b/i.test(combinedLine)) {
      score += 90;
    }

    if (/usd\$|\$\s*\d|\d\s*\$/i.test(combinedLine)) {
      score += 30;
    }

    if (/amex|visa|mastercard|american\s*express/i.test(combinedLine)) {
      score += 12;
    }

    if (lineLooksLikeTax) {
      score -= 240;
    }

    if (lineLooksLikeSubtotal) {
      score -= 180;
    }

    if (isBadContext(previousLine) || isBadContext(nextLine)) {
      score -= 20;
    }

    amounts.forEach((amount, amountIndex) => {
      let amountScore = score + amountIndex;

      if (lineLooksLikeTax || lineLooksLikeSubtotal) {
        amountScore -= 1000;
      }

      if (!lineLooksLikeTotal && previousLooksLikeTotal && !isTaxLikeLine(previousLine)) {
        amountScore += 140;
      }

      if (!lineLooksLikeTotal && nextLooksLikeTotal && !isTaxLikeLine(nextLine)) {
        amountScore += 40;
      }

      candidates.push({
        amount,
        score: amountScore,
        index,
      });
    });
  });

  if (!candidates.length) {
    const amounts = parseAmounts(normalizedText);
    return amounts.length ? amounts[amounts.length - 1] : null;
  }

  candidates.sort((left, right) => {
    if (right.score !== left.score) {
      return right.score - left.score;
    }

    return right.index - left.index;
  });

  return candidates[0].amount;
}

async function analyzeReceipt() {
  const receipts = [...purchaseReceiptInput.files];

  return analyzeReceiptFiles(receipts);
}

async function analyzeReceiptFiles(receipts) {
  const nextReceipts = [...(receipts || [])];

  if (!nextReceipts.length) {
    setPurchaseSaveStatus("Please add a receipt image before analyzing.", "error");
    return { analysisText: "", suggestedTotal: null };
  }

  if (!window.Tesseract) {
    updateReceiptAnalysisStatus(
      "Receipt analysis is not available right now. Please type the total manually."
    );
    return { analysisText: "", suggestedTotal: null };
  }

  if (analyzeReceiptButton) {
    analyzeReceiptButton.disabled = true;
  }
  updateReceiptAnalysisStatus("Reading the receipt now...");

  try {
    const extractedChunks = [];

    for (const file of nextReceipts.slice(0, 3)) {
      const {
        data: { text },
      } = await window.Tesseract.recognize(file, "eng");

      if (text.trim()) {
        extractedChunks.push(text.trim());
      }
    }

    receiptAnalysisText = extractedChunks.join("\n\n");
    if (receiptAnalysisOutput) {
      receiptAnalysisOutput.className = "receipt-analysis-output";
      receiptAnalysisOutput.textContent =
        receiptAnalysisText || "No clear text found on the receipt.";
    }

    const suggestedTotal = extractLikelyReceiptTotal(receiptAnalysisText);

    if (suggestedTotal !== null && Number.isFinite(suggestedTotal)) {
      if (receiptTotalInput) {
        receiptTotalInput.value = suggestedTotal.toFixed(2);
      }
      updateReceiptAnalysisStatus("Receipt scanned. Please review the total and edit it if needed.");
    } else {
      updateReceiptAnalysisStatus(
        "Receipt scanned, but I could not find a clear total. Please type it manually."
      );
    }

    return { analysisText: receiptAnalysisText, suggestedTotal };
  } catch (error) {
    console.error(error);
    updateReceiptAnalysisStatus(
      "Receipt analysis could not finish. Please type the total manually."
    );
    return { analysisText: "", suggestedTotal: null };
  } finally {
    if (analyzeReceiptButton) {
      analyzeReceiptButton.disabled = false;
    }
  }
}

function resetRecordPurchaseForm() {
  recordPurchaseForm.reset();
  recordPurchaseForm.classList.remove("hidden");
  recordPurchaseStepIndex = 0;
  receiptAnalysisText = "";
  editingPurchaseEntryId = null;
  editingPurchaseCreatedAt = null;
  editingPurchaseExistingReceipts = [];
  if (purchaseSavedPanel) {
    purchaseSavedPanel.classList.add("hidden");
  }
  purchaseSaveStatus.classList.add("hidden");
  if (recordPurchaseSaveButton) {
    recordPurchaseSaveButton.classList.remove("hidden");
  }
  if (receiptAnalysisOutput) {
    receiptAnalysisOutput.className = "receipt-analysis-output empty-state";
    receiptAnalysisOutput.textContent = "No analysis yet.";
  }
  if (receiptTotalInput) {
    receiptTotalInput.value = "";
  }
  const purchaseDateInput = document.getElementById("purchase-date");
  if (purchaseDateInput) {
    purchaseDateInput.value = getTodayIsoDate();
  }
  updateReceiptAnalysisStatus("");
  renderPurchaseReceiptList();
  updatePurchaseReferenceField();
  updateRecordPurchaseStep();
  recordPurchaseStepTitle.textContent = recordPurchaseStepMeta[recordPurchaseStepIndex].title;
}

function loadPurchaseEntryForEditing(entryId) {
  const entry = purchaseEntriesCache.find((item) => item.id === entryId);

  if (!entry) {
    setCheckReceiptsStatus("That receipt could not be loaded for editing.", "error");
    return;
  }

  resetRecordPurchaseForm();
  editingPurchaseEntryId = entry.id;
  editingPurchaseCreatedAt = entry.createdAt || null;
  editingPurchaseExistingReceipts = Array.isArray(entry.receipts) ? [...entry.receipts] : [];

  document.getElementById("purchase-date").value = entry.date || "";
  purchaseLocationSelect.value = entry.location || "";
  const isRelated = Boolean(entry.relatedReference);
  purchaseRelatedInputs.forEach((input) => {
    input.checked = input.value === (isRelated ? "yes" : "no");
  });
  updatePurchaseReferenceField();
  purchaseReferenceText.value = entry.relatedReference || "";
  receiptTotalInput.value = Number(entry.total || 0).toFixed(2);
  receiptAnalysisText = entry.analysisText || "";
  receiptAnalysisOutput.className = receiptAnalysisText
    ? "receipt-analysis-output"
    : "receipt-analysis-output empty-state";
  receiptAnalysisOutput.textContent = receiptAnalysisText || "No analysis yet.";
  renderPurchaseReceiptList();
  recordPurchaseStepIndex = 0;
  updateRecordPurchaseStep();
  setPurchaseSaveStatus(`Editing receipt from ${formatDisplayDate(entry.date)}. Save when you are done.`, "warning");
  showScreen("record-purchase");
  focusCurrentRecordPurchaseStep();
}

function startAnotherPurchase() {
  resetRecordPurchaseForm();
  showScreen("record-purchase");
  focusCurrentRecordPurchaseStep();
}

function getReviewReceiptField(entryId, fieldName) {
  return checkReceiptsList.querySelector(`[data-review-receipt-${fieldName}="${entryId}"]`);
}

async function writePurchaseCopyText(textToCopy) {
  let copied = false;

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(textToCopy);
      copied = true;
    }
  } catch (_error) {
    // Some mobile browsers expose the clipboard API but reject writes.
  }

  if (!copied) {
    const copyField = document.createElement("textarea");
    copyField.value = textToCopy;
    copyField.style.position = "fixed";
    copyField.style.opacity = "0";
    document.body.appendChild(copyField);
    copyField.focus();
    copyField.select();

    try {
      copied = document.execCommand("copy");
    } catch (_error) {
      copied = false;
    }

    copyField.remove();
  }

  return copied;
}

async function copyPurchaseField(entryId, fieldName, imageIndex) {
  const entry = purchaseEntriesCache.find((item) => item.id === entryId);
  const status = checkReceiptsList.querySelector(`[data-review-save-status="${entryId}"]`);
  if (!entry || !status) return;

  let value = "";
  let label = "";
  if (fieldName === "image") {
    value = entry.receipts?.[imageIndex]?.url || "";
    label = "image link";
  } else if (fieldName === "date") {
    const date = getReviewReceiptField(entryId, "date")?.value;
    value = date ? formatShortDate(date) : "";
    label = "date";
  } else if (fieldName === "location") {
    value = formatLocationDisplay(getReviewReceiptField(entryId, "location")?.value || "");
    label = "location";
  } else if (fieldName === "total") {
    const amount = getReviewReceiptField(entryId, "total")?.value.trim();
    value = amount && Number.isFinite(Number(amount)) ? formatCurrency(Number(amount)) : "";
    label = "total";
  }

  if (!value) {
    setStatusMessage(status, `No ${label || "value"} is available to copy.`, "warning");
    return;
  }
  const copied = await writePurchaseCopyText(value);
  setStatusMessage(status, copied ? `Copied ${label}. Save any edits to record them.` : "Could not copy automatically. Please try again.", copied ? "success" : "error");
}

async function copyPurchaseInfo(entryId) {
  const entry = purchaseEntriesCache.find((item) => item.id === entryId);
  const status = checkReceiptsList.querySelector(`[data-review-save-status="${entryId}"]`);
  if (!entry || !status) return;

  const imageUrls = (entry.receipts || []).map((receipt) => receipt.url).filter(Boolean);
  if (!imageUrls.length) {
    setStatusMessage(status, "This receipt has no online image link to copy.", "warning");
    return;
  }
  const textToCopy = [
    `Date: ${formatShortDate(entry.date)}`,
    `Location: ${formatLocationDisplay(entry.location) || "Not set"}`,
    `Total: ${formatCurrency(entry.total)}`,
    ...imageUrls.map((url, index) => `Receipt image${imageUrls.length > 1 ? ` ${index + 1}` : ""}: ${url}`),
  ].join("\n");
  const copied = await writePurchaseCopyText(textToCopy);
  setStatusMessage(status, copied ? "Purchase info copied. Save any edits before copying them." : "Could not copy automatically. Please try again.", copied ? "success" : "error");
}

async function saveReviewedPurchase(entryId) {
  const entry = purchaseEntriesCache.find((item) => item.id === entryId);

  if (!entry) {
    setCheckReceiptsStatus("That purchase could not be found to save.", "error");
    return;
  }

  const dateInput = getReviewReceiptField(entryId, "date");
  const locationInput = getReviewReceiptField(entryId, "location");
  const totalInput = getReviewReceiptField(entryId, "total");
  const notesInput = getReviewReceiptField(entryId, "notes");

  if (!dateInput?.value) {
    setCheckReceiptsStatus("Please choose the purchase date before saving.", "error");
    return;
  }

  if (!locationInput?.value) {
    setCheckReceiptsStatus("Please choose the location before saving.", "error");
    return;
  }

  const totalValue = String(totalInput?.value || "").trim();

  if (!/^\d+(?:\.\d{1,2})?$/.test(totalValue) || !Number.isFinite(Number(totalValue))) {
    setCheckReceiptsStatus("Enter a valid total with up to two decimal places.", "error");
    return;
  }

  const notes = String(notesInput?.value || "").trim();

  if (!notes) {
    const confirmed = window.confirm("No note?");

    if (!confirmed) {
      setCheckReceiptsStatus("Add a note if you want it included before saving.", "warning");
      return;
    }
  }

  const payload = {
    id: entry.id,
    date: dateInput.value,
    location: locationInput.value,
    relatedReference: entry.relatedReference || "",
    receipts: entry.receipts || [],
    total: Number(totalValue),
    analysisText: entry.analysisText || "",
    notes,
    quickbooksInvoiceNumber: entry.quickbooksInvoiceNumber || "",
    createdAt: entry.createdAt || null,
    archivedAt: entry.archivedAt || null,
  };

  const saveButton = checkReceiptsList.querySelector(`[data-save-receipt-id="${entryId}"]`);
  if (saveButton) {
    saveButton.disabled = true;
    saveButton.textContent = "Saving...";
  }

  try {
    let confirmedPayload = payload;

    if (canUseSupabaseSession() && isUuid(entry.id)) {
      const { data, error } = await supabaseClient
        .from("purchase_entries")
        .update({
          purchase_date: payload.date,
          location: payload.location,
          receipt_total: payload.total,
          receipt_text: serializePurchaseReceiptText(payload),
        })
        .eq("id", entry.id)
        .select("id, purchase_date, location, receipt_total, receipt_text")
        .maybeSingle();

      if (error) {
        throw error;
      }

      if (!data || Number(data.receipt_total) !== payload.total) {
        throw new Error("The purchase update was not confirmed by Supabase.");
      }

      const savedText = parsePurchaseReceiptText(data.receipt_text);
      confirmedPayload = {
        ...payload,
        date: data.purchase_date,
        location: data.location || "",
        total: Number(data.receipt_total),
        analysisText: savedText.analysisText,
        notes: savedText.notes,
      };
    }

    replaceEditedPurchaseEntry(entry.id, buildLocalPurchaseEntry(confirmedPayload, { id: entry.id }));
    renderCheckReceiptsEntries();
    const savedStatus = checkReceiptsList.querySelector(`[data-review-save-status="${entryId}"]`);
    if (savedStatus) {
      setStatusMessage(savedStatus, `Saved total: ${formatCurrency(confirmedPayload.total)}`, "success");
    }
    setCheckReceiptsStatus(
      canUseSupabaseSession() && isUuid(entry.id)
        ? `Purchase saved online with total ${formatCurrency(confirmedPayload.total)}.`
        : "Purchase saved on this device only. Check your Supabase connection before invoicing.",
      canUseSupabaseSession() && isUuid(entry.id) ? "success" : "warning"
    );
  } catch (error) {
    console.error(error);
    const failedStatus = checkReceiptsList.querySelector(`[data-review-save-status="${entryId}"]`);
    if (failedStatus) {
      setStatusMessage(failedStatus, "The change did not save online. Please try again.", "error");
    }
    setCheckReceiptsStatus(
      `The purchase change was not saved online. ${error?.message || "Please try again."}`,
      "error"
    );
  } finally {
    if (saveButton?.isConnected) {
      saveButton.disabled = false;
      saveButton.textContent = "Save Receipt";
    }
  }
}

function setReceiptViewerZoom(nextZoom) {
  receiptViewerZoom = Math.min(4, Math.max(1, nextZoom));
  receiptViewerImage.style.width = `${receiptViewerZoom * 100}%`;
  receiptViewerImage.classList.toggle("is-zoomed", receiptViewerZoom > 1);
  receiptViewerZoomLabel.textContent = `${Math.round(receiptViewerZoom * 100)}%`;
  receiptViewerZoomOutButton.disabled = receiptViewerZoom === 1;
  receiptViewerZoomInButton.disabled = receiptViewerZoom === 4;
}

function openReceiptViewer(imageUrl, trigger) {
  receiptViewerReturnFocus = trigger;
  receiptViewerImage.src = imageUrl;
  receiptViewer.classList.remove("hidden");
  document.body.classList.add("receipt-viewer-open");
  setReceiptViewerZoom(1);
  receiptViewerScroll.scrollTo(0, 0);
  receiptViewerCloseButton.focus();
}

function closeReceiptViewer() {
  receiptViewer.classList.add("hidden");
  document.body.classList.remove("receipt-viewer-open");
  receiptViewerImage.removeAttribute("src");
  receiptViewerReturnFocus?.focus();
  receiptViewerReturnFocus = null;
}

function focusReceiptNotesField(entryId) {
  const notesField = getReviewReceiptField(entryId, "notes");

  if (!notesField) {
    return;
  }

  notesField.scrollIntoView({ behavior: "smooth", block: "center" });
  const end = notesField.value.length;
  notesField.focus({ preventScroll: true });

  try {
    notesField.setSelectionRange(end, end);
  } catch (_error) {
    // Some mobile browsers reject selection until focus settles.
  }
}

function startReceiptNoteDictation(entryId) {
  const notesField = getReviewReceiptField(entryId, "notes");

  if (!notesField) {
    return;
  }

  const isIosDevice = /iPad|iPhone|iPod/.test(window.navigator.userAgent || "");

  if (isIosDevice) {
    focusReceiptNotesField(entryId);
    setCheckReceiptsStatus(
      "The notes box is ready. Use the iPhone keyboard microphone to dictate.",
      "warning"
    );
    return;
  }

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition || null;

  if (!SpeechRecognition) {
    focusReceiptNotesField(entryId);
    setCheckReceiptsStatus("Speech input is not available here. You can type in the notes box.", "warning");
    return;
  }

  const recognition = new SpeechRecognition();
  const existingText = String(notesField.value || "").trim();
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.lang = "en-US";

  recognition.onresult = (event) => {
    const transcript = [...event.results]
      .map((result) => result[0].transcript)
      .join(" ")
      .trim();

    notesField.value = [existingText, transcript].filter(Boolean).join(existingText ? "\n" : "");
    setCheckReceiptsStatus("Dictation added to the note.", "success");
  };

  recognition.onerror = () => {
    setCheckReceiptsStatus("Speech could not be captured. You can type the note instead.", "warning");
  };

  focusReceiptNotesField(entryId);
  recognition.start();
}

function clearReceiptNote(entryId) {
  const notesField = getReviewReceiptField(entryId, "notes");

  if (!notesField?.value.trim()) {
    return;
  }

  const confirmed = window.confirm("Clear this note?");

  if (!confirmed) {
    return;
  }

  notesField.value = "";
}

function updateVoiceStatus(message) {
  voiceStatus.textContent = message;
}

function setVoiceModalVisible(isVisible) {
  voiceModal.classList.toggle("hidden", !isVisible);
}

function setupSpeechRecognition() {
  const isIosDevice = /iPad|iPhone|iPod/.test(window.navigator.userAgent || "");
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition || null;

  if (isIosDevice) {
    updateVoiceStatus("Tap Dictate, then use the iPhone keyboard microphone.");
    voiceCommentButton.disabled = false;
    return;
  }

  if (!SpeechRecognition) {
    updateVoiceStatus("Speech input is not available on this device.");
    voiceCommentButton.disabled = true;
    return;
  }

  speechRecognition = new SpeechRecognition();
  speechRecognition.continuous = true;
  speechRecognition.interimResults = true;
  speechRecognition.lang = "en-US";

  speechRecognition.onstart = () => {
    speechSessionActive = true;
    speechBaseText = commentsText.value.trim();
    voiceCommentButton.classList.add("listening");
    setVoiceModalVisible(true);
    updateVoiceStatus("Listening...");
  };

  speechRecognition.onresult = (event) => {
    const transcript = [...event.results]
      .map((result) => result[0].transcript)
      .join(" ")
      .trim();

    const mergedText = [speechBaseText, transcript].filter(Boolean).join("\n").trim();
    commentsText.value = mergedText;
    updateCommentsPreview();
  };

  speechRecognition.onerror = () => {
    voiceCommentButton.classList.remove("listening");
    speechSessionActive = false;
    setVoiceModalVisible(false);
    updateVoiceStatus("Speech could not be captured. You can still type in the textbox.");
  };

  speechRecognition.onend = () => {
    voiceCommentButton.classList.remove("listening");
    setVoiceModalVisible(false);
    if (speechSessionActive) {
      speechSessionActive = false;
      updateVoiceStatus("Speech captured.");
    }
  };
}

function startVoiceCapture() {
  const isIosDevice = /iPad|iPhone|iPod/.test(window.navigator.userAgent || "");

  if (isIosDevice) {
    commentsText.scrollIntoView({ behavior: "smooth", block: "center" });
    updateVoiceStatus("Opening the keyboard. Tap the microphone on the iPhone keyboard to dictate.");

    const moveCursorToEnd = () => {
      const end = commentsText.value.length;
      commentsText.focus({ preventScroll: true });
      commentsText.click();

      try {
        commentsText.setSelectionRange(end, end);
      } catch (_error) {
        // iOS can reject selection changes before the keyboard is fully ready.
      }
    };

    moveCursorToEnd();
    window.setTimeout(moveCursorToEnd, 60);
    window.setTimeout(moveCursorToEnd, 180);
    return;
  }

  if (!speechRecognition || speechSessionActive) {
    return;
  }

  try {
    speechRecognition.start();
  } catch (_error) {
    updateVoiceStatus("Speech could not start. You can still type in the textbox.");
  }
}

function stopVoiceCapture() {
  if (!speechRecognition || !speechSessionActive) {
    return;
  }

  speechSessionActive = false;
  speechRecognition.stop();
}

function clearComments() {
  if (!dayCommentDraft.trim()) {
    return;
  }

  const confirmed = window.confirm("Clear all comment text?");

  if (!confirmed) {
    return;
  }

  commentsText.value = "";
  dayCommentDraft = "";
  updateCommentsPreview();
  updateVoiceStatus("Comments cleared.");
}

function getSelectedEmployees() {
  return [...document.querySelectorAll('input[name="employee"]:checked')].map(
    (checkbox) => checkbox.value
  );
}

function getCurrentHoursDraft() {
  const draft = {};

  employees.forEach((employee) => {
    const input = document.getElementById(`hours-${employee.id}`);

    if (input && input.value) {
      draft[employee.id] = input.value;
    }
  });

  return draft;
}

function renderHoursFields() {
  const existingHoursDraft = getCurrentHoursDraft();
  const selectedEmployees = getSelectedEmployees();

  if (!selectedEmployees.length) {
    hoursFields.className = "hours-grid empty-state";
    hoursFields.textContent = "Select at least one employee to enter hours.";
    return;
  }

  hoursFields.className = "hours-grid";
  hoursFields.innerHTML = "";

  selectedEmployees.forEach((employee) => {
    const employeeProfile = getEmployeeById(employee);
    const row = document.createElement("div");
    row.className = "hours-row";

    const label = document.createElement("label");
    label.textContent = getEmployeeLabel(employeeProfile || { firstName: employee });
    label.setAttribute("for", `hours-${employee}`);

    const input = document.createElement("input");
    input.id = `hours-${employee}`;
    input.name = `hours-${employee}`;
    input.type = "number";
    input.min = "0";
    input.step = "0.25";
    input.required = true;
    input.placeholder = "Enter hours";
    input.value = existingHoursDraft[employee] || "8";

    row.append(label, input);
    hoursFields.appendChild(row);
  });
}

function addEmployee() {
  const firstName = newEmployeeFirstNameInput.value.trim();
  const lastName = newEmployeeLastNameInput.value.trim();
  const rate = Number(newEmployeeRateInput.value || 0);

  if (!firstName) {
    return;
  }

  const nextEmployee = normalizeEmployeeProfile(
    {
      firstName,
      lastName,
      rate,
    },
    employees.length
  );

  const alreadyExists = employees.some(
    (employee) =>
      getEmployeeLabel(employee).toLowerCase() === getEmployeeLabel(nextEmployee).toLowerCase()
  );

  if (alreadyExists) {
    return;
  }

  saveEmployees([...employees, nextEmployee]);
  newEmployeeFirstNameInput.value = "";
  newEmployeeLastNameInput.value = "";
  newEmployeeRateInput.value = "";
  newEmployeePanel.classList.add("hidden");
  renderEmployees();
  renderHoursFields();
  renderSettingsEmployees();
}

async function saveEntryToSupabase(payload) {
  if (!supabaseClient) {
    return {
      id: payload.id || null,
      attachments: payload.attachments,
      createdAt: payload.createdAt || null,
      mode: "local-only",
      message: "Saved in this browser. Add Supabase in config.js to save online.",
    };
  }

  if (payload.id && isUuid(payload.id)) {
    const updateVariants = [
      {
        work_date: payload.date,
        location: payload.location,
        comments: payload.comments,
        related_reference: payload.relatedReference,
        related_description: payload.relatedDescription,
        attachments: payload.attachments,
      },
      {
        work_date: payload.date,
        location: payload.location,
        comments: payload.comments,
        related_reference: payload.relatedReference,
      },
      {
        work_date: payload.date,
        location: payload.location,
      },
    ];

    let updateError = null;

    for (const updatePayload of updateVariants) {
      const result = await supabaseClient.from("day_entries").update(updatePayload).eq("id", payload.id);

      if (!result.error) {
        updateError = null;
        break;
      }

      updateError = result.error;
    }

    if (updateError) {
      throw updateError;
    }

    const deleteEmployeesResult = await supabaseClient
      .from("day_entry_employees")
      .delete()
      .eq("day_entry_id", payload.id);

    if (deleteEmployeesResult.error) {
      throw deleteEmployeesResult.error;
    }

    const employeeRows = payload.employees.map((item) => ({
      day_entry_id: payload.id,
      employee_id: item.employeeId,
      employee_name: item.employee,
      first_name: item.firstName,
      last_name: item.lastName,
      hours: item.hours,
      hourly_rate: item.rate,
      total_pay: item.totalPay,
    }));
    const employeeInsertVariants = [
      employeeRows,
      payload.employees.map((item) => ({
        day_entry_id: payload.id,
        employee_name: item.employee,
        first_name: item.firstName,
        last_name: item.lastName,
        hours: item.hours,
        hourly_rate: item.rate,
        total_pay: item.totalPay,
      })),
      payload.employees.map((item) => ({
        day_entry_id: payload.id,
        employee_name: item.employee,
        hours: item.hours,
      })),
    ];

    let employeesError = null;

    for (const employeeInsertPayload of employeeInsertVariants) {
      const result = await supabaseClient.from("day_entry_employees").insert(employeeInsertPayload);

      if (!result.error) {
        employeesError = null;
        break;
      }

      employeesError = result.error;
    }

    if (employeesError) {
      throw employeesError;
    }

    let uploadedAttachments = [...(editingDayExistingAttachments || [])];
    const attachmentFiles = [...attachmentInput.files];

    if (attachmentFiles.length) {
      const nextAttachments = [...uploadedAttachments];

      for (const file of attachmentFiles) {
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
        const path = `${currentSession.user.id}/${payload.id}/${Date.now()}-${safeName}`;

        const { error: uploadError } = await supabaseClient.storage
          .from("day-attachments")
          .upload(path, file, { upsert: false });

        if (uploadError) {
          nextAttachments.push({
            name: file.name,
            size: file.size,
            type: file.type,
          });
          continue;
        }

        const { data: publicData } = supabaseClient.storage.from("day-attachments").getPublicUrl(path);
        nextAttachments.push({
          name: file.name,
          size: file.size,
          type: file.type,
          url: publicData.publicUrl,
        });
      }

      uploadedAttachments = nextAttachments;
    }

    await supabaseClient
      .from("day_entries")
      .update({ attachments: uploadedAttachments })
      .eq("id", payload.id);

    return {
      id: payload.id,
      attachments: uploadedAttachments,
      createdAt: payload.createdAt || null,
      mode: "supabase",
      message: "Updated in Supabase and in this browser.",
    };
  }

  const insertVariants = [
    {
      work_date: payload.date,
      location: payload.location,
      comments: payload.comments,
      related_reference: payload.relatedReference,
      related_description: payload.relatedDescription,
      attachments: payload.attachments,
    },
    {
      work_date: payload.date,
      location: payload.location,
      comments: payload.comments,
      related_reference: payload.relatedReference,
    },
    {
      work_date: payload.date,
      location: payload.location,
    },
  ];

  let dayEntry = null;
  let dayEntryError = null;

  for (const insertPayload of insertVariants) {
    const result = await supabaseClient
      .from("day_entries")
      .insert(insertPayload)
      .select("id")
      .single();

    if (!result.error) {
      dayEntry = result.data;
      dayEntryError = null;
      break;
    }

    dayEntryError = result.error;
  }

  if (dayEntryError) {
    throw dayEntryError;
  }

  const employeeRows = payload.employees.map((item) => ({
    day_entry_id: dayEntry.id,
    employee_id: item.employeeId,
    employee_name: item.employee,
    first_name: item.firstName,
    last_name: item.lastName,
    hours: item.hours,
    hourly_rate: item.rate,
    total_pay: item.totalPay,
  }));
  const employeeInsertVariants = [
    employeeRows,
    payload.employees.map((item) => ({
      day_entry_id: dayEntry.id,
      employee_name: item.employee,
      first_name: item.firstName,
      last_name: item.lastName,
      hours: item.hours,
      hourly_rate: item.rate,
      total_pay: item.totalPay,
    })),
    payload.employees.map((item) => ({
      day_entry_id: dayEntry.id,
      employee_name: item.employee,
      hours: item.hours,
    })),
  ];

  let employeesError = null;

  for (const employeeInsertPayload of employeeInsertVariants) {
    const result = await supabaseClient.from("day_entry_employees").insert(employeeInsertPayload);

    if (!result.error) {
      employeesError = null;
      break;
    }

    employeesError = result.error;
  }

  if (employeesError) {
    throw employeesError;
  }

  let uploadedAttachments = payload.attachments;
  const attachmentFiles = [...attachmentInput.files];

  if (attachmentFiles.length) {
    const nextAttachments = [];

    for (const file of attachmentFiles) {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
      const path = `${currentSession.user.id}/${dayEntry.id}/${Date.now()}-${safeName}`;

      const { error: uploadError } = await supabaseClient.storage
        .from("day-attachments")
        .upload(path, file, { upsert: false });

      if (uploadError) {
        nextAttachments.push({
          name: file.name,
          size: file.size,
          type: file.type,
        });
        continue;
      }

      const { data: publicData } = supabaseClient.storage.from("day-attachments").getPublicUrl(path);
      nextAttachments.push({
        name: file.name,
        size: file.size,
        type: file.type,
        url: publicData.publicUrl,
      });
    }

    uploadedAttachments = nextAttachments;

    await supabaseClient
      .from("day_entries")
      .update({ attachments: uploadedAttachments })
      .eq("id", dayEntry.id);
  }

  return {
    id: dayEntry.id,
    attachments: uploadedAttachments,
    createdAt: payload.createdAt || new Date().toISOString(),
    mode: "supabase",
    message: "Saved to Supabase and to this browser.",
  };
}

async function savePurchaseToSupabase(payload) {
  if (!supabaseClient) {
    return {
      id: payload.id || null,
      receipts: payload.receipts,
      createdAt: payload.createdAt || null,
      mode: "local-only",
      message: "Saved in this browser. Add the purchase table in Supabase to save online.",
    };
  }

  const serializedReceiptText = serializePurchaseReceiptText(payload);

  if (payload.id && isUuid(payload.id)) {
    const updateVariants = [
      {
        purchase_date: payload.date,
        location: payload.location,
        related_reference: payload.relatedReference,
        quickbooks_invoice_number: payload.quickbooksInvoiceNumber,
        receipt_total: payload.total,
        receipt_files: payload.receipts,
        receipt_text: serializedReceiptText,
      },
      {
        purchase_date: payload.date,
        location: payload.location,
        related_reference: payload.relatedReference,
        quickbooks_invoice_number: payload.quickbooksInvoiceNumber,
        receipt_total: payload.total,
        receipt_text: serializedReceiptText,
      },
      {
        purchase_date: payload.date,
        receipt_total: payload.total,
      },
    ];

    let updateError = null;

    for (const updatePayload of updateVariants) {
      const result = await supabaseClient
        .from("purchase_entries")
        .update(updatePayload)
        .eq("id", payload.id);

      if (!result.error) {
        updateError = null;
        break;
      }

      updateError = result.error;
    }

    if (updateError) {
      throw updateError;
    }

    let uploadedReceipts = [...(editingPurchaseExistingReceipts || [])];
    const receiptFiles = [...purchaseReceiptInput.files];

    if (receiptFiles.length) {
      const nextReceipts = [...uploadedReceipts];

      for (const file of receiptFiles) {
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
        const path = `${currentSession.user.id}/${payload.id}/${Date.now()}-${safeName}`;

        const { error: uploadError } = await supabaseClient.storage
          .from("purchase-receipts")
          .upload(path, file, { upsert: false });

        if (uploadError) {
          nextReceipts.push({
            name: file.name,
            size: file.size,
            type: file.type,
          });
          continue;
        }

        const { data: publicData } = supabaseClient.storage
          .from("purchase-receipts")
          .getPublicUrl(path);

        nextReceipts.push({
          name: file.name,
          size: file.size,
          type: file.type,
          url: publicData.publicUrl,
        });
      }

      uploadedReceipts = nextReceipts;
    }

    await supabaseClient
      .from("purchase_entries")
      .update({ receipt_files: uploadedReceipts })
      .eq("id", payload.id);

    return {
      id: payload.id,
      receipts: uploadedReceipts,
      createdAt: payload.createdAt || null,
      mode: "supabase",
      message: "Updated in Supabase and in this browser.",
    };
  }

  const insertVariants = [
    {
      purchase_date: payload.date,
      location: payload.location,
      related_reference: payload.relatedReference,
      quickbooks_invoice_number: payload.quickbooksInvoiceNumber,
      receipt_total: payload.total,
      receipt_files: payload.receipts,
      receipt_text: serializedReceiptText,
    },
    {
      purchase_date: payload.date,
      location: payload.location,
      related_reference: payload.relatedReference,
      quickbooks_invoice_number: payload.quickbooksInvoiceNumber,
      receipt_total: payload.total,
      receipt_text: serializedReceiptText,
    },
    {
      purchase_date: payload.date,
      receipt_total: payload.total,
    },
  ];

  let purchaseEntry = null;
  let purchaseEntryError = null;

  for (const insertPayload of insertVariants) {
    const result = await supabaseClient
      .from("purchase_entries")
      .insert(insertPayload)
      .select("id")
      .single();

    if (!result.error) {
      purchaseEntry = result.data;
      purchaseEntryError = null;
      break;
    }

    purchaseEntryError = result.error;
  }

  if (purchaseEntryError) {
    throw purchaseEntryError;
  }

  let uploadedReceipts = payload.receipts;
  const receiptFiles = [...purchaseReceiptInput.files];

  if (receiptFiles.length) {
    const nextReceipts = [];

    for (const file of receiptFiles) {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
      const path = `${currentSession.user.id}/${purchaseEntry.id}/${Date.now()}-${safeName}`;

      const { error: uploadError } = await supabaseClient.storage
        .from("purchase-receipts")
        .upload(path, file, { upsert: false });

      if (uploadError) {
        nextReceipts.push({
          name: file.name,
          size: file.size,
          type: file.type,
        });
        continue;
      }

      const { data: publicData } = supabaseClient.storage
        .from("purchase-receipts")
        .getPublicUrl(path);

      nextReceipts.push({
        name: file.name,
        size: file.size,
        type: file.type,
        url: publicData.publicUrl,
      });
    }

    uploadedReceipts = nextReceipts;

    await supabaseClient
      .from("purchase_entries")
      .update({ receipt_files: uploadedReceipts })
      .eq("id", purchaseEntry.id);
  }

  return {
    id: purchaseEntry.id,
    receipts: uploadedReceipts,
    createdAt: payload.createdAt || new Date().toISOString(),
    mode: "supabase",
    message: "Saved to Supabase and to this browser.",
  };
}

function getPurchaseSaveErrorMessage(error) {
  const message = `${error?.message || ""} ${error?.details || ""}`.toLowerCase();

  if (
    message.includes("purchase_entries") &&
    (message.includes("does not exist") ||
      message.includes("schema cache") ||
      message.includes("setup is missing"))
  ) {
    return "Supabase is missing the purchase table. Run the updated SQL in supabase/schema.sql, then try again.";
  }

  if (
    message.includes("location") ||
    message.includes("receipt_total") ||
    message.includes("receipt_files") ||
    message.includes("receipt_text") ||
    message.includes("quickbooks_invoice_number") ||
    message.includes("related_reference")
  ) {
    return "Supabase is missing the latest purchase columns. Run the updated SQL in supabase/schema.sql, then try again.";
  }

  if (
    message.includes("row-level security") ||
    message.includes("permission denied") ||
    message.includes("jwt")
  ) {
    return "Supabase blocked the purchase save. Please sign out, sign back in, and make sure the latest SQL policies were run.";
  }

  if (
    message.includes("storage") ||
    message.includes("bucket") ||
    message.includes("purchase-receipts")
  ) {
    return "Supabase saved the purchase, but receipt uploads need the latest storage bucket setup from supabase/schema.sql.";
  }

  return "Supabase save failed, but the purchase was saved in this browser. Run the updated SQL in supabase/schema.sql and check your Supabase setup.";
}

async function checkPurchaseSupabaseReady() {
  if (!canUseSupabaseSession()) {
    purchaseSupabaseReady = false;
    return false;
  }

  const { error } = await supabaseClient.from("purchase_entries").select("id").limit(1);

  if (error) {
    purchaseSupabaseReady = false;
    setPurchaseSaveStatus(getPurchaseSaveErrorMessage(error), "warning");
    return false;
  }

  purchaseSupabaseReady = true;
  if (!purchaseSaveStatus.classList.contains("error")) {
    purchaseSaveStatus.classList.add("hidden");
  }
  return true;
}

async function saveDayEntry(event) {
  event?.preventDefault();

  if (!currentSession?.user) {
    setSaveStatus("Please sign in before saving entries.", "error");
    applyAuthState(null);
    return;
  }

  const selectedEmployees = getSelectedEmployees();

  if (!selectedEmployees.length) {
    alert("Please select at least one employee.");
    return;
  }

  if (!locations.length) {
    alert("Please add your locations in app.js before saving day entries.");
    return;
  }

  const hoursByEmployee = selectedEmployees.map((employee) => ({
    employeeId: employee,
    profile: getEmployeeById(employee),
    hours: document.getElementById(`hours-${employee}`).value,
  }));

  const payload = {
    id: editingDayEntryId,
    date: workDateInput.value,
    location: getSelectedDayLocations().join(" | "),
    employees: hoursByEmployee.map((item) => ({
      employeeId: item.employeeId,
      employee: getEmployeeLabel(item.profile || { firstName: item.employeeId }),
      firstName: item.profile?.firstName || "",
      lastName: item.profile?.lastName || "",
      hours: Number(item.hours),
      rate: getEmployeeRate(item.profile || { rate: 0 }),
      totalPay: Number(item.hours) * getEmployeeRate(item.profile || { rate: 0 }),
    })),
    attachments: [...attachmentInput.files].map((file) => ({
      name: file.name,
      size: file.size,
      type: file.type,
    })),
    comments: dayCommentDraft.trim(),
    relatedReference:
      getDayReferenceMode() !== "no" ? dayReferenceText.value.trim() : "",
    relatedDescription:
      getDayReferenceMode() === "expansive" && selectedDayTickets.length
        ? getSelectedDayTicketDescriptions()
        : "",
    createdAt: editingDayCreatedAt,
    archivedAt: null,
  };

  const isEditingSameDate = Boolean(
    editingDayEntryId && editingDayOriginalDate && payload.date === editingDayOriginalDate
  );

  if (isRecordedDay(payload.date) && !isEditingSameDate) {
    updateWorkDateLockState();
    setSaveStatus("That day has already been recorded. Please choose a different day.", "error");
    return;
  }

  try {
    const previousEntryId = editingDayEntryId;
    const saveResult = await saveEntryToSupabase(payload);
    const savedEntry = buildLocalDayEntry(
      { ...payload, attachments: saveResult.attachments || payload.attachments },
      saveResult
    );
    localStorage.setItem("latestDayEntry", JSON.stringify(savedEntry, null, 2));
    replaceEditedDayEntry(previousEntryId, savedEntry);
    if (editingDayOriginalDate && editingDayOriginalDate !== payload.date) {
      removeRecordedDayDate(editingDayOriginalDate);
    }
    addRecordedDayDate(payload.date);
    recordDayForm.classList.add("hidden");
    recordDayStepTitle.textContent = "Day Recorded";
    savedEntryTitle.textContent = formatSavedDayTitle(payload.date);
    savedEntryOutput.textContent = formatDaySummary(savedEntry);
    savedEntryPanel.classList.remove("hidden");
    recordDaySaveButton.classList.add("hidden");
    recordDayCompleted = true;
    setSaveStatus(
      saveResult.message,
      saveResult.mode === "supabase" ? "success" : "warning"
    );
    loadCheckHoursEntries();
  } catch (error) {
    console.error(error);

    if (error?.code === "23505") {
      addRecordedDayDate(payload.date);
      setSaveStatus("That day has already been recorded and is locked.", "error");
      return;
    }

    const previousEntryId = editingDayEntryId;
    const savedEntry = buildLocalDayEntry(payload, { id: null });
    localStorage.setItem("latestDayEntry", JSON.stringify(savedEntry, null, 2));
    replaceEditedDayEntry(previousEntryId, savedEntry);
    if (editingDayOriginalDate && editingDayOriginalDate !== payload.date) {
      removeRecordedDayDate(editingDayOriginalDate);
    }
    addRecordedDayDate(payload.date);
    recordDayForm.classList.add("hidden");
    recordDayStepTitle.textContent = "Day Recorded";
    savedEntryTitle.textContent = formatSavedDayTitle(payload.date);
    savedEntryOutput.textContent = formatDaySummary(savedEntry);
    savedEntryPanel.classList.remove("hidden");
    recordDaySaveButton.classList.add("hidden");
    recordDayCompleted = true;
    setSaveStatus(
      "Supabase save failed, but the entry was saved in this browser. Check your login and Supabase setup.",
      "error"
    );
    renderAttachmentList();
    updateCommentsPreview();
    loadCheckHoursEntries();
  }
}

async function savePurchaseEntry(event) {
  event?.preventDefault();

  if (!currentSession?.user) {
    setPurchaseSaveStatus("Please sign in before saving purchases.", "error");
    applyAuthState(null);
    return;
  }

  const selectedReceipts = [...purchaseReceiptInput.files];

  if (!selectedReceipts.length) {
    setPurchaseSaveStatus("Please add a receipt picture before saving.", "error");
    return;
  }

  const analysisResult = await analyzeReceiptFiles(selectedReceipts);
  const purchaseDateInput = document.getElementById("purchase-date");
  const purchaseDate = purchaseDateInput?.value || getTodayIsoDate();
  const inferredTotal =
    analysisResult.suggestedTotal !== null && Number.isFinite(analysisResult.suggestedTotal)
      ? Number(analysisResult.suggestedTotal)
      : Number(receiptTotalInput?.value || 0);

  const payload = {
    id: editingPurchaseEntryId,
    date: purchaseDate,
    location: "",
    relatedReference: "",
    receipts: selectedReceipts.map((file) => ({
      name: file.name,
      size: file.size,
      type: file.type,
    })),
    total: inferredTotal,
    analysisText: analysisResult.analysisText || receiptAnalysisText,
    notes: "",
    quickbooksInvoiceNumber: "",
    createdAt: editingPurchaseCreatedAt,
    archivedAt: null,
  };

  try {
    const previousEntryId = editingPurchaseEntryId;
    const saveResult = await savePurchaseToSupabase(payload);
    const savedPurchase = buildLocalPurchaseEntry(
      { ...payload, receipts: saveResult.receipts || payload.receipts },
      saveResult
    );
    localStorage.setItem("latestPurchaseEntry", JSON.stringify(savedPurchase, null, 2));
    replaceEditedPurchaseEntry(previousEntryId, savedPurchase);
    resetRecordPurchaseForm();
    setPurchaseSaveStatus(
      saveResult.message,
      saveResult.mode === "supabase" ? "success" : "warning"
    );
    await loadCheckReceiptsEntries();
    setCheckReceiptsStatus("Receipt uploaded. Review the purchase details below.", "success");
    showScreen("check-receipts");
  } catch (error) {
    console.error(error);
    const previousEntryId = editingPurchaseEntryId;
    const savedPurchase = buildLocalPurchaseEntry(payload, { id: null });
    localStorage.setItem("latestPurchaseEntry", JSON.stringify(savedPurchase, null, 2));
    replaceEditedPurchaseEntry(previousEntryId, savedPurchase);
    resetRecordPurchaseForm();
    setPurchaseSaveStatus(getPurchaseSaveErrorMessage(error), "error");
    await loadCheckReceiptsEntries();
    setCheckReceiptsStatus(
      "Receipt was kept on this device. Review it below and check Supabase before processing.",
      "warning"
    );
    showScreen("check-receipts");
  }
}

document.querySelectorAll("[data-screen]").forEach((button) => {
  button.addEventListener("click", () => {
    const screenName = button.dataset.screen;

    if (screenName === "record-day") {
      maybeStartFreshRecordDay();
    }

    if (screenName === "record-purchase") {
      maybeStartFreshRecordPurchase();
    }

    if (screenName === "archived-items") {
      setArchivedItemsFilter(button.dataset.archivedFilter || "day");
    }

    showScreen(screenName);
  });
});

addEmployeeButton.addEventListener("click", addEmployee);
toggleNewEmployeeButton.addEventListener("click", toggleNewEmployeePanel);
attachmentInput.addEventListener("change", renderAttachmentList);
scheduleDateInput.addEventListener("change", handleScheduleDateChange);
scheduleCalendarPrevButton.addEventListener("click", () => {
  ensureScheduleCalendarMonth();
  scheduleCalendarMonth = shiftMonthKey(scheduleCalendarMonth, -1);
  renderScheduleCalendar();
});
scheduleCalendarNextButton.addEventListener("click", () => {
  ensureScheduleCalendarMonth();
  scheduleCalendarMonth = shiftMonthKey(scheduleCalendarMonth, 1);
  renderScheduleCalendar();
});
scheduleCalendarGrid.addEventListener("click", async (event) => {
  const dayButton = event.target.closest("[data-schedule-calendar-date]");

  if (!dayButton) {
    return;
  }

  const selectedDate = String(dayButton.dataset.scheduleCalendarDate || "").trim();

  if (!selectedDate || selectedDate < getTomorrowIsoDate()) {
    setScheduleStatus("Please choose a future day after July 23, 2026.", "warning");
    return;
  }

  await openScheduledDate(selectedDate);
});
scheduleCalendarGrid.addEventListener("touchend", async (event) => {
  const dayButton = event.target.closest("[data-schedule-calendar-date]");

  if (!dayButton) {
    return;
  }

  event.preventDefault();
  const selectedDate = String(dayButton.dataset.scheduleCalendarDate || "").trim();

  if (!selectedDate || selectedDate < getTomorrowIsoDate()) {
    setScheduleStatus("Please choose a future day after July 23, 2026.", "warning");
    return;
  }

  await openScheduledDate(selectedDate);
});
scheduleTaskTypeInputs.forEach((input) =>
  input.addEventListener("change", () => {
    updateScheduleTaskTypePanels();
    hideScheduleStatus();
  })
);
scheduleSiteFilter.addEventListener("change", async () => {
  if (!scheduleSelectedDate) {
    return;
  }

  await persistScheduleDayState(scheduleSelectedDate, {
    ticketSite: scheduleSiteFilter.value,
    ticketPage: 1,
  }, { silent: true });
  renderScheduleTicketResults();
});
scheduleTicketSearchInput.addEventListener("input", async () => {
  if (!scheduleSelectedDate) {
    return;
  }

  await persistScheduleDayState(scheduleSelectedDate, {
    ticketSearch: scheduleTicketSearchInput.value,
    ticketPage: 1,
  }, { silent: true });
  renderScheduleTicketResults();
});
scheduleDateSortSelect.addEventListener("change", async () => {
  if (!scheduleSelectedDate) {
    return;
  }

  await persistScheduleDayState(scheduleSelectedDate, {
    ticketSort: scheduleDateSortSelect.value === "asc" ? "asc" : "desc",
    ticketPage: 1,
  }, { silent: true });
  renderScheduleTicketResults();
});
schedulePagePrevButton.addEventListener("click", () => {
  if (!scheduleSelectedDate) {
    return;
  }

  goToSchedulePage(getScheduleDayState(scheduleSelectedDate).ticketPage - 1);
});
schedulePageNextButton.addEventListener("click", () => {
  if (!scheduleSelectedDate) {
    return;
  }

  goToSchedulePage(getScheduleDayState(scheduleSelectedDate).ticketPage + 1);
});
schedulePageJump.addEventListener("change", () => {
  goToSchedulePage(schedulePageJump.value);
});
scheduleAddCustomTaskButton.addEventListener("click", addScheduleCustomTask);
scheduleTicketResults.addEventListener("click", async (event) => {
  const addButton = event.target.closest("[data-schedule-ticket-add]");

  if (!addButton) {
    return;
  }

  await addScheduleTicketTask(addButton.dataset.scheduleTicketAdd);
});
scheduleTasksList.addEventListener("click", async (event) => {
  const editButton = event.target.closest("[data-schedule-task-edit]");
  const deleteButton = event.target.closest("[data-schedule-task-delete]");

  if (editButton) {
    editScheduleTask(editButton.dataset.scheduleTaskEdit);
    return;
  }

  if (!deleteButton) {
    return;
  }

  await removeScheduleTask(deleteButton.dataset.scheduleTaskDelete);
});
scheduleTicketResults.addEventListener("touchstart", (event) => {
  scheduleSwipeStartX = event.changedTouches[0]?.clientX || 0;
});
scheduleTicketResults.addEventListener("touchend", (event) => {
  const endX = event.changedTouches[0]?.clientX || 0;
  const deltaX = endX - scheduleSwipeStartX;

  if (Math.abs(deltaX) < 40 || !scheduleSelectedDate) {
    return;
  }

  if (deltaX < 0) {
    goToSchedulePage(getScheduleDayState(scheduleSelectedDate).ticketPage + 1);
    return;
  }

  goToSchedulePage(getScheduleDayState(scheduleSelectedDate).ticketPage - 1);
});
scheduleEditDayButton.addEventListener("click", editSelectedScheduledDay);
scheduleDeleteDayButton.addEventListener("click", deleteScheduledDay);
scheduleBackToCalendarButton.addEventListener("click", closeScheduledDateView);
scheduleCancelCustomTaskButton.addEventListener("click", clearScheduleCustomTaskEdit);
scheduleFetchOlderButton.addEventListener("click", fetchOlderScheduleTickets);
workDateInput.addEventListener("input", updateWorkDateLockState);
workDateInput.addEventListener("change", updateWorkDateLockState);
dayScheduleImportButton.addEventListener("click", importScheduleIntoDay);
dayScheduleSkipButton.addEventListener("click", () => {
  dismissedScheduleImportDate = String(workDateInput.value || "").trim();
  clearDayScheduleImportPrompt();
});
purchaseReceiptInput.addEventListener("change", () => {
  renderPurchaseReceiptList();
  receiptAnalysisText = "";
  receiptAnalysisOutput.className = "receipt-analysis-output empty-state";
  receiptAnalysisOutput.textContent = "No analysis yet.";
  updateReceiptAnalysisStatus("");
});
authForm.addEventListener("submit", sendMagicLink);
staticLoginButton.addEventListener("click", signInWithStaticCredentials);
resetPasswordButton.addEventListener("click", requestPasswordReset);
passwordResetForm.addEventListener("submit", saveNewPassword);
signOutButton.addEventListener("click", signOut);
authPinInput.addEventListener("input", updateMagicLinkButton);
authUsernameInput.addEventListener("input", updateAuthDebugEmail);
commentsText.addEventListener("input", updateCommentsPreview);
recordDayPrevButton.addEventListener("click", goToPreviousRecordDayStep);
recordDayCancelButton.addEventListener("click", cancelRecordDay);
recordDayNextButton.addEventListener("click", goToNextRecordDayStep);
recordDaySaveButton.addEventListener("click", () => {
  if (!validateCurrentRecordDayStep()) {
    return;
  }

  saveDayEntry();
});
recordPurchasePrevButton?.addEventListener("click", goToPreviousRecordPurchaseStep);
recordPurchaseNextButton?.addEventListener("click", goToNextRecordPurchaseStep);
recordPurchaseSaveButton?.addEventListener("click", savePurchaseEntry);
dayRelatedInputs.forEach((input) => input.addEventListener("change", updateDayReferenceField));
purchaseRelatedInputs.forEach((input) =>
  input.addEventListener("change", updatePurchaseReferenceField)
);
clearCommentsButton.addEventListener("click", clearComments);
voiceCommentButton.addEventListener("click", startVoiceCapture);
voiceStopButton.addEventListener("click", stopVoiceCapture);
analyzeReceiptButton?.addEventListener("click", analyzeReceipt);
showDaysButton.addEventListener("click", showSelectedDays);
archiveSelectedDaysButton.addEventListener("click", archiveSelectedDaysFromSelectedScreen);
copySelectedDaysButton.addEventListener("click", copySelectedDaysReport);
archiveDaysButton.addEventListener("click", archiveSelectedDays);
selectAllDaysButton.addEventListener("click", toggleSelectAllDays);
archiveReceiptsButton.addEventListener("click", archiveSelectedReceipts);
selectAllReceiptsButton?.addEventListener("click", toggleSelectAllReceipts);
syncTicketsButton.addEventListener("click", syncTickets);
ticketsFilterButton.addEventListener("click", toggleTicketFilterPanel);
ticketsByTimeButton.addEventListener("click", () => setTicketViewMode("time"));
ticketsByLocationButton.addEventListener("click", () => setTicketViewMode("location"));
resetTicketFiltersButton.addEventListener("click", resetTicketFilters);
ticketSiteFilter.addEventListener("change", () => {
  if (ticketDiscoveryData) {
    renderTicketsDiscovery(ticketDiscoveryData);
  }
});
ticketStatusFilter.addEventListener("change", () => {
  if (ticketDiscoveryData) {
    renderTicketsDiscovery(ticketDiscoveryData);
  }
});
loadDayTicketsButton.addEventListener("click", loadTicketsForDayPicker);
dayTicketFilterButton.addEventListener("click", toggleDayTicketFilterPanel);
dayTicketStatusFilter.addEventListener("change", renderDayTicketPicker);
dayTicketSearchInput.addEventListener("input", renderDayTicketPicker);
dayTicketList.addEventListener("click", (event) => {
  const selectButton = event.target.closest("[data-day-ticket-select]");

  if (!selectButton) {
    return;
  }

  selectDayTicket(selectButton.dataset.dayTicketSelect);
});
ticketsList.addEventListener("click", (event) => {
  const compactButton = event.target.closest("[data-ticket-compact]");
  const selectButton = event.target.closest("[data-ticket-select]");
  const actionsButton = event.target.closest("[data-ticket-actions]");
  const bulkActionButton = event.target.closest("[data-ticket-bulk-action]");
  const actionButton = event.target.closest("[data-ticket-action]");

  if (compactButton) {
    const compactId = `compact-${compactButton.dataset.ticketCompact}`;
    openTicketActionId = openTicketActionId === compactId ? "" : compactId;

    if (ticketDiscoveryData) {
      renderTicketsDiscovery(ticketDiscoveryData);
    }
    return;
  }

  if (selectButton) {
    toggleTicketActionSelection(selectButton.dataset.ticketSelect);
    return;
  }

  if (bulkActionButton) {
    if (bulkActionButton.dataset.ticketBulkAction === "cancel") {
      selectedTicketActionIds.clear();
      setTicketsStatus("Ticket selection cleared.", "success");
      if (ticketDiscoveryData) {
        renderTicketsDiscovery(ticketDiscoveryData);
      }
      return;
    }

    if (
      bulkActionButton.dataset.ticketBulkAction === "return" &&
      !window.confirm("Are you Sure you want to retun this ticket?")
    ) {
      return;
    }

    setTicketsStatus(
      `${bulkActionButton.textContent.trim()} is ready for ${selectedTicketActionIds.size} selected ticket${selectedTicketActionIds.size === 1 ? "" : "s"}. No changes were sent yet.`,
      "warning"
    );
    return;
  }

  if (actionButton) {
    if (
      actionButton.dataset.ticketAction === "return" &&
      !window.confirm("Are you Sure you want to retun this ticket?")
    ) {
      return;
    }

    setTicketsStatus(`${actionButton.textContent.trim()} is ready. No changes were sent yet.`, "warning");
    return;
  }

  if (actionsButton) {
    openTicketActionId =
      openTicketActionId === actionsButton.dataset.ticketActions
        ? ""
        : actionsButton.dataset.ticketActions;

    if (ticketDiscoveryData) {
      renderTicketsDiscovery(ticketDiscoveryData);
    }
  }
});
ticketSearchInput.addEventListener("input", () => {
  if (ticketDiscoveryData) {
    renderTicketsDiscovery(ticketDiscoveryData);
  }
});
retrieveArchivedButton.addEventListener("click", retrieveSelectedArchivedItems);
checkReceiptsList.addEventListener("click", (event) => {
  const viewButton = event.target.closest("[data-view-receipt]");
  const saveButton = event.target.closest("[data-save-receipt-id]");
  const copyButton = event.target.closest("[data-copy-receipt-id]");
  const copyFieldButton = event.target.closest("[data-copy-receipt-field]");
  const copyImageButton = event.target.closest("[data-copy-receipt-image-index]");
  const deleteButton = event.target.closest("[data-delete-receipt-id]");
  const dictateButton = event.target.closest("[data-dictate-receipt-note]");
  const clearButton = event.target.closest("[data-clear-receipt-note]");

  if (viewButton) {
    openReceiptViewer(viewButton.dataset.viewReceipt, viewButton);
    return;
  }

  if (deleteButton) {
    event.preventDefault();
    deleteReceiptEntry(deleteButton.dataset.deleteReceiptId);
    return;
  }

  if (saveButton) {
    event.preventDefault();
    saveReviewedPurchase(saveButton.dataset.saveReceiptId);
    return;
  }

  if (copyButton) {
    event.preventDefault();
    copyPurchaseInfo(copyButton.dataset.copyReceiptId);
    return;
  }

  if (copyFieldButton) {
    event.preventDefault();
    copyPurchaseField(copyFieldButton.dataset.receiptId, copyFieldButton.dataset.copyReceiptField);
    return;
  }

  if (copyImageButton) {
    event.preventDefault();
    copyPurchaseField(copyImageButton.dataset.receiptId, "image", Number(copyImageButton.dataset.copyReceiptImageIndex));
    return;
  }

  if (dictateButton) {
    event.preventDefault();
    startReceiptNoteDictation(dictateButton.dataset.dictateReceiptNote);
    return;
  }

  if (clearButton) {
    event.preventDefault();
    clearReceiptNote(clearButton.dataset.clearReceiptNote);
  }
});
receiptViewerCloseButton.addEventListener("click", closeReceiptViewer);
receiptViewerZoomInButton.addEventListener("click", () => setReceiptViewerZoom(receiptViewerZoom + 0.5));
receiptViewerZoomOutButton.addEventListener("click", () => setReceiptViewerZoom(receiptViewerZoom - 0.5));
receiptViewerResetButton.addEventListener("click", () => {
  setReceiptViewerZoom(1);
  receiptViewerScroll.scrollTo(0, 0);
});
receiptViewer.addEventListener("click", (event) => {
  if (event.target === receiptViewer) {
    closeReceiptViewer();
  }
});
document.addEventListener("keydown", (event) => {
  if (receiptViewer.classList.contains("hidden")) {
    return;
  }

  if (event.key === "Escape") {
    closeReceiptViewer();
    return;
  }

  if (event.key === "Tab") {
    const controls = [...receiptViewer.querySelectorAll("button:not(:disabled)")];
    const nextControl = event.shiftKey ? controls.at(-1) : controls[0];

    if (!receiptViewer.contains(document.activeElement) ||
      (event.shiftKey && document.activeElement === controls[0]) ||
      (!event.shiftKey && document.activeElement === controls.at(-1))) {
      event.preventDefault();
      nextControl?.focus();
    }
  }
});
checkReceiptsList.addEventListener("change", (event) => {
  if (event.target.matches('input[type="checkbox"][data-receipt-id]')) {
    updateSelectAllReceiptsButton();
  }
});
checkHoursList.addEventListener("change", (event) => {
  if (event.target.matches('input[type="checkbox"][data-entry-id]')) {
    updateSelectAllDaysButton();
  }
});
archivedSearchInput.addEventListener("input", renderArchivedItems);
checkHoursList.addEventListener("click", (event) => {
  const editButton = event.target.closest("[data-edit-day-id]");
  const deleteButton = event.target.closest("[data-delete-day-id]");

  if (deleteButton) {
    deleteDayEntry(deleteButton.dataset.deleteDayId);
    return;
  }

  if (!editButton) {
    return;
  }

  loadDayEntryForEditing(editButton.dataset.editDayId);
});
checkHoursDashboard.addEventListener("click", (event) => {
  const toggleButton = event.target.closest("#toggle-hours-dashboard-details");

  if (!toggleButton) {
    return;
  }

  toggleHoursDashboardDetails();
});
saveSettingsButton.addEventListener("click", saveSettings);
savedEntryHomeButton.addEventListener("click", () => {
  resetRecordDayForm();
  showScreen("home");
});
savedEntryAnotherButton.addEventListener("click", startAnotherDay);
purchaseSavedHomeButton?.addEventListener("click", () => {
  resetRecordPurchaseForm();
  showScreen("home");
});
purchaseSavedAnotherButton?.addEventListener("click", startAnotherPurchase);
newEmployeeFirstNameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    addEmployee();
  }
});

employees = readStoredEmployees();
renderEmployees();
renderLocations();
renderHoursFields();
renderAttachmentList();
renderPurchaseReceiptList();
renderSettingsEmployees();
updateCommentsPreview();
updateMagicLinkButton();
updateDayReferenceField();
updatePurchaseReferenceField();
scheduleEntries = readStoredScheduleEntries();
scheduleSelectedDate = readStoredScheduleSelectedDate();
if (!isFutureScheduleDate(scheduleSelectedDate)) {
  scheduleSelectedDate = "";
  writeStoredScheduleSelectedDate("");
}
scheduleCalendarMonth = getMonthKey(scheduleSelectedDate || getTomorrowIsoDate());
scheduleDayOpened = false;
ticketDiscoveryData = readStoredTicketDiscovery();
renderScheduleScreen();
setTicketViewMode("time");
setupSpeechRecognition();
updateRecordDayStep();
updateRecordPurchaseStep();
renderCheckHoursEntries();
renderCheckReceiptsEntries();
initializeAuth();
