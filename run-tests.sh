#!/bin/bash

echo "========================================"
echo "Course Platform API Test Runner"
echo "========================================"

echo ""
echo "1. Installing Newman CLI..."
npm install -g newman newman-reporter-html

echo ""
echo "2. Running API Tests..."
newman run Course_Platform_API.postman_collection.json -e environment.json --reporters cli,json,html --reporter-json-export test-results.json --reporter-html-export test-results.html

echo ""
echo "3. Test Results:"
echo "   - JSON Report: test-results.json"
echo "   - HTML Report: test-results.html"

echo ""
echo "========================================"
echo "Test execution completed!"
echo "========================================"
