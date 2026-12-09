/**
 * Google Apps Script for Nexavanta Tech Solutions - Internship Applications
 *
 * Setup (takes ~2 minutes):
 * 1. Create a new Google Sheet (e.g., "Nexavanta Internship Applications") and share it
 *    with the Founder & Co-Founder email addresses so both can view/export to Excel (.xlsx).
 * 2. In the Sheet, open Extensions -> Apps Script and paste this entire file.
 * 3. Update FOUNDER_EMAILS below with the Founder & Co-Founder email addresses.
 * 4. Click Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web app URL and set it as VITE_CAREERS_WEBHOOK_URL in your .env file
 *    (or GitHub Actions / build environment), then rebuild and deploy.
 */

const FOUNDER_EMAILS = [
  'nitheeshengineer@gmail.com',
  'nagarajanmmarisamy@gmail.com',
];

const SHEET_NAME = 'Applications';
const DRIVE_FOLDER_NAME = 'Nexavanta Internship Resumes';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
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

    const submittedAt = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
    });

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
      `A new internship application has been submitted on nexavanta.me.`,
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
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: err.message })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function getOrCreateFolder_(name) {
  const folders = DriveApp.getFoldersByName(name);
  if (folders.hasNext()) {
    return folders.next();
  }
  return DriveApp.createFolder(name);
}
