import {
    Button,
    Heading,
    Hr,
    Section,
    Text,
} from "@react-email/components";
import * as React from "react";
import WeCheckLayout from "../components/WeCheckLayout";

interface OwnerComplianceReminderProps {
    ownerName?: string;
    projectName?: string;
    pendingChecks?: number;
    actionLink?: string;
}

export const OwnerComplianceReminder = ({
    ownerName = "Project Owner",
    projectName = "Main Repository",
    pendingChecks = 5,
    actionLink = "https://wecheck.com/owner/compliance",
}: OwnerComplianceReminderProps) => {
    return (
        <WeCheckLayout previewText={`Owner Notice: ${pendingChecks} pending compliance checks for ${projectName}`}>
            <Heading style={h1}>
                Pending Compliance Actions for <strong>{projectName}</strong>
            </Heading>
            <Text style={text}>Hello {ownerName},</Text>
            <Text style={text}>
                As the owner of <strong>{projectName}</strong>, this is a notice that there are currently <strong>{pendingChecks} pending compliance sessions</strong> that require your review or your team's attention.
            </Text>
            <Section style={btnContainer}>
                <Button style={button} href={actionLink}>
                    Review Pending Compliance
                </Button>
            </Section>
            <Text style={text}>
                Keeping these checks up to date is essential for the overall compliance healthy of your organization.
            </Text>
            <Text style={footer}>
                You are receiving this as the designated owner of the project in WeCheck.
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






