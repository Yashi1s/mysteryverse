// screens/EscapeQuizScreen.js
// MysteryVerse Escape Room - 4 rooms x 5 levels x 10 questions each
import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Animated,
  Dimensions, ScrollView, Platform, Share,
} from 'react-native';
import * as Speech from 'expo-speech';

const { width } = Dimensions.get('window');

const ROOM_QUESTIONS = {
  cipher: {
    name: "Cipher Chamber",
    emoji: "🔐",
    color: "#7B2FBE",
    levels: [
      // Level 1
      [
        { q: "What does ROT13 do to letters?", opts: ["Shifts each letter by thirteen","Swaps uppercase and lowercase","Reverses binary representation","Converts letters to numbers"], ans: 0, exp: "ROT13 rotates every letter 13 places forward. A→N, B→O. Applying it twice gives back the original." },
        { q: "Which cipher uses a fixed letter shift?", opts: ["Vigenere uses a keyword","Caesar uses a fixed shift","Rail fence uses zigzag rows","Playfair uses a 5×5 grid"], ans: 1, exp: "Caesar cipher shifts every letter by the same key value. Julius Caesar himself used a shift of 3." },
        { q: "What is plaintext in cryptography?", opts: ["Text written in a plain font","A file with no extension","The original unencrypted message","Compressed text data"], ans: 2, exp: "Plaintext is the original readable message. After encryption it becomes ciphertext." },
        { q: "What does Base64 encoding do?", opts: ["Compresses data to save space","Encrypts data with a key","Hashes data for integrity","Converts binary to printable ASCII"], ans: 3, exp: "Base64 encodes binary using 64 printable characters so binary can travel safely through text protocols." },
        { q: "What key length is considered strong today?", opts: ["128-bit or higher is strong","40-bit keys are sufficient","56-bit is the industry standard","64-bit is modern enough"], ans: 0, exp: "128-bit keys produce 2^128 combinations, making brute-force attacks computationally infeasible." },
        { q: "What is a cipher algorithm?", opts: ["A secure network protocol","Transforms plaintext to ciphertext","A type of digital signature","A data compression formula"], ans: 1, exp: "A cipher is an algorithm that converts readable text into unreadable form and back again." },
        { q: "What is a cryptographic key?", opts: ["A database primary key","A network authentication token","Secret value controlling the cipher","A stored password hash"], ans: 2, exp: "A cryptographic key is the secret value used by the cipher to encrypt and decrypt data." },
        { q: "What does ASCII stand for?", opts: ["Advanced Secure Coding Interface","Applied Standard Character Index","Automated System Computer Instruction","American Standard Code Interchange"], ans: 3, exp: "ASCII maps 128 characters (letters, digits, symbols) to numbers 0–127." },
        { q: "Which is a symmetric-key algorithm?", opts: ["AES uses one shared key","RSA uses public/private keys","ECC uses elliptic curves","Diffie-Hellman exchanges keys"], ans: 0, exp: "AES (Advanced Encryption Standard) uses the same key for both encryption and decryption." },
        { q: "What does a hash function create?", opts: ["Random encryption keys","A fixed-size data fingerprint","Compressed file copies","Secure network connections"], ans: 1, exp: "A hash produces a fixed-length digest from any input. It is one-way and cannot be reversed." },
      ],
      // Level 2
      [
        { q: "Why is Vigenere stronger than Caesar?", opts: ["Needs much longer keys","Encrypts numbers as well","Uses multiple shifts via keyword","Uses a random number generator"], ans: 2, exp: "Vigenere uses a keyword where each letter defines a different Caesar shift — polyalphabetic substitution." },
        { q: "How is XOR used in encryption?", opts: ["Compares two file checksums","Sorts encrypted data blocks","Verifies certificate chains","Combines plaintext with key bits"], ans: 3, exp: "XOR is core to stream ciphers. XOR plaintext ⊕ keystream = ciphertext; XOR again with same key recovers plaintext." },
        { q: "What does a password salt do?", opts: ["Prevents identical password hashes","Adds extra encryption rounds","Creates an expiry timestamp","Compresses the hashed output"], ans: 0, exp: "Salt is a random value added before hashing. It defeats rainbow tables and gives each user a unique hash." },
        { q: "Why use an Initialization Vector (IV)?", opts: ["Stores the encryption key","Same plaintext encrypts differently","Verifies the sender's identity","Compresses ciphertext output"], ans: 1, exp: "An IV is a random value ensuring the same plaintext encrypted twice gives different ciphertexts." },
        { q: "Which encoding is used for email attachments?", opts: ["UTF-8 supports all Unicode","Hex uses readable hex digits","Base64 encodes binary safely","Raw binary is sent directly"], ans: 2, exp: "Base64 is used by MIME to encode binary attachments into text that email systems can handle." },
        { q: "What is the Playfair cipher based on?", opts: ["Prime number multiplication","A rotating alphabet disk","Binary XOR operations","A 5×5 matrix of letters"], ans: 3, exp: "Playfair uses a 5×5 letter grid to encrypt pairs of letters (digraphs), resisting frequency analysis." },
        { q: "What is frequency analysis?", opts: ["Studies letter patterns in ciphertext","Measures encryption throughput","Measures key generation rate","Analyzes network traffic volume"], ans: 0, exp: "Frequency analysis exploits the fact that E is most common in English to guess substitution mappings." },
        { q: "What does UTF-8 support beyond ASCII?", opts: ["Only western alphabets","All Unicode non-Latin scripts","Numbers and symbols only","ASCII with error checking"], ans: 1, exp: "UTF-8 encodes all 1.1 million Unicode code points, supporting every writing system and emojis." },
        { q: "Which hash algorithm outputs 256 bits?", opts: ["MD5 outputs 128 bits","SHA-1 outputs 160 bits","SHA-256 outputs 256 bits","CRC32 outputs 32 bits"], ans: 2, exp: "SHA-256 produces a 256-bit hash. It is widely used in TLS, Bitcoin, and digital certificates." },
        { q: "What is a one-time pad cipher?", opts: ["A single-use login token","A temporary certificate","A disposable hardware token","Key length equals message length"], ans: 3, exp: "The one-time pad XORs each plaintext bit with a truly random key of equal length. If never reused, theoretically unbreakable." },
      ],
      // Level 3
      [
        { q: "What is asymmetric encryption?", opts: ["Two linked keys: public/private","Encrypts faster than decryption","Encrypts only partial data","Different algorithms per byte"], ans: 0, exp: "Asymmetric crypto uses a public key to encrypt and a private key to decrypt." },
        { q: "What math makes RSA hard to break?", opts: ["Discrete logarithm problem","Factoring large primes is hard","Solving elliptic equations","Computing hash collisions"], ans: 1, exp: "RSA security relies on how hard it is to factor the product of two large prime numbers." },
        { q: "What is a digital signature for?", opts: ["Encrypting file contents","Speeding up encryption","Verifying authenticity and integrity","Storing passwords securely"], ans: 2, exp: "A digital signature uses a private key to sign. Anyone with the public key can verify authenticity." },
        { q: "What does a Certificate Authority do?", opts: ["Generates random secret keys","Stores private keys safely","Compresses SSL certificates","Vouches for public key owners"], ans: 3, exp: "A CA issues digital certificates binding a public key to an identity, enabling browser HTTPS trust." },
        { q: "What is a rainbow table attack?", opts: ["Precomputed hash-to-password maps","Brute-forcing all possible keys","Injecting malicious payloads","Intercepting network packets"], ans: 0, exp: "Rainbow tables map hashes back to passwords. Salting makes precomputation impossible per user." },
        { q: "What does Perfect Forward Secrecy ensure?", opts: ["Encryption is forever unbreakable","Past sessions stay safe if key leaks","All users get equal encryption","Keys are always truly random"], ans: 1, exp: "PFS generates ephemeral session keys. A compromised server key cannot decrypt past sessions." },
        { q: "What is a hash collision?", opts: ["Two files with identical content","A hash that matches a password","Two inputs produce same hash","An overflow in hash table"], ans: 2, exp: "A collision: two different inputs produce the same hash. MD5 and SHA-1 have known collisions." },
        { q: "What is steganography?", opts: ["Writing code in invisible ink","A type of symmetric encryption","Compressing encrypted data","Hiding data inside ordinary files"], ans: 3, exp: "Steganography hides the existence of a message — e.g., embedding text in image pixel bits." },
        { q: "What is key stretching?", opts: ["Hashing repeatedly to slow attacks","Making encryption keys longer","Distributing keys across servers","Generating keys from biometrics"], ans: 0, exp: "Key stretching (PBKDF2, bcrypt, Argon2) hashes many times, making each password guess slower." },
        { q: "What is Diffie-Hellman used for?", opts: ["Encrypting email messages","Sharing a secret over public channel","Creating digital signatures","Verifying software integrity"], ans: 1, exp: "Diffie-Hellman lets two parties establish a shared secret over an insecure channel without transmitting it." },
      ],
      // Level 4
      [
        { q: "What is an elliptic curve in ECC?", opts: ["A curved display for keys","A graphical encryption tool","Curve y²=x³+ax+b over a field","Encryption key in curve shape"], ans: 2, exp: "ECC uses points on an elliptic curve. Its discrete log problem gives security with smaller keys." },
        { q: "What does HMAC add over a plain hash?", opts: ["Faster computation speed","Larger hash output size","Multi-layer encryption support","Authentication using secret key"], ans: 3, exp: "HMAC combines a message with a secret key before hashing, preventing forgery without the key." },
        { q: "What is a meet-in-the-middle attack?", opts: ["Encrypts both directions simultaneously","Needs physical access to hardware","Intercepts all network packets","Guesses keys from ciphertexts"], ans: 0, exp: "Meet-in-the-middle encrypts from one end and decrypts from the other to reduce search space." },
        { q: "What is a cryptographic nonce?", opts: ["A weak encryption key","A number used only once","An expired certificate","A failed decryption result"], ans: 1, exp: "A nonce is a random or sequential value in messages to prevent replay attacks." },
        { q: "How do ECB and CBC cipher modes differ?", opts: ["ECB is faster; CBC is larger","ECB uses keys; CBC uses IVs","ECB independent; CBC chains blocks","ECB is for images; CBC for text"], ans: 2, exp: "ECB encrypts each block independently (insecure). CBC XORs each block with the previous ciphertext." },
        { q: "What is a side-channel attack?", opts: ["Attacks unpatched vulnerabilities","Injects malicious certificates","Breaks encryption quantumly","Exploits timing or power leaks"], ans: 3, exp: "Side-channel attacks infer secrets from physical signals — timing, power draw, EM emissions." },
        { q: "What is a padding oracle attack?", opts: ["Uses errors to decrypt byte-by-byte","Attacks weak padding algorithms","Adds fake data to ciphertext","Attacks blockchain padding"], ans: 0, exp: "Padding oracle attacks exploit servers that reveal whether decrypted data has valid padding." },
        { q: "What is the birthday paradox in crypto?", opts: ["Ciphers stronger on birthdays","Collisions found after ~2^(n/2)","Keys made same day always match","Random keys repeat on birthdays"], ans: 1, exp: "Birthday paradox: collisions in an n-bit hash are found after ~2^(n/2) attempts, not 2^n." },
        { q: "What is a zero-knowledge proof?", opts: ["Proving you know nothing","Encryption with no key","Proving knowledge without revealing secret","A protocol with no authentication"], ans: 2, exp: "Zero-knowledge proofs let a prover convince a verifier they know a secret without revealing it." },
        { q: "What is homomorphic encryption?", opts: ["Encryption across multiple devices","Encrypting via biological patterns","Both parties share one key","Computing on encrypted data directly"], ans: 3, exp: "Homomorphic encryption lets you compute on ciphertext and get the same result as on plaintext." },
      ],
      // Level 5
      [
        { q: "What does lattice-based crypto resist?", opts: ["Quantum attacks via Shor's algorithm","Traditional brute-force attacks","Side-channel power analysis","Distributed denial-of-service"], ans: 0, exp: "Lattice-based crypto is believed hard even for quantum computers — it is post-quantum secure." },
        { q: "Why does Shor's algorithm threaten RSA?", opts: ["Finds hash collisions faster","Factors integers polynomially on quantum","Solves elliptic curves faster","Brute-forces any key quickly"], ans: 1, exp: "Shor's algorithm factors large integers in polynomial time on a quantum computer, breaking RSA." },
        { q: "What is a key derivation function?", opts: ["Generates public/private key pairs","Distributes keys across servers","Derives strong keys from passwords","Compresses keys for storage"], ans: 2, exp: "A KDF (HKDF, PBKDF2) takes input material and produces cryptographically strong keys." },
        { q: "What does authenticated encryption provide?", opts: ["Biometric-protected encryption","Authentication before decrypting","Multi-factor encrypted login","Confidentiality and integrity together"], ans: 3, exp: "Authenticated encryption (AES-GCM) provides secrecy and tamper detection simultaneously." },
        { q: "What is threshold secret sharing?", opts: ["Any k-of-n shares reconstruct secret","Sharing secrets with all users","Encrypting with threshold length","A multi-signature scheme"], ans: 0, exp: "Shamir's Secret Sharing splits a secret into n shares where any k shares can reconstruct it." },
        { q: "How does a stream cipher differ from block?", opts: ["Stream ciphers use longer keys","Stream encrypts bit by bit","Block ciphers are always faster","Stream ciphers use more memory"], ans: 1, exp: "Stream ciphers (ChaCha20) process one bit/byte at a time. Block ciphers (AES) process fixed chunks." },
        { q: "What is a chosen-plaintext attack?", opts: ["Randomly guessing the plaintext","Using only ciphertext to attack","Attacker chooses plaintexts; observes ciphertexts","Stealing plaintext from memory"], ans: 2, exp: "In a CPA the attacker chooses arbitrary plaintexts, gets their encryptions, then deduces the key." },
        { q: "What is the Signal Protocol used for?", opts: ["Routing encrypted network traffic","Hardware token authentication","An HTTPS mobile extension","End-to-end encrypted messaging"], ans: 3, exp: "The Signal Protocol combines X3DH and Double Ratchet for end-to-end encrypted messaging." },
        { q: "What is a pseudorandom function (PRF)?", opts: ["Output indistinguishable from random","Generates truly random numbers","A function generating primes","A random prime-seeded function"], ans: 0, exp: "A PRF produces output computationally indistinguishable from random. Used in MACs, KDFs, stream ciphers." },
        { q: "What is certificate pinning?", opts: ["Attaching security tags physically","Hardcoding certs; rejecting others","Pinning expiry to server uptime","A CA validation technique"], ans: 1, exp: "Certificate pinning makes an app accept only specific certificates, blocking MITM even with fraudulent CAs." },
      ],
    ],
  },

  bugbunker: {
    name: "Bug Bunker",
    emoji: "🐛",
    color: "#D44000",
    levels: [
      // Level 1
      [
        { q: "What is a syntax error?", opts: ["A mistake in program logic","Wrong user-input handling","Violates language grammar rules","Runtime crash from memory"], ans: 2, exp: "Syntax errors break language grammar. The compiler/interpreter catches them before running." },
        { q: "What does NullPointerException mean?", opts: ["Stack overflow from recursion","Array index out of bounds","Uninitialized pointer in C","Using a null object reference"], ans: 3, exp: "NPE occurs when you call a method or access a field on a null object reference in Java." },
        { q: "What is an off-by-one error?", opts: ["Loop iterates once too many","Missing a semicolon somewhere","Using the wrong variable name","Returning an incorrect data type"], ans: 0, exp: "Off-by-one errors use < instead of <= or start at index 1 instead of 0." },
        { q: "What is a runtime error?", opts: ["Error detected pre-compilation","Error occurring during execution","A linter warning found","A program architecture flaw"], ans: 1, exp: "Runtime errors happen during execution — e.g., division by zero or null dereference." },
        { q: "What does 'undefined variable' mean?", opts: ["A variable holding zero value","Variable declared but not assigned","Using a name never declared","Global accessed from local scope"], ans: 2, exp: "Undefined variable error: code references a name that was never declared in the current scope." },
        { q: "What is an infinite loop?", opts: ["Loop running exactly once","A loop inside recursion","Loop skipping alternate steps","Exit condition never becomes true"], ans: 3, exp: "An infinite loop's exit condition never becomes false — often due to a missing increment step." },
        { q: "What causes a stack overflow error?", opts: ["Call stack exceeds maximum size","Writing too much data to disk","Buffer exceeding allocation","Integer variable overflowing"], ans: 0, exp: "Stack overflow occurs when function calls nest too deeply — typically from unbounded recursion." },
        { q: "What does 'index out of bounds' mean?", opts: ["Query returned no results","Accessing an invalid array position","Variable exceeds its maximum","Pointer past allocated memory"], ans: 1, exp: "Array index out of bounds: you tried to access index -1 or index >= array length." },
        { q: "What is a logic error?", opts: ["Won't compile due to syntax","Error in documentation","Runs but gives wrong results","A network connection failure"], ans: 2, exp: "Logic errors run without crashing but produce wrong output because the algorithm is incorrect." },
        { q: "What is debugging?", opts: ["Removing insects from servers","Writing unit test cases","Optimizing code performance","Finding and fixing code errors"], ans: 3, exp: "Debugging systematically identifies the root cause of a bug and fixes it." },
      ],
      // Level 2
      [
        { q: "What is a memory leak?", opts: ["Memory allocated but never freed","Program using too much CPU","RAM chip vulnerability","Data written to wrong location"], ans: 0, exp: "Memory leaks occur when a program allocates memory but loses all references without freeing it." },
        { q: "What does a segmentation fault indicate?", opts: ["Program ran out of disk space","Accessing memory without permission","Floating point error occurred","Segment size was exceeded"], ans: 1, exp: "Segfaults occur when a program accesses memory outside its allocated segment." },
        { q: "What is a race condition?", opts: ["Two threads computing the same thing","A CPU scheduling algorithm","Behavior depends on thread timing","Competing network requests"], ans: 2, exp: "Race conditions occur when multiple threads access shared data without proper synchronization." },
        { q: "What is a deadlock?", opts: ["An infinite loop that stops","Program crashing on startup","A database query never returns","Threads waiting on each other"], ans: 3, exp: "Deadlock: Thread A holds Lock 1 waiting for Lock 2 while Thread B holds Lock 2 waiting for Lock 1." },
        { q: "What is integer overflow?", opts: ["Result exceeds maximum storable value","Dividing an integer by zero","Using integers instead of floats","Integer array running out of space"], ans: 0, exp: "Integer overflow: a value exceeds the type's maximum (127+1 in int8 wraps to -128)." },
        { q: "What is a buffer overflow?", opts: ["Overflow in a message queue","Writing past buffer end into memory","Database buffer too small","Network packets too large"], ans: 1, exp: "Buffer overflows write past a fixed-size buffer. Attackers can overwrite return addresses." },
        { q: "What is undefined behavior in C++?", opts: ["Code that has not been written","Functions without return values","Standard doesn't define the outcome","Variables used before they're declared"], ans: 2, exp: "Undefined behavior means the C++ standard places no constraints on what happens, enabling subtle bugs." },
        { q: "What is a dangling pointer?", opts: ["Pointer with a null value","Pointer to the last element","An uninitialized pointer","References freed or out-of-scope memory"], ans: 3, exp: "A dangling pointer points to freed memory. Using it causes crashes or security vulnerabilities." },
        { q: "How do compiler warnings differ from errors?", opts: ["Errors stop build; warnings flag suspicious","Warnings are fatal errors","There is no functional difference","Errors are runtime only"], ans: 0, exp: "Errors prevent compilation. Warnings flag suspicious code that still compiles but may be wrong." },
        { q: "What is a heisenbug?", opts: ["A quantum computing error","Bug disappears when debugging it","A hardware-specific memory bug","An intermittent network bug"], ans: 1, exp: "Heisenbugs change behavior when you add debug logging — often due to timing sensitivities." },
      ],
      // Level 3
      [
        { q: "What is use-after-free?", opts: ["Reading a file after closing","Using an API after deprecation","Accessing freed memory dangerously","Accessing a variable after scope"], ans: 2, exp: "Use-after-free reads/writes memory after it was freed. Attackers controlling that memory gain code execution." },
        { q: "What is a type confusion bug?", opts: ["Mixing integer and float values","Using the wrong variable type","Casting incompatible primitive types","Memory accessed as wrong type"], ans: 3, exp: "Type confusion: code accesses memory as a different type than the one originally stored there." },
        { q: "What is a format string vulnerability?", opts: ["User input used as printf format","Invalid characters in filename","Malformed XML or JSON input","SQL query missing quotes"], ans: 0, exp: "When user-controlled strings are used as printf format strings, attackers can read/write arbitrary memory." },
        { q: "What is taint analysis?", opts: ["Analyzing code visual issues","Tracking untrusted input flows","Finding color encoding bugs","Detecting heap memory corruption"], ans: 1, exp: "Taint analysis marks user-controlled data and tracks how it flows to sensitive sinks like SQL queries." },
        { q: "What is fuzzing used for?", opts: ["Adding delays to find race conditions","Testing performance under load","Generating malformed input to crash","Simulating network failures"], ans: 2, exp: "Fuzzing feeds programs random or malformed inputs at high speed, triggering crashes that reveal bugs." },
        { q: "What is symbolic execution?", opts: ["Running code with symbolic names","Analyzing symbols in binaries","Tracing call symbols in a binary","Exploring all code paths symbolically"], ans: 3, exp: "Symbolic execution runs programs with symbolic values to automatically find bug-triggering inputs." },
        { q: "What is a double-free bug?", opts: ["Freeing same memory block twice","Allocating memory twice over","Using two free() calls in a row","Freeing memory before allocation"], ans: 0, exp: "Double-free corrupts the heap allocator's metadata. Attackers can exploit it for code execution." },
        { q: "What is static analysis?", opts: ["Reviewing code that is unchanged","Analyzing source without executing it","Profiling code at rest","Checking only code style"], ans: 1, exp: "Static analysis tools examine source code without running it, finding null dereferences and security issues." },
        { q: "What is a regression bug?", opts: ["A performance bug in loops","A statistical test outlier","Code change breaks working functionality","A bug reverting behavior"], ans: 2, exp: "Regression bugs appear when a code change accidentally breaks something that previously worked." },
        { q: "How do null deref and uninit read differ?", opts: ["Both are identical violations","Null deref is compile-time only","One only occurs in Java","Null=address 0; uninit=garbage value"], ans: 3, exp: "Null dereference reads through a null pointer. Uninitialized read uses a variable with garbage stack data." },
      ],
      // Level 4
      [
        { q: "What is a TOCTTOU bug?", opts: ["Race between check-time and use-time","A timing attack on crypto keys","Bug triggered at specific clock times","Memory bug worsening over time"], ans: 0, exp: "TOCTTOU: you check a file's permissions, then an attacker swaps the file before you open it." },
        { q: "What is an integer sign-extension bug?", opts: ["Mismatched sign UI conventions","Signed value widened incorrectly","Mixing signed and unsigned types","Overflow in signed arithmetic"], ans: 1, exp: "Sign extension converts a signed char -1 (0xFF) to int 0xFFFFFFFF, causing huge unexpected indices." },
        { q: "What is a heap spray attack?", opts: ["Spraying heap to detect leaks","Overflowing heap to corrupt memory","Filling heap with exploit shellcode","Exhausting heap by allocation"], ans: 2, exp: "Heap spray fills the heap with shellcode so a jump anywhere in the heap likely lands in the payload." },
        { q: "What is Return-Oriented Programming?", opts: ["Programming patterns for reuse","Reversing compiled programs","Object-oriented with return types","Chaining code gadgets for execution"], ans: 3, exp: "ROP chains short code snippets (gadgets) ending in RET to bypass DEP/NX memory protections." },
        { q: "What is ASLR in operating systems?", opts: ["Randomizing memory region addresses","Randomizing variable names in code","Encrypting memory addresses on write","Randomizing instruction order"], ans: 0, exp: "ASLR randomizes the base addresses of stack, heap, and libraries each run to hinder exploits." },
        { q: "How do concurrency and sequential bugs differ?", opts: ["Concurrency bugs are always worse","Concurrency needs thread interleavings","Sequential bugs only single-thread","They are the same bug renamed"], ans: 1, exp: "Sequential bugs are deterministic. Concurrency bugs require specific thread scheduling to reproduce." },
        { q: "What is differential debugging?", opts: ["Comparing two separate algorithms","Debugging across multiple machines","Finding minimal change introducing bug","Using two debuggers simultaneously"], ans: 2, exp: "Differential debugging (e.g., git bisect) binary-searches commit history to find a regression." },
        { q: "What is a logic bomb?", opts: ["A complex conditional statement","A debug assertion crash","An overly nested loop structure","Malicious code on specific conditions"], ans: 3, exp: "A logic bomb executes malicious behavior when a specific condition is met — a date, login count." },
        { q: "What is fault injection testing?", opts: ["Introducing deliberate faults to test recovery","Injecting faults into test assertions","Using invalid SQL as test input","Inserting debug statements"], ans: 0, exp: "Fault injection deliberately introduces errors to verify the system recovers gracefully." },
        { q: "What is a write-what-where vulnerability?", opts: ["A bug allowing arbitrary file writes","Attacker controls write address/value","Writing sensitive data to log files","Format string to wrong file"], ans: 1, exp: "Write-what-where gives attackers control over both the destination address and the value written." },
      ],
      // Level 5
      [
        { q: "What is a phantom type?", opts: ["A runtime-only phantom type","An unused type declaration","Type parameter for compile-time state","Polymorphic type without instances"], ans: 2, exp: "Phantom types encode state in the type system to prevent e.g. calling read() on a closed file handle." },
        { q: "What does an SMT solver do?", opts: ["Sends messages between threads","Symbolic memory tracing tool","Scheduled memory testing utility","Checks whether assertions are violable"], ans: 3, exp: "SMT solvers check if path conditions are satisfiable, automatically finding crash-triggering inputs." },
        { q: "How do data races and race conditions differ?", opts: ["Data race=memory; race=logic ordering","They are synonymous terms","Data races require garbage collection","Race conditions are distributed"], ans: 0, exp: "Data race: two threads access same memory unsynchronized. Race condition is the broader logic-ordering bug." },
        { q: "What is mutation testing?", opts: ["Testing genetic algorithms","Mutating code to verify test quality","Testing mutable state variables","Randomizing test input values"], ans: 1, exp: "Mutation testing modifies your code in small ways and checks if tests fail. Passing tests are too weak." },
        { q: "What is a Byzantine fault?", opts: ["An ancient CPU-design bug","A network topology fault","Component behaves arbitrarily/maliciously","A distributed database bug"], ans: 2, exp: "Byzantine faults: a component sends inconsistent information to different parts of the system." },
        { q: "What does AddressSanitizer (ASan) detect?", opts: ["Cleans web form address inputs","Sanitizes network address data","Validates IPv4/IPv6 address formats","Buffer overflows and use-after-free"], ans: 3, exp: "ASan instruments memory operations to detect heap/stack overflows and use-after-free at runtime." },
        { q: "How does a proof differ from testing?", opts: ["Proof guarantees all inputs correct","They are equivalent for safety","Testing is always preferred","Proofs only work for functional code"], ans: 0, exp: "Testing shows correctness for tested cases only. A proof guarantees correctness for all possible inputs." },
        { q: "What is a liveness bug?", opts: ["Memory leak growing over time","System fails to make progress","Performance degradation over time","Bug only in long-running apps"], ans: 1, exp: "Liveness bugs prevent progress: deadlock (everyone waits) or starvation (one thread never runs)." },
        { q: "What is property-based testing?", opts: ["Testing UI element properties","Testing using property config files","Random inputs must satisfy invariants","Testing OOP object properties"], ans: 2, exp: "Property-based testing (QuickCheck) generates random inputs and checks programmer-specified invariants." },
        { q: "What does the halting problem imply?", opts: ["Debuggers always find root causes","Debugging only works in halting programs","Tools can prove no infinite loops","No algorithm decides halting always"], ans: 3, exp: "Turing proved no algorithm can decide halting for all (program, input) pairs — static analysis must approximate." },
      ],
    ],
  },

  logiclab: {
    name: "Logic Labyrinth",
    emoji: "🧩",
    color: "#0A7E5C",
    levels: [
      // Level 1
      [
        { q: "What is a boolean data type?", opts: ["Has only two values: true/false","A large integer type","Stores fractional numbers","A multi-value enumeration"], ans: 0, exp: "Boolean represents truth values and is fundamental to all conditional logic in programming." },
        { q: "What does an if-else statement do?", opts: ["Loops over a collection","Executes code based on a condition","Defines a new function","Allocates memory for a variable"], ans: 1, exp: "If-else branches execution: if the condition is true one block runs; otherwise the else block runs." },
        { q: "What does the AND (&&) operator return?", opts: ["True if either operand is true","True if exactly one is true","True only if both are true","Always returns true regardless"], ans: 2, exp: "AND requires all conditions to be true. Short-circuit: if the first is false, the second isn't evaluated." },
        { q: "What does the OR (||) operator return?", opts: ["True only when both are true","True when both operands are false","True only when both differ","True when at least one is true"], ans: 3, exp: "OR returns true if at least one operand is true. Short-circuit: if first is true, second isn't evaluated." },
        { q: "What is a while loop?", opts: ["Runs while the condition is true","Runs exactly twice always","Skips the first iteration","Executes a fixed number of times"], ans: 0, exp: "A while loop executes its body as long as its condition evaluates to true." },
        { q: "How do == and === differ in JavaScript?", opts: ["=== is assignment; == compares","== checks value; === checks type too","== is faster; === more accurate","They are completely identical"], ans: 1, exp: "== coerces types before comparing. === requires identical type and value. Always prefer ===." },
        { q: "What does a for loop do?", opts: ["Repeats while a function returns","Creates an infinite loop by default","Iterates with init, condition, increment","Iterates only over properties"], ans: 2, exp: "A for loop combines initialization, condition check, and increment for iterating a known number of times." },
        { q: "What is a ternary operator?", opts: ["A three-way value comparison","Used for three-dimensional arrays","Shorthand for three if-else chains","condition ? valueIfTrue : valueIfFalse"], ans: 3, exp: "The ternary operator is a concise if-else expression: condition ? a : b." },
        { q: "What is recursion?", opts: ["A function calling itself","A loop with a fixed count","A type of OOP inheritance","A memory allocation technique"], ans: 0, exp: "Recursion solves problems by calling itself with a simpler subproblem. Must have a base case to terminate." },
        { q: "What does the NOT (!) operator do?", opts: ["Converts a number to negative","Inverts boolean: true↔false","Checks if value is null","Removes an element from array"], ans: 1, exp: "NOT inverts the boolean value. !true is false, !false is true." },
      ],
      // Level 2
      [
        { q: "What does Big O notation describe?", opts: ["Maximum allowed input size","A way to name algorithms","How algorithm time scales with input","A code quality measure"], ans: 2, exp: "Big O describes asymptotic complexity — O(n) linear, O(n²) quadratic. Constants are ignored." },
        { q: "What is binary search's time complexity?", opts: ["O(n) linear time","O(n²) quadratic time","O(1) constant time","O(log n) logarithmic time"], ans: 3, exp: "Binary search halves the search space each step. On n elements it takes at most log₂(n) comparisons." },
        { q: "What is a greedy algorithm?", opts: ["Makes locally optimal choice each step","Uses excessive memory to cache","Tries all possible solutions","Recursive with memoization"], ans: 0, exp: "Greedy algorithms make the best immediate choice at each step. Works for MST, Huffman coding." },
        { q: "What is dynamic programming?", opts: ["Adapts dynamically to user behavior","Caches overlapping subproblem solutions","A fully procedural paradigm","Dynamically allocates memory"], ans: 1, exp: "DP solves complex problems by caching and reusing overlapping subproblem solutions. Classic: Fibonacci, knapsack." },
        { q: "What is divide and conquer?", opts: ["Splits data across many servers","Divides input and discards half","Splits into subproblems; solves; combines","Optimization via bit operations"], ans: 2, exp: "Divide and conquer splits into subproblems, solves them recursively, then merges the results." },
        { q: "How do DFS and BFS differ?", opts: ["DFS is always faster than BFS","BFS only works on tree structures","DFS always finds shortest paths","DFS goes deep; BFS goes wide"], ans: 3, exp: "DFS explores as deep as possible (stack). BFS explores all neighbors first (queue)." },
        { q: "What is memoization?", opts: ["Caching results for repeated calls","Memory management for functions","Documentation for memory usage","Reducing memory allocation size"], ans: 0, exp: "Memoization stores expensive function results. Re-calls with same arguments return cached results instantly." },
        { q: "What is backtracking?", opts: ["Rolling back a database transaction","Abandoning solutions violating constraints","Stepping back through code execution","Reversing prior operations"], ans: 1, exp: "Backtracking builds a solution piece by piece, abandoning branches when constraints are violated." },
        { q: "What is a topological sort?", opts: ["Sorting nodes by their numeric values","Sorting geographical location data","Ordering DAG nodes; edges go forward","Arranging graph layers by depth"], ans: 2, exp: "Topological sort orders a DAG's nodes so that for every edge u→v, u comes before v." },
        { q: "What does amortized analysis measure?", opts: ["Average across worst-case inputs","Memory used by structures","Time to initialize data structures","Average cost per operation in a sequence"], ans: 3, exp: "Amortized analysis averages cost over a sequence. Even expensive operations can be O(1) amortized." },
      ],
      // Level 3
      [
        { q: "What is an NP-hard problem?", opts: ["At least as hard as any NP problem","A problem with no known solution","Requires deeply nested loops","A network complexity problem"], ans: 0, exp: "NP-hard problems are at least as hard as any NP problem. Examples: TSP, Knapsack, 3-SAT." },
        { q: "What does the P vs NP question ask?", opts: ["Whether polynomials fundamentally differ","Can fast-verifiable be fast-solved?","Performance of sorting algorithms","Parallel vs sequential computing"], ans: 1, exp: "P vs NP: if you can verify a solution quickly, can you also find one quickly?" },
        { q: "What is a complexity reduction?", opts: ["Simplifying code for readability","Reducing an algorithm's time","Transforming one problem into another","Breaking a class into functions"], ans: 2, exp: "A reduction transforms problem A into B. If B is solvable, so is A." },
        { q: "What is the master theorem for?", opts: ["Proving program correctness","Analyzing iterative algorithms","Computing sorting complexity","Solving divide-and-conquer recurrences"], ans: 3, exp: "The master theorem solves divide-and-conquer recurrences T(n)=aT(n/b)+f(n) in three cases." },
        { q: "What is a heuristic algorithm?", opts: ["Finds good solutions fast; not optimal","Always produces optimal output","Has formal probability guarantees","Derived from biological processes"], ans: 0, exp: "Heuristics sacrifice optimality for speed. Useful for NP-hard problems like TSP." },
        { q: "What is the halting problem?", opts: ["Finding when a loop terminates","Undecidable: does this program halt?","Computing program finish time","Detecting infinite loops in code"], ans: 1, exp: "Turing proved no algorithm can determine for all (program, input) pairs whether the program halts." },
        { q: "What is a Bloom filter?", opts: ["A type of sorting algorithm","A tree filtering sorted data","Probabilistic: possible false positives","Removes duplicates from streams"], ans: 2, exp: "A Bloom filter may report an absent element as present (false positive) but never misses a present element." },
        { q: "What is the two-pointer technique?", opts: ["Using two debugger instances","Storing pointers in linked pairs","A binary tree traversal method","Two indices solving arrays in O(n)"], ans: 3, exp: "Two pointers solve problems like pair-sum in O(n) by moving two indices through a sorted array." },
        { q: "What is a sliding window algorithm?", opts: ["Maintaining a window that slides efficiently","Rendering moving UI window elements","A network congestion control algorithm","A cache eviction policy"], ans: 0, exp: "Sliding window maintains a subarray window and slides it, adding new elements and removing old ones." },
        { q: "How do decision and optimization problems relate?", opts: ["Optimization is always strictly harder","Decision asks yes/no; optimization finds best","Decision is in NP; optimization in P","No meaningful difference exists"], ans: 1, exp: "Decision: 'Is there a path ≤ k?' Optimization: 'What is the shortest path?' Usually poly-time reducible." },
      ],
      // Level 4
      [
        { q: "What is a Turing machine?", opts: ["An early mechanical calculator","A machine built by Alan Turing","Abstract theoretical model of computation","A parallel computing architecture"], ans: 2, exp: "A Turing machine is the theoretical model defining what is computable by a mechanical process." },
        { q: "What is the Church-Turing thesis?", opts: ["A proof all languages are equivalent","A theorem about Church numerals","A theorem about computation speed","Anything computable is TM-computable"], ans: 3, exp: "Church-Turing thesis: any intuitively computable function can be computed by a Turing machine." },
        { q: "How do decidable and recognizable differ?", opts: ["Decidable halts; recognizable may loop","They are exactly equivalent concepts","Recognizable grammars are shorter","Decidable needs exponential time"], ans: 0, exp: "Decidable: TM always halts correctly. Recognizable: TM accepts valid inputs but may loop on invalid ones." },
        { q: "What is a PSPACE problem?", opts: ["A space-efficient subset of P","Solvable using polynomial space","Strictly harder than NP-complete","A physical storage space problem"], ans: 1, exp: "PSPACE contains problems solvable using polynomial space even if time is exponential." },
        { q: "What is the counting class #P?", opts: ["Counting operations running in P","Counting polynomial-time problems","Counting solutions to NP problems","O(#n) time complexity class"], ans: 2, exp: "#P counts solutions to NP problems. Computing the permanent of a matrix is #P-complete." },
        { q: "What is a randomized algorithm?", opts: ["Processes random input data","Produces random output","Has random time complexity","Makes random choices with guarantees"], ans: 3, exp: "Randomized algorithms use random numbers. Las Vegas algorithms are always correct; Monte Carlo may err." },
        { q: "What is a fixed-parameter tractable (FPT) algorithm?", opts: ["Exponential only in small parameter k","Has fixed constant parameters always","A parameterized sorting method","For fixed-graph-structure only"], ans: 0, exp: "FPT algorithms run in f(k)·poly(n) time. If parameter k is small, the algorithm is practical." },
        { q: "What is an approximation ratio?", opts: ["Ratio of approximate to exact runtime","Worst-case ratio to optimal solution","Floating-point approximation precision","How two algorithms compare speed"], ans: 1, exp: "For NP-hard optimization, an approximation algorithm guarantees a solution within a factor of OPT." },
        { q: "What is competitive analysis?", opts: ["Comparing algorithms by code quality","Benchmarking in competitive programming","Online vs optimal offline cost ratio","Comparing industry competitors"], ans: 2, exp: "Competitive analysis compares an online algorithm (no future knowledge) to the optimal offline algorithm." },
        { q: "What is Kolmogorov complexity?", opts: ["Complexity between P and NP classes","A measure of time complexity","Complexity of sorting problems","Shortest program producing a string"], ans: 3, exp: "Kolmogorov complexity K(x) is the length of the shortest program that outputs string x." },
      ],
      // Level 5
      [
        { q: "What is circuit complexity?", opts: ["Measuring Boolean circuit size/depth","Analyzing physical electrical circuits","PCB design algorithm complexity","A parallel circuit simulation"], ans: 0, exp: "Circuit complexity measures minimum gate count or depth of Boolean circuits computing a function." },
        { q: "What is an interactive proof system?", opts: ["An authentication protocol type","Verifier asks prover random challenges","An iterative proof technique","An interactive debugging protocol"], ans: 1, exp: "In interactive proofs a powerful prover convinces a probabilistic verifier via random challenges. IP = PSPACE." },
        { q: "What is zero-knowledge in complexity?", opts: ["A proof requiring no computation","A proof with no named author","Verifier learns nothing beyond truth","An anonymous proof system"], ans: 2, exp: "A zero-knowledge proof convinces a verifier a statement is true without revealing why it is true." },
        { q: "What does the PCP theorem state?", opts: ["A probabilistic proof-finding algorithm","A random oracle model theorem","Verification using random samples","O(1) random bits verify NP proofs"], ans: 3, exp: "PCP theorem: NP proofs can be written so O(1) random bit-checks verify them with high probability." },
        { q: "What is the complexity of matrix multiplication?", opts: ["O(n³) naive; Strassen O(n^2.81)","O(n³) always with no improvement","O(n² log n) with Strassen's method","O(n²) with the right algorithm"], ans: 0, exp: "Naive matrix multiplication is O(n³). Strassen's algorithm achieves O(n^2.807)." },
        { q: "What is derandomization?", opts: ["Removing randomness from test data","Converting randomized to deterministic","Analyzing without probability models","Cryptographic randomness removal"], ans: 1, exp: "Derandomization asks whether every randomized polynomial-time algorithm can be simulated deterministically." },
        { q: "What is the polynomial hierarchy?", opts: ["Hierarchy of polynomial functions","Ranking by constant growth factors","Generalization of NP via quantifiers","Polynomial-time sorting hierarchy"], ans: 2, exp: "PH extends NP: Σ₁=NP, Π₁=co-NP, Σ₂ has NP oracle access. Lives inside PSPACE." },
        { q: "What is communication complexity?", opts: ["Complexity of all network protocols","Time to transmit all results","A model for optimal packet routing","Minimum bits for a joint function"], ans: 3, exp: "Communication complexity (Yao 1979) measures bits two parties must exchange to compute f(x,y)." },
        { q: "What is the algebraic geometry approach?", opts: ["Using varieties for circuit lower bounds","Applying computer graphics algebra","Geometric algorithms for spatial data","Using algebraic data types"], ans: 0, exp: "GCT (Geometric Complexity Theory) uses algebraic geometry and representation theory toward P vs NP." },
        { q: "What is hardness amplification?", opts: ["Increasing encryption key difficulty","Mildly hard becomes extremely hard","Making hash outputs harder to invert","Increasing a complexity class size"], ans: 1, exp: "Hardness amplification converts a function hard on few inputs to one hard on almost all inputs." },
      ],
    ],
  },

  datadungeon: {
    name: "Data Dungeon",
    emoji: "🗄️",
    color: "#1A5276",
    levels: [
      // Level 1
      [
        { q: "What is an array data structure?", opts: ["A hash map with string keys","A doubly linked list structure","Contiguous memory with indexed access","A tree with sorted elements"], ans: 2, exp: "Arrays store elements in contiguous memory with O(1) random access by index." },
        { q: "What is a linked list?", opts: ["A hash table linking collisions","An array with extra padding","A sorted array with pointers","Nodes each holding data and a pointer"], ans: 3, exp: "Linked lists allow O(1) insertion/deletion at known positions but O(n) random access by index." },
        { q: "What is a stack data structure?", opts: ["LIFO: add and remove from same end","A sorted array structure","Structure with two distinct ends","A tree with only one path"], ans: 0, exp: "Stack follows Last-In-First-Out. Push adds to top, Pop removes from top." },
        { q: "What is a queue data structure?", opts: ["LIFO structure for fast retrieval","FIFO: enter back; leave front","A sorted collection with priority","Circular array with wraparound"], ans: 1, exp: "Queue follows First-In-First-Out. Enqueue adds to the back, Dequeue removes from the front." },
        { q: "What is a hash table?", opts: ["A sorted binary tree structure","An array indexed sequentially","Maps keys via a hash function","A structure storing duplicate keys"], ans: 2, exp: "Hash tables map keys to array indices using a hash function. Average O(1) lookup, insert, delete." },
        { q: "What is a binary tree?", opts: ["A tree stored in a binary file","A tree with exactly two levels","All nodes have exactly two children","Each node has at most two children"], ans: 3, exp: "Binary trees have at most two children per node (left and right subtrees)." },
        { q: "What does CRUD stand for?", opts: ["Create, Read, Update, Delete","Connect, Retrieve, Update, Deploy","Create, Route, Update, Delete","Copy, Read, Upload, Delete"], ans: 0, exp: "CRUD describes the four fundamental database operations: INSERT, SELECT, UPDATE, DELETE." },
        { q: "What is a primary key in a database?", opts: ["The most important column","Unique identifier for each row","Password for database access","The first column ever defined"], ans: 1, exp: "A primary key uniquely identifies each row. It must be both unique and non-null." },
        { q: "What is SQL?", opts: ["Server Query Locale language","Sequential Query Logic language","Structured Query Language for databases","System Query Locator language"], ans: 2, exp: "SQL is the standard language for querying and managing relational databases." },
        { q: "What is a database index?", opts: ["A sequential number per row","A table listing all users","The first page of a table","Speeds retrieval without full scan"], ans: 3, exp: "A database index lets the engine find rows quickly without scanning the entire table." },
      ],
      // Level 2
      [
        { q: "What is a binary search tree (BST)?", opts: ["Left < parent < right subtree values","All nodes are equally spaced","Supports only binary data values","Guarantees maximum depth log n"], ans: 0, exp: "BST property: left subtree values are smaller, right subtree values are larger. O(log n) search on average." },
        { q: "What is a heap data structure?", opts: ["All leaves are at the same level","Complete binary tree; heap property","Dynamic memory reserve structure","Hash table for sorted keys"], ans: 1, exp: "A heap is a complete binary tree satisfying the heap property. It is the foundation for priority queues." },
        { q: "What does ACID stand for?", opts: ["Authentication Consistency Integrity Durability","Authentication Concurrency Isolation Durability","Atomicity Consistency Isolation Durability","Atomicity Concurrency Integration Distribution"], ans: 2, exp: "ACID: Atomicity, Consistency, Isolation, Durability — the four transaction guarantees in relational DBs." },
        { q: "What is database normalization?", opts: ["Speeding up all database queries","Standardizing all database names","Converting to consistent formats","Eliminating redundancy via normal forms"], ans: 3, exp: "Normalization removes data redundancy and update anomalies via 1NF, 2NF, 3NF, BCNF." },
        { q: "What is a foreign key?", opts: ["References primary key of another table","An encrypted key for external access","A key for remote database access","Holds unique values across tables"], ans: 0, exp: "A foreign key links two tables by referencing the parent table's primary key." },
        { q: "What is a graph data structure?", opts: ["A visual representation of tables","Vertices connected by edges","A sorted tree with extra pointers","A chart produced from queries"], ans: 1, exp: "Graphs model networks and relationships. Vertices are entities; edges represent relationships between them." },
        { q: "What is a trie data structure?", opts: ["An attempt to fix a corrupted tree","A ternary search tree variant","Each node represents one character","A compressed hash table"], ans: 2, exp: "A trie stores strings character by character. Used for autocomplete and spell-check applications." },
        { q: "What is a B-tree?", opts: ["A simple binary tree variant","A bipartite tree structure","A BST with better balance only","Self-balancing tree for disk storage"], ans: 3, exp: "B-trees are self-balancing with multiple keys per node. Widely used in databases and file systems." },
        { q: "How do relational and NoSQL databases differ?", opts: ["Relational uses tables; NoSQL is flexible","NoSQL is SQL without the S","NoSQL simply cannot do joins","Relational databases are always faster"], ans: 0, exp: "Relational DBs use tables, schemas, SQL, and ACID. NoSQL uses document, key-value, or column stores." },
        { q: "What is an AVL tree?", opts: ["Auto-alphabetizes entries by name","Self-balancing BST; height differs by ≤1","Allows two keys per single node","Stores absolute value comparisons"], ans: 1, exp: "AVL trees maintain O(log n) height by rotating when |left_height - right_height| > 1." },
      ],
      // Level 3
      [
        { q: "What is eventual consistency?", opts: ["Consistency taking a very long time","A consistency model for writes only","Replicas converge without new updates","All queries eventually consistent"], ans: 2, exp: "Eventual consistency (BASE) relaxes strict consistency. DynamoDB and Cassandra sync replicas asynchronously." },
        { q: "What does the CAP theorem state?", opts: ["A CPU/Algorithm/Program theorem","All databases ensure availability","Consistency-Atomicity-Persistence theorem","At most two of C, A, P guaranteed"], ans: 3, exp: "CAP: a distributed system cannot simultaneously guarantee Consistency, Availability, and Partition Tolerance." },
        { q: "What is sharding in databases?", opts: ["Partitioning data across multiple instances","Splitting a single table into fragments","Encrypting sensitive table columns","Splitting into read/write instances"], ans: 0, exp: "Sharding distributes data across multiple servers based on a shard key, enabling horizontal scaling." },
        { q: "What is a materialized view?", opts: ["A view that renders data graphically","Precomputed, physically stored query result","A view for visual data representation","A backup copy of a full table"], ans: 1, exp: "Materialized views physically store query results, precomputing aggregations for fast reads." },
        { q: "What is a segment tree?", opts: ["A tree that parses XML segments","A tree that partitions data equally","Binary tree for range queries","A tree that stores code segments"], ans: 2, exp: "Segment trees support range sum/min/max queries and point updates in O(log n)." },
        { q: "What is a union-find data structure?", opts: ["Combines union and intersection ops","A doubly linked list variant","A tree that finds duplicates","Tracks connected components quickly"], ans: 3, exp: "Union-Find tracks which elements share a set. With path compression, operations are nearly O(1) amortized." },
        { q: "What is write-ahead logging (WAL)?", opts: ["Writing changes to the log first","Logging queries before execution","Pre-validating all write operations","Caching writes before committing"], ans: 0, exp: "WAL ensures durability: changes go to a log first. On crash, the DB replays the log to recover." },
        { q: "What is a skip list?", opts: ["A list that skips deleted nodes","Layered linked list with express lanes","An array with intentional gaps","A list skipping duplicate values"], ans: 1, exp: "Skip lists augment a sorted linked list with additional forward pointers at multiple levels for fast search." },
        { q: "What is a Bloom filter false positive?", opts: ["Incorrectly rejecting a valid element","A bit incorrectly set to zero","Reporting absent element as present","An incorrect count in sketch"], ans: 2, exp: "Bloom filters can report an absent element as present (false positive) but never miss a present element." },
        { q: "How do column and row-oriented storage differ?", opts: ["Row storage is faster for everything","Column always uses less disk space","Modern DBs implement them identically","Row for OLTP; column for OLAP"], ans: 3, exp: "Row stores (MySQL) read full rows efficiently. Column stores (Redshift) compress and aggregate columns." },
      ],
      // Level 4
      [
        { q: "What is a red-black tree?", opts: ["Self-balancing BST; colors ensure height","A BST with color-coded priority","A tree with two-colored pointers","BST for negative and positive values"], ans: 0, exp: "Red-black trees maintain balance via color rules. Used in the Linux kernel, Java TreeMap." },
        { q: "What is a persistent data structure?", opts: ["A structure stored in a database","Preserves previous versions when modified","A data structure saved to disk","A structure that is never deleted"], ans: 1, exp: "Persistent structures retain old versions on update, typically via path copying." },
        { q: "What is a lock-free data structure?", opts: ["A read-only structure needing no locks","Uses spinlocks instead of mutexes","Uses atomic operations to avoid blocking","Bypasses all database row locks"], ans: 2, exp: "Lock-free structures use hardware atomic operations (CAS) to guarantee progress without locks." },
        { q: "What is a k-d tree?", opts: ["A tree with exactly k children","A balanced tree of depth k","A decision tree with k features","Partitions k-dimensional space"], ans: 3, exp: "K-d trees partition k-dimensional space alternating split dimensions. Efficient for nearest-neighbor search." },
        { q: "What is an LSM tree?", opts: ["Write-optimized; batches flushes to disk","Sorted merge with logarithmic height","A B-tree variant with log-time cost","Stores operation logs only"], ans: 0, exp: "LSM trees (RocksDB, Cassandra) batch writes in memory, flush to sorted SSTables, and compact in background." },
        { q: "What is consistent hashing?", opts: ["Produces same output for same input","Distributes data; minimal remapping","Hashing that avoids all collisions","Consistent output across languages"], ans: 1, exp: "Consistent hashing maps nodes and keys to a ring. Adding/removing a node remaps only K/n keys." },
        { q: "What is a Fenwick tree?", opts: ["A binary tree with Fenwick labels","A tool that parses algebraic expressions","Prefix sum queries in O(log n)","BIT encoding for tree structures"], ans: 2, exp: "Fenwick trees (Binary Indexed Trees) support prefix sum queries and point updates in O(log n)." },
        { q: "What is a suffix array?", opts: ["An array with alphabetical suffixes","The reversal of a prefix array","An array of character frequencies","Sorted starting positions of suffixes"], ans: 3, exp: "A suffix array stores sorted suffixes' starting positions. With an LCP array, enables O(m) pattern search." },
        { q: "What is MVCC in databases?", opts: ["Readers see snapshots; writers create versions","Controlling multiple database versions","Version control for database schemas","Multiple backup copy management"], ans: 0, exp: "MVCC keeps multiple row versions. Readers see a consistent snapshot; writers create new versions." },
        { q: "What is a red-black tree used for in practice?", opts: ["Used for priority queue operations","Used in OS schedulers and Java TreeMap","Used for disk-based index storage","Used for graph adjacency lists"], ans: 1, exp: "Red-black trees power Linux CFS scheduler, Java TreeMap/TreeSet, C++ std::map." },
      ],
      // Level 5
      [
        { q: "What is a succinct data structure?", opts: ["A well-written, concise code structure","A structure with a minimal API","Uses information-theoretic minimum space","Optimized for cache efficiency"], ans: 2, exp: "Succinct structures use space within lower-order terms of the information-theoretic minimum." },
        { q: "What is a cache-oblivious algorithm?", opts: ["An algorithm that ignores caches","An explicit cache-avoidance algorithm","A cache replacement policy","Optimal for all cache sizes without tuning"], ans: 3, exp: "Cache-oblivious algorithms achieve optimal cache performance for all cache sizes without any tuning." },
        { q: "What is a van Emde Boas tree?", opts: ["Predecessor/successor in O(log log U)","A B-tree variant structure","A self-balancing height-bounded tree","A probabilistic balanced tree"], ans: 0, exp: "Van Emde Boas trees support insert, delete, find in O(log log U) for integers in universe [0, U)." },
        { q: "What is a wavelet tree?", opts: ["A wavelet signal processing tree","Range frequency and rank/select queries","A compressed binary search tree","A tree for audio compression"], ans: 1, exp: "Wavelet trees enable range frequency queries and rank/select in O(log σ) where σ is alphabet size." },
        { q: "What is a treap data structure?", opts: ["A data structure with random access","A tree built from random input data","BST with random priorities for balance","A heap with randomized heapify"], ans: 2, exp: "A treap maintains BST property by key and heap property by random priorities. Expected O(log n) height." },
        { q: "What is the X-fast trie?", opts: ["An extremely fast trie implementation","A compressed trie with X-shaped merges","Cache-optimized trie for x86","Hash tables per level; O(log log U)"], ans: 3, exp: "X-fast tries store integer prefixes in hash tables at each bit level. O(log log U) predecessor." },
        { q: "What is a learned index structure?", opts: ["ML model replacing B-tree for O(1)","An index that learns from queries","A self-tuning index structure","An AI-optimized query planner"], ans: 0, exp: "Learned indexes replace B-trees with ML models that learn data distribution, predicting positions in O(1)." },
        { q: "What is CSR (Compressed Sparse Row)?", opts: ["Row-compressed storage format","Three arrays storing a sparse matrix","Run-length encoding for rows","Compressed sparse table structure"], ans: 1, exp: "CSR stores sparse matrices using: values array, column-indices array, and row-pointer array." },
        { q: "What is a link-cut tree?", opts: ["A tree where nodes can be cut freely","A tree for cutting database foreign keys","Dynamic forest with O(log n) path ops","Dynamic tree for relinking nodes"], ans: 2, exp: "Link-cut trees (Sleator-Tarjan) support link, cut, and path operations in O(log n) amortized." },
        { q: "What is the word RAM model?", opts: ["Uses RAM addresses as actual words","A word-addressable memory model","A model for computing with words","Word-size operations are O(1)"], ans: 3, exp: "Word RAM model: w-bit word operations are O(1), enabling O(n) integer sorting and O(1) rank/select." },
      ],
    ],
  },

};

