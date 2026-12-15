import { changeTimezone }     from '@eternl/tools/lib/time'

import {
  getCalculatedSlotFromBlockTime,
  getTimestampFromSlot,
}                             from './epochs'
import { type DateId }        from './types/DateId'
import { type NetworkId }     from './types/NetworkId'

// Cache for storing calculated DateId results
const dateIdCache             = new Map<string, DateId>()

// Cache for Intl.DateTimeFormat instances (these are expensive to create)
const formatterCache          = new Map<string, Intl.DateTimeFormat>()

export const getDateIdFromSlot = (networkId: NetworkId, slotNo: number, userSelectedTimezone: string): DateId => {

  const timeStamp             = getTimestampFromSlot(networkId, slotNo)

  return getDateIdFromTimestamp(timeStamp, userSelectedTimezone)
}

export const getDateIdFromTimestamp = (timeStamp: number, userSelectedTimezone: string): DateId => {

  const cacheKey              = `${timeStamp}_${userSelectedTimezone}`

  const cachedResult          = dateIdCache.get(cacheKey)

  if (cachedResult)           { return cachedResult }

  let formatter               = formatterCache.get(userSelectedTimezone)

  if (!formatter) {

    formatter                 = Intl.DateTimeFormat('de-DE', {
      year:                   'numeric',
      month:                  '2-digit',
      day:                    '2-digit',
      timeZone:               userSelectedTimezone,
    })

    formatterCache.set(userSelectedTimezone, formatter)
  }

  const date                  = new Date(timeStamp)
  const dateArray             = formatter.formatToParts(date)

  const result: DateId        = {

    year:                     parseInt(dateArray[4]!.value),
    month:                    parseInt(dateArray[2]!.value),
    day:                      parseInt(dateArray[0]!.value),
    timezone:                 userSelectedTimezone
  }

  dateIdCache.set(cacheKey, result)

  return result
}

export const getSlotFromDateId = (
  networkId: NetworkId,
  dateId: Pick<DateId, 'year' | 'month' | 'day' | 'timezone'>,
  calcEnd: boolean = false
): number => {

  const { year, month, day }  = dateId
  const firstMonth            = month === 0 ? 0 : month - 1
  const start                 = Date.UTC(year, firstMonth, day || 1)
  const next                  = month === 0 ? Date.UTC(year + 1, 0, 1)
    : day === 0 ? Date.UTC(year, month, 1) : Date.UTC(year, firstMonth, day + 1)
  const boundary              = changeTimezone(new Date(calcEnd ? next : start), dateId.timezone, 'utc')

  return getCalculatedSlotFromBlockTime(networkId, boundary.getTime() - (calcEnd ? 1 : 0))
}
