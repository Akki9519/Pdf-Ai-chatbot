const { createApp } = require('./src/app')
const { port } = require('./src/config/env')

const { app, providers } = createApp()

app.listen(port, () => {
  console.log(`PDF AI server listening on http://localhost:${port}`)
  console.log(`Running on port ${port}`)
  console.log(`AI provider: ${providers.provider}`)
})
