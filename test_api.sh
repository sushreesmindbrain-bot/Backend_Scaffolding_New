#!/bin/bash

BASE_URL="http://localhost:3000/v1"
ADMIN_USERNAME="admin"
ADMIN_PASSWORD="admin123"
USER_PHONE="1234567890"

echo "Logging in as Admin..."
ADMIN_LOGIN_RESPONSE=$(curl -s -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d "{\"username\": \"$ADMIN_USERNAME\", \"password\": \"$ADMIN_PASSWORD\"}")

ADMIN_TOKEN=$(echo $ADMIN_LOGIN_RESPONSE | grep -oP '"accessToken":"\K[^"]+')

if [ -z "$ADMIN_TOKEN" ]; then
  echo "Admin Login failed. Response:"
  echo $ADMIN_LOGIN_RESPONSE
  exit 1
fi

echo "Admin Login successful."

echo -e "\nLogging in as User..."
USER_LOGIN_RESPONSE=$(curl -s -X POST "$BASE_URL/users/login" \
  -H "Content-Type: application/json" \
  -d "{\"phone\": \"$USER_PHONE\"}")

# Use fixed OTP as per UserService.ts requirement
OTP="111111"

VERIFY_OTP_RESPONSE=$(curl -s -X POST "$BASE_URL/users/verify-otp" \
  -H "Content-Type: application/json" \
  -d "{\"phone\": \"$USER_PHONE\", \"otp\": \"$OTP\"}")

USER_TOKEN=$(echo $VERIFY_OTP_RESPONSE | grep -oP '"accessToken":"\K[^"]+')

if [ -z "$USER_TOKEN" ]; then
  echo "User Login failed. Response:"
  echo $VERIFY_OTP_RESPONSE
  exit 1
fi

echo "User Login successful."

echo -e "\n1. Creating a product (Admin)..."
CREATE_RESPONSE=$(curl -s -X POST "$BASE_URL/products" \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "item_name": "Terminal Test Product",
    "item_code": "TTP-001",
    "mrp_rate": 99.99,
    "sale_rate": 89.99,
    "qty": 10
  }')

PRODUCT_ID=$(echo $CREATE_RESPONSE | grep -oP '"id":\K[0-9]+')
echo "Created Product ID: $PRODUCT_ID"

echo -e "\n2. Fetching the product (Public)..."
curl -s -X GET "$BASE_URL/products/$PRODUCT_ID" | json_pp

echo -e "\n3. Updating the product (Admin)..."
curl -s -X PUT "$BASE_URL/products/$PRODUCT_ID" \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"item_name": "Updated Terminal Test Product"}' | json_pp

echo -e "\n4. Adding to cart (User)..."
curl -s -X POST "$BASE_URL/cart/addtocart" \
  -H "Authorization: Bearer $USER_TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"product_id\": $PRODUCT_ID, \"qnty\": 2}" | json_pp

echo -e "\n5. Viewing cart (User)..."
CART_RESPONSE=$(curl -s -X GET "$BASE_URL/cart" \
  -H "Authorization: Bearer $USER_TOKEN")
echo $CART_RESPONSE | json_pp

CART_ITEM_ID=$(echo $CART_RESPONSE | grep -oP '"id":\K[0-9]+' | head -n 1)

if [ -n "$CART_ITEM_ID" ]; then
    echo -e "\n6. Updating cart item (User)..."
    curl -s -X PUT "$BASE_URL/cart/updatecart" \
      -H "Authorization: Bearer $USER_TOKEN" \
      -H "Content-Type: application/json" \
      -d "{\"cart_id\": $CART_ITEM_ID, \"qnty\": 5}" | json_pp

    echo -e "\n7. Deleting from cart (User)..."
    curl -s -X DELETE "$BASE_URL/cart/deletecart" \
      -H "Authorization: Bearer $USER_TOKEN" \
      -H "Content-Type: application/json" \
      -d "{\"cart_id\": $CART_ITEM_ID}" | json_pp
else
    echo -e "\nSkipping cart update/delete as item was not added."
fi

echo -e "\n8. Deleting the product (Admin)..."
curl -s -X DELETE "$BASE_URL/products/$PRODUCT_ID" \
  -H "Authorization: Bearer $ADMIN_TOKEN" | json_pp

echo -e "\nTest Completed."
