package com.cypr.service;

import com.cypr.entity.EmailLog;
import com.cypr.repository.EmailLogRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.time.LocalDateTime;
import java.util.*;

@Service
public class EmailService {

    private static final Logger log = LoggerFactory.getLogger(EmailService.class);

    private final EmailLogRepository emailLogRepository;
    private final RestTemplate rest = new RestTemplate();

    @Value("${brevo.api.key:}")
    private String apiKey;

    @Value("${brevo.sender.email:noreply@cypr.local}")
    private String senderEmail;

    @Value("${brevo.sender.name:CYPR Local}")
    private String senderName;

    @Value("${frontend.base-url:http://localhost:3000}")
    private String frontendBaseUrl;

    private static final String BREVO_API_URL = "https://api.brevo.com/v3/smtp/email";

    public EmailService(EmailLogRepository emailLogRepository) {
        this.emailLogRepository = emailLogRepository;
    }

    // ── PUBLIC INTERFACES (ASYNC & RELIABLE) ──────────────────────────────────

    @Async("emailExecutor")
    public void sendVerificationEmail(String email, String name, String rawToken) {
        String verifyUrl = frontendBaseUrl + "/login.html?verify_token=" + rawToken;
        String subject = "Verify Your CYPR Account";

        String htmlContent = "<!DOCTYPE html>" +
                "<html lang=\"en\" xmlns:v=\"urn:schemas-microsoft-com:vml\" xmlns:o=\"urn:schemas-microsoft-com:office:office\">" +
                "<head>" +
                "  <meta charset=\"utf-8\">" +
                "  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">" +
                "  <meta name=\"color-scheme\" content=\"light dark\">" +
                "  <meta name=\"supported-color-schemes\" content=\"light dark\">" +
                "  <title>Verify Your CYPR Account</title>" +
                "  <!--[if mso]><noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript><![endif]-->" +
                "  <style>" +
                "    :root { color-scheme: light dark; supported-color-schemes: light dark; }" +
                "    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }" +
                "    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }" +
                "    img { -ms-interpolation-mode: bicubic; border: 0; outline: none; text-decoration: none; }" +
                "    @media (prefers-color-scheme: dark) {" +
                "      .body-bg { background-color: #0b0f19 !important; }" +
                "      .card-bg { background-color: #111827 !important; border-color: #1f2937 !important; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.5) !important; }" +
                "      .text-heading { color: #f9fafb !important; }" +
                "      .text-body { color: #d1d5db !important; }" +
                "      .text-muted { color: #9ca3af !important; }" +
                "      .text-link { color: #60a5fa !important; }" +
                "      .badge-bg { background-color: #1f2937 !important; border-color: #374151 !important; }" +
                "      .badge-text { color: #93c5fd !important; }" +
                "      .btn-primary { background-color: #2563eb !important; color: #ffffff !important; }" +
                "      .footer-border { border-color: #1f2937 !important; }" +
                "      .callout-bg { background-color: #1e293b !important; border-color: #334155 !important; }" +
                "    }" +
                "    [data-ogsc] .body-bg { background-color: #0b0f19 !important; }" +
                "    [data-ogsc] .card-bg { background-color: #111827 !important; border-color: #1f2937 !important; }" +
                "    [data-ogsc] .text-heading { color: #f9fafb !important; }" +
                "    [data-ogsc] .text-body { color: #d1d5db !important; }" +
                "    [data-ogsc] .text-muted { color: #9ca3af !important; }" +
                "    [data-ogsc] .btn-primary { background-color: #2563eb !important; color: #ffffff !important; }" +
                "  </style>" +
                "</head>" +
                "<body class=\"body-bg\" style=\"margin:0;padding:0;width:100%;background-color:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;\">" +
                "  <div style=\"display:none;max-height:0;overflow:hidden;opacity:0;font-size:1px;line-height:1px;color:#f8fafc;\">Verify your email address to complete your CYPR account setup and activate your security dashboard.</div>" +
                "  <table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" class=\"body-bg\" style=\"background-color:#f8fafc;table-layout:fixed;\">" +
                "    <tr>" +
                "      <td align=\"center\" style=\"padding:40px 16px;\">" +
                "        <table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" style=\"max-width:540px;\">" +
                "          <tr>" +
                "            <td class=\"card-bg\" style=\"background-color:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:40px 36px;box-shadow:0 10px 25px -5px rgba(15,23,42,0.05),0 8px 10px -6px rgba(15,23,42,0.05);\">" +
                "              <table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\">" +
                "                <tr>" +
                "                  <td align=\"center\" style=\"padding-bottom:24px;\">" +
                "                    <img src=\"" + frontendBaseUrl + "/assets/default-news.jpg\" alt=\"CYPR Security\" width=\"130\" style=\"display:block;width:130px;max-width:130px;height:auto;border:0;border-radius:6px;\">" +
                "                  </td>" +
                "                </tr>" +
                "              </table>" +
                "              <table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\">" +
                "                <tr>" +
                "                  <td align=\"center\" style=\"padding-bottom:20px;\">" +
                "                    <div class=\"badge-bg\" style=\"display:inline-block;background-color:#f1f5f9;border:1px solid #e2e8f0;border-radius:20px;padding:6px 16px;font-size:11px;font-weight:700;color:#0f172a;letter-spacing:0.6px;text-transform:uppercase;\">" +
                "                      <span class=\"badge-text\">ACCOUNT VERIFICATION</span>" +
                "                    </div>" +
                "                  </td>" +
                "                </tr>" +
                "              </table>" +
                "              <h1 class=\"text-heading\" style=\"margin:0 0 16px 0;font-size:22px;font-weight:700;line-height:1.3;color:#0f172a;text-align:center;letter-spacing:-0.3px;\">Verify Your CYPR Account</h1>" +
                "              <p class=\"text-body\" style=\"margin:0 0 16px 0;font-size:15px;line-height:1.6;color:#334155;\">Hello " + name + ",</p>" +
                "              <p class=\"text-body\" style=\"margin:0 0 28px 0;font-size:15px;line-height:1.6;color:#334155;\">Thank you for registering with <strong>CYPR Security Platform</strong>. Please confirm your email address to complete account setup and activate your threat security dashboard.</p>" +
                "              <table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" style=\"margin:32px 0;\">" +
                "                <tr>" +
                "                  <td align=\"center\">" +
                "                    <!--[if mso]><v:roundrect xmlns:v=\"urn:schemas-microsoft-com:vml\" xmlns:w=\"urn:schemas-microsoft-com:office:word\" href=\"" + verifyUrl + "\" style=\"height:48px;v-text-anchor:middle;width:220px;\" arcsize=\"17%\" stroke=\"f\" fillcolor=\"#0f172a\"><w:anchorlock/><center style=\"color:#ffffff;font-family:sans-serif;font-size:15px;font-weight:600;\">Verify Account</center></v:roundrect><![endif]-->" +
                "                    <!--[if !mso]><!-->" +
                "                    <a href=\"" + verifyUrl + "\" target=\"_blank\" class=\"btn-primary\" style=\"display:inline-block;background-color:#0f172a;color:#ffffff;font-size:15px;font-weight:600;text-decoration:none;padding:14px 32px;border-radius:8px;box-shadow:0 4px 12px rgba(15,23,42,0.15);\">Verify Account &rarr;</a>" +
                "                    <!--<![endif]-->" +
                "                  </td>" +
                "                </tr>" +
                "              </table>" +
                "              <p class=\"text-muted\" style=\"margin:0 0 28px 0;font-size:13px;line-height:1.6;color:#64748b;text-align:center;\">Button not working? <a href=\"" + verifyUrl + "\" target=\"_blank\" class=\"text-link\" style=\"color:#2563eb;font-weight:600;text-decoration:underline;\">Click here to verify your account</a></p>" +
                "              <table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" class=\"callout-bg\" style=\"background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:14px 16px;margin-bottom:28px;\">" +
                "                <tr>" +
                "                  <td class=\"text-muted\" style=\"font-size:12px;line-height:1.5;color:#64748b;text-align:center;\"><strong class=\"text-heading\" style=\"color:#0f172a;\">Notice:</strong> This verification link is active for <strong>30 minutes</strong> for security compliance.</td>" +
                "                </tr>" +
                "              </table>" +
                "              <table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\">" +
                "                <tr>" +
                "                  <td class=\"footer-border\" style=\"border-top:1px solid #e2e8f0;padding-top:24px;\"></td>" +
                "                </tr>" +
                "              </table>" +
                "              <p class=\"text-muted\" style=\"margin:0 0 8px 0;font-size:12px;line-height:1.5;color:#94a3b8;text-align:center;\">This is an automated security email from <strong>CYPR Security Platform</strong>.</p>" +
                "              <p class=\"text-muted\" style=\"margin:0 0 12px 0;font-size:12px;line-height:1.5;color:#94a3b8;text-align:center;\">Questions? Reach out to our support team at <a href=\"mailto:" + senderEmail + "\" class=\"text-link\" style=\"color:#2563eb;text-decoration:underline;\">" + senderEmail + "</a>.</p>" +
                "              <p class=\"text-muted\" style=\"margin:0 0 16px 0;font-size:11px;line-height:1.5;color:#94a3b8;text-align:center;\">If you did not request a CYPR account, you can safely ignore or disregard this email.</p>" +
                "              <p class=\"text-muted\" style=\"margin:0;font-size:11px;line-height:1.5;color:#cbd5e1;text-align:center;\">&copy; 2026 CYPR Security. All rights reserved.</p>" +
                "            </td>" +
                "          </tr>" +
                "        </table>" +
                "      </td>" +
                "    </tr>" +
                "  </table>" +
                "</body>" +
                "</html>";

        executeWithRetryAndLog(email, subject, htmlContent);
    }

