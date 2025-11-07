-- ===================================
-- WORDLE CLONE DATABASE SCHEMA (FINAL)
-- ===================================

PRAGMA foreign_keys = ON;

-- ====================
-- USERS
-- ====================
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    last_login DATETIME
);

-- ====================
-- GAMES
-- ====================
CREATE TABLE games (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    game_uuid TEXT UNIQUE NOT NULL,
    start_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    end_date DATETIME,
    target_word TEXT NOT NULL,
    status TEXT CHECK(status IN ('in_progress', 'won', 'lost')) DEFAULT 'in_progress',
    max_attempts INTEGER DEFAULT 6,
    attempts_used INTEGER DEFAULT 0,
    difficulty TEXT DEFAULT 'normal',
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- ====================
-- GUESSES
-- ====================
CREATE TABLE guesses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    game_id INTEGER NOT NULL,
    guess_number INTEGER NOT NULL,
    guess_word TEXT NOT NULL,
    result_json TEXT NOT NULL,             -- [{letter, status}, ...]
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (game_id) REFERENCES games(id)
);

-- ====================
-- STATS
-- ====================
CREATE TABLE stats (
    user_id INTEGER PRIMARY KEY,
    games_played INTEGER DEFAULT 0,
    games_won INTEGER DEFAULT 0,
    current_streak INTEGER DEFAULT 0,
    max_streak INTEGER DEFAULT 0,
    average_guesses REAL DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- ====================
-- GROUPS
-- ====================
CREATE TABLE groups (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE NOT NULL,
    description TEXT,
    created_by INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id)
);

-- ====================
-- GROUP MEMBERS
-- ====================
CREATE TABLE group_members (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    group_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    joined_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    role TEXT CHECK(role IN ('member', 'admin')) DEFAULT 'member',
    FOREIGN KEY (group_id) REFERENCES groups(id),
    FOREIGN KEY (user_id) REFERENCES users(id),
    UNIQUE (group_id, user_id)
);

-- ====================
-- WORDS (DICTIONARY)
-- ====================
CREATE TABLE words (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    word TEXT UNIQUE NOT NULL
);

-- ====================
-- DAILY WORDS
-- ====================
CREATE TABLE daily_words (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT UNIQUE NOT NULL,              -- e.g., "2025-11-04"
    word_id INTEGER NOT NULL,
    FOREIGN KEY (word_id) REFERENCES words(id)
);

-- ====================
-- USER DAILY PROGRESS
-- ====================
CREATE TABLE user_daily_progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    daily_word_id INTEGER NOT NULL,
    game_id INTEGER,                        -- links to the saved game
    played_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (daily_word_id) REFERENCES daily_words(id),
    FOREIGN KEY (game_id) REFERENCES games(id),
    UNIQUE (user_id, daily_word_id)
);

-- ====================
-- INDEXES
-- ====================
CREATE INDEX idx_games_user_id ON games(user_id);
CREATE INDEX idx_guesses_game_id ON guesses(game_id);
CREATE INDEX idx_group_members_group_id ON group_members(group_id);
CREATE INDEX idx_group_members_user_id ON group_members(user_id);
CREATE INDEX idx_daily_words_date ON daily_words(date);
CREATE INDEX idx_user_daily_progress_user_id ON user_daily_progress(user_id);
CREATE INDEX idx_user_daily_progress_daily_word_id ON user_daily_progress(daily_word_id);
