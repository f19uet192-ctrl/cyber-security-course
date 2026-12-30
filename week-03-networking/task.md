# Week 3 task: Find your address

**Time:** about 15 minutes
**You need:** your own laptop. On a phone, do parts 1 and 4

[The notes](README.md) cover IP addresses, DNS and ports. Here you see all three working on your own device.

## 1. Find your address

| Device | What to do |
|---|---|
| Windows | Open Command Prompt, type `ipconfig` and look for "IPv4 Address" |
| Linux | Type `ip a` |
| macOS | Type `ifconfig` |
| Phone | Open **Settings > Wi-Fi**, tap your network and look for "IP address". The menu differs between phones |

Does it start with 192.168, 10, or 172.16 to 172.31? Then it is a private address.

## 2. Ask DNS a question

```bash
nslookup example.com
```

Ignore the first "Server" and "Address" lines, they belong to the DNS server you asked. The addresses under "Name: example.com" are the answer.

If it says "request timed out", run it once more.

## 3. See the doors in use (Windows)

Open any website in your browser, then type this in Command Prompt:

```bat
netstat -n | findstr :443
```

Each line is a connection using port 443, the HTTPS door. The number after the last colon in the third column is the port on the other computer. How many lines do you get?

## 4. Which address is safe?

Your bank's real website is `yourbank.example`. Only one of these is safe to log in to:

```text
A  https://yourbank.example.verify-now.example/login
B  http://www.yourbank.example/login
C  https://www.yourbank.example/login
D  https://www.yourbamk.example/login
```

These addresses are invented, so do not try to open them.

**Hint:** start at the first single slash after the name and read backwards.

Write down your choice and what is wrong with the other three. The answer will be added after Sunday 3 January 2027.

## Stay safe

- Run these commands on your own device only. Looking into someone else's network without permission is a crime.
- Do not share your public IP address or screenshots of your network details.

Back to [the course](../README.md)
