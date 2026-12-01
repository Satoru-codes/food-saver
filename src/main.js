import "./style.css";
import { isSupabaseConfigured, supabase } from "./lib/supabase.js";
import { mountPantry } from "./pantry.js";

const $ = (selector) => document.querySelector(selector);

const text = {
  en: {
    eyebrow: "A smarter way to manage food at home",
    headline: "A little more mindful.<br />A lot less waste.",
    intro: "Keep your household pantry organised, understand what gets used, and make less food go to waste.",
    point1: "One shared household pantry",
    point2: "Track consumption and food waste",
    point3: "English and Hindi",
    signinTab: "Sign in",
    signupTab: "Create account",
    welcomeBack: "Welcome back",
    signinIntro: "Sign in to continue to your household pantry.",
    emailLabel: "Email address",
    passwordLabel: "Password",
    signinButton: "Sign in",
    forgotPassword: "Forgot your password?",
    createAccountTitle: "Create your account",
    signupIntro: "Start by creating your personal FoodSaver account.",
    nameLabel: "Your name",
    createAccountButton: "Create account",
    emailConfirmNote: "We'll send a confirmation link to your email address.",
    resetTitle: "Reset your password",
    resetIntro: "Enter your email and we'll send you a password reset link.",
    sendResetLink: "Send reset link",
    backToSignIn: "Back to sign in",
    newPasswordTitle: "Choose a new password",
    newPasswordLabel: "New password",
    updatePassword: "Update password",
    signedIn: "You're signed in",
    householdTitle: "Create your household",
    householdIntro: "Give your shared pantry a name. You can invite family members after setup.",
    householdNameLabel: "Household name",
    createHousehold: "Create household",
    signOut: "Sign out",
    workspaceReady: "Account connected",
    setupConnectedTitle: "Authentication and household setup are connected.",
    setupConnectedBody: "The next development step is connecting pantry items to the shared database. Your existing browser-only pantry has not been imported.",
    footer: "FoodSaver · Less waste, more thoughtful kitchens.",
    checking: "Checking connection…",
    connected: "Supabase connection configured",
    missingConfig: "Supabase configuration missing",
    roleOwner: "You are the household Owner.",
    roleAdmin: "You are an Admin in this household.",
    roleMember: "You are a Member in this household.",
    checkEmail: "Account created. Check your inbox and confirm your email before signing in.",
    signupSuccess: "Your account is ready.",
    resetSent: "If an account exists for this email, a password reset link has been sent.",
    passwordUpdated: "Password updated. You can now continue.",
    householdCreated: "Household created successfully.",
    signedOut: "You have signed out.",
    genericError: "Something went wrong. Please try again.",
    noHouseholds: "No household is linked to this account yet.",
    inviteNotice: "You've been invited to a FoodSaver household. Create an account or sign in using the exact email address that received the invitation.",
    resendConfirmation: "Resend confirmation email",
    confirmationResent: "A new confirmation email has been requested. Open the newest email and use its Confirm email address link.",
    confirmEmailTitle: "Confirm your email address",
    confirmEmailIntro: "Tap the button below to finish verifying your email address.",
    confirmEmailButton: "Confirm email address",
    confirmationVerified: "Email confirmed. Your account is now ready.",
    confirmationFailed: "We couldn't verify that confirmation link. Request a new confirmation email and use the newest link.",
    selectHousehold: "Switch household",
    confirmRecoveryTitle: "Confirm password reset",
    confirmRecoveryIntro: "Verify your recovery link before choosing a new password.",
    confirmRecoveryButton: "Confirm password reset",
    requestNewRecovery: "Request a new reset link",
    confirmNewPassword: "Confirm new password",
    showPasswords: "Show passwords",
    cancelRecovery: "Cancel and sign out"
  },
  hi: {
    eyebrow: "घर में खाने-पीने का सामान बेहतर तरीके से संभालें",
    headline: "समझदारी से इस्तेमाल।<br />खाने की कम बर्बादी।",
    intro: "घर के खाने-पीने के सामान को व्यवस्थित रखें, इस्तेमाल पर नज़र रखें और खाने की बर्बादी कम करें।",
    point1: "परिवार के लिए एक साझा पैंट्री",
    point2: "इस्तेमाल और खाने की बर्बादी का रिकॉर्ड",
    point3: "अंग्रेज़ी और हिन्दी",
    signinTab: "साइन इन",
    signupTab: "खाता बनाएँ",
    welcomeBack: "वापस स्वागत है",
    signinIntro: "अपनी घरेलू पैंट्री में जाने के लिए साइन इन करें।",
    emailLabel: "ईमेल पता",
    passwordLabel: "पासवर्ड",
    signinButton: "साइन इन",
    forgotPassword: "पासवर्ड भूल गए?",
    createAccountTitle: "अपना खाता बनाएँ",
    signupIntro: "अपना FoodSaver खाता बनाकर शुरुआत करें।",
    nameLabel: "आपका नाम",
    createAccountButton: "खाता बनाएँ",
    emailConfirmNote: "हम आपके ईमेल पते पर पुष्टि लिंक भेजेंगे।",
    resetTitle: "पासवर्ड रीसेट करें",
    resetIntro: "अपना ईमेल दर्ज करें। हम पासवर्ड रीसेट लिंक भेजेंगे।",
    sendResetLink: "रीसेट लिंक भेजें",
    backToSignIn: "साइन इन पर वापस जाएँ",
    newPasswordTitle: "नया पासवर्ड चुनें",
    newPasswordLabel: "नया पासवर्ड",
    updatePassword: "पासवर्ड अपडेट करें",
    signedIn: "आप साइन इन हैं",
    householdTitle: "अपना परिवार जोड़ें",
    householdIntro: "अपनी साझा पैंट्री को एक नाम दें। बाद में परिवार के सदस्यों को आमंत्रित कर सकते हैं।",
    householdNameLabel: "परिवार का नाम",
    createHousehold: "परिवार बनाएँ",
    signOut: "साइन आउट",
    workspaceReady: "खाता जुड़ गया",
    setupConnectedTitle: "खाता और परिवार सेटअप जुड़ चुके हैं।",
    setupConnectedBody: "अगला चरण पैंट्री के सामान को साझा डेटाबेस से जोड़ना है। पुराने ब्राउज़र वाले सामान को अभी आयात नहीं किया गया है।",
    footer: "FoodSaver · कम बर्बादी, बेहतर रसोई।",
    checking: "कनेक्शन जाँचा जा रहा है…",
    connected: "Supabase कनेक्शन सेट है",
    missingConfig: "Supabase कॉन्फ़िगरेशन उपलब्ध नहीं है",
    roleOwner: "आप इस परिवार के Owner हैं।",
    roleAdmin: "आप इस परिवार के Admin हैं।",
    roleMember: "आप इस परिवार के Member हैं।",
    checkEmail: "खाता बन गया है। ईमेल खोलें और साइन इन करने से पहले पते की पुष्टि करें।",
    signupSuccess: "आपका खाता तैयार है।",
    resetSent: "यदि इस ईमेल से खाता मौजूद है, तो रीसेट लिंक भेज दिया गया है।",
    passwordUpdated: "पासवर्ड अपडेट हो गया है। अब आगे बढ़ सकते हैं।",
    householdCreated: "परिवार सफलतापूर्वक बन गया।",
    signedOut: "आप साइन आउट हो गए हैं।",
    genericError: "कुछ गड़बड़ हुई। कृपया फिर कोशिश करें।",
    noHouseholds: "इस खाते से अभी कोई परिवार जुड़ा नहीं है।",
    inviteNotice: "आपको FoodSaver परिवार में आमंत्रित किया गया है। आमंत्रण पाने वाले उसी ईमेल पते से खाता बनाएँ या साइन इन करें।",
    resendConfirmation: "पुष्टि ईमेल दोबारा भेजें",
    confirmationResent: "नया पुष्टि ईमेल भेजने का अनुरोध किया गया है। सबसे नया ईमेल खोलकर पुष्टि लिंक इस्तेमाल करें।",
    confirmEmailTitle: "अपने ईमेल पते की पुष्टि करें",
    confirmEmailIntro: "ईमेल की पुष्टि पूरी करने के लिए नीचे दिए गए बटन को दबाएँ।",
    confirmEmailButton: "ईमेल पते की पुष्टि करें",
    confirmationVerified: "ईमेल की पुष्टि हो गई है। आपका खाता तैयार है।",
    confirmationFailed: "इस पुष्टि लिंक से ईमेल सत्यापित नहीं हो सका। नया पुष्टि ईमेल मँगाएँ और सबसे नया लिंक खोलें।",
    selectHousehold: "परिवार बदलें",
    confirmRecoveryTitle: "पासवर्ड रीसेट की पुष्टि करें",
    confirmRecoveryIntro: "नया पासवर्ड चुनने से पहले रीसेट लिंक सत्यापित करें।",
    confirmRecoveryButton: "पासवर्ड रीसेट की पुष्टि करें",
    requestNewRecovery: "नया रीसेट लिंक मँगाएँ",
    confirmNewPassword: "नए पासवर्ड की पुष्टि करें",
    showPasswords: "पासवर्ड दिखाएँ",
    cancelRecovery: "रद्द करें और साइन आउट करें"
  }
};

