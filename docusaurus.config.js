// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Flutter & Android Development',
  tagline: 'Student Learning Program',
  favicon: 'img/favicon.svg',

  url: 'https://sir-eloyou.github.io',
  baseUrl: '/flutter-android-program/',

  organizationName: 'sir-eloyou',
  projectName: 'flutter-android-program',
  trailingSlash: true,

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          routeBasePath: 'docs',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'light',
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Flutter & Android Dev',
        logo: {
          alt: 'Flutter & Android Dev logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            to: '/',
            label: 'Home',
            position: 'left',
            activeBaseRegex: '^/$',
          },
          {
            type: 'docSidebar',
            sidebarId: 'course',
            position: 'left',
            label: 'Course',
          },
          {
            type: 'doc',
            docId: 'student/tools',
            position: 'left',
            label: 'Tools',
          },
          {
            type: 'doc',
            docId: 'student/resources',
            position: 'left',
            label: 'Resources',
          },
          {
            type: 'doc',
            docId: 'student/support',
            position: 'left',
            label: 'Support',
          },
          {
            type: 'doc',
            docId: 'student/ai-policy',
            position: 'left',
            label: 'AI Policy',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Course',
            items: [
              {label: 'Course outline', to: '/docs/course/'},
              {label: 'Week 01: Flutter Foundations', to: '/docs/course/week01/'},
              {label: 'Setup guide', to: '/docs/course/week01/setup'},
            ],
          },
          {
            title: 'Student',
            items: [
              {label: 'Tools', to: '/docs/student/tools'},
              {label: 'Resources', to: '/docs/student/resources'},
              {label: 'Support', to: '/docs/student/support'},
              {label: 'AI Policy', to: '/docs/student/ai-policy'},
            ],
          },
          {
            title: 'Program',
            items: [
              {label: 'Home', to: '/'},
              {label: 'All weekly modules', to: '/docs/course/'},
            ],
          },
        ],
        copyright: `© ${new Date().getFullYear()} Sample Learning Program. Flutter & Android Development is a sample course site. Its curriculum structure is modeled after the BYU-Idaho Software Development program site.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
