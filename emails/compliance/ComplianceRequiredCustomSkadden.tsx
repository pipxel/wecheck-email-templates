import {
    Button,
    Heading,
    Section,
    Text,
} from "@react-email/components";
import * as React from "react";
import WeCheckLayout from "../components/WeCheckLayout";

interface ComplianceRequiredCustomSkaddenProps {
    username?: string;
    searchType?: string;
    actionLink?: string;
}

export const ComplianceRequiredCustomSkadden = ({
    username = "[Subject Name]",
    searchType = "Adverse Media Search",
    actionLink = "https://wecheck.com/compliance/skadden",
}: ComplianceRequiredCustomSkaddenProps) => {
    return (
        <WeCheckLayout previewText={`Action Required: ${searchType} Consent`}>
            <Heading style={h1}>
                Hi {username},
            </Heading>
            <Text style={text}>
                Report Being Prepared For:
            </Text>
            <Heading as="h2" style={h2}>
                {searchType}
            </Heading>
            <Text style={text}>
                Skadden, Arps, Meagher and Flom LLP (“Skadden” or “Firm”) has partnered with WeCheck, Inc. (“WeCheck”) to perform social media and other media searches as part of the firm's digital footprint process. Your consent is required before WeCheck can prepare a report.
            </Text>
            <Text style={text}>
                Please click the link below to review the relevant disclosures and provide your consent.
            </Text>
            <Section style={btnContainer}>
                <Button style={button} href={actionLink}>
                    Disclosures and Consent
                </Button>
            </Section>
            <Text style={text}>
                Best,<br />
                The WeCheck Team
            </Text>
        </WeCheckLayout>
    );
};

export default ComplianceRequiredCustomSkadden;

const h1 = {
    color: "#333",
    fontSize: "24px",
    fontWeight: "normal",
    textAlign: "left" as const,
    margin: "30px 0 16px",
};

const h2 = {
    color: "#333",
    fontSize: "20px",
    fontWeight: "normal",
    textAlign: "left" as const,
    margin: "16px 0",
};

const text = {
    color: "#555",
    fontSize: "14px",
    lineHeight: "24px",
    margin: "16px 0",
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
