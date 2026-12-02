(function () {
  "use strict";

  var waAppRoot = document.getElementById("waStkApp");
  if (!waAppRoot || waAppRoot.getAttribute("data-wa-init") === "1") return;
  waAppRoot.setAttribute("data-wa-init", "1");

  var MAX_CLIP_SEC = 10.0;
  var MIN_CLIP_SEC = 0.5;
  var STICKER_SIZE = 512;
  var MAX_WHATSAPP_BYTES = 492 * 1024; // safety margin below 500KB

  var els = {
    compatAlert: document.getElementById("waStkCompatAlert"),
    errorAlert: document.getElementById("waStkErrorAlert"),
    dropzone: document.getElementById("waStkDropzone"),
    fileInput: document.getElementById("waStkFileInput"),
    editor: document.getElementById("waStkEditor"),
    fileName: document.getElementById("waStkFileName"),
    fileDims: document.getElementById("waStkFileDims"),
    fileDur: document.getElementById("waStkFileDur"),
    changeBtn: document.getElementById("waStkChangeBtn"),
    video: document.getElementById("waStkVideo"),
    cropPreview: document.getElementById("waStkCropPreview"),
    startRange: document.getElementById("waStkStartRange"),
    endRange: document.getElementById("waStkEndRange"),
    startLabel: document.getElementById("waStkStartLabel"),
    endLabel: document.getElementById("waStkEndLabel"),
    clipDurBadge: document.getElementById("waStkClipDurBadge"),
    fpsSelect: document.getElementById("waStkFpsSelect"),
    sizeMode: document.getElementById("waStkSizeMode"),
    previewClipBtn: document.getElementById("waStkPreviewClipBtn"),
    convertBtn: document.getElementById("waStkConvertBtn"),
    progressWrap: document.getElementById("waStkProgressWrap"),
    progressText: document.getElementById("waStkProgressText"),
    progressPct: document.getElementById("waStkProgressPct"),
    progressFill: document.getElementById("waStkProgressFill"),
    results: document.getElementById("waStkResults"),
    resultImg: document.getElementById("waStkResultImg"),
    webpStatus: document.getElementById("waStkWebpStatus"),
    webpMeta: document.getElementById("waStkWebpMeta"),
    downloadWebp: document.getElementById("waStkDownloadWebp"),
    resultAudio: document.getElementById("waStkResultAudio"),
    noAudioMsg: document.getElementById("waStkNoAudioMsg"),
    audioStatus: document.getElementById("waStkAudioStatus"),
    audioMeta: document.getElementById("waStkAudioMeta"),
    downloadAudio: document.getElementById("waStkDownloadAudio")
  };

  var presetBtns = document.querySelectorAll("#waStkApp .wa-stk-preset-btn");
  var cropCtx = els.cropPreview.getContext("2d");

  var state = {
    file: null,
    videoUrl: null,
    webpUrl: null,
    audioUrl: null,
    duration: 0,
    startTime: 0,
    endTime: 5,
    isProcessing: false,
    previewLoopActive: false,
    supportsWebpEncode: true
  };

  // Check browser support for WebP encoding via Canvas
  function checkWebpSupport() {
    try {
      var c = document.createElement("canvas");
      c.width = 4;
      c.height = 4;
      var dataUrl = c.toDataURL("image/webp");
      state.supportsWebpEncode = dataUrl.indexOf("data:image/webp") === 0;
    } catch (e) {
      state.supportsWebpEncode = false;
    }
    if (!state.supportsWebpEncode) {
      els.compatAlert.textContent =
        "Note: your browser does not support creating WebP images directly. For an animated WebP sticker, open this tool in Google Chrome, Edge or Firefox. (Audio extraction still works normally.)";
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
    return (
      String(mins).padStart(2, "0") +
      ":" +
      String(whole).padStart(2, "0") +
      "." +
      tenth
    );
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

  function drawCenterCropFrame(videoEl, ctx, targetSize) {
    var vw = videoEl.videoWidth;
    var vh = videoEl.videoHeight;
    if (!vw || !vh) return;
    var side = Math.min(vw, vh);
    var sx = Math.floor((vw - side) / 2);
    var sy = Math.floor((vh - side) / 2);
    ctx.clearRect(0, 0, targetSize, targetSize);
    ctx.drawImage(videoEl, sx, sy, side, side, 0, 0, targetSize, targetSize);
  }

  function updateTrimUI() {
    var clipDur = Math.max(MIN_CLIP_SEC, state.endTime - state.startTime);
    els.startRange.value = state.startTime.toFixed(1);
    els.endRange.value = state.endTime.toFixed(1);
    els.startLabel.textContent = formatTime(state.startTime);
    els.endLabel.textContent = formatTime(state.endTime);
    els.clipDurBadge.textContent = "Clip duration: " + clipDur.toFixed(1) + "s";

    presetBtns.forEach(function (btn) {
      var d = parseFloat(btn.getAttribute("data-dur"));
      if (Math.abs(clipDur - d) < 0.15) {
        btn.classList.add("wa-stk-active");
      } else {
        btn.classList.remove("wa-stk-active");
      }
    });
  }

  function resetOutputs() {
    if (state.webpUrl) {
      URL.revokeObjectURL(state.webpUrl);
      state.webpUrl = null;
    }
    if (state.audioUrl) {
      URL.revokeObjectURL(state.audioUrl);
      state.audioUrl = null;
    }
    els.results.classList.add("wa-stk-hidden");
  }

  function loadVideoFile(file) {
    clearError();
    if (!file || !file.type.startsWith("video/")) {
      showError("Please choose a valid video file (MP4, WebM or MOV).");
      return;
    }

    resetOutputs();
    if (state.videoUrl) {
      URL.revokeObjectURL(state.videoUrl);
    }

    state.file = file;
    state.videoUrl = URL.createObjectURL(file);
    els.video.src = state.videoUrl;
    els.video.load();

    els.fileName.textContent = file.name;
    els.fileName.title = file.name;
    els.dropzone.classList.add("wa-stk-hidden");
    els.editor.classList.remove("wa-stk-hidden");
  }

  // Upload and drag & drop events
  els.fileInput.addEventListener("change", function (e) {
    if (e.target.files && e.target.files[0]) {
      loadVideoFile(e.target.files[0]);
    }
  });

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
    els.video.pause();
    state.previewLoopActive = false;
    els.fileInput.value = "";
    els.editor.classList.add("wa-stk-hidden");
    els.dropzone.classList.remove("wa-stk-hidden");
    resetOutputs();
  });

  // When video metadata loads
  els.video.addEventListener("loadedmetadata", function () {
    var dur = els.video.duration;
    if (!isFinite(dur) || dur <= 0) {
      showError("Could not read this video's duration. Try another MP4 file.");
      return;
    }
    state.duration = dur;
    state.startTime = 0;
    state.endTime = Math.min(dur, Math.min(5.0, MAX_CLIP_SEC));

    els.fileDims.textContent = "• " + els.video.videoWidth + "×" + els.video.videoHeight;
    els.fileDur.textContent = "• Duration: " + formatTime(dur);

    els.startRange.min = "0";
    els.startRange.max = Math.max(0, dur - MIN_CLIP_SEC).toFixed(1);
    els.endRange.min = Math.min(dur, MIN_CLIP_SEC).toFixed(1);
    els.endRange.max = dur.toFixed(1);

    updateTrimUI();
    els.video.currentTime = 0.05;
  });

  els.video.addEventListener("seeked", function () {
    if (!state.isProcessing) {
      drawCenterCropFrame(els.video, cropCtx, els.cropPreview.width);
    }
  });

  els.video.addEventListener("timeupdate", function () {
    if (!state.isProcessing) {
      drawCenterCropFrame(els.video, cropCtx, els.cropPreview.width);
      if (state.previewLoopActive && els.video.currentTime >= state.endTime) {
        els.video.currentTime = state.startTime;
      }
    }
  });

  els.video.addEventListener("pause", function () {
    if (state.previewLoopActive) {
      state.previewLoopActive = false;
      els.previewClipBtn.textContent = "▶ Preview selected clip";
    }
  });

  // Start/end sliders with a hard 10 second limit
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
    els.video.currentTime = state.startTime;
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
    els.video.currentTime = state.endTime;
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
      els.video.currentTime = state.startTime;
    });
  });

  els.previewClipBtn.addEventListener("click", function () {
    if (state.isProcessing) return;
    if (state.previewLoopActive) {
      state.previewLoopActive = false;
      els.video.pause();
      els.previewClipBtn.textContent = "▶ Preview selected clip";
    } else {
      state.previewLoopActive = true;
      els.video.currentTime = state.startTime;
      els.video.play().catch(function () {});
      els.previewClipBtn.textContent = "⏹ Stop preview";
    }
  });

  // =========================================================
  // Pure-JS Animated WebP muxer (RIFF / VP8X / ANIM / ANMF)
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
    for (var i = 0; i < 4; i++) {
      arr[offset + i] = str.charCodeAt(i);
    }
  }

  // Extract VP8 / VP8L / ALPH chunks from a single WebP file
  function extractWebpFrameChunks(webpBytes) {
    // Validate the RIFF....WEBP header
    if (webpBytes.length < 12) return null;
    var offset = 12;
    var chunks = [];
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
    return combined;
  }

  function muxAnimatedWebP(frameBuffers, width, height, frameDurationMs) {
    var durMs = Math.max(8, Math.round(frameDurationMs));
    var anmfChunks = [];
    var bodyLen = 4; // 'WEBP'

    // VP8X chunk: 8 header + 10 payload = 18
    bodyLen += 18;
    // ANIM chunk: 8 header + 6 payload = 14
    bodyLen += 14;

    for (var i = 0; i < frameBuffers.length; i++) {
      var payloadChunks = extractWebpFrameChunks(frameBuffers[i]);
      if (!payloadChunks) continue;
      var anmfPayloadSize = 16 + payloadChunks.length;
      var anmfPaddedPayload = anmfPayloadSize + (anmfPayloadSize % 2);
      var anmf = new Uint8Array(8 + anmfPaddedPayload);
      writeFourCC(anmf, 0, "ANMF");
      writeUint32LE(anmf, 4, anmfPayloadSize);
      // Frame X/2 (0), Frame Y/2 (0)
      writeUint24LE(anmf, 8, 0);
      writeUint24LE(anmf, 11, 0);
      // Frame Width - 1, Frame Height - 1
      writeUint24LE(anmf, 14, width - 1);
      writeUint24LE(anmf, 17, height - 1);
      // Duration in ms (24-bit LE)
      writeUint24LE(anmf, 20, durMs);
      // Flags: disposal=1 (dispose to bg), blending=1 (do not blend) => 0x03
      anmf[23] = 0x03;
      anmf.set(payloadChunks, 24);

      anmfChunks.push(anmf);
      bodyLen += anmf.length;
    }

    if (!anmfChunks.length) {
      throw new Error("Failed to assemble WebP frames.");
    }

    var out = new Uint8Array(8 + bodyLen);
    writeFourCC(out, 0, "RIFF");
    writeUint32LE(out, 4, bodyLen);
    writeFourCC(out, 8, "WEBP");

    var p = 12;
    // VP8X
    writeFourCC(out, p, "VP8X");
    writeUint32LE(out, p + 4, 10);
    out[p + 8] = 0x02; // Animation bit
    out[p + 9] = 0;
    out[p + 10] = 0;
    out[p + 11] = 0;
    writeUint24LE(out, p + 12, width - 1);
    writeUint24LE(out, p + 15, height - 1);
    p += 18;

    // ANIM
    writeFourCC(out, p, "ANIM");
    writeUint32LE(out, p + 4, 6);
    // BGRA background (0,0,0,0) + Loop count 0 (infinite)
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
  // Extract audio and export 16-bit PCM WAV
  // =========================================================
  function encodeWavBlob(audioBuffer, startSec, endSec) {
    var sampleRate = audioBuffer.sampleRate;
    var numChannels = Math.min(2, audioBuffer.numberOfChannels);
    var startSample = Math.max(0, Math.floor(startSec * sampleRate));
    var endSample = Math.min(audioBuffer.length, Math.floor(endSec * sampleRate));
    var frameCount = Math.max(1, endSample - startSample);

    var bytesPerSample = 2;
    var blockAlign = numChannels * bytesPerSample;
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
    view.setUint32(16, 16, true); // PCM chunk size
    view.setUint16(20, 1, true); // PCM format
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * blockAlign, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, 16, true); // 16-bit
    writeStr(36, "data");
    view.setUint32(40, dataSize, true);

    var channels = [];
    for (var c = 0; c < numChannels; c++) {
      channels.push(audioBuffer.getChannelData(c));
    }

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

  async function extractClipAudio(file, startSec, endSec) {
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    var ctx = new AudioCtx();
    try {
      var arrayBuf = await file.arrayBuffer();
      var decoded = await ctx.decodeAudioData(arrayBuf);
      return encodeWavBlob(decoded, startSec, endSec);
    } catch (e) {
      // Video has no audio or an unsupported audio codec
      return null;
    } finally {
      if (ctx.state !== "closed") {
        ctx.close().catch(function () {});
      }
    }
  }

  // Capture square 512×512 video frames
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
          if (!blob) return reject(new Error("Failed to create WebP frame"));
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
      await seekVideo(videoEl, t);
      var frameCanvas = document.createElement("canvas");
      frameCanvas.width = STICKER_SIZE;
      frameCanvas.height = STICKER_SIZE;
      var fctx = frameCanvas.getContext("2d");
      drawCenterCropFrame(videoEl, fctx, STICKER_SIZE);
      capturedCanvases.push(frameCanvas);

      var pct = 10 + (i / totalFrames) * 50;
      setProgress(pct, "Extracting frames (" + (i + 1) + " / " + totalFrames + ")...");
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
      for (var i = 0; i < frameCanvases.length; i += stride) {
        subset.push(frameCanvases[i]);
      }
      if (subset.length < 2) subset = frameCanvases.slice(0, 2);
      var effectiveFps = baseFps / stride;
      var frameDurMs = 1000 / effectiveFps;

      for (var qIdx = 0; qIdx < qualitySteps.length; qIdx++) {
        var q = qualitySteps[qIdx];
        setProgress(
          65 + ((sIdx * qualitySteps.length + qIdx) / (strideOptions.length * qualitySteps.length)) * 22,
          "Compressing sticker (quality " + Math.round(q * 100) + "% • " + effectiveFps.toFixed(1) + " fps)..."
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

        if (!enforceLimit || blob.size <= MAX_WHATSAPP_BYTES) {
          return bestResult;
        }
      }
    }

    return bestResult;
  }

  // Run the conversion and audio extraction
  els.convertBtn.addEventListener("click", async function () {
    if (state.isProcessing || !state.file) return;
    clearError();
    resetOutputs();

    state.isProcessing = true;
    state.previewLoopActive = false;
    els.video.pause();
    els.previewClipBtn.textContent = "▶ Preview selected clip";
    els.convertBtn.disabled = true;
    els.previewClipBtn.disabled = true;
    els.changeBtn.disabled = true;
    els.progressWrap.classList.remove("wa-stk-hidden");
    setProgress(5, "Starting processing...");

    try {
      var clipDur = state.endTime - state.startTime;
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

      // 1) Build the animated sticker (WebP)
      var webpRes = null;
      if (state.supportsWebpEncode) {
        var canvases = await captureFrames(els.video, state.startTime, state.endTime, baseFps);
        webpRes = await encodeAnimatedStickerSmart(canvases, baseFps, enforceLimit);
      }

      // 2) Extract the trimmed clip audio
      setProgress(90, "Extracting the clip audio...");
      var audioRes = await extractClipAudio(state.file, state.startTime, state.endTime);

      setProgress(100, "Both files are ready!");

      // Show the sticker file
      if (webpRes && webpRes.blob) {
        state.webpUrl = URL.createObjectURL(webpRes.blob);
        els.resultImg.src = state.webpUrl;
        els.downloadWebp.href = state.webpUrl;
        var baseName = state.file.name.replace(/\.[^/.]+$/, "") || "sticker";
        els.downloadWebp.download = baseName + "-whatsapp-sticker.webp";
        els.downloadWebp.classList.remove("wa-stk-hidden");

        var isUnder500 = webpRes.blob.size <= 500 * 1024;
        els.webpStatus.textContent = isUnder500 ? "✓ WhatsApp ready" : "Larger than 500 KB";
        els.webpStatus.className = isUnder500 ? "wa-stk-status-ok" : "wa-stk-status-warn";

        els.webpMeta.innerHTML =
          '<span class="wa-stk-meta-chip">512×512 px</span>' +
          '<span class="wa-stk-meta-chip">' + formatBytes(webpRes.blob.size) + "</span>" +
          '<span class="wa-stk-meta-chip">' + clipDur.toFixed(1) + "s</span>" +
          '<span class="wa-stk-meta-chip">' + webpRes.fps.toFixed(1) + " FPS</span>";
      } else {
        els.resultImg.removeAttribute("src");
        els.webpStatus.textContent = "Browser does not support WebP";
        els.webpStatus.className = "wa-stk-status-warn";
        els.webpMeta.innerHTML = '<span class="wa-stk-meta-chip">Try Chrome, Edge or Firefox</span>';
        els.downloadWebp.classList.add("wa-stk-hidden");
      }

      // Show the extracted audio file
      if (audioRes && audioRes.blob) {
        state.audioUrl = URL.createObjectURL(audioRes.blob);
        els.resultAudio.src = state.audioUrl;
        els.resultAudio.classList.remove("wa-stk-hidden");
        els.noAudioMsg.classList.add("wa-stk-hidden");
        els.downloadAudio.href = state.audioUrl;
        var audioBase = state.file.name.replace(/\.[^/.]+$/, "") || "clip";
        els.downloadAudio.download = audioBase + "-audio-clip.wav";
        els.downloadAudio.classList.remove("wa-stk-hidden");

        els.audioStatus.textContent = "✓ Audio extracted";
        els.audioStatus.className = "wa-stk-status-ok";
        els.audioMeta.innerHTML =
          '<span class="wa-stk-meta-chip">WAV 16-bit</span>' +
          '<span class="wa-stk-meta-chip">' + formatBytes(audioRes.blob.size) + "</span>" +
          '<span class="wa-stk-meta-chip">' + audioRes.duration.toFixed(1) + "s</span>";
      } else {
        els.resultAudio.removeAttribute("src");
        els.resultAudio.classList.add("wa-stk-hidden");
        els.noAudioMsg.classList.remove("wa-stk-hidden");
        els.downloadAudio.classList.add("wa-stk-hidden");
        els.audioStatus.textContent = "No audio";
        els.audioStatus.className = "wa-stk-status-warn";
        els.audioMeta.innerHTML = "";
      }

      els.results.classList.remove("wa-stk-hidden");
      els.results.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } catch (err) {
      showError("Something went wrong: " + (err && err.message ? err.message : "Try another video."));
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
