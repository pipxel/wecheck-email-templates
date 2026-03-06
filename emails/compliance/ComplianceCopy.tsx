import {
    Heading,
    Hr,
    Section,
    Text,
} from "@react-email/components";
import * as React from "react";
import WeCheckLayout from "../components/WeCheckLayout";

interface ComplianceCopyProps {
    username?: string;
    submissionDate?: string;
    projectName?: string;
}

export const ComplianceCopy = ({
    username = "User",
    submissionDate = "March 15, 2026",
    projectName = "Project Alpha",
}: ComplianceCopyProps) => {
    return (
        <WeCheckLayout previewText={`Copy of your compliance submission for ${projectName}`}>
            <Heading style={h1}>
                Compliance Submission Copy: <strong>{projectName}</strong>
            </Heading>
            <Text style={text}>Hello {username},</Text>
            <Text style={text}>
                This is a record of your compliance submission for the project <strong>{projectName}</strong>, submitted on <strong>{submissionDate}</strong>.
            </Text>
            <Section style={box}>
                <Text style={statusTitle}>Submission Status</Text>
                <Text style={statusValue}>PENDING REVIEW</Text>
            </Section>
            <Text style={text}>
                Our team will review your submission and notify you if any further action is required. We typically process submissions within 3-5 business days.
            </Text>
            <Text style={footer}>
                This is an automated notification. Please do not reply to this email.
            </Text>
        </WeCheckLayout>
    );
};

export default ComplianceCopy;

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

const statusTitle = {
    fontSize: "12px",
    textTransform: "uppercase" as const,
    color: "#666",
    margin: "0 0 8px 0",
};

const statusValue = {
    fontSize: "18px",
    fontWeight: "bold",
    color: "#333",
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





