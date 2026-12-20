const AUTO_DELAY_MS = 3000;
const HOLD_MS = 1200;
const FADE_OUT_MS = 800;
const FRAME_WIDTH = 960;
const FRAME_HEIGHT = 528;

const VERT_SRC = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision mediump float;
uniform sampler2D uVideo;
varying vec2 vUv;
void main() {
  // Canvas vUv.y is 0 at the bottom. The video is uploaded flipped, so
  // texture v=1 is the top of the stacked frame (RGB) and v=0 is the bottom (alpha).
  vec2 rgbUv = vec2(vUv.x, 0.5 + vUv.y * 0.5);
  vec2 maskUv = vec2(vUv.x, vUv.y * 0.5);
  vec3 rgb = texture2D(uVideo, rgbUv).rgb;
  float alpha = texture2D(uVideo, maskUv).r;
  alpha = clamp((alpha - 0.03) / 0.94, 0.0, 1.0);
  if (alpha < 0.012) discard;
  gl_FragColor = vec4(rgb, alpha);
}
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(info || "Shader compile failed");
  }
  return shader;
}

function createProgram(gl) {
  const program = gl.createProgram();
  const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const info = gl.getProgramInfoLog(program);
    gl.deleteProgram(program);
    throw new Error(info || "Program link failed");
  }
  return program;
}

function createWebGLRenderer(canvas) {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: false,
    antialias: true,
    depth: false,
    stencil: false,
    preserveDrawingBuffer: false,
  });
  if (!gl) return null;

  const program = createProgram(gl);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);

  const aPos = gl.getAttribLocation(program, "aPos");
  const uVideo = gl.getUniformLocation(program, "uVideo");

  gl.disable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  return {
    kind: "webgl",
    resize(width, height) {
      gl.viewport(0, 0, width, height);
    },
    draw(video) {
      if (video.readyState < 2) return;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
      gl.uniform1i(uVideo, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    clear() {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT);
    },
  };
}

function createCanvas2DRenderer(canvas) {
  const ctx = canvas.getContext("2d", { alpha: true, willReadFrequently: true });
  if (!ctx) return null;

  const scratch = document.createElement("canvas");
  const scratchCtx = scratch.getContext("2d", { alpha: true, willReadFrequently: true });

  return {
    kind: "2d",
    resize() {},
    draw(video) {
      if (video.readyState < 2) return;
      const width = canvas.width;
      const height = canvas.height;
      if (!width || !height) return;

      scratch.width = width;
      scratch.height = height;
      scratchCtx.clearRect(0, 0, width, height);
      scratchCtx.drawImage(video, 0, 0, FRAME_WIDTH, FRAME_HEIGHT, 0, 0, width, height);
      const color = scratchCtx.getImageData(0, 0, width, height);
      scratchCtx.drawImage(video, 0, FRAME_HEIGHT, FRAME_WIDTH, FRAME_HEIGHT, 0, 0, width, height);
      const mask = scratchCtx.getImageData(0, 0, width, height);
      const pixels = color.data;
      const alphaPx = mask.data;
      for (let i = 0; i < pixels.length; i += 4) {
        let alpha = alphaPx[i] / 255;
        alpha = Math.min(1, Math.max(0, (alpha - 0.03) / 0.94));
        pixels[i + 3] = Math.round(alpha * 255);
      }
      ctx.putImageData(color, 0, 0);
    },
    clear() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    },
  };
}

function replaceCanvas(canvas) {
  const next = canvas.cloneNode(false);
  canvas.replaceWith(next);
  return next;
}