let language = localStorage.getItem("foodsaver_language") || "en";
let currentUser = null;
let isSubmitting = false;
let pantryController = null;
let activeHouseholdId = null;
let activeHousehold = null;
let activeMembership = null;
let availableHouseholds = new Map();
let pendingInviteToken = new URL(window.location.href).searchParams.get("invite");
let inviteAcceptancePromise = null;
let inviteAccepted = false;
let pendingConfirmationTokenHash = new URL(window.location.href).searchParams.get("token_hash");
let pendingConfirmationType = new URL(window.location.href).searchParams.get("type");
const initialAuthUrl = new URL(window.location.href);
const initialAuthHash = new URLSearchParams(initialAuthUrl.hash.slice(1));
const initialAuthError = initialAuthUrl.searchParams.get("error_code") || initialAuthHash.get("error_code") ||
  initialAuthUrl.searchParams.get("error") || initialAuthHash.get("error");
let recoveryToken = pendingConfirmationType === "recovery" ? pendingConfirmationTokenHash : null;
let recoveryMode = recoveryToken ? "pending" : initialAuthError ? "error" : "";
let recoveryUserId = window.history.state?.foodSaverRecoveryUser || null;
if (!recoveryMode && !pendingConfirmationType && recoveryUserId) recoveryMode = "restoring";
let resetCooldownUntil = 0;

