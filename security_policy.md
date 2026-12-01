# Security Policy

## TM Hospitality Strategies Cybersecurity Tools Hub

Last Updated: May 2025

## 1. Introduction

This security policy governs the Cybersecurity Tools Hub hosted at [https://tmhsdigtal.github.io/cybersec-tools-hub](https://tmhsdigtal.github.io/cybersec-tools-hub). This policy establishes guidelines for security testing and vulnerability disclosure.

## 2. Authorized Security Testing

### 2.1 Designated Testing Environment

TM Hospitality Strategies explicitly authorizes security testing against this domain **for educational and security improvement purposes**. The primary testing environment is located at:

- [https://tmhsdigtal.github.io/cybersec-tools-hub/test-environment.html](https://tmhsdigtal.github.io/cybersec-tools-hub/test-environment.html)

This page contains intentional vulnerabilities designed for educational purposes.

### 2.2 Authorized Testing Activities

The following testing activities are permitted, limited to the client-side content of this site's own pages:

- Manual web application testing of the test environment page in your own browser (XSS, SQL injection simulation, IDOR, redirects)
- Inspecting and modifying requests with a local intercepting proxy (OWASP ZAP, Burp Suite) at a low, manual rate
- Reviewing page source and scripts

### 2.3 Out of Scope

This site is hosted on GitHub Pages. The servers, network, and services that host it belong to GitHub, and the site owner cannot authorize testing against them. The following are **not** authorized by this policy:

- Port scanning, network mapping, or service fingerprinting of the hosting infrastructure
- Automated or active vulnerability scanning (e.g. ZAP active scan, `nmap --script`)
- Any testing of GitHub systems, which is governed by GitHub's own terms and security policies

To practice network scanning, use `scanme.nmap.org`, which the Nmap project provides for this purpose, or a local lab such as OWASP Juice Shop.

### 2.4 Testing Limitations

Security testing must:

- Be limited to the client-side content of this site's pages
- Not disrupt service availability for other users
- Not attempt to exfiltrate or compromise any legitimate user data
- Not perform denial of service (DoS) attacks
- Not attempt to gain access to underlying GitHub Pages infrastructure

## 3. Vulnerability Disclosure

### 3.1 Reporting Process

If you discover a vulnerability that is not part of the intentional test environment:

1. Document the vulnerability using the provided [Vulnerability Report Template](tools/VULNERABILITY_REPORT_TEMPLATE.md)
2. Submit it privately through GitHub's [private vulnerability reporting](https://github.com/TMHSDigital/csec_demo_site/security/advisories/new) (do not open a public issue)
3. Allow a reasonable timeframe for acknowledgment (typically 48-72 hours)

### 3.2 Responsible Disclosure

TM Hospitality Strategies is committed to:

- Acknowledging receipt of vulnerability reports
- Providing updates on the remediation process
- Giving proper credit to security researchers who responsibly disclose vulnerabilities

### 3.3 Disclosure Timeline

- Initial response: 48-72 hours
- Vulnerability assessment: 1-2 weeks
- Remediation timeline: Depends on severity and complexity

## 4. Good-Faith Research

For security researchers who comply with this policy, TM Hospitality Strategies:

- Will not pursue legal action for testing of this site's own client-side content within the scope above
- Will acknowledge contributions (if desired)

This commitment covers only TM Hospitality Strategies and this site's content. It cannot grant permission on behalf of GitHub or any other third party.

## 5. Contact Information

For security-related communication:

- Private vulnerability report: [github.com/TMHSDigital/csec_demo_site/security/advisories/new](https://github.com/TMHSDigital/csec_demo_site/security/advisories/new)
- Security.txt: [/.well-known/security.txt](/.well-known/security.txt)

## 6. Policy Updates

This policy may be updated periodically. Check the "Last Updated" date at the top of this document. 