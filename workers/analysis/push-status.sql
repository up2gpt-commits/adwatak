SELECT report_date, lang, status, is_fallback, push_sent_at, push_error
FROM daily_reports
ORDER BY report_date DESC, lang ASC
LIMIT 10;
