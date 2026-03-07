import {
    Button,
    Heading,
    Hr,
    Section,
    Text,
    Img,
} from "@react-email/components";
import * as React from "react";
import WeCheckLayout from "../components/WeCheckLayout";

interface HappyHolidaysProps {
    username?: string;
    year?: number;
}

export const HappyHolidays = ({
    username = "there",
    year = new Date().getFullYear(),
}: HappyHolidaysProps) => {
    return (
        <WeCheckLayout previewText={`Warm Wishes for the Holidays from WeCheck!`}>
            <Section style={container}>
                <Heading style={h1}>Happy Holidays from WeCheck AI</Heading>
                <Text style={text}>
                    Thank you for your <strong>trust and partnership</strong> — we're honored to be part of <strong>your journey.</strong> <strong>Wishing you</strong> and your loved ones a joyful <strong>holiday season</strong> and a prosperous <strong>new year!</strong> Here's to achieving <strong>even greater success</strong> together in <strong>{year}!</strong>
                </Text>
                <Text style={signature}>
                    Best,<br />
                    The WeCheck Team
                </Text>
            </Section>

        </WeCheckLayout>
    );
};

export default HappyHolidays;

const h1 = {
    color: "#1a1a1a",
    fontSize: "28px",
    fontWeight: "bold",
    textAlign: "left" as const,
    margin: "40px 0 20px",
};

const container = {
    padding: "0 20px",
};

const text = {
    color: "#444",
    fontSize: "16px",
    lineHeight: "26px",
    textAlign: "left" as const,
    margin: "16px 0",
};

const divider = {
    textAlign: "left" as const,
    margin: "32px 0",
};

const sparkle = {
    fontSize: "20px",
    color: "#888",
};

const signature = {
    color: "#1a1a1a",
    fontSize: "16px",
    fontWeight: "bold",
    textAlign: "left" as const,
    marginTop: "40px",
};

const hr = {
    borderColor: "#eaeaea",
    margin: "40px 0 20px",
};

const footer = {
    marginTop: "32px",
    color: "#a1a1a1",
    fontSize: "12px",
    textAlign: "left" as const,
};





