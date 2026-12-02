export const STUDIO_CSS = `#waStkApp, #waStkApp * {
  box-sizing: border-box;
}
#waStkApp {
  --wa-primary: #0f766e;
  --wa-primary-hover: #0d625b;
  --wa-primary-soft: #ecfdf5;
  --wa-accent: #15803d;
  --wa-accent-soft: #f0fdf4;
  --wa-audio: #2563eb;
  --wa-audio-hover: #1d4ed8;
  --wa-audio-soft: #eff6ff;
  --wa-gold: #8a5a12;
  --wa-gold-soft: #fbf7ee;
  --wa-bg: #ffffff;
  --wa-surface: #f8fafc;
  --wa-border: #e2e8f0;
  --wa-text: #0f172a;
  --wa-muted: #475569;
  --wa-danger: #dc2626;
  --wa-danger-soft: #fef2f2;
  --wa-warn: #b45309;
  --wa-warn-soft: #fffbeb;
  --wa-radius: 16px;
  --wa-shadow: 0 4px 20px rgba(15, 23, 42, 0.06);

  direction: rtl;
  text-align: right;
  font-family: 'Tajawal', 'Cairo', system-ui, -apple-system, 'Segoe UI', Tahoma, Arial, sans-serif;
  color: var(--wa-text);
  max-width: 900px;
  margin: 0 auto;
  line-height: 1.7;
  font-size: 16px;
}

.wa-stk-card {
  background: var(--wa-bg);
  border: 1px solid var(--wa-border);
  border-radius: var(--wa-radius);
  padding: 22px;
  box-shadow: var(--wa-shadow);
  margin-bottom: 22px;
}

.wa-stk-intro {
  font-size: 15px;
  color: var(--wa-muted);
  margin: 0 0 16px 0;
}

.wa-stk-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
}

.wa-stk-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 999px;
  font-size: 12.5px;
  font-weight: 700;
  background: var(--wa-primary-soft);
  color: var(--wa-primary);
  border: 1px solid #ccfbf1;
}

.wa-stk-badge-blue {
  background: var(--wa-audio-soft);
  color: var(--wa-audio);
  border-color: #dbeafe;
}

.wa-stk-badge-gold {
  background: var(--wa-gold-soft);
  color: var(--wa-gold);
  border-color: #ecd7a3;
}

/* Upload Dropzone */
.wa-stk-dropzone {
  border: 2px dashed #94a3b8;
  border-radius: 14px;
  background: var(--wa-surface);
  padding: 34px 20px;
  text-align: center;
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease;
  position: relative;
}

.wa-stk-dropzone:hover,
.wa-stk-dropzone.wa-stk-dragover {
  border-color: var(--wa-primary);
  background: var(--wa-primary-soft);
}

.wa-stk-dropzone input[type="file"] {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
  width: 100%;
  height: 100%;
}

.wa-stk-upload-icon {
  width: 54px;
  height: 54px;
  margin: 0 auto 12px;
  border-radius: 14px;
  background: #ffffff;
  border: 1px solid var(--wa-border);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--wa-primary);
  box-shadow: 0 2px 8px rgba(15, 118, 110, 0.1);
}

.wa-stk-drop-title {
  font-size: 17px;
  font-weight: 700;
  color: var(--wa-text);
  margin: 0 0 6px;
}

.wa-stk-drop-sub {
  font-size: 13.5px;
  color: var(--wa-muted);
  margin: 0;
}

.wa-stk-demo-row {
  display: flex;
  justify-content: center;
  margin-top: 14px;
}

.wa-stk-demo-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 18px;
  border-radius: 999px;
  border: 1px solid #e6be63;
  background: #fbf7ee;
  color: #8a5a12;
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.wa-stk-demo-btn:hover {
  background: #f6ebd1;
  border-color: #c89b3c;
}

/* Alert Boxes */
.wa-stk-alert {
  display: none;
  padding: 12px 15px;
  border-radius: 12px;
  font-size: 14px;
  margin-bottom: 16px;
  line-height: 1.6;
}
.wa-stk-alert.wa-stk-show {
  display: block;
}
.wa-stk-alert-warn {
  background: var(--wa-warn-soft);
  color: var(--wa-warn);
  border: 1px solid #fde68a;
}
.wa-stk-alert-error {
  background: var(--wa-danger-soft);
  color: var(--wa-danger);
  border: 1px solid #fecaca;
}

.wa-stk-hidden {
  display: none !important;
}

/* File Bar */
.wa-stk-filebar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 12px 14px;
  background: var(--wa-surface);
  border: 1px solid var(--wa-border);
  border-radius: 12px;
  margin-bottom: 18px;
  font-size: 13.5px;
}

.wa-stk-filemeta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  color: var(--wa-muted);
}

.wa-stk-filename {
  font-weight: 700;
  color: var(--wa-text);
  max-width: 260px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Preview Grid */
.wa-stk-preview-grid {
  display: grid;
  grid-template-columns: 1fr 240px;
  gap: 18px;
  align-items: start;
  margin-bottom: 18px;
}

.wa-stk-video-wrap {
  background: #0f172a;
  border-radius: 12px;
  overflow: hidden;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 230px;
}

.wa-stk-video-wrap video,
.wa-stk-demo-stage {
  width: 100%;
  max-height: 340px;
  display: block;
  background: #000;
}

.wa-stk-demo-stage {
  max-width: 280px;
  aspect-ratio: 1 / 1;
  margin: 14px auto;
  border-radius: 14px;
}

.wa-stk-crop-box {
  background: var(--wa-surface);
  border: 1px solid var(--wa-border);
  border-radius: 12px;
  padding: 12px;
  text-align: center;
}

.wa-stk-crop-label {
  font-size: 12.5px;
  font-weight: 700;
  color: var(--wa-muted);
  margin: 0 0 8px;
}

.wa-stk-crop-canvas {
  width: 196px;
  height: 196px;
  max-width: 100%;
  border-radius: 12px;
  border: 2px solid var(--wa-primary);
  background: repeating-conic-gradient(#e2e8f0 0% 25%, #f8fafc 0% 50%) 50% / 16px 16px;
  display: block;
  margin: 0 auto;
}

.wa-stk-crop-note {
  font-size: 11.5px;
  color: var(--wa-muted);
  margin: 8px 0 0;
}

/* Tool Panels */
.wa-stk-panel {
  background: var(--wa-surface);
  border: 1px solid var(--wa-border);
  border-radius: 12px;
  padding: 15px 16px;
  margin-bottom: 14px;
}

.wa-stk-panel-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 12px;
}

.wa-stk-panel-title {
  font-size: 14.5px;
  font-weight: 800;
  color: var(--wa-text);
  margin: 0;
}

.wa-stk-duration-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
  background: var(--wa-accent-soft);
  color: var(--wa-accent);
  border: 1px solid #bbf7d0;
}

.wa-stk-grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.wa-stk-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.wa-stk-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.wa-stk-field label {
  font-size: 13px;
  font-weight: 600;
  color: var(--wa-text);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.wa-stk-time-val {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  direction: ltr;
  color: var(--wa-primary);
  font-weight: 700;
  font-size: 12.5px;
}

.wa-stk-slider {
  width: 100%;
  accent-color: var(--wa-primary);
  cursor: pointer;
  height: 6px;
}

.wa-stk-input,
.wa-stk-select {
  width: 100%;
  padding: 8px 11px;
  border-radius: 9px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: var(--wa-text);
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 600;
}

.wa-stk-input:focus,
.wa-stk-select:focus {
  outline: none;
  border-color: var(--wa-primary);
}

.wa-stk-pills {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px;
}

.wa-stk-pill-btn {
  border: 1px solid var(--wa-border);
  background: #ffffff;
  color: var(--wa-text);
  border-radius: 9px;
  padding: 6px 12px;
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  font-family: inherit;
  transition: all 0.15s ease;
}

.wa-stk-pill-btn:hover,
.wa-stk-pill-btn.wa-stk-active {
  border-color: var(--wa-primary);
  background: var(--wa-primary-soft);
  color: var(--wa-primary);
}

.wa-stk-color-dot {
  width: 26px;
  height: 26px;
  border-radius: 999px;
  border: 2px solid #cbd5e1;
  cursor: pointer;
  padding: 0;
  transition: transform 0.12s ease, border-color 0.12s ease;
}

.wa-stk-color-dot.wa-stk-active {
  border-color: var(--wa-primary);
  transform: scale(1.12);
  box-shadow: 0 0 0 2px #99f6e4;
}

.wa-stk-check-row {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
  font-weight: 700;
  color: var(--wa-text);
  cursor: pointer;
}

.wa-stk-check-row input {
  width: 16px;
  height: 16px;
  accent-color: var(--wa-primary);
  cursor: pointer;
}

.wa-stk-presets {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
}

.wa-stk-presets-label {
  font-size: 12.5px;
  color: var(--wa-muted);
  font-weight: 600;
}

.wa-stk-settings-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--wa-border);
}

/* Audio Source Box */
.wa-stk-audio-box {
  margin-top: 10px;
  padding: 12px;
  border-radius: 10px;
  background: #ffffff;
  border: 1px solid var(--wa-border);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.wa-stk-rec-dot {
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #dc2626;
  animation: waPulse 1s infinite;
}

@keyframes waPulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.25; }
}

/* Action Buttons */
.wa-stk-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}

.wa-stk-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 18px;
  border-radius: 12px;
  border: none;
  font-family: inherit;
  font-size: 14.5px;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.18s ease, transform 0.12s ease, opacity 0.18s ease;
  text-decoration: none;
}

.wa-stk-btn:active {
  transform: scale(0.98);
}

.wa-stk-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.wa-stk-btn-primary {
  background: var(--wa-primary);
  color: #ffffff;
  flex: 1;
  min-width: 220px;
}

.wa-stk-btn-primary:hover:not(:disabled) {
  background: var(--wa-primary-hover);
}

.wa-stk-btn-secondary {
  background: #ffffff;
  color: var(--wa-text);
  border: 1px solid #cbd5e1;
}

.wa-stk-btn-secondary:hover:not(:disabled) {
  background: var(--wa-surface);
  border-color: #94a3b8;
}

.wa-stk-btn-sm {
  padding: 6px 12px;
  font-size: 12.5px;
  border-radius: 8px;
}

.wa-stk-btn-danger {
  background: #dc2626;
  color: #ffffff;
}

.wa-stk-btn-audio {
  background: var(--wa-audio);
  color: #ffffff;
  flex: 1;
}

.wa-stk-btn-audio:hover:not(:disabled) {
  background: var(--wa-audio-hover);
}

.wa-stk-btn-download {
  background: var(--wa-accent);
  color: #ffffff;
  flex: 1;
}

.wa-stk-btn-download:hover:not(:disabled) {
  background: #166534;
}

.wa-stk-btn-share {
  background: #ffffff;
  color: var(--wa-primary);
  border: 1px solid #99f6e4;
  padding: 11px 14px;
}

.wa-stk-btn-share:hover:not(:disabled) {
  background: var(--wa-primary-soft);
}

.wa-stk-btn-row {
  display: flex;
  gap: 8px;
  width: 100%;
}

/* Progress */
.wa-stk-progress-wrap {
  margin-top: 16px;
  padding: 14px 16px;
  border-radius: 12px;
  background: var(--wa-primary-soft);
  border: 1px solid #99f6e4;
}

.wa-stk-progress-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  font-weight: 700;
  color: var(--wa-primary);
  margin-bottom: 8px;
}

.wa-stk-progress-bar {
  width: 100%;
  height: 10px;
  background: #ccfbf1;
  border-radius: 999px;
  overflow: hidden;
}

.wa-stk-progress-fill {
  height: 100%;
  width: 0%;
  background: var(--wa-primary);
  border-radius: 999px;
  transition: width 0.18s ease;
}

/* WhatsApp Chat Bubble Preview */
.wa-chat-preview {
  border-radius: 14px;
  padding: 14px;
  margin-bottom: 18px;
  border: 1px solid var(--wa-border);
  background: #efeae2;
  transition: background-color 0.2s ease;
}

.wa-chat-preview.wa-chat-dark {
  background: #0b141a;
  border-color: #233138;
}

.wa-chat-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 12px;
}

.wa-chat-label {
  font-size: 12.5px;
  font-weight: 800;
  color: #3b4a54;
}

.wa-chat-dark .wa-chat-label {
  color: #aebac1;
}

.wa-chat-bubble-wrap {
  display: flex;
  justify-content: flex-start;
}

.wa-chat-bubble {
  position: relative;
  background: #d9fdd3;
  border-radius: 14px;
  padding: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  display: inline-flex;
  flex-direction: column;
  align-items: center;
}

.wa-chat-dark .wa-chat-bubble {
  background: #005c4b;
}

.wa-chat-sticker-btn {
  position: relative;
  border: none;
  background: transparent;
  padding: 0;
  cursor: pointer;
  display: block;
}

.wa-chat-sticker-btn img {
  width: 156px;
  height: 156px;
  object-fit: contain;
  display: block;
  border-radius: 10px;
}

.wa-chat-speaker {
  position: absolute;
  bottom: 6px;
  inset-inline-end: 6px;
  background: rgba(15, 23, 42, 0.78);
  color: #ffffff;
  border-radius: 999px;
  padding: 4px 10px;
  font-size: 11.5px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.wa-chat-time {
  align-self: flex-end;
  font-size: 10.5px;
  color: #5b6b75;
  margin-top: 4px;
  direction: ltr;
}

.wa-chat-dark .wa-chat-time {
  color: #99beb7;
}

/* Results Grid */
.wa-stk-results-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}

.wa-stk-result-card {
  border: 1px solid var(--wa-border);
  border-radius: 14px;
  padding: 18px;
  background: var(--wa-surface);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
}

.wa-stk-result-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.wa-stk-result-title {
  font-size: 15.5px;
  font-weight: 700;
  margin: 0;
  color: var(--wa-text);
}

.wa-stk-status-ok {
  font-size: 12px;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 999px;
  background: #dcfce7;
  color: #166534;
}

.wa-stk-status-warn {
  font-size: 12px;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 999px;
  background: #fef3c7;
  color: #92400e;
}

.wa-stk-sticker-stage {
  width: 200px;
  height: 200px;
  max-width: 100%;
  margin: 0 auto;
  border-radius: 14px;
  overflow: hidden;
  border: 2px solid #cbd5e1;
  background: repeating-conic-gradient(#e2e8f0 0% 25%, #ffffff 0% 50%) 50% / 16px 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.wa-stk-sticker-stage img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.wa-stk-audio-stage {
  background: #ffffff;
  border: 1px solid var(--wa-border);
  border-radius: 12px;
  padding: 18px 14px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 200px;
  gap: 12px;
}

.wa-stk-audio-icon {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: var(--wa-audio-soft);
  color: var(--wa-audio);
  display: flex;
  align-items: center;
  justify-content: center;
}

.wa-stk-audio-stage audio {
  width: 100%;
  height: 40px;
}

.wa-stk-meta-list {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  justify-content: center;
  font-size: 12px;
  color: var(--wa-muted);
}

.wa-stk-meta-chip {
  background: #ffffff;
  border: 1px solid var(--wa-border);
  padding: 3px 9px;
  border-radius: 8px;
  font-weight: 600;
}

/* Post-Download Quick Guide Modal */
.wa-stk-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(15, 23, 42, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.wa-stk-modal {
  background: #ffffff;
  border-radius: 18px;
  max-width: 440px;
  width: 100%;
  padding: 22px;
  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.25);
}

.wa-stk-modal h3 {
  margin: 0 0 10px;
  font-size: 17px;
  font-weight: 800;
  color: #083b2e;
}

.wa-stk-modal ol {
  margin: 0 0 16px;
  padding-inline-start: 20px;
  font-size: 13.5px;
  color: var(--wa-muted);
  line-height: 1.8;
}

.wa-stk-modal li {
  margin-bottom: 6px;
}

@media (max-width: 720px) {
  .wa-stk-card {
    padding: 15px;
  }
  .wa-stk-preview-grid,
  .wa-stk-results-grid,
  .wa-stk-grid-2,
  .wa-stk-grid-3,
  .wa-stk-settings-row {
    grid-template-columns: 1fr;
  }
  .wa-stk-crop-canvas {
    width: 170px;
    height: 170px;
  }
}

#waStkApp.wa-stk-en {
  direction: ltr;
  text-align: left;
  font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, Arial, sans-serif;
}
#waStkApp.wa-stk-en * {
  direction: ltr;
  text-align: left;
}
#waStkApp.wa-stk-en .wa-stk-dropzone,
#waStkApp.wa-stk-en .wa-stk-dropzone *,
#waStkApp.wa-stk-en .wa-stk-crop-box,
#waStkApp.wa-stk-en .wa-stk-crop-box *,
#waStkApp.wa-stk-en .wa-stk-audio-stage,
#waStkApp.wa-stk-en .wa-stk-audio-stage * {
  text-align: center;
}
`;
