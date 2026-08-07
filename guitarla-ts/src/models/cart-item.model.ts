import type { Guitar } from './guitar.model'

export type CartItem = Guitar & {
  quantity: number
}
