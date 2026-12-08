export interface Question {
  id: string;
  level: number;
  category: string;
  question: string;
  options: string[];
  explanation: string;
}

export const LEVELS = [
  { level: 1, name: 'Spot the Phishing', difficulty: 'Beginner' },
  { level: 2, name: 'Digital Awareness', difficulty: 'Easy' },
  { level: 3, name: 'Social Engineering', difficulty: 'Intermediate' },
  { level: 4, name: 'Attack Scenarios', difficulty: 'Advanced' },
  { level: 5, name: 'Decision Making', difficulty: 'Expert' },
];

export const PASSING_SCORE = 8;
export const QUESTIONS_PER_LEVEL = 10;

export const QUESTIONS: Question[] = [
  // LEVEL 1 — SPOT THE PHISHING
  {
    id: 'l1q1', level: 1, category: 'Phishing',
    question: 'You receive an unexpected email claiming your bank account will be suspended unless you verify your password through a link. What should you do?',
    options: [
      'Click the link and log in',
      'Reply with your password',
      'Visit the bank website using its known official address',
      'Forward the email to everyone'
    ],
    explanation: 'Avoid links in unexpected messages. Access your bank through its known official website or contact it using a trusted phone number.',
  },
  {
    id: 'l1q2', level: 1, category: 'Lookalike domains',
    question: 'An email comes from support@paypa1-secure.com. What is the most likely warning sign?',
    options: [
      'It is a verified address',
      'A lookalike domain uses the number 1 instead of the letter l',
      'All secure websites use this format',
      'Email addresses cannot be spoofed'
    ],
    explanation: 'Attackers use visually similar domains to impersonate legitimate organizations. Check the actual registered domain.',
  },
  {
    id: 'l1q3', level: 1, category: 'Malicious attachments',
    question: 'You receive an unexpected attachment named Invoice.pdf.exe. What should you do?',
    options: [
      'Open it because it contains PDF in its name',
      'Rename it to Invoice.pdf',
      'Do not open it and report the message',
      'Upload it to a public file-sharing service'
    ],
    explanation: 'The final extension is .exe, which indicates an executable file on Windows. A misleading filename does not make it safe.',
  },
  {
    id: 'l1q4', level: 1, category: 'Urgency',
    question: 'A message says your account will be permanently deleted in 30 minutes unless you click a link. Which phishing tactic is being used?',
    options: [
      'Artificial urgency',
      'Encryption',
      'Data backup',
      'Software patching'
    ],
    explanation: 'Attackers create urgency to pressure people into acting without checking whether the message is legitimate.',
  },
  {
    id: 'l1q5', level: 1, category: 'Email verification',
    question: 'Which is the safest way to verify an unexpected message from your bank?',
    options: [
      'Trust the logo',
      'Trust the sender display name',
      'Use the bank contact details from its official website or your card',
      'Reply to the message'
    ],
    explanation: 'Logos and display names can be copied. Use a contact method obtained independently from a trusted source.',
  },
  {
    id: 'l1q6', level: 1, category: 'Suspicious links',
    question: 'A link displays the text "www.example.com" but its actual destination is different. What should you do?',
    options: [
      'Click because the displayed text looks familiar',
      'Check the actual destination before opening it',
      'Enter your password to test it',
      'Forward it to your contacts'
    ],
    explanation: 'The visible text of a hyperlink can differ from its destination. Inspect the actual URL before visiting it.',
  },
  {
    id: 'l1q7', level: 1, category: 'Unexpected requests',
    question: 'A colleague unexpectedly emails you asking for your account password. What is the safest response?',
    options: [
      'Send it because you recognize the name',
      'Send only part of it',
      'Verify the request through another trusted channel and never share your password',
      'Put the password in an attachment'
    ],
    explanation: 'Legitimate colleagues and IT staff should not need your password. Verify unusual requests independently.',
  },
  {
    id: 'l1q8', level: 1, category: 'Phishing indicators',
    question: 'Which combination should make you suspicious of an email?',
    options: [
      'An expected message from a known contact',
      'An unexpected attachment, urgent language, and an unfamiliar domain',
      'A routine internal announcement',
      'A newsletter you subscribed to'
    ],
    explanation: 'Multiple warning signs together increase suspicion. Assess the sender, context, links, and attachments.',
  },
  {
    id: 'l1q9', level: 1, category: 'Reporting',
    question: 'You identify a suspicious email at work. What is the best next step?',
    options: [
      'Reply to the sender',
      'Delete it without telling anyone',
      'Report it using your organization’s approved security reporting process',
      'Post its link publicly'
    ],
    explanation: 'Reporting allows the security team to investigate and protect other employees.',
  },
  {
    id: 'l1q10', level: 1, category: 'Safe browsing',
    question: 'A website shows a padlock icon in the browser. What does this actually tell you?',
    options: [
      'The website is definitely legitimate',
      'The website cannot contain malware',
      'The connection uses HTTPS, but the site itself may still be malicious',
      'The website has been approved by your bank'
    ],
    explanation: 'HTTPS protects data in transit. It does not prove that the website owner is trustworthy.',
  },

  // LEVEL 2 — DIGITAL AWARENESS
  {
    id: 'l2q1', level: 2, category: 'Passwords',
    question: 'Which password practice provides the strongest protection against password reuse attacks?',
    options: [
      'Use the same complex password everywhere',
      'Use a unique password for every account',
      'Change one character for each website',
      'Use your date of birth'
    ],
    explanation: 'Unique passwords prevent a password leaked by one service from automatically compromising your other accounts.',
  },
  {
    id: 'l2q2', level: 2, category: 'MFA',
    question: 'An attacker knows your password and asks you to approve an unexpected MFA notification. What should you do?',
    options: [
      'Approve it to stop the notifications',
      'Approve it if the request appears twice',
      'Deny it and report the unexpected login attempt',
      'Share the notification code'
    ],
    explanation: 'Unexpected MFA prompts may indicate an attempted account takeover. Never approve a login you did not initiate.',
  },
  {
    id: 'l2q3', level: 2, category: 'Authenticator apps',
    question: 'What is a time-based one-time password (TOTP) generally generated from?',
    options: [
      'A shared secret and the current time',
      'Your browser history',
      'Your public IP address only',
      'A random email attachment'
    ],
    explanation: 'TOTP algorithms generate temporary codes using a shared secret and a time-based counter.',
  },
  {
    id: 'l2q4', level: 2, category: 'Public Wi-Fi',
    question: 'You connect to public Wi-Fi at an airport. Which action is safest?',
    options: [
      'Disable all device security',
      'Use sensitive services only through trusted HTTPS connections and a trusted VPN where appropriate',
      'Share files with everyone on the network',
      'Ignore certificate warnings'
    ],
    explanation: 'Public networks may be untrusted. Use encrypted connections, a trusted VPN when appropriate, and avoid suspicious network prompts.',
  },
  {
    id: 'l2q5', level: 2, category: 'Domain names',
    question: 'You visit accounts.google.com.secure-login.xyz. Which organization controls the registered domain?',
    options: [
      'Google',
      'The owner of secure-login.xyz',
      'The browser manufacturer',
      'The internet service provider'
    ],
    explanation: 'The registered domain is secure-login.xyz. The text accounts.google.com appears only as a subdomain.',
  },
  {
    id: 'l2q6', level: 2, category: 'Browser extensions',
    question: 'A website asks you to install an unfamiliar browser extension with permission to read data on every website. What should you do?',
    options: [
      'Install it immediately',
      'Review its publisher, reputation, and requested permissions before deciding',
      'Grant permission because all extensions are safe',
      'Disable your browser security'
    ],
    explanation: 'Extensions can access sensitive browsing data. Install only necessary extensions from trusted publishers and review permissions.',
  },
  {
    id: 'l2q7', level: 2, category: 'Software updates',
    question: 'Why should operating systems and applications receive security updates?',
    options: [
      'To make passwords unnecessary',
      'To fix known vulnerabilities and security defects',
      'To disable authentication',
      'To remove all online threats'
    ],
    explanation: 'Security updates address vulnerabilities that attackers may otherwise exploit.',
  },
  {
    id: 'l2q8', level: 2, category: 'Backups',
    question: 'Which backup approach offers better resilience against ransomware?',
    options: [
      'Keep the only backup permanently connected and writable',
      'Maintain tested backups with an offline or otherwise isolated copy',
      'Store backups in the same folder as the original files',
      'Never test backups'
    ],
    explanation: 'Isolated backups are harder for ransomware to encrypt or delete. Backups should also be tested regularly.',
  },
  {
    id: 'l2q9', level: 2, category: 'Privacy',
    question: 'A social media quiz requests your birthplace, first school, and pet name. Why is this risky?',
    options: [
      'These details can reveal personal information and answers used in account recovery',
      'Social media cannot store answers',
      'These details improve encryption',
      'Only public figures need privacy'
    ],
    explanation: 'Personal details can help attackers guess security-question answers or construct convincing impersonation attempts.',
  },
  {
    id: 'l2q10', level: 2, category: 'Device security',
    question: 'You leave your laptop unattended in a public place. What is the best practice?',
    options: [
      'Leave it unlocked',
      'Ask a stranger to watch it',
      'Lock the screen and keep the device physically secure',
      'Disable the login password'
    ],
    explanation: 'Locking the screen prevents casual access, while keeping the device with you reduces physical theft risk.',
  },

  // LEVEL 3 — SOCIAL ENGINEERING
  {
    id: 'l3q1', level: 3, category: 'Impersonation',
    question: 'Someone calls claiming to be from IT support and asks you to read out your MFA code. What should you do?',
    options: [
      'Provide the code',
      'Provide half the code',
      'Refuse, end the call, and contact IT through a known channel',
      'Send the code by email instead'
    ],
    explanation: 'MFA codes should never be shared with callers. Contact IT using an independently verified channel.',
  },
  {
    id: 'l3q2', level: 3, category: 'Business Email Compromise',
    question: 'Your CEO emails you requesting an urgent transfer to a new supplier. What is the safest response?',
    options: [
      'Transfer immediately',
      'Reply to the same email asking if it is genuine',
      'Verify the request through a separate, established communication channel',
      'Send the money to a personal account first'
    ],
    explanation: 'Business Email Compromise can impersonate executives. Independently verify unusual financial requests.',
  },
  {
    id: 'l3q3', level: 3, category: 'Tailgating',
    question: 'A person without an access badge asks you to hold a secure office door open because they forgot theirs. What should you do?',
    options: [
      'Let them enter',
      'Ask them to follow you closely',
      'Direct them to reception or the authorized access process',
      'Give them your badge'
    ],
    explanation: 'Tailgating bypasses physical access controls. Visitors should use the approved access process.',
  },
  {
    id: 'l3q4', level: 3, category: 'Password reset',
    question: 'You receive a password-reset notification that you did not request. What is the safest action?',
    options: [
      'Click the reset link immediately',
      'Ignore all account activity',
      'Access the service independently and check account activity',
      'Reply with your current password'
    ],
    explanation: 'An unexpected reset may indicate an attempted account takeover. Use the official service to inspect activity.',
  },
  {
    id: 'l3q5', level: 3, category: 'Recruitment scams',
    question: 'A recruiter you have never spoken to asks you to install an unfamiliar interview application. What should you do?',
    options: [
      'Install it because the recruiter knows your name',
      'Verify the recruiter and application through official company channels',
      'Disable antivirus before installation',
      'Share your account credentials'
    ],
    explanation: 'Fake recruitment processes may distribute malicious applications or steal credentials.',
  },
  {
    id: 'l3q6', level: 3, category: 'Pretexting',
    question: 'A caller claims to be conducting an urgent security audit and asks for your employee ID and password. What is the best response?',
    options: [
      'Provide both details',
      'Ask for their name and then provide them',
      'Refuse to share credentials and verify the audit through official channels',
      'Send the information in a text message'
    ],
    explanation: 'Pretexting uses a fabricated identity or situation to manipulate people into disclosing information.',
  },
  {
    id: 'l3q7', level: 3, category: 'MFA fatigue',
    question: 'Your phone receives repeated login approval requests while you are not signing in. What may be happening?',
    options: [
      'Your phone is updating',
      'An attacker may be repeatedly attempting authentication to pressure you into approving one',
      'Your account is automatically protected',
      'Your password has expired'
    ],
    explanation: 'MFA fatigue attacks exploit repeated prompts. Deny unexpected requests and report them.',
  },
  {
    id: 'l3q8', level: 3, category: 'Authority manipulation',
    question: 'A person claiming to be a senior manager tells you to bypass the normal approval process. What should you do?',
    options: [
      'Obey because they are senior',
      'Follow established approval and verification procedures',
      'Ask another employee to bypass it',
      'Delete the request'
    ],
    explanation: 'Attackers exploit authority and urgency. Established controls should apply regardless of the requester’s claimed position.',
  },
  {
    id: 'l3q9', level: 3, category: 'Information disclosure',
    question: 'A stranger on a professional networking platform asks for internal network diagrams to understand your job. What is the safest response?',
    options: [
      'Send the diagrams',
      'Share screenshots with passwords hidden',
      'Do not disclose internal information without authorization',
      'Upload the files publicly'
    ],
    explanation: 'Internal architecture details can help attackers plan targeted attacks. Share only approved public information.',
  },
  {
    id: 'l3q10', level: 3, category: 'Verification',
    question: 'A supplier emails new bank details for an upcoming payment. What is the most reliable verification method?',
    options: [
      'Reply to the email',
      'Call a previously verified supplier contact using a known number',
      'Trust the email signature',
      'Send a small test payment'
    ],
    explanation: 'Use a trusted, independently obtained contact method to verify payment changes.',
  },

  // LEVEL 4 — ATTACK SCENARIOS
  {
    id: 'l4q1', level: 4, category: 'QR phishing',
    question: 'A QR code on a café poster opens a page asking for your social media password to access free Wi-Fi. What is the likely threat?',
    options: [
      'Normal Wi-Fi encryption',
      'Credential harvesting through QR-code phishing',
      'A browser update',
      'A harmless advertisement'
    ],
    explanation: 'QR codes can redirect users to malicious websites. A Wi-Fi page should not need your unrelated social media password.',
  },
  {
    id: 'l4q2', level: 4, category: 'OAuth consent phishing',
    question: 'An unfamiliar application offers Google sign-in but requests permission to read all your email. What is the main concern?',
    options: [
      'The app may gain excessive access to sensitive account data',
      'Google accounts cannot use OAuth',
      'Email permissions only affect the application logo',
      'The permission automatically expires in one minute'
    ],
    explanation: 'OAuth permissions can grant third-party applications ongoing access to account data. Review the requested scopes carefully.',
  },
  {
    id: 'l4q3', level: 4, category: 'Session security',
    question: 'You receive a security alert about a successful login from a device you do not recognize. What should you do?',
    options: [
      'Ignore it',
      'Investigate through the official service, secure the account, and revoke suspicious sessions',
      'Reply with your password',
      'Disable all login notifications'
    ],
    explanation: 'Unexpected logins may indicate account compromise. Review sessions, change credentials if necessary, and enable MFA.',
  },
  {
    id: 'l4q4', level: 4, category: 'Cloud phishing',
    question: 'An unfamiliar sender shares a document through a legitimate cloud-storage platform. What should you do?',
    options: [
      'Trust it because the platform is legitimate',
      'Verify the sender and document context before opening it',
      'Download and execute every included file',
      'Share it with the whole organization'
    ],
    explanation: 'Attackers can abuse legitimate cloud services to host phishing links and malicious files.',
  },
  {
    id: 'l4q5', level: 4, category: 'Vendor compromise',
    question: 'An invoice from a known supplier contains changed bank-account details. What is the safest action?',
    options: [
      'Pay using the new details',
      'Verify the change using a previously trusted contact method',
      'Reply to the same email',
      'Ignore all payment controls'
    ],
    explanation: 'Compromised supplier accounts can be used to redirect payments. Verify financial changes independently.',
  },
  {
    id: 'l4q6', level: 4, category: 'Ransomware',
    question: 'Several files suddenly become inaccessible and display unusual extensions. What should you do?',
    options: [
      'Keep opening the files',
      'Follow your incident response procedure, isolate the affected device as directed, and notify security',
      'Delete all logs',
      'Connect backup drives to the device'
    ],
    explanation: 'Unexpected file encryption may indicate ransomware. Isolation and prompt incident reporting help limit damage.',
  },
  {
    id: 'l4q7', level: 4, category: 'Data protection',
    question: 'An employee accidentally sends a spreadsheet containing customer information to an external recipient. What should happen?',
    options: [
      'Ignore it if the recipient is friendly',
      'Report the incident promptly through the organization’s data-breach process',
      'Delete the sent email and assume it is resolved',
      'Post a warning on social media'
    ],
    explanation: 'Accidental disclosure can be a data incident. Prompt reporting allows the organization to assess exposure and take appropriate action.',
  },
  {
    id: 'l4q8', level: 4, category: 'Malicious macros',
    question: 'An unexpected document asks you to enable macros to view its contents. What is the safest response?',
    options: [
      'Enable macros immediately',
      'Verify the document with the sender and follow organizational security policy',
      'Disable endpoint protection',
      'Copy the macros into another document'
    ],
    explanation: 'Malicious documents may use macros to execute harmful code. Do not enable them in unexpected files.',
  },
  {
    id: 'l4q9', level: 4, category: 'Account takeover',
    question: 'You discover that your email forwarding settings have been changed without your permission. What could this indicate?',
    options: [
      'A normal browser feature',
      'Possible account compromise and unauthorized persistence',
      'A routine software update',
      'A harmless email formatting issue'
    ],
    explanation: 'Attackers may create forwarding rules to secretly receive copies of sensitive messages.',
  },
  {
    id: 'l4q10', level: 4, category: 'Incident reporting',
    question: 'You clicked a suspicious link and entered your work password. What should you do first?',
    options: [
      'Wait to see if anything happens',
      'Report it immediately and follow the organization’s credential-compromise procedure',
      'Delete your browser history',
      'Send the password to your manager'
    ],
    explanation: 'Prompt reporting allows the security team to respond. Change compromised credentials through the approved process and revoke affected sessions as directed.',
  },

  // LEVEL 5 — DECISION MAKING
  {
    id: 'l5q1', level: 5, category: 'Spear phishing',
    question: 'An email from an apparent CFO references a real internal project and requests an urgent document review. What is the safest decision?',
    options: [
      'Open the attachment because the project name is correct',
      'Verify the request independently before interacting with the attachment',
      'Forward the email to an external address',
      'Reply with internal project details'
    ],
    explanation: 'Spear phishing uses researched information to appear credible. Context alone does not authenticate the sender.',
  },
  {
    id: 'l5q2', level: 5, category: 'Supply-chain security',
    question: 'You receive an unexpected software update link from a vendor you trust. What is the safest approach?',
    options: [
      'Install it immediately',
      'Obtain the update through the vendor’s official update mechanism and follow verification procedures',
      'Disable endpoint protection first',
      'Run it from an email attachment'
    ],
    explanation: 'Trusted vendors can be impersonated or compromised. Use official distribution channels and appropriate integrity checks.',
  },
  {
    id: 'l5q3', level: 5, category: 'Incident response',
    question: 'Your workstation shows signs of compromise. What is the best response?',
    options: [
      'Delete suspicious files and continue working',
      'Follow incident response instructions, isolate the device as directed, and report immediately',
      'Reinstall the operating system without telling anyone',
      'Connect it to another network'
    ],
    explanation: 'Preserving evidence and following the incident response process help responders investigate and contain the incident.',
  },
  {
    id: 'l5q4', level: 5, category: 'Multi-stage phishing',
    question: 'A calendar invitation from an unknown person contains a link asking you to re-authenticate your Microsoft 365 account. What is the safest decision?',
    options: [
      'Enter your credentials because calendar invitations are trusted',
      'Open the link in a private browser',
      'Do not use the link; verify the invitation and access the service independently',
      'Forward the invitation to colleagues'
    ],
    explanation: 'Attackers can abuse calendar invitations to distribute credential-phishing links.',
  },
  {
    id: 'l5q5', level: 5, category: 'Security reporting',
    question: 'You identify a convincing phishing campaign targeting several colleagues. What action provides the greatest defensive value?',
    options: [
      'Delete only your copy',
      'Reply to the attacker',
      'Report it through the approved security channel and preserve relevant evidence',
      'Publish the malicious link publicly'
    ],
    explanation: 'Reporting helps security teams investigate, block the campaign, and warn other potential targets.',
  },
  {
    id: 'l5q6', level: 5, category: 'Least privilege',
    question: 'A third-party application requests administrator permissions even though it only needs to display a report. What should you do?',
    options: [
      'Grant administrator access',
      'Reject excessive permissions and request the minimum necessary access',
      'Share an administrator account',
      'Disable access controls'
    ],
    explanation: 'Least privilege limits the damage that can result from compromised applications or accounts.',
  },
  {
    id: 'l5q7', level: 5, category: 'Business continuity',
    question: 'A ransomware incident affects several business systems. Why should employees avoid independently restoring files from random backups?',
    options: [
      'Backups are always infected',
      'Uncoordinated restoration may spread risk, overwrite evidence, or interfere with recovery',
      'Restoration is never possible',
      'Only attackers can restore files'
    ],
    explanation: 'Recovery should be coordinated by incident responders using verified backups and an approved recovery plan.',
  },
  {
    id: 'l5q8', level: 5, category: 'Data classification',
    question: 'You need to send confidential company data to an external partner for an approved project. What should you do?',
    options: [
      'Use a personal email account',
      'Use the approved secure transfer method and verify the recipient’s authorization',
      'Upload it to a public folder',
      'Remove the file password and send it openly'
    ],
    explanation: 'Authorized sharing should follow data-classification rules, approved transfer methods, and recipient verification.',
  },
  {
    id: 'l5q9', level: 5, category: 'Credential compromise',
    question: 'A user reports that their password was entered into a fake login page, but MFA is enabled. What should the security team consider?',
    options: [
      'MFA guarantees the account cannot be compromised',
      'The password and possibly the active session may be compromised; investigate and revoke affected sessions',
      'No action is required',
      'Only the browser needs to be restarted'
    ],
    explanation: 'Some phishing techniques can capture credentials and session tokens. Respond by securing the account and investigating active sessions.',
  },
  {
    id: 'l5q10', level: 5, category: 'Security decision',
    question: 'A senior employee requests an exception to a security control because a deadline is approaching. What is the best decision?',
    options: [
      'Disable the control immediately',
      'Ignore the request',
      'Use the formal exception and risk-approval process with appropriate compensating controls',
      'Share another employee’s credentials'
    ],
    explanation: 'Security exceptions should be documented, risk-assessed, approved by authorized people, and protected by suitable compensating controls.',
  },
];

export const QUESTIONS_BY_LEVEL = (level: number) =>
  QUESTIONS.filter(q => q.level === level);