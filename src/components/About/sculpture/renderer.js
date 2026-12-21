import vertex from './vertex.glsl?raw'
import fragment from './fragment.glsl?raw'

function compile(gl, type, source) {
  const shader = gl.createShader(type)
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader)
    gl.deleteShader(shader)
    throw new Error(message)
  }
  return shader
}

export function createRenderer(canvas) {
  const gl = canvas.getContext('webgl2', { antialias: true, powerPreference: 'low-power' })
  if (!gl) return null
  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = compile(gl, type, source)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const message = gl.getProgramInfoLog(program)
    gl.deleteProgram(program)
    throw new Error(message)
  }
  gl.useProgram(program)
  gl.enable(gl.DEPTH_TEST)

  // Only indices need uploading. Vertex positions come from the curve in the shader.
  const rings = 480
  const sides = 64
  const indices = new Uint16Array(rings * sides * 6)
  let index = 0
  for (let i = 0; i < rings; i++) {
    for (let j = 0; j < sides; j++) {
      const a = i * (sides + 1) + j
      const b = a + sides + 1
      indices.set([a, b, a + 1, b, b + 1, a + 1], index)
      index += 6
    }
  }
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW)
  gl.uniform2f(gl.getUniformLocation(program, 'segments'), rings, sides)
  const rotation = gl.getUniformLocation(program, 'rotation')
  const drag = gl.getUniformLocation(program, 'drag')
  const time = gl.getUniformLocation(program, 'time')

  return {
    draw(pitch, yaw, elapsed) {
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
      gl.uniform3f(rotation, .21 + .16 * Math.sin(elapsed * .38),
        -.24 + .26 * Math.sin(elapsed * .25), .38 + elapsed * .065)
      gl.uniform2f(drag, pitch, yaw)
      gl.uniform1f(time, elapsed)
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0)
    },
    destroy() {
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    },
  }
}
