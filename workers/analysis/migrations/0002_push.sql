-- Event-based FCM push state for the daily report.
-- push_sent_at is set only after FCM accepted the topic message. A failed
-- push leaves it NULL so an admin retry can send it again without republishing
-- or regenerating the report.

ALTER TABLE daily_reports ADD COLUMN push_sent_at TEXT;
ALTER TABLE daily_reports ADD COLUMN push_error TEXT;

CREATE INDEX IF NOT EXISTS idx_daily_reports_push
  ON daily_reports (lang, report_date DESC, push_sent_at);
