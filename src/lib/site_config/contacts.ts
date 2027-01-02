// @ts-nocheck
import { db } from "@/lib/firebase";
import { doc, getDoc, onSnapshot } from "firebase/firestore";
import { connection } from "next/server";

export interface SiteContactsConfig {
  "support-email"?: string;
  telegram?: string;
  facebookm?: string;
  discord?: string;
  "google-chat"?: string;
  [key: string]: unknown;
}

/**
 * Fetches contact info from Firestore document: /site_config/contacts (Server-side)
 */
export async function getSiteContacts(): Promise<SiteContactsConfig | null> {
  try {
    await connection();
    const docRef = doc(db, "site_config", "contacts");
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data() as SiteContactsConfig;
    }
  } catch (error) {
    console.error("Failed to read site contacts from Firestore:", error);
  }
  return null;
}

/**
 * Fetches support email from /site_config/contacts (field: 'support-email'). (Server-side)
 */
export async function getSupportEmail(): Promise<string | null> {
  const contacts = await getSiteContacts();
  if (contacts && typeof contacts["support-email"] === "string") {
    const email = contacts["support-email"].trim();
    if (email !== "") {
      return email;
    }
  }
  return null;
}

/**
 * Fetches telegram link from /site_config/contacts (field: 'telegram'). (Server-side)
 */
export async function getTelegramUrl(): Promise<string | null> {
  const contacts = await getSiteContacts();
  if (contacts && typeof contacts["telegram"] === "string") {
    const telegram = contacts["telegram"].trim();
    if (telegram !== "") {
      return telegram;
    }
  }
  return null;
}

/**
 * Fetches Facebook Messenger link from /site_config/contacts (field: 'facebookm'). (Server-side)
 */
export async function getFacebookMessengerUrl(): Promise<string | null> {
  const contacts = await getSiteContacts();
  if (contacts && typeof contacts["facebookm"] === "string") {
    const messenger = contacts["facebookm"].trim();
    if (messenger !== "") {
      return messenger;
    }
  }
  return null;
}

/**
 * Fetches Discord link from /site_config/contacts (field: 'discord'). (Server-side)
 */
export async function getDiscordUrl(): Promise<string | null> {
  const contacts = await getSiteContacts();
  if (contacts && typeof contacts["discord"] === "string") {
    const discord = contacts["discord"].trim();
    if (discord !== "") {
      return discord;
    }
  }
  return null;
}

/**
 * Fetches Google Chat link from /site_config/contacts (field: 'google-chat'). (Server-side)
 */
export async function getGoogleChatUrl(): Promise<string | null> {
  const contacts = await getSiteContacts();
  if (contacts && typeof contacts["google-chat"] === "string") {
    const gchat = contacts["google-chat"].trim();
    if (gchat !== "") {
      return gchat;
    }
  }
  return null;
}

/**
 * Real-time subscription to site contacts from /site_config/contacts (Client-side / onSnapshot)
 */
export function subscribeToSiteContacts(callback: (data: SiteContactsConfig | null) => void) {
  try {
    const docRef = doc(db, "site_config", "contacts");
    return onSnapshot(
      docRef,
      (docSnap) => {
        if (docSnap.exists()) {
          callback(docSnap.data() as SiteContactsConfig);
        } else {
          callback(null);
        }
      },
      (error) => {
        console.error("Failed to subscribe to site contacts:", error);
        callback(null);
      }
    );
  } catch (error) {
    console.error("Failed to initialize site contacts subscription:", error);
    callback(null);
    return () => {};
  }
}

/**
 * Real-time subscription to support email (Client-side / onSnapshot)
 */
export function subscribeToSupportEmail(callback: (email: string | null) => void) {
  return subscribeToSiteContacts((contacts) => {
    if (contacts && typeof contacts["support-email"] === "string") {
      const email = contacts["support-email"].trim();
      callback(email !== "" ? email : null);
    } else {
      callback(null);
    }
  });
}

/**
 * Real-time subscription to telegram link (Client-side / onSnapshot)
 */
export function subscribeToTelegram(callback: (telegram: string | null) => void) {
  return subscribeToSiteContacts((contacts) => {
    if (contacts && typeof contacts["telegram"] === "string") {
      const telegram = contacts["telegram"].trim();
      callback(telegram !== "" ? telegram : null);
    } else {
      callback(null);
    }
  });
}

/**
 * Real-time subscription to Facebook Messenger link (Client-side / onSnapshot)
 */
export function subscribeToFacebookMessenger(callback: (messenger: string | null) => void) {
  return subscribeToSiteContacts((contacts) => {
    if (contacts && typeof contacts["facebookm"] === "string") {
      const messenger = contacts["facebookm"].trim();
      callback(messenger !== "" ? messenger : null);
    } else {
      callback(null);
    }
  });
}

/**
 * Real-time subscription to Discord link (Client-side / onSnapshot)
 */
export function subscribeToDiscord(callback: (discord: string | null) => void) {
  return subscribeToSiteContacts((contacts) => {
    if (contacts && typeof contacts["discord"] === "string") {
      const discord = contacts["discord"].trim();
      callback(discord !== "" ? discord : null);
    } else {
      callback(null);
    }
  });
}

/**
 * Real-time subscription to Google Chat link (Client-side / onSnapshot)
 */
export function subscribeToGoogleChat(callback: (gchat: string | null) => void) {
  return subscribeToSiteContacts((contacts) => {
    if (contacts && typeof contacts["google-chat"] === "string") {
      const gchat = contacts["google-chat"].trim();
      callback(gchat !== "" ? gchat : null);
    } else {
      callback(null);
    }
  });
}

/**
 * Returns the appropriate link for an email address.
 * If it's a Gmail address, opens Gmail web compose with optional subject and body. Otherwise, uses mailto.
 */
export function getEmailHref(email: string, subject?: string, body?: string): string {
  if (!email) return "#";
  if (email.toLowerCase().includes("@gmail.com")) {
    let url = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;
    if (subject) url += `&su=${encodeURIComponent(subject)}`;
    if (body) url += `&body=${encodeURIComponent(body)}`;
    return url;
  }
  let mailto = `mailto:${email}`;
  const params: string[] = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  if (params.length > 0) {
    mailto += `?${params.join("&")}`;
  }
  return mailto;
}
