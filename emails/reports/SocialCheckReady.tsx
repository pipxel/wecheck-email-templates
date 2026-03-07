import {
    Button,
    Heading,
    Hr,
    Section,
    Text,
} from "@react-email/components";
import * as React from "react";
import WeCheckLayout from "../components/WeCheckLayout";

interface SocialCheckReadyProps {
    username?: string;
    subjectName?: string;
    actionLink?: string;
}

export const SocialCheckReady = ({
    username = "[User Name]",
    subjectName = "[Subject Name]",
    actionLink = "https://wecheck.com/report/view",
}: SocialCheckReadyProps) => {
    return (
        <WeCheckLayout previewText={`Report for ${subjectName} is ready for your review`}>
            <Heading style={h1}>
                Report Ready
            </Heading>
            <Text style={text}>Hi {username},</Text>
            <Text style={text}>
                The digital footprint report for <strong>{subjectName}</strong> is now ready for your review.
            </Text>
            <Section style={btnContainer}>
                <Button style={button} href={actionLink}>
                    View Report
                </Button>
            </Section>
            <Text style={text}>
                Best,<br />
                The WeCheck Team
            </Text>
        </WeCheckLayout>
    );
};

export default SocialCheckReady;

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






