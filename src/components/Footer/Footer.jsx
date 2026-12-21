import { FiArrowUp } from 'react-icons/fi'
import { navigation } from '../../constants'

export default function Footer() {
  return (
    <footer className="wrap footer">
      <small>© {new Date().getFullYear()} Anup Pandey</small>
      <nav aria-label="Footer">
        {navigation.map(({ id, label }) => <a key={id} href={'#' + id}>{label}</a>)}
      </nav>
      <a href="#about">Back to top <FiArrowUp aria-hidden="true" /></a>
    </footer>
  )
}
