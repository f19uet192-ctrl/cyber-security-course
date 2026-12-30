"""Week 2 lab: why weak passwords fall first.

Everything here is made up and stays in this file. The script never reads
real accounts, never uses the network, and needs no extra packages.

Run it with:  python password_lab.py
"""

import hashlib
import os
import time

# Four invented accounts. Change these passwords and run the lab again.
ACCOUNTS = {
    "student1": "123456",
    "student2": "pakistan",
    "student3": "Pakistan1",
    "student4": "river-candle-orbit-47",
}

# A tiny wordlist. Real ones hold millions of leaked passwords.
WORDLIST = [
    "password", "123456", "qwerty", "admin", "welcome",
    "pakistan", "lahore", "cricket", "iloveyou", "football",
]


def fast_hash(password):
    """SHA-256 with no salt. Quick to compute, so a poor choice for passwords."""
    return hashlib.sha256(password.encode()).hexdigest()


def slow_hash(password, salt):
    """scrypt with a salt. Built to make every single guess expensive."""
    return hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1).hex()


def variations(word):
    """The small changes people make when a site asks for a stronger password."""
    yield word
    yield word.capitalize()
    for ending in ("1", "123", "!"):
        yield word + ending
        yield word.capitalize() + ending


def dictionary_attack(stolen_hash, wordlist):
    """Return (password, guesses). The password is None if nothing matched."""
    guesses = 0
    for word in wordlist:
        for guess in variations(word):
            guesses += 1
            if fast_hash(guess) == stolen_hash:
                return guess, guesses
    return None, guesses


def guesses_per_second(hash_function, seconds=1.0):
    """Count how many guesses this computer can check in about one second."""
    count = 0
    start = time.perf_counter()
    while time.perf_counter() - start < seconds:
        hash_function(f"guess{count}")
        count += 1
    return count / (time.perf_counter() - start)


def main():
    print("Part 1: dictionary attack on the invented accounts\n")
    for name, password in ACCOUNTS.items():
        found, guesses = dictionary_attack(fast_hash(password), WORDLIST)
        result = f"found '{found}'" if found else "not found"
        print(f"  {name}: {result} after {guesses} guesses")

    print("\nPart 2: how fast can this computer guess?\n")
    salt = os.urandom(16)
    fast = guesses_per_second(fast_hash)
    slow = guesses_per_second(lambda guess: slow_hash(guess, salt))
    print(f"  SHA-256: {fast:>12,.0f} guesses per second")
    print(f"  scrypt:  {slow:>12,.0f} guesses per second")
    print(f"  scrypt is about {fast / slow:,.0f} times slower to attack here")


if __name__ == "__main__":
    main()
