// Each texel is a visible sample of Kartverket's terrain model, projected from
// the same camera as the static artwork. R = depth, G = elevation, B = light.
const vertex = `#version 300 es
precision highp float;
uniform sampler2D relief;
uniform vec2 size, aim, origin, crop;
uniform float ratio, progress, pulse, entrance, hover, seconds;
uniform int columns;
out vec4 colour;

float random(vec2 p) {
  vec3 p3 = fract(p.xyx * .1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec2 grid = vec2(gl_VertexID % columns, gl_VertexID / columns);
  float a = random(grid), b = random(grid.yx + 3.4);
  vec2 uv = (grid + vec2(a, b)) / vec2(columns, columns * 5 / 8);
  vec3 sample3D = texture(relief, uv).rgb;
  float depth = sample3D.r, altitude = sample3D.g, light = sample3D.b;
  vec2 cover = vec2(1.6,1.) * max(size.x / 1.6, size.y);
  vec2 point = uv * cover - (cover - size) * crop;
  vec2 screen = point / size;
  if (light < .01 || screen.x < -.12 || screen.x > 1.12) {
    gl_Position = vec4(2.,2.,2.,1.); gl_PointSize = 1.; colour = vec4(0.); return;
  }

  // A crest travels over the surface from the initial press. Distance along
  // the viewing axis keeps foreground and background from moving in lockstep.
  float radius = length(vec3((point - origin) / size.y, .18 * (depth - .35)));
  float wave = 1. - smoothstep(0., .065, abs(radius - pulse * 1.2));
  wave *= 1. - smoothstep(.55, 1., pulse);
  float nearMouse = hover * (1. - smoothstep(.0, .2, distance(aim, point) / size.y));
  float energy = nearMouse + wave * 1.6;
  float contour = pow(.5 + .5 * cos(altitude * 320. - pulse * 8.), 6.);
  float release = smoothstep(.02, 1., progress + .65 * (1. - uv.y) * progress * (1. - progress));
  float lift = (1. - entrance) * (.45 + a) + release * (.55 + b);
  point += (aim - size * .5) * hover * (depth - .35) * .055;
  point += vec2(energy * (a-.5) * 16., -energy * (3. + b * 16.));
  point += size.y * vec2(lift * (.26 + (a-.5) * .35), -lift * (.05 + .37*a));
  point.y += size.y * progress * (.21 + depth * .26);
  // Slight motion along the ridges becomes a wider drift as the points separate.
  float phase = seconds * (.55 + .35 * depth) + 9. * uv.x + 5. * altitude + release * a * 6.;
  point += size.y * (.0016 + .025 * release) * vec2(sin(phase), .7 * cos(phase + depth));
  gl_Position = vec4(point / size * vec2(2.,-2.) + vec2(-1.,1.),0.,1.);
  gl_PointSize = max(1., ratio * (.75 + a * 1.2 + energy * .75 + release * .9));
  vec3 tint = mix(vec3(.08,.38,1.), vec3(.67,.95,1.), a * a + .32 * energy);
  tint = mix(tint, vec3(.16, 1., .6), smoothstep(.05, 1., energy));
  float glow = .58 + 1.35 * release + energy * (.9 + contour);
  colour = vec4(tint * light * glow * (.3 + b) * smoothstep(0., .52, entrance), 1.);
}`;

const fragment = `#version 300 es
precision mediump float;
in vec4 colour;
out vec4 pixel;
void main() {
  float falloff = 1. - smoothstep(.15,.5,length(gl_PointCoord-.5));
  pixel = colour * falloff;
}`;

export function createTerrain(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: false, depth: false, powerPreference: "low-power" });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [kind, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(kind);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  const uniform = (key: string) => gl.getUniformLocation(program, key);
  const location = {
    aim: uniform("aim"), origin: uniform("origin"), progress: uniform("progress"),
    pulse: uniform("pulse"), entrance: uniform("entrance"), hover: uniform("hover"), seconds: uniform("seconds"),
  };
  let count = 0;
  return {
    resize(w: number, h: number, narrow: boolean) {
      const dpr = Math.min(devicePixelRatio, 1.75);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      const columns = narrow ? 416 : 704;
      count = columns * columns * 5 / 8;
      gl.uniform1i(uniform("columns"), columns);
      gl.uniform1f(uniform("ratio"), dpr);
      gl.uniform2f(uniform("size"), w, h);
      gl.uniform2f(uniform("crop"), narrow ? .88 : .73, .39);
    },
    draw(x: number, y: number, ox: number, oy: number, hover: number, progress: number, pulse: number, entrance: number, seconds: number) {
      gl.uniform2f(location.aim, x, y);
      gl.uniform2f(location.origin, ox, oy);
      gl.uniform1f(location.hover, hover);
      gl.uniform1f(location.progress, progress);
      gl.uniform1f(location.pulse, pulse);
      gl.uniform1f(location.entrance, entrance);
      gl.uniform1f(location.seconds, seconds);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, count);
    },
    dispose() {
      gl.deleteTexture(texture);
      gl.deleteProgram(program);
    },
  };
}
