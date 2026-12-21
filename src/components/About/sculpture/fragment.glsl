#version 300 es
precision highp float;

in vec3 position;
in vec3 normal;
in vec2 uv;
uniform float time;
out vec4 color;
const float TAU = 6.28318530718;

// Integrate the very fine wires at grazing angles to avoid shimmering.
float wire(float phase, float width) {
  float pixel = max(.001, fwidth(phase));
  return mix(1.0 - smoothstep(width - pixel*.5, width + pixel*.5,
             abs(fract(phase + .5) - .5)), width * 2., smoothstep(.35, .85, pixel));
}

void main() {
  vec3 n = normalize(normal);
  vec3 view = normalize(vec3(0., 0., 27.) - position);
  float rim = pow(1.0 - abs(dot(view, n)), 2.15);
  float angle = uv.x*TAU;
  float flow = uv.y*78.0 + uv.x*156.0 + 3.0*sin(angle*3.0);
  float filament = wire(flow, .135);
  float strand = wire(flow/6.0, .019);
  float spark = wire(uv.x*215.0 - time*1.35, .10);
  float shine = .5 + .5*cos(angle*6.0 + n.z*2.0 - time*.7);
  float depth = smoothstep(-2.0, 1.6, position.z);

  float t = smoothstep(-3.3, 3.4, position.x - position.y*.54 + n.x*.65);
  vec3 cyan = vec3(.01, .96, 1.);
  vec3 blue = vec3(.035, .32, 1.);
  vec3 violet = vec3(.64, .22, 1.);
  vec3 tint = mix(mix(cyan, blue, smoothstep(.26, .63, t)), violet, smoothstep(.6, 1., t));
  vec3 reflected = reflect(-view, n);
  float light = pow(max(0., dot(reflected, normalize(vec3(-.6, .8, .7)))), 5.0);
  float stripe = pow(1.0-abs(dot(reflected, normalize(vec3(.4, .8, -.5)))), 12.);
  float gloss = .17 + .55*light + .33*stripe + .41*shine;
  float intensity = .35*gloss + 1.1*rim + (.4 + gloss)*filament + .32*strand;
  intensity += spark*(.08 + filament*.55);
  intensity *= .25 + depth*.98;
  vec3 glow = tint * intensity;
  glow += vec3(.52,.82,1.)*(.38*rim + 1.15*light*filament + .34*stripe*strand);
  color = vec4(glow + vec3(.002,.013,.045), 1.);
}
