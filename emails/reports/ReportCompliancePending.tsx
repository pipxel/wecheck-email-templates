import {
    Button,
    Heading,
    Hr,
    Section,
    Text,
} from "@react-email/components";
import * as React from "react";
import WeCheckLayout from "../components/WeCheckLayout";

interface ReportCompliancePendingProps {
    adminName?: string;
    pendingCount?: number;
    reportDate?: string;
    actionLink?: string;
}

export const ReportCompliancePending = ({
    adminName = "Administrator",
    pendingCount = 12,
    reportDate = "March 2026",
    actionLink = "https://wecheck.com/reports/compliance",
}: ReportCompliancePendingProps) => {
    return (
        <WeCheckLayout previewText={`Compliance Report: ${pendingCount} items pending for ${reportDate}`}>
            <Heading style={h1}>
                Compliance Status Report: <strong>{reportDate}</strong>
            </Heading>
            <Text style={text}>Hello {adminName},</Text>
            <Text style={text}>
                This is your summary report of pending compliance items for the current period. There are currently <strong>{pendingCount} projects</strong> with outstanding documentation or review requirements.
            </Text>
            <Section style={btnContainer}>
                <Button style={button} href={actionLink}>
                    View Full Report
                </Button>
            </Section>
            <Text style={text}>
                Regularly reviewing these items ensures your organization remains within established security and regulatory guidelines.
            </Text>
            <Text style={footer}>
                Automated Compliance Reporting &bull; WeCheck Enterprise
            </Text>
        </WeCheckLayout>
    );
};

export default ReportCompliancePending;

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






