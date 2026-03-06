import {
    Button,
    Heading,
    Hr,
    Link,
    Section,
    Text,
} from "@react-email/components";
import * as React from "react";
import WeCheckLayout from "../components/WeCheckLayout";

interface OnboardingOwnerProps {
    ownerName?: string;
    organizationName?: string;
    actionLink?: string;
}

export const OnboardingOwner = ({
    ownerName = "Admin",
    organizationName = "Acme Corp",
    actionLink = "https://wecheck.com/onboarding/owner",
}: OnboardingOwnerProps) => {
    return (
        <WeCheckLayout previewText={`Admin Setup: Welcome to WeCheck for ${organizationName}`}>
            <Heading style={h1}>
                Setup <strong>{organizationName}</strong> on WeCheck
            </Heading>
            <Text style={text}>Hello {ownerName},</Text>
            <Text style={text}>
                You've been designated as the primary administrator for <strong>{organizationName}</strong> on WeCheck.
                Your first step is to configure your organization's global settings and security policies.
            </Text>
            <Section style={btnContainer}>
                <Button style={button} href={actionLink}>
                    Complete Admin Setup
                </Button>
            </Section>
            <Text style={text}>
                This setup ensures that all your team members follow the correct compliance protocols from day one.
            </Text>
            <Text style={footer}>
                Questions about organization setup? Contact <Link href="mailto:admin-support@wecheck.com" style={link}>admin-support@wecheck.com</Link>.
            </Text>
        </WeCheckLayout>
    );
};

export default OnboardingOwner;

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

const link = {
    color: "#067df7",
    textDecoration: "none",
};

const footer = {
    marginTop: "32px",
    color: "#666666",
    fontSize: "12px",
    lineHeight: "24px",
};






