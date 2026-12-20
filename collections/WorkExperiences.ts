import { CACHE_TAGS } from '@/libs/cache-tags'
import { revalidateCollection } from '@/libs/revalidate'
import { CollectionConfig } from 'payload'
import { clearEndDateWhenCurrent, validateEndDate } from './hooks/workExperienceDates'

export const WorkExperiences: CollectionConfig = {
  slug: 'work-experiences',
  admin: {
    useAsTitle: 'companyName',
    defaultColumns: ['companyName', 'role', 'yearStart', 'isCurrent'],
  },
  access: {
    read: () => true,
  },
  hooks: {
    ...revalidateCollection([CACHE_TAGS.workExperiences]),
    beforeValidate: [clearEndDateWhenCurrent],
  },
  fields: [
    {
      name: 'companyName',
      type: 'text',
      required: true,
      label: 'Company Name',
    },
    {
      name: 'role',
      type: 'text',
      required: true,
      label: 'Job Role / Title',
    },
    {
      name: 'location',
      type: 'text',
      label: 'Location',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'yearStart',
          type: 'date',
          required: true,
          label: 'Start Date',
          admin: {
            date: {
              pickerAppearance: 'monthOnly',
              displayFormat: 'yyyy/MM',
            },
          },
        },
        {
          name: 'yearEnd',
          type: 'date',
          label: 'End Date',
          validate: validateEndDate,
          admin: {
            date: {
              pickerAppearance: 'monthOnly',
              displayFormat: 'yyyy/MM',
            },
            condition: (data) => !data.isCurrent,
          },
        },
      ],
    },
    {
      // Sidebar fields live at the top level, not inside the date row.
      name: 'isCurrent',
      type: 'checkbox',
      label: 'Currently Working Here',
      defaultValue: false,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'description',
      type: 'richText',
      label: 'Description / Achievements',
      required: true,
      admin: {
        description: 'Describe your role and key achievements (Top-tier resume style)',
      },
    },
    {
      name: 'skills',
      type: 'relationship',
      relationTo: 'skills',
      hasMany: true,
      label: 'Skills Used',
      admin: {
        description: 'Select skills related to this work experience',
      },
    },
  ],
}