function cleanRecoveryUrl() {
  const url = new URL(window.location.href);
  for (const key of ["token_hash", "type", "error", "error_code", "error_description", "code"]) {
    url.searchParams.delete(key);
  }
  url.hash = "";
  window.history.replaceState({}, document.title, url.pathname + url.search);
}
function recoveryText(en, hi) {
  return language === "hi" ? hi : en;
}
function setRecoveryMode(mode) {
  recoveryMode = mode;
  const state = { ...window.history.state };
  if (mode === "ready") state.foodSaverRecoveryUser = recoveryUserId;
  else delete state.foodSaverRecoveryUser;
  window.history.replaceState(state, document.title);
  $("#tab-signin").disabled = Boolean(mode);
  $("#tab-signup").disabled = Boolean(mode);
}
function showRecoveryError() {
  recoveryToken = null;
  recoveryUserId = null;
  cleanRecoveryUrl();
  setRecoveryMode("error");
  showAuthPanel("confirm-recovery");
  $("#confirm-recovery-submit").hidden = true;
  showStatus(recoveryText("This password reset link is invalid, expired, or already used. Request a fresh link.", "यह पासवर्ड रीसेट लिंक अमान्य है, समाप्त हो गया है या इस्तेमाल हो चुका है। नया लिंक मँगाएँ।"), "error");
}

function t(key) {
  return text[language]?.[key] ?? text.en[key] ?? key;
}

function applyLanguage() {
  document.documentElement.lang = language;
  $("#language-select").value = language;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (key === "headline") node.innerHTML = t(key);
    else node.textContent = t(key);
  });
}

