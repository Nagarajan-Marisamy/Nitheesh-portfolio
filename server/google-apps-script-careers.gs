/**
 * Google Apps Script for Nexavanta Tech Solutions
 * Stores BOTH Contact Us messages ("Contact Messages" tab) and Internship
 * Applications ("Applications" tab + Drive resumes) in one shared Google Sheet
 * and emails Founder & Co-Founder on every submission.
 *
 * Setup (~2 minutes):
 * 1. Create a Google Sheet (e.g., "Nexavanta Inquiries & Applications") and share it
 *    with both Founder & Co-Founder emails so both can view or export as Excel (.xlsx).
 * 2. Open Extensions -> Apps Script in that Sheet and paste this entire file.
 * 3. Click Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy the Web app URL and set VITE_CAREERS_WEBHOOK_URL (or VITE_CONTACT_WEBHOOK_URL)
 *    in .env before running npm run build.
 */

const FOUNDER_EMAILS = [
  'info@nexavanta.me',
  'nagarajanmmarisamy@gmail.com',
];

const APPLICATIONS_SHEET = 'Applications';
const CONTACT_SHEET = 'Contact Messages';
const DRIVE_FOLDER_NAME = 'Nexavanta Internship Resumes';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const submittedAt = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
    });

    if (data.type === 'contact') {
      return handleContactMessage_(ss, data, submittedAt);
    }

    return handleCareerApplication_(ss, data, submittedAt);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: err.message })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function handleContactMessage_(ss, data, submittedAt) {
  let sheet = ss.getSheetByName(CONTACT_SHEET);
  if (!sheet) {
    sheet = ss.insertSheet(CONTACT_SHEET);
    sheet.appendRow(['Submitted At', 'Name', 'Email', 'Service', 'Message']);
    sheet.getRange(1, 1, 1, 5).setFontWeight('bold');
  }

  sheet.appendRow([
    submittedAt,
    data.name || '',
    data.email || '',
    data.service || 'General Inquiry',
    data.message || '',
  ]);

  const subject = `New Contact Inquiry (${data.service || 'General'}): ${data.name || 'Visitor'}`;
  const body = [
    'A new contact message was submitted on nexavanta.me.',
    '',
    `Submitted At: ${submittedAt}`,
    `Name: ${data.name || ''}`,
    `Email: ${data.email || ''}`,
    `Service: ${data.service || 'General Inquiry'}`,
    '',
    'Message:',
    data.message || '',
  ].join('\n');

  MailApp.sendEmail({
    to: FOUNDER_EMAILS.join(','),
    replyTo: data.email || undefined,
    subject,
    body,
  });

  return ContentService.createTextOutput(
    JSON.stringify({ success: true })
  ).setMimeType(ContentService.MimeType.JSON);
}

function handleCareerApplication_(ss, data, submittedAt) {
  let sheet = ss.getSheetByName(APPLICATIONS_SHEET);

  if (!sheet) {
    sheet = ss.insertSheet(APPLICATIONS_SHEET);
    sheet.appendRow([
      'Submitted At',
      'Role',
      'Full Name',
      'Email',
      'Phone / WhatsApp',
      'City',
      'Education',
      'Availability',
      'Portfolio / LinkedIn',
      'Cover Note',
      'Resume File Name',
      'Resume Link',
    ]);
    sheet.getRange(1, 1, 1, 12).setFontWeight('bold');
  }

  let resumeUrl = 'Not uploaded';
  if (data.resumeBase64 && data.resumeName) {
    const folder = getOrCreateFolder_(DRIVE_FOLDER_NAME);
    const bytes = Utilities.base64Decode(data.resumeBase64);
    const blob = Utilities.newBlob(
      bytes,
      data.resumeMimeType || 'application/pdf',
      `${data.fullName || 'Applicant'}_${data.resumeName}`
    );
    const file = folder.createFile(blob);
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    resumeUrl = file.getUrl();
  }

  sheet.appendRow([
    submittedAt,
    data.role || 'Product Management Intern',
    data.fullName || '',
    data.email || '',
    data.phone || '',
    data.city || '',
    data.education || '',
    data.availability || '',
    data.portfolioUrl || '',
    data.coverNote || '',
    data.resumeName || '',
    resumeUrl,
  ]);

  const subject = `New Internship Application: ${data.role || 'Product Management Intern'} - ${data.fullName}`;
  const body = [
    'A new internship application has been submitted on nexavanta.me.',
    '',
    `Submitted At: ${submittedAt}`,
    `Role: ${data.role || 'Product Management Intern'}`,
    `Full Name: ${data.fullName}`,
    `Email: ${data.email}`,
    `Phone / WhatsApp: ${data.phone}`,
    `City: ${data.city}`,
    `Education: ${data.education}`,
    `Availability: ${data.availability}`,
    `Portfolio / LinkedIn: ${data.portfolioUrl || 'Not provided'}`,
    `Resume: ${resumeUrl}`,
    '',
    'Why Nexavanta:',
    data.coverNote || '',
  ].join('\n');

  MailApp.sendEmail({
    to: FOUNDER_EMAILS.join(','),
    replyTo: data.email || undefined,
    subject,
    body,
  });

  return ContentService.createTextOutput(
    JSON.stringify({ success: true })
  ).setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateFolder_(name) {
  const folders = DriveApp.getFoldersByName(name);
  if (folders.hasNext()) {
    return folders.next();
  }
  return DriveApp.createFolder(name);
}
