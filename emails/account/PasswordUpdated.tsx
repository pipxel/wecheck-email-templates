import {
    Heading,
    Hr,
    Section,
    Text,
} from "@react-email/components";
import * as React from "react";
import WeCheckLayout from "../components/WeCheckLayout";

interface PasswordUpdatedProps {
    username?: string;
    updateTime?: string;
}

export const PasswordUpdated = ({
    username = "User",
    updateTime = "March 6, 2026, 12:45 PM",
}: PasswordUpdatedProps) => {
    return (
        <WeCheckLayout previewText="Your WeCheck password was updated successfully">
            <Heading style={h1}>
                Password Updated
            </Heading>
            <Text style={text}>Hello {username},</Text>
            <Text style={text}>
                The password for your WeCheck account was successfully updated on <strong>{updateTime}</strong>.
            </Text>
            <Section style={box}>
                <Text style={infoText}>
                    If you performed this action, no further steps are required.
                </Text>
            </Section>
            <Text style={text}>
                <strong>Didn't make this change?</strong> If you did not update your password, your account may have been compromised. Please contact our security team immediately at <strong>security@wecheck.com</strong>.
            </Text>
            <Text style={footer}>
                This is an automated security notification. If you have questions, please contact our security team at security@wecheck.com.
            </Text>
        </WeCheckLayout>
    );
};

export default PasswordUpdated;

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

const box = {
    padding: "20px",
    backgroundColor: "#f9f9f9",
    borderRadius: "4px",
    margin: "24px 0",
};

const infoText = {
    fontSize: "14px",
    color: "#666",
    margin: "0",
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



