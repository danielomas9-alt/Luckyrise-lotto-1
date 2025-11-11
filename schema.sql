-- Schema for LuckyRise prototype
PRAGMA foreign_keys = ON;

CREATE TABLE users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  country TEXT,
  phone TEXT,
  created_at TEXT
);

CREATE TABLE entries (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  ticket_number TEXT NOT NULL,
  draw_id TEXT,
  created_at TEXT,
  FOREIGN KEY(user_id) REFERENCES users(id)
);

CREATE TABLE draws (
  id TEXT PRIMARY KEY,
  draw_date TEXT,
  prize TEXT,
  status TEXT,
  audit_report_url TEXT
);

CREATE TABLE winners (
  id TEXT PRIMARY KEY,
  draw_id TEXT,
  entry_id TEXT,
  prize TEXT,
  claimed_at TEXT,
  FOREIGN KEY(draw_id) REFERENCES draws(id),
  FOREIGN KEY(entry_id) REFERENCES entries(id)
);

CREATE TABLE testimonials (
  id TEXT PRIMARY KEY,
  public_name TEXT,
  text TEXT,
  location TEXT,
  consent INTEGER DEFAULT 0,
  created_at TEXT
);

-- Seed sample winners and testimonials
INSERT INTO draws (id,draw_date,prize,status) VALUES ('draw-2025-09-12','2025-09-12','₦250,000','completed');
INSERT INTO users (id,name,email,country,phone,created_at) VALUES ('user-jw','John W.','john@example.com','Nigeria','', '2025-09-12T10:00:00Z');
INSERT INTO entries (id,user_id,ticket_number,draw_id,created_at) VALUES ('entry-jw','user-jw','A-1342','draw-2025-09-12','2025-09-12T10:05:00Z');
INSERT INTO winners (id,draw_id,entry_id,prize,claimed_at) VALUES ('winner-jw','draw-2025-09-12','entry-jw','₦250,000','2025-09-13T09:00:00Z');

INSERT INTO testimonials (id,public_name,text,location,consent,created_at) VALUES ('t1','Aisha O.','I couldn\'t believe it — won a phone! The team was transparent and quick with verification.','Lagos',1,'2025-08-14T12:00:00Z');
INSERT INTO testimonials (id,public_name,text,location,consent,created_at) VALUES ('t2','Michael B.','Great experience. Clear rules and quick payouts. Highly recommended.','Accra',1,'2025-10-02T09:00:00Z');
