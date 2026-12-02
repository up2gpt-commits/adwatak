(function () {
  "use strict";

  var waAppRoot = document.getElementById("waStkApp");
  if (!waAppRoot || waAppRoot.getAttribute("data-wa-init") === "1") return;
  waAppRoot.setAttribute("data-wa-init", "1");

  var MAX_CLIP_SEC = 10.0;
  var MIN_CLIP_SEC = 0.5;
  var STICKER_SIZE = 512;
  var MAX_WHATSAPP_BYTES = 492 * 1024;

  var TXT = {
    noWebp:
      "ملاحظة: متصفحك الحالي لا يدعم إنشاء صور WebP مباشرة. للحصول على ستيكر WebP متحرك، يُنصح بفتح الأداة عبر Google Chrome أو Edge أو Firefox. (لا يزال بإمكانك فصل الصوت بشكل طبيعي).",
    invalidVideo: "يرجى اختيار ملف فيديو صالح (مثل MP4 أو WebM أو MOV).",
    badDuration: "تعذّر قراءة مدة هذا الفيديو. جرّب ملفاً آخر بصيغة MP4.",
    clipDurPrefix: "مدة المقطع: ",
    clipDurUnit: " ثانية",
    durMeta: "• المدة: ",
    previewStart: "▶ معاينة الجزء المحدد",
    previewStop: "⏹ إيقاف المعاينة",
    demoName: "مثال تجريبي — أدواتك.demo",
    demoDims: "• 512×512",
    demoTop: "صباح الفل",
    demoBottom: "من أدواتك ✨",
    recStart: "🎙️ ابدأ التسجيل (حتى 10 ثوانٍ)",
    recStop: "⏹ إيقاف التسجيل",
    recNone: "لم يتم التسجيل بعد",
    recDone: "✓ تم تسجيل الصوت (",
    recErr: "تعذّر الوصول للميكروفون. تأكد من السماح للموقع باستخدام المايك.",
    audioUploaded: "✓ تم اختيار: ",
    audioInvalid: "يرجى اختيار ملف صوتي صالح (MP3 أو WAV أو M4A).",
    darkBtn: "🌙 الوضع الداكن",
    lightBtn: "☀️ الوضع الفاتح",
    playSound: "🔊 اسمع الصوت",
    stopSound: "◼ إيقاف الصوت",
    noSoundBadge: "🔇 بدون صوت",
    starting: "جاري بدء المعالجة...",
    extractingFrames: function (i, total) {
      return "جاري استخراج الإطارات (" + i + " / " + total + ")...";
    },
    compressing: function (q, fps) {
      return "جاري ضغط الاستيكر (الجودة " + q + "% • " + fps + " فريم/ث)...";
    },
    extractingAudio: "جاري تجهيز ملف الصوت WAV...",
    done: "تم تجهيز الملفين بنجاح!",
    readyOk: "✓ جاهز لواتساب",
    readyLarge: "أكبر من 500 KB",
    noWebpShort: "المتصفح لا يدعم WebP",
    tryChrome: "جرّب Chrome أو Edge أو Firefox",
    audioOk: "✓ تم تجهيز الصوت",
    noAudio: "لا يوجد صوت",
    secShort: " ثانية",
    errGeneric: "حدث خطأ أثناء المعالجة: ",
    errTryAnother: "جرّب فيديو آخر.",
    shareTitleSticker: "ستيكر واتساب متحرك — أدواتك",
    shareTitleAudio: "صوت ستيكر واتساب — أدواتك",
    muxErr: "فشل تجميع إطارات WebP."
  };

  var els = {
    compatAlert: document.getElementById("waStkCompatAlert"),
    errorAlert: document.getElementById("waStkErrorAlert"),
    uploadWrap: document.getElementById("waStkUploadWrap"),
    dropzone: document.getElementById("waStkDropzone"),
    fileInput: document.getElementById("waStkFileInput"),
    demoBtn: document.getElementById("waStkDemoBtn"),
    editor: document.getElementById("waStkEditor"),
    fileName: document.getElementById("waStkFileName"),
    fileDims: document.getElementById("waStkFileDims"),
    fileDur: document.getElementById("waStkFileDur"),
    changeBtn: document.getElementById("waStkChangeBtn"),
    video: document.getElementById("waStkVideo"),
    demoCanvas: document.getElementById("waStkDemoCanvas"),
    cropPreview: document.getElementById("waStkCropPreview"),
    topText: document.getElementById("waStkTopText"),
    bottomText: document.getElementById("waStkBottomText"),
    textSize: document.getElementById("waStkTextSize"),
    zoomRange: document.getElementById("waStkZoomRange"),
    zoomVal: document.getElementById("waStkZoomVal"),
    panXRange: document.getElementById("waStkPanXRange"),
    panXVal: document.getElementById("waStkPanXVal"),
    panYRange: document.getElementById("waStkPanYRange"),
    panYVal: document.getElementById("waStkPanYVal"),
    resetCropBtn: document.getElementById("waStkResetCropBtn"),
    whiteBorder: document.getElementById("waStkWhiteBorder"),
    startRange: document.getElementById("waStkStartRange"),
    endRange: document.getElementById("waStkEndRange"),
    startLabel: document.getElementById("waStkStartLabel"),
    endLabel: document.getElementById("waStkEndLabel"),
    clipDurBadge: document.getElementById("waStkClipDurBadge"),
    speedSelect: document.getElementById("waStkSpeedSelect"),
    fpsSelect: document.getElementById("waStkFpsSelect"),
    sizeMode: document.getElementById("waStkSizeMode"),
    recordBox: document.getElementById("waStkRecordBox"),
    recordBtn: document.getElementById("waStkRecordBtn"),
    recordStatus: document.getElementById("waStkRecordStatus"),
    recordPreview: document.getElementById("waStkRecordPreview"),
    uploadAudioBox: document.getElementById("waStkUploadAudioBox"),
    audioInput: document.getElementById("waStkAudioInput"),
    uploadAudioStatus: document.getElementById("waStkUploadAudioStatus"),
    previewClipBtn: document.getElementById("waStkPreviewClipBtn"),
    convertBtn: document.getElementById("waStkConvertBtn"),
    progressWrap: document.getElementById("waStkProgressWrap"),
    progressText: document.getElementById("waStkProgressText"),
    progressPct: document.getElementById("waStkProgressPct"),
    progressFill: document.getElementById("waStkProgressFill"),
    results: document.getElementById("waStkResults"),
    chatPreview: document.getElementById("waChatPreview"),
    chatThemeBtn: document.getElementById("waChatThemeBtn"),
    chatPlayBtn: document.getElementById("waChatPlayBtn"),
    chatStickerImg: document.getElementById("waChatStickerImg"),
    chatSpeakerBadge: document.getElementById("waChatSpeakerBadge"),
    resultImg: document.getElementById("waStkResultImg"),
    webpStatus: document.getElementById("waStkWebpStatus"),
    webpMeta: document.getElementById("waStkWebpMeta"),
    downloadWebp: document.getElementById("waStkDownloadWebp"),
    shareWebp: document.getElementById("waStkShareWebp"),
    resultAudio: document.getElementById("waStkResultAudio"),
    noAudioMsg: document.getElementById("waStkNoAudioMsg"),
    audioStatus: document.getElementById("waStkAudioStatus"),
    audioMeta: document.getElementById("waStkAudioMeta"),
    downloadAudio: document.getElementById("waStkDownloadAudio"),
    shareAudio: document.getElementById("waStkShareAudio"),
    guideModal: document.getElementById("waStkGuideModal"),
    guideCloseBtn: document.getElementById("waStkGuideCloseBtn")
  };

  var presetBtns = document.querySelectorAll("#waStkApp .wa-stk-preset-btn");
  var shapeBtns = document.querySelectorAll("#waStkApp .wa-stk-shape-btn");
  var colorBtns = document.querySelectorAll("#waStkApp .wa-stk-color-dot");
  var audioModeBtns = document.querySelectorAll("#waStkApp .wa-stk-audio-mode-btn");
  var cropCtx = els.cropPreview.getContext("2d");
  var demoCtx = els.demoCanvas.getContext("2d");

  var state = {
    file: null,
    demoMode: false,
    demoRaf: 0,
    demoStartTs: 0,
    videoUrl: null,
    webpUrl: null,
    webpBlob: null,
    audioUrl: null,
    audioBlob: null,
    duration: 0,
    startTime: 0,
    endTime: 5,
    zoom: 1,
    panX: 0,
    panY: 0,
    shape: "square",
    whiteBorder: false,
    topText: "",
    bottomText: "",
    textColor: "#ffffff",
    textSize: "md",
    speed: 1,
    audioMode: "original",
    recordedBlob: null,
    recordedUrl: null,
    uploadedAudioFile: null,
    recorder: null,
    recorderStream: null,
    recordTimer: null,
    recordSec: 0,
    isRecording: false,
    isProcessing: false,
    previewLoopActive: false,
    supportsWebpEncode: true,
    chatDark: false,
    chatAudioEl: null,
    guideShown: false
  };

  function checkWebpSupport() {
    try {
      var c = document.createElement("canvas");
      c.width = 4;
      c.height = 4;
      state.supportsWebpEncode = c.toDataURL("image/webp").indexOf("data:image/webp") === 0;
    } catch (e) {
      state.supportsWebpEncode = false;
    }
    if (!state.supportsWebpEncode) {
      els.compatAlert.textContent = TXT.noWebp;
      els.compatAlert.classList.add("wa-stk-show");
    }
  }

  function showError(msg) {
    els.errorAlert.textContent = msg;
    els.errorAlert.classList.add("wa-stk-show");
  }

  function clearError() {
    els.errorAlert.textContent = "";
    els.errorAlert.classList.remove("wa-stk-show");
  }

  function formatTime(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    var mins = Math.floor(sec / 60);
    var rem = sec - mins * 60;
    var whole = Math.floor(rem);
    var tenth = Math.floor((rem - whole) * 10);
    return String(mins).padStart(2, "0") + ":" + String(whole).padStart(2, "0") + "." + tenth;
  }

  function formatBytes(bytes) {
    if (bytes < 1024) return bytes + " B";
    var kb = bytes / 1024;
    if (kb < 1024) return kb.toFixed(1) + " KB";
    return (kb / 1024).toFixed(2) + " MB";
  }

  function setProgress(pct, text) {
    var clamped = Math.max(0, Math.min(100, Math.round(pct)));
    els.progressFill.style.width = clamped + "%";
    els.progressPct.textContent = clamped + "%";
    if (text) els.progressText.textContent = text;
  }

  // Procedural animated demo scene for "Try a live demo"
  function drawDemoScene(ctx, size, timeSec) {
    var phase = (timeSec % 5) / 5;
    var angle = phase * Math.PI * 2;
    var grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, "#083B2E");
    grad.addColorStop(0.5, "#0F766E");
    grad.addColorStop(1, "#15803D");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Animated floating rings
    ctx.save();
    ctx.strokeStyle = "rgba(253, 224, 71, 0.28)";
    ctx.lineWidth = Math.max(3, size * 0.014);
    for (var i = 0; i < 3; i++) {
      var r = size * (0.18 + ((phase + i / 3) % 1) * 0.36);
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // Bouncing emoji centerpiece
    var bounce = Math.sin(angle * 2) * (size * 0.045);
    var scale = 1 + Math.sin(angle * 2) * 0.08;
    ctx.save();
    ctx.translate(size / 2, size / 2 + bounce);
    ctx.scale(scale, scale);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = Math.round(size * 0.36) + "px 'Segoe UI Emoji', 'Apple Color Emoji', sans-serif";
    ctx.fillText("😂", 0, 0);
    ctx.restore();

    // Sparkles
    ctx.save();
    ctx.fillStyle = "#FDE047";
    for (var s = 0; s < 6; s++) {
      var a = angle + (s * Math.PI) / 3;
      var sx = size / 2 + Math.cos(a) * size * 0.34;
      var sy = size / 2 + Math.sin(a) * size * 0.34;
      ctx.beginPath();
      ctx.arc(sx, sy, size * 0.016, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function buildShapePath(ctx, x, y, size, shape) {
    ctx.beginPath();
    if (shape === "circle") {
      ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2);
    } else if (shape === "rounded") {
      var r = size * 0.16;
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + size - r, y);
      ctx.quadraticCurveTo(x + size, y, x + size, y + r);
      ctx.lineTo(x + size, y + size - r);
      ctx.quadraticCurveTo(x + size, y + size, x + size - r, y + size);
      ctx.lineTo(x + r, y + size);
      ctx.quadraticCurveTo(x, y + size, x, y + size - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
    } else {
      ctx.rect(x, y, size, size);
    }
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxWidth) {
    var words = text.trim().split(/\s+/);
    var lines = [];
    var current = "";
    for (var i = 0; i < words.length; i++) {
      var test = current ? current + " " + words[i] : words[i];
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = words[i];
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines.slice(0, 2);
  }

  function drawCaptionText(ctx, text, position, targetSize) {
    if (!text || !text.trim()) return;
    var factor = state.textSize === "sm" ? 0.078 : state.textSize === "lg" ? 0.12 : 0.098;
    var fontSize = Math.round(targetSize * factor);
    var lineHeight = Math.round(fontSize * 1.22);
    var pad = Math.round(targetSize * (state.whiteBorder ? 0.085 : 0.055));

    ctx.save();
    ctx.font = "900 " + fontSize + "px 'Cairo', 'Tajawal', system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    ctx.miterLimit = 2;
    ctx.lineWidth = Math.max(4, Math.round(fontSize * 0.2));
    ctx.strokeStyle = "#000000";
    ctx.fillStyle = state.textColor || "#ffffff";

    var lines = wrapLines(ctx, text, targetSize * 0.84);
    for (var i = 0; i < lines.length; i++) {
      var y =
        position === "top"
          ? pad + fontSize * 0.55 + i * lineHeight
          : targetSize - pad - (lines.length - 1 - i) * lineHeight - fontSize * 0.45;
      ctx.strokeText(lines[i], targetSize / 2, y);
      ctx.fillText(lines[i], targetSize / 2, y);
    }
    ctx.restore();
  }

  function drawStyledStickerFrame(sourceEl, ctx, targetSize, demoTimeSec) {
    ctx.clearRect(0, 0, targetSize, targetSize);

    var inset = state.whiteBorder ? Math.round(targetSize * 0.036) : 0;
    var innerSize = targetSize - inset * 2;

    if (state.whiteBorder) {
      ctx.save();
      buildShapePath(ctx, 0, 0, targetSize, state.shape);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    buildShapePath(ctx, inset, inset, innerSize, state.shape);
    ctx.clip();

    if (state.demoMode) {
      var tempCanvas = document.createElement("canvas");
      tempCanvas.width = innerSize;
      tempCanvas.height = innerSize;
      drawDemoScene(tempCanvas.getContext("2d"), innerSize, demoTimeSec || 0);
      var dCrop = innerSize / state.zoom;
      var dMax = (innerSize - dCrop) / 2;
      var dsx = Math.max(0, Math.min(innerSize - dCrop, dMax + (state.panX / 100) * dMax));
      var dsy = Math.max(0, Math.min(innerSize - dCrop, dMax + (state.panY / 100) * dMax));
      ctx.drawImage(tempCanvas, dsx, dsy, dCrop, dCrop, inset, inset, innerSize, innerSize);
    } else if (sourceEl && sourceEl.videoWidth && sourceEl.videoHeight) {
      var vw = sourceEl.videoWidth;
      var vh = sourceEl.videoHeight;
      var baseSide = Math.min(vw, vh);
      var cropSide = baseSide / state.zoom;
      var maxOffX = Math.max(0, (vw - cropSide) / 2);
      var maxOffY = Math.max(0, (vh - cropSide) / 2);
      var sx = Math.max(0, Math.min(vw - cropSide, (vw - cropSide) / 2 + (state.panX / 100) * maxOffX));
      var sy = Math.max(0, Math.min(vh - cropSide, (vh - cropSide) / 2 + (state.panY / 100) * maxOffY));
      ctx.drawImage(sourceEl, sx, sy, cropSide, cropSide, inset, inset, innerSize, innerSize);
    }

    drawCaptionText(ctx, state.topText, "top", targetSize);
    drawCaptionText(ctx, state.bottomText, "bottom", targetSize);
    ctx.restore();
  }

  function refreshLivePreview() {
    if (state.isProcessing) return;
    if (state.demoMode) {
      var elapsed = ((performance.now() - state.demoStartTs) / 1000) * state.speed;
      drawDemoScene(demoCtx, els.demoCanvas.width, elapsed);
      drawStyledStickerFrame(null, cropCtx, els.cropPreview.width, elapsed);
    } else if (els.video && els.video.videoWidth) {
      drawStyledStickerFrame(els.video, cropCtx, els.cropPreview.width, 0);
    }
  }

  function startDemoLoop() {
    stopDemoLoop();
    state.demoStartTs = performance.now();
    function tick() {
      if (!state.demoMode) return;
      if (!state.isProcessing) {
        refreshLivePreview();
      }
      state.demoRaf = requestAnimationFrame(tick);
    }
    state.demoRaf = requestAnimationFrame(tick);
  }

  function stopDemoLoop() {
    if (state.demoRaf) {
      cancelAnimationFrame(state.demoRaf);
      state.demoRaf = 0;
    }
  }

  function updateTrimUI() {
    var clipDur = Math.max(MIN_CLIP_SEC, state.endTime - state.startTime);
    els.startRange.value = state.startTime.toFixed(1);
    els.endRange.value = state.endTime.toFixed(1);
    els.startLabel.textContent = formatTime(state.startTime);
    els.endLabel.textContent = formatTime(state.endTime);
    els.clipDurBadge.textContent = TXT.clipDurPrefix + clipDur.toFixed(1) + TXT.clipDurUnit;

    presetBtns.forEach(function (btn) {
      var d = parseFloat(btn.getAttribute("data-dur"));
      btn.classList.toggle("wa-stk-active", Math.abs(clipDur - d) < 0.15);
    });
  }

  function stopChatAudio() {
    if (state.chatAudioEl) {
      state.chatAudioEl.pause();
      state.chatAudioEl.currentTime = 0;
      state.chatAudioEl = null;
    }
    if (state.audioUrl) {
      els.chatSpeakerBadge.textContent = TXT.playSound;
    }
  }

  function resetOutputs() {
    stopChatAudio();
    if (state.webpUrl) {
      URL.revokeObjectURL(state.webpUrl);
      state.webpUrl = null;
    }
    if (state.audioUrl) {
      URL.revokeObjectURL(state.audioUrl);
      state.audioUrl = null;
    }
    state.webpBlob = null;
    state.audioBlob = null;
    els.results.classList.add("wa-stk-hidden");
  }

  function loadVideoFile(file) {
    clearError();
    if (!file || !file.type.startsWith("video/")) {
      showError(TXT.invalidVideo);
      return;
    }
    stopDemoLoop();
    state.demoMode = false;
    resetOutputs();
    if (state.videoUrl) URL.revokeObjectURL(state.videoUrl);

    state.file = file;
    state.videoUrl = URL.createObjectURL(file);
    els.demoCanvas.classList.add("wa-stk-hidden");
    els.video.classList.remove("wa-stk-hidden");
    els.video.src = state.videoUrl;
    els.video.load();

    els.fileName.textContent = file.name;
    els.fileName.title = file.name;
    els.uploadWrap.classList.add("wa-stk-hidden");
    els.editor.classList.remove("wa-stk-hidden");
  }

  function startDemoMode() {
    clearError();
    resetOutputs();
    els.video.pause();
    state.file = null;
    state.demoMode = true;
    state.duration = 5.0;
    state.startTime = 0;
    state.endTime = 4.0;
    state.topText = TXT.demoTop;
    state.bottomText = TXT.demoBottom;
    els.topText.value = state.topText;
    els.bottomText.value = state.bottomText;

    els.video.classList.add("wa-stk-hidden");
    els.demoCanvas.classList.remove("wa-stk-hidden");
    els.fileName.textContent = TXT.demoName;
    els.fileDims.textContent = TXT.demoDims;
    els.fileDur.textContent = TXT.durMeta + "00:05.0";

    els.startRange.min = "0";
    els.startRange.max = "4.5";
    els.endRange.min = "0.5";
    els.endRange.max = "5.0";
    updateTrimUI();

    els.uploadWrap.classList.add("wa-stk-hidden");
    els.editor.classList.remove("wa-stk-hidden");
    startDemoLoop();
  }

  // Synthesize cheerful chime AudioBuffer for demo mode
  function buildDemoChimeAudio(durationSec) {
    var sampleRate = 44100;
    var length = Math.max(1, Math.round(durationSec * sampleRate));
    var buf = new Float32Array(length);
    var notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
    for (var n = 0; n < notes.length; n++) {
      var start = Math.floor(n * 0.22 * sampleRate);
      var noteLen = Math.floor(0.55 * sampleRate);
      for (var i = 0; i < noteLen && start + i < length; i++) {
        var t = i / sampleRate;
        var env = Math.exp(-t * 5.2);
        buf[start + i] += Math.sin(2 * Math.PI * notes[n] * t) * env * 0.28;
      }
    }
    return encodeMonoFloatToWav(buf, sampleRate);
  }

  function encodeMonoFloatToWav(samples, sampleRate) {
    var dataSize = samples.length * 2;
    var buffer = new ArrayBuffer(44 + dataSize);
    var view = new DataView(buffer);
    function writeStr(off, s) {
      for (var i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i));
    }
    writeStr(0, "RIFF");
    view.setUint32(4, 36 + dataSize, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, "data");
    view.setUint32(40, dataSize, true);
    var offset = 44;
    for (var i = 0; i < samples.length; i++) {
      var s = Math.max(-1, Math.min(1, samples[i]));
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
      offset += 2;
    }
    return {
      blob: new Blob([buffer], { type: "audio/wav" }),
      sampleRate: sampleRate,
      channels: 1,
      duration: samples.length / sampleRate
    };
  }

  // Events: Upload / Drop / Demo / Change
  els.fileInput.addEventListener("change", function (e) {
    if (e.target.files && e.target.files[0]) loadVideoFile(e.target.files[0]);
  });

  els.demoBtn.addEventListener("click", startDemoMode);

  ["dragenter", "dragover"].forEach(function (evt) {
    els.dropzone.addEventListener(evt, function (e) {
      e.preventDefault();
      e.stopPropagation();
      els.dropzone.classList.add("wa-stk-dragover");
    });
  });

  ["dragleave", "drop"].forEach(function (evt) {
    els.dropzone.addEventListener(evt, function (e) {
      e.preventDefault();
      e.stopPropagation();
      els.dropzone.classList.remove("wa-stk-dragover");
    });
  });

  els.dropzone.addEventListener("drop", function (e) {
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
      loadVideoFile(e.dataTransfer.files[0]);
    }
  });

  els.changeBtn.addEventListener("click", function () {
    if (state.isProcessing) return;
    stopDemoLoop();
    state.demoMode = false;
    els.video.pause();
    state.previewLoopActive = false;
    els.fileInput.value = "";
    els.editor.classList.add("wa-stk-hidden");
    els.uploadWrap.classList.remove("wa-stk-hidden");
    resetOutputs();
  });

  // Video events
  els.video.addEventListener("loadedmetadata", function () {
    var dur = els.video.duration;
    if (!isFinite(dur) || dur <= 0) {
      showError(TXT.badDuration);
      return;
    }
    state.duration = dur;
    state.startTime = 0;
    state.endTime = Math.min(dur, Math.min(5.0, MAX_CLIP_SEC));

    els.fileDims.textContent = "• " + els.video.videoWidth + "×" + els.video.videoHeight;
    els.fileDur.textContent = TXT.durMeta + formatTime(dur);

    els.startRange.min = "0";
    els.startRange.max = Math.max(0, dur - MIN_CLIP_SEC).toFixed(1);
    els.endRange.min = Math.min(dur, MIN_CLIP_SEC).toFixed(1);
    els.endRange.max = dur.toFixed(1);

    updateTrimUI();
    els.video.currentTime = 0.05;
  });

  els.video.addEventListener("seeked", refreshLivePreview);
  els.video.addEventListener("timeupdate", function () {
    if (!state.isProcessing) {
      refreshLivePreview();
      if (state.previewLoopActive && els.video.currentTime >= state.endTime) {
        els.video.currentTime = state.startTime;
      }
    }
  });

  els.video.addEventListener("pause", function () {
    if (state.previewLoopActive) {
      state.previewLoopActive = false;
      els.previewClipBtn.textContent = TXT.previewStart;
    }
  });

  // Caption inputs
  els.topText.addEventListener("input", function () {
    state.topText = els.topText.value;
    refreshLivePreview();
  });
  els.bottomText.addEventListener("input", function () {
    state.bottomText = els.bottomText.value;
    refreshLivePreview();
  });
  els.textSize.addEventListener("change", function () {
    state.textSize = els.textSize.value;
    refreshLivePreview();
  });
  colorBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.textColor = btn.getAttribute("data-color") || "#ffffff";
      colorBtns.forEach(function (b) {
        b.classList.toggle("wa-stk-active", b === btn);
      });
      refreshLivePreview();
    });
  });

  // Crop / Zoom / Shape / Border
  els.zoomRange.addEventListener("input", function () {
    state.zoom = parseFloat(els.zoomRange.value);
    els.zoomVal.textContent = state.zoom.toFixed(1) + "x";
    refreshLivePreview();
  });
  els.panXRange.addEventListener("input", function () {
    state.panX = parseInt(els.panXRange.value, 10);
    els.panXVal.textContent = state.panX + "%";
    refreshLivePreview();
  });
  els.panYRange.addEventListener("input", function () {
    state.panY = parseInt(els.panYRange.value, 10);
    els.panYVal.textContent = state.panY + "%";
    refreshLivePreview();
  });
  els.resetCropBtn.addEventListener("click", function () {
    state.zoom = 1;
    state.panX = 0;
    state.panY = 0;
    state.shape = "square";
    state.whiteBorder = false;
    els.zoomRange.value = "1";
    els.panXRange.value = "0";
    els.panYRange.value = "0";
    els.zoomVal.textContent = "1.0x";
    els.panXVal.textContent = "0%";
    els.panYVal.textContent = "0%";
    els.whiteBorder.checked = false;
    shapeBtns.forEach(function (b) {
      b.classList.toggle("wa-stk-active", b.getAttribute("data-shape") === "square");
    });
    refreshLivePreview();
  });
  shapeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.shape = btn.getAttribute("data-shape") || "square";
      shapeBtns.forEach(function (b) {
        b.classList.toggle("wa-stk-active", b === btn);
      });
      refreshLivePreview();
    });
  });
  els.whiteBorder.addEventListener("change", function () {
    state.whiteBorder = els.whiteBorder.checked;
    refreshLivePreview();
  });

  // Speed & Trim controls
  els.speedSelect.addEventListener("change", function () {
    state.speed = parseFloat(els.speedSelect.value) || 1;
    if (!state.demoMode && els.video) {
      els.video.playbackRate = state.speed;
    }
  });

  els.startRange.addEventListener("input", function () {
    var val = parseFloat(els.startRange.value);
    state.startTime = Math.max(0, Math.min(val, state.duration - MIN_CLIP_SEC));
    if (state.endTime <= state.startTime + MIN_CLIP_SEC) {
      state.endTime = Math.min(state.duration, state.startTime + MIN_CLIP_SEC);
    }
    if (state.endTime - state.startTime > MAX_CLIP_SEC) {
      state.endTime = Math.min(state.duration, state.startTime + MAX_CLIP_SEC);
    }
    updateTrimUI();
    if (!state.demoMode) els.video.currentTime = state.startTime;
  });

  els.endRange.addEventListener("input", function () {
    var val = parseFloat(els.endRange.value);
    state.endTime = Math.max(MIN_CLIP_SEC, Math.min(val, state.duration));
    if (state.endTime - state.startTime < MIN_CLIP_SEC) {
      state.startTime = Math.max(0, state.endTime - MIN_CLIP_SEC);
    }
    if (state.endTime - state.startTime > MAX_CLIP_SEC) {
      state.startTime = Math.max(0, state.endTime - MAX_CLIP_SEC);
    }
    updateTrimUI();
    if (!state.demoMode) els.video.currentTime = state.endTime;
  });

  presetBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var targetDur = parseFloat(btn.getAttribute("data-dur"));
      var maxPossible = Math.min(targetDur, MAX_CLIP_SEC, state.duration);
      if (state.startTime + maxPossible > state.duration) {
        state.startTime = Math.max(0, state.duration - maxPossible);
      }
      state.endTime = Math.min(state.duration, state.startTime + maxPossible);
      updateTrimUI();
      if (!state.demoMode) els.video.currentTime = state.startTime;
    });
  });

  els.previewClipBtn.addEventListener("click", function () {
    if (state.isProcessing || state.demoMode) return;
    if (state.previewLoopActive) {
      state.previewLoopActive = false;
      els.video.pause();
      els.previewClipBtn.textContent = TXT.previewStart;
    } else {
      state.previewLoopActive = true;
      els.video.playbackRate = state.speed;
      els.video.currentTime = state.startTime;
      els.video.play().catch(function () {});
      els.previewClipBtn.textContent = TXT.previewStop;
    }
  });

  // Audio source mode controls (Original / Record / Upload)
  audioModeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.audioMode = btn.getAttribute("data-audio-mode") || "original";
      audioModeBtns.forEach(function (b) {
        b.classList.toggle("wa-stk-active", b === btn);
      });
      els.recordBox.classList.toggle("wa-stk-hidden", state.audioMode !== "record");
      els.uploadAudioBox.classList.toggle("wa-stk-hidden", state.audioMode !== "upload");
    });
  });

  function stopRecordingCleanup() {
    if (state.recordTimer) {
      clearInterval(state.recordTimer);
      state.recordTimer = null;
    }
    if (state.recorderStream) {
      state.recorderStream.getTracks().forEach(function (tr) {
        tr.stop();
      });
      state.recorderStream = null;
    }
    state.isRecording = false;
    els.recordBtn.textContent = TXT.recStart;
    els.recordBtn.classList.remove("wa-stk-btn-danger");
    els.recordBtn.classList.add("wa-stk-btn-secondary");
  }

  els.recordBtn.addEventListener("click", async function () {
    if (state.isRecording) {
      if (state.recorder && state.recorder.state !== "inactive") {
        state.recorder.stop();
      }
      return;
    }
    clearError();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
      showError(TXT.recErr);
      return;
    }
    try {
      var stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      state.recorderStream = stream;
      var mime = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
        ? "audio/webm;codecs=opus"
        : MediaRecorder.isTypeSupported("audio/mp4")
        ? "audio/mp4"
        : "";
      var recorder = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
      var chunks = [];
      recorder.ondataavailable = function (e) {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };
      recorder.onstop = function () {
        var elapsed = state.recordSec;
        stopRecordingCleanup();
        if (chunks.length) {
          state.recordedBlob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
          if (state.recordedUrl) URL.revokeObjectURL(state.recordedUrl);
          state.recordedUrl = URL.createObjectURL(state.recordedBlob);
          els.recordPreview.src = state.recordedUrl;
          els.recordPreview.classList.remove("wa-stk-hidden");
          els.recordStatus.textContent = TXT.recDone + elapsed.toFixed(1) + TXT.secShort + ")";
        } else {
          els.recordStatus.textContent = TXT.recNone;
        }
      };
      state.recorder = recorder;
      state.isRecording = true;
      state.recordSec = 0;
      recorder.start();
      els.recordBtn.textContent = TXT.recStop;
      els.recordBtn.classList.remove("wa-stk-btn-secondary");
      els.recordBtn.classList.add("wa-stk-btn-danger");
      els.recordStatus.innerHTML = '<span class="wa-stk-rec-dot"></span> 0.0 / 10.0s';
      state.recordTimer = setInterval(function () {
        state.recordSec += 0.1;
        els.recordStatus.innerHTML =
          '<span class="wa-stk-rec-dot"></span> ' + state.recordSec.toFixed(1) + " / 10.0s";
        if (state.recordSec >= MAX_CLIP_SEC && recorder.state !== "inactive") {
          recorder.stop();
        }
      }, 100);
    } catch (e) {
      stopRecordingCleanup();
      showError(TXT.recErr);
    }
  });

  els.audioInput.addEventListener("change", function (e) {
    var f = e.target.files && e.target.files[0];
    if (!f) return;
    if (!f.type.startsWith("audio/")) {
      showError(TXT.audioInvalid);
      return;
    }
    clearError();
    state.uploadedAudioFile = f;
    els.uploadAudioStatus.textContent = TXT.audioUploaded + f.name;
  });

  // =========================================================
  // Pure-JS Animated WebP muxer (supports ALPH transparency)
  // =========================================================
  function writeUint32LE(arr, offset, val) {
    arr[offset] = val & 0xff;
    arr[offset + 1] = (val >>> 8) & 0xff;
    arr[offset + 2] = (val >>> 16) & 0xff;
    arr[offset + 3] = (val >>> 24) & 0xff;
  }

  function writeUint24LE(arr, offset, val) {
    arr[offset] = val & 0xff;
    arr[offset + 1] = (val >>> 8) & 0xff;
    arr[offset + 2] = (val >>> 16) & 0xff;
  }

  function readUint32LE(bytes, offset) {
    return (
      (bytes[offset]) |
      (bytes[offset + 1] << 8) |
      (bytes[offset + 2] << 16) |
      (bytes[offset + 3] << 24)
    ) >>> 0;
  }

  function writeFourCC(arr, offset, str) {
    for (var i = 0; i < 4; i++) arr[offset + i] = str.charCodeAt(i);
  }

  function extractWebpFrameChunks(webpBytes) {
    if (webpBytes.length < 12) return null;
    var offset = 12;
    var chunks = [];
    var hasAlpha = false;
    while (offset + 8 <= webpBytes.length) {
      var tag = String.fromCharCode(
        webpBytes[offset],
        webpBytes[offset + 1],
        webpBytes[offset + 2],
        webpBytes[offset + 3]
      );
      var size = readUint32LE(webpBytes, offset + 4);
      var paddedSize = size + (size % 2);
      var totalChunkLen = 8 + paddedSize;
      if (offset + 8 + size > webpBytes.length) break;

      if (tag === "VP8 " || tag === "VP8L" || tag === "ALPH") {
        if (tag === "ALPH" || tag === "VP8L") hasAlpha = true;
        var chunkCopy = new Uint8Array(totalChunkLen);
        chunkCopy.set(webpBytes.subarray(offset, offset + 8 + size), 0);
        chunks.push(chunkCopy);
      }
      offset += totalChunkLen;
    }
    if (!chunks.length) return null;
    var totalLen = 0;
    for (var i = 0; i < chunks.length; i++) totalLen += chunks[i].length;
    var combined = new Uint8Array(totalLen);
    var pos = 0;
    for (var j = 0; j < chunks.length; j++) {
      combined.set(chunks[j], pos);
      pos += chunks[j].length;
    }
    return { bytes: combined, hasAlpha: hasAlpha };
  }

  function muxAnimatedWebP(frameBuffers, width, height, frameDurationMs) {
    var durMs = Math.max(20, Math.round(frameDurationMs));
    var anmfChunks = [];
    var bodyLen = 4 + 18 + 14;
    var anyAlpha = false;

    for (var i = 0; i < frameBuffers.length; i++) {
      var extracted = extractWebpFrameChunks(frameBuffers[i]);
      if (!extracted) continue;
      if (extracted.hasAlpha) anyAlpha = true;
      var payloadChunks = extracted.bytes;
      var anmfPayloadSize = 16 + payloadChunks.length;
      var anmfPaddedPayload = anmfPayloadSize + (anmfPayloadSize % 2);
      var anmf = new Uint8Array(8 + anmfPaddedPayload);
      writeFourCC(anmf, 0, "ANMF");
      writeUint32LE(anmf, 4, anmfPayloadSize);
      writeUint24LE(anmf, 8, 0);
      writeUint24LE(anmf, 11, 0);
      writeUint24LE(anmf, 14, width - 1);
      writeUint24LE(anmf, 17, height - 1);
      writeUint24LE(anmf, 20, durMs);
      anmf[23] = 0x03;
      anmf.set(payloadChunks, 24);
      anmfChunks.push(anmf);
      bodyLen += anmf.length;
    }

    if (!anmfChunks.length) throw new Error(TXT.muxErr);

    var out = new Uint8Array(8 + bodyLen);
    writeFourCC(out, 0, "RIFF");
    writeUint32LE(out, 4, bodyLen);
    writeFourCC(out, 8, "WEBP");

    var p = 12;
    writeFourCC(out, p, "VP8X");
    writeUint32LE(out, p + 4, 10);
    out[p + 8] = 0x02 | (anyAlpha ? 0x10 : 0x00); // Animation + Alpha bits
    out[p + 9] = 0;
    out[p + 10] = 0;
    out[p + 11] = 0;
    writeUint24LE(out, p + 12, width - 1);
    writeUint24LE(out, p + 15, height - 1);
    p += 18;

    writeFourCC(out, p, "ANIM");
    writeUint32LE(out, p + 4, 6);
    out[p + 8] = 0;
    out[p + 9] = 0;
    out[p + 10] = 0;
    out[p + 11] = 0;
    out[p + 12] = 0;
    out[p + 13] = 0;
    p += 14;

    for (var k = 0; k < anmfChunks.length; k++) {
      out.set(anmfChunks[k], p);
      p += anmfChunks[k].length;
    }

    return new Blob([out], { type: "image/webp" });
  }

  // =========================================================
  // WAV 16-bit PCM Encoder
  // =========================================================
  function encodeWavBlob(audioBuffer, startSec, endSec) {
    var sampleRate = audioBuffer.sampleRate;
    var numChannels = Math.min(2, audioBuffer.numberOfChannels);
    var startSample = Math.max(0, Math.floor(startSec * sampleRate));
    var endSample = Math.min(audioBuffer.length, Math.floor(endSec * sampleRate));
    var frameCount = Math.max(1, endSample - startSample);

    var blockAlign = numChannels * 2;
    var dataSize = frameCount * blockAlign;
    var buffer = new ArrayBuffer(44 + dataSize);
    var view = new DataView(buffer);

    function writeStr(off, s) {
      for (var i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i));
    }

    writeStr(0, "RIFF");
    view.setUint32(4, 36 + dataSize, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * blockAlign, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, 16, true);
    writeStr(36, "data");
    view.setUint32(40, dataSize, true);

    var channels = [];
    for (var c = 0; c < numChannels; c++) channels.push(audioBuffer.getChannelData(c));

    var offset = 44;
    for (var i = 0; i < frameCount; i++) {
      for (var ch = 0; ch < numChannels; ch++) {
        var sample = channels[ch][startSample + i] || 0;
        sample = Math.max(-1, Math.min(1, sample));
        view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
        offset += 2;
      }
    }

    return {
      blob: new Blob([buffer], { type: "audio/wav" }),
      sampleRate: sampleRate,
      channels: numChannels,
      duration: frameCount / sampleRate
    };
  }

  async function decodeAndEncodeAudio(blobOrFile, startSec, endSec) {
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx || !blobOrFile) return null;
    var ctx = new AudioCtx();
    try {
      var arrayBuf = await blobOrFile.arrayBuffer();
      var decoded = await ctx.decodeAudioData(arrayBuf);
      var safeEnd = Math.min(decoded.duration, endSec);
      return encodeWavBlob(decoded, Math.min(startSec, Math.max(0, safeEnd - 0.1)), safeEnd);
    } catch (e) {
      return null;
    } finally {
      if (ctx.state !== "closed") ctx.close().catch(function () {});
    }
  }

  function seekVideo(videoEl, timeSec) {
    return new Promise(function (resolve) {
      var settled = false;
      function done() {
        if (settled) return;
        settled = true;
        videoEl.removeEventListener("seeked", done);
        resolve();
      }
      videoEl.addEventListener("seeked", done);
      videoEl.currentTime = timeSec;
      setTimeout(done, 450);
    });
  }

  function canvasToWebpBytes(canvas, quality) {
    return new Promise(function (resolve, reject) {
      canvas.toBlob(
        function (blob) {
          if (!blob) return reject(new Error("WebP frame error"));
          blob.arrayBuffer().then(function (ab) {
            resolve(new Uint8Array(ab));
          }, reject);
        },
        "image/webp",
        quality
      );
    });
  }

  async function captureFrames(videoEl, startSec, endSec, fps) {
    var clipDur = endSec - startSec;
    var totalFrames = Math.max(2, Math.round(clipDur * fps));
    var step = clipDur / totalFrames;
    var capturedCanvases = [];

    for (var i = 0; i < totalFrames; i++) {
      var t = Math.min(state.duration - 0.02, startSec + i * step);
      if (!state.demoMode) {
        await seekVideo(videoEl, t);
      }
      var frameCanvas = document.createElement("canvas");
      frameCanvas.width = STICKER_SIZE;
      frameCanvas.height = STICKER_SIZE;
      var fctx = frameCanvas.getContext("2d");
      drawStyledStickerFrame(state.demoMode ? null : videoEl, fctx, STICKER_SIZE, t);
      capturedCanvases.push(frameCanvas);

      var pct = 10 + (i / totalFrames) * 50;
      setProgress(pct, TXT.extractingFrames(i + 1, totalFrames));
    }

    return capturedCanvases;
  }

  async function encodeAnimatedStickerSmart(frameCanvases, baseFps, enforceLimit) {
    var qualitySteps = enforceLimit ? [0.72, 0.54, 0.38, 0.25, 0.16] : [0.80];
    var strideOptions = enforceLimit ? [1, 2, 3] : [1];
    var bestResult = null;

    for (var sIdx = 0; sIdx < strideOptions.length; sIdx++) {
      var stride = strideOptions[sIdx];
      var subset = [];
      for (var i = 0; i < frameCanvases.length; i += stride) subset.push(frameCanvases[i]);
      if (subset.length < 2) subset = frameCanvases.slice(0, 2);
      var effectiveFps = baseFps / stride;
      var frameDurMs = (1000 / effectiveFps) / (state.speed || 1);

      for (var qIdx = 0; qIdx < qualitySteps.length; qIdx++) {
        var q = qualitySteps[qIdx];
        setProgress(
          65 + ((sIdx * qualitySteps.length + qIdx) / (strideOptions.length * qualitySteps.length)) * 22,
          TXT.compressing(Math.round(q * 100), effectiveFps.toFixed(1))
        );
        var encodedFrames = [];
        for (var f = 0; f < subset.length; f++) {
          encodedFrames.push(await canvasToWebpBytes(subset[f], q));
        }
        var blob = muxAnimatedWebP(encodedFrames, STICKER_SIZE, STICKER_SIZE, frameDurMs);
        bestResult = {
          blob: blob,
          fps: effectiveFps,
          quality: q,
          frameCount: subset.length
        };
        if (!enforceLimit || blob.size <= MAX_WHATSAPP_BYTES) return bestResult;
      }
    }
    return bestResult;
  }

  // WhatsApp Chat Preview controls
  els.chatThemeBtn.addEventListener("click", function () {
    state.chatDark = !state.chatDark;
    els.chatPreview.classList.toggle("wa-chat-dark", state.chatDark);
    els.chatThemeBtn.textContent = state.chatDark ? TXT.lightBtn : TXT.darkBtn;
  });

  els.chatPlayBtn.addEventListener("click", function () {
    if (!state.audioUrl) return;
    if (state.chatAudioEl) {
      stopChatAudio();
      return;
    }
    var a = new Audio(state.audioUrl);
    state.chatAudioEl = a;
    els.chatSpeakerBadge.textContent = TXT.stopSound;
    a.onended = function () {
      state.chatAudioEl = null;
      els.chatSpeakerBadge.textContent = TXT.playSound;
    };
    a.play().catch(function () {
      stopChatAudio();
    });
  });

  // Web Share helper + Post-download guide modal
  function maybeShowGuideModal() {
    if (state.guideShown) return;
    state.guideShown = true;
    els.guideModal.classList.remove("wa-stk-hidden");
  }

  els.guideCloseBtn.addEventListener("click", function () {
    els.guideModal.classList.add("wa-stk-hidden");
  });
  els.guideModal.addEventListener("click", function (e) {
    if (e.target === els.guideModal) els.guideModal.classList.add("wa-stk-hidden");
  });

  els.downloadWebp.addEventListener("click", maybeShowGuideModal);
  els.downloadAudio.addEventListener("click", maybeShowGuideModal);

  async function shareBlobOrFallback(blob, fileName, mimeType, title, fallbackAnchor) {
    if (!blob) return;
    try {
      var file = new File([blob], fileName, { type: mimeType });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: title });
        return;
      }
    } catch (e) {
      if (e && e.name === "AbortError") return;
    }
    if (fallbackAnchor) fallbackAnchor.click();
  }

  els.shareWebp.addEventListener("click", function () {
    shareBlobOrFallback(
      state.webpBlob,
      els.downloadWebp.download || "whatsapp-sticker.webp",
      "image/webp",
      TXT.shareTitleSticker,
      els.downloadWebp
    );
  });

  els.shareAudio.addEventListener("click", function () {
    shareBlobOrFallback(
      state.audioBlob,
      els.downloadAudio.download || "sticker-audio.wav",
      "audio/wav",
      TXT.shareTitleAudio,
      els.downloadAudio
    );
  });

  // Convert button
  els.convertBtn.addEventListener("click", async function () {
    if (state.isProcessing || (!state.file && !state.demoMode)) return;
    clearError();
    resetOutputs();

    state.isProcessing = true;
    state.previewLoopActive = false;
    if (!state.demoMode) els.video.pause();
    els.previewClipBtn.textContent = TXT.previewStart;
    els.convertBtn.disabled = true;
    els.previewClipBtn.disabled = true;
    els.changeBtn.disabled = true;
    els.progressWrap.classList.remove("wa-stk-hidden");
    setProgress(5, TXT.starting);

    try {
      var clipDur = Math.max(MIN_CLIP_SEC, state.endTime - state.startTime);
      var fpsChoice = els.fpsSelect.value;
      var baseFps =
        fpsChoice === "auto"
          ? clipDur <= 4
            ? 12
            : clipDur <= 7
            ? 10
            : 8
          : parseInt(fpsChoice, 10);
      var enforceLimit = els.sizeMode.value === "500";

      var webpRes = null;
      if (state.supportsWebpEncode) {
        var canvases = await captureFrames(els.video, state.startTime, state.endTime, baseFps);
        webpRes = await encodeAnimatedStickerSmart(canvases, baseFps, enforceLimit);
      }

      setProgress(90, TXT.extractingAudio);
      var audioRes = null;
      if (state.audioMode === "record" && state.recordedBlob) {
        audioRes = await decodeAndEncodeAudio(state.recordedBlob, 0, MAX_CLIP_SEC);
      } else if (state.audioMode === "upload" && state.uploadedAudioFile) {
        audioRes = await decodeAndEncodeAudio(state.uploadedAudioFile, 0, Math.min(MAX_CLIP_SEC, clipDur));
      } else if (state.demoMode) {
        audioRes = buildDemoChimeAudio(Math.min(clipDur, 2.2));
      } else if (state.file) {
        audioRes = await decodeAndEncodeAudio(state.file, state.startTime, state.endTime);
      }

      setProgress(100, TXT.done);

      var baseName = state.demoMode
        ? "adwatak-demo"
        : (state.file.name.replace(/\.[^/.]+$/, "") || "sticker");

      if (webpRes && webpRes.blob) {
        state.webpBlob = webpRes.blob;
        state.webpUrl = URL.createObjectURL(webpRes.blob);
        els.resultImg.src = state.webpUrl;
        els.chatStickerImg.src = state.webpUrl;
        els.downloadWebp.href = state.webpUrl;
        els.downloadWebp.download = baseName + "-whatsapp-sticker.webp";
        els.downloadWebp.classList.remove("wa-stk-hidden");
        els.shareWebp.classList.remove("wa-stk-hidden");

        var isUnder500 = webpRes.blob.size <= 500 * 1024;
        els.webpStatus.textContent = isUnder500 ? TXT.readyOk : TXT.readyLarge;
        els.webpStatus.className = isUnder500 ? "wa-stk-status-ok" : "wa-stk-status-warn";

        els.webpMeta.innerHTML =
          '<span class="wa-stk-meta-chip">512×512 px</span>' +
          '<span class="wa-stk-meta-chip">' + formatBytes(webpRes.blob.size) + "</span>" +
          '<span class="wa-stk-meta-chip">' + (clipDur / (state.speed || 1)).toFixed(1) + TXT.secShort + "</span>" +
          '<span class="wa-stk-meta-chip">' + webpRes.fps.toFixed(1) + " FPS</span>";
      } else {
        els.resultImg.removeAttribute("src");
        els.chatStickerImg.removeAttribute("src");
        els.webpStatus.textContent = TXT.noWebpShort;
        els.webpStatus.className = "wa-stk-status-warn";
        els.webpMeta.innerHTML = '<span class="wa-stk-meta-chip">' + TXT.tryChrome + "</span>";
        els.downloadWebp.classList.add("wa-stk-hidden");
        els.shareWebp.classList.add("wa-stk-hidden");
      }

      if (audioRes && audioRes.blob) {
        state.audioBlob = audioRes.blob;
        state.audioUrl = URL.createObjectURL(audioRes.blob);
        els.resultAudio.src = state.audioUrl;
        els.resultAudio.classList.remove("wa-stk-hidden");
        els.noAudioMsg.classList.add("wa-stk-hidden");
        els.downloadAudio.href = state.audioUrl;
        els.downloadAudio.download = baseName + "-audio-clip.wav";
        els.downloadAudio.classList.remove("wa-stk-hidden");
        els.shareAudio.classList.remove("wa-stk-hidden");
        els.chatSpeakerBadge.textContent = TXT.playSound;

        els.audioStatus.textContent = TXT.audioOk;
        els.audioStatus.className = "wa-stk-status-ok";
        els.audioMeta.innerHTML =
          '<span class="wa-stk-meta-chip">WAV 16-bit</span>' +
          '<span class="wa-stk-meta-chip">' + formatBytes(audioRes.blob.size) + "</span>" +
          '<span class="wa-stk-meta-chip">' + audioRes.duration.toFixed(1) + TXT.secShort + "</span>";
      } else {
        els.resultAudio.removeAttribute("src");
        els.resultAudio.classList.add("wa-stk-hidden");
        els.noAudioMsg.classList.remove("wa-stk-hidden");
        els.downloadAudio.classList.add("wa-stk-hidden");
        els.shareAudio.classList.add("wa-stk-hidden");
        els.chatSpeakerBadge.textContent = TXT.noSoundBadge;
        els.audioStatus.textContent = TXT.noAudio;
        els.audioStatus.className = "wa-stk-status-warn";
        els.audioMeta.innerHTML = "";
      }

      els.results.classList.remove("wa-stk-hidden");
      els.results.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } catch (err) {
      showError(TXT.errGeneric + (err && err.message ? err.message : TXT.errTryAnother));
    } finally {
      state.isProcessing = false;
      els.convertBtn.disabled = false;
      els.previewClipBtn.disabled = false;
      els.changeBtn.disabled = false;
      setTimeout(function () {
        els.progressWrap.classList.add("wa-stk-hidden");
      }, 900);
    }
  });

  checkWebpSupport();
})();