function showStatus(message, type = "info") {
  const node = $("#status-message");
  node.textContent = message;
  node.className = `status-message ${type}`;
  node.hidden = false;
}

function showHouseholdStatus(message, type = "info") {
  const node = $("#household-status-message");
  node.textContent = message;
  node.className = `status-message ${type}`;
  node.hidden = false;
}

function clearStatus() {
  const node = $("#status-message");
  node.textContent = "";
  node.hidden = true;
  node.className = "status-message";
}

function setBusy(form, busy) {
  form.querySelectorAll("button").forEach((button) => {
    button.disabled = busy;
  });
}

function showAuthPanel(panel) {
  availableHouseholds.clear();
  if (pantryController) {
    pantryController.destroy();
    pantryController = null;
    activeHouseholdId = null;
    activeHousehold = null;
    activeMembership = null;
  }
  $("#auth-hero").hidden = false;
  $("#workspace-view").hidden = true;
  $("#auth-card").hidden = false;
  $("#household-card").hidden = true;
  $("#workspace-card").hidden = true;
  $("#signin-panel").hidden = panel !== "signin";
  $("#signup-panel").hidden = panel !== "signup";
  $("#reset-panel").hidden = panel !== "reset";
  $("#new-password-panel").hidden = panel !== "new-password";
  $("#confirm-email-panel").hidden = panel !== "confirm-email";
  $("#confirm-recovery-panel").hidden = panel !== "confirm-recovery";
  $("#tab-signin").classList.toggle("active", panel === "signin");
  $("#tab-signup").classList.toggle("active", panel === "signup");
  $("#tab-signin").setAttribute("aria-selected", String(panel === "signin"));
  $("#tab-signup").setAttribute("aria-selected", String(panel === "signup"));
  clearStatus();
}

function getAuthRedirectUrl() {
  const redirectUrl = new URL(window.location.origin + window.location.pathname);
  // Always include this query parameter so the custom confirmation email can
  // safely append token_hash and type after the RedirectTo URL.
  redirectUrl.searchParams.set("invite", pendingInviteToken || "");
  return redirectUrl.toString();
}

async function acceptPendingInvitation() {
  if (!pendingInviteToken || !currentUser || inviteAccepted) return false;
  if (inviteAcceptancePromise) return inviteAcceptancePromise;

  inviteAcceptancePromise = (async () => {
    const { data: householdId, error } = await supabase.rpc("accept_household_invitation", {
      p_token: pendingInviteToken
    });
    if (error) throw error;

    localStorage.setItem("foodsaver_household_" + currentUser.id, householdId);
    inviteAccepted = true;
    const url = new URL(window.location.href);
    url.searchParams.delete("invite");
    window.history.replaceState({}, document.title, url.pathname + url.search + url.hash);
    pendingInviteToken = null;
    return true;
  })();

  try {
    return await inviteAcceptancePromise;
  } finally {
    inviteAcceptancePromise = null;
  }
}

function friendlyError(error) {
  const message = String(error?.message || "");
  if (/invalid login credentials/i.test(message)) return "Email or password is incorrect.";
  if (/user already registered/i.test(message)) return "An account with this email already exists. Sign in instead.";
  if (/password should be at least/i.test(message)) return "Choose a password with at least 8 characters.";
  if (/email not confirmed/i.test(message)) return "Please confirm your email address before signing in. You can request a fresh confirmation email below.";
  if (/rate limit/i.test(message)) return "Too many attempts. Please wait a little and try again.";
  if (/failed to fetch|network/i.test(message)) return "Could not reach Supabase. Check your connection and project settings.";
  return message || t("genericError");
}

