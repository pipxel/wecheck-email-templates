"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// emails/index.ts
var index_exports = {};
__export(index_exports, {
  ComplianceCopy: () => ComplianceCopy,
  ComplianceReminder: () => ComplianceReminder,
  ComplianceRequired: () => ComplianceRequired,
  ComplianceRequiredCustomSkadden: () => ComplianceRequiredCustomSkadden,
  ContactOwner: () => ContactOwner,
  HappyHolidays: () => HappyHolidays,
  Invitation: () => Invitation,
  InvitationAlert: () => InvitationAlert,
  Onboarding: () => Onboarding,
  OnboardingOwner: () => OnboardingOwner,
  OwnerComplianceReminder: () => OwnerComplianceReminder,
  PasswordUpdated: () => PasswordUpdated,
  PublicContactOwner: () => PublicContactOwner,
  RecoverPassword: () => RecoverPassword,
  ReportCompliancePending: () => ReportCompliancePending,
  ReportCopy: () => ReportCopy,
  SocialCheckInit: () => SocialCheckInit,
  SocialCheckReady: () => SocialCheckReady,
  VerifyEmail: () => VerifyEmail
});
module.exports = __toCommonJS(index_exports);

// emails/account/PasswordUpdated.tsx
var import_components2 = require("@react-email/components");

// emails/components/WeCheckLayout.tsx
var import_components = require("@react-email/components");
var import_jsx_runtime = require("react/jsx-runtime");
var baseUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "";
var WeCheckLayout = ({ previewText, children }) => {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_components.Html, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_components.Head, {}),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_components.Preview, { children: previewText }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_components.Body, { style: main, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_components.Container, { style: container, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_components.Section, { style: { marginTop: "32px" }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        import_components.Img,
        {
          src: `${baseUrl}/static/wecheck-logo.svg`,
          width: "40",
          height: "40",
          alt: "WeCheck Logo",
          style: logo
        }
      ) }),
      children,
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_components.Hr, { style: footerHr }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_components.Text, { style: footerText, children: [
        "\xA9 2026 WeCheck Team \u2022 ",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_components.Link, { href: "mailto:info@wecheck.ai", style: footerLink, children: "info@wecheck.ai" })
      ] })
    ] }) })
  ] });
};
var WeCheckLayout_default = WeCheckLayout;
var main = {
  backgroundColor: "#f6f9fc",
  fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Helvetica Neue",sans-serif'
};
var container = {
  margin: "0 auto",
  padding: "20px 48px 48px",
  width: "580px",
  border: "1px solid #eaeaea",
  borderRadius: "16px",
  marginTop: "40px",
  marginBottom: "40px",
  backgroundColor: "#ffffff"
};
var logo = {
  margin: "0"
};
var footerHr = {
  borderColor: "#eaeaea",
  margin: "20px 0"
};
var footerText = {
  color: "#a1a1a1",
  fontSize: "12px",
  textAlign: "left"
};
var footerLink = {
  color: "#a1a1a1",
  textDecoration: "underline"
};

// emails/account/PasswordUpdated.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var PasswordUpdated = ({
  username = "User",
  updateTime = "March 6, 2026, 12:45 PM"
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(WeCheckLayout_default, { previewText: "Your WeCheck password was updated successfully", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_components2.Heading, { style: h1, children: "Password Updated" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_components2.Text, { style: text, children: [
      "Hi ",
      username,
      ","
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_components2.Text, { style: text, children: "Your WeCheck password was successfully updated. If you did not make this change, please contact our support team immediately to secure your account." }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_components2.Text, { style: text, children: [
      "Best,",
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("br", {}),
      "The WeCheck Team"
    ] })
  ] });
};
var h1 = {
  color: "#333",
  fontSize: "24px",
  fontWeight: "normal",
  textAlign: "left",
  margin: "30px 0"
};
var text = {
  color: "#333",
  fontSize: "14px",
  lineHeight: "24px"
};

