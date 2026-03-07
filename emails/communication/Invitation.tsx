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

interface InvitationProps {
    username?: string;
    userImage?: string;
    invitedByUsername?: string;
    invitedByEmail?: string;
    teamName?: string;
    teamImage?: string;
    inviteLink?: string;
    inviteFromIp?: string;
    inviteFromLocation?: string;
}

const baseUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "";

export const Invitation = ({
    username = "alanturing",
    invitedByUsername = "Alan",
    invitedByEmail = "alan.turing@example.com",
    teamName = "Enigma",
    inviteLink = "https://wecheck.com",
    inviteFromIp = "204.13.186.218",
    inviteFromLocation = "São Paulo, Brazil",
}: InvitationProps) => {
    const previewText = `Join ${invitedByUsername} on ${teamName}`;

    return (
        <WeCheckLayout previewText={previewText}>
            <Heading style={h1}>
                You're Invited to a Team on WeCheck
            </Heading>
            <Text style={text}>Hi,</Text>
            <Text style={text}>
                You've been invited by <strong>{invitedByEmail}</strong> to join their team on WeCheck.
            </Text>
            <Text style={text}>
                To accept this invitation and get started, simply sign up using the email address to which this invite was sent.
            </Text>
            <Section style={btnContainer}>
                <Button style={button} href={inviteLink}>
                    Accept Invite
                </Button>
            </Section>
            <Text style={text}>
                Best,<br />
                The WeCheck Team
            </Text>
            <Hr style={hr} />
            <Text style={footer}>
                If you do not recognize this invite, you can ignore this message.
            </Text>
        </WeCheckLayout>
    );
};

export default Invitation;

const h1 = {
    color: "#333",
    fontSize: "24px",
    fontWeight: "normal",
    textAlign: "left" as const,
    margin: "30px 0",
};

const link = {
    color: "#067df7",
    textDecoration: "none",
};

const text = {
    color: "#333",
    fontSize: "14px",
    lineHeight: "24px",
};

const black = {
    color: "black",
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