async function loadHouseholds() {
  const user = currentUser;
  const { data: memberships, error: memberError } = await supabase
    .from("household_members")
    .select("household_id, role, can_manage_inventory, can_log_own_consumption, can_log_others_consumption, can_record_waste, can_view_household_analytics, can_manage_members")
    .eq("user_id", user.id);

  if (currentUser !== user) return;
  if (memberError) throw memberError;

  const ids = [...new Set((memberships || []).map((item) => item.household_id))];
  if (ids.length === 0) {
    availableHouseholds.clear();
    $("#household-picker").hidden = true;
    if (pantryController) {
      pantryController.destroy();
      pantryController = null;
      activeHouseholdId = null;
      activeHousehold = null;
      activeMembership = null;
    }
    $("#auth-hero").hidden = false;
    $("#workspace-view").hidden = true;
    $("#auth-card").hidden = true;
    $("#workspace-card").hidden = true;
    $("#household-card").hidden = false;
    return;
  }

  const { data: households, error: householdError } = await supabase
    .from("households")
    .select("id, name")
    .in("id", ids)
    .order("id");

  if (currentUser !== user) return;
  if (householdError) throw householdError;

  const membershipsById = new Map(memberships.map((membership) => [membership.household_id, membership]));
  availableHouseholds = new Map();
  for (const household of households || []) {
    const membership = membershipsById.get(household.id);
    if (membership) availableHouseholds.set(household.id, { household, membership });
  }

  const preferredId = localStorage.getItem("foodsaver_household_" + user.id);
  const selected = availableHouseholds.get(preferredId) || availableHouseholds.values().next().value;
  if (!selected) {
    throw new Error("Your household membership is present, but household details could not be loaded.");
  }

  const select = $("#household-select");
  select.replaceChildren(...Array.from(availableHouseholds.values(), ({ household }) => {
    const option = document.createElement("option");
    option.value = household.id;
    option.textContent = household.name;
    return option;
  }));
  $("#household-picker").hidden = availableHouseholds.size < 2;
  $("#auth-hero").hidden = true;
  $("#workspace-view").hidden = false;
  $("#auth-card").hidden = true;
  $("#household-card").hidden = true;
  $("#workspace-card").hidden = true;

  const alreadyOpen = activeHouseholdId === selected.household.id && pantryController;
  openHousehold(selected);
  if (alreadyOpen) await pantryController.reload();
}

function openHousehold({ household, membership }) {
  activeHousehold = household;
  activeMembership = membership;
  $("#household-select").value = household.id;
  if (activeHouseholdId !== household.id || !pantryController) mountActivePantry();
}

function mountActivePantry() {
  if (pantryController) pantryController.destroy();
  const container = document.createElement("div");
  $("#pantry-root").replaceChildren(container);
  activeHouseholdId = activeHousehold.id;
  pantryController = mountPantry({
    supabase,
    container,
    household: activeHousehold,
    membership: activeMembership,
    user: currentUser,
    language,
    onSignOut: signOut
  });
}

$("#household-select").addEventListener("change", (event) => {
  const selected = availableHouseholds.get(event.target.value);
  if (!currentUser || !selected) return;
  localStorage.setItem("foodsaver_household_" + currentUser.id, selected.household.id);
  openHousehold(selected);
});

async function syncSession(session) {
  if (recoveryMode) return;
  currentUser = session?.user ?? null;
  if (!currentUser) {
    if (pantryController) {
      pantryController.destroy();
      pantryController = null;
      activeHouseholdId = null;
      activeHousehold = null;
      activeMembership = null;
    }
    $("#auth-hero").hidden = false;
    $("#workspace-view").hidden = true;
    $("#household-card").hidden = true;
    $("#workspace-card").hidden = true;
    showAuthPanel("signin");
    if (pendingInviteToken) showStatus(t("inviteNotice"), "success");
    return;
  }

  try {
    const { data: profile } = await supabase
      .from("profiles")
      .select("preferred_language")
      .eq("id", currentUser.id)
      .maybeSingle();

    if (profile?.preferred_language === "en" || profile?.preferred_language === "hi") {
      language = profile.preferred_language;
      localStorage.setItem("foodsaver_language", language);
      applyLanguage();
    }

    try {
      await acceptPendingInvitation();
    } catch (inviteError) {
      const message = inviteError.message || "This invitation could not be accepted.";
      await supabase.auth.signOut();
      showAuthPanel("signin");
      showStatus("This invitation may be expired, already used, or addressed to a different email. Sign in with the email address that received the invitation. " + message, "error");
      return;
    }

    await loadHouseholds();
  } catch (error) {
    showAuthPanel("signin");
    showStatus(friendlyError(error), "error");
  }
}

