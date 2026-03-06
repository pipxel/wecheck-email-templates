import {
    Button,
    Heading,
    Hr,
    Section,
    Text,
} from "@react-email/components";
import * as React from "react";
import WeCheckLayout from "../components/WeCheckLayout";

interface SocialCheckReadyProps {
    username?: string;
    sourcePlatform?: string;
    actionLink?: string;
}

export const SocialCheckReady = ({
    username = "User",
    sourcePlatform = "LinkedIn",
    actionLink = "https://wecheck.com/social/results",
}: SocialCheckReadyProps) => {
    return (
        <WeCheckLayout previewText={`Social Verification Results Ready: ${sourcePlatform}`}>
            <Heading style={h1}>
                Social Check Results Ready
            </Heading>
            <Text style={text}>Hello {username},</Text>
            <Text style={text}>
                Good news! The background verification check for your <strong>{sourcePlatform}</strong> profile has been completed.
            </Text>
            <Section style={btnContainer}>
                <Button style={button} href={actionLink}>
                    View Verification Results
                </Button>
            </Section>
            <Text style={text}>
                You can now review the findings and attach them to your active compliance sessions.
            </Text>
            <Text style={footer}>
                Thank you for keeping your profile verified with WeCheck.
            </Text>
        </WeCheckLayout>
    );
};

export default SocialCheckReady;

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






