import {
    Heading,
    Text,
} from "@react-email/components";
import * as React from "react";
import WeCheckLayout from "../components/WeCheckLayout";

interface ReportCopyProps {
    username?: string;
}

export const ReportCopy = ({
    username = "User",
}: ReportCopyProps) => {
    return (
        <WeCheckLayout previewText={`Your requested report copy is attached`}>
            <Heading style={h1}>
                Report Copy Attached
            </Heading>
            <Text style={text}>
                Hi {username},
            </Text>
            <Text style={text}>
                As you requested when providing your consent, a copy of your digital footprint report is now available.
            </Text>
            <Text style={text}>
                Please find the requested report attached to this email for your records.
            </Text>
            <Text style={text}>
                Best,<br />
                The WeCheck Team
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
