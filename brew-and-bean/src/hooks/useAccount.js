import { useState, useEffect } from "react";

// Member accounts are saved in this browser only (there is no server).
const ACCOUNTS_KEY = "brewbean_accounts";
const SESSION_KEY = "brewbean_user";

const loadAccounts = () => {
  try {
    return JSON.parse(localStorage.getItem(ACCOUNTS_KEY)) || {};
  } catch {
    return {};
  }
};

const loadSession = () => {
  try {
    return (
      sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY)
    );
  } catch {
    return null;
  }
};

export default function useAccount() {
  const [accounts, setAccounts] = useState(loadAccounts);
  const [email, setEmail] = useState(loadSession);

  const account = (email && accounts[email]) || null;

  useEffect(() => {
    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
    } catch {
      // storage blocked
    }
  }, [accounts]);

  // Returns the member's name (the saved one, if they already have an account)
  const signIn = ({ name, email: rawEmail, remember, isSignup }) => {
    const key = rawEmail.trim().toLowerCase();
    const old = accounts[key];
    const finalName = old && !isSignup ? old.name : name;

    setAccounts((prev) => ({
      ...prev,
      [key]: { stars: 0, welcomeUsed: false, ...prev[key], name: finalName },
    }));
    setEmail(key);

    try {
      sessionStorage.removeItem(SESSION_KEY);
      localStorage.removeItem(SESSION_KEY);
      // "Remember me" keeps you signed in after the browser is closed
      (remember ? localStorage : sessionStorage).setItem(SESSION_KEY, key);
    } catch {
      // storage blocked
    }
    return finalName;
  };

  const signOut = () => {
    setEmail(null);
    try {
      sessionStorage.removeItem(SESSION_KEY);
      localStorage.removeItem(SESSION_KEY);
    } catch {
      // storage blocked
    }
  };

  // Called after checkout: take away spent stars, add earned ones
  const recordOrder = ({ starsEarned, starsSpent, rewardId }) => {
    if (!account) return;
    setAccounts((prev) => ({
      ...prev,
      [email]: {
        ...prev[email],
        stars: prev[email].stars - starsSpent + starsEarned,
        // the welcome drink is only for the first order
        welcomeUsed: true,
      },
    }));
  };

  const accountId = account ? email : null;

  return { account, accountId, signIn, signOut, recordOrder };
}