# Week 1: Introduction and the CIA Triad

Cyber security is the practice of protecting computers, phones, networks, applications and data from unauthorized access, damage and theft.

Tools are only part of it. A strong system still fails if someone is tricked into sharing a password, so people and processes matter as much as technology.

## Why it matters

Banking, education, health records and private conversations all depend on digital systems. One weakness can lead to:

- financial loss
- stolen identities and accounts
- leaked private information
- important services going offline

## Main areas

| Area | What it covers |
|---|---|
| Network security | Protecting networks and the traffic moving through them |
| Application security | Finding and fixing weaknesses in websites and apps |
| Information security | Protecting data, whether it is stored or being sent |
| Cloud security | Securing data and services hosted online |
| Security operations (SOC) | Monitoring systems and responding to attacks |
| Penetration testing | Testing systems, with written permission, before attackers do |
| Governance, risk and compliance | Security policies, audits and standards |

## Key terms

| Term | Meaning | Example: your email account |
|---|---|---|
| Asset | Anything of value that needs protection | The account itself |
| Vulnerability | A weakness | A weak password |
| Threat | Anything that can exploit the weakness | An attacker |
| Attack | An actual attempt to exploit it | Guessing the password |
| Risk | The chance of harm, and how serious it would be | Losing the account |

## The CIA Triad

Most security measures protect one or more of these three goals.

| Goal | Meaning | When it fails | Protection |
|---|---|---|---|
| **Confidentiality** | Only authorized people can see the information | An attacker reads your private messages | Strong passwords, two-factor authentication, encryption, access control |
| **Integrity** | Information is accurate and not changed without permission | Someone alters marks in a university database | Hashing, digital signatures, user permissions, audit logs |
| **Availability** | Systems and data are there when needed | A result portal goes down in a denial of service attack | Backups, redundant servers, updates, traffic filtering |

## Think about it

Ransomware encrypts a hospital's patient records. Which part of the CIA Triad is hit first, and why?

<details>
<summary>Answer</summary>

Availability. Doctors cannot open the records at the moment they need them. If the attackers also copied the records, confidentiality is broken too.

</details>

Next: [Week 1 task](task.md)
