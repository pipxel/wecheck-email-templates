import {
    Button,
    Heading,
    Hr,
    Section,
    Text,
} from "@react-email/components";
import * as React from "react";
import WeCheckLayout from "../components/WeCheckLayout";

interface SocialCheckInitProps {
    username?: string;
    sourcePlatform?: string;
    status?: string;
}

export const SocialCheckInit = ({
    username = "User",
    sourcePlatform = "LinkedIn",
    status = "INITIALIZING",
}: SocialCheckInitProps) => {
    return (
        <WeCheckLayout previewText={`Social Verification Started: ${sourcePlatform}`}>
            <Heading style={h1}>
                Social Check Initialized
            </Heading>
            <Text style={text}>Hello {username},</Text>
            <Text style={text}>
                We have started the background verification check for your <strong>{sourcePlatform}</strong> profile as part of your overall compliance assessment.
            </Text>
            <Section style={box}>
                <Text style={statusLabel}>Current Status</Text>
                <Text style={statusValue}>{status}</Text>
            </Section>
            <Text style={text}>
                This process is automated and typically takes between 12-24 hours to complete. We will notify you as soon as the results are ready for your review.
            </Text>
            <Text style={footer}>
                WeCheck Social Verification Engine &bull; Automated System Notice
            </Text>
        </WeCheckLayout>
    );
};

export default SocialCheckInit;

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
    padding: "24px",
    backgroundColor: "#f9f9f9",
    borderRadius: "4px",
    textAlign: "left" as const,
    margin: "24px 0",
};

const statusLabel = {
    fontSize: "12px",
    color: "#666",
    textTransform: "uppercase" as const,
    margin: "0 0 4px 0",
};

const statusValue = {
    fontSize: "18px",
    fontWeight: "bold",
    color: "#1a1a1a",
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





