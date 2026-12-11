import { FormEvent, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  User,
  createUserWithEmailAndPassword,
  fetchSignInMethodsForEmail,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { auth, db, googleProvider } from "./firebase";

type View = "threshold" | "login" | "no-vault" | "register" | "nickname" | "sanctuary";

type JournalEntry = {
  id: string;
  title: string;
  body: string;
  mood: string;
  createdAt: Date | null;
};

const moods = [
  { name: "Stillness", meaning: "For the quiet that arrives when the world finally softens." },
  { name: "Reverie", meaning: "For thoughts drifting between memory and possibility." },
  { name: "Unspoken", meaning: "For truths that need a page before they need a voice." },
  { name: "Nocturnal", meaning: "For reflections that only bloom after midnight." },
];

function EyeIcon({ hidden }: { hidden: boolean }) {
  return hidden ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m3 3 18 18M10.6 10.7a2 2 0 0 0 2.7 2.7M9.9 4.3A10.8 10.8 0 0 1 12 4c5.5 0 9 5 9 5a16.6 16.6 0 0 1-2.4 2.8M6.6 6.6C4.4 8.1 3 10 3 10s3.5 5 9 5c1 0 2-.2 2.8-.5" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 12s3.5-5 9-5 9 5 9 5-3.5 5-9 5-9-5-9-5Z" />
      <circle cx="12" cy="12" r="2.25" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M21.35 12.2c0-.68-.06-1.18-.2-1.7H12v3.3h5.37a4.8 4.8 0 0 1-2 3.06l3.08 2.33c1.84-1.7 2.9-4.2 2.9-6.99Z"
      />
      <path
        fill="currentColor"
        opacity=".72"
        d="M12 21.7c2.63 0 4.84-.87 6.45-2.51l-3.08-2.33c-.82.55-1.9.94-3.37.94a5.85 5.85 0 0 1-5.54-4.04L3.3 16.21A9.73 9.73 0 0 0 12 21.7Z"
      />
      <path
        fill="currentColor"
        opacity=".5"
        d="M6.46 13.76A5.9 5.9 0 0 1 6.14 12c0-.61.11-1.2.3-1.76L3.28 7.79a9.7 9.7 0 0 0 .02 8.42l3.16-2.45Z"
      />
      <path
        fill="currentColor"
        opacity=".88"
        d="M12 6.2c1.83 0 3.07.8 3.78 1.45l2.74-2.67A9.26 9.26 0 0 0 12 2.3a9.73 9.73 0 0 0-8.72 5.49l3.16 2.45A5.86 5.86 0 0 1 12 6.2Z"
      />
    </svg>
  );
}

function WaxLily() {
  return (
    <svg className="wax-lily" viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <path d="M62 112c-2-25-1-48 7-70M69 44c-17-10-24-25-18-37 10 5 17 17 18 37ZM69 44c2-19 11-32 25-35 1 13-7 25-25 35ZM69 44c-19 0-32-7-38-20 13-4 26 3 38 20ZM69 44c15-12 29-15 42-8-7 12-21 15-42 8ZM69 44c-7-18-5-33 6-43 8 11 6 25-6 43ZM66 65c-13 2-22 10-28 24 14 1 24-6 28-24Z" />
    </svg>
  );
}

