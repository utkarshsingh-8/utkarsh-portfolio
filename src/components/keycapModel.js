import {
  BufferGeometry, CanvasTexture, Float32BufferAttribute, Mesh, PerspectiveCamera,
  Scene, ShaderMaterial, Vector3, WebGLRenderer,
} from 'three';

// Rounded-square sections from the recessed foot up to the dished key face.
// Each tuple gives height, half-width and corner radius, relative to key pitch.
const profile = [
  [-.36, .30, .025], [-.36, .33, .03], [-.354, .34, .036], [-.34, .35, .042],
  [-.239, .35, .042], [-.234, .354, .042], [-.234, .46, .056],
  [-.231, .48, .063], [-.222, .493, .065], [-.21, .498, .067],
  [-.192, .497, .067], [-.17, .492, .067], [.184, .402, .09],
  [.212, .393, .09], [.23, .384, .09], [.244, .37, .088], [.252, .348, .082],
  [.254, .32, .08], [.251, .25, .068], [.243, .15, .055], [.24, .065, .03],
];

function keyGeometry() {
  const positions = [];
  const indices = [];
  const steps = 8;
  const count = 4 * (steps + 1);
  profile.forEach(([height, w, radius], row) => {
    for (let corner = 0; corner < 4; corner++) {
      const x = corner === 0 || corner === 3 ? w - radius : radius - w;
      const z = corner < 2 ? w - radius : radius - w;
      for (let step = 0; step <= steps; step++) {
        const angle = (corner + step / steps) * Math.PI / 2;
        const index = positions.length / 3;
        const next = row * count + (index + 1) % count;
        positions.push(x + radius * Math.cos(angle), height, z + radius * Math.sin(angle));
        if (row > 0) indices.push(index - count, index, next - count, index, next, next - count);
      }
    }
  });
  const top = (profile.length - 1) * count;
  for (let i = 1; i < count - 1; i++) {
    indices.push(top, top + i + 1, top + i, 0, i, i + 1);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  // Use a continuous concave face normal across the triangulated top, so the
  // softbox reflection moves smoothly over the legend as the key tilts.
  for (let i = top - 3 * count; i < positions.length / 3; i++) {
    geometry.attributes.normal.setXYZ(i, -positions[i * 3] * .115, 1, -positions[i * 3 + 2] * .115);
  }
  return geometry;
}

function label(letter) {
  const paper = document.createElement('canvas');
  paper.width = paper.height = 256;
  const ctx = paper.getContext('2d');
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 93px "Arial", sans-serif';
  ctx.fillStyle = 'white';
  ctx.lineWidth = 2;
  ctx.fillText(letter, 128, 134, 120);
  ctx.strokeText(letter, 128, 134, 120);
  const texture = new CanvasTexture(paper);
  texture.anisotropy = 8;
  return texture;
}

// A soft overhead key light and an elongated studio reflection, in display RGB.
const vertexShader = `
  varying vec3 point;
  varying vec3 n;
  varying vec3 view;
  void main() {
    point = position;
    n = normalMatrix * normal;
    vec4 mv = modelViewMatrix * vec4(position, 1.);
    view = -mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`;
const fragmentShader = `
  varying vec3 point;
  varying vec3 n;
  varying vec3 view;
  uniform sampler2D legend;
  uniform vec3 body;
  uniform vec3 foot;
  uniform vec3 ink;
  uniform float gloss;
  void main() {
    vec3 normal = normalize(n);
    float light = dot(normal, normalize(vec3(.58, .82, .25)));
    float upper = smoothstep(.228, .24, point.y);
    float diffuse = .89 + .14 * light - upper * .045;
    diffuse += .064 * max(normal.z,0.) * (1. - .5 * upper);
    vec3 base = body * diffuse;
    float edge = pow(max(0., 1. - abs(dot(normal,normalize(view)))), 3.);
    vec3 reflection = reflect(-normalize(view), normal);
    float shine = max(0.,dot(reflection, normalize(vec3(-.14,.5,-.85))));
    base += gloss * pow(shine, 22.) * (.53 - .19 * smoothstep(.32,.5,dot(normal, normalize(view))));
    base += gloss * edge * .025;
    if (gloss > .5) {
      base *= 1. - .57 * max(0.,normal.x);
    }
    base -= .05 * smoothstep(.20, .234, -point.y);
    base = mix(base, foot * (.86 + light*.1), 1. - step(-.235, point.y));
    float letter = texture2D(legend, vec2(.5 + point.x, .5 - .95 * point.z)).a * upper;
    gl_FragColor = vec4(mix(base, ink, letter), 1.);
  }
`;

const finishes = {
  ivory: [0xe8e1d5, 0x787269, 0x231f1b, .12],
  black: [0x21201f, 0x15141e, 0xebe8e0, .95],
  lime: [0xcce865, 0x566919, 0x161a09, .1],
};

function swatch(hex) {
  return new Vector3(hex >> 16, hex >> 8 & 255, hex & 255).divideScalar(255);
}

// Two poses baked from the model below. Keep the motion path and hit-testing
// intact on phones and embedded browsers that cannot create a WebGL context.
function spriteRenderer(canvas, redraw) {
  const ctx = canvas.getContext('2d');
  const atlas = new Image();
  atlas.onload = redraw;
  atlas.src = new URL('./keycaps.webp', import.meta.url).href;
  return {
    resize(width, height) {
      canvas.width = width;
      canvas.height = height;
      ctx.setTransform(width / 1600, 0, 0, height / 1200, 0, 0);
    },
    update(index, x, y, size, pitch, yaw, roll, depth, t) {
      if (!index) ctx.clearRect(0, 0, 1600, 1200);
      if (!atlas.naturalWidth) return;
      const side = size * 1.6;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(-roll * t);
      ctx.drawImage(atlas, index * 320, t < .48 ? 0 : 320, 320, 320, -side / 2, -side / 2, side, side);
      ctx.restore();
    },
    render() {},
    dispose() { atlas.onload = null; },
  };
}

export function createKeycaps(canvas, caps, redraw) {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) return spriteRenderer(canvas, redraw);
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const scene = new Scene();
  const distance = 2700;
  const camera = new PerspectiveCamera(360 / Math.PI * Math.atan(600 / distance), 4 / 3, 1, 5000);
  camera.position.z = distance;
  const geometry = keyGeometry();
  const meshes = caps.map(({ letter, finish = 'ivory' }) => {
    const [body, foot, ink, gloss] = finishes[finish];
    const material = new ShaderMaterial({
      uniforms: {
        legend: { value: label(letter) }, body: { value: swatch(body) },
        foot: { value: swatch(foot) }, ink: { value: swatch(ink) }, gloss: { value: gloss },
      },
      vertexShader,
      fragmentShader,
    });
    const mesh = new Mesh(geometry, material);
    scene.add(mesh);
    return mesh;
  });
  return {
    resize(width, height) {
      renderer.setSize(width, height, false);
    },
    update(index, x, y, size, pitch, yaw, roll, z) {
      const scale = 1 - z / distance;
      const mesh = meshes[index];
      mesh.position.set((x - 800) * scale, (600 - y) * scale, z);
      mesh.rotation.set(pitch, yaw, roll, 'ZXY');
      mesh.scale.setScalar(size * scale);
    },
    render() { renderer.render(scene, camera); },
    dispose() {
      meshes.forEach(({ material }) => {
        material.uniforms.legend.value.dispose();
        material.dispose();
      });
      geometry.dispose();
      renderer.dispose();
    },
  };
}
