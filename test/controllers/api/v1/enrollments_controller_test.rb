require "test_helper"

class Api::V1::EnrollmentsControllerTest < ActionDispatch::IntegrationTest
  test "should get create" do
    get api_v1_enrollments_create_url
    assert_response :success
  end
end
