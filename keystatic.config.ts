import { config, fields, collection } from '@keystatic/core';

export default config({
  storage: {
    kind: 'local',
  },
  collections: {
    jobs: collection({
      label: 'Careers / Jobs',
      slugField: 'title',
      path: 'src/content/jobs/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        department: fields.string({ label: 'Department' }),
        location: fields.string({ label: 'Location' }),
        category: fields.select({
          label: 'Category',
          options: [
            { label: 'Hardware', value: 'hardware' },
            { label: 'Software', value: 'software' },
            { label: 'Operations', value: 'operations' },
          ],
          defaultValue: 'software',
        }),
        publishedAt: fields.date({ label: 'Publish Date' }),
        content: fields.markdoc({
          label: 'Job Description',
          formatting: true,
          links: true,
        }),
      },
    }),
    specs: collection({
      label: 'Robot Specs',
      slugField: 'title',
      path: 'src/content/specs/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        value: fields.string({ label: 'Value / Spec Metric (e.g. 5.11 ft, 150 lbs)' }),
        category: fields.select({
          label: 'Spec Category',
          options: [
            { label: 'Physical Dimensions', value: 'dimensions' },
            { label: 'Performance', value: 'performance' },
            { label: 'Hardware / Compute', value: 'hardware' },
          ],
          defaultValue: 'dimensions',
        }),
        content: fields.markdoc({
          label: 'Detailed Description',
          formatting: true,
        }),
      },
    }),
  },
});
