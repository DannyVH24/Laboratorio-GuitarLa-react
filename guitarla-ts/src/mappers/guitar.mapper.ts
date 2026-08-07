import type { GuitarDto } from '../dtos/guitar.dto'
import type { Guitar } from '../models/guitar.model'

/** Convierte el formato de persistencia al modelo que consume la aplicación. */
export function mapGuitarDtoToModel(guitar: GuitarDto): Guitar {
  return {
    id: guitar.id,
    name: guitar.name,
    image: guitar.image,
    description: guitar.description,
    price: guitar.price,
  }
}
