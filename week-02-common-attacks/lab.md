# Week 2 lab: Why weak passwords fall first

**Time:** about 20 minutes
**You need:** a computer with Python 3 and the file [password_lab.py](password_lab.py)

Websites should not store your password itself. They store a hash, a value that is easy to calculate from the password but cannot simply be reversed. So how do attackers still recover passwords after a leak? They guess, hash the guess, and compare.

In this lab you run that attack on four invented accounts inside one Python file. It never touches a real account or the internet.

## 1. Predict

Open `password_lab.py` and look at the four passwords under `ACCOUNTS`. Write down which ones you think will be found.

## 2. Run it

```bash
python password_lab.py
```

One run on a laptop printed this. Your speeds will be different.

```text
Part 1: dictionary attack on the invented accounts

  student1: found '123456' after 9 guesses
  student2: found 'pakistan' after 41 guesses
  student3: found 'Pakistan1' after 44 guesses
  student4: not found after 80 guesses

Part 2: how fast can this computer guess?

  SHA-256:      623,007 guesses per second
  scrypt:            17 guesses per second
  scrypt is about 37,121 times slower to attack here
```

## 3. Understand it

**Part 1.** `Pakistan1` has a capital letter and a number, so many sites would accept it. It was found three guesses after `pakistan`, because attackers try the same small changes that people make. The last password is long and is not built from one common word, so this list never reaches it.

**Part 2.** The way a site stores passwords matters too. SHA-256 is designed to be fast, which helps the attacker. scrypt is designed to be slow, so each guess costs far more time. It also uses a **salt**, a random value for each user, so two people with the same password get different hashes.

These speeds come from simple Python code. Real attackers use graphics cards and are much faster.

## 4. Change it

1. Replace `student4` with another **invented** password. Can you make one that looks strong but is still found?
2. Add three words to `WORDLIST` that people in your city might use. Does anything change?
3. Add a new ending, such as `"2026"`, to `variations`. How many guesses does `student4` take now?

## 5. Questions

1. Why was `Pakistan1` almost as weak as `pakistan`?
2. "Not found" appeared for `student4`. Does that prove the password is safe?
3. How does a password manager help against this attack?

<details>
<summary>Answers</summary>

1. It is a common word with a predictable change. Attack tools try those changes automatically.
2. No. It only means this small list did not contain it. A bigger list or a leaked copy of the password could still find it.
3. It creates a long random password for every site, so there is no common word to guess, and one leaked password does not open your other accounts.

</details>

## Stay safe

- Use invented passwords only. Never type a real one into this file.
- Trying passwords on someone else's account is a crime, even if you guess correctly.

Back to [the notes](README.md) or [the course](../README.md)