export function initLeonardoEntrance() {
  const stage = document.getElementById("leonardo-stage");
  let canvas = document.getElementById("leonardo-canvas");
  const video = document.getElementById("leonardo-video");
  const replayBtn = document.getElementById("btn-leonardo");

  if (!stage || !canvas || !video || !replayBtn) {
    return { scheduleAutoEntrance() {} };
  }

  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "");

  let renderer = null;
  try {
    renderer = createWebGLRenderer(canvas);
  } catch (error) {
    console.warn("Leonardo WebGL renderer unavailable, using 2D fallback", error);
  }
  if (!renderer) {
    // A canvas that already created a WebGL context cannot switch to 2D.
    canvas = replaceCanvas(canvas);
    renderer = createCanvas2DRenderer(canvas);
  }
  if (!renderer) {
    console.warn("Leonardo overlay canvas is unavailable");
    return { scheduleAutoEntrance() {} };
  }

  canvas.dataset.renderer = renderer.kind;

  const timers = {
    auto: 0,
    hold: 0,
    hide: 0,
  };
  let rafId = 0;
  let playing = false;
  let visible = false;
  let autoScheduled = false;

  function clearTimers() {
    window.clearTimeout(timers.auto);
    window.clearTimeout(timers.hold);
    window.clearTimeout(timers.hide);
    timers.auto = 0;
    timers.hold = 0;
    timers.hide = 0;
  }

  function resizeCanvas() {
    const rect = stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(rect.width * dpr));
    const height = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      renderer.resize(width, height);
    }
  }

  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function renderFrame() {
    rafId = 0;
    if (!visible) return;
    resizeCanvas();
    renderer.draw(video);
    rafId = requestAnimationFrame(renderFrame);
  }

  function startLoop() {
    if (!rafId) rafId = requestAnimationFrame(renderFrame);
  }

  function setReplayState(isPlaying) {
    replayBtn.classList.toggle("is-active", isPlaying);
    replayBtn.setAttribute("aria-pressed", String(isPlaying));
  }

  function hideOverlay({ immediate = false } = {}) {
    playing = false;
    setReplayState(false);
    stage.classList.remove("is-visible");
    stage.classList.add("is-fading-out");
    const finish = () => {
      visible = false;
      stopLoop();
      renderer.clear();
      video.pause();
      stage.classList.remove("is-fading-out");
      stage.setAttribute("aria-hidden", "true");
    };
    if (immediate) {
      stage.style.transition = "none";
      finish();
      stage.offsetHeight;
      stage.style.transition = "";
      return;
    }
    timers.hide = window.setTimeout(finish, FADE_OUT_MS);
  }

  async function playFromStart() {
    clearTimers();
    playing = true;
    visible = true;
    setReplayState(true);
    stage.setAttribute("aria-hidden", "false");
    stage.classList.remove("is-fading-out");
    resizeCanvas();
    startLoop();

    try {
      video.pause();
      if (video.currentTime !== 0) {
        await new Promise((resolve) => {
          const onSeeked = () => {
            video.removeEventListener("seeked", onSeeked);
            resolve();
          };
          video.addEventListener("seeked", onSeeked);
          window.setTimeout(() => {
            video.removeEventListener("seeked", onSeeked);
            resolve();
          }, 400);
          video.currentTime = 0;
        });
      }
      await video.play();
    } catch (error) {
      console.warn("Leonardo entrance could not play", error);
      hideOverlay({ immediate: true });
      return;
    }

    requestAnimationFrame(() => {
      stage.classList.add("is-visible");
    });
  }

  function onEnded() {
    if (!playing) return;
    playing = false;
    setReplayState(false);
    timers.hold = window.setTimeout(() => {
      hideOverlay();
    }, HOLD_MS);
  }

  function scheduleAutoEntrance() {
    if (autoScheduled) return;
    autoScheduled = true;
    timers.auto = window.setTimeout(() => {
      playFromStart();
    }, AUTO_DELAY_MS);
  }

  replayBtn.addEventListener("click", () => {
    playFromStart();
  });

  video.addEventListener("ended", onEnded);
  video.addEventListener("error", () => {
    console.warn("Leonardo entrance video failed to load");
    hideOverlay({ immediate: true });
  });
  window.addEventListener("resize", () => {
    if (visible) resizeCanvas();
  });

  video.load();

  return { scheduleAutoEntrance, playFromStart };
}
