import {
    Heading,
    Hr,
    Link,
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
                Hi {username},
            </Heading>
            <Text style={text}>
                Please find your signed WeCheck consent form attached to this email.
            </Text>
            <Text style={text}>
                If you have any questions or need further assistance, please contact us at <Link href="mailto:info@wecheck.ai" style={link}>info@wecheck.ai</Link>.
            </Text>
            <Text style={text}>
                Best,<br />
                The WeCheck Team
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





