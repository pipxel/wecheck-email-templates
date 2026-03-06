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

interface PublicContactOwnerProps {
    ownerName?: string;
    senderName?: string;
    projectUrl?: string;
    message?: string;
    actionLink?: string;
}

export const PublicContactOwner = ({
    ownerName = "Owner",
    senderName = "Anonymous User",
    projectUrl = "https://wecheck.com/p/project-alpha",
    message = "Hello, I noticed your project is public and I have a question about your compliance standards.",
    actionLink = "https://wecheck.com/messages/public-inbox",
}: PublicContactOwnerProps) => {
    return (
        <WeCheckLayout previewText={`Public Inquiry: New message regarding ${projectUrl}`}>
            <Heading style={h1}>
                Public Inquiry Received
            </Heading>
            <Text style={text}>Hello {ownerName},</Text>
            <Text style={text}>
                A visitor (<strong>{senderName}</strong>) has sent you a message through your public project profile at <Link href={projectUrl}>{projectUrl}</Link>.
            </Text>
            <Section style={quoteBox}>
                <Text style={quoteText}>"{message}"</Text>
            </Section>
            <Section style={btnContainer}>
                <Button style={button} href={actionLink}>
                    Review Inquiry
                </Button>
            </Section>
            <Text style={text}>
                Public inquiries are a great way to engage with the community and show your commitment to transparent compliance.
            </Text>
            <Text style={footer}>
                Privacy Notice: Your personal email has not been shared with the sender.
            </Text>
        </WeCheckLayout>
    );
};

export default PublicContactOwner;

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

const quoteBox = {
    padding: "24px",
    backgroundColor: "#f9f9f9",
    borderLeft: "4px solid #067df7",
    margin: "24px 0",
};

const quoteText = {
    fontSize: "14px",
    fontStyle: "italic",
    color: "#555",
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






