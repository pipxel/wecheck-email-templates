import {
    Body,
    Container,
    Head,
    Hr,
    Html,
    Img,
    Preview,
    Section,
    Text,
} from "@react-email/components";
import * as React from "react";

interface WeCheckLayoutProps {
    previewText: string;
    children: React.ReactNode;
}

const baseUrl = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "";

export const WeCheckLayout = ({ previewText, children }: WeCheckLayoutProps) => {
    return (
        <Html>
            <Head />
            <Preview>{previewText}</Preview>
            <Body style={main}>
                <Container style={container}>
                    <Section style={{ marginTop: "32px" }}>
                        <Img
                            src={`${baseUrl}/static/wecheck-logo.svg`}
                            width="40"
                            height="40"
                            alt="WeCheck Logo"
                            style={logo}
                        />
                    </Section>
                    {children}
                    <Hr style={footerHr} />
                    <Text style={footerText}>
                        &copy; 2026 WeCheck Team
                    </Text>
                </Container>
            </Body>
        </Html>
    );
};

export default WeCheckLayout;

const main = {
    backgroundColor: "#f6f9fc",
    fontFamily:
        '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Helvetica Neue",sans-serif',
};

const container = {
    margin: "0 auto",
    padding: "20px 48px 48px",
    width: "580px",
    border: "1px solid #eaeaea",
    borderRadius: "12px",
    marginTop: "40px",
    marginBottom: "40px",
    backgroundColor: "#ffffff",
};

const logo = {
    margin: "0",
};

const footerHr = {
    borderColor: "#eaeaea",
    margin: "20px 0",
};

const footerText = {
    color: "#a1a1a1",
    fontSize: "12px",
    textAlign: "left" as const,
};