async function updateProfileLanguage(nextLanguage) {
  if (!currentUser || !supabase) return;
  const { error } = await supabase
    .from("profiles")
    .update({ preferred_language: nextLanguage })
    .eq("id", currentUser.id);
  if (error) console.warn("Could not save language preference:", error.message);
}

$("#language-select").addEventListener("change", async (event) => {
  language = event.target.value === "hi" ? "hi" : "en";
  localStorage.setItem("foodsaver_language", language);
  applyLanguage();
  if (pantryController) mountActivePantry();
  await updateProfileLanguage(language);
});

$("#tab-signin").addEventListener("click", () => { if (!recoveryMode) showAuthPanel("signin"); });
$("#tab-signup").addEventListener("click", () => { if (!recoveryMode) showAuthPanel("signup"); });
$("#confirm-recovery-submit").addEventListener("click", async () => {
  if (isSubmitting || recoveryMode !== "pending" || !recoveryToken) return;
  const button = $("#confirm-recovery-submit");
  isSubmitting = true;
  button.disabled = true;
  try {
    const { data, error } = await supabase.auth.verifyOtp({ token_hash: recoveryToken, type: "recovery" });
    if (error || !data.session?.user) throw error || new Error("Recovery session missing");
    recoveryToken = null;
    recoveryUserId = data.session.user.id;
    cleanRecoveryUrl();
    setRecoveryMode("ready");
    showAuthPanel("new-password");
  } catch (error) {
    showRecoveryError();
  } finally {
    isSubmitting = false;
    button.disabled = false;
  }
});
$("#recovery-request-new").addEventListener("click", () => {
  if (isSubmitting) return;
  recoveryToken = null;
  recoveryUserId = null;
  cleanRecoveryUrl();
  setRecoveryMode("");
  showAuthPanel("reset");
});
$("#recovery-cancel").addEventListener("click", async () => {
  if (isSubmitting) return;
  isSubmitting = true;
  try {
    const { error } = await supabase.auth.signOut({ scope: "local" });
    if (error) throw error;
    recoveryUserId = null;
    setRecoveryMode("");
    showAuthPanel("signin");
  } catch (error) {
    showStatus(friendlyError(error), "error");
  } finally {
    isSubmitting = false;
  }
});
$("#toggle-recovery-password").addEventListener("change", (event) => {
  const inputType = event.target.checked ? "text" : "password";
  $("#new-password").type = inputType;
  $("#confirm-new-password").type = inputType;
});
$("#confirm-email-submit").addEventListener("click", async () => {
  if (!pendingConfirmationTokenHash || pendingConfirmationType !== "email" || isSubmitting) {
    showStatus(t("confirmationFailed"), "error");
    return;
  }

  const button = $("#confirm-email-submit");
  isSubmitting = true;
  button.disabled = true;
  try {
    const { data, error } = await supabase.auth.verifyOtp({
      token_hash: pendingConfirmationTokenHash,
      type: "email"
    });
    if (error) throw error;

    pendingConfirmationTokenHash = null;
    pendingConfirmationType = null;
    const cleanUrl = new URL(window.location.href);
    cleanUrl.searchParams.delete("token_hash");
    cleanUrl.searchParams.delete("type");
    cleanUrl.searchParams.delete("error");
    cleanUrl.searchParams.delete("error_code");
    cleanUrl.searchParams.delete("error_description");
    window.history.replaceState({}, document.title, cleanUrl.pathname + cleanUrl.search + cleanUrl.hash);

    showStatus(t("confirmationVerified"), "success");
    await syncSession(data.session);
  } catch (error) {
    showStatus(t("confirmationFailed") + " " + friendlyError(error), "error");
  } finally {
    isSubmitting = false;
    button.disabled = false;
  }
});

$("#confirmation-back-to-signin").addEventListener("click", () => {
  pendingConfirmationTokenHash = null;
  pendingConfirmationType = null;
  const cleanUrl = new URL(window.location.href);
  cleanUrl.searchParams.delete("token_hash");
  cleanUrl.searchParams.delete("type");
  window.history.replaceState({}, document.title, cleanUrl.pathname + cleanUrl.search + cleanUrl.hash);
  showAuthPanel("signin");
});

