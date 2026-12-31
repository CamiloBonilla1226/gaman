import { useState } from 'react'

// Conserva el último valor que no estuvo vacío.
export function useUltimo(valor) {
  const [ultimo, setUltimo] = useState(valor)
  if (valor && valor !== ultimo) setUltimo(valor)
  return valor ?? ultimo
}
