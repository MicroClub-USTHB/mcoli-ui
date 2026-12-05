import type { Registry } from 'shadcn/schema';
import { REGISTRY_URL } from './consts/index';

export const examples: Registry['items'] = [
  {
    name: 'mc-button-demo',
    type: 'registry:example',
    title: 'Micro Club Button Demo',
    description: 'Demo for Micro Club Button',
    files: [
      {
        path: 'examples/mc-button-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-button.json`],
  },
  {
    name: 'mc-mcid-button-demo',
    type: 'registry:example',
    title: 'Micro Club MCID Button Demo',
    description: 'Demo for Micro Club MCID Button',
    files: [
      {
        path: 'examples/mc-mcid-button/mc-mcid-button-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-mcid-button.json`],
  },
  {
    name: 'mc-mcid-button-appearances-demo',
    type: 'registry:example',
    title: 'Micro Club MCID Button Appearances Demo',
    description: 'Appearances demo for Micro Club MCID Button',
    files: [
      {
        path: 'examples/mc-mcid-button/mc-mcid-button-appearances-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-mcid-button.json`],
  },
  {
    name: 'mc-mcid-button-labels-demo',
    type: 'registry:example',
    title: 'Micro Club MCID Button Labels Demo',
    description: 'Labels demo for Micro Club MCID Button',
    files: [
      {
        path: 'examples/mc-mcid-button/mc-mcid-button-labels-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-mcid-button.json`],
  },
  {
    name: 'mc-mcid-button-sizes-demo',
    type: 'registry:example',
    title: 'Micro Club MCID Button Sizes Demo',
    description: 'Sizes demo for Micro Club MCID Button',
    files: [
      {
        path: 'examples/mc-mcid-button/mc-mcid-button-sizes-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-mcid-button.json`],
  },
  {
    name: 'mc-input-demo',
    type: 'registry:example',
    title: 'Micro Club Input Demo',
    description: 'Demo for Micro Club Input',
    files: [
      {
        path: 'examples/mc-input-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-input.json`],
  },
  {
    name: 'mc-textarea-demo',
    type: 'registry:example',
    title: 'Micro Club Textarea Demo',
    description: 'Demo for Micro Club Textarea',
    files: [
      {
        path: 'examples/mc-textarea-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-textarea.json`],
  },
  {
    name: 'mc-input-otp-demo',
    type: 'registry:example',
    title: 'Micro Club Input OTP Demo',
    description: 'Demo for Micro Club Input OTP',
    files: [
      {
        path: 'examples/mc-input-otp-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-input-otp.json`],
  },
  {
    name: 'mc-checkbox-demo',
    type: 'registry:example',
    title: 'Micro Club Checkbox Demo',
    description: 'Demo for Micro Club Checkbox',
    files: [
      {
        path: 'examples/mc-checkbox-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-checkbox.json`],
  },
  {
    name: 'mc-radio-demo',
    type: 'registry:example',
    title: 'Micro Club Radio Demo',
    description: 'Demo for Micro Club Radio',
    files: [
      {
        path: 'examples/mc-radio-group-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-radio-group.json`],
  },
  {
    name: 'mc-card-demo',
    type: 'registry:example',
    title: 'Micro Club Card Demo',
    description: 'Demo for Micro Club Card',
    files: [
      {
        path: 'examples/mc-card-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-card.json`],
  },
  {
    name: 'mc-select-demo',
    type: 'registry:example',
    title: 'Micro Club Select Demo',
    description: 'Demo for Micro Club Select',
    files: [
      {
        path: 'examples/mc-select-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-select.json`],
  },
  {
    name: 'mc-combobox-demo',
    type: 'registry:example',
    title: 'Micro Club Combobox Demo',
    description: 'Demo for Micro Club Combobox',
    files: [
      {
        path: 'examples/mc-combobox-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-combobox.json`],
  },
  {
    name: 'mc-switch-demo',
    type: 'registry:example',
    title: 'Micro Club Switch Demo',
    description: 'Demo for Micro Club Switch',
    files: [
      {
        path: 'examples/mc-switch-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-switch.json`],
  },
  {
    name: 'mc-navigation-menu-demo',
    type: 'registry:example',
    title: 'Micro Club Navigation Menu Demo',
    description: 'Demo for Micro Club Navigation Menu',
    files: [
      {
        path: 'examples/mc-navigation-menu-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-navigation-menu.json`],
  },
  {
    name: 'mc-sidebar-demo',
    type: 'registry:example',
    title: 'Micro Club Sidebar Demo',
    description: 'Demo for Micro Club Sidebar',
    files: [
      {
        path: 'examples/mc-sidebar-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-sidebar.json`],
  },
  {
    name: 'mc-tabs-demo',
    type: 'registry:example',
    title: 'Micro Club Tabs Demo',
    description: 'Demo for Micro Club Tabs',
    files: [
      {
        path: 'examples/mc-tabs-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-tabs.json`],
  },
  {
    name: 'mc-breadcrumb-demo',
    type: 'registry:example',
    title: 'Micro Club Breadcrumb Demo',
    description: 'Demo for Micro Club Breadcrumb',
    files: [
      {
        path: 'examples/mc-breadcrumb-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-breadcrumb.json`],
  },
  {
    name: 'mc-pagination-demo',
    type: 'registry:example',
    title: 'Micro Club Pagination Demo',
    description: 'Demo for Micro Club Pagination',
    files: [
      {
        path: 'examples/mc-pagination-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-pagination.json`],
  },
  {
    name: 'mc-dialog-demo',
    type: 'registry:example',
    title: 'Micro Club Dialog Demo',
    description: 'Demo for Micro Club Dialog',
    files: [
      {
        path: 'examples/mc-dialog-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-dialog.json`],
  },
  {
    name: 'mc-alert-dialog-demo',
    type: 'registry:example',
    title: 'Micro Club Alert Dialog Demo',
    description: 'Demo for Micro Club Alert Dialog',
    files: [
      {
        path: 'examples/mc-alert-dialog-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-alert-dialog.json`],
  },
  {
    name: 'mc-alert-demo',
    type: 'registry:example',
    title: 'Micro Club Alert Demo',
    description: 'Demo for Micro Club Alert',
    files: [
      {
        path: 'examples/mc-alert-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-alert.json`],
  },
  {
    name: 'mc-sonner-demo',
    type: 'registry:example',
    title: 'Micro Club Sonner Demo',
    description: 'Demo for Micro Club Sonner',
    files: [
      {
        path: 'examples/mc-sonner-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-sonner.json`],
  },
  {
    name: 'mc-tooltip-demo',
    type: 'registry:example',
    title: 'Micro Club Tooltip Demo',
    description: 'Demo for Micro Club Tooltip',
    files: [
      {
        path: 'examples/mc-tooltip-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-tooltip.json`],
  },
  {
    name: 'mc-popover-demo',
    type: 'registry:example',
    title: 'Micro Club Popover Demo',
    description: 'Demo for Micro Club Popover',
    files: [
      {
        path: 'examples/mc-popover-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-popover.json`, `${REGISTRY_URL}/r/mc-button.json`],
  },
  {
    name: 'mc-dropdown-menu-demo',
    type: 'registry:example',
    title: 'Micro Club Dropdown Menu Demo',
    description: 'Demo for Micro Club Dropdown Menu',
    files: [
      {
        path: 'examples/mc-dropdown-menu-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-dropdown-menu.json`],
  },
  {
    name: 'mc-context-menu-demo',
    type: 'registry:example',
    title: 'Micro Club Context Menu Demo',
    description: 'Demo for Micro Club Context Menu',
    files: [
      {
        path: 'examples/mc-context-menu-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-context-menu.json`],
  },
  {
    name: 'mc-data-table-demo',
    type: 'registry:example',
    title: 'Micro Club Data Table Demo',
    description: 'Demo for Micro Club Data Table',
    files: [
      {
        path: 'examples/mc-data-table-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [
      `${REGISTRY_URL}/r/mc-data-table.json`,
      `${REGISTRY_URL}/r/mc-avatar.json`,
      `${REGISTRY_URL}/r/mc-badge.json`,
    ],
  },
  {
    name: 'mc-accordion-demo',
    type: 'registry:example',
    title: 'Micro Club Accordion Demo',
    description: 'Demo for Micro Club Accordion',
    files: [
      {
        path: 'examples/mc-accordion-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-accordion.json`],
  },
  {
    name: 'mc-collapsible-demo',
    type: 'registry:example',
    title: 'Micro Club Collapsible Demo',
    description: 'Demo for Micro Club Collapsible',
    files: [
      {
        path: 'examples/mc-collapsible-demo.tsx',
        type: 'registry:example',
      },
    ],
    dependencies: ['lucide-react'],
    registryDependencies: [`${REGISTRY_URL}/r/mc-collapsible.json`],
  },
  {
    name: 'mc-separator-demo',
    type: 'registry:example',
    title: 'Micro Club Separator Demo',
    description: 'Demo for Micro Club Separator',
    files: [
      {
        path: 'examples/mc-separator-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-separator.json`],
  },
  {
    name: 'mc-progress-demo',
    type: 'registry:example',
    title: 'Micro Club Progress Demo',
    description: 'Demo for Micro Club Progress',
    files: [
      {
        path: 'examples/mc-progress-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-progress.json`],
  },
  {
    name: 'mc-calendar-demo',
    type: 'registry:example',
    title: 'Micro Club Calendar Demo',
    description: 'Demo for Micro Club Calendar',
    files: [
      {
        path: 'examples/mc-calendar-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-calendar.json`],
  },
  {
    name: 'mc-scrollarea-demo',
    type: 'registry:example',
    title: 'Micro Club Scroll Area Demo',
    description: 'Demo for Micro Club Scroll Area',
    files: [
      {
        path: 'examples/mc-scrollarea-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-scrollarea.json`],
  },
  {
    name: 'mc-skeleton-demo',
    type: 'registry:example',
    title: 'Micro Club Skeleton Demo',
    description: 'Demo for Micro Club Skeleton',
    files: [
      {
        path: 'examples/mc-skeleton-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-skeleton.json`],
  },
  {
    name: 'mc-badge-demo',
    type: 'registry:example',
    title: 'Micro Club Badge Demo',
    description: 'Demo for Micro Club Badge',
    files: [
      {
        path: 'examples/mc-badge/mc-badge-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-badge.json`],
  },
  {
    name: 'mc-badge-variants-demo',
    type: 'registry:example',
    title: 'Micro Club Badge Variants Demo',
    description: 'Variants demo for Micro Club Badge',
    files: [
      {
        path: 'examples/mc-badge/mc-badge-variants-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-badge.json`],
  },
  {
    name: 'mc-badge-sizes-demo',
    type: 'registry:example',
    title: 'Micro Club Badge Sizes Demo',
    description: 'Sizes demo for Micro Club Badge',
    files: [
      {
        path: 'examples/mc-badge/mc-badge-sizes-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-badge.json`],
  },
  {
    name: 'mc-badge-icons-demo',
    type: 'registry:example',
    title: 'Micro Club Badge Icons Demo',
    description: 'Icons demo for Micro Club Badge',
    files: [
      {
        path: 'examples/mc-badge/mc-badge-icons-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-badge.json`],
  },
  {
    name: 'mc-badge-image-demo',
    type: 'registry:example',
    title: 'Micro Club Badge Image Demo',
    description: 'Image demo for Micro Club Badge',
    files: [
      {
        path: 'examples/mc-badge/mc-badge-image-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-badge.json`],
  },
  {
    name: 'mc-badge-group-demo',
    type: 'registry:example',
    title: 'Micro Club Badge Group Demo',
    description: 'Leading badge group demo for Micro Club Badge',
    files: [
      {
        path: 'examples/mc-badge/mc-badge-group-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-badge.json`],
  },
  {
    name: 'mc-badge-group-trailing-demo',
    type: 'registry:example',
    title: 'Micro Club Badge Group Trailing Demo',
    description: 'Trailing badge group demo for Micro Club Badge',
    files: [
      {
        path: 'examples/mc-badge/mc-badge-group-trailing-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-badge.json`],
  },
  {
    name: 'mc-badge-group-sizes-demo',
    type: 'registry:example',
    title: 'Micro Club Badge Group Sizes Demo',
    description: 'Badge group sizes demo for Micro Club Badge',
    files: [
      {
        path: 'examples/mc-badge/mc-badge-group-sizes-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-badge.json`],
  },
  {
    name: 'mc-avatar-demo',
    type: 'registry:example',
    title: 'Micro Club Avatar Demo',
    description: 'Demo for Micro Club Avatar',
    files: [
      {
        path: 'examples/mc-avatar-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-avatar.json`],
  },
  {
    name: 'mc-drawer-demo',
    type: 'registry:example',
    title: 'Micro Club Drawer Demo',
    description: 'Demo for Micro Club drawer',
    files: [
      {
        path: 'examples/mc-drawer-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-drawer.json`],
  },
  {
    name: 'mc-hover-card-demo',
    type: 'registry:example',
    title: 'Micro Club Hover Card Demo',
    description: 'Demo for Micro Club Hover Card',
    files: [
      {
        path: 'examples/mc-hover-card-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-hover-card.json`],
  },
  {
    name: 'mc-slider-demo',
    type: 'registry:example',
    title: 'Micro Club Slider Demo',
    description: 'Demo for Micro Club Slider',
    files: [
      {
        path: 'examples/mc-slider-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-slider.json`],
  },
  {
    name: 'mc-carousel-demo',
    type: 'registry:example',
    title: 'Micro Club Carousel Demo',
    description: 'Demo for Micro Club Carousel',
    files: [
      {
        path: 'examples/mc-carousel-demo.tsx',
        type: 'registry:example',
      },
    ],
    registryDependencies: [`${REGISTRY_URL}/r/mc-carousel.json`],
  },
];
