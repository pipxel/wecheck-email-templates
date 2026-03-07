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
                Hi {username},
            </Heading>
            <Text style={text}>
                WeCheck has received a request to perform a digital footprint report on your behalf. To proceed safely and securely, your consent is required under the Fair Credit Reporting Act (FCRA).
            </Text>
            <Text style={text}>
                Please click the button below to review and sign the consent form. This step is necessary to finalize your report.
            </Text>
            <Section style={btnContainer}>
                <Button style={button} href={actionLink}>
                    Sign the Documents
                </Button>
            </Section>
            <Text style={text}>
                If you have any questions regarding this process, please contact us at <Link href="mailto:info@wecheck.ai" style={link}>info@wecheck.ai</Link>.
            </Text>
            <Text style={text}>
                Best,<br />
                The WeCheck Team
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