function SanctuaryDoodles() {
  return (
    <svg
      className="sanctuary-doodles-canvas"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
    >
      {/* Top-Left Botanical Stem & Four-Point Star Doodle */}
      <g className="doodle-stroke-gold" transform="translate(68, 92)">
        <path d="M24 150C20 112 25 74 42 36" />
        <path d="M31 92C14 86 4 72 8 56C22 61 30 74 31 92Z" />
        <path d="M35 72C52 62 66 64 74 76C60 84 46 82 35 72Z" />
        <path d="M26 118C10 118 0 126 -4 140C10 141 20 133 26 118Z" />
        <path d="M84 22L86 30L94 32L86 34L84 42L82 34L74 32L82 30Z" />
        <circle cx="56" cy="20" r="1.5" />
        <circle cx="102" cy="56" r="1.2" />
      </g>

      {/* Top-Right Crescent Moon, Astrolabe Ring & Quill Arc */}
      <g className="doodle-stroke-rose" transform="translate(1225, 86)">
        <circle cx="75" cy="75" r="56" strokeDasharray="3 6" />
        <circle cx="75" cy="75" r="38" opacity="0.55" />
        <path d="M82 44A26 26 0 1 0 104 84A22 22 0 0 1 82 44Z" />
        <path d="M40 42L41.5 47L46.5 48.5L41.5 50L40 55L38.5 50L33.5 48.5L38.5 47Z" />
        <path d="M114 114L115 118L119 119L115 120L114 124L113 120L109 119L113 118Z" />
        <circle cx="52" cy="108" r="1.5" />
      </g>

      {/* Upper-Center Delicate Constellation Arc Above Welcome Heading */}
      <g className="doodle-stroke-gold" opacity="0.7">
        <path d="M470 112Q720 74 970 112" strokeDasharray="2 7" />
        <path d="M720 84L722 91L729 93L722 95L720 102L718 95L711 93L718 91Z" />
        <circle cx="585" cy="96" r="1.5" />
        <circle cx="855" cy="96" r="1.5" />
      </g>

      {/* Mid-Left Subtle Vine & Open Book Line Sketch */}
      <g className="doodle-stroke-gold" transform="translate(46, 430)">
        <path d="M12 120C28 86 24 46 8 12" />
        <path d="M21 68C36 60 48 62 54 72C42 78 30 77 21 68Z" />
        <path d="M18 94C4 88 -6 78 -4 66C8 69 16 80 18 94Z" />
        <circle cx="44" cy="38" r="1.4" />
      </g>

      {/* Mid-Right Sealed Envelope & Botanical Sprig Doodle */}
      <g className="doodle-stroke-rose" transform="translate(1310, 445)">
        <rect x="10" y="24" width="54" height="36" rx="4" />
        <path d="M12 26L37 45L62 26" />
        <circle cx="37" cy="45" r="4" />
        <path d="M37 82C36 96 40 108 48 118" />
        <path d="M38 98C26 96 18 102 15 112C25 112 34 107 38 98Z" />
      </g>

      {/* Lower-Left & Lower-Right Sweeping Gold Conduit Filaments */}
      <path
        className="doodle-wire"
        d="M-30 690C248 585 393 680 610 628S1014 532 1470 676"
      />
      <path
        className="doodle-wire"
        d="M-40 778C288 676 455 758 716 694S1138 622 1475 748"
      />
      <path
        className="doodle-wire"
        d="M110 878C334 748 545 816 792 754S1169 704 1410 834"
      />

      {/* Bottom Corner Botanical Flourishes */}
      <g className="doodle-stroke-gold" transform="translate(88, 760)">
        <path d="M0 90C24 62 56 48 92 48" />
        <path d="M44 58C38 42 44 28 56 22C60 36 55 49 44 58Z" />
        <path d="M68 50C76 36 90 32 102 38C94 50 81 54 68 50Z" />
      </g>

      <g className="doodle-stroke-rose" transform="translate(1250, 765)">
        <path d="M96 86C72 58 40 44 4 44" />
        <path d="M52 54C58 38 52 24 40 18C36 32 41 45 52 54Z" />
        <path d="M28 46C20 32 6 28 -6 34C2 46 15 50 28 46Z" />
      </g>
    </svg>
  );
}

