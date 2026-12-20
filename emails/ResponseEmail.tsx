import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Text,
  Section,
} from '@react-email/components';
import * as React from 'react';

/**
 * Auto-reply to the visitor. It goes to any address typed in the form, so it
 * must not echo free text the visitor typed (company): that would let anyone
 * send their own message to a stranger through this domain.
 */
interface ResponseEmailProps {
  email: string;
}

export const ResponseEmail = ({ email }: ResponseEmailProps) => (
  <Html>
    <Head />
    <Preview>Thanks for reaching out!</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>Thank you for getting in touch</Heading>
        <Text style={text}>
          Hi there,
        </Text>
        <Text style={text}>
          I have received your message and will get back to you soon at:
        </Text>
        <Section style={detailsContainer}>
          <Text style={detailsText}><strong>Email:</strong> {email}</Text>
        </Section>
        <Text style={text}>
          Best regards,<br />
          Prapat Prapatsornmanu
        </Text>
      </Container>
    </Body>
  </Html>
);

const main = {
  backgroundColor: '#f6f9fc',
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
  backgroundColor: '#ffffff',
  margin: '0 auto',
  padding: '20px 0 48px',
  marginBottom: '64px',
  borderRadius: '8px',
  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
};

const h1 = {
  color: '#333',
  fontSize: '24px',
  fontWeight: '600',
  lineHeight: '40px',
  padding: '0 48px',
};

const text = {
  color: '#525f7f',
  fontSize: '16px',
  lineHeight: '24px',
  padding: '0 48px',
};

const detailsContainer = {
  backgroundColor: '#f8f9fa',
  padding: '16px 48px',
  margin: '24px 0',
  borderTop: '1px solid #e9ecef',
  borderBottom: '1px solid #e9ecef',
};

const detailsText = {
  margin: '0',
  color: '#495057',
  fontSize: '15px',
  lineHeight: '26px',
};

export default ResponseEmail;
