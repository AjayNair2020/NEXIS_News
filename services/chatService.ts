import { User } from '../types';

/**
 * NEXIS Chat Service
 * Integrates with Crisp.Chat SDK to provide real-time support.
 * Associated account: ajaybinduarti@gmail.com
 */

export const syncChatUser = (user: User | null) => {
  if (typeof window !== 'undefined' && (window as any).$crisp) {
    if (user) {
      // Set User Identity in Crisp
      (window as any).$crisp.push(["set", "user:email", [user.email]]);
      (window as any).$crisp.push(["set", "user:nickname", [user.name]]);
      
      // Set Custom Data for Segmenting
      (window as any).$crisp.push(["set", "session:data", [[
        ["role", user.role],
        ["tier", user.subscription?.tier || "Basic"],
        ["status", user.subscription?.status || "Free"]
      ]]]);
      
      console.log(`[Nexis Chat] Identity synced for: ${user.email}`);
    } else {
      // Fallback or generic identity
      (window as any).$crisp.push(["set", "user:email", ["ajaybinduarti@gmail.com"]]);
      (window as any).$crisp.push(["set", "user:nickname", ["Guest Planner"]]);
    }
  }
};

export const openNexisSupport = () => {
  if (typeof window !== 'undefined' && (window as any).$crisp) {
    (window as any).$crisp.push(["do", "chat:open"]);
  } else {
    console.warn("Crisp Chat SDK not loaded yet.");
  }
};

export const setChatVisibility = (visible: boolean) => {
  if (typeof window !== 'undefined' && (window as any).$crisp) {
    (window as any).$crisp.push(["do", "chat:show" || "chat:hide"]);
  }
};
