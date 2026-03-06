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
                <Heading style={h1}>Happy Holidays, {username}!</Heading>
                <Text style={text}>
                    As the year comes to a close, we wanted to take a moment to thank you for being a part of the <strong>WeCheck</strong> community.
                </Text>
                <Text style={text}>
                    It's been an incredible {year}, and we're looking forward to being your partner in compliance and security for many more years to come.
                </Text>
                <Section style={divider}>
                    <Text style={sparkle}>✨ &bull; ✨ &bull; ✨</Text>
                </Section>
                <Text style={text}>
                    Wishing you a joyful holiday season and a prosperous New Year!
                </Text>
                <Text style={signature}>
                    Warmly,<br />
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





