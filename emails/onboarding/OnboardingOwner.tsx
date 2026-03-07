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

interface OnboardingOwnerProps {
    customerName?: string;
    customerLastName?: string;
    customerEmail?: string;
    customerPhone?: string;
    companyName?: string;
    companyAddress?: string;
    estimatedReports?: string;
    comment?: string;
}

export const OnboardingOwner = ({
    customerName = "[Name]",
    customerLastName = "[Last Name]",
    customerEmail = "[Work Email]",
    customerPhone = "[Phone]",
    companyName = "[Company Name]",
    companyAddress = "[Company Address]",
    estimatedReports = "[Number of annual estimated reports]",
    comment = "[Comment]",
}: OnboardingOwnerProps) => {
    return (
        <WeCheckLayout previewText={`New Potential Customer Data: ${customerName} ${customerLastName}`}>
            <Heading style={h1}>
                New Customer Registration
            </Heading>
            <Text style={text}>Hi Team,</Text>
            <Text style={{ ...text, marginBottom: "32px" }}>
                A new potential customer has joined WeCheck. Here are their details:
            </Text>

            <Heading as="h2" style={h2}>Name</Heading>
            <Text style={text}>{customerName}</Text>
            <Hr style={hr} />

            <Heading as="h2" style={h2}>Last Name</Heading>
            <Text style={text}>{customerLastName}</Text>
            <Hr style={hr} />

            <Heading as="h2" style={h2}>Work Email</Heading>
            <Text style={text}>{customerEmail}</Text>
            <Hr style={hr} />

            <Heading as="h2" style={h2}>Phone Number</Heading>
            <Text style={text}>{customerPhone}</Text>
            <Hr style={hr} />

            <Heading as="h2" style={h2}>Company Name</Heading>
            <Text style={text}>{companyName}</Text>
            <Hr style={hr} />

            <Heading as="h2" style={h2}>Company Address</Heading>
            <Text style={text}>{companyAddress}</Text>
            <Hr style={hr} />

            <Heading as="h2" style={h2}>Number of annual estimated reports</Heading>
            <Text style={text}>{estimatedReports}</Text>
            <Hr style={hr} />

            <Heading as="h2" style={h2}>Comment</Heading>
            <Text style={text}>{comment}</Text>
            <Hr style={hr} />

            <Text style={text}>
                Please review their profile and reach out promptly to guide them through our sales process.
            </Text>
            <Text style={text}>
                Best,<br />
                The WeCheck Team
            </Text>
        </WeCheckLayout>
    );
};

export default OnboardingOwner;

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
    margin: "24px 0 8px",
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






