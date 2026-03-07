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

interface PublicContactOwnerProps {
    firstName?: string;
    lastName?: string;
    workEmail?: string;
    phone?: string;
    companyName?: string;
    companyAddress?: string;
    estimatedReports?: string;
    comment?: string;
}

export const PublicContactOwner = ({
    firstName = "[Name]",
    lastName = "[Last Name]",
    workEmail = "[Work Email]",
    phone = "[Phone]",
    companyName = "[Company Name]",
    companyAddress = "[Company Address]",
    estimatedReports = "[Number of annual estimated reports]",
    comment = "[Comment]",
}: PublicContactOwnerProps) => {
    return (
        <WeCheckLayout previewText={`New Potential Customer Data: ${firstName} ${lastName}`}>
            <Heading style={h1}>
                New Potential Customer Data!
            </Heading>
            <Text style={text}>
                Hi,<br />
                I'm sharing the details of a new potential customer:
            </Text>

            <Text style={detailLabel}>Name</Text>
            <Text style={detailValue}>{firstName}</Text>
            <Hr style={subHdivider} />

            <Text style={detailLabel}>Last Name</Text>
            <Text style={detailValue}>{lastName}</Text>
            <Hr style={subHdivider} />

            <Text style={detailLabel}>Work Email</Text>
            <Text style={detailValue}><Link href={`mailto:${workEmail}`} style={link}>{workEmail}</Link></Text>
            <Hr style={subHdivider} />

            <Text style={detailLabel}>Phone Number</Text>
            <Text style={detailValue}>{phone}</Text>
            <Hr style={subHdivider} />

            <Text style={detailLabel}>Company Name</Text>
            <Text style={detailValue}>{companyName}</Text>
            <Hr style={subHdivider} />

            <Text style={detailLabel}>Company Address</Text>
            <Text style={detailValue}>{companyAddress}</Text>
            <Hr style={subHdivider} />

            <Text style={detailLabel}>Number of annual estimated reports</Text>
            <Text style={detailValue}>{estimatedReports}</Text>
            <Hr style={subHdivider} />

            <Text style={detailLabel}>Comment</Text>
            <Text style={detailValue}>{comment}</Text>
            <Hr style={subHdivider} />

            <Text style={text}>
                Whenever you get a chance, it would be great if you could reach out to this customer to continue the sales process and offer any assistance they might need.
            </Text>
            <Section style={btnContainer}>
                <Button style={button} href={`mailto:${workEmail}`}>
                    Contact {firstName}
                </Button>
            </Section>
            <Text style={text}>
                Thanks!
            </Text>
        </WeCheckLayout>
    );
};

export default PublicContactOwner;

const h1 = {
    color: "#333",
    fontSize: "24px",
    fontWeight: "normal",
    textAlign: "left" as const,
    margin: "30px 0 16px",
};

const text = {
    color: "#555",
    fontSize: "14px",
    lineHeight: "24px",
    margin: "16px 0",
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
