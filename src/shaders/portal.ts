// Animated shadow-gate portal shader — swirling aura energy inside a ring.
export const portalVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const portalFragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;

  // cheap 2d noise
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p){
    vec2 i = floor(p); vec2 f = fract(p);
    vec2 u = f*f*(3.0-2.0*f);
    return mix(mix(hash(i), hash(i+vec2(1.0,0.0)), u.x),
               mix(hash(i+vec2(0.0,1.0)), hash(i+vec2(1.0,1.0)), u.x), u.y);
  }

  void main() {
    vec2 uv = vUv - 0.5;
    float r = length(uv);
    float a = atan(uv.y, uv.x);

    // swirling energy
    float swirl = noise(vec2(a * 3.0 + uTime * 0.6, r * 8.0 - uTime));
    float ring = smoothstep(0.5, 0.46, r) * smoothstep(0.2, 0.34, r);
    float glow = smoothstep(0.5, 0.0, r) * 0.6;

    vec3 col = mix(uColorA, uColorB, swirl);
    float alpha = ring * (0.55 + 0.45 * swirl) + glow * 0.4;
    // dark core
    alpha *= smoothstep(0.14, 0.24, r) + glow;

    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  }
`;
