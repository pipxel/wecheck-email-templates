import {
    Button,
    Heading,
    Hr,
    Section,
    Text,
} from "@react-email/components";
import * as React from "react";
import WeCheckLayout from "../components/WeCheckLayout";

interface VerifyEmailProps {
    username?: string;
    verificationCode?: string;
    actionLink?: string;
}

export const VerifyEmail = ({
    username = "there",
    verificationCode = "123456",
    actionLink = "https://wecheck.com/verify",
}: VerifyEmailProps) => {
    return (
        <WeCheckLayout previewText="Welcome to WeCheck! Please verify your email.">
            <Heading style={h1}>
                Verify your email
            </Heading>
            <Text style={text}>Hello {username},</Text>
            <Text style={text}>
                Thanks for signing up for WeCheck! To get started, please use the verification code below or click the button to verify your email address.
            </Text>
            <Section style={codeContainer}>
                <Text style={codeText}>{verificationCode}</Text>
            </Section>
            <Section style={btnContainer}>
                <Button style={button} href={actionLink}>
                    Verify Email
                </Button>
            </Section>
            <Text style={text}>
                If you didn't create an account, you can safely ignore this email.
            </Text>
            
        </WeCheckLayout>
    );
};

export default VerifyEmail;

const h1 = {
    color: "#333",
    fontSize: "24px",
    fontWeight: "normal",
    textAlign: "left" as const,
    margin: "30px 0",
};

const text = {
    color: "#333",
    fontSize: "14px",
    lineHeight: "24px",
};

const codeContainer = {
    margin: "32px 0",
    textAlign: "left" as const,
    backgroundColor: "#f4f4f4",
    borderRadius: "4px",
    padding: "12px",
};

const codeText = {
    fontSize: "36px",
    fontWeight: "bold",
    letterSpacing: "8px",
    color: "#000",
    margin: "0",
};

const btnContainer = {
    textAlign: "left" as const,
    margin: "32px 0",
};

const button = {
    backgroundColor: "#000000",
    borderRadius: "8px",
    color: "#fff",
    fontSize: "12px",
    fontWeight: "500",
    textDecoration: "none",
    textAlign: "center" as const,
    display: "inline-block",
    padding: "12px 20px",
    lineHeight: "100%",
};

const hr = {
    borderColor: "#eaeaea",
    margin: "20px 0",
};

const footer = {
    marginTop: "32px",
    color: "#666666",
    fontSize: "12px",
    lineHeight: "24px",
};






