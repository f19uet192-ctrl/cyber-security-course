# Week 3: Networking basics

## What happens when you press Enter?

You type `example.com` and the page appears in under a second. In that time your device answers four questions:

| Question | Who answers it |
|---|---|
| What is the address of this name? | DNS turns the name into an IP address |
| Which device do I go to? | The IP address, with routers passing the data along the way |
| Which service on that device? | The port number, for example 443 for a secure website |
| How do we talk to each other? | A protocol, such as HTTPS |

Think of visiting a friend's flat. The contact list gives you the address (DNS), the building is the IP address, the flat number is the port, and the language you speak inside is the protocol.

## IP address: where is the device?

An IP address is a number that identifies a device on a network, so that data knows where to go.

| Type | Meaning |
|---|---|
| IPv4 | Four numbers from 0 to 255, for example `192.168.1.10` |
| IPv6 | A newer and much longer format, created because IPv4 is running out |
| Private address | Used inside your home or university network. Common ranges start with 192.168, 10, or 172.16 to 172.31 |
| Public address | Used on the internet. Devices on one home Wi-Fi usually share one public IPv4 address |
| `127.0.0.1` | Your own device, also called localhost |

## Ports: which door on the device?

One device can run many services. A port number from 0 to 65535 tells the data which one it is for.

| Port | Service | Used for |
|---|---|---|
| 22 | SSH | Secure remote login to a server |
| 25 | SMTP | Sending email between mail servers |
| 53 | DNS | Finding the address of a name |
| 80 | HTTP | Websites without encryption |
| 443 | HTTPS | Websites with encryption |
| 3389 | RDP | Windows Remote Desktop |

**Security link:** every open port is a door. A door nobody needs should be closed.

## DNS: the phone book of the internet

People remember names, computers use numbers. DNS (Domain Name System) connects the two:

1. Your device first checks whether it already remembers the address (cache).
2. If not, it asks a DNS resolver, usually run by your internet provider or a public service.
3. The resolver finds the answer and returns the IP address.
4. Your browser connects to that address.

**What can go wrong:** in DNS spoofing, an attacker supplies a false answer, so the correct name leads to the wrong computer.

## HTTP and HTTPS: how the page travels

Your browser sends a request and the server sends back a response with a status code.

| Code | Meaning |
|---|---|
| 200 OK | The request worked |
| 301 / 302 | The page has moved, go to another address |
| 403 Forbidden | You are not allowed to see this |
| 404 Not Found | There is no such page |
| 500 Server Error | Something broke on the server |

HTTP sends data as readable text. HTTPS encrypts it, so others on the same Wi-Fi cannot read your password or change the page on the way.

**Common mistake:** HTTPS means the connection is private. It does not mean the website is honest. Phishing sites use HTTPS too, so always read the domain name.

## Reading a web address

```text
https://portal.university.example/results
```

| Part | Meaning |
|---|---|
| `portal` | The subdomain. The domain owner can write anything here |
| `university.example` | The real domain. This is the part to check |
| `/results` | The page on that site |

## Question

A link says `https://yourbank.secure-login.example` and shows a padlock. Would you trust it, and why?

Write down your reason. The answer will be added after Sunday 3 January 2027.

## Stay safe

- Look at your own device and network only. Do not scan or test your university, office or neighbour's network without written permission.
- Do not share your public IP address with strangers.

Next: [Week 3 task](task.md)
