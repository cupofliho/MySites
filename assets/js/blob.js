
  (function () {
    'use strict';

    var canvas = document.getElementById('blobCanvas');
    var pointerTarget = window;
    var fallback = document.getElementById('blobFallback');
    var fallbackTitle = document.getElementById('blobFallbackTitle');
    var fallbackMessage = document.getElementById('blobFallbackMessage');
    var statusText = document.getElementById('blobStatus');
    var hint = document.getElementById('blobHint');

    function fail(title, message) {
      if (fallback) {
        fallback.hidden = false;
        if (fallbackTitle) fallbackTitle.textContent = title;
        if (fallbackMessage) fallbackMessage.textContent = message;
      }
      if (canvas) canvas.hidden = true;
      if (statusText) statusText.textContent = 'WEBGL2 UNAVAILABLE';
      document.body.classList.add('no-gl');
    }

    // Touch devices get a CSS-only field: the WebGL particles and fluid stall
    // some phone GPUs for seconds per frame, which also freezes the skills bowl.
    if (window.matchMedia('(pointer: coarse)').matches) {
      var lite = document.createElement('div');
      lite.className = 'blob-lite';
      lite.setAttribute('aria-hidden', 'true');
      if (canvas) {
        canvas.parentNode.insertBefore(lite, canvas);
        canvas.style.display = 'none';
      }
      if (hint) hint.style.display = 'none';
      if (statusText) statusText.textContent = 'MOBILE · LIGHT FIELD';
      return;
    }

    if (!window.THREE) {
      fail('Three.js could not be loaded', 'Check your connection and reload the page.');
      return;
    }

    var probe = document.createElement('canvas');
    if (!probe.getContext('webgl2')) {
      fail('This study needs WebGL2', 'Try a current browser with hardware acceleration enabled.');
      return;
    }

    var isMobile = window.matchMedia("(pointer: coarse)").matches || navigator.maxTouchPoints > 0 || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || window.innerWidth <= 820;
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var lowEnd = isMobile && ((navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) || (navigator.deviceMemory && navigator.deviceMemory <= 4));

    // Mobile gets a lighter field, a coarser fluid grid and a 1x drawing
    // buffer; low-end phones get a minimal field. The background is soft,
    // so the extra resolution buys nothing while the fill-rate cost of every
    // particle is paid on every frame.
    var pixelRatioCap = lowEnd ? 1 : isMobile ? 1 : 2;
    var RENDER_SCALE = 1;

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: false,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch (error) {
      fail('WebGL could not start', 'Try enabling hardware acceleration or opening this page in a current browser.');
      return;
    }

    var DPR = Math.min(window.devicePixelRatio || 1, pixelRatioCap);
    renderer.setPixelRatio(DPR);
    renderer.setClearColor(0x000000, 0);
    renderer.setClearAlpha(0);
    renderer.autoClear = false;

    var PARTICLE_COUNT = lowEnd ? 2200 : isMobile ? 5500 : 140000;
    var TEX_SIZE = lowEnd ? 128 : isMobile ? 256 : 512;

    var FLUID = lowEnd
      ? {
          SIM: 40,
          DYE: 96,
          VELOCITY_DISSIPATION: 0.98,
          DENSITY_DISSIPATION: 0.97,
          PRESSURE_DISSIPATION: 0.95,
          PRESSURE_ITERATIONS: 1,
          CURL: 4
        }
      : isMobile
        ? {
            SIM: 56,
            DYE: 112,
            VELOCITY_DISSIPATION: 0.98,
            DENSITY_DISSIPATION: 0.97,
            PRESSURE_DISSIPATION: 0.95,
            PRESSURE_ITERATIONS: 2,
            CURL: 6
          }
        : {
            SIM: 192,
            DYE: 384,
            VELOCITY_DISSIPATION: 0.98,
            DENSITY_DISSIPATION: 0.97,
            PRESSURE_DISSIPATION: 0.95,
            PRESSURE_ITERATIONS: 5,
            CURL: 30
          };

    var stage = {
      width: Math.max(1, canvas.clientWidth || window.innerWidth),
      height: Math.max(1, canvas.clientHeight || window.innerHeight)
    };
    var pointer = {
      x: stage.width / 2,
      y: stage.height / 2,
      prevX: stage.width / 2,
      prevY: stage.height / 2
    };
    var lastPointerMove = performance.now();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(30, stage.width / stage.height, 0.1, 1000);
    camera.position.set(-1.17, 0, 12);

    var fsScene = new THREE.Scene();
    var fsCamera = new THREE.Camera();
    var fsMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), null);
    fsMesh.frustumCulled = false;
    fsScene.add(fsMesh);

    function blit(material, target) {
      fsMesh.material = material;
      renderer.setRenderTarget(target);
      renderer.render(fsScene, fsCamera);
      renderer.setRenderTarget(null);
    }

    // -------------------------------------------------------------
    // Shared GLSL chunks
    // -------------------------------------------------------------
    var GLSL_RANGE = [
      'float range(float oldValue, float oldMin, float oldMax, float newMin, float newMax) {',
      '  vec3 sub = vec3(oldValue, newMax, oldMax) - vec3(oldMin, newMin, oldMin);',
      '  return sub.x * sub.y / sub.z + newMin;',
      '}',
      'float crange(float oldValue, float oldMin, float oldMax, float newMin, float newMax) {',
      '  return clamp(range(oldValue, oldMin, oldMax, newMin, newMax), min(newMin, newMax), max(newMin, newMax));',
      '}'
    ].join('\n');

    var GLSL_TRANSFORM_UV = [
      'vec2 rotateUV(vec2 uv, float r, vec2 origin) {',
      '  float c = cos(r); float s = sin(r);',
      '  mat2 m = mat2(c, -s, s, c);',
      '  vec2 st = uv - origin; st = m * st; return st + origin;',
      '}',
      'vec2 rotateUV(vec2 uv, float r) { return rotateUV(uv, r, vec2(0.5)); }'
    ].join('\n');

    var GLSL_SIMPLENOISE = [
      '#define sinf sin',
      'float cnoise(vec3 v) {',
      '  float t = v.z * 0.3;',
      '  v.y *= 0.8;',
      '  float noise = 0.0;',
      '  float s = 0.5;',
      '  noise += (sinf(v.x * 0.9 / s + t * 10.0) + sinf(v.x * 2.4 / s + t * 15.0) + sinf(v.x * -3.5 / s + t * 4.0) + sinf(v.x * -2.5 / s + t * 7.1)) * 0.3;',
      '  noise += (sinf(v.y * -0.3 / s + t * 18.0) + sinf(v.y * 1.6 / s + t * 18.0) + sinf(v.y * 2.6 / s + t * 8.0) + sinf(v.y * -2.6 / s + t * 4.5)) * 0.3;',
      '  return noise;',
      '}'
    ].join('\n');

    var GLSL_BLEND = [
      'float blendOverlay(float base, float blend) { return base < 0.5 ? (2.0 * base * blend) : (1.0 - 2.0 * (1.0 - base) * (1.0 - blend)); }',
      'vec3 blendOverlay(vec3 base, vec3 blend) { return vec3(blendOverlay(base.r, blend.r), blendOverlay(base.g, blend.g), blendOverlay(base.b, blend.b)); }',
      'vec3 blendOverlay(vec3 base, vec3 blend, float opacity) { return (blendOverlay(base, blend) * opacity + base * (1.0 - opacity)); }',
      'float blendSoftLight(float base, float blend) { return (blend < 0.5) ? (2.0 * base * blend + base * base * (1.0 - 2.0 * blend)) : (sqrt(base) * (2.0 * blend - 1.0) + 2.0 * base * (1.0 - blend)); }',
      'vec3 blendSoftLight(vec3 base, vec3 blend) { return vec3(blendSoftLight(base.r, blend.r), blendSoftLight(base.g, blend.g), blendSoftLight(base.b, blend.b)); }',
      'vec3 blendSoftLight(vec3 base, vec3 blend, float opacity) { return (blendSoftLight(base, blend) * opacity + base * (1.0 - opacity)); }'
    ].join('\n');

    var GLSL_CURL = [
      '#define sinf2 sin',
      '#define cosf2 cos',
      'float dP3dY(vec3 v) {',
      '  float noise = 0.0;',
      '  noise += 3. * cosf2(v.z * 1.8 + v.y * 3. - 194.58) + 4.5 * cosf2(v.z * 4.8 + v.y * 4.5 - 83.13) + 1.2 * cosf2(v.z * -7.0 + v.y * 1.2 - 845.2) + 2.13 * cosf2(v.z * -5.0 + v.y * 2.13 - 762.185);',
      '  noise += 5.4 * cosf2(v.x * -0.48 + v.y * 5.4 - 707.916) + 5.4 * cosf2(v.x * 2.56 + v.y * 5.4 + -482.348) + 2.4 * cosf2(v.x * 4.16 + v.y * 2.4 + 9.872) + 1.35 * cosf2(v.x * -4.16 + v.y * 1.35 - 476.747);',
      '  return noise;',
      '}',
      'float dP2dZ(vec3 v) {',
      '  return -0.48 * cosf2(v.z * -0.48 + v.x * 5.4 - 125.796) + 2.56 * cosf2(v.z * 2.56 + v.x * 5.4 + 17.692) + 4.16 * cosf2(v.z * 4.16 + v.x * 2.4 + 150.512) - 4.16 * cosf2(v.z * -4.16 + v.x * 1.35 - 222.137);',
      '}',
      'float dP1dZ(vec3 v) {',
      '  float noise = 0.0;',
      '  noise += 3. * cosf2(v.x * 1.8 + v.z * 3.) + 4.5 * cosf2(v.x * 4.8 + v.z * 4.5) + 1.2 * cosf2(v.x * -7.0 + v.z * 1.2) + 2.13 * cosf2(v.x * -5.0 + v.z * 2.13);',
      '  noise += 5.4 * cosf2(v.y * -0.48 + v.z * 5.4) + 5.4 * cosf2(v.y * 2.56 + v.z * 5.4) + 2.4 * cosf2(v.y * 4.16 + v.z * 2.4) + 1.35 * cosf2(v.y * -4.16 + v.z * 1.35);',
      '  return noise;',
      '}',
      'float dP3dX(vec3 v) {',
      '  return -0.48 * cosf2(v.x * -0.48 + v.y * 5.4 - 707.916) + 2.56 * cosf2(v.x * 2.56 + v.y * 5.4 + -482.348) + 4.16 * cosf2(v.x * 4.16 + v.y * 2.4 + 9.872) - 4.16 * cosf2(v.x * -4.16 + v.y * 1.35 - 476.747);',
      '}',
      'float dP2dX(vec3 v) {',
      '  float noise = 0.0;',
      '  noise += 3. * cosf2(v.y * 1.8 + v.x * 3. - 2.82) + 4.5 * cosf2(v.y * 4.8 + v.x * 4.5 + 74.37) + 1.2 * cosf2(v.y * -7.0 + v.x * 1.2 - 256.72) + 2.13 * cosf2(v.y * -5.0 + v.x * 2.13 - 207.683);',
      '  noise += 5.4 * cosf2(v.z * -0.48 + v.x * 5.4 - 125.796) + 5.4 * cosf2(v.z * 2.56 + v.x * 5.4 + 17.692) + 2.4 * cosf2(v.z * 4.16 + v.x * 2.4 + 150.512) + 1.35 * cosf2(v.z * -4.16 + v.x * 1.35 - 222.137);',
      '  return noise;',
      '}',
      'float dP1dY(vec3 v) {',
      '  return -0.48 * cosf2(v.y * -0.48 + v.z * 5.4) + 2.56 * cosf2(v.y * 2.56 + v.z * 5.4) + 4.16 * cosf2(v.y * 4.16 + v.z * 2.4) - 4.16 * cosf2(v.y * -4.16 + v.z * 1.35);',
      '}',
      'vec3 curlNoise(vec3 p) {',
      '  float x = dP3dY(p) - dP2dZ(p);',
      '  float y = dP1dZ(p) - dP3dX(p);',
      '  float z = dP2dX(p) - dP1dY(p);',
      '  return normalize(vec3(x, y, z));',
      '}'
    ].join('\n');

    var GLSL_SDFS = [
      'vec3 applyQuaternion(vec3 vec, vec4 quat) {',
      '  return vec + 2.0 * cross(quat.xyz, cross(quat.xyz, vec) + quat.w * vec);',
      '}',
      'float logo_sdf(vec3 p) {',
      '  p.z = sqrt(p.z * p.z + 0.0215) - sqrt(0.012);',
      '  p = applyQuaternion(p, vec4(0.5));',
      '  if (length(p) > .8) return length(p) - .7;',
      '  vec4 x = vec4(p, 1.0),',
      '    f00 = sin(x * mat4(-.91, -4.0, -.9, -1.09, .49, 4.33, -2.8, -.61, -3.86, -1.09, -1.97, .33, -3.62, 2.82, -3.46, 1.44)),',
      '    f01 = sin(x * mat4(1.44, 1.65, -5.59, .06, -.49, -5.06, -.79, .42, 2.16, .94, 8.4, 1.65, .88, -6.19, 5.45, .51)),',
      '    f02 = sin(x * mat4(3.74, 1.67, -2.29, -.34, 3.25, -2.21, -.4, -.2, -1.51, 7.37, -5.42, .19, .34, -1.96, 3.46, .5)),',
      '    f10 = sin(mat4(.57, -1.33, -.77, -.16, .77, -.88, -.08, .72, .19, -.25, .87, -.38, -.33, .9, .35, .19) * f00 + mat4(-.45, -.8, .4, .4, .24, -.58, .17, -.6, -.49, -.03, -.14, .29, .34, .19, .49, .4) * f01 + mat4(.72, -.24, .85, .75, .75, 1.01, .59, -.53, .09, .09, .49, .69, -.77, .64, .48, -.24) * f02 + vec4(1.16, .88, 1.41, 1.26)),',
      '    f11 = sin(mat4(.09, .83, .54, .11, -1.23, -.25, -.52, .63, -.23, -.1, .34, -1.04, -.42, -.4, -.14, .21) * f00 + mat4(-.05, .04, .6, -.69, 1.06, .4, .68, .01, .25, .28, .04, .06, -.18, -1.16, -.6, .08) * f01 + mat4(.02, -.7, .04, .93, .68, .98, .58, -.44, -.44, -1.15, .0, -.68, .87, .95, -.33, .51) * f02 + vec4(2.05, .9, -.97, 1.33)),',
      '    f12 = sin(mat4(-.55, -1.13, .68, .38, .85, .51, -.67, -.45, .06, .29, -1.2, -.21, -.61, .3, .08, -.1) * f00 + mat4(-1.13, .32, .06, .15, -.82, .31, -.65, 1.67, -.34, -.1, -.12, .37, -.67, -.52, -.67, -.73) * f01 + mat4(-.16, -.3, .36, -.54, -.3, -.51, 1.23, .45, -1.53, -.52, -.47, -1.08, -.19, .43, -.87, -.55) * f02 + vec4(-.04, -.88, -.67, 1.62));',
      '  return dot(vec4(.05, .04, .09, .07), f10) + dot(vec4(.07, .08, -.08, .07), f11) + dot(vec4(-.03, -.08, .07, .04), f12) + .01;',
      '}',
      'vec3 logo_norm(vec3 p) {',
      '  mat3 k = mat3(p, p, p) - mat3(0.001);',
      '  return normalize(logo_sdf(p) - vec3(logo_sdf(k[0]), logo_sdf(k[1]), logo_sdf(k[2])));',
      '}'
    ].join('\n');

    var GLSL_SCREENPROJ = [
      'vec2 frag_coord(vec4 glPos) { return ((glPos.xyz / glPos.w) * 0.5 + 0.5).xy; }',
      'vec2 getProjection(vec3 pos, mat4 projMatrix) { vec4 mvpPos = projMatrix * vec4(pos, 1.0); return frag_coord(mvpPos); }',
      'void applyNormal(inout vec3 pos, mat4 projNormalMatrix) { pos = vec3(projNormalMatrix * vec4(pos, 0.0)); }'
    ].join('\n');

    var QUAD_VS = [
      'varying vec2 vUv;',
      'void main() { vUv = uv; gl_Position = vec4(position, 1.0); }'
    ].join('\n');

    var BURST_VS = [
      'varying vec2 vUv;',
      'void main() { vUv = uv; gl_Position = vec4(position, 1.0); }'
    ].join('\n');

    // -------------------------------------------------------------
    // Setup
    // -------------------------------------------------------------
    var fluidBaseVS = [
      'varying vec2 vUv;',
      'varying vec2 vL;',
      'varying vec2 vR;',
      'varying vec2 vT;',
      'varying vec2 vB;',
      'uniform vec2 texelSize;',
      'void main () {',
      '  vUv = uv;',
      '  vL = vUv - vec2(texelSize.x, 0.0);',
      '  vR = vUv + vec2(texelSize.x, 0.0);',
      '  vT = vUv + vec2(0.0, texelSize.y);',
      '  vB = vUv - vec2(0.0, texelSize.y);',
      '  gl_Position = vec4(position, 1.0);',
      '}'
    ].join('\n');

    function fbo(size, filter) {
      function mk() {
        return new THREE.WebGLRenderTarget(size, size, {
          minFilter: filter,
          magFilter: filter,
          format: THREE.RGBAFormat,
          type: THREE.HalfFloatType,
          depthBuffer: false,
          stencilBuffer: false
        });
      }
      return {
        read: mk(),
        write: mk(),
        swap: function () {
          var t = this.read;
          this.read = this.write;
          this.write = t;
        }
      };
    }

    var fVelocity = fbo(FLUID.SIM, THREE.LinearFilter);
    var fDensity = fbo(FLUID.DYE, THREE.LinearFilter);
    var fDivergence = fbo(FLUID.SIM, THREE.NearestFilter);
    var fCurl = fbo(FLUID.SIM, THREE.NearestFilter);
    var fPressure = fbo(FLUID.SIM, THREE.NearestFilter);
    var fluidRT = new THREE.WebGLRenderTarget(stage.width, stage.height, {
      depthBuffer: false,
      stencilBuffer: false
    });

    var simTexel = new THREE.Vector2(1 / FLUID.SIM, 1 / FLUID.SIM);

    function fluidMat(fragmentShader, uniforms) {
      return new THREE.ShaderMaterial({
        vertexShader: fluidBaseVS,
        fragmentShader: fragmentShader,
        uniforms: uniforms,
        depthTest: false,
        depthWrite: false
      });
    }

    var mCurl = fluidMat([
      'varying vec2 vUv;',
      'varying vec2 vL;',
      'varying vec2 vR;',
      'varying vec2 vT;',
      'varying vec2 vB;',
      'uniform sampler2D uVelocity;',
      'void main () {',
      '  float L = texture2D(uVelocity, vL).y;',
      '  float R = texture2D(uVelocity, vR).y;',
      '  float T = texture2D(uVelocity, vT).x;',
      '  float B = texture2D(uVelocity, vB).x;',
      '  float vorticity = R - L - T + B;',
      '  gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);',
      '}'
    ].join('\n'), {
      texelSize: { value: simTexel },
      uVelocity: { value: null }
    });

    var mVorticity = fluidMat([
      'varying vec2 vUv;',
      'varying vec2 vL;',
      'varying vec2 vR;',
      'varying vec2 vT;',
      'varying vec2 vB;',
      'uniform sampler2D uVelocity;',
      'uniform sampler2D uCurl;',
      'uniform float curl;',
      'uniform float dt;',
      'void main () {',
      '  float L = texture2D(uCurl, vL).x;',
      '  float R = texture2D(uCurl, vR).x;',
      '  float T = texture2D(uCurl, vT).x;',
      '  float B = texture2D(uCurl, vB).x;',
      '  float C = texture2D(uCurl, vUv).x;',
      '  vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));',
      '  force /= length(force) + 0.0001;',
      '  force *= curl * C;',
      '  force.y *= -1.0;',
      '  vec2 vel = texture2D(uVelocity, vUv).xy;',
      '  gl_FragColor = vec4(vel + force * dt, 0.0, 1.0);',
      '}'
    ].join('\n'), {
      texelSize: { value: simTexel },
      uVelocity: { value: null },
      uCurl: { value: null },
      curl: { value: FLUID.CURL },
      dt: { value: 1 / 60 }
    });

    var mDivergence = fluidMat([
      'varying vec2 vUv;',
      'varying vec2 vL;',
      'varying vec2 vR;',
      'varying vec2 vT;',
      'varying vec2 vB;',
      'uniform sampler2D uVelocity;',
      'void main () {',
      '  float L = texture2D(uVelocity, vL).x;',
      '  float R = texture2D(uVelocity, vR).x;',
      '  float T = texture2D(uVelocity, vT).y;',
      '  float B = texture2D(uVelocity, vB).y;',
      '  vec2 C = texture2D(uVelocity, vUv).xy;',
      '  if (vL.x < 0.0) { L = -C.x; }',
      '  if (vR.x > 1.0) { R = -C.x; }',
      '  if (vT.y > 1.0) { T = -C.y; }',
      '  if (vB.y < 0.0) { B = -C.y; }',
      '  float div = 0.5 * (R - L + T - B);',
      '  gl_FragColor = vec4(div, 0.0, 0.0, 1.0);',
      '}'
    ].join('\n'), {
      texelSize: { value: simTexel },
      uVelocity: { value: null }
    });

    var mClear = fluidMat([
      'varying vec2 vUv;',
      'uniform sampler2D uTexture;',
      'uniform float value;',
      'void main () { gl_FragColor = value * texture2D(uTexture, vUv); }'
    ].join('\n'), {
      texelSize: { value: simTexel },
      uTexture: { value: null },
      value: { value: FLUID.PRESSURE_DISSIPATION }
    });

    var mPressure = fluidMat([
      'varying vec2 vUv;',
      'varying vec2 vL;',
      'varying vec2 vR;',
      'varying vec2 vT;',
      'varying vec2 vB;',
      'uniform sampler2D uPressure;',
      'uniform sampler2D uDivergence;',
      'void main () {',
      '  float L = texture2D(uPressure, vL).x;',
      '  float R = texture2D(uPressure, vR).x;',
      '  float T = texture2D(uPressure, vT).x;',
      '  float B = texture2D(uPressure, vB).x;',
      '  float divergence = texture2D(uDivergence, vUv).x;',
      '  float pressure = (L + R + B + T - divergence) * 0.25;',
      '  gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);',
      '}'
    ].join('\n'), {
      texelSize: { value: simTexel },
      uPressure: { value: null },
      uDivergence: { value: null }
    });

    var mGradient = fluidMat([
      'varying vec2 vUv;',
      'varying vec2 vL;',
      'varying vec2 vR;',
      'varying vec2 vT;',
      'varying vec2 vB;',
      'uniform sampler2D uPressure;',
      'uniform sampler2D uVelocity;',
      'void main () {',
      '  float L = texture2D(uPressure, vL).x;',
      '  float R = texture2D(uPressure, vR).x;',
      '  float T = texture2D(uPressure, vT).x;',
      '  float B = texture2D(uPressure, vB).x;',
      '  vec2 velocity = texture2D(uVelocity, vUv).xy;',
      '  velocity.xy -= vec2(R - L, T - B);',
      '  gl_FragColor = vec4(velocity, 0.0, 1.0);',
      '}'
    ].join('\n'), {
      texelSize: { value: simTexel },
      uPressure: { value: null },
      uVelocity: { value: null }
    });

    var mAdvection = fluidMat([
      'varying vec2 vUv;',
      'uniform sampler2D uVelocity;',
      'uniform sampler2D uSource;',
      'uniform vec2 texelSize;',
      'uniform float dt;',
      'uniform float dissipation;',
      'void main () {',
      '  vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;',
      '  gl_FragColor = dissipation * texture2D(uSource, coord);',
      '  gl_FragColor.a = 1.0;',
      '}'
    ].join('\n'), {
      texelSize: { value: new THREE.Vector2() },
      uVelocity: { value: null },
      uSource: { value: null },
      dt: { value: 1 / 60 },
      dissipation: { value: 1 }
    });

    var mDisplay = fluidMat([
      'varying vec2 vUv;',
      'uniform sampler2D uTexture;',
      'void main () {',
      '  vec3 C = texture2D(uTexture, vUv).rgb;',
      '  float a = max(C.r, max(C.g, C.b));',
      '  gl_FragColor = vec4(C, a);',
      '}'
    ].join('\n'), {
      texelSize: { value: simTexel },
      uTexture: { value: null }
    });

    var mSplat = fluidMat([
      'varying vec2 vUv;',
      'uniform sampler2D uTarget;',
      'uniform float aspectRatio;',
      'uniform vec3 color;',
      'uniform vec2 point;',
      'uniform vec2 prevPoint;',
      'uniform float radius;',
      'uniform float uAdd;',
      'float blendScreen(float base, float blend) { return 1.0 - ((1.0 - base) * (1.0 - blend)); }',
      'vec3 blendScreen(vec3 base, vec3 blend) { return vec3(blendScreen(base.r, blend.r), blendScreen(base.g, blend.g), blendScreen(base.b, blend.b)); }',
      'float l(vec2 uv, vec2 point1, vec2 point2) {',
      '  vec2 pa = uv - point1, ba = point2 - point1;',
      '  pa.x *= aspectRatio;',
      '  ba.x *= aspectRatio;',
      '  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);',
      '  return length(pa - ba * h);',
      '}',
      'float cubicOut(float t) { float f = t - 1.0; return f * f * f + 1.0; }',
      'void main () {',
      '  vec3 splat = (1.0 - cubicOut(clamp(l(vUv, prevPoint.xy, point.xy) / radius, 0.0, 1.0))) * color;',
      '  vec3 base = texture2D(uTarget, vUv).xyz;',
      '  vec3 outColor = mix(blendScreen(base, splat), base + splat, uAdd);',
      '  gl_FragColor = vec4(outColor, 1.0);',
      '}'
    ].join('\n'), {
      texelSize: { value: simTexel },
      uTarget: { value: null },
      aspectRatio: { value: 1 },
      color: { value: new THREE.Vector3() },
      point: { value: new THREE.Vector2() },
      prevPoint: { value: new THREE.Vector2() },
      radius: { value: 0.25 / 100 },
      uAdd: { value: 1 }
    });

    var mBurst = new THREE.ShaderMaterial({
      vertexShader: BURST_VS,
      fragmentShader: [
        'varying vec2 vUv;',
        'uniform sampler2D uVelocity;',
        'uniform vec2 uCenter;',
        'uniform float uRadius;',
        'uniform float uStrength;',
        'uniform float uAspect;',
        'void main () {',
        '  vec2 p = vUv - uCenter;',
        '  p.x *= uAspect;',
        '  float d = length(p);',
        '  float falloff = smoothstep(uRadius, 0.0, d);',
        '  vec2 vel = texture2D(uVelocity, vUv).xy;',
        '  vec2 dir = p / max(d, 0.0001);',
        '  gl_FragColor = vec4(vel + dir * falloff * uStrength, 0.0, 1.0);',
        '}'
      ].join('\n'),
      uniforms: {
        uVelocity: { value: null },
        uCenter: { value: new THREE.Vector2() },
        uRadius: { value: 0.22 },
        uStrength: { value: 4.0 },
        uAspect: { value: 1 }
      },
      depthTest: false,
      depthWrite: false
    });

    var lastSplat = performance.now();

    function drawInput(x, y, dx, dy, radius) {
      var u = mSplat.uniforms;
      u.uTarget.value = fVelocity.read.texture;
      u.radius.value = radius / 200;
      u.aspectRatio.value = stage.width / stage.height;
      var px = x / stage.width;
      var py = 1 - y / stage.height;
      var now = performance.now();
      var delta = now - lastSplat;
      lastSplat = now;

      if (delta > 50) u.prevPoint.value.set(px, py);
      else u.prevPoint.value.copy(u.point.value);
      u.point.value.set(px, py);

      u.color.value.set(dx, -dy, 1);
      u.uAdd.value = 1;
      blit(mSplat, fVelocity.write);
      fVelocity.swap();

      u.uTarget.value = fDensity.read.texture;
      u.color.value.set(1, 1, 1);
      u.uAdd.value = 1;
      blit(mSplat, fDensity.write);
      fDensity.swap();
    }

    function burst(x, y, strength, radius) {
      var cx = x / stage.width;
      var cy = 1 - y / stage.height;

      mBurst.uniforms.uVelocity.value = fVelocity.read.texture;
      mBurst.uniforms.uCenter.value.set(cx, cy);
      mBurst.uniforms.uRadius.value = radius;
      mBurst.uniforms.uStrength.value = strength;
      mBurst.uniforms.uAspect.value = stage.width / stage.height;
      blit(mBurst, fVelocity.write);
      fVelocity.swap();

      var su = mSplat.uniforms;
      su.uTarget.value = fDensity.read.texture;
      su.aspectRatio.value = stage.width / stage.height;
      su.point.value.set(cx, cy);
      su.prevPoint.value.copy(su.point.value);
      su.color.value.set(1, 1, 1);
      su.radius.value = radius * 1.6;
      su.uAdd.value = 1;
      blit(mSplat, fDensity.write);
      fDensity.swap();
    }

    function fluidStep() {
      mCurl.uniforms.uVelocity.value = fVelocity.read.texture;
      blit(mCurl, fCurl.read);

      mVorticity.uniforms.uVelocity.value = fVelocity.read.texture;
      mVorticity.uniforms.uCurl.value = fCurl.read.texture;
      blit(mVorticity, fVelocity.write);
      fVelocity.swap();

      mDivergence.uniforms.uVelocity.value = fVelocity.read.texture;
      blit(mDivergence, fDivergence.read);

      mClear.uniforms.uTexture.value = fPressure.read.texture;
      blit(mClear, fPressure.write);
      fPressure.swap();

      mPressure.uniforms.uDivergence.value = fDivergence.read.texture;
      for (var i = 0; i < FLUID.PRESSURE_ITERATIONS; i++) {
        mPressure.uniforms.uPressure.value = fPressure.read.texture;
        blit(mPressure, fPressure.write);
        fPressure.swap();
      }

      mGradient.uniforms.uPressure.value = fPressure.read.texture;
      mGradient.uniforms.uVelocity.value = fVelocity.read.texture;
      blit(mGradient, fVelocity.write);
      fVelocity.swap();

      mAdvection.uniforms.texelSize.value.set(1 / FLUID.SIM, 1 / FLUID.SIM);
      mAdvection.uniforms.uVelocity.value = fVelocity.read.texture;
      mAdvection.uniforms.uSource.value = fVelocity.read.texture;
      mAdvection.uniforms.dissipation.value = FLUID.VELOCITY_DISSIPATION;
      blit(mAdvection, fVelocity.write);
      fVelocity.swap();

      mAdvection.uniforms.texelSize.value.set(1 / FLUID.DYE, 1 / FLUID.DYE);
      mAdvection.uniforms.uVelocity.value = fVelocity.read.texture;
      mAdvection.uniforms.uSource.value = fDensity.read.texture;
      mAdvection.uniforms.dissipation.value = FLUID.DENSITY_DISSIPATION;
      blit(mAdvection, fDensity.write);
      fDensity.swap();

      mDisplay.uniforms.uTexture.value = fDensity.read.texture;
      blit(mDisplay, fluidRT);
    }

    function rangeClamp(value, oldMin, oldMax, newMin, newMax) {
      var min = Math.min(newMin, newMax);
      var max = Math.max(newMin, newMax);
      return Math.min(Math.max((value - oldMin) * (newMax - newMin) / (oldMax - oldMin) + newMin, min), max);
    }

    function pointerLoop() {
      var len = Math.hypot(pointer.x - pointer.prevX, pointer.y - pointer.prevY);
      if (len > 0.01) {
        var size = rangeClamp(len, 0, 5, 0, 60) * (isMobile ? 0.8 : 0.6);
        var delta = rangeClamp(len, 0, 15, 0, 10);
        drawInput(
          pointer.x,
          pointer.y,
          (pointer.x - pointer.prevX) * delta,
          (pointer.y - pointer.prevY) * delta,
          size
        );
      }
      pointer.prevX = pointer.x;
      pointer.prevY = pointer.y;
    }

    function idleSplat(t) {
      if (reduceMotion) return;
      var a = t * 0.32;
      var x = stage.width * (0.5 + 0.28 * Math.sin(a * 0.9));
      var y = stage.height * (0.5 + 0.22 * Math.sin(a * 1.63 + 1.2));
      var dx = Math.cos(a * 1.17) * 12;
      var dy = Math.cos(a * 0.91 + 2.0) * 12;
      drawInput(x, y, dx, dy, 26);
    }

    // -------------------------------------------------------------
    // Particle positions (SDF logo + fluid)
    // -------------------------------------------------------------
    function simRT() {
      return new THREE.WebGLRenderTarget(TEX_SIZE, TEX_SIZE, {
        minFilter: THREE.NearestFilter,
        magFilter: THREE.NearestFilter,
        format: THREE.RGBAFormat,
        type: THREE.FloatType,
        depthBuffer: false,
        stencilBuffer: false
      });
    }

    var posRT = {
      read: simRT(),
      write: simRT(),
      swap: function () {
        var t = this.read;
        this.read = this.write;
        this.write = t;
      }
    };

    var originData = new Float32Array(TEX_SIZE * TEX_SIZE * 4);
    var attribData = new Float32Array(TEX_SIZE * TEX_SIZE * 4);

    for (var i = 0; i < TEX_SIZE * TEX_SIZE; i++) {
      originData[i * 4 + 0] = Math.random() * 2 - 1;
      originData[i * 4 + 1] = Math.random() * 2 - 1;
      originData[i * 4 + 2] = Math.random() * 2 - 1;
      originData[i * 4 + 3] = 0;

      attribData[i * 4 + 0] = Math.random();
      attribData[i * 4 + 1] = Math.random();
      attribData[i * 4 + 2] = Math.random();
      attribData[i * 4 + 3] = Math.random();
    }

    var tOrigin = new THREE.DataTexture(originData, TEX_SIZE, TEX_SIZE, THREE.RGBAFormat, THREE.FloatType);
    tOrigin.minFilter = THREE.NearestFilter;
    tOrigin.magFilter = THREE.NearestFilter;
    tOrigin.needsUpdate = true;

    var tAttribs = new THREE.DataTexture(attribData, TEX_SIZE, TEX_SIZE, THREE.RGBAFormat, THREE.FloatType);
    tAttribs.minFilter = THREE.NearestFilter;
    tAttribs.magFilter = THREE.NearestFilter;
    tAttribs.needsUpdate = true;

    var projMatrix = new THREE.Matrix4();
    var normalMatrix = new THREE.Matrix4();
    var modelMatrix = new THREE.Matrix4();

    var behavior = new THREE.ShaderMaterial({
      vertexShader: QUAD_VS,
      fragmentShader: [
        'varying vec2 vUv;',
        'uniform sampler2D tInput;',
        'uniform sampler2D tOrigin;',
        'uniform sampler2D tAttribs;',
        'uniform float fSize;',
        'uniform float uMaxCount;',
        'uniform float time;',
        'uniform float HZ;',
        'uniform float uCurlNoiseScale;',
        'uniform float uCurlTimeScale;',
        'uniform float uCurlNoiseSpeed;',
        'uniform float uMouseStrength;',
        'uniform mat4 uProjMatrix;',
        'uniform mat4 uProjNormalMatrix;',
        'uniform mat4 uModelMatrix;',
        'uniform sampler2D tFluid;',
        'uniform sampler2D tFluidMask;',
        GLSL_RANGE,
        GLSL_CURL,
        GLSL_SDFS,
        GLSL_SCREENPROJ,
        'void main() {',
        '  vec2 uv = gl_FragCoord.xy / fSize;',
        '  vec3 origin = texture2D(tOrigin, uv).xyz;',
        '  vec4 inputData = texture2D(tInput, uv);',
        '  vec3 pos = inputData.xyz;',
        '  vec4 random = texture2D(tAttribs, uv);',
        '  float data = inputData.w;',
        '',
        '  vec2 texel = vUv * fSize;',
        '  float index = texel.y * fSize + texel.x;',
        '  if (index >= uMaxCount) { gl_FragColor = vec4(0.0); return; }',
        '',
        '  if (length(pos) > 0.7) { pos /= 2.0; }',
        '',
        '  vec3 curl = curlNoise(pos * uCurlNoiseScale * 0.1 + (time * uCurlTimeScale * 0.1));',
        '  pos += curl * uCurlNoiseSpeed * 0.0002 * HZ;',
        '',
        '  vec3 gradient = logo_norm(pos.xyz);',
        '  float sdf = logo_sdf(pos.xyz);',
        '  vec3 dir = cross(normalize(pos), normalize(gradient));',
        '  pos += dir * 0.0005;',
        '  pos += -gradient * sdf * 0.5;',
        '  pos += (origin - pos) * 0.0002 * HZ;',
        '',
        '  vec3 mpos = vec3(uModelMatrix * vec4(pos, 1.0));',
        '  vec2 screenUV = getProjection(mpos, uProjMatrix);',
        '  vec3 flow = vec3(texture2D(tFluid, screenUV).xy, 0.0);',
        '  applyNormal(flow, uProjNormalMatrix);',
        '  pos += flow * 0.0001 * HZ * uMouseStrength * texture2D(tFluidMask, screenUV).r;',
        '',
        '  gl_FragColor = vec4(pos, data);',
        '}'
      ].join('\n'),
      uniforms: {
        tInput: { value: null },
        tOrigin: { value: tOrigin },
        tAttribs: { value: tAttribs },
        fSize: { value: TEX_SIZE },
        uMaxCount: { value: PARTICLE_COUNT },
        time: { value: 0 },
        HZ: { value: 1 },
        uCurlNoiseScale: { value: 1.0 },
        uCurlTimeScale: { value: 0.5 },
        uCurlNoiseSpeed: { value: 1.0 },
        uMouseStrength: { value: 0.4 },
        uProjMatrix: { value: projMatrix },
        uProjNormalMatrix: { value: normalMatrix },
        uModelMatrix: { value: modelMatrix },
        tFluid: { value: null },
        tFluidMask: { value: null }
      },
      depthTest: false,
      depthWrite: false
    });

    var copyMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VS,
      fragmentShader: 'varying vec2 vUv; uniform sampler2D tMap; void main(){ gl_FragColor = texture2D(tMap, vUv); }',
      uniforms: { tMap: { value: tOrigin } },
      depthTest: false,
      depthWrite: false
    });

    blit(copyMat, posRT.read);
    blit(copyMat, posRT.write);

    // -------------------------------------------------------------
    // Particle points
    // -------------------------------------------------------------
    var lookup = new Float32Array(PARTICLE_COUNT * 3);
    var rnd = new Float32Array(PARTICLE_COUNT * 4);

    for (var p = 0; p < PARTICLE_COUNT; p++) {
      var x = p % TEX_SIZE;
      var y = Math.floor(p / TEX_SIZE);
      lookup[p * 3 + 0] = (x + 0.5) / TEX_SIZE;
      lookup[p * 3 + 1] = (y + 0.5) / TEX_SIZE;
      lookup[p * 3 + 2] = 0;

      rnd[p * 4 + 0] = attribData[p * 4 + 0];
      rnd[p * 4 + 1] = attribData[p * 4 + 1];
      rnd[p * 4 + 2] = attribData[p * 4 + 2];
      rnd[p * 4 + 3] = attribData[p * 4 + 3];
    }

    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(lookup, 3));
    geo.setAttribute('random', new THREE.BufferAttribute(rnd, 4));

    function makeMatcap() {
      var size = 256;
      var c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      var ctx = c.getContext('2d');
      var g = ctx.createRadialGradient(size * 0.36, size * 0.3, 4, size * 0.5, size * 0.5, size * 0.75);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.18, '#d8c8ff');
      g.addColorStop(0.42, '#8d6fff');
      g.addColorStop(0.68, '#3b2a6b');
      g.addColorStop(1, '#08080d');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, size, size);

      ctx.globalCompositeOperation = 'screen';
      ctx.strokeStyle = 'rgba(255,255,255,.22)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(size * 0.42, size * 0.38, size * 0.36, size * 0.2, -0.6, 0, Math.PI * 2);
      ctx.stroke();

      var tex = new THREE.CanvasTexture(c);
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
      return tex;
    }

    var matcap = makeMatcap();

    var pointsMat = new THREE.ShaderMaterial({
      vertexShader: [
        'attribute vec4 random;',
        'uniform sampler2D tPos;',
        'uniform float DPR;',
        'varying vec3 vWorldPos;',
        'varying vec4 vRandom;',
        'varying float vScale;',
        'void main() {',
        '  vec4 decodedPos = texture2D(tPos, position.xy);',
        '  vec3 pos = decodedPos.xyz;',
        '  pos *= mix(1.0, 1.5, pow(random.y, 150.0));',
        '  vec3 worldPos = vec3(modelMatrix * vec4(pos, 1.0));',
        '  vWorldPos = worldPos;',
        '  vRandom = random;',
        '  float dist = length(worldPos - cameraPosition);',
        '  vScale = smoothstep(3.0, 15.0, dist);',
        '  vScale *= mix(0.5, 1.0, random.z);',
        '  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);',
        '  gl_PointSize = (0.04) * DPR * 2.0 * vScale * (1000.0 / length(mvPosition.xyz));',
        '  gl_Position = projectionMatrix * mvPosition;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform sampler2D tMap;',
        'uniform float time;',
        'varying vec3 vWorldPos;',
        'varying vec4 vRandom;',
        'varying float vScale;',
        GLSL_TRANSFORM_UV,
        GLSL_SIMPLENOISE,
        GLSL_BLEND,
        'void main() {',
        '  vec2 uv = vec2(gl_PointCoord.x, 1.0 - gl_PointCoord.y);',
        '  if (length(uv - 0.5) > 0.5) discard;',
        '  if (vScale < 0.1) discard;',
        '',
        '  vec3 color = vec3(mix(0.0, 0.2, vRandom.x));',
        '  color = mix(color, vec3(0.6, 0.45, 1.0), pow(vRandom.z, 100.0));',
        '',
        '  vec3 sparkle = vec3(0.4 + sin(time * 4.0 + vRandom.y * 20.0));',
        '  color *= 0.5 + sparkle * pow(vRandom.z, 10.0) * 2.5;',
        '',
        '  vec2 matcapUV = rotateUV(uv, sin(time * 1.0 + vRandom.z * 20.0) * 0.5 + 1.0);',
        '  vec3 matcap = texture2D(tMap, matcapUV).rgb;',
        '  color = blendSoftLight(color, matcap, 0.8);',
        '  color = blendOverlay(color, matcap, 0.2);',
        '',
        '  gl_FragColor = vec4(color, 1.0);',
        '}'
      ].join('\n'),
      uniforms: {
        tPos: { value: null },
        tMap: { value: matcap },
        DPR: { value: DPR },
        time: { value: 0 }
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthTest: true,
      depthWrite: false
    });

    var points = new THREE.Points(geo, pointsMat);
    points.frustumCulled = false;

    var group = new THREE.Group();
    var BASE_SCALE = new THREE.Vector3(5, 5, 6);
    group.position.set(0.34329400898860996, 0.16, -1);
    group.rotation.set(
      THREE.MathUtils.degToRad(-28.4),
      THREE.MathUtils.degToRad(390),
      THREE.MathUtils.degToRad(4.92)
    );
    group.scale.copy(BASE_SCALE);
    group.add(points);
    scene.add(group);

    // -------------------------------------------------------------
    // Camera
    // -------------------------------------------------------------
    var gaze = {
      base: new THREE.Vector3(-1.17, 0, 12),
      moveXY: new THREE.Vector2(-1, 2),
      move: new THREE.Vector3(),
      pos: new THREE.Vector3(-1.17, 0, 12),
      lookAt: new THREE.Vector3(0, 0, 0)
    };

    function gazeLoop(t) {
      var nx = rangeClamp(pointer.x, 0, stage.width, -1, 1);
      var ny = rangeClamp(pointer.y, 0, stage.height, -1, 1);

      gaze.move.x = gaze.base.x + nx * gaze.moveXY.x;
      gaze.move.y = gaze.base.y + ny * gaze.moveXY.y;
      gaze.move.z = gaze.base.z + Math.sin(t * 0.21) * 0.18;

      gaze.pos.lerp(gaze.move, 1);
      camera.position.lerp(gaze.pos, 0.05);
      camera.lookAt(gaze.lookAt);
    }

    // -------------------------------------------------------------
    // Interaction
    // -------------------------------------------------------------
    var UI_SELECTOR = 'a, button, input, textarea, select, [role="dialog"], .skills-dialog, .video-modal';

    function isUI(target) {
      return !!target && target instanceof Element && !!target.closest(UI_SELECTOR);
    }

    function hideHint() {
      if (!hint || hint.classList.contains('is-hidden')) return;
      hint.classList.add('is-hidden');
    }

    function setPointer(event) {
      var rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.prevX = pointer.x;
      pointer.prevY = pointer.y;
    }

    if (pointerTarget) {
      pointerTarget.addEventListener('pointermove', function (event) {
        lastPointerMove = performance.now();
        if (isUI(event.target)) return;
        setPointer(event);
      }, { passive: true });

      pointerTarget.addEventListener('pointerdown', function (event) {
        lastPointerMove = performance.now();
        if (isUI(event.target)) return;

        setPointer(event);
        burst(pointer.x, pointer.y, 4.0, 0.22);
        hideHint();
      }, { passive: true });
    }

    window.addEventListener('pointerup', function () {}, { passive: true });
    window.addEventListener('pointercancel', function () {}, { passive: true });
    window.addEventListener('blur', function () { lastPointerMove = performance.now(); }, { passive: true });

    setTimeout(hideHint, 14000);

    // -------------------------------------------------------------
    // Resize
    // -------------------------------------------------------------
    function resize() {
      var rect = canvas.getBoundingClientRect();
      stage.width = Math.max(1, rect.width);
      stage.height = Math.max(1, rect.height);

      DPR = Math.min(window.devicePixelRatio || 1, pixelRatioCap);
      renderer.setPixelRatio(DPR);
      if (pointsMat) pointsMat.uniforms.DPR.value = DPR * RENDER_SCALE;
      renderer.setSize(stage.width * RENDER_SCALE, stage.height * RENDER_SCALE, false);

      camera.aspect = stage.width / stage.height;
      camera.updateProjectionMatrix();

      fluidRT.dispose();
      fluidRT = new THREE.WebGLRenderTarget(stage.width, stage.height, {
        depthBuffer: false,
        stencilBuffer: false
      });

      if (reduceMotion) staticInit = false;
    }

    window.addEventListener('resize', resize);
    resize();

    if (typeof ResizeObserver === 'function') {
      new ResizeObserver(resize).observe(canvas);
    }
    window.addEventListener('load', resize);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(resize).catch(() => {});
    }

    // -------------------------------------------------------------
    // Loop
    // -------------------------------------------------------------
    var invCam = new THREE.Matrix4();
    var FLUID_HZ = isMobile ? 30 : 60;
    var fluidAccumulator = 0;
    var last = performance.now();
    var start = last;
    var firstFrame = true;
    var staticInit = false;
    var fpsStart = performance.now();
    var fpsCount = 0;
    var visible = true;

    // Adaptive quality: if the device cannot keep up, reduce the fluid rate
    // and canvas scale first, then stop the canvas entirely so the page and
    // the bowl stay responsive. The first frame includes shader compilation,
    // so it is measured too.
    var quality = 0;
    var paused = false;
    var fluidEnabled = true;
    var watchdogStart = performance.now();
    var watchdogFrames = 0;
    var firstFrameDone = false;
    var loopStart = performance.now();

    function applyQuality() {
      if (quality === 1) {
        RENDER_SCALE = 0.6;
        FLUID_HZ = 10;
        fluidEnabled = true;
      } else if (quality === 2) {
        RENDER_SCALE = 0.5;
        FLUID_HZ = 0;
        fluidEnabled = false;
      } else if (quality === 3) {
        RENDER_SCALE = 0.5;
        FLUID_HZ = 0;
        fluidEnabled = false;
        paused = true;
        canvas.style.display = "none";
        document.body.classList.add("blob-paused");
        if (statusText) statusText.textContent = "BACKGROUND PAUSED FOR PERFORMANCE";
      }
      resize();
    }

    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) {
        last = performance.now();
        watchdogStart = performance.now();
        watchdogFrames = 0;
      }
    });

    function loop(now) {
      if (paused) return;
      requestAnimationFrame(loop);

      if (!visible || document.hidden) {
        last = now;
        return;
      }

      watchdogFrames += 1;
      if (now - watchdogStart >= 2000) {
        var watchdogFps = (watchdogFrames * 1000) / (now - watchdogStart);
        if (watchdogFps < 20 && quality < 1) { quality = 1; applyQuality(); }
        else if (watchdogFps < 10 && quality < 2) { quality = 2; applyQuality(); }
        else if (watchdogFps < 5 && quality < 3) { quality = 3; applyQuality(); }
        watchdogStart = now;
        watchdogFrames = 0;
      }

      if (!firstFrameDone) {
        firstFrameDone = true;
        watchdogStart = now;
        watchdogFrames = 0;
        if (now - loopStart > 2000) { quality = 1; applyQuality(); }
        if (now - loopStart > 8000) { quality = 2; applyQuality(); }
      }

      var dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      var t = (now - start) / 1000;
      var HZ = dt * 60;

      if (reduceMotion) {
        camera.position.copy(gaze.base);
        camera.lookAt(gaze.lookAt);
        camera.updateMatrixWorld();
        group.updateMatrixWorld();

        // One initialization step, then freeze the fluid and behaviour.
        if (!staticInit) {
          pointerLoop();
          fluidStep();

          invCam.copy(camera.matrixWorld).invert();
          projMatrix.multiplyMatrices(camera.projectionMatrix, invCam);
          normalMatrix.copy(camera.matrixWorld);
          modelMatrix.copy(group.matrixWorld);

          var staticBu = behavior.uniforms;
          staticBu.time.value = 0;
          staticBu.HZ.value = 0;
          staticBu.tInput.value = posRT.read.texture;
          staticBu.tFluid.value = fVelocity.read.texture;
          staticBu.tFluidMask.value = fluidRT.texture;
          blit(behavior, posRT.write);
          posRT.swap();

          pointsMat.uniforms.tPos.value = posRT.read.texture;
          pointsMat.uniforms.time.value = 0;

          staticInit = true;
        }
      } else {
        gazeLoop(t);

        // Run the fluid solver at 30 Hz on mobile while the points keep the
        // display rate. The smoke is the slow part; the particles sample the
        // latest texture and stay smooth.
        if (fluidEnabled) {
          fluidAccumulator += dt;
          var fluidInterval = 1 / FLUID_HZ;
          var fluidSteps = 0;
          while (fluidAccumulator >= fluidInterval && fluidSteps < 2) {
            if (now - lastPointerMove > 4500) idleSplat(t);
            fluidStep();
            fluidAccumulator -= fluidInterval;
            fluidSteps += 1;
          }
          if (fluidSteps === 2) fluidAccumulator = 0;
        }

        camera.updateMatrixWorld();
        group.updateMatrixWorld();

        invCam.copy(camera.matrixWorld).invert();
        projMatrix.multiplyMatrices(camera.projectionMatrix, invCam);
        normalMatrix.copy(camera.matrixWorld);
        modelMatrix.copy(group.matrixWorld);

        var bu = behavior.uniforms;
        bu.time.value = t;
        bu.HZ.value = HZ;
        bu.tInput.value = posRT.read.texture;
        bu.tFluid.value = fVelocity.read.texture;
        bu.tFluidMask.value = fluidRT.texture;
        blit(behavior, posRT.write);
        posRT.swap();

        pointsMat.uniforms.tPos.value = posRT.read.texture;
        pointsMat.uniforms.time.value = t;
      }

      var breath = reduceMotion ? 1 : 1 + Math.sin(t * 0.35) * 0.012;
      group.scale.set(BASE_SCALE.x * breath, BASE_SCALE.y * breath, BASE_SCALE.z * breath);

      renderer.setRenderTarget(null);
      renderer.clear();
      renderer.render(scene, camera);

      if (firstFrame) {
        firstFrame = false;
        document.body.classList.add('blob-ready');
        canvas.classList.add('is-ready');
      }

      fpsCount++;
      if (now - fpsStart >= 500) {
        var fps = Math.round((fpsCount * 1000) / (now - fpsStart));
        if (statusText) {
          statusText.textContent = 'WEBGL2 · ' + PARTICLE_COUNT.toLocaleString('en-US') + ' PARTICLES · ' + fps + ' FPS';
        }
        fpsStart = now;
        fpsCount = 0;
      }

      if (reduceMotion && statusText) {
        statusText.textContent = 'REDUCED MOTION · STATIC';
      }
    }


    if (statusText) {
      statusText.textContent = 'WEBGL2 · ' + PARTICLE_COUNT.toLocaleString('en-US') + ' PARTICLES';
    }
    requestAnimationFrame(loop);
  })();
  