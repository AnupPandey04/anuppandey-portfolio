#version 300 es
precision highp float;

uniform vec3 rotation;
uniform vec2 drag;
uniform vec2 segments;
out vec3 position;
out vec3 normal;
out vec2 uv;
const float TAU = 6.28318530718;

// Closed trefoil. The last row of vertices repeats the first with u = 1.
vec3 curve(float t) {
  return vec3(sin(t) + 2.0*sin(2.0*t), cos(t) - 2.0*cos(2.0*t), -1.18*sin(3.0*t));
}

mat2 turn(float a) {
  float s = sin(a), c = cos(a);
  return mat2(c, s, -s, c);
}

void main() {
  float row = segments.y + 1.0;
  uv = vec2(floor(float(gl_VertexID) / row), mod(float(gl_VertexID), row)) / segments;
  vec2 angle = uv * TAU;
  vec3 center = curve(angle.x);
  vec3 tangent = normalize(curve(angle.x + .001) - curve(angle.x - .001));
  vec3 side = normalize(cross(tangent, vec3(0, 0, 1)));
  vec3 up = cross(tangent, side);
  normal = cos(angle.y)*side + sin(angle.y)*up;
  position = center + .76*normal;

  position.xz = turn(rotation.y)*position.xz;
  normal.xz = turn(rotation.y)*normal.xz;
  position.yz = turn(rotation.x)*position.yz;
  normal.yz = turn(rotation.x)*normal.yz;
  position.xy = turn(rotation.z)*position.xy;
  normal.xy = turn(rotation.z)*normal.xy;
  // Apply the user rotation in screen space so drag follows the pointer even after a full turn.
  position.xz = turn(drag.y)*position.xz;
  normal.xz = turn(drag.y)*normal.xz;
  position.yz = turn(drag.x)*position.yz;
  normal.yz = turn(drag.x)*normal.yz;
  gl_Position = vec4(position.xy / 4.03, -position.z * .17, 1.0 - position.z * .037);
}
