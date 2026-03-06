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

interface ComplianceRequiredProps {
    username?: string;
    projectName?: string;
    complianceDeadline?: string;
    actionLink?: string;
}

export const ComplianceRequired = ({
    username = "User",
    projectName = "Project Alpha",
    complianceDeadline = "April 15, 2026",
    actionLink = "https://wecheck.com/compliance",
}: ComplianceRequiredProps) => {
    return (
        <WeCheckLayout previewText={`Action Required: Compliance for ${projectName}`}>
            <Heading style={h1}>
                Compliance Required for <strong>{projectName}</strong>
            </Heading>
            <Text style={text}>Hello {username},</Text>
            <Text style={text}>
                This is a notification that a new compliance check is required for your project <strong>{projectName}</strong>.
                To maintain your status and ensure everything is up to date, please complete the required documentation by <strong>{complianceDeadline}</strong>.
            </Text>
            <Section style={btnContainer}>
                <Button style={button} href={actionLink}>
                    Complete Compliance
                </Button>
            </Section>
            <Text style={text}>
                If you have already submitted your documents, please disregard this email.
            </Text>
            <Text style={footer}>
                If you have questions, please reach out to <Link href="mailto:support@wecheck.com" style={link}>support@wecheck.com</Link>.
            </Text>
        </WeCheckLayout>
    );
};

export default ComplianceRequired;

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

const link = {
    color: "#067df7",
    textDecoration: "none",
};

const footer = {
    marginTop: "32px",
    color: "#666666",
    fontSize: "12px",
    lineHeight: "24px",
};






