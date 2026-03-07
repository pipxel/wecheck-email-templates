import {
    Heading,
    Link,
    Text,
} from "@react-email/components";
import * as React from "react";
import WeCheckLayout from "../components/WeCheckLayout";

interface SocialCheckInitProps {
    adminName?: string;
    subjectName?: string;
}

export const SocialCheckInit = ({
    adminName = "Administrator",
    subjectName = "[Subject Name]",
}: SocialCheckInitProps) => {
    return (
        <WeCheckLayout previewText={`Ongoing Report for: ${subjectName}`}>
            <Heading style={h1}>
                Hi {adminName},
            </Heading>
            <Text style={{ ...text, margin: "24px 0 8px 0" }}>
                Ongoing Report for:
            </Text>
            <Heading as="h2" style={{ ...h1, margin: "0 0 24px 0" }}>
                {subjectName}
            </Heading>
            <Text style={text}>
                The report is currently being processed and is expected to be completed within 3 business days.
            </Text>
            <Text style={text}>
                We will notify you via email as soon as it is ready.
            </Text>
            <Text style={text}>
                If you have any questions, please reach out to <Link href="mailto:info@wecheck.ai" style={{ ...link, color: "#333", textDecoration: "underline" }}>info@wecheck.ai</Link>
            </Text>
            <Text style={text}>
                Best,<br />
                The WeCheck Team
            </Text>
        </WeCheckLayout>
    );
};

export default SocialCheckInit;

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

const link = {
    color: "#067df7",
    textDecoration: "none",
};
