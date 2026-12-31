import { createTheme, Container, Title } from '@mantine/core'

export default createTheme({
  colors: {
    dark: [
      '#e9eef5',
      '#becad9',
      '#9fadc0',
      '#728093',
      '#435266',
      '#2b333c',
      '#1c2229',
      '#14181d',
      '#0e1217',
      '#080b0f',
    ],
    blue: [
      '#edf6ff',
      '#d6eaff',
      '#a9cffd',
      '#83bbff',
      '#66aaff',
      '#3f93fb',
      '#2774d2',
      '#1b63b8',
      '#153e71',
      '#0b1a2e',
    ],
  },
  primaryShade: 7,
  defaultRadius: 'md',
  components: {
    Container: Container.extend({ defaultProps: { size: 1080 } }),
    Title: Title.extend({ defaultProps: { c: 'white' } }),
  },
})
