// emails/account/PasswordUpdated.tsx
import {
  Heading,
  Text as Text2
} from "@react-email/components";

// emails/components/WeCheckLayout.tsx
import {
  Body,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text
} from "@react-email/components";
import { jsx, jsxs } from "react/jsx-runtime";
var baseUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "";
var WeCheckLayout = ({ previewText, children }) => {
  return /* @__PURE__ */ jsxs(Html, { children: [
    /* @__PURE__ */ jsx(Head, {}),
    /* @__PURE__ */ jsx(Preview, { children: previewText }),
    /* @__PURE__ */ jsx(Body, { style: main, children: /* @__PURE__ */ jsxs(Container, { style: container, children: [
      /* @__PURE__ */ jsx(Section, { style: { marginTop: "32px" }, children: /* @__PURE__ */ jsx(
        Img,
        {
          src: `${baseUrl}/static/wecheck-logo.svg`,
          width: "40",
          height: "40",
          alt: "WeCheck Logo",
          style: logo
        }
      ) }),
      children,
      /* @__PURE__ */ jsx(Hr, { style: footerHr }),
      /* @__PURE__ */ jsxs(Text, { style: footerText, children: [
        "\xA9 2026 WeCheck Team \u2022 ",
        /* @__PURE__ */ jsx(Link, { href: "mailto:info@wecheck.ai", style: footerLink, children: "info@wecheck.ai" })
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
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
var PasswordUpdated = ({
  username = "User",
  updateTime = "March 6, 2026, 12:45 PM"
}) => {
  return /* @__PURE__ */ jsxs2(WeCheckLayout_default, { previewText: "Your WeCheck password was updated successfully", children: [
    /* @__PURE__ */ jsx2(Heading, { style: h1, children: "Password Updated" }),
    /* @__PURE__ */ jsxs2(Text2, { style: text, children: [
      "Hi ",
      username,
      ","
    ] }),
    /* @__PURE__ */ jsx2(Text2, { style: text, children: "Your WeCheck password was successfully updated. If you did not make this change, please contact our support team immediately to secure your account." }),
    /* @__PURE__ */ jsxs2(Text2, { style: text, children: [
      "Best,",
      /* @__PURE__ */ jsx2("br", {}),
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
import {
  Button,
  Heading as Heading2,
  Section as Section3,
  Text as Text3
} from "@react-email/components";
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
var RecoverPassword = ({
  username = "User",
  actionLink = "https://wecheck.com/account/reset-password"
}) => {
  return /* @__PURE__ */ jsxs3(WeCheckLayout_default, { previewText: "Reset your WeCheck password", children: [
    /* @__PURE__ */ jsx3(Heading2, { style: h12, children: "Password Reset Request" }),
    /* @__PURE__ */ jsxs3(Text3, { style: text2, children: [
      "Hi ",
      username,
      ","
    ] }),
    /* @__PURE__ */ jsx3(Text3, { style: text2, children: "We received a request to reset your WeCheck password. You can securely reset it by clicking the button below. If you didn't request this change, you can safely ignore this email." }),
    /* @__PURE__ */ jsx3(Section3, { style: btnContainer, children: /* @__PURE__ */ jsx3(Button, { style: button, href: actionLink, children: "Reset Password" }) }),
    /* @__PURE__ */ jsxs3(Text3, { style: text2, children: [
      "Best,",
      /* @__PURE__ */ jsx3("br", {}),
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
import {
  Button as Button2,
  Heading as Heading3,
  Section as Section4,
  Text as Text4
} from "@react-email/components";
import { jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
var VerifyEmail = ({
  username = "there",
  verificationCode = "123456",
  actionLink = "https://wecheck.com/verify"
}) => {
  return /* @__PURE__ */ jsxs4(WeCheckLayout_default, { previewText: "Welcome to WeCheck! Please verify your email.", children: [
    /* @__PURE__ */ jsxs4(Heading3, { style: h13, children: [
      "Hi ",
      username,
      ","
    ] }),
    /* @__PURE__ */ jsx4(Text4, { style: text3, children: "Welcome to WeCheck. To get started securely, please verify your email address." }),
    /* @__PURE__ */ jsx4(Text4, { style: { ...text3, fontSize: "14px", fontWeight: "bold", margin: "24px 0 8px" }, children: "Verification Code" }),
    /* @__PURE__ */ jsx4(Section4, { style: codeContainer, children: /* @__PURE__ */ jsx4(Text4, { style: codeText, children: verificationCode }) }),
    /* @__PURE__ */ jsx4(Text4, { style: text3, children: "Click the button below to autofill your code and seamlessly continue your setup." }),
    /* @__PURE__ */ jsx4(Section4, { style: btnContainer2, children: /* @__PURE__ */ jsx4(Button2, { style: button2, href: actionLink, children: "Verify Email" }) }),
    /* @__PURE__ */ jsxs4(Text4, { style: text3, children: [
      "Best,",
      /* @__PURE__ */ jsx4("br", {}),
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
import {
  Button as Button3,
  Heading as Heading4,
  Hr as Hr5,
  Link as Link2,
  Section as Section5,
  Text as Text5
} from "@react-email/components";
import { jsx as jsx5, jsxs as jsxs5 } from "react/jsx-runtime";
var ContactOwner = ({
  senderName = "[User Name]",
  message = "[User's Message]",
  organization = "[Organization]",
  phone = "[Phone]",
  email = "[Email]"
}) => {
  return /* @__PURE__ */ jsxs5(WeCheckLayout_default, { previewText: `New incoming message from ${senderName}`, children: [
    /* @__PURE__ */ jsxs5(Heading4, { style: h14, children: [
      "New incoming message from",
      /* @__PURE__ */ jsx5("br", {}),
      senderName
    ] }),
    /* @__PURE__ */ jsx5(Text5, { style: text4, children: message }),
    /* @__PURE__ */ jsxs5(Section5, { style: detailsContainer, children: [
      /* @__PURE__ */ jsx5(Text5, { style: detailLabel, children: "Organization" }),
      /* @__PURE__ */ jsx5(Text5, { style: detailValue, children: organization }),
      /* @__PURE__ */ jsx5(Hr5, { style: subHdivider }),
      /* @__PURE__ */ jsx5(Text5, { style: detailLabel, children: "Phone Number" }),
      /* @__PURE__ */ jsx5(Text5, { style: detailValue, children: phone }),
      /* @__PURE__ */ jsx5(Hr5, { style: subHdivider }),
      /* @__PURE__ */ jsx5(Text5, { style: detailLabel, children: "Email" }),
      /* @__PURE__ */ jsx5(Text5, { style: detailValue, children: /* @__PURE__ */ jsx5(Link2, { href: `mailto:${email}`, style: link, children: email }) }),
      /* @__PURE__ */ jsx5(Hr5, { style: subHdivider })
    ] }),
    /* @__PURE__ */ jsx5(Section5, { style: btnContainer3, children: /* @__PURE__ */ jsxs5(Button3, { style: button3, href: `mailto:${email}`, children: [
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
import {
  Button as Button4,
  Heading as Heading5,
  Hr as Hr6,
  Section as Section6,
  Text as Text6
} from "@react-email/components";
import { jsx as jsx6, jsxs as jsxs6 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsxs6(WeCheckLayout_default, { previewText, children: [
    /* @__PURE__ */ jsx6(Heading5, { style: h15, children: "You're Invited to a Team on WeCheck" }),
    /* @__PURE__ */ jsx6(Text6, { style: text5, children: "Hi," }),
    /* @__PURE__ */ jsxs6(Text6, { style: text5, children: [
      "You've been invited by ",
      /* @__PURE__ */ jsx6("strong", { children: invitedByEmail }),
      " to join their team on WeCheck."
    ] }),
    /* @__PURE__ */ jsx6(Text6, { style: text5, children: "To accept this invitation and get started, simply sign up using the email address to which this invite was sent." }),
    /* @__PURE__ */ jsx6(Section6, { style: btnContainer4, children: /* @__PURE__ */ jsx6(Button4, { style: button4, href: inviteLink, children: "Accept Invite" }) }),
    /* @__PURE__ */ jsxs6(Text6, { style: text5, children: [
      "Best,",
      /* @__PURE__ */ jsx6("br", {}),
      "The WeCheck Team"
    ] }),
    /* @__PURE__ */ jsx6(Hr6, { style: hr }),
    /* @__PURE__ */ jsx6(Text6, { style: footer, children: "If you do not recognize this invite, you can ignore this message." })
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
import {
  Button as Button5,
  Heading as Heading6,
  Section as Section7,
  Text as Text7
} from "@react-email/components";
import { jsx as jsx7, jsxs as jsxs7 } from "react/jsx-runtime";
var InvitationAlert = ({
  recipientName = "User",
  senderName = "John Smith",
  teamName = "Security Ops",
  expirationDate = "March 10, 2026",
  actionLink = "https://wecheck.com/invite/accept-alert"
}) => {
  return /* @__PURE__ */ jsxs7(WeCheckLayout_default, { previewText: `Urgent: Your invitation to ${teamName} expires soon`, children: [
    /* @__PURE__ */ jsx7(Heading6, { style: h16, children: "Invitation Expiring Soon" }),
    /* @__PURE__ */ jsxs7(Text7, { style: text6, children: [
      "Hi ",
      recipientName,
      ","
    ] }),
    /* @__PURE__ */ jsxs7(Text7, { style: text6, children: [
      "This is a final reminder that your invitation from ",
      /* @__PURE__ */ jsx7("strong", { children: senderName }),
      " to join the ",
      /* @__PURE__ */ jsx7("strong", { children: teamName }),
      " team expires on ",
      /* @__PURE__ */ jsx7("strong", { children: expirationDate }),
      "."
    ] }),
    /* @__PURE__ */ jsx7(Section7, { style: btnContainer5, children: /* @__PURE__ */ jsx7(Button5, { style: button5, href: actionLink, children: "Join the Team Now" }) }),
    /* @__PURE__ */ jsx7(Text7, { style: text6, children: "If this invite expires, you will need to request a new one from your administrator." }),
    /* @__PURE__ */ jsxs7(Text7, { style: text6, children: [
      "Best,",
      /* @__PURE__ */ jsx7("br", {}),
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
import {
  Button as Button6,
  Heading as Heading7,
  Hr as Hr8,
  Link as Link4,
  Section as Section8,
  Text as Text8
} from "@react-email/components";
import { jsx as jsx8, jsxs as jsxs8 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsxs8(WeCheckLayout_default, { previewText: `New Potential Customer Data: ${firstName} ${lastName}`, children: [
    /* @__PURE__ */ jsx8(Heading7, { style: h17, children: "New Potential Customer Data!" }),
    /* @__PURE__ */ jsxs8(Text8, { style: text7, children: [
      "Hi,",
      /* @__PURE__ */ jsx8("br", {}),
      "I'm sharing the details of a new potential customer:"
    ] }),
    /* @__PURE__ */ jsx8(Text8, { style: detailLabel2, children: "Name" }),
    /* @__PURE__ */ jsx8(Text8, { style: detailValue2, children: firstName }),
    /* @__PURE__ */ jsx8(Hr8, { style: subHdivider2 }),
    /* @__PURE__ */ jsx8(Text8, { style: detailLabel2, children: "Last Name" }),
    /* @__PURE__ */ jsx8(Text8, { style: detailValue2, children: lastName }),
    /* @__PURE__ */ jsx8(Hr8, { style: subHdivider2 }),
    /* @__PURE__ */ jsx8(Text8, { style: detailLabel2, children: "Work Email" }),
    /* @__PURE__ */ jsx8(Text8, { style: detailValue2, children: /* @__PURE__ */ jsx8(Link4, { href: `mailto:${workEmail}`, style: link2, children: workEmail }) }),
    /* @__PURE__ */ jsx8(Hr8, { style: subHdivider2 }),
    /* @__PURE__ */ jsx8(Text8, { style: detailLabel2, children: "Phone Number" }),
    /* @__PURE__ */ jsx8(Text8, { style: detailValue2, children: phone }),
    /* @__PURE__ */ jsx8(Hr8, { style: subHdivider2 }),
    /* @__PURE__ */ jsx8(Text8, { style: detailLabel2, children: "Company Name" }),
    /* @__PURE__ */ jsx8(Text8, { style: detailValue2, children: companyName }),
    /* @__PURE__ */ jsx8(Hr8, { style: subHdivider2 }),
    /* @__PURE__ */ jsx8(Text8, { style: detailLabel2, children: "Company Address" }),
    /* @__PURE__ */ jsx8(Text8, { style: detailValue2, children: companyAddress }),
    /* @__PURE__ */ jsx8(Hr8, { style: subHdivider2 }),
    /* @__PURE__ */ jsx8(Text8, { style: detailLabel2, children: "Number of annual estimated reports" }),
    /* @__PURE__ */ jsx8(Text8, { style: detailValue2, children: estimatedReports }),
    /* @__PURE__ */ jsx8(Hr8, { style: subHdivider2 }),
    /* @__PURE__ */ jsx8(Text8, { style: detailLabel2, children: "Comment" }),
    /* @__PURE__ */ jsx8(Text8, { style: detailValue2, children: comment }),
    /* @__PURE__ */ jsx8(Hr8, { style: subHdivider2 }),
    /* @__PURE__ */ jsx8(Text8, { style: text7, children: "Whenever you get a chance, it would be great if you could reach out to this customer to continue the sales process and offer any assistance they might need." }),
    /* @__PURE__ */ jsx8(Section8, { style: btnContainer6, children: /* @__PURE__ */ jsxs8(Button6, { style: button6, href: `mailto:${workEmail}`, children: [
      "Contact ",
      firstName
    ] }) }),
    /* @__PURE__ */ jsx8(Text8, { style: text7, children: "Thanks!" })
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
import {
  Heading as Heading8,
  Link as Link5,
  Text as Text9
} from "@react-email/components";
import { jsx as jsx9, jsxs as jsxs9 } from "react/jsx-runtime";
var ComplianceCopy = ({
  username = "User",
  submissionDate = "March 15, 2026",
  projectName = "Project Alpha"
}) => {
  return /* @__PURE__ */ jsxs9(WeCheckLayout_default, { previewText: `Copy of your compliance submission for ${projectName}`, children: [
    /* @__PURE__ */ jsxs9(Heading8, { style: h18, children: [
      "Hi ",
      username,
      ","
    ] }),
    /* @__PURE__ */ jsx9(Text9, { style: text8, children: "Please find your signed WeCheck consent form attached to this email." }),
    /* @__PURE__ */ jsxs9(Text9, { style: text8, children: [
      "If you have any questions or need further assistance, please contact us at ",
      /* @__PURE__ */ jsx9(Link5, { href: "mailto:info@wecheck.ai", style: link3, children: "info@wecheck.ai" }),
      "."
    ] }),
    /* @__PURE__ */ jsxs9(Text9, { style: text8, children: [
      "Best,",
      /* @__PURE__ */ jsx9("br", {}),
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
import {
  Button as Button7,
  Heading as Heading9,
  Section as Section10,
  Text as Text10
} from "@react-email/components";
import { jsx as jsx10, jsxs as jsxs10 } from "react/jsx-runtime";
var ComplianceReminder = ({
  username = "User",
  daysRemaining = 3,
  actionLink = "https://wecheck.com/compliance"
}) => {
  return /* @__PURE__ */ jsxs10(WeCheckLayout_default, { previewText: `Reminder: ${daysRemaining} days left to provide consent`, children: [
    /* @__PURE__ */ jsx10(Heading9, { style: h19, children: "Action Required: Consent Form Reminder" }),
    /* @__PURE__ */ jsxs10(Text10, { style: text9, children: [
      "Hi ",
      username,
      ","
    ] }),
    /* @__PURE__ */ jsxs10(Text10, { style: text9, children: [
      "This is a friendly reminder that you have ",
      /* @__PURE__ */ jsxs10("strong", { children: [
        daysRemaining,
        " days left"
      ] }),
      " to review and sign the required FCRA consent form for your digital footprint report."
    ] }),
    /* @__PURE__ */ jsx10(Section10, { style: btnContainer7, children: /* @__PURE__ */ jsx10(Button7, { style: button7, href: actionLink, children: "Sign the Documents" }) }),
    /* @__PURE__ */ jsx10(Text10, { style: text9, children: "Your prompt attention is necessary to finalize this process securely." }),
    /* @__PURE__ */ jsxs10(Text10, { style: text9, children: [
      "Best,",
      /* @__PURE__ */ jsx10("br", {}),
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
import {
  Button as Button8,
  Heading as Heading10,
  Link as Link6,
  Section as Section11,
  Text as Text11
} from "@react-email/components";
import { jsx as jsx11, jsxs as jsxs11 } from "react/jsx-runtime";
var ComplianceRequired = ({
  username = "User",
  projectName = "Project Alpha",
  complianceDeadline = "April 15, 2026",
  actionLink = "https://wecheck.com/compliance"
}) => {
  return /* @__PURE__ */ jsxs11(WeCheckLayout_default, { previewText: `Action Required: Compliance for ${projectName}`, children: [
    /* @__PURE__ */ jsxs11(Heading10, { style: h110, children: [
      "Hi ",
      username,
      ","
    ] }),
    /* @__PURE__ */ jsx11(Text11, { style: text10, children: "WeCheck has received a request to perform a digital footprint report on your behalf. To proceed safely and securely, your consent is required under the Fair Credit Reporting Act (FCRA)." }),
    /* @__PURE__ */ jsx11(Text11, { style: text10, children: "Please click the button below to review and sign the consent form. This step is necessary to finalize your report." }),
    /* @__PURE__ */ jsx11(Section11, { style: btnContainer8, children: /* @__PURE__ */ jsx11(Button8, { style: button8, href: actionLink, children: "Sign the Documents" }) }),
    /* @__PURE__ */ jsxs11(Text11, { style: text10, children: [
      "If you have any questions regarding this process, please contact us at ",
      /* @__PURE__ */ jsx11(Link6, { href: "mailto:info@wecheck.ai", style: link4, children: "info@wecheck.ai" }),
      "."
    ] }),
    /* @__PURE__ */ jsxs11(Text11, { style: text10, children: [
      "Best,",
      /* @__PURE__ */ jsx11("br", {}),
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
import {
  Button as Button9,
  Heading as Heading11,
  Section as Section12,
  Text as Text12
} from "@react-email/components";
import { jsx as jsx12, jsxs as jsxs12 } from "react/jsx-runtime";
var ComplianceRequiredCustomSkadden = ({
  username = "[Subject Name]",
  searchType = "Adverse Media Search",
  actionLink = "https://wecheck.com/compliance/skadden"
}) => {
  return /* @__PURE__ */ jsxs12(WeCheckLayout_default, { previewText: `Action Required: ${searchType} Consent`, children: [
    /* @__PURE__ */ jsxs12(Heading11, { style: h111, children: [
      "Hi ",
      username,
      ","
    ] }),
    /* @__PURE__ */ jsx12(Text12, { style: text11, children: "Report Being Prepared For:" }),
    /* @__PURE__ */ jsx12(Heading11, { as: "h2", style: h2, children: searchType }),
    /* @__PURE__ */ jsx12(Text12, { style: text11, children: "Skadden, Arps, Meagher and Flom LLP (\u201CSkadden\u201D or \u201CFirm\u201D) has partnered with WeCheck, Inc. (\u201CWeCheck\u201D) to perform social media and other media searches as part of the firm's digital footprint process. Your consent is required before WeCheck can prepare a report." }),
    /* @__PURE__ */ jsx12(Text12, { style: text11, children: "Please click the link below to review the relevant disclosures and provide your consent." }),
    /* @__PURE__ */ jsx12(Section12, { style: btnContainer9, children: /* @__PURE__ */ jsx12(Button9, { style: button9, href: actionLink, children: "Disclosures and Consent" }) }),
    /* @__PURE__ */ jsxs12(Text12, { style: text11, children: [
      "Best,",
      /* @__PURE__ */ jsx12("br", {}),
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
import {
  Heading as Heading12,
  Text as Text13
} from "@react-email/components";
import { jsx as jsx13, jsxs as jsxs13 } from "react/jsx-runtime";
var OwnerComplianceReminder = ({
  ownerName = "User",
  subjectName = "John Doe",
  projectName = "Main Repository",
  daysElapsed = 3
}) => {
  return /* @__PURE__ */ jsxs13(WeCheckLayout_default, { previewText: `Notice: Consent Reminder Sent to ${subjectName}`, children: [
    /* @__PURE__ */ jsxs13(Heading12, { style: h112, children: [
      "Consent Reminder Sent to",
      /* @__PURE__ */ jsx13("br", {}),
      subjectName
    ] }),
    /* @__PURE__ */ jsxs13(Text13, { style: text12, children: [
      "Hi ",
      ownerName,
      ","
    ] }),
    /* @__PURE__ */ jsxs13(Text13, { style: text12, children: [
      "This is a notification that we have sent a follow-up reminder to ",
      /* @__PURE__ */ jsx13("strong", { children: subjectName }),
      " regarding their required digital footprint consent."
    ] }),
    /* @__PURE__ */ jsxs13(Text13, { style: text12, children: [
      "It has been ",
      /* @__PURE__ */ jsxs13("strong", { children: [
        daysElapsed,
        " days"
      ] }),
      " since the initial consent request was sent, and they have not yet reviewed or signed the required form. We will continue to monitor this and notify you once they complete the process."
    ] }),
    /* @__PURE__ */ jsx13(Text13, { style: text12, children: "Keeping these checks up to date is essential for maintaining your organization's compliance health." }),
    /* @__PURE__ */ jsxs13(Text13, { style: text12, children: [
      "Best,",
      /* @__PURE__ */ jsx13("br", {}),
      "The WeCheck Team"
    ] }),
    /* @__PURE__ */ jsx13(Text13, { style: footer2, children: "You are receiving this as a designated contact in WeCheck." })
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
import {
  Heading as Heading13,
  Section as Section13,
  Text as Text14
} from "@react-email/components";
import { jsx as jsx14, jsxs as jsxs14 } from "react/jsx-runtime";
var HappyHolidays = ({
  username = "there",
  year = (/* @__PURE__ */ new Date()).getFullYear()
}) => {
  return /* @__PURE__ */ jsx14(WeCheckLayout_default, { previewText: `Warm Wishes for the Holidays from WeCheck!`, children: /* @__PURE__ */ jsxs14(Section13, { style: container2, children: [
    /* @__PURE__ */ jsx14(Heading13, { style: h113, children: "Happy Holidays from WeCheck AI" }),
    /* @__PURE__ */ jsxs14(Text14, { style: text13, children: [
      "Thank you for your ",
      /* @__PURE__ */ jsx14("strong", { children: "trust and partnership" }),
      " \u2014 we're honored to be part of ",
      /* @__PURE__ */ jsx14("strong", { children: "your journey." }),
      " ",
      /* @__PURE__ */ jsx14("strong", { children: "Wishing you" }),
      " and your loved ones a joyful ",
      /* @__PURE__ */ jsx14("strong", { children: "holiday season" }),
      " and a prosperous ",
      /* @__PURE__ */ jsx14("strong", { children: "new year!" }),
      " Here's to achieving ",
      /* @__PURE__ */ jsx14("strong", { children: "even greater success" }),
      " together in ",
      /* @__PURE__ */ jsxs14("strong", { children: [
        year,
        "!"
      ] })
    ] }),
    /* @__PURE__ */ jsxs14(Text14, { style: signature, children: [
      "Best,",
      /* @__PURE__ */ jsx14("br", {}),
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
import {
  Heading as Heading14,
  Text as Text15
} from "@react-email/components";
import { jsx as jsx15, jsxs as jsxs15 } from "react/jsx-runtime";
var Onboarding = ({
  username = "User",
  actionLink = "https://wecheck.com/onboarding/start"
}) => {
  return /* @__PURE__ */ jsxs15(WeCheckLayout_default, { previewText: `Welcome to WeCheck, ${username}! Let's get started.`, children: [
    /* @__PURE__ */ jsxs15(Heading14, { style: h114, children: [
      "Hi ",
      username,
      ","
    ] }),
    /* @__PURE__ */ jsx15(Text15, { style: text14, children: "Welcome to WeCheck! We're thrilled to have you on board." }),
    /* @__PURE__ */ jsx15(Text15, { style: text14, children: "We're here to help you seamlessly integrate background verification into your workflow. If you need any assistance getting started, just reply to this email." }),
    /* @__PURE__ */ jsxs15(Text15, { style: text14, children: [
      "Best,",
      /* @__PURE__ */ jsx15("br", {}),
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
import {
  Heading as Heading15,
  Hr as Hr14,
  Text as Text16
} from "@react-email/components";
import { jsx as jsx16, jsxs as jsxs16 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsxs16(WeCheckLayout_default, { previewText: `New Potential Customer Data: ${customerName} ${customerLastName}`, children: [
    /* @__PURE__ */ jsx16(Heading15, { style: h115, children: "New Customer Registration" }),
    /* @__PURE__ */ jsx16(Text16, { style: text15, children: "Hi Team," }),
    /* @__PURE__ */ jsx16(Text16, { style: { ...text15, marginBottom: "32px" }, children: "A new potential customer has joined WeCheck. Here are their details:" }),
    /* @__PURE__ */ jsx16(Heading15, { as: "h2", style: h22, children: "Name" }),
    /* @__PURE__ */ jsx16(Text16, { style: text15, children: customerName }),
    /* @__PURE__ */ jsx16(Hr14, { style: hr2 }),
    /* @__PURE__ */ jsx16(Heading15, { as: "h2", style: h22, children: "Last Name" }),
    /* @__PURE__ */ jsx16(Text16, { style: text15, children: customerLastName }),
    /* @__PURE__ */ jsx16(Hr14, { style: hr2 }),
    /* @__PURE__ */ jsx16(Heading15, { as: "h2", style: h22, children: "Work Email" }),
    /* @__PURE__ */ jsx16(Text16, { style: text15, children: customerEmail }),
    /* @__PURE__ */ jsx16(Hr14, { style: hr2 }),
    /* @__PURE__ */ jsx16(Heading15, { as: "h2", style: h22, children: "Phone Number" }),
    /* @__PURE__ */ jsx16(Text16, { style: text15, children: customerPhone }),
    /* @__PURE__ */ jsx16(Hr14, { style: hr2 }),
    /* @__PURE__ */ jsx16(Heading15, { as: "h2", style: h22, children: "Company Name" }),
    /* @__PURE__ */ jsx16(Text16, { style: text15, children: companyName }),
    /* @__PURE__ */ jsx16(Hr14, { style: hr2 }),
    /* @__PURE__ */ jsx16(Heading15, { as: "h2", style: h22, children: "Company Address" }),
    /* @__PURE__ */ jsx16(Text16, { style: text15, children: companyAddress }),
    /* @__PURE__ */ jsx16(Hr14, { style: hr2 }),
    /* @__PURE__ */ jsx16(Heading15, { as: "h2", style: h22, children: "Number of annual estimated reports" }),
    /* @__PURE__ */ jsx16(Text16, { style: text15, children: estimatedReports }),
    /* @__PURE__ */ jsx16(Hr14, { style: hr2 }),
    /* @__PURE__ */ jsx16(Heading15, { as: "h2", style: h22, children: "Comment" }),
    /* @__PURE__ */ jsx16(Text16, { style: text15, children: comment }),
    /* @__PURE__ */ jsx16(Hr14, { style: hr2 }),
    /* @__PURE__ */ jsx16(Text16, { style: text15, children: "Please review their profile and reach out promptly to guide them through our sales process." }),
    /* @__PURE__ */ jsxs16(Text16, { style: text15, children: [
      "Best,",
      /* @__PURE__ */ jsx16("br", {}),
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
import {
  Button as Button13,
  Heading as Heading16,
  Section as Section16,
  Text as Text17
} from "@react-email/components";
import { jsx as jsx17, jsxs as jsxs17 } from "react/jsx-runtime";
var ReportCompliancePending = ({
  username = "User",
  actionLink = "https://wecheck.com/compliance"
}) => {
  return /* @__PURE__ */ jsxs17(WeCheckLayout_default, { previewText: `Action Required: Pending documents to sign`, children: [
    /* @__PURE__ */ jsx17(Heading16, { style: h116, children: "Compliance Pending" }),
    /* @__PURE__ */ jsxs17(Text17, { style: text16, children: [
      "Hi ",
      username,
      ","
    ] }),
    /* @__PURE__ */ jsx17(Text17, { style: text16, children: "We noticed that you still have pending documents to sign. We need these documents fully authorized before we can finalize your report." }),
    /* @__PURE__ */ jsx17(Text17, { style: text16, children: "Please click the button below to review and sign the required paperwork so we can proceed without delay." }),
    /* @__PURE__ */ jsx17(Section16, { style: btnContainer10, children: /* @__PURE__ */ jsx17(Button13, { style: button10, href: actionLink, children: "Sign Pending Documents" }) }),
    /* @__PURE__ */ jsxs17(Text17, { style: text16, children: [
      "Best,",
      /* @__PURE__ */ jsx17("br", {}),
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
import {
  Heading as Heading17,
  Text as Text18
} from "@react-email/components";
import { jsx as jsx18, jsxs as jsxs18 } from "react/jsx-runtime";
var ReportCopy = ({
  username = "User"
}) => {
  return /* @__PURE__ */ jsxs18(WeCheckLayout_default, { previewText: `Your requested report copy is attached`, children: [
    /* @__PURE__ */ jsx18(Heading17, { style: h117, children: "Report Copy Attached" }),
    /* @__PURE__ */ jsxs18(Text18, { style: text17, children: [
      "Hi ",
      username,
      ","
    ] }),
    /* @__PURE__ */ jsx18(Text18, { style: text17, children: "As you requested when providing your consent, a copy of your digital footprint report is now available." }),
    /* @__PURE__ */ jsx18(Text18, { style: text17, children: "Please find the requested report attached to this email for your records." }),
    /* @__PURE__ */ jsxs18(Text18, { style: text17, children: [
      "Best,",
      /* @__PURE__ */ jsx18("br", {}),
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
import {
  Heading as Heading18,
  Link as Link8,
  Text as Text19
} from "@react-email/components";
import { jsx as jsx19, jsxs as jsxs19 } from "react/jsx-runtime";
var SocialCheckInit = ({
  adminName = "Administrator",
  subjectName = "[Subject Name]"
}) => {
  return /* @__PURE__ */ jsxs19(WeCheckLayout_default, { previewText: `Ongoing Report for: ${subjectName}`, children: [
    /* @__PURE__ */ jsxs19(Heading18, { style: h118, children: [
      "Hi ",
      adminName,
      ","
    ] }),
    /* @__PURE__ */ jsx19(Text19, { style: { ...text18, margin: "24px 0 8px 0" }, children: "Ongoing Report for:" }),
    /* @__PURE__ */ jsx19(Heading18, { as: "h2", style: { ...h118, margin: "0 0 24px 0" }, children: subjectName }),
    /* @__PURE__ */ jsx19(Text19, { style: text18, children: "The report is currently being processed and is expected to be completed within 3 business days." }),
    /* @__PURE__ */ jsx19(Text19, { style: text18, children: "We will notify you via email as soon as it is ready." }),
    /* @__PURE__ */ jsxs19(Text19, { style: text18, children: [
      "If you have any questions, please reach out to ",
      /* @__PURE__ */ jsx19(Link8, { href: "mailto:info@wecheck.ai", style: { ...link5, color: "#333", textDecoration: "underline" }, children: "info@wecheck.ai" })
    ] }),
    /* @__PURE__ */ jsxs19(Text19, { style: text18, children: [
      "Best,",
      /* @__PURE__ */ jsx19("br", {}),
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
import {
  Button as Button14,
  Heading as Heading19,
  Section as Section17,
  Text as Text20
} from "@react-email/components";
import { jsx as jsx20, jsxs as jsxs20 } from "react/jsx-runtime";
var SocialCheckReady = ({
  username = "[User Name]",
  subjectName = "[Subject Name]",
  actionLink = "https://wecheck.com/report/view"
}) => {
  return /* @__PURE__ */ jsxs20(WeCheckLayout_default, { previewText: `Report for ${subjectName} is ready for your review`, children: [
    /* @__PURE__ */ jsx20(Heading19, { style: h119, children: "Report Ready" }),
    /* @__PURE__ */ jsxs20(Text20, { style: text19, children: [
      "Hi ",
      username,
      ","
    ] }),
    /* @__PURE__ */ jsxs20(Text20, { style: text19, children: [
      "The digital footprint report for ",
      /* @__PURE__ */ jsx20("strong", { children: subjectName }),
      " is now ready for your review."
    ] }),
    /* @__PURE__ */ jsx20(Section17, { style: btnContainer11, children: /* @__PURE__ */ jsx20(Button14, { style: button11, href: actionLink, children: "View Report" }) }),
    /* @__PURE__ */ jsxs20(Text20, { style: text19, children: [
      "Best,",
      /* @__PURE__ */ jsx20("br", {}),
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
export {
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
};
