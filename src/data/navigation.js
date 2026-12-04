export const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  {
    label: 'About',
    path: '/about',
    children: [
      { label: 'Vision & Mission', path: '/about#vision' },
      { label: 'Core Values', path: '/about#values' },
      { label: 'Teaching Approach', path: '/about#approach' }
    ]
  },
  {
    label: 'Academy',
    path: '/academy',
    children: [
      { label: 'Tarbiyah & Character', path: '/academy#tarbiyah' },
      { label: 'Learning Environment', path: '/academy#environment' },
      { label: 'Student Development', path: '/academy#development' }
    ]
  },
  { label: 'Academics', path: '/academics' },
  { label: 'Admissions', path: '/admissions' },
  { label: 'Campuses', path: '/campuses' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' }
];
