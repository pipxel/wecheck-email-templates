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
            <Text style={text}>Hi {username},</Text>
            <Text style={text}>
                Your WeCheck password was successfully updated. If you did not make this change, please contact our support team immediately to secure your account.
            </Text>
            <Text style={text}>
                Best,<br />
                The WeCheck Team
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



