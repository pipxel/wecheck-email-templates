import {
    Button,
    Heading,
    Section,
    Text,
} from "@react-email/components";
import * as React from "react";
import WeCheckLayout from "../components/WeCheckLayout";

interface ReportCompliancePendingProps {
    username?: string;
    actionLink?: string;
}

export const ReportCompliancePending = ({
    username = "User",
    actionLink = "https://wecheck.com/compliance",
}: ReportCompliancePendingProps) => {
    return (
        <WeCheckLayout previewText={`Action Required: Pending documents to sign`}>
            <Heading style={h1}>
                Compliance Pending
            </Heading>
            <Text style={text}>
                Hi {username},
            </Text>
            <Text style={text}>
                We noticed that you still have pending documents to sign. We need these documents fully authorized before we can finalize your report.
            </Text>
            <Text style={text}>
                Please click the button below to review and sign the required paperwork so we can proceed without delay.
            </Text>
            <Section style={btnContainer}>
                <Button style={button} href={actionLink}>
                    Sign Pending Documents
                </Button>
            </Section>
            <Text style={text}>
                Best,<br />
                The WeCheck Team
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