    @Async("emailExecutor")
    public void sendPasswordResetEmail(String email, String name, String rawToken) {
        String resetUrl = frontendBaseUrl + "/forgotpassword.html?reset_token=" + rawToken;
        String subject = "CYPR Password Reset Request";

        String htmlContent = "<html>" +
                "<body style=\"margin:0;padding:0;background-color:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#334155;\">" +
                "  <div style=\"max-width:540px;margin:40px auto;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:8px;padding:40px;box-shadow:0 4px 6px -1px rgba(0,0,0,0.05);\">" +
                "    <div style=\"text-align:center;margin-bottom:32px;\">" +
                "      <img src=\"" + frontendBaseUrl + "/assets/default-news.jpg\" alt=\"CYPR\" style=\"width:130px;height:auto;display:block;margin:0 auto;\">" +
                "    </div>" +
                "    <h2 style=\"font-size:20px;font-weight:700;color:#0f172a;margin:0 0 16px 0;text-align:center;\">Password Reset Request</h2>" +
                "    <p style=\"font-size:14px;color:#334155;line-height:1.6;margin:0 0 24px 0;\">Hello " + name + ",</p>" +
                "    <p style=\"font-size:14px;color:#334155;line-height:1.6;margin:0 0 24px 0;\">We received a request to recover and reset the password associated with your CYPR account. Click the button below to set a new password.</p>" +
                "    <div style=\"text-align:center;margin:32px 0;\">" +
                "      <a href=\"" + resetUrl + "\" style=\"display:inline-block;background-color:#0f172a;color:#ffffff;font-weight:600;font-size:14px;text-decoration:none;padding:13px 28px;border-radius:6px;\">Reset Password</a>" +
                "    </div>" +
                "    <p style=\"font-size:12px;color:#64748b;line-height:1.5;margin:24px 0 0 0;\">If the button above does not work, please copy and paste the following URL into your browser:<br>" +
                "    <a href=\"" + resetUrl + "\" style=\"color:#2563eb;text-decoration:underline;\">" + resetUrl + "</a></p>" +
                "    <div style=\"margin:32px 0;border-top:1px solid #e2e8f0;\"></div>" +
                "    <p style=\"font-size:12px;color:#b91c1c;line-height:1.5;margin:0 0 16px 0;\">This recovery link is active for 15 minutes. For security, if you did not request this recovery, please change your credentials immediately or contact support.</p>" +
                "    <p style=\"font-size:12px;color:#94a3b8;margin:0;\">&copy; 2026 CYPR Security. All rights reserved.</p>" +
                "  </div>" +
                "</body>" +
                "</html>";

        executeWithRetryAndLog(email, subject, htmlContent);
    }

