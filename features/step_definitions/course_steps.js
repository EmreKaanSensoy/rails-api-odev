const { Given, When, Then, Before, After } = require('@cucumber/cucumber');
const assert = require('assert');
const axios = require('axios');
const { JSDOM } = require('jsdom');

let pageContent = null;
let currentUrl = null;

Given('I am on the courses page', async function () {
  // Try to visit the courses page - this will fail if frontend doesn't exist
  try {
    const response = await axios.get('http://localhost:8000/index.html', {
      timeout: 5000,
      validateStatus: () => true // Don't throw on any status
    });
    
    if (response.status !== 200) {
      throw new Error(`Failed to load courses page: HTTP ${response.status}`);
    }
    
    pageContent = response.data;
    currentUrl = 'http://localhost:8000/index.html';
    
    // Parse HTML and check if courses page exists
    const dom = new JSDOM(pageContent);
    const document = dom.window.document;
    const coursesPage = document.querySelector('#courses-page');
    
    if (!coursesPage) {
      throw new Error('Courses page element not found');
    }
  } catch (error) {
    // This will fail - frontend doesn't exist yet
    throw new Error(`Failed to load courses page: ${error.message}`);
  }
});

When('I click the {string} button', async function (buttonText) {
  // Try to find and click the button - this will fail if frontend doesn't exist
  try {
    if (!pageContent) {
      throw new Error('Page not loaded');
    }
    
    const dom = new JSDOM(pageContent);
    const document = dom.window.document;
    const buttons = Array.from(document.querySelectorAll('button'));
    const button = buttons.find(btn => btn.textContent.includes(buttonText));
    
    if (!button) {
      throw new Error(`Button "${buttonText}" not found`);
    }
    
    // Simulate button click - in real implementation this would trigger form display
    // For now, we just verify the button exists
  } catch (error) {
    // This will fail - button doesn't exist
    throw new Error(`Failed to click "${buttonText}" button: ${error.message}`);
  }
});

When('I fill in the course form with:', async function (dataTable) {
  // Parse the data table
  const rows = dataTable.raw();
  try {
    if (!pageContent) {
      throw new Error('Page not loaded');
    }
    
    const dom = new JSDOM(pageContent);
    const document = dom.window.document;
    
    for (let i = 1; i < rows.length; i++) {
      const field = rows[i][0];
      const value = rows[i][1];
      
      if (field === 'Title') {
        const titleInput = document.querySelector('#course-title');
        if (!titleInput) {
          throw new Error('Course title input not found');
        }
      } else if (field === 'Description') {
        const descInput = document.querySelector('#course-description');
        if (!descInput) {
          throw new Error('Course description input not found');
        }
      } else if (field === 'Teacher') {
        const teacherSelect = document.querySelector('#course-teacher-id');
        if (!teacherSelect) {
          throw new Error('Teacher select not found');
        }
      }
    }
  } catch (error) {
    // This will fail - form fields don't exist
    throw new Error(`Failed to fill form: ${error.message}`);
  }
});

When('I fill in the course title with {string}', async function (title) {
  try {
    if (!pageContent) {
      throw new Error('Page not loaded');
    }
    const dom = new JSDOM(pageContent);
    const document = dom.window.document;
    const titleInput = document.querySelector('#course-title');
    if (!titleInput) {
      throw new Error('Course title input not found');
    }
  } catch (error) {
    // This will fail - input field doesn't exist
    throw new Error(`Failed to fill course title: ${error.message}`);
  }
});

When('I fill in the course description with {string}', async function (description) {
  try {
    if (!pageContent) {
      throw new Error('Page not loaded');
    }
    const dom = new JSDOM(pageContent);
    const document = dom.window.document;
    const descInput = document.querySelector('#course-description');
    if (!descInput) {
      throw new Error('Course description input not found');
    }
  } catch (error) {
    // This will fail - textarea doesn't exist
    throw new Error(`Failed to fill course description: ${error.message}`);
  }
});

When('I select teacher {string}', async function (teacher) {
  try {
    if (!pageContent) {
      throw new Error('Page not loaded');
    }
    const dom = new JSDOM(pageContent);
    const document = dom.window.document;
    const teacherSelect = document.querySelector('#course-teacher-id');
    if (!teacherSelect) {
      throw new Error('Teacher select not found');
    }
  } catch (error) {
    // This will fail - select field doesn't exist
    throw new Error(`Failed to select teacher: ${error.message}`);
  }
});

When('I submit the course form', async function () {
  try {
    if (!pageContent) {
      throw new Error('Page not loaded');
    }
    const dom = new JSDOM(pageContent);
    const document = dom.window.document;
    const form = document.querySelector('#course-form');
    if (!form) {
      throw new Error('Course form not found');
    }
  } catch (error) {
    // This will fail - form doesn't exist
    throw new Error(`Failed to submit course form: ${error.message}`);
  }
});

Then('I should see a success message', async function () {
  try {
    if (!pageContent) {
      throw new Error('Page not loaded');
    }
    const dom = new JSDOM(pageContent);
    const document = dom.window.document;
    const successMessage = document.querySelector('[data-cy="success-message"]');
    if (!successMessage) {
      throw new Error('Success message element not found');
    }
    assert(successMessage.textContent.includes('success'), 'Success message should contain "success"');
  } catch (error) {
    // This will fail - success message doesn't exist
    throw new Error(`Success message not found: ${error.message}`);
  }
});

Then('the course {string} should appear in the courses list', async function (courseTitle) {
  try {
    if (!pageContent) {
      throw new Error('Page not loaded');
    }
    const dom = new JSDOM(pageContent);
    const document = dom.window.document;
    const coursesList = document.querySelector('#courses-list');
    if (!coursesList) {
      throw new Error('Courses list not found');
    }
    const courseExists = coursesList.textContent.includes(courseTitle);
    assert(courseExists, `Course "${courseTitle}" should exist in the list`);
  } catch (error) {
    // This will fail - course list or course doesn't exist
    throw new Error(`Course "${courseTitle}" not found in list: ${error.message}`);
  }
});