// Rooms array
const ROOMS = [
  { id: 'cipher',      name: 'Cipher Chamber',  emoji: '🔐', color: '#7B2FBE', desc: 'Cryptography, encoding & ciphers' },
  { id: 'bugbunker',   name: 'Bug Bunker',       emoji: '🐛', color: '#D44000', desc: 'Debugging & code errors' },
  { id: 'logiclab',    name: 'Logic Labyrinth',  emoji: '🧩', color: '#0A7E5C', desc: 'Algorithms & problem solving' },
  { id: 'datadungeon', name: 'Data Dungeon',     emoji: '🗄️', color: '#1A5276', desc: 'Data structures & databases' },
];

// ── MAIN EXPORT ──────────────────────────────────────────────────────────────
export default function EscapeQuizScreen({ navigation, route }) {
  const { roomId, level = 1 } = route?.params || {};
  const [selectedRoom,  setSelectedRoom]  = useState(roomId  || null);
  const [selectedLevel, setSelectedLevel] = useState(level   || null);

  if (!selectedRoom || !selectedLevel) {
    return (
      <RoomLevelSelector
        selectedRoom={selectedRoom}
        selectedLevel={selectedLevel}
        onSelectRoom={setSelectedRoom}
        onSelectLevel={setSelectedLevel}
        navigation={navigation}
      />
    );
  }

  return (
    <QuizGame
      roomId={selectedRoom}
      level={selectedLevel}
      navigation={navigation}
      onBack={() => { Speech.stop(); navigation.goBack(); }}
    />
  );
}

