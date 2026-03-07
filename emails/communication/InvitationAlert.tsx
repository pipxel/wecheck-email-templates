import {
    Button,
    Heading,
    Hr,
    Section,
    Text,
} from "@react-email/components";
import * as React from "react";
import WeCheckLayout from "../components/WeCheckLayout";

interface InvitationAlertProps {
    recipientName?: string;
    senderName?: string;
    teamName?: string;
    expirationDate?: string;
    actionLink?: string;
}

export const InvitationAlert = ({
    recipientName = "User",
    senderName = "John Smith",
    teamName = "Security Ops",
    expirationDate = "March 10, 2026",
    actionLink = "https://wecheck.com/invite/accept-alert",
}: InvitationAlertProps) => {
    return (
        <WeCheckLayout previewText={`Urgent: Your invitation to ${teamName} expires soon`}>
            <Heading style={h1}>
                Invitation Expiring Soon
            </Heading>
            <Text style={text}>Hi {recipientName},</Text>
            <Text style={text}>
                This is a final reminder that your invitation from <strong>{senderName}</strong> to join the <strong>{teamName}</strong> team expires on <strong>{expirationDate}</strong>.
            </Text>
            <Section style={btnContainer}>
                <Button style={button} href={actionLink}>
                    Join the Team Now
                </Button>
            </Section>
            <Text style={text}>
                If this invite expires, you will need to request a new one from your administrator.
            </Text>
            <Text style={text}>
                Best,<br />
                The WeCheck Team
            </Text>
        </WeCheckLayout>
    );
};

export default InvitationAlert;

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






