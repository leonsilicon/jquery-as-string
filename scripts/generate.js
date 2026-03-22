import fs from 'node:fs'
const response = await fetch("https://code.jquery.com/jquery-4.0.0.min.js")
const text = await response.text()
fs.writeFileSync('jquery.min.json', JSON.stringify(text))
