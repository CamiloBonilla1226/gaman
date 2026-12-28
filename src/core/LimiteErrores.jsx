import { Component } from 'react'

// Error Boundary de una sección. Si algo falla al cargar o al pintar un negocio (o el panel
// maestro), se muestra `alternativa` en su lugar y las demás secciones no se enteran.
export class LimiteErrores extends Component {
  state = { fallo: false }

  static getDerivedStateFromError() {
    return { fallo: true }
  }

  componentDidCatch(error, info) {
    console.error(`[${this.props.seccion}] La sección falló:`, error, info.componentStack)
  }

  render() {
    return this.state.fallo ? this.props.alternativa : this.props.children
  }
}