    @Async("emailExecutor")
    public void sendWelcomeEmail(String email, String name) {
        String subject = "Welcome to CYPR";

        String htmlContent = "<html>" +
                "<body style=\"margin:0;padding:0;background-color:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#334155;\">" +
                "  <div style=\"max-width:540px;margin:40px auto;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:8px;padding:40px;box-shadow:0 4px 6px -1px rgba(0,0,0,0.05);\">" +
                "    <div style=\"text-align:center;margin-bottom:32px;\">" +
                "      <img src=\"" + frontendBaseUrl + "/assets/default-news.jpg\" alt=\"CYPR\" style=\"width:130px;height:auto;display:block;margin:0 auto;\">" +
                "    </div>" +
                "    <h2 style=\"font-size:20px;font-weight:700;color:#0f172a;margin:0 0 16px 0;text-align:center;\">Welcome to CYPR</h2>" +
                "    <p style=\"font-size:14px;color:#334155;line-height:1.6;margin:0 0 24px 0;\">Hello " + name + ",</p>" +
                "    <p style=\"font-size:14px;color:#334155;line-height:1.6;margin:0 0 24px 0;\">Your email address has been successfully verified, and your CYPR account is fully activated.</p>" +
                "    <p style=\"font-size:14px;color:#334155;line-height:1.6;margin:0 0 24px 0;\">Through your secure dashboard, you can now check URLs for suspicious patterns, scan files for potential threat vectors, and verify passwords for known data exposures.</p>" +
                "    <div style=\"text-align:center;margin:32px 0;\">" +
                "      <a href=\"" + frontendBaseUrl + "/login.html\" style=\"display:inline-block;background-color:#0f172a;color:#ffffff;font-weight:600;font-size:14px;text-decoration:none;padding:13px 28px;border-radius:6px;\">Go to Dashboard</a>" +
                "    </div>" +
                "    <div style=\"margin:32px 0;border-top:1px solid #e2e8f0;\"></div>" +
                "    <p style=\"font-size:12px;color:#64748b;line-height:1.5;margin:0 0 16px 0;\">CYPR is engineered to provide privacy-first analytics and local execution validation wherever possible. Feel free to contact support with any inquiries.</p>" +
                "    <p style=\"font-size:12px;color:#94a3b8;margin:0;\">&copy; 2026 CYPR Security. All rights reserved.</p>" +
                "  </div>" +
                "</body>" +
                "</html>";

        executeWithRetryAndLog(email, subject, htmlContent);
    }

