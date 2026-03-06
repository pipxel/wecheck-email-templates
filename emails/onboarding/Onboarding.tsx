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
                Welcome to <strong>WeCheck</strong>
            </Heading>
            <Text style={text}>Hello {username},</Text>
            <Text style={text}>
                We're excited to help you streamline your compliance and verification workflows. To make the most of WeCheck, we've prepared a quick onboarding guide to get you up to speed.
            </Text>
            <Section style={btnContainer}>
                <Button style={button} href={actionLink}>
                    Start Onboarding
                </Button>
            </Section>
            <Text style={text}>
                In just a few minutes, you'll learn how to set up your first project, invite team members, and configure your automated checks.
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






