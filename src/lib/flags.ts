/**
 * Feature flags for v1.
 *
 * SHOW_ARTISTS: artist pages and per-artist credits. Off for v1: every card is
 * credited to the studio and /artists returns 404. The artist code stays so it can
 * be switched back on when more artists join.
 */
export const SHOW_ARTISTS = false;

/** Credit used on every card while SHOW_ARTISTS is off */
export const STUDIO_CREDIT = "Dynasty Letters";
