import { Link } from '@adobe/react-spectrum'

export default function Footer() {
  return (
    <footer>
      <p>© {new Date().getFullYear()} Matthew Eleazar</p>
      <div className="links">
        <Link href="mailto:matteleazar@gmail.com">Email</Link>
        <Link
          href="https://www.linkedin.com/in/matthew-eleazar-nd/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </Link>
        <Link
          href="https://github.com/lynx-zenchar"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </Link>
      </div>
    </footer>
  )
}