// emails/account/RecoverPassword.tsx
var import_components3 = require("@react-email/components");
var import_jsx_runtime3 = require("react/jsx-runtime");
var RecoverPassword = ({
  username = "User",
  actionLink = "https://wecheck.com/account/reset-password"
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(WeCheckLayout_default, { previewText: "Reset your WeCheck password", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_components3.Heading, { style: h12, children: "Password Reset Request" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_components3.Text, { style: text2, children: [
      "Hi ",
      username,
      ","
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_components3.Text, { style: text2, children: "We received a request to reset your WeCheck password. You can securely reset it by clicking the button below. If you didn't request this change, you can safely ignore this email." }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_components3.Section, { style: btnContainer, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_components3.Button, { style: button, href: actionLink, children: "Reset Password" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_components3.Text, { style: text2, children: [
      "Best,",
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("br", {}),
      "The WeCheck Team"
    ] })
  ] });
};
var h12 = {
  color: "#333",
  fontSize: "24px",
  fontWeight: "normal",
  textAlign: "left",
  margin: "30px 0"
};
var text2 = {
  color: "#333",
  fontSize: "14px",
  lineHeight: "24px"
};
var btnContainer = {
  textAlign: "left",
  margin: "32px 0"
};
var button = {
  backgroundColor: "#000000",
  borderRadius: "8px",
  color: "#fff",
  fontSize: "12px",
  fontWeight: "500",
  textDecoration: "none",
  textAlign: "center",
  display: "inline-block",
  padding: "12px 20px",
  lineHeight: "100%"
};

// emails/account/VerifyEmail.tsx
var import_components4 = require("@react-email/components");
var import_jsx_runtime4 = require("react/jsx-runtime");
var VerifyEmail = ({
  username = "there",
  verificationCode = "123456",
  actionLink = "https://wecheck.com/verify"
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(WeCheckLayout_default, { previewText: "Welcome to WeCheck! Please verify your email.", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_components4.Heading, { style: h13, children: [
      "Hi ",
      username,
      ","
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_components4.Text, { style: text3, children: "Welcome to WeCheck. To get started securely, please verify your email address." }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_components4.Text, { style: { ...text3, fontSize: "14px", fontWeight: "bold", margin: "24px 0 8px" }, children: "Verification Code" }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_components4.Section, { style: codeContainer, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_components4.Text, { style: codeText, children: verificationCode }) }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_components4.Text, { style: text3, children: "Click the button below to autofill your code and seamlessly continue your setup." }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_components4.Section, { style: btnContainer2, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_components4.Button, { style: button2, href: actionLink, children: "Verify Email" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_components4.Text, { style: text3, children: [
      "Best,",
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("br", {}),
      "The WeCheck Team"
    ] })
  ] });
};
var h13 = {
  color: "#333",
  fontSize: "24px",
  fontWeight: "normal",
  textAlign: "left",
  margin: "30px 0"
};
var text3 = {
  color: "#333",
  fontSize: "14px",
  lineHeight: "24px"
};
var codeContainer = {
  margin: "32px 0",
  textAlign: "left",
  backgroundColor: "#f4f4f4",
  borderRadius: "4px",
  padding: "12px"
};
var codeText = {
  fontSize: "36px",
  fontWeight: "bold",
  letterSpacing: "8px",
  color: "#000",
  margin: "0"
};
var btnContainer2 = {
  textAlign: "left",
  margin: "32px 0"
};
var button2 = {
  backgroundColor: "#000000",
  borderRadius: "8px",
  color: "#fff",
  fontSize: "12px",
  fontWeight: "500",
  textDecoration: "none",
  textAlign: "center",
  display: "inline-block",
  padding: "12px 20px",
  lineHeight: "100%"
};

// emails/communication/ContactOwner.tsx
var import_components5 = require("@react-email/components");
var import_jsx_runtime5 = require("react/jsx-runtime");
var ContactOwner = ({
  senderName = "[User Name]",
  message = "[User's Message]",
  organization = "[Organization]",
  phone = "[Phone]",
  email = "[Email]"
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(WeCheckLayout_default, { previewText: `New incoming message from ${senderName}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_components5.Heading, { style: h14, children: [
      "New incoming message from",
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("br", {}),
      senderName
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_components5.Text, { style: text4, children: message }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_components5.Section, { style: detailsContainer, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_components5.Text, { style: detailLabel, children: "Organization" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_components5.Text, { style: detailValue, children: organization }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_components5.Hr, { style: subHdivider }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_components5.Text, { style: detailLabel, children: "Phone Number" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_components5.Text, { style: detailValue, children: phone }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_components5.Hr, { style: subHdivider }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_components5.Text, { style: detailLabel, children: "Email" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_components5.Text, { style: detailValue, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_components5.Link, { href: `mailto:${email}`, style: link, children: email }) }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_components5.Hr, { style: subHdivider })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_components5.Section, { style: btnContainer3, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_components5.Button, { style: button3, href: `mailto:${email}`, children: [
      "Reply to ",
      senderName
    ] }) })
  ] });
};
var h14 = {
  color: "#333",
  fontSize: "24px",
  fontWeight: "normal",
  textAlign: "left",
  margin: "30px 0 16px"
};
var text4 = {
  color: "#333",
  fontSize: "14px",
  lineHeight: "24px",
  marginBottom: "32px"
};
var detailsContainer = {
  margin: "24px 0"
};
var detailLabel = {
  color: "#333",
  fontSize: "18px",
  fontWeight: "normal",
  margin: "16px 0 4px"
};
var detailValue = {
  fontSize: "14px",
  color: "#555",
  margin: "0 0 16px 0"
};
var btnContainer3 = {
  textAlign: "left",
  margin: "32px 0"
};
var button3 = {
  backgroundColor: "#000000",
  borderRadius: "8px",
  color: "#fff",
  fontSize: "12px",
  fontWeight: "500",
  textDecoration: "none",
  textAlign: "center",
  display: "inline-block",
  padding: "12px 20px",
  lineHeight: "100%"
};
var subHdivider = {
  borderColor: "#eaeaea",
  margin: "16px 0"
};
var link = {
  color: "#067df7",
  textDecoration: "none"
};

// emails/communication/Invitation.tsx
var import_components6 = require("@react-email/components");
var import_jsx_runtime6 = require("react/jsx-runtime");
var baseUrl2 = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "";
var Invitation = ({
  username = "alanturing",
  invitedByUsername = "Alan",
  invitedByEmail = "alan.turing@example.com",
  teamName = "Enigma",
  inviteLink = "https://wecheck.com",
  inviteFromIp = "204.13.186.218",
  inviteFromLocation = "S\xE3o Paulo, Brazil"
}) => {
  const previewText = `Join ${invitedByUsername} on ${teamName}`;
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(WeCheckLayout_default, { previewText, children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_components6.Heading, { style: h15, children: "You're Invited to a Team on WeCheck" }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_components6.Text, { style: text5, children: "Hi," }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_components6.Text, { style: text5, children: [
      "You've been invited by ",
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("strong", { children: invitedByEmail }),
      " to join their team on WeCheck."
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_components6.Text, { style: text5, children: "To accept this invitation and get started, simply sign up using the email address to which this invite was sent." }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_components6.Section, { style: btnContainer4, children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_components6.Button, { style: button4, href: inviteLink, children: "Accept Invite" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_components6.Text, { style: text5, children: [
      "Best,",
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("br", {}),
      "The WeCheck Team"
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_components6.Hr, { style: hr }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_components6.Text, { style: footer, children: "If you do not recognize this invite, you can ignore this message." })
  ] });
};
var h15 = {
  color: "#333",
  fontSize: "24px",
  fontWeight: "normal",
  textAlign: "left",
  margin: "30px 0"
};
var text5 = {
  color: "#333",
  fontSize: "14px",
  lineHeight: "24px"
};
var btnContainer4 = {
  textAlign: "left",
  margin: "32px 0"
};
var button4 = {
  backgroundColor: "#000000",
  borderRadius: "8px",
  color: "#fff",
  fontSize: "12px",
  fontWeight: "500",
  textDecoration: "none",
  textAlign: "center",
  display: "inline-block",
  padding: "12px 20px",
  lineHeight: "100%"
};
var hr = {
  borderColor: "#eaeaea",
  margin: "20px 0"
};
var footer = {
  marginTop: "32px",
  color: "#666666",
  fontSize: "12px",
  lineHeight: "24px"
};

// emails/communication/InvitationAlert.tsx
var import_components7 = require("@react-email/components");
var import_jsx_runtime7 = require("react/jsx-runtime");
var InvitationAlert = ({
  recipientName = "User",
  senderName = "John Smith",
  teamName = "Security Ops",
  expirationDate = "March 10, 2026",
  actionLink = "https://wecheck.com/invite/accept-alert"
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(WeCheckLayout_default, { previewText: `Urgent: Your invitation to ${teamName} expires soon`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_components7.Heading, { style: h16, children: "Invitation Expiring Soon" }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_components7.Text, { style: text6, children: [
      "Hi ",
      recipientName,
      ","
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_components7.Text, { style: text6, children: [
      "This is a final reminder that your invitation from ",
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("strong", { children: senderName }),
      " to join the ",
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("strong", { children: teamName }),
      " team expires on ",
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("strong", { children: expirationDate }),
      "."
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_components7.Section, { style: btnContainer5, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_components7.Button, { style: button5, href: actionLink, children: "Join the Team Now" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_components7.Text, { style: text6, children: "If this invite expires, you will need to request a new one from your administrator." }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_components7.Text, { style: text6, children: [
      "Best,",
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("br", {}),
      "The WeCheck Team"
    ] })
  ] });
};
var h16 = {
  color: "#333",
  fontSize: "24px",
  fontWeight: "normal",
  textAlign: "left",
  margin: "30px 0"
};
var text6 = {
  color: "#333",
  fontSize: "14px",
  lineHeight: "24px"
};
var btnContainer5 = {
  textAlign: "left",
  margin: "32px 0"
};
var button5 = {
  backgroundColor: "#000000",
  borderRadius: "8px",
  color: "#fff",
  fontSize: "12px",
  fontWeight: "500",
  textDecoration: "none",
  textAlign: "center",
  display: "inline-block",
  padding: "12px 20px",
  lineHeight: "100%"
};

// emails/communication/PublicContactOwner.tsx
var import_components8 = require("@react-email/components");
var import_jsx_runtime8 = require("react/jsx-runtime");
var PublicContactOwner = ({
  firstName = "[Name]",
  lastName = "[Last Name]",
  workEmail = "[Work Email]",
  phone = "[Phone]",
  companyName = "[Company Name]",
  companyAddress = "[Company Address]",
  estimatedReports = "[Number of annual estimated reports]",
  comment = "[Comment]"
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(WeCheckLayout_default, { previewText: `New Potential Customer Data: ${firstName} ${lastName}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Heading, { style: h17, children: "New Potential Customer Data!" }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_components8.Text, { style: text7, children: [
      "Hi,",
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("br", {}),
      "I'm sharing the details of a new potential customer:"
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Text, { style: detailLabel2, children: "Name" }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Text, { style: detailValue2, children: firstName }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Hr, { style: subHdivider2 }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Text, { style: detailLabel2, children: "Last Name" }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Text, { style: detailValue2, children: lastName }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Hr, { style: subHdivider2 }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Text, { style: detailLabel2, children: "Work Email" }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Text, { style: detailValue2, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Link, { href: `mailto:${workEmail}`, style: link2, children: workEmail }) }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Hr, { style: subHdivider2 }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Text, { style: detailLabel2, children: "Phone Number" }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Text, { style: detailValue2, children: phone }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Hr, { style: subHdivider2 }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Text, { style: detailLabel2, children: "Company Name" }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Text, { style: detailValue2, children: companyName }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Hr, { style: subHdivider2 }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Text, { style: detailLabel2, children: "Company Address" }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Text, { style: detailValue2, children: companyAddress }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Hr, { style: subHdivider2 }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Text, { style: detailLabel2, children: "Number of annual estimated reports" }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Text, { style: detailValue2, children: estimatedReports }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Hr, { style: subHdivider2 }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Text, { style: detailLabel2, children: "Comment" }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Text, { style: detailValue2, children: comment }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Hr, { style: subHdivider2 }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Text, { style: text7, children: "Whenever you get a chance, it would be great if you could reach out to this customer to continue the sales process and offer any assistance they might need." }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Section, { style: btnContainer6, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_components8.Button, { style: button6, href: `mailto:${workEmail}`, children: [
      "Contact ",
      firstName
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_components8.Text, { style: text7, children: "Thanks!" })
  ] });
};
var h17 = {
  color: "#333",
  fontSize: "24px",
  fontWeight: "normal",
  textAlign: "left",
  margin: "30px 0 16px"
};
var text7 = {
  color: "#555",
  fontSize: "14px",
  lineHeight: "24px",
  margin: "16px 0"
};
var detailLabel2 = {
  color: "#333",
  fontSize: "18px",
  fontWeight: "normal",
  margin: "16px 0 4px"
};
var detailValue2 = {
  fontSize: "14px",
  color: "#555",
  margin: "0 0 16px 0"
};
var btnContainer6 = {
  textAlign: "left",
  margin: "32px 0"
};
var button6 = {
  backgroundColor: "#000000",
  borderRadius: "8px",
  color: "#fff",
  fontSize: "12px",
  fontWeight: "500",
  textDecoration: "none",
  textAlign: "center",
  display: "inline-block",
  padding: "12px 20px",
  lineHeight: "100%"
};
var subHdivider2 = {
  borderColor: "#eaeaea",
  margin: "16px 0"
};
var link2 = {
  color: "#067df7",
  textDecoration: "none"
};

// emails/compliance/ComplianceCopy.tsx
var import_components9 = require("@react-email/components");
var import_jsx_runtime9 = require("react/jsx-runtime");
var ComplianceCopy = ({
  username = "User",
  submissionDate = "March 15, 2026",
  projectName = "Project Alpha"
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(WeCheckLayout_default, { previewText: `Copy of your compliance submission for ${projectName}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_components9.Heading, { style: h18, children: [
      "Hi ",
      username,
      ","
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_components9.Text, { style: text8, children: "Please find your signed WeCheck consent form attached to this email." }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_components9.Text, { style: text8, children: [
      "If you have any questions or need further assistance, please contact us at ",
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_components9.Link, { href: "mailto:info@wecheck.ai", style: link3, children: "info@wecheck.ai" }),
      "."
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_components9.Text, { style: text8, children: [
      "Best,",
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("br", {}),
      "The WeCheck Team"
    ] })
  ] });
};
var h18 = {
  color: "#333",
  fontSize: "24px",
  fontWeight: "normal",
  textAlign: "left",
  margin: "30px 0"
};
var text8 = {
  color: "#333",
  fontSize: "14px",
  lineHeight: "24px"
};
var link3 = {
  color: "#067df7",
  textDecoration: "none"
};

// emails/compliance/ComplianceReminder.tsx
var import_components10 = require("@react-email/components");
var import_jsx_runtime10 = require("react/jsx-runtime");
var ComplianceReminder = ({
  username = "User",
  daysRemaining = 3,
  actionLink = "https://wecheck.com/compliance"
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(WeCheckLayout_default, { previewText: `Reminder: ${daysRemaining} days left to provide consent`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_components10.Heading, { style: h19, children: "Action Required: Consent Form Reminder" }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_components10.Text, { style: text9, children: [
      "Hi ",
      username,
      ","
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_components10.Text, { style: text9, children: [
      "This is a friendly reminder that you have ",
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("strong", { children: [
        daysRemaining,
        " days left"
      ] }),
      " to review and sign the required FCRA consent form for your digital footprint report."
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_components10.Section, { style: btnContainer7, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_components10.Button, { style: button7, href: actionLink, children: "Sign the Documents" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_components10.Text, { style: text9, children: "Your prompt attention is necessary to finalize this process securely." }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_components10.Text, { style: text9, children: [
      "Best,",
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("br", {}),
      "The WeCheck Team"
    ] })
  ] });
};
var h19 = {
  color: "#333",
  fontSize: "24px",
  fontWeight: "normal",
  textAlign: "left",
  margin: "30px 0"
};
var text9 = {
  color: "#333",
  fontSize: "14px",
  lineHeight: "24px"
};
var btnContainer7 = {
  textAlign: "left",
  margin: "32px 0"
};
var button7 = {
  backgroundColor: "#000000",
  borderRadius: "8px",
  color: "#fff",
  fontSize: "12px",
  fontWeight: "500",
  textDecoration: "none",
  textAlign: "center",
  display: "inline-block",
  padding: "12px 20px",
  lineHeight: "100%"
};

// emails/compliance/ComplianceRequired.tsx
var import_components11 = require("@react-email/components");
var import_jsx_runtime11 = require("react/jsx-runtime");
var ComplianceRequired = ({
  username = "User",
  projectName = "Project Alpha",
  complianceDeadline = "April 15, 2026",
  actionLink = "https://wecheck.com/compliance"
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(WeCheckLayout_default, { previewText: `Action Required: Compliance for ${projectName}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_components11.Heading, { style: h110, children: [
      "Hi ",
      username,
      ","
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_components11.Text, { style: text10, children: "WeCheck has received a request to perform a digital footprint report on your behalf. To proceed safely and securely, your consent is required under the Fair Credit Reporting Act (FCRA)." }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_components11.Text, { style: text10, children: "Please click the button below to review and sign the consent form. This step is necessary to finalize your report." }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_components11.Section, { style: btnContainer8, children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_components11.Button, { style: button8, href: actionLink, children: "Sign the Documents" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_components11.Text, { style: text10, children: [
      "If you have any questions regarding this process, please contact us at ",
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_components11.Link, { href: "mailto:info@wecheck.ai", style: link4, children: "info@wecheck.ai" }),
      "."
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_components11.Text, { style: text10, children: [
      "Best,",
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("br", {}),
      "The WeCheck Team"
    ] })
  ] });
};
var h110 = {
  color: "#333",
  fontSize: "24px",
  fontWeight: "normal",
  textAlign: "left",
  margin: "30px 0"
};
var text10 = {
  color: "#333",
  fontSize: "14px",
  lineHeight: "24px"
};
var btnContainer8 = {
  textAlign: "left",
  margin: "32px 0"
};
var button8 = {
  backgroundColor: "#000000",
  borderRadius: "8px",
  color: "#fff",
  fontSize: "12px",
  fontWeight: "500",
  textDecoration: "none",
  textAlign: "center",
  display: "inline-block",
  padding: "12px 20px",
  lineHeight: "100%"
};
var link4 = {
  color: "#067df7",
  textDecoration: "none"
};

// emails/compliance/ComplianceRequiredCustomSkadden.tsx
var import_components12 = require("@react-email/components");
var import_jsx_runtime12 = require("react/jsx-runtime");
var ComplianceRequiredCustomSkadden = ({
  username = "[Subject Name]",
  searchType = "Adverse Media Search",
  actionLink = "https://wecheck.com/compliance/skadden"
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(WeCheckLayout_default, { previewText: `Action Required: ${searchType} Consent`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_components12.Heading, { style: h111, children: [
      "Hi ",
      username,
      ","
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_components12.Text, { style: text11, children: "Report Being Prepared For:" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_components12.Heading, { as: "h2", style: h2, children: searchType }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_components12.Text, { style: text11, children: "Skadden, Arps, Meagher and Flom LLP (\u201CSkadden\u201D or \u201CFirm\u201D) has partnered with WeCheck, Inc. (\u201CWeCheck\u201D) to perform social media and other media searches as part of the firm's digital footprint process. Your consent is required before WeCheck can prepare a report." }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_components12.Text, { style: text11, children: "Please click the link below to review the relevant disclosures and provide your consent." }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_components12.Section, { style: btnContainer9, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_components12.Button, { style: button9, href: actionLink, children: "Disclosures and Consent" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_components12.Text, { style: text11, children: [
      "Best,",
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("br", {}),
      "The WeCheck Team"
    ] })
  ] });
};
var h111 = {
  color: "#333",
  fontSize: "24px",
  fontWeight: "normal",
  textAlign: "left",
  margin: "30px 0 16px"
};
var h2 = {
  color: "#333",
  fontSize: "20px",
  fontWeight: "normal",
  textAlign: "left",
  margin: "16px 0"
};
var text11 = {
  color: "#555",
  fontSize: "14px",
  lineHeight: "24px",
  margin: "16px 0"
};
var btnContainer9 = {
  textAlign: "left",
  margin: "32px 0"
};
var button9 = {
  backgroundColor: "#000000",
  borderRadius: "8px",
  color: "#fff",
  fontSize: "12px",
  fontWeight: "500",
  textDecoration: "none",
  textAlign: "center",
  display: "inline-block",
  padding: "12px 20px",
  lineHeight: "100%"
};

// emails/compliance/OwnerComplianceReminder.tsx
var import_components13 = require("@react-email/components");
var import_jsx_runtime13 = require("react/jsx-runtime");
var OwnerComplianceReminder = ({
  ownerName = "User",
  subjectName = "John Doe",
  projectName = "Main Repository",
  daysElapsed = 3
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(WeCheckLayout_default, { previewText: `Notice: Consent Reminder Sent to ${subjectName}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_components13.Heading, { style: h112, children: [
      "Consent Reminder Sent to",
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("br", {}),
      subjectName
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_components13.Text, { style: text12, children: [
      "Hi ",
      ownerName,
      ","
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_components13.Text, { style: text12, children: [
      "This is a notification that we have sent a follow-up reminder to ",
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("strong", { children: subjectName }),
      " regarding their required digital footprint consent."
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_components13.Text, { style: text12, children: [
      "It has been ",
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("strong", { children: [
        daysElapsed,
        " days"
      ] }),
      " since the initial consent request was sent, and they have not yet reviewed or signed the required form. We will continue to monitor this and notify you once they complete the process."
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_components13.Text, { style: text12, children: "Keeping these checks up to date is essential for maintaining your organization's compliance health." }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_components13.Text, { style: text12, children: [
      "Best,",
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("br", {}),
      "The WeCheck Team"
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_components13.Text, { style: footer2, children: "You are receiving this as a designated contact in WeCheck." })
  ] });
};
var h112 = {
  color: "#333",
  fontSize: "24px",
  fontWeight: "normal",
  textAlign: "left",
  margin: "30px 0"
};
var text12 = {
  color: "#333",
  fontSize: "14px",
  lineHeight: "24px"
};
var footer2 = {
  marginTop: "32px",
  color: "#666666",
  fontSize: "12px",
  lineHeight: "24px"
};

// emails/marketing/HappyHolidays.tsx
var import_components14 = require("@react-email/components");
var import_jsx_runtime14 = require("react/jsx-runtime");
var HappyHolidays = ({
  username = "there",
  year = (/* @__PURE__ */ new Date()).getFullYear()
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(WeCheckLayout_default, { previewText: `Warm Wishes for the Holidays from WeCheck!`, children: /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_components14.Section, { style: container2, children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_components14.Heading, { style: h113, children: "Happy Holidays from WeCheck AI" }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_components14.Text, { style: text13, children: [
      "Thank you for your ",
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("strong", { children: "trust and partnership" }),
      " \u2014 we're honored to be part of ",
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("strong", { children: "your journey." }),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("strong", { children: "Wishing you" }),
      " and your loved ones a joyful ",
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("strong", { children: "holiday season" }),
      " and a prosperous ",
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("strong", { children: "new year!" }),
      " Here's to achieving ",
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("strong", { children: "even greater success" }),
      " together in ",
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("strong", { children: [
        year,
        "!"
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_components14.Text, { style: signature, children: [
      "Best,",
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("br", {}),
      "The WeCheck Team"
    ] })
  ] }) });
};
var h113 = {
  color: "#1a1a1a",
  fontSize: "28px",
  fontWeight: "bold",
  textAlign: "left",
  margin: "40px 0 20px"
};
var container2 = {
  padding: "0 20px"
};
var text13 = {
  color: "#444",
  fontSize: "16px",
  lineHeight: "26px",
  textAlign: "left",
  margin: "16px 0"
};
var signature = {
  color: "#1a1a1a",
  fontSize: "16px",
  fontWeight: "bold",
  textAlign: "left",
  marginTop: "40px"
};

// emails/onboarding/Onboarding.tsx
var import_components15 = require("@react-email/components");
var import_jsx_runtime15 = require("react/jsx-runtime");
var Onboarding = ({
  username = "User",
  actionLink = "https://wecheck.com/onboarding/start"
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(WeCheckLayout_default, { previewText: `Welcome to WeCheck, ${username}! Let's get started.`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_components15.Heading, { style: h114, children: [
      "Hi ",
      username,
      ","
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_components15.Text, { style: text14, children: "Welcome to WeCheck! We're thrilled to have you on board." }),
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_components15.Text, { style: text14, children: "We're here to help you seamlessly integrate background verification into your workflow. If you need any assistance getting started, just reply to this email." }),
    /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_components15.Text, { style: text14, children: [
      "Best,",
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("br", {}),
      "The WeCheck Team"
    ] })
  ] });
};
var h114 = {
  color: "#333",
  fontSize: "24px",
  fontWeight: "normal",
  textAlign: "left",
  margin: "30px 0"
};
var text14 = {
  color: "#333",
  fontSize: "14px",
  lineHeight: "24px"
};

// emails/onboarding/OnboardingOwner.tsx
var import_components16 = require("@react-email/components");
var import_jsx_runtime16 = require("react/jsx-runtime");
var OnboardingOwner = ({
  customerName = "[Name]",
  customerLastName = "[Last Name]",
  customerEmail = "[Work Email]",
  customerPhone = "[Phone]",
  companyName = "[Company Name]",
  companyAddress = "[Company Address]",
  estimatedReports = "[Number of annual estimated reports]",
  comment = "[Comment]"
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(WeCheckLayout_default, { previewText: `New Potential Customer Data: ${customerName} ${customerLastName}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Heading, { style: h115, children: "New Customer Registration" }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Text, { style: text15, children: "Hi Team," }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Text, { style: { ...text15, marginBottom: "32px" }, children: "A new potential customer has joined WeCheck. Here are their details:" }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Heading, { as: "h2", style: h22, children: "Name" }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Text, { style: text15, children: customerName }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Hr, { style: hr2 }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Heading, { as: "h2", style: h22, children: "Last Name" }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Text, { style: text15, children: customerLastName }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Hr, { style: hr2 }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Heading, { as: "h2", style: h22, children: "Work Email" }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Text, { style: text15, children: customerEmail }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Hr, { style: hr2 }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Heading, { as: "h2", style: h22, children: "Phone Number" }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Text, { style: text15, children: customerPhone }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Hr, { style: hr2 }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Heading, { as: "h2", style: h22, children: "Company Name" }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Text, { style: text15, children: companyName }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Hr, { style: hr2 }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Heading, { as: "h2", style: h22, children: "Company Address" }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Text, { style: text15, children: companyAddress }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Hr, { style: hr2 }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Heading, { as: "h2", style: h22, children: "Number of annual estimated reports" }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Text, { style: text15, children: estimatedReports }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Hr, { style: hr2 }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Heading, { as: "h2", style: h22, children: "Comment" }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Text, { style: text15, children: comment }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Hr, { style: hr2 }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_components16.Text, { style: text15, children: "Please review their profile and reach out promptly to guide them through our sales process." }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_components16.Text, { style: text15, children: [
      "Best,",
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("br", {}),
      "The WeCheck Team"
    ] })
  ] });
};
var h115 = {
  color: "#333",
  fontSize: "24px",
  fontWeight: "normal",
  textAlign: "left",
  margin: "30px 0 16px"
};
var h22 = {
  color: "#333",
  fontSize: "20px",
  fontWeight: "normal",
  textAlign: "left",
  margin: "24px 0 8px"
};
var text15 = {
  color: "#333",
  fontSize: "14px",
  lineHeight: "24px"
};
var hr2 = {
  borderColor: "#eaeaea",
  margin: "20px 0"
};

// emails/reports/ReportCompliancePending.tsx
var import_components17 = require("@react-email/components");
var import_jsx_runtime17 = require("react/jsx-runtime");
var ReportCompliancePending = ({
  username = "User",
  actionLink = "https://wecheck.com/compliance"
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(WeCheckLayout_default, { previewText: `Action Required: Pending documents to sign`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_components17.Heading, { style: h116, children: "Compliance Pending" }),
    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_components17.Text, { style: text16, children: [
      "Hi ",
      username,
      ","
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_components17.Text, { style: text16, children: "We noticed that you still have pending documents to sign. We need these documents fully authorized before we can finalize your report." }),
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_components17.Text, { style: text16, children: "Please click the button below to review and sign the required paperwork so we can proceed without delay." }),
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_components17.Section, { style: btnContainer10, children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_components17.Button, { style: button10, href: actionLink, children: "Sign Pending Documents" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_components17.Text, { style: text16, children: [
      "Best,",
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("br", {}),
      "The WeCheck Team"
    ] })
  ] });
};
var h116 = {
  color: "#333",
  fontSize: "24px",
  fontWeight: "normal",
  textAlign: "left",
  margin: "30px 0"
};
var text16 = {
  color: "#333",
  fontSize: "14px",
  lineHeight: "24px"
};
var btnContainer10 = {
  textAlign: "left",
  margin: "32px 0"
};
var button10 = {
  backgroundColor: "#000000",
  borderRadius: "8px",
  color: "#fff",
  fontSize: "12px",
  fontWeight: "500",
  textDecoration: "none",
  textAlign: "center",
  display: "inline-block",
  padding: "12px 20px",
  lineHeight: "100%"
};

// emails/reports/ReportCopy.tsx
var import_components18 = require("@react-email/components");
var import_jsx_runtime18 = require("react/jsx-runtime");
var ReportCopy = ({
  username = "User"
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(WeCheckLayout_default, { previewText: `Your requested report copy is attached`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_components18.Heading, { style: h117, children: "Report Copy Attached" }),
    /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_components18.Text, { style: text17, children: [
      "Hi ",
      username,
      ","
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_components18.Text, { style: text17, children: "As you requested when providing your consent, a copy of your digital footprint report is now available." }),
    /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_components18.Text, { style: text17, children: "Please find the requested report attached to this email for your records." }),
    /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_components18.Text, { style: text17, children: [
      "Best,",
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("br", {}),
      "The WeCheck Team"
    ] })
  ] });
};
var h117 = {
  color: "#333",
  fontSize: "24px",
  fontWeight: "normal",
  textAlign: "left",
  margin: "30px 0"
};
var text17 = {
  color: "#333",
  fontSize: "14px",
  lineHeight: "24px"
};

// emails/reports/SocialCheckInit.tsx
var import_components19 = require("@react-email/components");
var import_jsx_runtime19 = require("react/jsx-runtime");
var SocialCheckInit = ({
  adminName = "Administrator",
  subjectName = "[Subject Name]"
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(WeCheckLayout_default, { previewText: `Ongoing Report for: ${subjectName}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(import_components19.Heading, { style: h118, children: [
      "Hi ",
      adminName,
      ","
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(import_components19.Text, { style: { ...text18, margin: "24px 0 8px 0" }, children: "Ongoing Report for:" }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(import_components19.Heading, { as: "h2", style: { ...h118, margin: "0 0 24px 0" }, children: subjectName }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(import_components19.Text, { style: text18, children: "The report is currently being processed and is expected to be completed within 3 business days." }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(import_components19.Text, { style: text18, children: "We will notify you via email as soon as it is ready." }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(import_components19.Text, { style: text18, children: [
      "If you have any questions, please reach out to ",
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(import_components19.Link, { href: "mailto:info@wecheck.ai", style: { ...link5, color: "#333", textDecoration: "underline" }, children: "info@wecheck.ai" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(import_components19.Text, { style: text18, children: [
      "Best,",
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("br", {}),
      "The WeCheck Team"
    ] })
  ] });
};
var h118 = {
  color: "#333",
  fontSize: "24px",
  fontWeight: "normal",
  textAlign: "left",
  margin: "30px 0"
};
var text18 = {
  color: "#333",
  fontSize: "14px",
  lineHeight: "24px"
};
var link5 = {
  color: "#067df7",
  textDecoration: "none"
};

// emails/reports/SocialCheckReady.tsx
var import_components20 = require("@react-email/components");
var import_jsx_runtime20 = require("react/jsx-runtime");
var SocialCheckReady = ({
  username = "[User Name]",
  subjectName = "[Subject Name]",
  actionLink = "https://wecheck.com/report/view"
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(WeCheckLayout_default, { previewText: `Report for ${subjectName} is ready for your review`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_components20.Heading, { style: h119, children: "Report Ready" }),
    /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_components20.Text, { style: text19, children: [
      "Hi ",
      username,
      ","
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_components20.Text, { style: text19, children: [
      "The digital footprint report for ",
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("strong", { children: subjectName }),
      " is now ready for your review."
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_components20.Section, { style: btnContainer11, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_components20.Button, { style: button11, href: actionLink, children: "View Report" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_components20.Text, { style: text19, children: [
      "Best,",
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("br", {}),
      "The WeCheck Team"
    ] })
  ] });
};
var h119 = {
  color: "#333",
  fontSize: "24px",
  fontWeight: "normal",
  textAlign: "left",
  margin: "30px 0"
};
var text19 = {
  color: "#333",
  fontSize: "14px",
  lineHeight: "24px"
};
var btnContainer11 = {
  textAlign: "left",
  margin: "32px 0"
};
var button11 = {
  backgroundColor: "#000000",
  borderRadius: "8px",
  color: "#fff",
  fontSize: "12px",
  fontWeight: "500",
  textDecoration: "none",
  textAlign: "center",
  display: "inline-block",
  padding: "12px 20px",
  lineHeight: "100%"
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ComplianceCopy,
  ComplianceReminder,
  ComplianceRequired,
  ComplianceRequiredCustomSkadden,
  ContactOwner,
  HappyHolidays,
  Invitation,
  InvitationAlert,
  Onboarding,
  OnboardingOwner,
  OwnerComplianceReminder,
  PasswordUpdated,
  PublicContactOwner,
  RecoverPassword,
  ReportCompliancePending,
  ReportCopy,
  SocialCheckInit,
  SocialCheckReady,
  VerifyEmail
});