function MoodIcon({ mood }: { mood: string }) {
  if (mood === "Stillness") {
    return (
      <svg viewBox="0 0 18 18" aria-hidden="true">
        <path d="M9 16c-.2-4.3.2-7.8 1.2-10.4M10.1 7.7C6.8 6.4 5.4 4 6.5 1.7c2.6.8 4 2.8 3.6 6ZM10.1 7.7c.7-3.2 2.6-5.1 5.1-5.2.1 2.7-1.6 4.5-5.1 5.2ZM8.8 11.4c-2.2.2-3.7 1.3-4.6 3.2 2.2.3 3.7-.8 4.6-3.2Z" />
      </svg>
    );
  }
  if (mood === "Reverie") {
    return (
      <svg viewBox="0 0 18 18" aria-hidden="true">
        <path d="M9.2 1.5c.2 3.3 1.3 4.6 4.3 4.8-3 .2-4.1 1.5-4.3 4.8C9 7.8 7.9 6.5 4.9 6.3c3-.2 4.1-1.5 4.3-4.8ZM14.8 10.7c.1 1.4.6 1.9 1.7 2-1.1.1-1.6.6-1.7 2-.1-1.4-.6-1.9-1.7-2 1.1-.1 1.6-.6 1.7-2ZM1.7 14.4c3.6-2.9 6.9-2.7 9.9.5" />
      </svg>
    );
  }
  if (mood === "Unspoken") {
    return (
      <svg viewBox="0 0 18 18" aria-hidden="true">
        <path d="M2.1 4.3h13.8v9.5H2.1zM2.5 5l6.5 5 6.5-5M2.5 13.4l4.7-4.8M15.5 13.4l-4.7-4.8" />
        <circle cx="9" cy="10" r="1.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 18 18" aria-hidden="true">
      <path d="M11.9 2.2A6.3 6.3 0 1 0 15.8 12 5.5 5.5 0 0 1 11.9 2.2ZM4 15.7c1.4-3.4 3.5-5.8 6.3-7.2M6.2 12.6c-1.9-.1-3.2-.8-3.8-2.2 1.9-.5 3.3.2 4.2 1.8M8.6 9.5c-.3-1.8.2-3.2 1.6-4.1.8 1.5.4 2.9-1.2 4.3" />
    </svg>
  );
}

const getFriendlyError = (error: unknown) => {
  const code =
    typeof error === "object" && error && "code" in error ? String(error.code) : "unknown";
  const messages: Record<string, string> = {
    "auth/email-already-in-use": "This archive key is already registered.",
    "auth/invalid-credential": "The email or password does not match this archive.",
    "auth/invalid-email": "Enter a valid email address.",
    "auth/popup-closed-by-user": "The Google sign-in window was closed.",
    "auth/weak-password": "Choose a password that meets every criterion.",
  };
  return messages[code] ?? "The threshold could not open. Please try again.";
};

export default function AuthThreshold() {
  const cardRef = useRef<HTMLDivElement>(null);
  const previousCardHeight = useRef<number | null>(null);
  const authInitialized = useRef(false);
  const [view, setView] = useState<View>("threshold");
  const [engaged, setEngaged] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [nickname, setNickname] = useState("");
  const [email, setEmail] = useState("");
  const [emailInvalid, setEmailInvalid] = useState(false);
  const [emailShake, setEmailShake] = useState(0);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [criteriaOpen, setCriteriaOpen] = useState(false);
  const [passwordWarning, setPasswordWarning] = useState(false);
  const [criteriaPulse, setCriteriaPulse] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [unsealedEntries, setUnsealedEntries] = useState<Set<string>>(new Set());
  const [entryTitle, setEntryTitle] = useState("");
  const [entryBody, setEntryBody] = useState("");
  const [entryMood, setEntryMood] = useState("Stillness");

  const criteria = useMemo(
    () => [
      { label: "At least 8 characters", met: password.length >= 8 },
      { label: "1 uppercase letter (A–Z)", met: /[A-Z]/.test(password) },
      { label: "1 lowercase letter (a–z)", met: /[a-z]/.test(password) },
      { label: "1 number (0–9)", met: /\d/.test(password) },
      { label: "1 special character {!@#$%^&*}", met: /[!@#$%^&*]/.test(password) },
    ],
    [password],
  );
  const passwordValid = criteria.every((criterion) => criterion.met);

  const emailIsValid = (value: string) => {
    const normalized = value.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(normalized)) return false;
    const domain = normalized.split("@")[1];
    if ((domain === "gmail" || domain.startsWith("gmail.")) && domain !== "gmail.com") return false;
    return true;
  };

  const validateEmail = () => {
    const valid = emailIsValid(email);
    setEmailInvalid(!valid);
    if (!valid) setEmailShake((value) => value + 1);
    return valid;
  };

  useEffect(() => {
    return onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (authInitialized.current || !currentUser) {
        authInitialized.current = true;
        return;
      }
      authInitialized.current = true;

      const profile = await getDoc(doc(db, "users", currentUser.uid));
      const savedName = profile.data()?.name;
      if (savedName) {
        setNickname(savedName);
        setView("sanctuary");
      } else {
        setView("nickname");
      }
      setEngaged(true);
    });
  }, []);

  useEffect(() => {
    if (!user || view !== "sanctuary") {
      setEntries([]);
      return;
    }

    const entriesQuery = query(
      collection(db, "users", user.uid, "entries"),
      orderBy("createdAt", "desc"),
    );
    return onSnapshot(
      entriesQuery,
      (snapshot) =>
        setEntries(
          snapshot.docs.map((entry) => ({
            id: entry.id,
            title: String(entry.data().title ?? ""),
            body: String(entry.data().body ?? ""),
            mood: String(entry.data().mood ?? entry.data().seal ?? "Stillness"),
            createdAt:
              typeof entry.data().createdAt?.toDate === "function"
                ? entry.data().createdAt.toDate()
                : null,
          })),
        ),
      () => setMessage("Entries could not be read. Check your Firestore permissions."),
    );
  }, [user, view]);

  useEffect(() => {
    if (view !== "sanctuary") return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.scrollTo({ top: 0, behavior: "smooth" });
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [view]);

  useEffect(() => {
    if (passwordValid) setPasswordWarning(false);
  }, [passwordValid]);

  useLayoutEffect(() => {
    const card = cardRef.current;
    const previousHeight = previousCardHeight.current;
    if (!card || previousHeight === null) return;

    card.style.height = "auto";
    const nextHeight = card.getBoundingClientRect().height;
    card.style.height = `${previousHeight}px`;
    card.style.overflow = "hidden";
    void card.offsetHeight;
    requestAnimationFrame(() => {
      card.style.height = `${nextHeight}px`;
    });

    const timer = window.setTimeout(() => {
      card.style.height = "auto";
      card.style.overflow = "";
      previousCardHeight.current = null;
    }, 480);
    return () => window.clearTimeout(timer);
  }, [view]);

  const changeView = (nextView: View) => {
    morphView(nextView, () => {
      setEmailInvalid(false);
      setPassword("");
      setShowPassword(false);
      setCriteriaOpen(false);
    });
  };

  const morphView = (nextView: View, prepare?: () => void) => {
    previousCardHeight.current = cardRef.current?.getBoundingClientRect().height ?? null;
    setIsTransitioning(true);
    window.setTimeout(() => {
      prepare?.();
      setMessage("");
      setEngaged(nextView !== "threshold");
      setView(nextView);
      setIsTransitioning(false);
    }, 480);
  };

  const loadProfile = async (currentUser: User) => {
    const profile = await getDoc(doc(db, "users", currentUser.uid));
    const savedName = profile.data()?.name;
    setUser(currentUser);
    if (savedName) {
      setNickname(savedName);
      morphView("sanctuary");
    } else {
      setNickname(currentUser.displayName ?? "");
      morphView("nickname");
    }
    setEngaged(true);
  };

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateEmail()) return;
    setBusy(true);
    setMessage("");
    try {
      const credential = await signInWithEmailAndPassword(auth, email, password);
      await loadProfile(credential.user);
    } catch (error) {
      const code =
        typeof error === "object" && error && "code" in error ? String(error.code) : "unknown";
      if (code === "auth/user-not-found") {
        morphView("no-vault");
      } else if (code === "auth/invalid-credential" || code === "auth/wrong-password") {
        try {
          const methods = await fetchSignInMethodsForEmail(auth, email.trim());
          if (methods.length === 0) {
            morphView("no-vault");
          } else {
            setMessage("Passphrase did not unseal this archive.");
          }
        } catch {
          setMessage("Passphrase did not unseal this archive.");
        }
      } else {
        setMessage(getFriendlyError(error));
      }
    } finally {
      setBusy(false);
    }
  };

  const handleRegister = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateEmail()) return;
    if (!passwordValid) {
      setCriteriaOpen(true);
      setPasswordWarning(true);
      setCriteriaPulse((value) => value + 1);
      return;
    }
    setBusy(true);
    setMessage("");
    try {
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      setUser(credential.user);
      setNickname("");
      morphView("nickname");
    } catch (error) {
      setMessage(getFriendlyError(error));
    } finally {
      setBusy(false);
    }
  };

  const handleGoogle = async () => {
    setBusy(true);
    setMessage("");
    try {
      const credential = await signInWithPopup(auth, googleProvider);
      await loadProfile(credential.user);
    } catch (error) {
      setMessage(getFriendlyError(error));
    } finally {
      setBusy(false);
    }
  };

  const handleNickname = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user || !nickname.trim()) return;
    setBusy(true);
    setMessage("");
    try {
      const name = nickname.trim();
      await updateProfile(user, { displayName: name });
      await setDoc(
        doc(db, "users", user.uid),
        {
          name,
          email: user.email,
          createdAt: serverTimestamp(),
        },
        { merge: true },
      );
      setNickname(name);
      morphView("sanctuary");
    } catch {
      setMessage("Your archive name could not be saved. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const handleEntry = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user || !entryBody.trim()) return;
    setBusy(true);
    setMessage("");
    try {
      await addDoc(collection(db, "users", user.uid, "entries"), {
        title: entryTitle.trim() || "Untitled reflection",
        body: entryBody.trim(),
        mood: entryMood,
        seal: entryMood,
        createdAt: serverTimestamp(),
      });
      setEntryTitle("");
      setEntryBody("");
    } catch {
      setMessage("This reflection could not be sealed. Check your Firestore permissions.");
    } finally {
      setBusy(false);
    }
  };

  const handleLock = async () => {
    await signOut(auth);
    setUser(null);
    setNickname("");
    setEmail("");
    setPassword("");
    morphView("threshold", () => {
      setMessage("");
      setEngaged(false);
    });
  };

  const wordCount = entryBody.trim() ? entryBody.trim().split(/\s+/).length : 0;

  if (view === "sanctuary") {
    return (
      <main className={`sanctuary-page${isTransitioning ? " is-leaving" : ""}`}>
        <div className="sanctuary-ambient" aria-hidden="true" />
        <div className="sanctuary-fixed-art" aria-hidden="true">
          <SanctuaryDoodles />
        </div>

        <nav className="sanctuary-nav">
          <div className="sanctuary-brand">
            <span>A</span>
            <p>
              A R C A <i>—</i> Private Journal Archive
            </p>
          </div>
          <div className="thoughts-active">
            <span />
            Time - Thoughts active
          </div>
          <div className="sanctuary-user">
            <p>
              {nickname} <span>·</span> {user?.email}
            </p>
            <button type="button" onClick={handleLock}>
              Lock Vault
            </button>
          </div>
        </nav>

        <div className="sanctuary-scroll">
          <header className="sanctuary-hero">
            <p>THE PRIVATE SANCTUARY — ARCHIVE UNLOCKED</p>
            <h1>Welcome back, {nickname}</h1>
            <span>Your late-night reflections, sealed behind gold and shadow.</span>
          </header>

          <section className="sanctuary-workspace">
            <article
              className="workspace-panel midnight-desk"
              style={{
                backgroundColor: "rgba(18, 14, 22, 0.32)",
                backdropFilter: "blur(22px) saturate(140%)",
                WebkitBackdropFilter: "blur(22px) saturate(140%)",
                border: "1px solid rgba(238, 180, 192, 0.18)",
                zIndex: 10,
              }}
            >
              <div className="workspace-heading">
                <p>NEW PRIVATE ENTRY</p>
                <h2>The Midnight Desk</h2>
              </div>
              <form onSubmit={handleEntry}>
                <div className="sanctuary-field">
                  <label htmlFor="sanctuary-title">Entry Title</label>
                  <input
                    id="sanctuary-title"
                    value={entryTitle}
                    onChange={(event) => setEntryTitle(event.target.value)}
                    placeholder="A name for this quiet hour"
                  />
                </div>
                <fieldset className="mood-selector">
                  <legend>Mood Seal</legend>
                  <div>
                    {moods.map((mood) => (
                      <button
                        className={entryMood === mood.name ? "is-selected" : ""}
                        type="button"
                        key={mood.name}
                        onClick={() => setEntryMood(mood.name)}
                        data-tooltip={mood.meaning}
                      >
                        <MoodIcon mood={mood.name} />
                        <span>{mood.name}</span>
                      </button>
                    ))}
                  </div>
                </fieldset>
                <div className="sanctuary-field reflection-field">
                  <label htmlFor="sanctuary-reflection">Reflection</label>
                  <textarea
                    id="sanctuary-reflection"
                    value={entryBody}
                    onChange={(event) => setEntryBody(event.target.value)}
                    placeholder="What asks to be remembered tonight?"
                    style={{ backgroundColor: "rgba(10, 8, 12, 0.35)" }}
                    required
                  />
                  <span>{wordCount} words</span>
                </div>
                <button className="sanctuary-primary" type="submit" disabled={busy}>
                  {busy ? "Sealing reflection…" : "Seal Entry to Archive →"}
                </button>
                <p className="sanctuary-message" aria-live="polite">
                  {message}
                </p>
              </form>
            </article>

            <article
              className="workspace-panel sealed-chronicle"
              style={{
                backgroundColor: "rgba(18, 14, 22, 0.32)",
                backdropFilter: "blur(22px) saturate(140%)",
                WebkitBackdropFilter: "blur(22px) saturate(140%)",
                border: "1px solid rgba(238, 180, 192, 0.18)",
                zIndex: 10,
              }}
            >
              <div className="workspace-heading chronicle-heading">
                <div>
                  <p>REAL-TIME PRIVATE RECORD</p>
                  <h2>The Sealed Chronicle</h2>
                </div>
                <span>{entries.length.toString().padStart(2, "0")} entries</span>
              </div>
              <div className="sanctuary-entry-list" aria-live="polite">
                {entries.length === 0 ? (
                  <div className="sanctuary-empty">
                    <WaxLily />
                    <p>Your first blank page is waiting in the dark.</p>
                  </div>
                ) : (
                  entries.map((entry) => {
                    const isUnsealed = unsealedEntries.has(entry.id);
                    return (
                      <article className={isUnsealed ? "is-unsealed" : ""} key={entry.id}>
                        <div className="entry-meta">
                          <time>
                            {entry.createdAt
                              ? entry.createdAt.toLocaleString([], {
                                  month: "short",
                                  day: "2-digit",
                                  year: "numeric",
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })
                              : "Sealing…"}
                          </time>
                          <span>{entry.mood}</span>
                        </div>
                        <h3>{entry.title}</h3>
                        <p>{entry.body}</p>
                        <div className="entry-actions">
                          <button
                            type="button"
                            onClick={() =>
                              setUnsealedEntries((current) => {
                                const next = new Set(current);
                                if (next.has(entry.id)) next.delete(entry.id);
                                else next.add(entry.id);
                                return next;
                              })
                            }
                          >
                            {isUnsealed ? "Seal Entry" : "Unseal Entry"}
                          </button>
                          <i>·</i>
                          <button
                            type="button"
                            onClick={() =>
                              user &&
                              deleteDoc(doc(db, "users", user.uid, "entries", entry.id)).catch(() =>
                                setMessage("This entry could not be removed."),
                              )
                            }
                          >
                            Delete
                          </button>
                        </div>
                      </article>
                    );
                  })
                )}
              </div>
            </article>
          </section>

          <footer className="arca-sanctuary-beta-footer" aria-label="Development status">
            <span className="arca-beta-filament" aria-hidden="true" />
            <p className="arca-beta-badge">SANCTUARY EDITION · BETA v0.9</p>
            <p className="arca-beta-copy">
              “This sanctuary is still in its quiet beta phase — actively crafted, refined, and
              updated in the dark as new chapters of the archive take shape.”
            </p>
          </footer>
        </div>
      </main>
    );
  }

  const renderGoogle = () => (
    <>
      <div className="divider">
        <span />
        <p>or continue with</p>
        <span />
      </div>
      <button className="google-button" type="button" onClick={handleGoogle} disabled={busy}>
        <GoogleIcon />
        <span>Continue with Google</span>
      </button>
    </>
  );

  const isOpen = engaged || view !== "threshold";

  return (
    <section className="auth-panel">
      <div
        className={`auth-card auth-view-${view}${isOpen ? " is-open" : ""}`}
        onClick={() => view === "threshold" && setEngaged(true)}
        ref={cardRef}
      >
        <div className="card-rule">
          <span>{view === "sanctuary" ? "THE PRIVATE SANCTUARY" : "MEMBER ACCESS"}</span>
          <span>{view === "threshold" ? "01" : "ARCA"}</span>
        </div>

        <div className={`auth-stage${isTransitioning ? " is-exiting" : ""}`} key={view}>
          {view === "threshold" && (
            <>
              <div className="heading-group">
                <button
                  className="wax-seal"
                  type="button"
                  aria-label="Unseal your private archive"
                  aria-expanded={isOpen}
                  onClick={() => setEngaged(true)}
                >
                  <WaxLily />
                </button>
                <p className="eyebrow">THE PRIVATE JOURNAL</p>
                <h1>Unlock Your Archive</h1>
                <p className="welcome-dedication">
                  We welcome you to our heartfelt project — a quiet sanctuary woven in shadow and
                  illuminated by unhurried reflections, where every unspoken thought finds a home.
                  <span>~ with love, the ARCA Team</span>
                </p>
              </div>
              <div className="access-content threshold-choices">
                <button className="primary-button" type="button" onClick={() => changeView("login")}>
                  Re-enter Archive
                  <span aria-hidden="true">→</span>
                </button>
                <button
                  className="threshold-secondary"
                  type="button"
                  onClick={() => changeView("register")}
                >
                  Create Archive
                </button>
              </div>
            </>
          )}

          {view === "login" && (
            <>
              <div className="heading-group compact-heading">
                <p className="eyebrow">RE-ENTER THE PRIVATE JOURNAL</p>
                <h1>Unlock Your Archive</h1>
                <p>Return to your private entries, late-night reflections, and quiet notes.</p>
              </div>
              <form onSubmit={handleLogin} noValidate>
                <div
                  className={`field email-field${emailInvalid ? ` is-invalid shake-${emailShake % 2}` : ""}`}
                >
                  <label htmlFor="login-email">Email address</label>
                  <input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (emailInvalid && emailIsValid(event.target.value)) setEmailInvalid(false);
                    }}
                    onBlur={validateEmail}
                    placeholder="name@studio.com"
                    autoComplete="email"
                    required
                  />
                  {emailInvalid && (
                    <p className="email-validation-note">
                      This address cannot unseal a threshold — please enter a valid email (e.g.,
                      name@gmail.com).
                    </p>
                  )}
                </div>
                <PasswordField
                  id="login-password"
                  password={password}
                  showPassword={showPassword}
                  setPassword={setPassword}
                  setShowPassword={setShowPassword}
                />
                <button className="primary-button" type="submit" disabled={busy}>
                  {busy ? "Opening…" : "Enter Journal →"}
                </button>
                <p className="form-message" aria-live="polite">
                  {message}
                </p>
              </form>
              {renderGoogle()}
              <div className="auth-switches">
                <button type="button" onClick={() => changeView("threshold")}>
                  ← Back to threshold
                </button>
                <button type="button" onClick={() => changeView("register")}>
                  New here? Create Archive
                </button>
              </div>
            </>
          )}

          {view === "no-vault" && (
            <div className="no-vault-state">
              <div className="heading-group compact-heading">
                <p className="eyebrow">THRESHOLD UNCLAIMED · 01</p>
                <h1>No Vault Found Yet</h1>
                <p className="no-vault-message">
                  “You have not yet created an archive under <strong>{email}</strong>. Every quiet
                  reflection begins with sealing your first threshold.”
                </p>
              </div>
              <button
                className="primary-button"
                type="button"
                onClick={() =>
                  morphView("register", () => {
                    setPassword("");
                    setShowPassword(false);
                    setCriteriaOpen(true);
                  })
                }
              >
                Create Archive →
              </button>
              <button
                className="no-vault-back"
                type="button"
                onClick={() =>
                  morphView("login", () => {
                    setEmail("");
                    setPassword("");
                  })
                }
              >
                ← Try a different email
              </button>
            </div>
          )}

          {view === "register" && (
            <>
              <div className="heading-group compact-heading">
                <p className="eyebrow">FIRST ENTRY · PRIVATE ACCESS</p>
                <h1>Create Your Archive</h1>
                <p>Begin a private record that belongs only to you.</p>
              </div>
              <form onSubmit={handleRegister} noValidate>
                <div
                  className={`field email-field${emailInvalid ? ` is-invalid shake-${emailShake % 2}` : ""}`}
                >
                  <label htmlFor="register-email">Email address</label>
                  <input
                    id="register-email"
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (emailInvalid && emailIsValid(event.target.value)) setEmailInvalid(false);
                    }}
                    onBlur={validateEmail}
                    placeholder="name@studio.com"
                    autoComplete="email"
                    required
                  />
                  {emailInvalid && (
                    <p className="email-validation-note">
                      This address cannot unseal a threshold — please enter a valid email (e.g.,
                      name@gmail.com).
                    </p>
                  )}
                </div>
                <div className="field register-password-field">
                  <label htmlFor="register-password">Password</label>
                  <div className="password-wrap">
                    <input
                      id="register-password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      onFocus={() => setCriteriaOpen(true)}
                      placeholder="Create a private key"
                      autoComplete="new-password"
                      required
                    />
                    <button
                      className="visibility"
                      type="button"
                      onClick={() => {
                        setShowPassword((value) => !value);
                        setCriteriaOpen(true);
                      }}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      <EyeIcon hidden={!showPassword} />
                    </button>
                  </div>
                  <div
                    className={`password-criteria${criteriaOpen ? " is-visible" : ""}${passwordWarning ? " has-warning" : ""}`}
                    key={criteriaPulse}
                  >
                    <p>PASSWORD KEY</p>
                    {criteria.map((criterion) => (
                      <span className={criterion.met ? "is-met" : ""} key={criterion.label}>
                        <i aria-hidden="true">{criterion.met ? "✓" : "·"}</i>
                        {criterion.label}
                      </span>
                    ))}
                    {passwordWarning && (
                      <em>
                        Complete all five seals above to forge a key strong enough for your archive.
                      </em>
                    )}
                  </div>
                </div>
                <button
                  className={`primary-button${!passwordValid ? " is-incomplete" : ""}`}
                  type="submit"
                  disabled={busy}
                  aria-disabled={!passwordValid || busy}
                >
                  {busy ? "Creating…" : "Continue →"}
                </button>
                <p className="form-message" aria-live="polite">
                  {message}
                </p>
              </form>
              {renderGoogle()}
              <div className="auth-switches">
                <button type="button" onClick={() => changeView("threshold")}>
                  ← Back to threshold
                </button>
                <button type="button" onClick={() => changeView("login")}>
                  Already writing here? Re-enter
                </button>
              </div>
            </>
          )}

          {view === "nickname" && (
            <div className="identity-card">
              <div className="heading-group compact-heading">
                <p className="eyebrow">FIRST THRESHOLD · IDENTITY</p>
                <h1>How shall the archive address you?</h1>
                <p>Your chosen name will greet you whenever the sanctuary opens.</p>
              </div>
              <form onSubmit={handleNickname}>
                <div className="field">
                  <label htmlFor="nickname">Nickname</label>
                  <input
                    id="nickname"
                    value={nickname}
                    onChange={(event) => setNickname(event.target.value)}
                    placeholder="Mokshi or Mokshitha"
                    autoComplete="nickname"
                    required
                  />
                </div>
                <button className="primary-button" type="submit" disabled={busy || !nickname.trim()}>
                  {busy ? "Claiming…" : "Enter Sanctuary →"}
                </button>
                <p className="form-message" aria-live="polite">
                  {message}
                </p>
              </form>
            </div>
          )}
        </div>
      </div>
      {view !== "sanctuary" && <p className="privacy">Protected by encrypted access · Privacy</p>}
    </section>
  );
}

function PasswordField({
  id,
  password,
  showPassword,
  setPassword,
  setShowPassword,
}: {
  id: string;
  password: string;
  showPassword: boolean;
  setPassword: (password: string) => void;
  setShowPassword: (show: boolean | ((value: boolean) => boolean)) => void;
}) {
  return (
    <div className="field">
      <div className="label-row">
        <label htmlFor={id}>Password</label>
        <a href="#forgot">Forgot password?</a>
      </div>
      <div className="password-wrap">
        <input
          id={id}
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Enter your password"
          autoComplete="current-password"
          required
        />
        <button
          className="visibility"
          type="button"
          onClick={() => setShowPassword((value) => !value)}
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          <EyeIcon hidden={!showPassword} />
        </button>
      </div>
    </div>
  );
}