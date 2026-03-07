import {
    Button,
    Heading,
    Hr,
    Section,
    Text,
} from "@react-email/components";
import * as React from "react";
import WeCheckLayout from "../components/WeCheckLayout";

interface OnboardingProps {
    username?: string;
    actionLink?: string;
}

export const Onboarding = ({
    username = "User",
    actionLink = "https://wecheck.com/onboarding/start",
}: OnboardingProps) => {
    return (
        <WeCheckLayout previewText={`Welcome to WeCheck, ${username}! Let's get started.`}>
            <Heading style={h1}>
                Hi {username},
            </Heading>
            <Text style={text}>
                Welcome to WeCheck! We're thrilled to have you on board.
            </Text>
            <Text style={text}>
                We're here to help you seamlessly integrate background verification into your workflow. If you need any assistance getting started, just reply to this email.
            </Text>
            <Text style={text}>
                Best,<br />
                The WeCheck Team
            </Text>
        </WeCheckLayout>
    );
};

export default Onboarding;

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






