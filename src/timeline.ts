export type SlotEra          = Readonly<{
  firstSlot:                  number,
  startTimeMs:                number,
  slotLengthMs:               number,
}>

const integer                 = (value: number, label: string): bigint => {

  if (!Number.isSafeInteger(value) || value < 0) {

    throw new RangeError(`${label} must be a nonnegative safe integer`)
  }

  return BigInt(value)
}

const safeNumber              = (value: bigint): number => {

  if (value > BigInt(Number.MAX_SAFE_INTEGER)) {

    throw new RangeError('Slot timeline result exceeds the safe integer range')
  }

  return Number(value)
}

/** Build an immutable, continuous timeline from caller-supplied era boundaries. */
export const createSlotTimeline = (input: readonly SlotEra[]) => {

  if (!input.length) {

    throw new RangeError('Slot timeline must contain at least one era')
  }

  const eras                  = input.map((era, index) => {

    const firstSlot           = integer(era.firstSlot, 'First slot')
    const startTimeMs         = integer(era.startTimeMs, 'Start time')
    const slotLengthMs        = integer(era.slotLengthMs, 'Slot length')
    const previous            = input[index - 1]

    if (slotLengthMs === 0n || (index === 0 && firstSlot !== 0n)) {

      throw new RangeError('Slot timeline must start at slot zero with positive slot lengths')
    }

    if (previous && (era.firstSlot <= previous.firstSlot || startTimeMs !== BigInt(previous.startTimeMs) +
        (firstSlot - BigInt(previous.firstSlot)) * BigInt(previous.slotLengthMs))) {

      throw new RangeError('Slot timeline eras must be ordered and continuous')
    }

    return Object.freeze({ firstSlot: era.firstSlot, startTimeMs: era.startTimeMs, slotLengthMs: era.slotLengthMs })
  })

  const timestampAtSlot       = (slot: number): number => {

    const value               = integer(slot, 'Slot')
    let era                   = eras[0]!

    for (const candidate of eras) {

      if (candidate.firstSlot > slot) break
      era                     = candidate
    }

    return safeNumber(BigInt(era.startTimeMs) + (value - BigInt(era.firstSlot)) * BigInt(era.slotLengthMs))
  }

  /** First slot starting at or after a timestamp; timestamps before genesis clamp to zero. */
  const slotAtOrAfter         = (timestampMs: number): number => {

    const value               = integer(timestampMs, 'Timestamp')
    let era                   = eras[0]!

    if (timestampMs <= era.startTimeMs) return 0

    for (const candidate of eras) {

      if (candidate.startTimeMs > timestampMs) break
      era                     = candidate
    }

    const length              = BigInt(era.slotLengthMs)
    const elapsed             = value - BigInt(era.startTimeMs)

    return safeNumber(BigInt(era.firstSlot) + (elapsed + length - 1n) / length)
  }

  return Object.freeze({ eras: Object.freeze(eras), timestampAtSlot, slotAtOrAfter })
}

export type SlotTimeline      = ReturnType<typeof createSlotTimeline>
