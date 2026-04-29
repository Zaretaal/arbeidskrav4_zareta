import assignment from "./schemaTypes/assignment"
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'arbeidskrav4',

  projectId: '82im78ef',
  dataset: 'production',

  plugins: [structureTool(), visionTool()],

  schema: {
    types: [assignment],
  },
})
