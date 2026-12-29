
import { toCanvas } from 'html-to-image'
import * as THREE from 'three'

export async function captureSurface(): Promise<THREE.CanvasTexture> {
  const width = window.innerWidth
  const height = window.innerHeight
  const scrollX = window.scrollX
  const scrollY = window.scrollY

  const source = await toCanvas(document.body, {
    pixelRatio: 1,
    filter: (node) =>
      !(node instanceof HTMLElement &&
        node.dataset.mystique === 'true'),
  })

  const canvas = document.createElement('canvas')

  canvas.width = width
  canvas.height = height

  const context = canvas.getContext('2d')

  if (!context) {
    throw new Error('No se pudo capturar la superficie')
  }

  context.drawImage(source, -scrollX, -scrollY)

  const texture = new THREE.CanvasTexture(canvas)

  texture.colorSpace = THREE.SRGBColorSpace

  return texture
}