$("#resend-confirmation").addEventListener("click", async () => {
  const email = String($("#signin-email").value || "").trim();
  if (!email) {
    showStatus("Enter the email address first, then request a new confirmation email.", "error");
    $("#signin-email").focus();
    return;
  }
  const button = $("#resend-confirmation");
  button.disabled = true;
  try {
    const { error } = await supabase.auth.resend({
      type: "signup",
      email,
      options: { emailRedirectTo: getAuthRedirectUrl() }
    });
    if (error) throw error;
    showStatus(t("confirmationResent"), "success");
  } catch (error) {
    showStatus(friendlyError(error), "error");
  } finally {
    button.disabled = false;
  }
});

$("#show-reset").addEventListener("click", () => showAuthPanel("reset"));
$("#back-to-signin").addEventListener("click", () => showAuthPanel("signin"));

$("#signin-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (isSubmitting) return;
  const form = event.currentTarget;
  const values = new FormData(form);
  const email = String(values.get("email") || "").trim();
  const password = String(values.get("password") || "");
  isSubmitting = true;
  setBusy(form, true);
  clearStatus();

  try {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    $("#resend-confirmation").hidden = true;
    await syncSession(data.session);
  } catch (error) {
    showStatus(friendlyError(error), "error");
    $("#resend-confirmation").hidden = !/email not confirmed/i.test(String(error?.message || ""));
  } finally {
    isSubmitting = false;
    setBusy(form, false);
  }
});

$("#signup-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (isSubmitting) return;
  const form = event.currentTarget;
  const values = new FormData(form);
  const name = String(values.get("name") || "").trim();
  const email = String(values.get("email") || "").trim();
  const password = String(values.get("password") || "");
  isSubmitting = true;
  setBusy(form, true);
  clearStatus();

  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name, preferred_language: language },
        emailRedirectTo: getAuthRedirectUrl()
      }
    });
    if (error) throw error;

    if (data.session) {
      await syncSession(data.session);
      showStatus(t("signupSuccess"), "success");
    } else {
      showAuthPanel("signin");
      showStatus(t("checkEmail"), "success");
    }
  } catch (error) {
    showStatus(friendlyError(error), "error");
  } finally {
    isSubmitting = false;
    setBusy(form, false);
  }
});

$("#reset-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (isSubmitting) return;
  const form = event.currentTarget;
  const email = String(new FormData(form).get("email") || "").trim();
  if (Date.now() < resetCooldownUntil) {
    showStatus(recoveryText("Please wait at least 60 seconds between reset requests and use the newest email.", "रीसेट अनुरोधों के बीच कम से कम 60 सेकंड प्रतीक्षा करें और नवीनतम ईमेल इस्तेमाल करें।"), "error");
    return;
  }
  isSubmitting = true;
  setBusy(form, true);
  clearStatus();

  try {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + "/"
    });
    if (error) throw error;
    resetCooldownUntil = Date.now() + 60000;
    showStatus(t("resetSent"), "success");
  } catch (error) {
    if (error?.status === 429 || /rate.limit/i.test(String(error?.message || ""))) {
      resetCooldownUntil = Date.now() + 60000;
      showStatus(recoveryText("Too many reset requests. Wait before trying again and use only the latest email.", "बहुत अधिक रीसेट अनुरोध। दोबारा कोशिश करने से पहले प्रतीक्षा करें और नवीनतम ईमेल इस्तेमाल करें।"), "error");
    } else {
      showStatus(friendlyError(error), "error");
    }
  } finally {
    isSubmitting = false;
    setBusy(form, false);
  }
});

