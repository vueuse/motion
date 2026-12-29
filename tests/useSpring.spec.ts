import { describe, expect, it } from 'vitest'
import { ref } from 'vue'
import { useMotionProperties, useSpring } from '../src'

describe('useSpring', () => {
  it('accepts the reactive object returned by useMotionProperties', () => {
    const element = ref<HTMLDivElement>()
    const { motionProperties } = useMotionProperties(element, { x: 0, y: 0 })
    const { values } = useSpring(motionProperties)

    expect(values).toBe(motionProperties)
  })
})
