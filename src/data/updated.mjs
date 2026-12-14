// When the site last changed: the date of the latest commit, so a rebuild on its own does not move it
import { execSync } from 'node:child_process';

let date;
try {
  date = execSync('git log -1 --format=%cI', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
} catch {
  // No git history, for example a downloaded copy
}

export const UPDATED = date || new Date().toISOString();