$("#new-password-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (isSubmitting) return;
  const form = event.currentTarget;
  const values = new FormData(form);
  const password = String(values.get("password") || "");
  const confirm = String(values.get("confirm_password") || "");
  if (recoveryMode !== "ready" || !recoveryUserId) {
    showRecoveryError();
    return;
  }
  if (password.length < 8 || password !== confirm) {
    showStatus(recoveryText("Use at least 8 characters and make sure both passwords match.", "कम से कम 8 अक्षर इस्तेमाल करें और दोनों पासवर्ड समान रखें।"), "error");
    return;
  }
  isSubmitting = true;
  setBusy(form, true);

  try {
    const { data: { session }, error: sessionError } = await supabase.auth.getSession();
    if (sessionError || session?.user?.id !== recoveryUserId) {
      showRecoveryError();
      return;
    }
    const { error } = await supabase.auth.updateUser({ password });
    if (error) throw error;
    const { error: signOutError } = await supabase.auth.signOut({ scope: "local" });
    form.reset();
    $("#new-password").type = "password";
    $("#confirm-new-password").type = "password";
    recoveryUserId = null;
    setRecoveryMode("");
    if (signOutError) {
      await syncSession(session);
      return;
    }
    showAuthPanel("signin");
    showStatus(t("passwordUpdated"), "success");
  } catch (error) {
    showStatus(friendlyError(error), "error");
  } finally {
    isSubmitting = false;
    setBusy(form, false);
  }
});

$("#household-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (isSubmitting) return;
  const form = event.currentTarget;
  const name = String(new FormData(form).get("name") || "").trim();
  isSubmitting = true;
  setBusy(form, true);

  try {
    const { data: householdId, error } = await supabase.rpc("create_household", { p_name: name });
    if (error) throw error;
    localStorage.setItem("foodsaver_household_" + currentUser.id, householdId);
    await loadHouseholds();
  } catch (error) {
    showHouseholdStatus(friendlyError(error), "error");
  } finally {
    isSubmitting = false;
    setBusy(form, false);
  }
});

async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) showStatus(friendlyError(error), "error");
  else showAuthPanel("signin");
}

$("#household-signout").addEventListener("click", signOut);
$("#workspace-signout").addEventListener("click", signOut);

applyLanguage();

if (!isSupabaseConfigured) {
  $("#connection-indicator").textContent = t("missingConfig");
  $("#connection-indicator").classList.add("bad");
  showStatus(
    "The frontend is ready, but the Supabase URL and publishable key have not been added to the environment yet.",
    "error"
  );
  $("#signin-form").querySelector("button").disabled = true;
  $("#signup-form").querySelector("button").disabled = true;
  $("#reset-form").querySelector("button").disabled = true;
  $("#household-form").querySelector("button").disabled = true;
} else {
  $("#connection-indicator").textContent = t("connected");
  $("#connection-indicator").classList.add("ok");

  supabase.auth.onAuthStateChange((event, session) => {
    if (event === "PASSWORD_RECOVERY" && session?.user && !recoveryMode) {
      recoveryUserId = session.user.id;
      setRecoveryMode("ready");
      showAuthPanel("new-password");
      return;
    }
    if (recoveryMode || (pendingConfirmationType === "email" && pendingConfirmationTokenHash)) return;
    window.setTimeout(() => {
      if (!recoveryMode) void syncSession(session);
    }, 0);
  });

  if (recoveryMode === "pending") {
    setRecoveryMode("pending");
    showAuthPanel("confirm-recovery");
  } else if (recoveryMode === "restoring") {
    const { data, error } = await supabase.auth.getSession();
    if (error || !data.session || data.session.user.id !== recoveryUserId) {
      showRecoveryError();
    } else {
      setRecoveryMode("ready");
      showAuthPanel("new-password");
    }
  } else if (recoveryMode === "error") {
    showRecoveryError();
  } else if (pendingConfirmationTokenHash && pendingConfirmationType === "email") {
    // Do not consume the one-time token on page load. Email security scanners
    // can prefetch links; only verify after the actual user taps the button.
    showAuthPanel("confirm-email");
    showStatus(t("confirmEmailIntro"), "success");
  } else {
    const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
    if (!recoveryMode) {
      if (sessionError && (initialAuthUrl.searchParams.has("code") || initialAuthHash.has("access_token"))) {
        showRecoveryError();
      } else {
        await syncSession(sessionData?.session ?? null);
        if (!recoveryMode && sessionError) showStatus(friendlyError(sessionError), "error");
      }
    }
  }
}
