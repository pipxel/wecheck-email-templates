import {
    Button,
    Heading,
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
                Join <strong>{teamName}</strong> on <strong>WeCheck</strong>
            </Heading>
            <Text style={text}>Hello {username},</Text>
            <Text style={text}>
                <strong>{invitedByUsername}</strong> (
                <Link href={`mailto:${invitedByEmail}`} style={link}>
                    {invitedByEmail}
                </Link>
                ) has invited you to the <strong>{teamName}</strong> team on{" "}
                <strong>WeCheck</strong>.
            </Text>
            <Section style={btnContainer}>
                <Button style={button} href={inviteLink}>
                    Join the team
                </Button>
            </Section>
            <Text style={text}>
                or copy and paste this URL into your browser:{" "}
                <Link href={inviteLink} style={link}>
                    {inviteLink}
                </Link>
            </Text>
            <Text style={footer}>
                This invitation was intended for <span>{username}</span>. This
                invite was sent from <span style={black}>{inviteFromIp}</span> located in{" "}
                <span style={black}>{inviteFromLocation}</span>. If you were not
                expecting this invitation, you can ignore this email. If you are
                concerned about your account's safety, please reply to this email to
                get in touch with us.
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

const footer = {
    marginTop: "32px",
    color: "#666666",
    fontSize: "12px",
    lineHeight: "24px",
};
