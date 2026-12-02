export const STUDIO_HTML = `<div id="waStkApp">
  <!-- Tool Card -->
  <section class="wa-stk-card" aria-label="أداة تحويل الفيديو إلى ستيكر واتساب وفصل الصوت">
    <p class="wa-stk-intro">
      ارفع أي فيديو من جهازك (أو جرّب مثالاً جاهزاً)، قصّ المقطع حتى <strong>10 ثوانٍ</strong>، أضف نصاً (إفيه) أو سجّل بصوتك، واحصل فوراً على <strong>ستيكر واتساب متحرك (WebP 512×512)</strong> أقل من 500 كيلوبايت + <strong>ملف صوت WAV منفصل</strong> — بالكامل داخل متصفحك بخصوصية تامة.
    </p>

    <div class="wa-stk-badges">
      <span class="wa-stk-badge">مقاس واتساب 512×512</span>
      <span class="wa-stk-badge">ضغط تلقائي أقل من 500 KB</span>
      <span class="wa-stk-badge wa-stk-badge-gold">كتابة إفيه + تحكم بالقص والشكل</span>
      <span class="wa-stk-badge wa-stk-badge-blue">صوت الفيديو أو تسجيل بالمايك</span>
    </div>

    <!-- Compatibility / Error Alerts -->
    <div id="waStkCompatAlert" class="wa-stk-alert wa-stk-alert-warn" role="alert"></div>
    <div id="waStkErrorAlert" class="wa-stk-alert wa-stk-alert-error" role="alert"></div>

    <!-- Step 1: Upload Zone -->
    <div id="waStkUploadWrap">
      <div id="waStkDropzone" class="wa-stk-dropzone">
        <input type="file" id="waStkFileInput" accept="video/mp4,video/webm,video/quicktime,video/*" aria-label="اختر ملف فيديو" />
        <div class="wa-stk-upload-icon" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="17 8 12 3 7 8"></polyline>
            <line x1="12" y1="3" x2="12" y2="15"></line>
          </svg>
        </div>
        <p class="wa-stk-drop-title">اضغط لاختيار فيديو أو اسحبه وأفلته هنا</p>
        <p class="wa-stk-drop-sub">يدعم MP4 و WebM و MOV — لا يتم رفع الفيديو لأي سيرفر</p>
      </div>
      <div class="wa-stk-demo-row">
        <button type="button" id="waStkDemoBtn" class="wa-stk-demo-btn">
          ✨ جرّب بمثال جاهز (بدون رفع فيديو)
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
        <button type="button" id="waStkChangeBtn" class="wa-stk-btn wa-stk-btn-secondary wa-stk-btn-sm">تغيير الفيديو</button>
      </div>

      <div class="wa-stk-preview-grid">
        <div class="wa-stk-video-wrap">
          <video id="waStkVideo" controls playsinline preload="auto"></video>
          <canvas id="waStkDemoCanvas" class="wa-stk-demo-stage wa-stk-hidden" width="512" height="512"></canvas>
        </div>
        <div class="wa-stk-crop-box">
          <p class="wa-stk-crop-label">معاينة الاستيكر الحية (512×512)</p>
          <canvas id="waStkCropPreview" class="wa-stk-crop-canvas" width="256" height="256"></canvas>
          <p class="wa-stk-crop-note">يتحدث مباشرة مع القص والنص والشكل</p>
        </div>
      </div>

      <!-- Panel A: Meme Caption / Text -->
      <div class="wa-stk-panel">
        <div class="wa-stk-panel-head">
          <p class="wa-stk-panel-title">✍️ كتابة نص (إفيه) على الاستيكر (اختياري)</p>
          <div class="wa-stk-pills">
            <button type="button" class="wa-stk-color-dot wa-stk-active" data-color="#ffffff" style="background:#ffffff;" title="أبيض" aria-label="لون النص أبيض"></button>
            <button type="button" class="wa-stk-color-dot" data-color="#fde047" style="background:#fde047;" title="أصفر" aria-label="لون النص أصفر"></button>
            <button type="button" class="wa-stk-color-dot" data-color="#4ade80" style="background:#4ade80;" title="أخضر" aria-label="لون النص أخضر"></button>
          </div>
        </div>
        <div class="wa-stk-grid-3">
          <div class="wa-stk-field">
            <label for="waStkTopText">النص العلوي</label>
            <input type="text" id="waStkTopText" class="wa-stk-input" maxlength="40" placeholder="مثلاً: لما تقولهم..." />
          </div>
          <div class="wa-stk-field">
            <label for="waStkBottomText">النص السفلي</label>
            <input type="text" id="waStkBottomText" class="wa-stk-input" maxlength="40" placeholder="مثلاً: هموت من الضحك 😂" />
          </div>
          <div class="wa-stk-field">
            <label for="waStkTextSize">حجم الخط</label>
            <select id="waStkTextSize" class="wa-stk-select">
              <option value="sm">صغير</option>
              <option value="md" selected>متوسط (مناسب للإفيهات)</option>
              <option value="lg">كبير وعريض</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Panel B: Crop, Zoom & Shape -->
      <div class="wa-stk-panel">
        <div class="wa-stk-panel-head">
          <p class="wa-stk-panel-title">📐 ضبط القص والشكل والإطار</p>
          <button type="button" id="waStkResetCropBtn" class="wa-stk-btn wa-stk-btn-secondary wa-stk-btn-sm">إعادة ضبط</button>
        </div>
        <div class="wa-stk-grid-3" style="margin-bottom:12px;">
          <div class="wa-stk-field">
            <label for="waStkZoomRange"><span>تكبير (Zoom)</span><span id="waStkZoomVal" class="wa-stk-time-val">1.0x</span></label>
            <input type="range" id="waStkZoomRange" class="wa-stk-slider" min="1" max="2.2" step="0.05" value="1" />
          </div>
          <div class="wa-stk-field">
            <label for="waStkPanXRange"><span>تحريك أفقي</span><span id="waStkPanXVal" class="wa-stk-time-val">0%</span></label>
            <input type="range" id="waStkPanXRange" class="wa-stk-slider" min="-100" max="100" step="2" value="0" />
          </div>
          <div class="wa-stk-field">
            <label for="waStkPanYRange"><span>تحريك رأسي</span><span id="waStkPanYVal" class="wa-stk-time-val">0%</span></label>
            <input type="range" id="waStkPanYRange" class="wa-stk-slider" min="-100" max="100" step="2" value="0" />
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div class="wa-stk-pills">
            <button type="button" class="wa-stk-pill-btn wa-stk-shape-btn wa-stk-active" data-shape="square">مربع</button>
            <button type="button" class="wa-stk-pill-btn wa-stk-shape-btn" data-shape="rounded">حواف ناعمة</button>
            <button type="button" class="wa-stk-pill-btn wa-stk-shape-btn" data-shape="circle">دائري</button>
          </div>
          <label class="wa-stk-check-row">
            <input type="checkbox" id="waStkWhiteBorder" />
            <span>إطار ستيكر أبيض</span>
          </label>
        </div>
      </div>

      <!-- Panel C: Trim, Speed & Quality -->
      <div class="wa-stk-panel">
        <div class="wa-stk-panel-head">
          <p class="wa-stk-panel-title">✂️ تحديد الجزء المطلوب قصه (حتى 10 ثوانٍ)</p>
          <span id="waStkClipDurBadge" class="wa-stk-duration-pill">مدة المقطع: 5.0 ثانية</span>
        </div>

        <div class="wa-stk-grid-2">
          <div class="wa-stk-field">
            <label for="waStkStartRange">
              <span>بداية القص</span>
              <span id="waStkStartLabel" class="wa-stk-time-val">00:00.0</span>
            </label>
            <input type="range" id="waStkStartRange" class="wa-stk-slider" min="0" max="10" step="0.1" value="0" />
          </div>

          <div class="wa-stk-field">
            <label for="waStkEndRange">
              <span>نهاية القص</span>
              <span id="waStkEndLabel" class="wa-stk-time-val">00:05.0</span>
            </label>
            <input type="range" id="waStkEndRange" class="wa-stk-slider" min="0.5" max="10" step="0.1" value="5" />
          </div>
        </div>

        <div class="wa-stk-presets">
          <span class="wa-stk-presets-label">مدة سريعة:</span>
          <button type="button" class="wa-stk-pill-btn wa-stk-preset-btn" data-dur="3">3 ثوانٍ</button>
          <button type="button" class="wa-stk-pill-btn wa-stk-preset-btn wa-stk-active" data-dur="5">5 ثوانٍ</button>
          <button type="button" class="wa-stk-pill-btn wa-stk-preset-btn" data-dur="7">7 ثوانٍ</button>
          <button type="button" class="wa-stk-pill-btn wa-stk-preset-btn" data-dur="10">10 ثوانٍ</button>
        </div>

        <div class="wa-stk-settings-row">
          <div class="wa-stk-field">
            <label for="waStkSpeedSelect">سرعة الحركة</label>
            <select id="waStkSpeedSelect" class="wa-stk-select">
              <option value="0.75">بطيء (0.75x)</option>
              <option value="1" selected>عادي (1x)</option>
              <option value="1.5">سريع (1.5x)</option>
              <option value="2">سريع جداً (2x)</option>
            </select>
          </div>
          <div class="wa-stk-field">
            <label for="waStkFpsSelect">سلاسة الحركة (FPS)</label>
            <select id="waStkFpsSelect" class="wa-stk-select">
              <option value="auto" selected>تلقائي ذكي (&lt; 500 KB)</option>
              <option value="12">عالي (12 فريم/ث)</option>
              <option value="10">متوازن (10 فريم/ث)</option>
              <option value="8">خفيف (8 فريم/ث)</option>
            </select>
          </div>
          <div class="wa-stk-field">
            <label for="waStkSizeMode">حد حجم الاستيكر</label>
            <select id="waStkSizeMode" class="wa-stk-select">
              <option value="500" selected>موافق لواتساب (&lt; 500 KB)</option>
              <option value="unlimited">جودة عالية بدون حد</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Panel D: Audio Source -->
      <div class="wa-stk-panel">
        <div class="wa-stk-panel-head">
          <p class="wa-stk-panel-title">🔊 مصدر الصوت (ملف WAV)</p>
        </div>
        <div class="wa-stk-pills">
          <button type="button" class="wa-stk-pill-btn wa-stk-audio-mode-btn wa-stk-active" data-audio-mode="original">صوت الفيديو الأصلي</button>
          <button type="button" class="wa-stk-pill-btn wa-stk-audio-mode-btn" data-audio-mode="record">🎙️ سجّل بصوتك</button>
          <button type="button" class="wa-stk-pill-btn wa-stk-audio-mode-btn" data-audio-mode="upload">🎵 ارفع ملف صوت</button>
        </div>

        <div id="waStkRecordBox" class="wa-stk-audio-box wa-stk-hidden">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <button type="button" id="waStkRecordBtn" class="wa-stk-btn wa-stk-btn-secondary wa-stk-btn-sm">🎙️ ابدأ التسجيل (حتى 10 ثوانٍ)</button>
            <span id="waStkRecordStatus" style="font-size:13px;font-weight:700;color:#475569;">لم يتم التسجيل بعد</span>
          </div>
          <audio id="waStkRecordPreview" class="wa-stk-hidden" controls style="height:36px;max-width:240px;"></audio>
        </div>

        <div id="waStkUploadAudioBox" class="wa-stk-audio-box wa-stk-hidden">
          <input type="file" id="waStkAudioInput" accept="audio/*" style="font-size:13px;" aria-label="اختر ملف صوتي" />
          <span id="waStkUploadAudioStatus" style="font-size:13px;font-weight:700;color:#475569;">اختر MP3 أو WAV أو M4A</span>
        </div>
      </div>

      <div class="wa-stk-actions">
        <button type="button" id="waStkPreviewClipBtn" class="wa-stk-btn wa-stk-btn-secondary">
          ▶ معاينة الجزء المحدد
        </button>
        <button type="button" id="waStkConvertBtn" class="wa-stk-btn wa-stk-btn-primary">
          تحويل إلى ستيكر WebP وفصل الصوت
        </button>
      </div>

      <!-- Progress Bar -->
      <div id="waStkProgressWrap" class="wa-stk-progress-wrap wa-stk-hidden" aria-live="polite">
        <div class="wa-stk-progress-top">
          <span id="waStkProgressText">جاري تجهيز الإطارات...</span>
          <span id="waStkProgressPct">0%</span>
        </div>
        <div class="wa-stk-progress-bar">
          <div id="waStkProgressFill" class="wa-stk-progress-fill"></div>
        </div>
      </div>
    </div>
  </section>

  <!-- Step 3: Output Results -->
  <section id="waStkResults" class="wa-stk-card wa-stk-hidden" aria-label="نتائج التحويل">
    <!-- Live WhatsApp Chat Bubble Preview -->
    <div id="waChatPreview" class="wa-chat-preview">
      <div class="wa-chat-topbar">
        <span class="wa-chat-label">💬 معاينة الاستيكر داخل شات واتساب (اضغط على السماعة لسماع الصوت)</span>
        <button type="button" id="waChatThemeBtn" class="wa-stk-btn wa-stk-btn-secondary wa-stk-btn-sm">🌙 الوضع الداكن</button>
      </div>
      <div class="wa-chat-bubble-wrap">
        <div class="wa-chat-bubble">
          <button type="button" id="waChatPlayBtn" class="wa-chat-sticker-btn">
            <img id="waChatStickerImg" alt="معاينة الاستيكر داخل شات واتساب" />
            <span id="waChatSpeakerBadge" class="wa-chat-speaker">🔊 اسمع الصوت</span>
          </button>
          <span class="wa-chat-time">الآن ✓✓</span>
        </div>
      </div>
    </div>

    <div class="wa-stk-results-grid">
      <!-- File 1: Animated WebP Sticker -->
      <div class="wa-stk-result-card">
        <div class="wa-stk-result-head">
          <h3 class="wa-stk-result-title">1. ستيكر واتساب المتحرك (WebP)</h3>
          <span id="waStkWebpStatus" class="wa-stk-status-ok">جاهز لواتساب</span>
        </div>

        <div class="wa-stk-sticker-stage">
          <img id="waStkResultImg" alt="معاينة ستيكر واتساب المتحرك بصيغة WebP" />
        </div>

        <div id="waStkWebpMeta" class="wa-stk-meta-list"></div>

        <div class="wa-stk-btn-row">
          <a id="waStkDownloadWebp" class="wa-stk-btn wa-stk-btn-download" download="whatsapp-sticker.webp">
            ⬇ تحميل (.webp)
          </a>
          <button type="button" id="waStkShareWebp" class="wa-stk-btn wa-stk-btn-share" title="مشاركة مباشرة">
            📤 مشاركة
          </button>
        </div>
      </div>

      <!-- File 2: Extracted Audio -->
      <div class="wa-stk-result-card">
        <div class="wa-stk-result-head">
          <h3 class="wa-stk-result-title">2. الصوت المرفق (WAV)</h3>
          <span id="waStkAudioStatus" class="wa-stk-status-ok">تم التجهيز</span>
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
            لا يوجد مسار صوتي في الفيديو. يمكنك تسجيل صوتك أو رفع ملف صوت من الأعلى.
          </p>
        </div>

        <div id="waStkAudioMeta" class="wa-stk-meta-list"></div>

        <div class="wa-stk-btn-row">
          <a id="waStkDownloadAudio" class="wa-stk-btn wa-stk-btn-audio" download="extracted-audio.wav">
            ⬇ تحميل (.wav)
          </a>
          <button type="button" id="waStkShareAudio" class="wa-stk-btn wa-stk-btn-share" title="مشاركة الصوت">
            📤 مشاركة
          </button>
        </div>
      </div>
    </div>
  </section>

  <!-- Post-Download Quick Import Guide Modal -->
  <div id="waStkGuideModal" class="wa-stk-modal-backdrop wa-stk-hidden" role="dialog" aria-modal="true" aria-labelledby="waStkGuideTitle">
    <div class="wa-stk-modal">
      <h3 id="waStkGuideTitle">🎉 تم تنزيل الملف! إزاي تضيفه في واتساب؟</h3>
      <ol>
        <li>افتح تطبيق <strong>واتساب</strong> وادخل على أي محادثة.</li>
        <li>اضغط على أيقونة <strong>الملصقات (Stickers)</strong> ثم اختر <strong>إنشاء ملصق (Create)</strong> وأضف ملف <code>.webp</code>.</li>
        <li>اضغط أيقونة <strong>الصوت 🔊</strong> واختر ملف <code>.wav</code> (أو أرسله مع الملصق لو الميزة لم تصل لحسابك بعد).</li>
      </ol>
      <button type="button" id="waStkGuideCloseBtn" class="wa-stk-btn wa-stk-btn-primary" style="width:100%;">
        فهمت، شكراً ✓
      </button>
    </div>
  </div>
</div>`;
