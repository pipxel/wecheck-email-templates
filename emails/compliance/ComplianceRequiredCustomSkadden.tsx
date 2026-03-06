import {
    Button,
    Heading,
    Hr,
    Section,
    Text,
} from "@react-email/components";
import * as React from "react";
import WeCheckLayout from "../components/WeCheckLayout";

interface ComplianceRequiredCustomSkaddenProps {
    username?: string;
    projectName?: string;
    skaddenRequirement?: string;
    actionLink?: string;
}

export const ComplianceRequiredCustomSkadden = ({
    username = "Partner",
    projectName = "Global M&A",
    skaddenRequirement = "Section 4(a) Certification",
    actionLink = "https://wecheck.com/compliance/skadden",
}: ComplianceRequiredCustomSkaddenProps) => {
    return (
        <WeCheckLayout previewText={`Skadden Compliance Required: ${projectName}`}>
            <Heading style={h1}>
                Skadden Compliance Required
            </Heading>
            <Text style={text}>Dear {username},</Text>
            <Text style={text}>
                This is a tailored notification regarding specific compliance requirements for your project <strong>{projectName}</strong>.
                As part of the Skadden partnership oversight, you are required to complete the <strong>{skaddenRequirement}</strong>.
            </Text>
            <Section style={btnContainer}>
                <Button style={button} href={actionLink}>
                    Complete Skadden Compliance
                </Button>
            </Section>
            <Text style={text}>
                Please ensure this is addressed promptly to avoid any administrative delays in your project reporting.
            </Text>
            <Text style={footer}>
                On behalf of Skadden.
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






