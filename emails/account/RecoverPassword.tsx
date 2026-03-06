import {
    Button,
    Heading,
    Hr,
    Section,
    Text,
} from "@react-email/components";
import * as React from "react";
import WeCheckLayout from "../components/WeCheckLayout";

interface RecoverPasswordProps {
    username?: string;
    actionLink?: string;
}

export const RecoverPassword = ({
    username = "User",
    actionLink = "https://wecheck.com/account/reset-password",
}: RecoverPasswordProps) => {
    return (
        <WeCheckLayout previewText="Reset your WeCheck password">
            <Heading style={h1}>
                Password Reset Request
            </Heading>
            <Text style={text}>Hello {username},</Text>
            <Text style={text}>
                We received a request to reset the password for your WeCheck account. If you made this request, click the button below to choose a new password.
            </Text>
            <Section style={btnContainer}>
                <Button style={button} href={actionLink}>
                    Reset Password
                </Button>
            </Section>
            <Text style={text}>
                If you did not request a password reset, you can safely ignore this email. Your password will not change until you access the link above and create a new one.
            </Text>
            <Text style={footer}>
                This link will expire in 1 hour for security reasons.
            </Text>
        </WeCheckLayout>
    );
};

export default RecoverPassword;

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