    @Async("emailExecutor")
    public void sendContactFormEmail(String adminEmail, String firstName, String lastName, String userEmail, String subjectTopic, String messageContent) {
        String subject = "CYPR Support Inquiry: " + subjectTopic;
        
        String htmlContent = "<html>" +
                "<body style=\"margin:0;padding:0;background-color:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#334155;\">" +
                "  <div style=\"max-width:580px;margin:40px auto;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:8px;padding:40px;box-shadow:0 4px 6px -1px rgba(0,0,0,0.05);\">" +
                "    <div style=\"text-align:center;margin-bottom:32px;\">" +
                "      <img src=\"" + frontendBaseUrl + "/assets/default-news.jpg\" alt=\"CYPR\" style=\"width:130px;height:auto;display:block;margin:0 auto;\">" +
                "    </div>" +
                "    <h2 style=\"font-size:20px;font-weight:700;color:#0f172a;margin:0 0 24px 0;text-align:center;\">New Contact Form Message</h2>" +
                "    " +
                "    <div style=\"background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:6px;padding:20px;margin-bottom:24px;\">" +
                "      <table style=\"width:100%;border-collapse:collapse;font-size:13px;line-height:1.6;\">" +
                "        <tr>" +
                "          <td style=\"padding:4px 0;font-weight:600;color:#0f172a;width:120px;vertical-align:top;\">Name:</td>" +
                "          <td style=\"padding:4px 0;color:#334155;\">" + firstName + " " + lastName + "</td>" +
                "        </tr>" +
                "        <tr>" +
                "          <td style=\"padding:4px 0;font-weight:600;color:#0f172a;vertical-align:top;\">Sender Email:</td>" +
                "          <td style=\"padding:4px 0;color:#334155;\"><a href=\"mailto:" + userEmail + "\" style=\"color:#2563eb;text-decoration:none;\">" + userEmail + "</a></td>" +
                "        </tr>" +
                "        <tr>" +
                "          <td style=\"padding:4px 0;font-weight:600;color:#0f172a;vertical-align:top;\">Topic:</td>" +
                "          <td style=\"padding:4px 0;color:#334155;\">" + subjectTopic + "</td>" +
                "        </tr>" +
                "        <tr>" +
                "          <td style=\"padding:4px 0;font-weight:600;color:#0f172a;vertical-align:top;\">Received At:</td>" +
                "          <td style=\"padding:4px 0;color:#334155;\">" + java.time.LocalDateTime.now().toString().replace("T", " ").substring(0, 19) + "</td>" +
                "        </tr>" +
                "      </table>" +
                "    </div>" +
                "    " +
                "    <div style=\"background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:6px;padding:20px;margin-bottom:24px;\">" +
                "      <div style=\"font-size:12px;font-weight:700;color:#0f172a;margin-bottom:12px;text-transform:uppercase;letter-spacing:0.5px;\">Message Content</div>" +
                "      <p style=\"font-size:13px;color:#334155;line-height:1.6;white-space:pre-wrap;margin:0;\">" + messageContent + "</p>" +
                "    </div>" +
                "    " +
                "    <div style=\"text-align:center;margin-top:32px;\">" +
                "      <a href=\"mailto:" + userEmail + "?subject=Re: " + subjectTopic + "\" style=\"display:inline-block;background-color:#0f172a;color:#ffffff;font-weight:600;font-size:14px;text-decoration:none;padding:13px 28px;border-radius:6px;\">Reply to Sender</a>" +
                "    </div>" +
                "    " +
                "    <div style=\"margin:32px 0;border-top:1px solid #e2e8f0;\"></div>" +
                "    <p style=\"font-size:11px;color:#64748b;text-align:center;margin:0;\">This is an automated notification from the CYPR contact form service.</p>" +
                "  </div>" +
                "</body>" +
                "</html>";

        executeWithRetryAndLog(adminEmail, subject, htmlContent);
    }

