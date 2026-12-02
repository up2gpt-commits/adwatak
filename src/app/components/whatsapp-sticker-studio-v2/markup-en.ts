export const STUDIO_HTML_EN = `<div id="waStkApp" class="wa-stk-en" dir="ltr">
  <!-- Tool Card -->
  <section class="wa-stk-card" aria-label="Video to WhatsApp sticker and audio extractor">
    <p class="wa-stk-intro">
      Upload any video from your device (or try a live demo), trim up to <strong>10 seconds</strong>, add meme captions or record your voice, and get an <strong>animated WhatsApp sticker (WebP 512×512)</strong> under 500 KB plus a <strong>separate WAV audio clip</strong> — 100% private in your browser.
    </p>

    <div class="wa-stk-badges">
      <span class="wa-stk-badge">WhatsApp 512×512</span>
      <span class="wa-stk-badge">Auto-compressed &lt; 500 KB</span>
      <span class="wa-stk-badge wa-stk-badge-gold">Captions + Crop &amp; Shape</span>
      <span class="wa-stk-badge wa-stk-badge-blue">Clip audio or mic recording</span>
    </div>

    <div id="waStkCompatAlert" class="wa-stk-alert wa-stk-alert-warn" role="alert"></div>
    <div id="waStkErrorAlert" class="wa-stk-alert wa-stk-alert-error" role="alert"></div>

    <!-- Step 1: Upload Zone -->
    <div id="waStkUploadWrap">
      <div id="waStkDropzone" class="wa-stk-dropzone">
        <input type="file" id="waStkFileInput" accept="video/mp4,video/webm,video/quicktime,video/*" aria-label="Choose a video file" />
        <div class="wa-stk-upload-icon" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="17 8 12 3 7 8"></polyline>
            <line x1="12" y1="3" x2="12" y2="15"></line>
          </svg>
        </div>
        <p class="wa-stk-drop-title">Click to choose a video or drag and drop it here</p>
        <p class="wa-stk-drop-sub">Supports MP4, WebM and MOV — nothing is uploaded to a server</p>
      </div>
      <div class="wa-stk-demo-row">
        <button type="button" id="waStkDemoBtn" class="wa-stk-demo-btn">
          ✨ Try a live demo (no upload needed)
        </button>
      </div>
    </div>

    <!-- Step 2: Video Editor & Trimmer -->
    <div id="waStkEditor" class="wa-stk-hidden">
      <div class="wa-stk-filebar">
        <div class="wa-stk-filemeta">
          <span id="waStkFileName" class="wa-stk-filename"></span>
          <span id="waStkFileDims"></span>
          <span id="waStkFileDur"></span>
        </div>
        <button type="button" id="waStkChangeBtn" class="wa-stk-btn wa-stk-btn-secondary wa-stk-btn-sm">Change video</button>
      </div>

      <div class="wa-stk-preview-grid">
        <div class="wa-stk-video-wrap">
          <video id="waStkVideo" controls playsinline preload="auto"></video>
          <canvas id="waStkDemoCanvas" class="wa-stk-demo-stage wa-stk-hidden" width="512" height="512"></canvas>
        </div>
        <div class="wa-stk-crop-box">
          <p class="wa-stk-crop-label">Live sticker preview (512×512)</p>
          <canvas id="waStkCropPreview" class="wa-stk-crop-canvas" width="256" height="256"></canvas>
          <p class="wa-stk-crop-note">Updates live with crop, shape &amp; captions</p>
        </div>
      </div>

      <!-- Panel A: Meme Caption / Text -->
      <div class="wa-stk-panel">
        <div class="wa-stk-panel-head">
          <p class="wa-stk-panel-title">✍️ Add meme caption text (optional)</p>
          <div class="wa-stk-pills">
            <button type="button" class="wa-stk-color-dot wa-stk-active" data-color="#ffffff" style="background:#ffffff;" title="White" aria-label="White text"></button>
            <button type="button" class="wa-stk-color-dot" data-color="#fde047" style="background:#fde047;" title="Yellow" aria-label="Yellow text"></button>
            <button type="button" class="wa-stk-color-dot" data-color="#4ade80" style="background:#4ade80;" title="Green" aria-label="Green text"></button>
          </div>
        </div>
        <div class="wa-stk-grid-3">
          <div class="wa-stk-field">
            <label for="waStkTopText">Top text</label>
            <input type="text" id="waStkTopText" class="wa-stk-input" maxlength="40" placeholder="e.g. When you hear..." />
          </div>
          <div class="wa-stk-field">
            <label for="waStkBottomText">Bottom text</label>
            <input type="text" id="waStkBottomText" class="wa-stk-input" maxlength="40" placeholder="e.g. No way! 😂" />
          </div>
          <div class="wa-stk-field">
            <label for="waStkTextSize">Font size</label>
            <select id="waStkTextSize" class="wa-stk-select">
              <option value="sm">Small</option>
              <option value="md" selected>Medium (best for memes)</option>
              <option value="lg">Large &amp; bold</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Panel B: Crop, Zoom & Shape -->
      <div class="wa-stk-panel">
        <div class="wa-stk-panel-head">
          <p class="wa-stk-panel-title">📐 Crop, zoom &amp; sticker shape</p>
          <button type="button" id="waStkResetCropBtn" class="wa-stk-btn wa-stk-btn-secondary wa-stk-btn-sm">Reset</button>
        </div>
        <div class="wa-stk-grid-3" style="margin-bottom:12px;">
          <div class="wa-stk-field">
            <label for="waStkZoomRange"><span>Zoom</span><span id="waStkZoomVal" class="wa-stk-time-val">1.0x</span></label>
            <input type="range" id="waStkZoomRange" class="wa-stk-slider" min="1" max="2.2" step="0.05" value="1" />
          </div>
          <div class="wa-stk-field">
            <label for="waStkPanXRange"><span>Pan X</span><span id="waStkPanXVal" class="wa-stk-time-val">0%</span></label>
            <input type="range" id="waStkPanXRange" class="wa-stk-slider" min="-100" max="100" step="2" value="0" />
          </div>
          <div class="wa-stk-field">
            <label for="waStkPanYRange"><span>Pan Y</span><span id="waStkPanYVal" class="wa-stk-time-val">0%</span></label>
            <input type="range" id="waStkPanYRange" class="wa-stk-slider" min="-100" max="100" step="2" value="0" />
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div class="wa-stk-pills">
            <button type="button" class="wa-stk-pill-btn wa-stk-shape-btn wa-stk-active" data-shape="square">Square</button>
            <button type="button" class="wa-stk-pill-btn wa-stk-shape-btn" data-shape="rounded">Rounded</button>
            <button type="button" class="wa-stk-pill-btn wa-stk-shape-btn" data-shape="circle">Circle</button>
          </div>
          <label class="wa-stk-check-row">
            <input type="checkbox" id="waStkWhiteBorder" />
            <span>White sticker border</span>
          </label>
        </div>
      </div>

      <!-- Panel C: Trim, Speed & Quality -->
      <div class="wa-stk-panel">
        <div class="wa-stk-panel-head">
          <p class="wa-stk-panel-title">✂️ Select clip to trim (up to 10s)</p>
          <span id="waStkClipDurBadge" class="wa-stk-duration-pill">Clip duration: 5.0s</span>
        </div>

        <div class="wa-stk-grid-2">
          <div class="wa-stk-field">
            <label for="waStkStartRange">
              <span>Start</span>
              <span id="waStkStartLabel" class="wa-stk-time-val">00:00.0</span>
            </label>
            <input type="range" id="waStkStartRange" class="wa-stk-slider" min="0" max="10" step="0.1" value="0" />
          </div>

          <div class="wa-stk-field">
            <label for="waStkEndRange">
              <span>End</span>
              <span id="waStkEndLabel" class="wa-stk-time-val">00:05.0</span>
            </label>
            <input type="range" id="waStkEndRange" class="wa-stk-slider" min="0.5" max="10" step="0.1" value="5" />
          </div>
        </div>

        <div class="wa-stk-presets">
          <span class="wa-stk-presets-label">Quick length:</span>
          <button type="button" class="wa-stk-pill-btn wa-stk-preset-btn" data-dur="3">3s</button>
          <button type="button" class="wa-stk-pill-btn wa-stk-preset-btn wa-stk-active" data-dur="5">5s</button>
          <button type="button" class="wa-stk-pill-btn wa-stk-preset-btn" data-dur="7">7s</button>
          <button type="button" class="wa-stk-pill-btn wa-stk-preset-btn" data-dur="10">10s</button>
        </div>

        <div class="wa-stk-settings-row">
          <div class="wa-stk-field">
            <label for="waStkSpeedSelect">Playback speed</label>
            <select id="waStkSpeedSelect" class="wa-stk-select">
              <option value="0.75">Slow (0.75x)</option>
              <option value="1" selected>Normal (1x)</option>
              <option value="1.5">Fast (1.5x)</option>
              <option value="2">Turbo (2x)</option>
            </select>
          </div>
          <div class="wa-stk-field">
            <label for="waStkFpsSelect">Smoothness (FPS)</label>
            <select id="waStkFpsSelect" class="wa-stk-select">
              <option value="auto" selected>Smart auto (&lt; 500 KB)</option>
              <option value="12">High (12 fps)</option>
              <option value="10">Balanced (10 fps)</option>
              <option value="8">Light (8 fps)</option>
            </select>
          </div>
          <div class="wa-stk-field">
            <label for="waStkSizeMode">Size limit</label>
            <select id="waStkSizeMode" class="wa-stk-select">
              <option value="500" selected>WhatsApp ready (&lt; 500 KB)</option>
              <option value="unlimited">High quality (no limit)</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Panel D: Audio Source -->
      <div class="wa-stk-panel">
        <div class="wa-stk-panel-head">
          <p class="wa-stk-panel-title">🔊 Audio source (WAV file)</p>
        </div>
        <div class="wa-stk-pills">
          <button type="button" class="wa-stk-pill-btn wa-stk-audio-mode-btn wa-stk-active" data-audio-mode="original">Original video audio</button>
          <button type="button" class="wa-stk-pill-btn wa-stk-audio-mode-btn" data-audio-mode="record">🎙️ Record your voice</button>
          <button type="button" class="wa-stk-pill-btn wa-stk-audio-mode-btn" data-audio-mode="upload">🎵 Upload audio file</button>
        </div>

        <div id="waStkRecordBox" class="wa-stk-audio-box wa-stk-hidden">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <button type="button" id="waStkRecordBtn" class="wa-stk-btn wa-stk-btn-secondary wa-stk-btn-sm">🎙️ Start recording (up to 10s)</button>
            <span id="waStkRecordStatus" style="font-size:13px;font-weight:700;color:#475569;">No recording yet</span>
          </div>
          <audio id="waStkRecordPreview" class="wa-stk-hidden" controls style="height:36px;max-width:240px;"></audio>
        </div>

        <div id="waStkUploadAudioBox" class="wa-stk-audio-box wa-stk-hidden">
          <input type="file" id="waStkAudioInput" accept="audio/*" style="font-size:13px;" aria-label="Choose an audio file" />
          <span id="waStkUploadAudioStatus" style="font-size:13px;font-weight:700;color:#475569;">Choose MP3, WAV or M4A</span>
        </div>
      </div>

      <div class="wa-stk-actions">
        <button type="button" id="waStkPreviewClipBtn" class="wa-stk-btn wa-stk-btn-secondary">
          ▶ Preview selected clip
        </button>
        <button type="button" id="waStkConvertBtn" class="wa-stk-btn wa-stk-btn-primary">
          Create WebP sticker + extract audio
        </button>
      </div>

      <!-- Progress Bar -->
      <div id="waStkProgressWrap" class="wa-stk-progress-wrap wa-stk-hidden" aria-live="polite">
        <div class="wa-stk-progress-top">
          <span id="waStkProgressText">Preparing frames...</span>
          <span id="waStkProgressPct">0%</span>
        </div>
        <div class="wa-stk-progress-bar">
          <div id="waStkProgressFill" class="wa-stk-progress-fill"></div>
        </div>
      </div>
    </div>
  </section>

  <!-- Step 3: Output Results -->
  <section id="waStkResults" class="wa-stk-card wa-stk-hidden" aria-label="Conversion results">
    <!-- Live WhatsApp Chat Bubble Preview -->
    <div id="waChatPreview" class="wa-chat-preview">
      <div class="wa-chat-topbar">
        <span class="wa-chat-label">💬 WhatsApp chat preview (tap speaker to hear audio)</span>
        <button type="button" id="waChatThemeBtn" class="wa-stk-btn wa-stk-btn-secondary wa-stk-btn-sm">🌙 Dark mode</button>
      </div>
      <div class="wa-chat-bubble-wrap">
        <div class="wa-chat-bubble">
          <button type="button" id="waChatPlayBtn" class="wa-chat-sticker-btn">
            <img id="waChatStickerImg" alt="WhatsApp chat sticker preview" />
            <span id="waChatSpeakerBadge" class="wa-chat-speaker">🔊 Play sound</span>
          </button>
          <span class="wa-chat-time">Now ✓✓</span>
        </div>
      </div>
    </div>

    <div class="wa-stk-results-grid">
      <!-- File 1: Animated WebP Sticker -->
      <div class="wa-stk-result-card">
        <div class="wa-stk-result-head">
          <h3 class="wa-stk-result-title">1. Animated WhatsApp sticker (WebP)</h3>
          <span id="waStkWebpStatus" class="wa-stk-status-ok">WhatsApp ready</span>
        </div>

        <div class="wa-stk-sticker-stage">
          <img id="waStkResultImg" alt="Animated WhatsApp sticker preview in WebP" />
        </div>

        <div id="waStkWebpMeta" class="wa-stk-meta-list"></div>

        <div class="wa-stk-btn-row">
          <a id="waStkDownloadWebp" class="wa-stk-btn wa-stk-btn-download" download="whatsapp-sticker.webp">
            ⬇ Download (.webp)
          </a>
          <button type="button" id="waStkShareWebp" class="wa-stk-btn wa-stk-btn-share" title="Share directly">
            📤 Share
          </button>
        </div>
      </div>

      <!-- File 2: Extracted Audio -->
      <div class="wa-stk-result-card">
        <div class="wa-stk-result-head">
          <h3 class="wa-stk-result-title">2. Sticker audio (WAV)</h3>
          <span id="waStkAudioStatus" class="wa-stk-status-ok">Ready</span>
        </div>

        <div class="wa-stk-audio-stage">
          <div class="wa-stk-audio-icon" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 18V5l12-2v13"></path>
              <circle cx="6" cy="18" r="3"></circle>
              <circle cx="18" cy="16" r="3"></circle>
            </svg>
          </div>
          <audio id="waStkResultAudio" controls></audio>
          <p id="waStkNoAudioMsg" class="wa-stk-hidden" style="margin:0;font-size:13px;color:#64748b;">
            This video has no audio track. You can record your voice or upload an audio clip above.
          </p>
        </div>

        <div id="waStkAudioMeta" class="wa-stk-meta-list"></div>

        <div class="wa-stk-btn-row">
          <a id="waStkDownloadAudio" class="wa-stk-btn wa-stk-btn-audio" download="extracted-audio.wav">
            ⬇ Download (.wav)
          </a>
          <button type="button" id="waStkShareAudio" class="wa-stk-btn wa-stk-btn-share" title="Share audio">
            📤 Share
          </button>
        </div>
      </div>
    </div>
  </section>

  <!-- Post-Download Quick Import Guide Modal -->
  <div id="waStkGuideModal" class="wa-stk-modal-backdrop wa-stk-hidden" role="dialog" aria-modal="true" aria-labelledby="waStkGuideTitle">
    <div class="wa-stk-modal">
      <h3 id="waStkGuideTitle">🎉 Downloaded! How to add it in WhatsApp</h3>
      <ol>
        <li>Open <strong>WhatsApp</strong> and enter any chat.</li>
        <li>Tap the <strong>Stickers</strong> icon → <strong>Create sticker</strong> and add your <code>.webp</code> file.</li>
        <li>Tap the <strong>Sound 🔊</strong> icon and attach the <code>.wav</code> clip (or send it alongside the sticker while Sound Stickers rolls out).</li>
      </ol>
      <button type="button" id="waStkGuideCloseBtn" class="wa-stk-btn wa-stk-btn-primary" style="width:100%;">
        Got it ✓
      </button>
    </div>
  </div>
</div>`;
