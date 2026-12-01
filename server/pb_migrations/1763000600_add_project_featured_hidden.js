/// <reference path="../pb_data/types.d.ts" />

// Per-project visibility controls.
//   featured  listed first in "Recent projects" on the home page (the rest follow by start date)
//   hidden    not served to the public at all (list + view); superusers (admin pages) still see it
migrate(
  (app) => {
    const projects = app.findCollectionByNameOrId('projects')
    projects.fields.add(new BoolField({ name: 'featured' }))
    projects.fields.add(new BoolField({ name: 'hidden' }))
    projects.listRule = 'hidden = false'
    projects.viewRule = 'hidden = false'
    app.save(projects)
  },
  (app) => {
    const projects = app.findCollectionByNameOrId('projects')
    projects.fields.removeByName('featured')
    projects.fields.removeByName('hidden')
    projects.listRule = ''
    projects.viewRule = ''
    app.save(projects)
  },
)
