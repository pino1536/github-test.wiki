export default {
  lang: 'en-US',
  title: "Rustycore",
  description: "Rustycore Documentation",
  head: [['link', { rel: 'icon', href: './logo.svg' }]],
  srcExclude: [],
  base: "./",
  appearance: 'force-dark',
  themeConfig: {
    logo: './logo.svg',
    nav: [
      { text: 'Home', link: '/.vitepress/index' },
      { text: 'Client', link: '/client' },
      { text: 'Server', link: '/server' },
      { text: 'Development', link: '/development' },
    ],

    sidebar: [
      {
        text: 'Client',
        collapsed: false,
        items: [
          { text: 'Setup', link: '/client-setup' },
          { text: 'Runtime API Examples', link: '/api-examples' },
        ]
      },
      {
        text: 'Server',
        collapsed: false,
        items: [
          { text: 'Markdown Examples', link: '/markdown-examples' },
          { text: 'Runtime API Examples', link: '/api-examples' }
        ]
      },
      {
        text: 'Development',
        collapsed: false,
        items: [
          { text: 'Markdown Examples', link: '/markdown-examples' },
          { text: 'Runtime API Examples', link: '/api-examples' },
                {
        text: 'Client',
        items: [
          { text: 'Markdown Examples', link: '/markdown-examples' },
          { text: 'Runtime API Examples', link: '/api-examples' }
        ]
      },
            {
        text: 'Client',
        items: [
          { text: 'Markdown Examples', link: '/markdown-examples' },
          { text: 'Runtime API Examples', link: '/api-examples' }
        ]
      },
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/alseif0x/rustycore' },
      { icon: 'discord', link: 'https://discord.gg/mH6ACpGPb2' }
    ]
  }
}
