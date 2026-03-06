import {
    Button,
    Heading,
    Hr,
    Section,
    Text,
} from "@react-email/components";
import * as React from "react";
import WeCheckLayout from "../components/WeCheckLayout";

interface ReportCopyProps {
    username?: string;
    reportName?: string;
    generatedDate?: string;
    actionLink?: string;
}

export const ReportCopy = ({
    username = "User",
    reportName = "Annual Infrastructure Audit",
    generatedDate = "March 6, 2026",
    actionLink = "https://wecheck.com/reports/download/copy",
}: ReportCopyProps) => {
    return (
        <WeCheckLayout previewText={`Your requested report copy: ${reportName}`}>
            <Heading style={h1}>
                Report Copy: <strong>{reportName}</strong>
            </Heading>
            <Text style={text}>Hello {username},</Text>
            <Text style={text}>
                As requested, here is a digital copy of the <strong>{reportName}</strong> generated on <strong>{generatedDate}</strong>.
            </Text>
            <Section style={btnContainer}>
                <Button style={button} href={actionLink}>
                    Download Report (PDF)
                </Button>
            </Section>
            <Text style={text}>
                This report contains sensitive organization data. Please ensure it is stored securely and handled according to your internal data policies.
            </Text>
            <Text style={footer}>
                WeCheck Data Privacy Team
            </Text>
        </WeCheckLayout>
    );
};

export default ReportCopy;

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