    @Async("emailExecutor")
    public void sendSecurityAlertEmail(String email, String name, String alertType, String ipAddress, String deviceInfo, String location) {
        String subject = "CYPR Security Alert: " + alertType.replace("_", " ");
        String formattedTime = LocalDateTime.now().toString().replace("T", " ").substring(0, 19);

        boolean isHighRisk = alertType.contains("FAILED") || alertType.contains("SUSPICIOUS") || alertType.contains("DEACTIVATED") || alertType.contains("DELETE");
        String cardBg = isHighRisk ? "#fef2f2" : "#f8fafc";
        String cardBorder = isHighRisk ? "1px solid #fecaca" : "1px solid #e2e8f0";
        String textHighlight = isHighRisk ? "#b91c1c" : "#0f172a";

        String htmlContent = "<html>" +
                "<body style=\"margin:0;padding:0;background-color:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#334155;\">" +
                "  <div style=\"max-width:540px;margin:40px auto;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:8px;padding:40px;box-shadow:0 4px 6px -1px rgba(0,0,0,0.05);\">" +
                "    <div style=\"text-align:center;margin-bottom:32px;\">" +
                "      <img src=\"" + frontendBaseUrl + "/assets/default-news.jpg\" alt=\"CYPR\" style=\"width:130px;height:auto;display:block;margin:0 auto;\">" +
                "    </div>" +
                "    <h2 style=\"font-size:20px;font-weight:700;color:#0f172a;margin:0 0 16px 0;text-align:center;\">Security Advisory</h2>" +
                "    <p style=\"font-size:14px;color:#334155;line-height:1.6;margin:0 0 24px 0;\">Hello " + name + ",</p>" +
                "    <p style=\"font-size:14px;color:#334155;line-height:1.6;margin:0 0 24px 0;\">We detected an account activity or security trigger requiring your attention. Please review the details below:</p>" +
                "    " +
                "    <div style=\"background-color:" + cardBg + ";border:" + cardBorder + ";border-radius:6px;padding:20px;margin:24px 0;\">" +
                "      <div style=\"font-size:13px;font-weight:700;color:" + textHighlight + ";margin-bottom:12px;text-transform:uppercase;letter-spacing:0.5px;\">Event: " + alertType.replace("_", " ") + "</div>" +
                "      <table style=\"width:100%;border-collapse:collapse;font-size:12px;line-height:1.6;\">" +
                "        <tr>" +
                "          <td style=\"padding:3px 0;font-weight:600;color:#0f172a;width:120px;vertical-align:top;\">Time:</td>" +
                "          <td style=\"padding:3px 0;color:#334155;\">" + formattedTime + "</td>" +
                "        </tr>" +
                "        <tr>" +
                "          <td style=\"padding:3px 0;font-weight:600;color:#0f172a;vertical-align:top;\">IP Address:</td>" +
                "          <td style=\"padding:3px 0;color:#334155;\">" + ipAddress + "</td>" +
                "        </tr>" +
                "        <tr>" +
                "          <td style=\"padding:3px 0;font-weight:600;color:#0f172a;vertical-align:top;\">Location:</td>" +
                "          <td style=\"padding:3px 0;color:#334155;\">" + (location != null ? location : "Unknown Location") + "</td>" +
                "        </tr>" +
                "        <tr>" +
                "          <td style=\"padding:3px 0;font-weight:600;color:#0f172a;vertical-align:top;\">Device/Browser:</td>" +
                "          <td style=\"padding:3px 0;color:#334155;\">" + deviceInfo + "</td>" +
                "        </tr>" +
                "      </table>" +
                "    </div>" +
                "    " +
                "    <p style=\"font-size:13px;color:#334155;line-height:1.6;margin:0 0 24px 0;\">If you initiated this change or login activity, no action is required. If you do not recognize this activity, please reset your password and secure your credentials immediately.</p>" +
                "    <div style=\"text-align:center;margin:32px 0;\">" +
                "      <a href=\"" + frontendBaseUrl + "/settings.html\" style=\"display:inline-block;background-color:#0f172a;color:#ffffff;font-weight:600;font-size:14px;text-decoration:none;padding:13px 28px;border-radius:6px;\">Account Settings</a>" +
                "    </div>" +
                "    <div style=\"margin:32px 0;border-top:1px solid #e2e8f0;\"></div>" +
                "    <p style=\"font-size:11px;color:#64748b;line-height:1.5;margin:0 0 16px 0;\">CYPR Security operates client-side threat parsing to maintain strict audit integrity and end-to-end telemetry protection.</p>" +
                "    <p style=\"font-size:11px;color:#94a3b8;margin:0;\">&copy; 2026 CYPR Security. All rights reserved.</p>" +
                "  </div>" +
                "</body>" +
                "</html>";

        executeWithRetryAndLog(email, subject, htmlContent);
    }

