import nodemailer from "nodemailer";

type SendSubstackParams = {
  to: string;
  from: string;
  subject: string;
  html: string;
};

function getSmtpTransporter() {
  const host = process.env.SMTP_HOST;
  const portStr = process.env.SMTP_PORT || "587";
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) return null;

  const port = Number(portStr);
  if (!Number.isFinite(port)) return null;

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass }
  });
}

export function isSubstackEmailConfigured() {
  return Boolean(
    process.env.SUBSTACK_SECRET_EMAIL &&
      process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      process.env.SMTP_FROM
  );
}

export async function sendToSubstackEmailBridge(params: SendSubstackParams) {
  const transporter = getSmtpTransporter();
  if (!transporter) {
    throw new Error("SMTP not configured");
  }
  await transporter.sendMail({
    from: params.from,
    to: params.to,
    subject: params.subject,
    html: params.html
  });
}

