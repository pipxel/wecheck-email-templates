import {
    Button,
    Heading,
    Hr,
    Section,
    Text,
} from "@react-email/components";
import * as React from "react";
import WeCheckLayout from "../components/WeCheckLayout";

interface ContactOwnerProps {
    ownerName?: string;
    senderName?: string;
    senderEmail?: string;
    message?: string;
    actionLink?: string;
}

export const ContactOwner = ({
    ownerName = "Owner",
    senderName = "Jane Doe",
    senderEmail = "jane@example.com",
    message = "I have a question about the recent compliance report for Project Alpha.",
    actionLink = "https://wecheck.com/messages/inbox",
}: ContactOwnerProps) => {
    return (
        <WeCheckLayout previewText={`New message from ${senderName} regarding your project`}>
            <Heading style={h1}>
                New Message for Project Owner
            </Heading>
            <Text style={text}>Hello {ownerName},</Text>
            <Text style={text}>
                You have received a new message from <strong>{senderName}</strong> ({senderEmail}) regarding one of your managed projects.
            </Text>
            <Section style={quoteBox}>
                <Text style={quoteText}>"{message}"</Text>
            </Section>
            <Section style={btnContainer}>
                <Button style={button} href={actionLink}>
                    Reply to Message
                </Button>
            </Section>
            <Text style={text}>
                You can also view this message and your conversation history in the WeCheck dashboard.
            </Text>
            <Text style={footer}>
                Sent via WeCheck Internal Messaging
            </Text>
        </WeCheckLayout>
    );
};

export default ContactOwner;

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
    borderLeft: "4px solid #eaeaea",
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






