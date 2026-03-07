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

interface ContactOwnerProps {
    senderName?: string;
    message?: string;
    organization?: string;
    phone?: string;
    email?: string;
}

export const ContactOwner = ({
    senderName = "[User Name]",
    message = "[User's Message]",
    organization = "[Organization]",
    phone = "[Phone]",
    email = "[Email]",
}: ContactOwnerProps) => {
    return (
        <WeCheckLayout previewText={`New incoming message from ${senderName}`}>
            <Heading style={h1}>
                New incoming message from<br />
                {senderName}
            </Heading>
            <Text style={text}>
                {message}
            </Text>

            <Section style={detailsContainer}>
                <Text style={detailLabel}>Organization</Text>
                <Text style={detailValue}>{organization}</Text>
                <Hr style={subHdivider} />

                <Text style={detailLabel}>Phone Number</Text>
                <Text style={detailValue}>{phone}</Text>
                <Hr style={subHdivider} />

                <Text style={detailLabel}>Email</Text>
                <Text style={detailValue}><Link href={`mailto:${email}`} style={link}>{email}</Link></Text>
                <Hr style={subHdivider} />
            </Section>

            <Section style={btnContainer}>
                <Button style={button} href={`mailto:${email}`}>
                    Reply to {senderName}
                </Button>
            </Section>
        </WeCheckLayout>
    );
};

export default ContactOwner;

const h1 = {
    color: "#333",
    fontSize: "24px",
    fontWeight: "normal",
    textAlign: "left" as const,
    margin: "30px 0 16px",
};

const text = {
    color: "#333",
    fontSize: "14px",
    lineHeight: "24px",
    marginBottom: "32px",
};

const detailsContainer = {
    margin: "24px 0",
};

const detailLabel = {
    color: "#333",
    fontSize: "18px",
    fontWeight: "normal",
    margin: "16px 0 4px",
};

const detailValue = {
    fontSize: "14px",
    color: "#555",
    margin: "0 0 16px 0",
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

const subHdivider = {
    borderColor: "#eaeaea",
    margin: "16px 0",
};

const link = {
    color: "#067df7",
    textDecoration: "none",
};