// ── ROOM + LEVEL SELECTOR ────────────────────────────────────────────────────
function RoomLevelSelector({ selectedRoom, selectedLevel, onSelectRoom, onSelectLevel, navigation }) {
  const canStart = selectedRoom && selectedLevel;

  const startGame = () => {
    if (canStart) onSelectLevel(selectedLevel);
  };

  return (
    <View style={sel.outerContainer}>
      <ScrollView
        style={sel.scrollView}
        contentContainerStyle={sel.scrollContent}
        showsVerticalScrollIndicator={false}
        scrollEnabled={true}
        nestedScrollEnabled={true}
      >
        <View style={sel.header}>
          <TouchableOpacity style={sel.backBtn} onPress={() => navigation?.goBack()}>
            <Text style={sel.backText}>← Back</Text>
          </TouchableOpacity>
          <Text style={sel.title}>🗺️ Escape Rooms</Text>
          <Text style={sel.subtitle}>Choose your room and level</Text>
        </View>

        <Text style={sel.sectionLabel}>Select Room</Text>
        <View style={sel.grid}>
          {ROOMS.map(room => (
            <TouchableOpacity
              key={room.id}
              style={[sel.roomCard, selectedRoom === room.id && { borderColor: room.color, borderWidth: 3 }]}
              onPress={() => onSelectRoom(room.id)}
            >
              <Text style={sel.roomEmoji}>{room.emoji}</Text>
              <Text style={sel.roomName}>{room.name}</Text>
              <Text style={sel.roomDesc}>{room.desc}</Text>
              {selectedRoom === room.id && (
                <View style={[sel.checkBadge, { backgroundColor: room.color }]}>
                  <Text style={sel.checkText}>✔</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        <Text style={sel.sectionLabel}>Select Level</Text>
        <View style={sel.levelRow}>
          {[1, 2, 3, 4, 5].map(lvl => {
            const color = selectedRoom ? ROOMS.find(r => r.id === selectedRoom)?.color : '#555';
            const active = selectedLevel === lvl;
            return (
              <TouchableOpacity
                key={lvl}
                style={[sel.levelBtn, active && { backgroundColor: color, borderColor: color }]}
                onPress={() => onSelectLevel(lvl)}
              >
                <Text style={[sel.levelNum, active && { color: '#fff' }]}>{lvl}</Text>
                <Text style={[sel.levelLabel, active && { color: '#fff' }]}>
                  {['Novice','Explorer','Expert','Master','Legend'][lvl - 1]}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          style={[sel.startBtn, !canStart && { opacity: 0.4 }]}
          disabled={!canStart}
          onPress={startGame}
        >
          <Text style={sel.startText}>
            {canStart
              ? `Start ${ROOMS.find(r => r.id === selectedRoom)?.emoji} Level ${selectedLevel}`
              : 'Select Room & Level'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

// ── QUIZ GAME ────────────────────────────────────────────────────────────────
function QuizGame({ roomId, level, navigation, onBack }) {
  const room      = ROOMS.find(r => r.id === roomId);
  const questions = ROOM_QUESTIONS[roomId]?.levels[level - 1] || [];

  const [current,     setCurrent]     = useState(0);
  const [selected,    setSelected]    = useState(null);
  const [showExp,     setShowExp]     = useState(false);
  const [score,       setScore]       = useState(0);
  const [hint,        setHint]        = useState('');
  const [hintLoading, setHintLoading] = useState(false);
  const [mascot,      setMascot]      = useState({ visible: false, correct: false });
  const [finished,    setFinished]    = useState(false);

  const questionAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (questions.length > 0 && questions[current]) {
      Speech.stop();
      Speech.speak(questions[current].q, { language: 'en-US', rate: 0.9 });
    }
    return () => Speech.stop();
  }, [current]);

  if (!questions || questions.length === 0) {
    return (
      <View style={quiz.center}>
        <Text style={quiz.errorText}>No questions found for this level.</Text>
        <TouchableOpacity onPress={onBack} style={quiz.backBtnAlt}>
          <Text style={quiz.backBtnText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const q = questions[current];
  if (!q) return null;

  const speakQuestion = (text) => {
    Speech.stop();
    Speech.speak(text, { language: 'en-US', rate: 0.9 });
  };

  const handleSelect = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    setShowExp(true);
    setHint('');
    const correct = idx === q.ans;
    if (correct) setScore(s => s + 1);
    setMascot({ visible: true, correct });
    speakQuestion(correct ? 'Correct! ' + q.exp : 'Wrong. ' + q.exp);
    setTimeout(() => setMascot(m => ({ ...m, visible: false })), 2600);
  };

  const handleNext = () => {
    Speech.stop();
    const nextIdx = current + 1;
    if (nextIdx >= questions.length) {
      setFinished(true);
      return;
    }
    Animated.sequence([
      Animated.timing(questionAnim, { toValue: 0, duration: 150, useNativeDriver: true }),
      Animated.timing(questionAnim, { toValue: 1, duration: 150, useNativeDriver: true }),
    ]).start(() => {
      setCurrent(nextIdx);
      setSelected(null);
      setShowExp(false);
      setHint('');
      setMascot({ visible: false, correct: false });
    });
  };

 const getHint = async () => {
  setHintLoading(true);
  setHint('');

  try {
    const res = await fetch('http://localhost:8080/api/ai/hint', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        question: q.q,
        options: q.opts ? q.opts.join(', ') : ''
      })
    });

    const data = await res.json();

    setHint(
      data.content?.[0]?.text ||
      data.hint ||
      'No hint available.'
    );

  } catch (error) {
    setHint('Hint unavailable - make sure your backend is running on port 8080.');
  }

  setHintLoading(false);
};

  const handleShare = async () => {
    const text = `${room.emoji} ${room.name} - Level ${level}\n\nQ: ${q.q}\n\nAnswer: ${q.opts[q.ans]}\n\n#MysteryVerse #EscapeRoom`;
    try {
      if (Platform.OS === 'web') {
        if (navigator.share) { await navigator.share({ text }); }
        else { await navigator.clipboard.writeText(text); alert('Copied!'); }
      } else { await Share.share({ message: text }); }
    } catch {}
  };

  if (finished) {
    return (
      <ResultsScreen
        room={room} level={level} score={score} total={questions.length}
        onBack={onBack}
        onRetry={() => { setCurrent(0); setSelected(null); setShowExp(false); setScore(0); setHint(''); setFinished(false); }}
      />
    );
  }

  const progress = (current / questions.length) * 100;

  return (
    <View style={[quiz.container, { borderTopColor: room.color, borderTopWidth: 4 }]}>
      {/* Header */}
      <View style={quiz.header}>
        <TouchableOpacity onPress={() => { Speech.stop(); onBack(); }} style={quiz.headerBtn}>
          <Text style={quiz.headerBtnText}>← Exit</Text>
        </TouchableOpacity>
        <Text style={quiz.headerTitle}>{room.emoji} {room.name} - Lvl {level}</Text>
        <TouchableOpacity onPress={handleShare} style={quiz.headerBtn}>
          <Text style={quiz.headerBtnText}>Share</Text>
        </TouchableOpacity>
      </View>

      {/* Progress */}
      <View style={quiz.progressBar}>
        <View style={[quiz.progressFill, { width: `${progress}%`, backgroundColor: room.color }]} />
      </View>
      <Text style={quiz.progressText}>Q{current + 1} / {questions.length}  |  Score: {score}</Text>

      <ScrollView contentContainerStyle={{ paddingBottom: 30 }} showsVerticalScrollIndicator={false}>
        {/* Mascot */}
        {mascot.visible && (
          <View style={[quiz.mascot, { backgroundColor: mascot.correct ? '#1a5c2a' : '#5c1a1a' }]}>
            <Text style={quiz.mascotEmoji}>{mascot.correct ? '🎉' : '💀'}</Text>
            <Text style={quiz.mascotText}>{mascot.correct ? 'Correct!' : 'Wrong!'}</Text>
          </View>
        )}

        {/* Question */}
        <Animated.View style={[quiz.questionCard, { opacity: questionAnim, backgroundColor: room.color + '22' }]}>
          <Text style={quiz.questionText}>{q.q}</Text>
          <TouchableOpacity onPress={() => speakQuestion(q.q)} style={quiz.speakBtn}>
            <Text style={quiz.speakText}>🔊 Read Again</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Options */}
        {q.opts.map((opt, idx) => {
          const isSelected = selected === idx;
          const isCorrect  = idx === q.ans;
          let bg = '#1a1a2e', border = '#333';
          if (selected !== null) {
            if (isCorrect)              { bg = '#1a3a1a'; border = '#4caf50'; }
            else if (isSelected)        { bg = '#3a1a1a'; border = '#f44336'; }
          }
          if (isSelected && selected !== null) { bg = isCorrect ? '#1a3a1a' : '#3a1a1a'; }
          return (
            <TouchableOpacity
              key={idx}
              style={[quiz.option, { backgroundColor: bg, borderColor: border }]}
              onPress={() => handleSelect(idx)}
              disabled={selected !== null}
            >
              <Text style={quiz.optionLetter}>{['A','B','C','D'][idx]}.</Text>
              <Text style={quiz.optionText}>{opt}</Text>
              {selected !== null && isCorrect  && <Text style={quiz.tick}>✓</Text>}
              {selected !== null && isSelected && !isCorrect && <Text style={quiz.cross}>✗</Text>}
            </TouchableOpacity>
          );
        })}

        {/* Explanation */}
        {showExp && (
          <View style={quiz.expCard}>
            <Text style={quiz.expTitle}>💡 Explanation</Text>
            <Text style={quiz.expText}>{q.exp}</Text>
          </View>
        )}

        {/* Hint button */}
        {!showExp && (
          <TouchableOpacity
            style={[quiz.hintBtn, { borderColor: room.color }]}
            onPress={getHint}
            disabled={hintLoading}
          >
            <Text style={[quiz.hintBtnText, { color: room.color }]}>
              {hintLoading ? 'Getting hint...' : '🤖 AI Hint'}
            </Text>
          </TouchableOpacity>
        )}
        {hint !== '' && (
          <View style={[quiz.hintBox, { borderColor: room.color + '88' }]}>
            <Text style={quiz.hintText}>{hint}</Text>
          </View>
        )}

        {/* Next button */}
        {selected !== null && (
          <TouchableOpacity style={[quiz.nextBtn, { backgroundColor: room.color }]} onPress={handleNext}>
            <Text style={quiz.nextText}>
              {current + 1 === questions.length ? 'Finish Level' : 'Next Question →'}
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
}

// ── RESULTS ──────────────────────────────────────────────────────────────────
function ResultsScreen({ room, level, score, total, onBack, onRetry }) {
  const pct   = Math.round((score / total) * 100);
  const stars = score >= total * 0.9 ? 3 : score >= total * 0.6 ? 2 : 1;
  const msg   = score === total ? 'Perfect! You are a master!'
              : score >= total * 0.8 ? 'Excellent work!'
              : score >= total * 0.5 ? 'Good effort! Keep practicing.'
              : 'Keep trying - you will get there!';

  return (
    <View style={res.container}>
      <Text style={res.emoji}>{room.emoji}</Text>
      <Text style={res.title}>{room.name}</Text>
      <Text style={res.subtitle}>Level {level} Complete</Text>
      <Text style={res.stars}>{'⭐'.repeat(stars)}{'☆'.repeat(3 - stars)}</Text>
      <Text style={[res.score, { color: room.color }]}>{score} / {total}</Text>
      <Text style={res.pct}>{pct}%</Text>
      <Text style={res.msg}>{msg}</Text>
      <TouchableOpacity style={[res.btn, { backgroundColor: room.color }]} onPress={onRetry}>
        <Text style={res.btnText}>Retry Level</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[res.btn, { backgroundColor: '#333', marginTop: 10 }]} onPress={onBack}>
        <Text style={res.btnText}>Choose Another Room</Text>
      </TouchableOpacity>
    </View>
  );
}

// ── STYLES ───────────────────────────────────────────────────────────────────
const sel = StyleSheet.create({
  // FIX: outerContainer must have an explicit height on web so ScrollView can scroll
  outerContainer: {
    flex: 1,
    backgroundColor: '#0d0d1a',
    ...(Platform.OS === 'web' ? { height: '100vh' } : {}),
  },
  // FIX: ScrollView must NOT have flex:1 (that collapses it on web); use flexGrow
  scrollView:    { flexGrow: 1 },
  scrollContent: { paddingBottom: 80, flexGrow: 1 },
  header:         { padding: 20, paddingTop: 50 },
  backBtn:        { marginBottom: 10 },
  backText:       { color: '#aaa', fontSize: 16 },
  title:          { color: '#fff', fontSize: 28, fontWeight: '800', textAlign: 'center' },
  subtitle:       { color: '#888', fontSize: 14, textAlign: 'center', marginTop: 4 },
  sectionLabel:   { color: '#ccc', fontSize: 16, fontWeight: '700', marginLeft: 16, marginTop: 20, marginBottom: 10 },
  grid:           { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 12, gap: 12 },
  roomCard:       { width: (width - 48) / 2, backgroundColor: '#1a1a2e', borderRadius: 14, padding: 16, borderWidth: 2, borderColor: '#333', alignItems: 'center' },
  roomEmoji:      { fontSize: 32, marginBottom: 8 },
  roomName:       { color: '#fff', fontSize: 14, fontWeight: '700', textAlign: 'center' },
  roomDesc:       { color: '#888', fontSize: 11, textAlign: 'center', marginTop: 4 },
  checkBadge:     { position: 'absolute', top: 8, right: 8, width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  checkText:      { color: '#fff', fontSize: 12, fontWeight: '800' },
  levelRow:       { flexDirection: 'row', paddingHorizontal: 12, gap: 8 },
  levelBtn:       { flex: 1, backgroundColor: '#1a1a2e', borderRadius: 10, paddingVertical: 12, alignItems: 'center', borderWidth: 1.5, borderColor: '#333' },
  levelNum:       { color: '#fff', fontSize: 18, fontWeight: '800' },
  levelLabel:     { color: '#888', fontSize: 10, marginTop: 2 },
  startBtn:       { margin: 16, marginTop: 24, backgroundColor: '#7B2FBE', borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  startText:      { color: '#fff', fontSize: 17, fontWeight: '800' },
});

const quiz = StyleSheet.create({
  container:    { flex: 1, backgroundColor: '#0d0d1a' },
  header:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: Platform.OS === 'web' ? 20 : 50, paddingBottom: 10 },
  headerBtn:    { padding: 8 },
  headerBtnText:{ color: '#aaa', fontSize: 14 },
  headerTitle:  { color: '#fff', fontSize: 15, fontWeight: '700', flex: 1, textAlign: 'center' },
  progressBar:  { height: 4, backgroundColor: '#222', marginHorizontal: 16, borderRadius: 2 },
  progressFill: { height: 4, borderRadius: 2 },
  progressText: { color: '#888', fontSize: 12, textAlign: 'center', marginTop: 6, marginBottom: 10 },
  mascot:       { marginHorizontal: 16, marginBottom: 10, borderRadius: 10, padding: 10, flexDirection: 'row', alignItems: 'center', gap: 8 },
  mascotEmoji:  { fontSize: 24 },
  mascotText:   { color: '#fff', fontSize: 16, fontWeight: '700' },
  questionCard: { marginHorizontal: 16, borderRadius: 14, padding: 18, marginBottom: 14 },
  questionText: { color: '#fff', fontSize: 17, fontWeight: '600', lineHeight: 26 },
  speakBtn:     { marginTop: 10, alignSelf: 'flex-start', backgroundColor: '#ffffff18', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 5 },
  speakText:    { color: '#ccc', fontSize: 13 },
  option:       { marginHorizontal: 16, marginBottom: 8, borderRadius: 12, padding: 14, flexDirection: 'row', alignItems: 'center', borderWidth: 1.5 },
  optionLetter: { color: '#aaa', fontSize: 14, fontWeight: '700', width: 22 },
  optionText:   { color: '#fff', fontSize: 14, flex: 1, lineHeight: 20 },
  tick:         { color: '#4caf50', fontSize: 18, fontWeight: '800' },
  cross:        { color: '#f44336', fontSize: 18, fontWeight: '800' },
  expCard:      { marginHorizontal: 16, marginTop: 10, backgroundColor: '#1a2a1a', borderRadius: 12, padding: 14, borderLeftWidth: 3, borderLeftColor: '#4caf50' },
  expTitle:     { color: '#4caf50', fontSize: 13, fontWeight: '700', marginBottom: 4 },
  expText:      { color: '#ccc', fontSize: 13, lineHeight: 20 },
  hintBtn:      { marginHorizontal: 16, marginTop: 10, borderWidth: 1.5, borderRadius: 10, paddingVertical: 10, alignItems: 'center' },
  hintBtnText:  { fontSize: 14, fontWeight: '700' },
  hintBox:      { marginHorizontal: 16, marginTop: 8, borderWidth: 1, borderRadius: 10, padding: 12 },
  hintText:     { color: '#ddd', fontSize: 13, lineHeight: 20 },
  nextBtn:      { marginHorizontal: 16, marginTop: 16, borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  nextText:     { color: '#fff', fontSize: 16, fontWeight: '800' },
  center:       { flex: 1, backgroundColor: '#0d0d1a', alignItems: 'center', justifyContent: 'center' },
  errorText:    { color: '#aaa', fontSize: 16 },
  backBtnAlt:   { marginTop: 20, backgroundColor: '#333', borderRadius: 10, paddingHorizontal: 20, paddingVertical: 10 },
  backBtnText:  { color: '#fff', fontSize: 15 },
});

const res = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0d0d1a', alignItems: 'center', justifyContent: 'center', padding: 30 },
  emoji:     { fontSize: 60, marginBottom: 10 },
  title:     { color: '#fff', fontSize: 24, fontWeight: '800' },
  subtitle:  { color: '#888', fontSize: 16, marginTop: 4 },
  stars:     { fontSize: 36, marginVertical: 16 },
  score:     { fontSize: 52, fontWeight: '900' },
  pct:       { color: '#888', fontSize: 18, marginTop: 4 },
  msg:       { color: '#ccc', fontSize: 15, textAlign: 'center', marginTop: 16, marginBottom: 24, lineHeight: 22 },
  btn:       { width: '100%', borderRadius: 14, paddingVertical: 14, alignItems: 'center' },
  btnText:   { color: '#fff', fontSize: 16, fontWeight: '800' },
});
