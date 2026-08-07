import { db } from '../data/db'
import { mapGuitarDtoToModel } from '../mappers/guitar.mapper'
import type { Guitar } from '../models/guitar.model'

/** Punto único para obtener el catálogo. Puede sustituirse por una API sin tocar la UI. */
export function getGuitars(): Guitar[] {
  return db.map(mapGuitarDtoToModel)
}