    @Async("emailExecutor")
    public void sendBuildFailedAlert(String adminEmail, String jobId, String repositoryUrl, String branch, String reason) {
        String subject = "🚨 CRITICAL: CYPR Build Execution Failed";
        String htmlContent = "<html>" +
                "<body style=\"margin:0;padding:0;background-color:#030407;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#f3f4f6;\">" +
                "  <div style=\"max-width:600px;margin:40px auto;background-color:#090a10;border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:40px;box-shadow:0 10px 30px rgba(0,0,0,0.5);\">" +
                "    <h2 style=\"font-size:22px;font-weight:800;color:#e05a00;margin:0 0 16px 0;text-align:center;\">🚨 CYPR Pipeline Failure Alert</h2>" +
                "    <p style=\"font-size:14px;color:#9ca3af;line-height:1.6;margin:0 0 24px 0;\">An automated execution has failed in your Custom CI/CD Orchestrator.</p>" +
                "    <div style=\"background-color:#12141d;border:1px solid rgba(255,255,255,0.05);border-radius:8px;padding:20px;margin-bottom:24px;font-family:monospace;font-size:13px;line-height:1.6;\">" +
                "      <strong style=\"color:#e05a00;\">Job Details:</strong><br>" +
                "      • <strong>Job ID:</strong> " + jobId + "<br>" +
                "      • <strong>Repository:</strong> " + repositoryUrl + "<br>" +
                "      • <strong>Branch:</strong> " + branch + "<br>" +
                "      • <strong>Failed At:</strong> " + LocalDateTime.now().toString() + "<br><br>" +
                "      <strong style=\"color:#ef4444;\">Error Reason:</strong><br>" +
                "      <span style=\"color:#f3f4f6;\">" + reason + "</span>" +
                "    </div>" +
                "    <p style=\"font-size:13px;color:#9ca3af;line-height:1.6;margin:0 0 24px 0;\">Please review the execution log output directly in the admin panel to diagnose compile/clone exceptions.</p>" +
                "    <div style=\"margin:32px 0;border-top:1px solid rgba(255,255,255,0.08);\"></div>" +
                "    <p style=\"font-size:11px;color:#6b7280;margin:0;\">&copy; 2026 CYPR Security. All rights reserved.</p>" +
                "  </div>" +
                "</body>" +
                "</html>";
        executeWithRetryAndLog(adminEmail, subject, htmlContent);
    }

