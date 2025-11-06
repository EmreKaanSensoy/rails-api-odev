Feature: Create Course
  As a course platform user
  I want to create a new course
  So that I can offer courses to students

  Scenario: User creates a new course successfully
    Given I am on the courses page
    When I click the "Create Course" button
    And I fill in the course form with:
      | Field       | Value                    |
      | Title       | Introduction to Testing  |
      | Description | Learn BDD with Cucumber  |
      | Teacher     | Dr. Test Teacher         |
    And I submit the course form
    Then I should see a success message
    And the course "Introduction to Testing" should appear in the courses list

  Scenario Outline: User creates a course with different data
    Given I am on the courses page
    When I click the "Create Course" button
    And I fill in the course title with "<title>"
    And I fill in the course description with "<description>"
    And I select teacher "<teacher>"
    And I submit the course form
    Then I should see a success message
    And the course "<title>" should appear in the courses list

    Examples:
      | title                    | description              | teacher           |
      | Advanced JavaScript      | Master JS concepts       | Dr. JS Expert     |
      | Python for Beginners     | Learn Python basics      | Prof. Python      |
      | Web Development Bootcamp | Full stack development   | Dr. Web Master    |

