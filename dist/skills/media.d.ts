import type { SkillHandler } from "./executor.js";
/**
 * Image-edit skill.
 * Uses sharp for image processing. Falls back to error if sharp not available.
 * Operations: resize, crop, convert, EXIF strip, watermark.
 */
export declare const imageEditHandler: SkillHandler;
/**
 * Video-edit skill.
 * Shells out to ffmpeg. Operations: convert, trim, concat, frame extract.
 */
export declare const videoEditHandler: SkillHandler;
/**
 * Audio-edit skill.
 * Uses ffmpeg for editing, delegates transcription to whisper-local MCP.
 */
export declare const audioEditHandler: SkillHandler;
//# sourceMappingURL=media.d.ts.map