    // ── INTERNAL HTTP SENDER & RETRY ENGINE ───────────────────────────────────

    private void executeWithRetryAndLog(String to, String subject, String htmlContent) {
        int maxRetries = 3;
        int attempt = 0;
        boolean success = false;
        String lastError = null;

        if (apiKey == null || apiKey.isBlank()) {
            // Extract the actionable link from html for local testing convenience
            String actionLink = extractFirstHref(htmlContent);

            log.info("");
            log.info("--- CYPR MOCK EMAIL (No API Key - Dev Mode) ---");
            log.info("To: {}", to);
            log.info("Subject: {}", subject);
            if (actionLink != null) {
                log.info("Action: {}", actionLink);
                log.info("Instructions: Copy the URL above into your browser to test this flow locally.");
            }
            log.info("-------------------------------------------------");
            log.info("");

            saveEmailLog(to, subject, "MOCKED", null);
            return;
        }

        while (attempt < maxRetries && !success) {
            attempt++;
            try {
                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_JSON);
                headers.set("api-key", apiKey);

                Map<String, Object> body = new LinkedHashMap<>();
                body.put("sender", Map.of("name", senderName, "email", senderEmail));
                body.put("to", List.of(Map.of("email", to)));
                body.put("subject", subject);
                body.put("htmlContent", htmlContent);

                HttpEntity<Map<String, Object>> entity = new HttpEntity<>(body, headers);
                ResponseEntity<Map> response = rest.postForEntity(BREVO_API_URL, entity, Map.class);

                if (response.getStatusCode() == HttpStatus.CREATED || response.getStatusCode() == HttpStatus.OK) {
                    success = true;
                    log.info("[EmailService] Email sent successfully via Brevo to {} (Attempt: {})", to, attempt);
                } else {
                    lastError = "Response status: " + response.getStatusCode();
                }
            } catch (Exception e) {
                lastError = e.getMessage();
                log.warn("[EmailService] Attempt {} failed to send email to {}: {}", attempt, to, e.getMessage());
                try {
                    Thread.sleep(1000 * attempt); // Simple backing off
                } catch (InterruptedException ie) {
                    Thread.currentThread().interrupt();
                }
            }
        }

        if (success) {
            saveEmailLog(to, subject, "SENT", null);
        } else {
            log.error("[EmailService] All 3 attempts failed to send email to {}. Last error: {}", to, lastError);
            saveEmailLog(to, subject, "FAILED", lastError);
        }
    }

    private void saveEmailLog(String recipient, String subject, String status, String error) {
        try {
            EmailLog logEntry = new EmailLog();
            logEntry.setRecipient(recipient);
            logEntry.setSubject(subject);
            logEntry.setStatus(status);
            logEntry.setErrorMessage(error);
            logEntry.setSentAt(LocalDateTime.now());
            emailLogRepository.save(logEntry);
        } catch (Exception e) {
            log.warn("[EmailService] Audit log persistence failed: {}", e.getMessage());
        }
    }

    /**
     * Extracts the first href URL from an HTML string.
     * Used in dev/mock mode to print the actionable link to the console.
     */
    private String extractFirstHref(String html) {
        if (html == null) return null;
        int idx = html.indexOf("href=\"");
        if (idx == -1) return null;
        int start = idx + 6;
        int end = html.indexOf("\"", start);
        if (end == -1) return null;
        return html.substring(start, end);
    }
}
