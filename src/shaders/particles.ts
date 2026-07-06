// Floating shadow-mote particle shader — soft glowing points that drift upward.
export const particleVertex = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  attribute float aScale;
  attribute float aSpeed;
  attribute vec3 aColor;
  varying vec3 vColor;

  void main() {
    vColor = aColor;
    vec3 p = position;
    // gentle drift + rise, wrapping vertically
    p.y = mod(p.y + uTime * aSpeed * 0.4, 14.0) - 7.0;
    p.x += sin(uTime * 0.3 + position.z * 2.0) * 0.3;
    p.z += cos(uTime * 0.2 + position.x * 2.0) * 0.3;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * aScale * uPixelRatio * (1.0 / -mv.z);
  }
`;

export const particleFragment = /* glsl */ `
  precision highp float;
  varying vec3 vColor;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float alpha = smoothstep(0.5, 0.0, d);
    alpha *= alpha;
    gl_FragColor = vec4(vColor, alpha);
  }
`;
