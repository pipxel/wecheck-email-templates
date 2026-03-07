import {
    Heading,
    Text,
} from "@react-email/components";
import * as React from "react";
import WeCheckLayout from "../components/WeCheckLayout";

interface OwnerComplianceReminderProps {
    ownerName?: string;
    subjectName?: string;
    projectName?: string;
    daysElapsed?: number;
}

export const OwnerComplianceReminder = ({
    ownerName = "User",
    subjectName = "John Doe",
    projectName = "Main Repository",
    daysElapsed = 3,
}: OwnerComplianceReminderProps) => {
    return (
        <WeCheckLayout previewText={`Notice: Consent Reminder Sent to ${subjectName}`}>
            <Heading style={h1}>
                Consent Reminder Sent to<br />
                {subjectName}
            </Heading>
            <Text style={text}>Hi {ownerName},</Text>
            <Text style={text}>
                This is a notification that we have sent a follow-up reminder to <strong>{subjectName}</strong> regarding their required digital footprint consent.
            </Text>
            <Text style={text}>
                It has been <strong>{daysElapsed} days</strong> since the initial consent request was sent, and they have not yet reviewed or signed the required form. We will continue to monitor this and notify you once they complete the process.
            </Text>
            <Text style={text}>
                Keeping these checks up to date is essential for maintaining your organization's compliance health.
            </Text>
            <Text style={text}>
                Best,<br />
                The WeCheck Team
            </Text>
            <Text style={footer}>
                You are receiving this as a designated contact in WeCheck.
            </Text>
        </WeCheckLayout>
    );
};

export default OwnerComplianceReminder;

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

const footer = {
    marginTop: "32px",
    color: "#666666",
    fontSize: "12px",
    lineHeight: "24px",
};
