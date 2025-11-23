import { NoteItem, UserProfile } from "../types";
import { INITIAL_NOTES } from "../data";

const DB_KEY = "intellinotes_users";

interface UserSchema {
  password: string; // In a real app, this must be hashed. Storing plain text for demo only.
  data: NoteItem[];
}

interface Database {
  users: Record<string, UserSchema>;
}

const getDB = (): Database => {
  const dbStr = localStorage.getItem(DB_KEY);
  return dbStr ? JSON.parse(dbStr) : { users: {} };
};

const saveDB = (db: Database) => {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
};

export const authService = {
  login: (username: string, password: string): UserProfile | null => {
    const db = getDB();
    const user = db.users[username];
    
    if (user && user.password === password) {
      return { username, notes: user.data };
    }
    return null;
  },

  register: (username: string, password: string): UserProfile | { error: string } => {
    const db = getDB();
    
    if (db.users[username]) {
      return { error: "Username already exists" };
    }

    // Initialize new user with default data
    const newUserEntry: UserSchema = {
      password,
      data: JSON.parse(JSON.stringify(INITIAL_NOTES)) // Deep copy initial notes
    };

    db.users[username] = newUserEntry;
    saveDB(db);

    return { username, notes: newUserEntry.data };
  },

  saveUserData: (username: string, notes: NoteItem[]) => {
    const db = getDB();
    if (db.users[username]) {
      db.users[username].data = notes;
      saveDB(db);
    }
  }
};