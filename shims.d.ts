import type { AttributifyAttributes } from 'unocss/preset-attributify'

type UtilityAttributes = Record<`${string}-${string}` | `${string}:${string}`, unknown>

declare module 'vue' {
  interface HTMLAttributes extends AttributifyAttributes, UtilityAttributes {}
}
