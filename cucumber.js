module.exports = {
  default: {
    require: ['features/step_definitions/**/*.js'],
    format: ['progress-bar', 'json:reports/cucumber_report.json'],
    formatOptions: {
      snippetInterface: 'async-await'
    }
  }
}

