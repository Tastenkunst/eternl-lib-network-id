import {
  describe,
  expect,
  it,
}                             from 'vitest'

import {
  getTimestampFromSlot,
}                             from './chain'
import { createSlotTimeline } from './timeline'

describe('caller-supplied slot timeline', () => {

  const start                 = Date.UTC(2022, 5, 1)
  const eras                  = [
    { firstSlot: 0, startTimeMs: start, slotLengthMs: 20000 },
    { firstSlot: 86400, startTimeMs: start + 86400 * 20000, slotLengthMs: 1000 },
  ]

  it('preserves historical preprod conversion and exact transition boundaries', () => {

    const timeline            = createSlotTimeline(eras)

    for (const slot of [0, 1, 86399, 86400, 86401, 100000000]) {

      const time              = timeline.timestampAtSlot(slot)

      expect(time).toBe(getTimestampFromSlot('preprod', slot))
      expect(timeline.slotAtOrAfter(time)).toBe(slot)
      expect(timeline.slotAtOrAfter(time + 1)).toBe(slot + 1)
    }

    expect(timeline.slotAtOrAfter(start - 1)).toBe(0)
    expect(timeline.slotAtOrAfter(start + 86400 * 20000 - 1)).toBe(86400)
  })

  it('supports a network starting with one-second slots without registered network globals', () => {

    const genesis             = Date.UTC(2026, 8, 7)
    const timeline            = createSlotTimeline([{ firstSlot: 0, startTimeMs: genesis, slotLengthMs: 1000 }])

    expect(timeline.timestampAtSlot(12345)).toBe(genesis + 12345000)
    expect(timeline.slotAtOrAfter(Date.UTC(2027, 0, 1))).toBe(116 * 86400)
  })

  it('snapshots caller data and rejects gaps, overlaps, invalid inputs and precision loss', () => {

    const source              = eras.map(era => ({ ...era }))
    const timeline            = createSlotTimeline(source)

    source[0]!.slotLengthMs    = 1
    source.length             = 0
    expect(timeline.timestampAtSlot(1)).toBe(start + 20000)
    expect(Object.isFrozen(timeline.eras[0])).toBe(true)

    for (const input of [[], [{ ...eras[0]!, firstSlot: 1 }], [{ ...eras[0]!, slotLengthMs: 0 }],
      [eras[0]!, { ...eras[1]!, startTimeMs: eras[1]!.startTimeMs + 1 }], [eras[1]!, eras[0]!]]) {

      expect(() => createSlotTimeline(input)).toThrow(RangeError)
    }

    for (const value of [-1, 0.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1]) {

      expect(() => timeline.timestampAtSlot(value)).toThrow(RangeError)
      expect(() => timeline.slotAtOrAfter(value)).toThrow(RangeError)
    }

    expect(() => timeline.timestampAtSlot(Number.MAX_SAFE_INTEGER)).toThrow('safe integer range')
    const exact               = createSlotTimeline([{ firstSlot: 0, startTimeMs: 0, slotLengthMs: 2 }])

    expect(exact.slotAtOrAfter(Number.MAX_SAFE_INTEGER)).toBe(4503599627370496)
  })
})
