# Changelog

All notable changes to **Swad Grill** are recorded in this file.

## [1.2.3] - 2026-11-28
### Fixed
- Updated landing page storefront and admin demo links to `/demo` and `/demo/login` so visitors reach the storefront or **One-Click Admin Demo** flow reliably.
- Fixed `AdminRoute` rendering and demo admin session verification so `/demo/dashboard` and `/demo/dashboard/settings` load cleanly without blank screens.
- Added safe order item formatting and base API URL handling in `Dashboard.jsx`.

### Added
- Added `README.md`, `HowToSetup.md`, `CLAUDE.md`, `CHANGELOG.md`, `database/schema.sql`, `database/seed.sql`, `Dockerfile`, and `docker-compose.yml` for setup, architecture reference, and deployment readiness.

## [1.0.1] - 2026-11-05
### Security & Architecture Updates
- Hardened route guards, authentication token handling, and role checks.
- Organized components, layouts, pages, and providers into modular folders.

## [1.0.0] - 2026-10-30
### Added
- Initial release of Swad Grill storefront and SwadPanel admin interface.
- Firebase authentication integration and restaurant ordering/reservation views.