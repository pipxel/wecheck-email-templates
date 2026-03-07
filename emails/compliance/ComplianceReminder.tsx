import {
    Button,
    Heading,
    Hr,
    Section,
    Text,
} from "@react-email/components";
import * as React from "react";
import WeCheckLayout from "../components/WeCheckLayout";

interface ComplianceReminderProps {
    username?: string;
    daysRemaining?: number;
    actionLink?: string;
}

export const ComplianceReminder = ({
    username = "User",
    daysRemaining = 3,
    actionLink = "https://wecheck.com/compliance",
}: ComplianceReminderProps) => {
    return (
        <WeCheckLayout previewText={`Reminder: ${daysRemaining} days left to provide consent`}>
            <Heading style={h1}>
                Action Required: Consent Form Reminder
            </Heading>
            <Text style={text}>Hi {username},</Text>
            <Text style={text}>
                This is a friendly reminder that you have <strong>{daysRemaining} days left</strong> to review and sign the required FCRA consent form for your digital footprint report.
            </Text>
            <Section style={btnContainer}>
                <Button style={button} href={actionLink}>
                    Sign the Documents
                </Button>
            </Section>
            <Text style={text}>
                Your prompt attention is necessary to finalize this process securely.
            </Text>
            <Text style={text}>
                Best,<br />
                The WeCheck Team
            </Text>
        </WeCheckLayout>
    );
};

export default ComplianceReminder;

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






