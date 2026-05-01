#!/usr/bin/env python3
"""
Backend API tests for PunchDesk marketing site
Tests all endpoints in /app/app/api/[[...path]]/route.js
"""

import requests
import json
from datetime import datetime

# Base URL from .env NEXT_PUBLIC_BASE_URL
BASE_URL = "https://saas-marketing-hub-3.preview.emergentagent.com/api"

def print_test_result(test_name, passed, details=""):
    """Print formatted test result"""
    status = "✅ PASS" if passed else "❌ FAIL"
    print(f"\n{status}: {test_name}")
    if details:
        print(f"  Details: {details}")

def test_health_endpoint():
    """Test GET /api/health"""
    print("\n" + "="*60)
    print("TEST 1: Health Check Endpoint")
    print("="*60)
    
    try:
        response = requests.get(f"{BASE_URL}/health", timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code != 200:
            print_test_result("Health endpoint status code", False, f"Expected 200, got {response.status_code}")
            return False
        
        data = response.json()
        
        # Check required fields
        if not data.get('ok'):
            print_test_result("Health endpoint 'ok' field", False, f"Expected ok=true, got {data.get('ok')}")
            return False
        
        if data.get('service') != 'punchdesk-api':
            print_test_result("Health endpoint 'service' field", False, f"Expected 'punchdesk-api', got {data.get('service')}")
            return False
        
        if 'time' not in data:
            print_test_result("Health endpoint 'time' field", False, "Missing 'time' field")
            return False
        
        # Validate time is ISO format
        try:
            datetime.fromisoformat(data['time'].replace('Z', '+00:00'))
        except:
            print_test_result("Health endpoint time format", False, f"Invalid ISO format: {data['time']}")
            return False
        
        print_test_result("Health endpoint", True, f"All fields correct: {data}")
        return True
        
    except Exception as e:
        print_test_result("Health endpoint", False, f"Exception: {str(e)}")
        return False

def test_contact_endpoint():
    """Test POST /api/contact"""
    print("\n" + "="*60)
    print("TEST 2: Contact Form Submission")
    print("="*60)
    
    all_passed = True
    
    # Test 2a: Happy path
    print("\n--- Test 2a: Happy path with valid data ---")
    try:
        payload = {
            "name": "John Smith",
            "email": "john.smith@example.com",
            "message": "I'm interested in learning more about PunchDesk services."
        }
        response = requests.post(f"{BASE_URL}/contact", json=payload, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code != 200:
            print_test_result("Contact happy path status", False, f"Expected 200, got {response.status_code}")
            all_passed = False
        else:
            data = response.json()
            if not data.get('ok'):
                print_test_result("Contact happy path 'ok' field", False, f"Expected ok=true, got {data.get('ok')}")
                all_passed = False
            elif 'id' not in data:
                print_test_result("Contact happy path 'id' field", False, "Missing 'id' field")
                all_passed = False
            else:
                print_test_result("Contact happy path", True, f"Submission successful with id: {data['id']}")
                # Store ID for later verification
                global last_contact_id
                last_contact_id = data['id']
    except Exception as e:
        print_test_result("Contact happy path", False, f"Exception: {str(e)}")
        all_passed = False
    
    # Test 2b: Missing fields validation
    print("\n--- Test 2b: Validation - empty body ---")
    try:
        response = requests.post(f"{BASE_URL}/contact", json={}, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code != 400:
            print_test_result("Contact validation (empty body)", False, f"Expected 400, got {response.status_code}")
            all_passed = False
        else:
            data = response.json()
            if 'error' not in data:
                print_test_result("Contact validation error message", False, "Missing 'error' field")
                all_passed = False
            elif 'required' not in data['error'].lower():
                print_test_result("Contact validation error message", False, f"Expected 'required' in error, got: {data['error']}")
                all_passed = False
            else:
                print_test_result("Contact validation (empty body)", True, f"Correct error: {data['error']}")
    except Exception as e:
        print_test_result("Contact validation (empty body)", False, f"Exception: {str(e)}")
        all_passed = False
    
    # Test 2c: Missing name field
    print("\n--- Test 2c: Validation - missing name ---")
    try:
        payload = {"email": "test@example.com", "message": "Hello"}
        response = requests.post(f"{BASE_URL}/contact", json=payload, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code != 400:
            print_test_result("Contact validation (missing name)", False, f"Expected 400, got {response.status_code}")
            all_passed = False
        else:
            print_test_result("Contact validation (missing name)", True, "Correctly rejected")
    except Exception as e:
        print_test_result("Contact validation (missing name)", False, f"Exception: {str(e)}")
        all_passed = False
    
    # Test 2d: Missing email field
    print("\n--- Test 2d: Validation - missing email ---")
    try:
        payload = {"name": "Test User", "message": "Hello"}
        response = requests.post(f"{BASE_URL}/contact", json=payload, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code != 400:
            print_test_result("Contact validation (missing email)", False, f"Expected 400, got {response.status_code}")
            all_passed = False
        else:
            print_test_result("Contact validation (missing email)", True, "Correctly rejected")
    except Exception as e:
        print_test_result("Contact validation (missing email)", False, f"Exception: {str(e)}")
        all_passed = False
    
    # Test 2e: Missing message field
    print("\n--- Test 2e: Validation - missing message ---")
    try:
        payload = {"name": "Test User", "email": "test@example.com"}
        response = requests.post(f"{BASE_URL}/contact", json=payload, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code != 400:
            print_test_result("Contact validation (missing message)", False, f"Expected 400, got {response.status_code}")
            all_passed = False
        else:
            print_test_result("Contact validation (missing message)", True, "Correctly rejected")
    except Exception as e:
        print_test_result("Contact validation (missing message)", False, f"Exception: {str(e)}")
        all_passed = False
    
    return all_passed

def test_newsletter_endpoint():
    """Test POST /api/newsletter"""
    print("\n" + "="*60)
    print("TEST 3: Newsletter Subscription")
    print("="*60)
    
    all_passed = True
    
    # Test 3a: Happy path - first subscription
    print("\n--- Test 3a: Happy path - new subscription ---")
    try:
        test_email = f"subscriber_{datetime.now().timestamp()}@example.com"
        payload = {"email": test_email}
        response = requests.post(f"{BASE_URL}/newsletter", json=payload, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code != 200:
            print_test_result("Newsletter happy path status", False, f"Expected 200, got {response.status_code}")
            all_passed = False
        else:
            data = response.json()
            if not data.get('ok'):
                print_test_result("Newsletter happy path 'ok' field", False, f"Expected ok=true, got {data.get('ok')}")
                all_passed = False
            else:
                print_test_result("Newsletter happy path", True, f"Subscription successful for {test_email}")
                
                # Test 3b: Duplicate email (should still return 200 due to upsert)
                print("\n--- Test 3b: Duplicate email (upsert behavior) ---")
                response2 = requests.post(f"{BASE_URL}/newsletter", json=payload, timeout=10)
                print(f"Status Code: {response2.status_code}")
                print(f"Response: {response2.text}")
                
                if response2.status_code != 200:
                    print_test_result("Newsletter duplicate email", False, f"Expected 200, got {response2.status_code}")
                    all_passed = False
                else:
                    data2 = response2.json()
                    if not data2.get('ok'):
                        print_test_result("Newsletter duplicate email 'ok' field", False, f"Expected ok=true, got {data2.get('ok')}")
                        all_passed = False
                    else:
                        print_test_result("Newsletter duplicate email", True, "Upsert handled correctly")
    except Exception as e:
        print_test_result("Newsletter happy path", False, f"Exception: {str(e)}")
        all_passed = False
    
    # Test 3c: Missing email validation
    print("\n--- Test 3c: Validation - missing email ---")
    try:
        response = requests.post(f"{BASE_URL}/newsletter", json={}, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code != 400:
            print_test_result("Newsletter validation (missing email)", False, f"Expected 400, got {response.status_code}")
            all_passed = False
        else:
            data = response.json()
            if 'error' not in data:
                print_test_result("Newsletter validation error message", False, "Missing 'error' field")
                all_passed = False
            else:
                print_test_result("Newsletter validation (missing email)", True, f"Correct error: {data['error']}")
    except Exception as e:
        print_test_result("Newsletter validation (missing email)", False, f"Exception: {str(e)}")
        all_passed = False
    
    return all_passed

def test_submissions_endpoint():
    """Test GET /api/submissions"""
    print("\n" + "="*60)
    print("TEST 4: List Submissions")
    print("="*60)
    
    try:
        response = requests.get(f"{BASE_URL}/submissions", timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response preview: {response.text[:500]}...")
        
        if response.status_code != 200:
            print_test_result("Submissions endpoint status", False, f"Expected 200, got {response.status_code}")
            return False
        
        data = response.json()
        
        if 'items' not in data:
            print_test_result("Submissions endpoint 'items' field", False, "Missing 'items' field")
            return False
        
        if not isinstance(data['items'], list):
            print_test_result("Submissions endpoint items type", False, f"Expected list, got {type(data['items'])}")
            return False
        
        # Check if items are ordered by most recent first (if we have multiple items)
        if len(data['items']) > 1:
            first_time = data['items'][0].get('createdAt', '')
            second_time = data['items'][1].get('createdAt', '')
            if first_time < second_time:
                print_test_result("Submissions ordering", False, "Items not ordered most-recent-first")
                return False
        
        # Verify no _id field (Mongo projection should strip it)
        for item in data['items']:
            if '_id' in item:
                print_test_result("Submissions Mongo _id projection", False, "Found _id field in items (should be stripped)")
                return False
        
        # Check if our test submission is present
        if 'last_contact_id' in globals():
            found = any(item.get('id') == last_contact_id for item in data['items'])
            if not found:
                print_test_result("Submissions contains test data", False, f"Test submission {last_contact_id} not found")
                return False
            else:
                print(f"  ✓ Found test submission with id: {last_contact_id}")
        
        print_test_result("Submissions endpoint", True, f"Returned {len(data['items'])} items, correctly formatted")
        return True
        
    except Exception as e:
        print_test_result("Submissions endpoint", False, f"Exception: {str(e)}")
        return False

def test_unknown_route():
    """Test unknown route returns 404"""
    print("\n" + "="*60)
    print("TEST 5: Unknown Route (404 handling)")
    print("="*60)
    
    try:
        response = requests.get(f"{BASE_URL}/not-a-real-endpoint", timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code != 404:
            print_test_result("Unknown route status", False, f"Expected 404, got {response.status_code}")
            return False
        
        data = response.json()
        
        if 'error' not in data:
            print_test_result("Unknown route error field", False, "Missing 'error' field")
            return False
        
        if 'slug' not in data:
            print_test_result("Unknown route slug field", False, "Missing 'slug' field")
            return False
        
        if 'method' not in data:
            print_test_result("Unknown route method field", False, "Missing 'method' field")
            return False
        
        print_test_result("Unknown route", True, f"Correct 404 response: {data}")
        return True
        
    except Exception as e:
        print_test_result("Unknown route", False, f"Exception: {str(e)}")
        return False

def test_cors_preflight():
    """Test OPTIONS /api/contact for CORS preflight"""
    print("\n" + "="*60)
    print("TEST 6: CORS Preflight (OPTIONS)")
    print("="*60)
    
    try:
        response = requests.options(f"{BASE_URL}/contact", timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text if response.text else '(empty body)'}")
        
        if response.status_code != 204:
            print_test_result("CORS preflight status", False, f"Expected 204, got {response.status_code}")
            return False
        
        print_test_result("CORS preflight", True, "Correct 204 No Content response")
        return True
        
    except Exception as e:
        print_test_result("CORS preflight", False, f"Exception: {str(e)}")
        return False

def main():
    """Run all backend tests"""
    print("\n" + "="*80)
    print("PUNCHDESK BACKEND API TEST SUITE")
    print("="*80)
    print(f"Base URL: {BASE_URL}")
    print(f"Test started at: {datetime.now().isoformat()}")
    
    results = {}
    
    # Run all tests
    results['health'] = test_health_endpoint()
    results['contact'] = test_contact_endpoint()
    results['newsletter'] = test_newsletter_endpoint()
    results['submissions'] = test_submissions_endpoint()
    results['unknown_route'] = test_unknown_route()
    results['cors'] = test_cors_preflight()
    
    # Summary
    print("\n" + "="*80)
    print("TEST SUMMARY")
    print("="*80)
    
    passed = sum(1 for v in results.values() if v)
    total = len(results)
    
    for test_name, result in results.items():
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{status}: {test_name}")
    
    print(f"\nTotal: {passed}/{total} tests passed")
    
    if passed == total:
        print("\n🎉 All tests passed!")
        return 0
    else:
        print(f"\n⚠️  {total - passed} test(s) failed")
        return 1

if __name__ == "__main__":
    exit(main())
