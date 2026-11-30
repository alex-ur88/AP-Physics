// Backward-compatible entry point for the previous Unit 1 validation command.
import '../build.mjs';
await import('./course.mjs');
await import('./models.mjs');
await import('./quiz.mjs');
