// Guard against overwriting real published reports with demo seed data.
// Local seeding is unaffected; only the remote seed command calls this.
if (process.env.SEED_CONFIRM !== "yes") {
  console.error(
    [
      "Refusing to seed the production D1 database.",
      "The seed files are demo content and would overwrite real reports.",
      "If this is a brand-new database, re-run with:",
      "  SEED_CONFIRM=yes npm run db:seed:remote",
    ].join("\n")
  );
  process.exit(1);
}
