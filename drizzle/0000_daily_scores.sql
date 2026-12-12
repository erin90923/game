CREATE TABLE daily_scores (
  day TEXT NOT NULL,
  rules TEXT NOT NULL,
  device TEXT NOT NULL,
  alias TEXT NOT NULL,
  score INTEGER NOT NULL,
  ending TEXT NOT NULL,
  year INTEGER NOT NULL,
  submitted_at INTEGER NOT NULL,
  PRIMARY KEY (day, rules, device)
);
--> statement-breakpoint
CREATE INDEX daily_scores_rank ON daily_scores(day, rules, score DESC, submitted_at ASC);
