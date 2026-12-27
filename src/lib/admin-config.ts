import type { CmsConfig } from '@sveltia/cms';

const dollars = { widget: 'number', value_type: 'float', min: 0, step: 0.01 } as const;

// The form behind /admin. Its fields must match src/content.config.ts.
export const adminConfig: CmsConfig = {
  load_config_file: false,
  backend: { name: 'github', repo: 'IAdoreSZA/planpicker.nz', branch: 'main', auth_methods: ['token'] },
  site_url: 'https://planpicker.nz',
  media_folder: 'public/images',
  public_folder: '/images',
  collections: [
    {
      name: 'plans',
      label: 'Plans',
      label_singular: 'Plan',
      folder: 'src/content/plans',
      extension: 'json',
      format: 'json',
      create: true,
      identifier_field: 'name',
      slug: '{{provider}}-{{name}}',
      summary: '{{provider}}: {{name}}',
      sortable_fields: ['lastChecked', 'name', 'monthlyPrice'],
      fields: [
        { name: 'sample', label: 'Sample plan', widget: 'boolean', default: false, hint: 'Leave off for real plans.' },
        { name: 'category', widget: 'hidden', default: 'broadband' },
        {
          name: 'provider', label: 'Provider', widget: 'relation', collection: 'providers',
          value_field: '{{slug}}', display_fields: ['name'], search_fields: ['name'],
          hint: 'Not listed? Add it under Providers first.',
        },
        { name: 'name', label: 'Plan name', widget: 'string' },
        {
          name: 'connection', label: 'Connection', widget: 'select', default: 'fibre',
          options: [
            { label: 'Fibre', value: 'fibre' },
            { label: 'Wireless', value: 'wireless' },
            { label: 'Satellite', value: 'satellite' },
            { label: 'Copper', value: 'copper' },
          ],
        },
        { name: 'downMbps', label: 'Download speed (Mbps)', widget: 'number', value_type: 'float', min: 0.1, step: 0.1 },
        { name: 'upMbps', label: 'Upload speed (Mbps)', widget: 'number', value_type: 'float', min: 0.1, step: 0.1 },
        { name: 'dataCapGb', label: 'Data cap (GB)', widget: 'number', value_type: 'float', min: 1, required: false, hint: 'Leave blank for unlimited.' },
        { name: 'contractMonths', label: 'Contract length (months)', widget: 'number', value_type: 'int', min: 0, default: 0, hint: '0 means no contract.' },
        { ...dollars, name: 'monthlyPrice', label: 'Normal monthly price ($)', hint: 'The price after any promo ends, including GST, without buying anything else.' },
        {
          name: 'promo', label: 'Promo price', widget: 'object', required: false,
          fields: [
            { ...dollars, name: 'monthlyPrice', label: 'Promo monthly price ($)' },
            { name: 'months', label: 'How many months it lasts', widget: 'number', value_type: 'int', min: 1 },
          ],
        },
        { ...dollars, name: 'setupFee', label: 'Setup fee ($)', default: 0 },
        {
          name: 'modem', label: 'Modem from the provider', widget: 'object', required: false,
          hint: 'Leave this out if they do not supply one.',
          fields: [
            { ...dollars, name: 'oneOff', label: 'One-off cost, including delivery ($)', default: 0 },
            { ...dollars, name: 'monthly', label: 'Monthly rental ($)', default: 0 },
          ],
        },
        { name: 'exitTerms', label: 'Cost and notice for leaving', widget: 'string', hint: 'For example: No exit fee. Give 30 days notice.' },
        { name: 'notes', label: 'Good to know', widget: 'text', required: false },
        {
          name: 'sourceUrl', label: 'Link to the plan', widget: 'string',
          pattern: ['^https://.+', 'Paste the full https:// link'], hint: 'The page on the provider\'s website where you saw this price.',
        },
        {
          name: 'lastChecked', label: 'Price last checked', widget: 'datetime', type: 'date',
          format: 'YYYY-MM-DD', default: '{{now}}', hint: 'Change this to today each time you check the price.',
        },
      ],
    },
    {
      name: 'providers',
      label: 'Providers',
      label_singular: 'Provider',
      folder: 'src/content/providers',
      extension: 'json',
      format: 'json',
      create: true,
      identifier_field: 'name',
      slug: '{{name}}',
      fields: [
        { name: 'name', label: 'Name', widget: 'string' },
        { name: 'url', label: 'Website', widget: 'string', required: false, pattern: ['^https://.+', 'Paste the full https:// link'] },
      ],
    },
  ],
};
